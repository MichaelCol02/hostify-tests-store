-- Refuerzo de seguridad (31 dic 2026). Se puede ejecutar más de una vez.
--
-- 1. Aplica el límite de aperturas por intento (era la migración 016, que no
--    había llegado a la base): un crédito ya no es barra libre.
-- 2. Crea un freno de uso compartido (store_limite) contra la fuerza bruta de
--    códigos y el abuso de las rutas con IA.
-- 3. Nadie puede cambiar desde el navegador el correo de su ficha: las compras
--    se abonan buscando por ese correo.

-- 1 ─ Límite de aperturas
ALTER TABLE test_attempts ADD COLUMN IF NOT EXISTS opens INTEGER NOT NULL DEFAULT 0;

CREATE OR REPLACE FUNCTION store_registrar_apertura(p_attempt UUID)
RETURNS INTEGER
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_veces INTEGER;
BEGIN
  UPDATE test_attempts SET opens = opens + 1 WHERE id = p_attempt RETURNING opens INTO v_veces;
  RETURN COALESCE(v_veces, 0);
END;
$$;
REVOKE ALL ON FUNCTION store_registrar_apertura(UUID) FROM PUBLIC, anon, authenticated;

-- 2 ─ Freno de uso
CREATE TABLE IF NOT EXISTS store_limites (
  clave TEXT NOT NULL,
  ventana TIMESTAMPTZ NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (clave, ventana)
);
ALTER TABLE store_limites ENABLE ROW LEVEL SECURITY; -- sin políticas: solo el servidor

CREATE OR REPLACE FUNCTION store_limite(p_clave TEXT, p_max INTEGER, p_segundos INTEGER)
RETURNS BOOLEAN
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_ventana TIMESTAMPTZ := to_timestamp(floor(extract(epoch FROM now()) / p_segundos) * p_segundos);
  v_n INTEGER;
BEGIN
  INSERT INTO store_limites (clave, ventana, n) VALUES (p_clave, v_ventana, 1)
  ON CONFLICT (clave, ventana) DO UPDATE SET n = store_limites.n + 1
  RETURNING n INTO v_n;
  -- Limpieza ocasional de ventanas viejas.
  IF random() < 0.02 THEN
    DELETE FROM store_limites WHERE ventana < now() - INTERVAL '40 days';
  END IF;
  RETURN v_n <= p_max;
END;
$$;
REVOKE ALL ON FUNCTION store_limite(TEXT, INTEGER, INTEGER) FROM PUBLIC, anon, authenticated;

-- 3 ─ La ficha solo se lee desde el navegador; la crea y la cambia el servidor.
--     (El registro la inserta con el correo de la propia sesión.)
DROP POLICY IF EXISTS "Users can update own data" ON users;
DROP POLICY IF EXISTS "Users can insert own data" ON users;
CREATE POLICY "Users can insert own data" ON users FOR INSERT
  WITH CHECK (auth.uid() = id AND lower(email) = lower(auth.jwt() ->> 'email'));

SELECT 'listo' AS estado;
