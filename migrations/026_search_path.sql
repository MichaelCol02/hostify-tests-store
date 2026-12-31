-- La función de códigos de lanzamiento fija su search_path (aviso del revisor de Supabase).
ALTER FUNCTION store_codigos_lanzamiento(TEXT, TEXT, INTEGER) SET search_path = public;
SELECT 'listo' AS estado;
