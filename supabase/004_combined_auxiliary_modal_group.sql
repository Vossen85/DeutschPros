-- Add the combined category without changing existing individual assignments.
alter table public.learning_assignments
  drop constraint learning_assignments_check,
  add constraint learning_assignments_check check (grammar_group is null or (kind='grammar' and grammar_group in ('all','regular','stem','stem-e-i','stem-e-ie','stem-a-ae','stem-au-aeu','stem-o-oe','aux','modal','aux-modal','separable','reflexive','reflexive-separable','other')));
