-- DeutschPros: teacher workspace. Student access is intentionally not exposed yet.
create schema if not exists app_private;
revoke all on schema app_private from public, anon, authenticated;
grant usage on schema app_private to authenticated;
create extension if not exists pgcrypto with schema extensions;

create table public.teacher_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (length(display_name) between 1 and 120),
  email text not null,
  role text not null default 'teacher' check (role in ('teacher','admin')),
  status text not null default 'pending' check (status in ('pending','active','blocked')),
  created_at timestamptz not null default now()
);
alter table public.teacher_profiles enable row level security;
revoke all on public.teacher_profiles from anon, authenticated;
grant select on public.teacher_profiles to authenticated;
grant update(status) on public.teacher_profiles to authenticated;

create function app_private.is_teacher() returns boolean language sql stable security definer set search_path = '' as $$
 select exists (select 1 from public.teacher_profiles where id = (select auth.uid()) and status = 'active')
$$;
create function app_private.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
 select exists (select 1 from public.teacher_profiles where id = (select auth.uid()) and role = 'admin' and status = 'active')
$$;
revoke all on function app_private.is_teacher(), app_private.is_admin() from public, anon, authenticated;
grant execute on function app_private.is_teacher(), app_private.is_admin() to authenticated;
create policy teacher_self_or_admin on public.teacher_profiles for select to authenticated
 using (id = (select auth.uid()) or (select app_private.is_admin()));
create policy admin_approves_other_teachers on public.teacher_profiles for update to authenticated
 using ((select app_private.is_admin()) and id <> (select auth.uid()) and role = 'teacher')
 with check ((select app_private.is_admin()) and id <> (select auth.uid()) and role = 'teacher');

create function app_private.new_teacher() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.teacher_profiles(id,display_name,email)
  values(new.id,coalesce(nullif(left(trim(new.raw_user_meta_data->>'display_name'),120),''),'Lehrkraft'),coalesce(new.email,''));
  return new;
end;
$$;
revoke all on function app_private.new_teacher() from public, anon, authenticated;
create trigger deutschpros_teacher_created after insert on auth.users for each row execute function app_private.new_teacher();

create table public.courses (
 id uuid primary key default gen_random_uuid(),
 name text not null unique check (length(trim(name)) between 1 and 80),
 created_by uuid references public.teacher_profiles(id) on delete set null default auth.uid(),
 created_at timestamptz not null default now()
);
create table public.students (
 id uuid primary key default gen_random_uuid(),
 course_id uuid not null references public.courses(id) on delete restrict,
 student_no integer not null check (student_no > 0),
 label text not null default '' check (length(label) <= 100),
 language text not null default '' check (length(language) <= 80),
 level text not null default '' check (level in ('','Alphabetisierung','A1','A2','B1','B2')),
 active boolean not null default true,
 created_at timestamptz not null default now(),
 unique(course_id,student_no)
);
create table app_private.student_credentials (
 student_id uuid primary key references public.students(id) on delete cascade,
 code_hash text not null,
 rotated_at timestamptz not null default now()
);
alter table app_private.student_credentials enable row level security;
revoke all on app_private.student_credentials from public,anon,authenticated;

create table public.vocabulary_lists (
 id uuid primary key default gen_random_uuid(),
 title text not null check (length(trim(title)) between 1 and 200),
 language text not null check (length(trim(language)) between 1 and 80),
 entries jsonb not null default '[]'::jsonb check (jsonb_typeof(entries)='array'),
 revision integer not null default 1,
 created_by uuid references public.teacher_profiles(id) on delete set null default auth.uid(),
 created_at timestamptz not null default now()
);
create table public.student_vocabulary (
 student_id uuid not null references public.students(id) on delete cascade,
 list_id uuid not null references public.vocabulary_lists(id) on delete restrict,
 assigned_at timestamptz not null default now(),
 primary key(student_id,list_id)
);
create table public.learning_assignments (
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references public.students(id) on delete cascade,
 week_start date not null,
 kind text not null check(kind in ('vocabulary','grammar')),
 title text not null check(length(trim(title)) between 1 and 200),
 list_id uuid references public.vocabulary_lists(id) on delete restrict,
 mode text not null check(mode in ('Karteikarten','Schreibmodus','Schnelllernen','Satzübungen','Lückentexte','Testsimulation')),
 minutes integer not null check(minutes between 1 and 600),
 created_by uuid references public.teacher_profiles(id) on delete set null default auth.uid(),
 created_at timestamptz not null default now()
);
create table public.test_templates (
 id uuid primary key default gen_random_uuid(),
 title text not null check(length(trim(title)) between 1 and 200),
 kind text not null check(kind in ('vocabulary','grammar')),
 questions jsonb not null check(jsonb_typeof(questions)='array'),
 grade_scale jsonb not null default '[95,80,65,50,25]'::jsonb,
 created_by uuid references public.teacher_profiles(id) on delete set null default auth.uid(),
 created_at timestamptz not null default now()
);
create table public.student_tests (
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references public.students(id) on delete cascade,
 template_id uuid references public.test_templates(id) on delete restrict,
 title text not null,
 questions_snapshot jsonb not null check(jsonb_typeof(questions_snapshot)='array'),
 grade_scale jsonb not null,
 access_token uuid not null unique default gen_random_uuid(),
 status text not null default 'draft' check(status in ('draft','open','submitted')),
 answers jsonb,
 points numeric,
 max_points numeric,
 grade text,
 created_at timestamptz not null default now()
);
create table public.practice_sessions (
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references public.students(id) on delete cascade,
 assignment_id uuid references public.learning_assignments(id) on delete set null,
 mode text not null,
 active_seconds integer not null check(active_seconds between 0 and 14400),
 happened_at timestamptz not null default now()
);

-- Approved staff share the same workspace; pending and blocked accounts read nothing.
do $$
declare t text;
begin
 foreach t in array array['courses','students','vocabulary_lists','student_vocabulary','learning_assignments','test_templates','student_tests','practice_sessions'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from anon, authenticated',t);
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
  execute format('create policy approved_staff_shared on public.%I for all to authenticated using ((select app_private.is_teacher())) with check ((select app_private.is_teacher()))',t);
 end loop;
end $$;
-- Course/student creation and access code rotation are atomic and server-side.
revoke insert on public.courses,public.students from authenticated;
revoke delete on public.courses,public.students,public.student_tests,public.practice_sessions from authenticated;
revoke insert,update on public.practice_sessions from authenticated;

create function app_private.issue_students(p_course_id uuid,p_count integer)
returns table(student_id uuid,student_no integer,access_code text)
language plpgsql security definer set search_path = '' as $$
declare n integer; i integer; s uuid; c text;
begin
 if not app_private.is_teacher() then raise exception 'Zugriff nicht erlaubt'; end if;
 if p_count < 1 or p_count > 100 then raise exception '1 bis 100 Zugänge'; end if;
 perform 1 from public.courses where id=p_course_id for update;
 if not found then raise exception 'Kurs nicht gefunden'; end if;
 select coalesce(max(st.student_no),0) into n from public.students st where st.course_id=p_course_id;
 for i in 1..p_count loop
  c := upper(encode(extensions.gen_random_bytes(5),'hex'));
  insert into public.students(course_id,student_no) values(p_course_id,n+i) returning id into s;
  insert into app_private.student_credentials(student_id,code_hash) values(s,extensions.crypt(c,extensions.gen_salt('bf',10)));
  student_id:=s; student_no:=n+i; access_code:=c; return next;
 end loop;
end $$;
revoke all on function app_private.issue_students(uuid,integer) from public,anon,authenticated;
grant execute on function app_private.issue_students(uuid,integer) to authenticated;

create function app_private.create_course(p_name text,p_count integer)
returns table(course_id uuid,student_id uuid,student_no integer,access_code text)
language plpgsql security definer set search_path = '' as $$
declare c_id uuid;
begin
 if not app_private.is_teacher() then raise exception 'Zugriff nicht erlaubt'; end if;
 if p_count < 1 or p_count > 100 then raise exception '1 bis 100 Zugänge'; end if;
 insert into public.courses(name,created_by) values(trim(p_name),auth.uid()) returning id into c_id;
 return query select c_id,q.student_id,q.student_no,q.access_code from app_private.issue_students(c_id,p_count) q;
end $$;
revoke all on function app_private.create_course(text,integer) from public,anon,authenticated;
grant execute on function app_private.create_course(text,integer) to authenticated;

create function public.dp_create_course(p_name text,p_count integer)
returns table(course_id uuid,student_id uuid,student_no integer,access_code text)
language sql security invoker set search_path = '' as $$
 select * from app_private.create_course(p_name,p_count)
$$;
create function public.dp_add_students(p_course_id uuid,p_count integer)
returns table(student_id uuid,student_no integer,access_code text)
language sql security invoker set search_path = '' as $$
 select * from app_private.issue_students(p_course_id,p_count)
$$;
revoke all on function public.dp_create_course(text,integer),public.dp_add_students(uuid,integer) from public,anon,authenticated;
grant execute on function public.dp_create_course(text,integer),public.dp_add_students(uuid,integer) to authenticated;
