GRANT SELECT ON public.feedback_submissions TO authenticated;
CREATE POLICY "PYROTASK admins can read feedback submissions"
ON public.feedback_submissions
FOR SELECT
TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));