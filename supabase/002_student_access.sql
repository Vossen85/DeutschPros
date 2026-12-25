-- Student sessions are scoped to one numbered account. Existing teacher RLS is unchanged.
create table app_private.student_login_limits (
 student_id uuid primary key references public.students(id) on delete cascade,
 window_start timestamptz not null default now(),
 attempts integer not null check (attempts between 1 and 9)
);
alter table app_private.student_login_limits enable row level security;
revoke all on app_private.student_login_limits from public, anon, authenticated;

create table app_private.student_sessions (
 token_hash bytea primary key,
 student_id uuid not null references public.students(id) on delete cascade,
 created_at timestamptz not null default now(),
 expires_at timestamptz not null,
 last_practice_at timestamptz not null default now()
);
create index student_sessions_student_idx on app_private.student_sessions(student_id);
alter table app_private.student_sessions enable row level security;
revoke all on app_private.student_sessions from public, anon, authenticated;

-- Private security-definer routines verify possession of a credential or an opaque session token.
create function app_private.student_login(p_student_id uuid,p_course text,p_number integer,p_code text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare sid uuid; hashed text; raw_token text; normalized text; attempts_now integer; t timestamptz := clock_timestamp();
begin
 normalized := upper(trim(coalesce(p_code,'')));
 if normalized !~ '^[A-F0-9]{10}$' then return null; end if;
 if p_student_id is not null then
  select s.id,sc.code_hash into sid,hashed from public.students s join app_private.student_credentials sc on sc.student_id=s.id where s.id=p_student_id and s.active;
 elsif p_number is not null and length(trim(coalesce(p_course,''))) between 1 and 80 then
  select s.id,sc.code_hash into sid,hashed from public.students s join public.courses c on c.id=s.course_id join app_private.student_credentials sc on sc.student_id=s.id where lower(c.name)=lower(trim(p_course)) and s.student_no=p_number and s.active order by (c.name=trim(p_course)) desc,c.id limit 1;
 end if;
 if sid is null then return null; end if;
 insert into app_private.student_login_limits as lim(student_id,window_start,attempts) values(sid,t,1)
 on conflict (student_id) do update set
 window_start=case when lim.window_start<t-interval '10 minutes' then t else lim.window_start end,
 attempts=case when lim.window_start<t-interval '10 minutes' then 1 else least(9,lim.attempts+1) end
 returning attempts into attempts_now;
 if attempts_now>8 or extensions.crypt(normalized,hashed) is distinct from hashed then return null; end if;
 delete from app_private.student_login_limits where student_id=sid;
 delete from app_private.student_sessions where student_id=sid or expires_at<t;
 raw_token := encode(extensions.gen_random_bytes(32),'hex');
 insert into app_private.student_sessions(token_hash,student_id,created_at,expires_at,last_practice_at)
 values(extensions.digest(raw_token,'sha256'),sid,t,t+interval '8 hours',t);
 return jsonb_build_object('token',raw_token,'expires_at',t+interval '8 hours');
end $$;
create function app_private.student_session_id(p_token text) returns uuid
 language sql stable security definer set search_path = '' as $$
 select ss.student_id from app_private.student_sessions ss join public.students s on s.id=ss.student_id and s.active join app_private.student_credentials sc on sc.student_id=s.id
 where length(coalesce(p_token,''))=64 and ss.token_hash=extensions.digest(p_token,'sha256') and ss.expires_at>now() and sc.rotated_at<=ss.created_at
$$;

create function app_private.student_snapshot(p_token text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare sid uuid := app_private.student_session_id(p_token); start_week timestamptz := date_trunc('week',now() at time zone 'Europe/Berlin') at time zone 'Europe/Berlin';
begin
 if sid is null then return null; end if;
 return jsonb_build_object(
 'student',(select jsonb_build_object('id',s.id,'number',s.student_no,'label',s.label,'language',s.language,'level',s.level,'course',c.name) from public.students s join public.courses c on c.id=s.course_id where s.id=sid),
 'vocabulary',coalesce((select jsonb_agg(jsonb_build_object('id',v.id,'title',v.title,'language',v.language,'entries',v.entries,'revision',v.revision) order by sv.assigned_at) from public.student_vocabulary sv join public.vocabulary_lists v on v.id=sv.list_id where sv.student_id=sid),'[]'::jsonb),
 'assignments',coalesce((select jsonb_agg(jsonb_build_object('id',a.id,'week_start',a.week_start,'kind',a.kind,'title',a.title,'list_id',a.list_id,'mode',a.mode,'minutes',a.minutes) order by a.week_start desc,a.created_at) from public.learning_assignments a where a.student_id=sid),'[]'::jsonb),
 'tests',coalesce((select jsonb_agg(jsonb_build_object('id',t.id,'title',t.title,'status',t.status,'points',case when t.status='submitted' then t.points end,'max_points',case when t.status='submitted' then t.max_points end,'grade',case when t.status='submitted' then t.grade end,'created_at',t.created_at) order by t.created_at desc) from public.student_tests t where t.student_id=sid and t.status in ('open','submitted')),'[]'::jsonb),
 'week_seconds',coalesce((select sum(ps.active_seconds) from public.practice_sessions ps where ps.student_id=sid and ps.happened_at>=start_week),0),
 'assignment_seconds',coalesce((select jsonb_object_agg(x.assignment_id::text,x.seconds) from (select ps.assignment_id,sum(ps.active_seconds) seconds from public.practice_sessions ps where ps.student_id=sid and ps.assignment_id is not null and ps.happened_at>=start_week group by ps.assignment_id) x),'{}'::jsonb)
 );
end $$;
create function app_private.student_logout(p_token text) returns boolean language plpgsql security definer set search_path = '' as $$
begin
 if length(coalesce(p_token,''))<>64 then return false; end if;
 delete from app_private.student_sessions where token_hash=extensions.digest(p_token,'sha256');
 return found;
end $$;

-- Record bounded active practice; only the student's own assignment may be linked.
create function app_private.student_practice(p_token text,p_assignment uuid,p_mode text,p_seconds integer) returns integer
language plpgsql security definer set search_path = '' as $$
declare sid uuid; last_at timestamptz; t timestamptz := clock_timestamp(); credit integer;
begin
 if length(coalesce(p_token,''))<>64 or p_seconds is null or p_seconds<1 or p_seconds>60 or p_mode is null or p_mode not in ('Karteikarten','Schreibmodus','Schnelllernen') then return null; end if;
 select ss.student_id,ss.last_practice_at into sid,last_at
 from app_private.student_sessions ss join public.students s on s.id=ss.student_id and s.active join app_private.student_credentials sc on sc.student_id=s.id
 where ss.token_hash=extensions.digest(p_token,'sha256') and ss.expires_at>t and sc.rotated_at<=ss.created_at for update of ss;
 if sid is null then return null; end if;
 if p_assignment is not null and not exists(select 1 from public.learning_assignments a where a.id=p_assignment and a.student_id=sid and a.mode=p_mode and a.week_start<=(t at time zone 'Europe/Berlin')::date) then return null; end if;
 credit := least(p_seconds,greatest(0,floor(extract(epoch from t-last_at))::integer),60);
 if credit>0 then
  insert into public.practice_sessions(student_id,assignment_id,mode,active_seconds,happened_at) values(sid,p_assignment,p_mode,credit,t);
  update app_private.student_sessions set last_practice_at=t where token_hash=extensions.digest(p_token,'sha256');
 end if;
 return credit;
end $$;

-- The exposed wrappers are invoker functions. No direct table grants are added.
create function public.dp_student_login(p_student_id uuid,p_course text,p_number integer,p_code text) returns jsonb language sql security invoker set search_path = '' as $$ select app_private.student_login(p_student_id,p_course,p_number,p_code) $$;
create function public.dp_student_snapshot(p_token text) returns jsonb language sql stable security invoker set search_path = '' as $$ select app_private.student_snapshot(p_token) $$;
create function public.dp_student_logout(p_token text) returns boolean language sql security invoker set search_path = '' as $$ select app_private.student_logout(p_token) $$;
create function public.dp_student_practice(p_token text,p_assignment uuid,p_mode text,p_seconds integer) returns integer language sql security invoker set search_path = '' as $$ select app_private.student_practice(p_token,p_assignment,p_mode,p_seconds) $$;

revoke all on function app_private.student_login(uuid,text,integer,text), app_private.student_session_id(text),app_private.student_snapshot(text),app_private.student_logout(text),app_private.student_practice(text,uuid,text,integer) from public,anon,authenticated;
revoke all on function public.dp_student_login(uuid,text,integer,text),public.dp_student_snapshot(text),public.dp_student_logout(text),public.dp_student_practice(text,uuid,text,integer) from public,anon,authenticated;
grant usage on schema app_private to anon;
grant execute on function app_private.student_login(uuid,text,integer,text),app_private.student_snapshot(text),app_private.student_logout(text),app_private.student_practice(text,uuid,text,integer) to anon;
grant execute on function public.dp_student_login(uuid,text,integer,text),public.dp_student_snapshot(text),public.dp_student_logout(text),public.dp_student_practice(text,uuid,text,integer) to anon;
