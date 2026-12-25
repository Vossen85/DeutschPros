-- Allow imperative learning assignments without changing existing records.
alter table public.learning_assignments
  drop constraint learning_assignments_check,
  add constraint learning_assignments_check check (grammar_group is null or (kind='grammar' and grammar_group in ('all','regular','stem','stem-e-i','stem-e-ie','stem-a-ae','stem-au-aeu','stem-o-oe','aux','modal','aux-modal','separable','reflexive','reflexive-separable','other','imp-all','imp-regular','imp-e-ending','imp-e-i','imp-e-ie','imp-no-umlaut','imp-special','imp-separable','imp-reflexive','imp-reflexive-separable')));
