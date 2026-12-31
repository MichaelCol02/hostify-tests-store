-- Cierra todas las sesiones abiertas de una cuenta. Lo usa el servidor cuando
-- llega una compra a una cuenta que nació con un código y nunca probó su correo.
-- Se puede ejecutar más de una vez.
CREATE OR REPLACE FUNCTION store_cerrar_sesiones(p_user UUID)
RETURNS VOID
LANGUAGE sql SECURITY DEFINER SET search_path = public
AS $$
  DELETE FROM auth.sessions WHERE user_id = p_user;
$$;
REVOKE ALL ON FUNCTION store_cerrar_sesiones(UUID) FROM PUBLIC, anon, authenticated;
SELECT 'listo' AS estado;
