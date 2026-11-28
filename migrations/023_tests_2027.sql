-- Registra los 7 tests nuevos de 2027 (incluye Las inteligencias de tu hijo).
-- Solo toca store_tests. Se puede ejecutar mas de una vez.
-- Salen a la venta el 28 de noviembre de 2026 (lib/catalog.ts). Se registran
-- desde ya para que el pase total de Black Friday pueda crear sus codigos.
INSERT INTO store_tests (id, name, description, price, free_questions, url, credit_cost) VALUES
  ('inteligencias-hijo', 'Las inteligencias de tu hijo', 'Las 8 inteligencias de tu hijo y como aprende mejor.', 5, 0, 'interno:inteligencias-hijo', 1),
  ('florecimiento', 'Tu nivel de florecimiento', 'Tu bienestar en seis pilares y un plan para florecer.', 5, 0, 'interno:florecimiento', 1),
  ('intimidad-matrimonio', 'La intimidad en tu matrimonio', 'La intimidad de tu matrimonio en seis dimensiones.', 5, 0, 'interno:intimidad-matrimonio', 1),
  ('listo-para-amar', 'Listo para amar', 'Para solteros: que tan listo estas para una relacion sana.', 5, 0, 'interno:listo-para-amar', 1),
  ('cronotipo', 'Tu cronotipo', 'Tu reloj interno y tu horario ideal.', 5, 0, 'interno:cronotipo', 1),
  ('nivel-enfoque', 'Tu nivel de enfoque', 'Tu enfoque en seis dimensiones y una rutina para mejorarlo.', 5, 0, 'interno:nivel-enfoque', 1),
  ('calidez-firmeza', 'Como te perciben: calidez y firmeza', 'La impresion que dejas: tu calidez y tu firmeza.', 5, 0, 'interno:calidez-firmeza', 1)
ON CONFLICT (id) DO UPDATE
  SET name = EXCLUDED.name, description = EXCLUDED.description,
      url = EXCLUDED.url, credit_cost = EXCLUDED.credit_cost;
SELECT id, name, url, credit_cost FROM store_tests
WHERE id IN ('inteligencias-hijo','florecimiento','intimidad-matrimonio','listo-para-amar','cronotipo','nivel-enfoque','calidez-firmeza');

-- Lanzados el 28 de noviembre de 2026: tres codigos de regalo por cada uno.
SELECT 'inteligencias-hijo' AS test, * FROM store_codigos_lanzamiento('inteligencias-hijo', 'HIJO')
UNION ALL SELECT 'florecimiento', * FROM store_codigos_lanzamiento('florecimiento', 'FLOR')
UNION ALL SELECT 'intimidad-matrimonio', * FROM store_codigos_lanzamiento('intimidad-matrimonio', 'INTIMIDAD')
UNION ALL SELECT 'listo-para-amar', * FROM store_codigos_lanzamiento('listo-para-amar', 'AMAR')
UNION ALL SELECT 'cronotipo', * FROM store_codigos_lanzamiento('cronotipo', 'CRONO')
UNION ALL SELECT 'nivel-enfoque', * FROM store_codigos_lanzamiento('nivel-enfoque', 'ENFOQUE')
UNION ALL SELECT 'calidez-firmeza', * FROM store_codigos_lanzamiento('calidez-firmeza', 'CALIDEZ');
