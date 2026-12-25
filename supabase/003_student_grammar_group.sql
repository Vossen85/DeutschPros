alter table public.learning_assignments add column grammar_group text check (grammar_group is null or (kind='grammar' and grammar_group in ('all','regular','stem','stem-e-i','stem-e-ie','stem-a-ae','stem-au-aeu','stem-o-oe','aux','modal','separable','reflexive','reflexive-separable','other')));
create or replace function app_private.student_snapshot(p_token text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare sid uuid := app_private.student_session_id(p_token); start_week timestamptz := date_trunc('week',now() at time zone 'Europe/Berlin') at time zone 'Europe/Berlin';
begin
 if sid is null then return null; end if;
 return jsonb_build_object(
 'student',(select jsonb_build_object('id',s.id,'number',s.student_no,'label',s.label,'language',s.language,'level',s.level,'course',c.name) from public.students s join public.courses c on c.id=s.course_id where s.id=sid),
 'vocabulary',coalesce((select jsonb_agg(jsonb_build_object('id',v.id,'title',v.title,'language',v.language,'entries',v.entries,'revision',v.revision) order by sv.assigned_at) from public.student_vocabulary sv join public.vocabulary_lists v on v.id=sv.list_id where sv.student_id=sid),'[]'::jsonb),
 'assignments',coalesce((select jsonb_agg(jsonb_build_object('id',a.id,'week_start',a.week_start,'kind',a.kind,'title',a.title,'list_id',a.list_id,'grammar_group',a.grammar_group,'mode',a.mode,'minutes',a.minutes) order by a.week_start desc,a.created_at) from public.learning_assignments a where a.student_id=sid),'[]'::jsonb),
 'tests',coalesce((select jsonb_agg(jsonb_build_object('id',t.id,'title',t.title,'status',t.status,'points',case when t.status='submitted' then t.points end,'max_points',case when t.status='submitted' then t.max_points end,'grade',case when t.status='submitted' then t.grade end,'created_at',t.created_at) order by t.created_at desc) from public.student_tests t where t.student_id=sid and t.status in ('open','submitted')),'[]'::jsonb),
 'week_seconds',coalesce((select sum(ps.active_seconds) from public.practice_sessions ps where ps.student_id=sid and ps.happened_at>=start_week),0),
 'assignment_seconds',coalesce((select jsonb_object_agg(x.assignment_id::text,x.seconds) from (select ps.assignment_id,sum(ps.active_seconds) seconds from public.practice_sessions ps where ps.student_id=sid and ps.assignment_id is not null and ps.happened_at>=start_week group by ps.assignment_id) x),'{}'::jsonb)
 );
end $$;
