-- Auto-create profile and default pipeline stages on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_stage_id UUID;
BEGIN
  -- Create profile
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', NULL)
  )
  ON CONFLICT (id) DO NOTHING;

  -- Create default pipeline stages
  INSERT INTO public.pipeline_stages (user_id, name, color, position) VALUES
    (NEW.id, 'Nuevo Lead', '#6366f1', 0),
    (NEW.id, 'Contactado', '#8b5cf6', 1),
    (NEW.id, 'Interesado', '#f59e0b', 2),
    (NEW.id, 'Propuesta Enviada', '#3b82f6', 3),
    (NEW.id, 'Cerrado', '#10b981', 4);

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
