-- ALERTA Seguridad Privada — Supabase Dynamic Landings Setup & UTF-8 Repair
-- Project: nemdeqatzapobaithylv (https://nemdeqatzapobaithylv.supabase.co)
-- Safe to re-run (idempotent) in Supabase Dashboard -> SQL Editor.

BEGIN;

-- 1. Repair column names if CSV was imported as Windows-1252 / ANSI (U+FFFD in attname)
DO $$
DECLARE
  rec RECORD;
  target_name TEXT;
BEGIN
  FOR rec IN
    SELECT attnum, attname
    FROM pg_attribute
    WHERE attrelid = 'public."Landing dinámica principal"'::regclass
      AND attnum IN (6, 9, 10, 11)
      AND NOT attisdropped
  LOOP
    IF position(chr(65533) IN rec.attname) > 0 THEN
      target_name := CASE rec.attnum
        WHEN 6  THEN 'Título de página'
        WHEN 9  THEN 'Metadescripción'
        WHEN 10 THEN 'Frase de búsqueda'
        WHEN 11 THEN 'Párrafo SEO amplio'
      END;
      IF target_name IS NOT NULL AND rec.attname <> target_name THEN
        EXECUTE format(
          'ALTER TABLE public.%I RENAME COLUMN %I TO %I',
          'Landing dinámica principal',
          rec.attname,
          target_name
        );
      END IF;
    END IF;
  END LOOP;
END $$;

-- 2. Enable RLS & grant read-only public SELECT access to anon + authenticated
ALTER TABLE public."Landing dinámica principal" ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public."Landing dinámica principal" TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_landing_dinamica_principal"
  ON public."Landing dinámica principal";
CREATE POLICY "public_read_landing_dinamica_principal"
  ON public."Landing dinámica principal"
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- 3. Performance B-tree indexes for slug lookup, /zonas directory filters & sitemaps
CREATE UNIQUE INDEX IF NOT EXISTS landing_dinamica_principal_slug_uidx
  ON public."Landing dinámica principal" ("Slug");
CREATE INDEX IF NOT EXISTS landing_dinamica_principal_ciudad_idx
  ON public."Landing dinámica principal" ("Ciudad o Zona");
CREATE INDEX IF NOT EXISTS landing_dinamica_principal_titulo_idx
  ON public."Landing dinámica principal" ("Titulo");
CREATE INDEX IF NOT EXISTS landing_dinamica_principal_frase_idx
  ON public."Landing dinámica principal" ("Frase de búsqueda");

-- 4. Repair corrupted U+FFFD Spanish tokens across all 1,740 rows
CREATE OR REPLACE FUNCTION pg_temp.fix_alerta_spanish_utf8(src TEXT)
RETURNS TEXT
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
  u TEXT := chr(65533);
  out_txt TEXT := src;
BEGIN
  IF out_txt IS NULL OR position(u IN out_txt) = 0 THEN
    RETURN out_txt;
  END IF;

  out_txt := replace(out_txt, 'Agust' || u || 'n', 'Agustín');
  out_txt := replace(out_txt, 'An' || u || 'huac', 'Anáhuac');
  out_txt := replace(out_txt, 'asignaci' || u || 'n', 'asignación');
  out_txt := replace(out_txt, 'atenci' || u || 'n', 'atención');
  out_txt := replace(out_txt, 'caracter' || u || 'sticas', 'características');
  out_txt := replace(out_txt, 'Ci' || u || 'nega', 'Ciénega');
  out_txt := replace(out_txt, 'comunicaci' || u || 'n', 'comunicación');
  out_txt := replace(out_txt, 'coordinaci' || u || 'n', 'coordinación');
  out_txt := replace(out_txt, 'cotizaci' || u || 'n', 'cotización');
  out_txt := replace(out_txt, 'Cotizaci' || u || 'n', 'Cotización');
  out_txt := replace(out_txt, 'definici' || u || 'n', 'definición');
  out_txt := replace(out_txt, 'Garc' || u || 'a', 'García');
  out_txt := replace(out_txt, 'gesti' || u || 'n', 'gestión');
  out_txt := replace(out_txt, 'Gonz' || u || 'lez', 'González');
  out_txt := replace(out_txt, 'Huinal' || u, 'Huinalá');
  out_txt := replace(out_txt, 'Jer' || u || 'nimo', 'Jerónimo');
  out_txt := replace(out_txt, 'Jim' || u || 'nez', 'Jiménez');
  out_txt := replace(out_txt, 'Ju' || u || 'rez', 'Juárez');
  out_txt := replace(out_txt, 'Le' || u || 'n', 'León');
  out_txt := replace(out_txt, 'Mar' || u || 'n', 'Marín');
  out_txt := replace(out_txt, 'mercanc' || u || 'a', 'mercancía');
  out_txt := replace(out_txt, 'Nicol' || u || 's', 'Nicolás');
  out_txt := replace(out_txt, 'n' || u || 'mero', 'número');
  out_txt := replace(out_txt, 'opci' || u || 'n', 'opción');
  out_txt := replace(out_txt, 'operaci' || u || 'n', 'operación');
  out_txt := replace(out_txt, 'organizaci' || u || 'n', 'organización');
  out_txt := replace(out_txt, 'Pesquer' || u || 'a', 'Pesquería');
  out_txt := replace(out_txt, 'planeaci' || u || 'n', 'planeación');
  out_txt := replace(out_txt, 'planificaci' || u || 'n', 'planificación');
  out_txt := replace(out_txt, 'protecci' || u || 'n', 'protección');
  out_txt := replace(out_txt, 'Sat' || u || 'lite', 'Satélite');
  out_txt := replace(out_txt, 'seg' || u || 'n', 'según');
  out_txt := replace(out_txt, 'selecci' || u || 'n', 'selección');
  out_txt := replace(out_txt, 'supervisi' || u || 'n', 'supervisión');
  out_txt := replace(out_txt, u || 'Buscas', '¿Buscas');
  out_txt := replace(out_txt, u || 'reas', 'áreas');
  out_txt := replace(out_txt, u || 'rea', 'Área');

  RETURN out_txt;
END;
$$;

UPDATE public."Landing dinámica principal"
SET
  "Titulo"             = pg_temp.fix_alerta_spanish_utf8("Titulo"),
  "Ciudad o Zona"      = pg_temp.fix_alerta_spanish_utf8("Ciudad o Zona"),
  "Estado"             = pg_temp.fix_alerta_spanish_utf8("Estado"),
  "Título de página"   = pg_temp.fix_alerta_spanish_utf8("Título de página"),
  "Excerpt"            = pg_temp.fix_alerta_spanish_utf8("Excerpt"),
  "Titulo de SEO"      = pg_temp.fix_alerta_spanish_utf8("Titulo de SEO"),
  "Metadescripción"    = pg_temp.fix_alerta_spanish_utf8("Metadescripción"),
  "Frase de búsqueda"  = pg_temp.fix_alerta_spanish_utf8("Frase de búsqueda"),
  "Párrafo SEO amplio" = pg_temp.fix_alerta_spanish_utf8("Párrafo SEO amplio");

-- 5. Prefix dynamic regional WhatsApp links with SW-
UPDATE public."Landing dinámica principal"
SET "Enlace de WhatsApp" = replace("Enlace de WhatsApp", '?text=Hola', '?text=SW-%20Hola')
WHERE "Enlace de WhatsApp" LIKE '%?text=Hola%'
  AND "Enlace de WhatsApp" NOT LIKE '%SW-%'
  AND "Enlace de WhatsApp" NOT LIKE '%SWRPS-%';

COMMIT;
