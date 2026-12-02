CREATE OR REPLACE FUNCTION public.is_staff(_uid uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _uid AND role IN ('user','admin'))
$$;

CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $function$
BEGIN
  INSERT INTO public.profiles (user_id, full_name, email, cargo)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''), NEW.email, COALESCE(NEW.raw_user_meta_data ->> 'cargo', ''));
  IF lower(NEW.email) LIKE '%@diretriz.cnt.br' THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user');
  END IF;
  RETURN NEW;
END;
$function$;

DROP POLICY IF EXISTS "Authenticated can view empresas" ON public.empresas;
DROP POLICY IF EXISTS "Authenticated can update empresas" ON public.empresas;
CREATE POLICY "Staff can view empresas" ON public.empresas FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Staff can update empresas" ON public.empresas FOR UPDATE TO authenticated USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()));

DROP POLICY IF EXISTS "Authenticated can view xmls" ON public.xmls_armazenados;
DROP POLICY IF EXISTS "Authenticated can update xmls" ON public.xmls_armazenados;
CREATE POLICY "Staff can view xmls" ON public.xmls_armazenados FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Staff can update xmls" ON public.xmls_armazenados FOR UPDATE TO authenticated USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()));

DROP POLICY IF EXISTS "Authenticated can view excel linhas" ON public.excel_linhas_armazenadas;
DROP POLICY IF EXISTS "Authenticated can update excel linhas" ON public.excel_linhas_armazenadas;
CREATE POLICY "Staff can view excel linhas" ON public.excel_linhas_armazenadas FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Staff can update excel linhas" ON public.excel_linhas_armazenadas FOR UPDATE TO authenticated USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()));

DROP POLICY IF EXISTS "Authenticated can view fechamentos" ON public.fechamentos_mensais;
DROP POLICY IF EXISTS "Authenticated can update fechamentos" ON public.fechamentos_mensais;
DROP POLICY IF EXISTS "Authenticated can delete fechamentos" ON public.fechamentos_mensais;
CREATE POLICY "Staff can view fechamentos" ON public.fechamentos_mensais FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));
CREATE POLICY "Staff can update fechamentos" ON public.fechamentos_mensais FOR UPDATE TO authenticated USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()));
CREATE POLICY "Staff can delete fechamentos" ON public.fechamentos_mensais FOR DELETE TO authenticated USING (public.is_staff(auth.uid()));