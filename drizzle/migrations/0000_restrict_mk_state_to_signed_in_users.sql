REVOKE ALL ON TABLE public.mk_state FROM anon;
REVOKE DELETE ON TABLE public.mk_state FROM authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.mk_state TO authenticated;
GRANT ALL ON TABLE public.mk_state TO service_role;

DROP POLICY "public update mk_state" ON public.mk_state;
DROP POLICY "public write mk_state" ON public.mk_state;
DROP POLICY "public read mk_state" ON public.mk_state;

CREATE POLICY "signed-in shared read" ON public.mk_state
  FOR SELECT TO authenticated
  USING ((select auth.uid()) IS NOT NULL AND id = 'singleton');

CREATE POLICY "signed-in shared insert" ON public.mk_state
  FOR INSERT TO authenticated
  WITH CHECK ((select auth.uid()) IS NOT NULL AND id = 'singleton');

CREATE POLICY "signed-in shared update" ON public.mk_state
  FOR UPDATE TO authenticated
  USING ((select auth.uid()) IS NOT NULL AND id = 'singleton')
  WITH CHECK ((select auth.uid()) IS NOT NULL AND id = 'singleton');