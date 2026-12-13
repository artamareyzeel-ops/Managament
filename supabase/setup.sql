-- ============================================================================
-- OUR FUTURE — COUPLE SPACE (SUPABASE DATABASE & STORAGE SETUP)
-- Jalankan skrip ini di Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. TABEL PENGATURAN (SETTINGS)
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);

INSERT INTO settings (key, value) VALUES
  ('PIN', '123456'),
  ('RequirePIN', 'false'),
  ('AppTitle', 'Our Future'),
  ('Partner1', 'Aku'),
  ('Partner2', 'Kamu'),
  ('Partner1Email', ''),
  ('Partner2Email', ''),
  ('Anniversary', ''),
  ('Quote', 'Langkah kecil hari ini, untuk masa depan kita berdua.'),
  ('CouplePhoto', ''),
  ('FrameStyle', 'polaroid'),
  ('Theme', 'sakura'),
  ('ShowAmbient', 'true')
ON CONFLICT (key) DO NOTHING;

-- 2. TABEL TARGET TABUNGAN
CREATE TABLE IF NOT EXISTS targets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nama TEXT NOT NULL,
  target_nominal BIGINT NOT NULL DEFAULT 0,
  terkumpul BIGINT NOT NULL DEFAULT 0,
  deadline DATE,
  ikon TEXT DEFAULT '💖',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contoh target bawaan (hanya masuk jika tabel targets masih kosong)
INSERT INTO targets (nama, target_nominal, terkumpul, deadline, ikon)
SELECT 'Tabungan Nikah', 50000000, 0, '2027-12-01', '💍'
WHERE NOT EXISTS (SELECT 1 FROM targets);

INSERT INTO targets (nama, target_nominal, terkumpul, deadline, ikon)
SELECT 'Liburan Berdua', 10000000, 0, '2027-06-01', '✈️'
WHERE NOT EXISTS (SELECT 1 FROM targets WHERE nama = 'Liburan Berdua');

-- 3. TABEL TRANSAKSI KEUANGAN
CREATE TABLE IF NOT EXISTS transaksi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tanggal DATE NOT NULL DEFAULT CURRENT_DATE,
  tipe TEXT NOT NULL CHECK (tipe IN ('NABUNG', 'MASUK', 'KELUAR')),
  kategori TEXT NOT NULL,
  target_id UUID REFERENCES targets(id) ON DELETE SET NULL,
  nominal BIGINT NOT NULL CHECK (nominal > 0),
  oleh TEXT NOT NULL,
  catatan TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- TRIGGER OTOMATIS SINKRONISASI SALDO TARGET (Aman & Anti Bentrok)
CREATE OR REPLACE FUNCTION sync_target_balance()
RETURNS TRIGGER AS $$
BEGIN
  IF (TG_OP = 'INSERT') THEN
    IF NEW.target_id IS NOT NULL THEN
      IF NEW.tipe = 'NABUNG' THEN
        UPDATE targets SET terkumpul = terkumpul + NEW.nominal WHERE id = NEW.target_id;
      ELSIF NEW.tipe = 'KELUAR' THEN
        UPDATE targets SET terkumpul = GREATEST(0, terkumpul - NEW.nominal) WHERE id = NEW.target_id;
      END IF;
    END IF;
    RETURN NEW;
  ELSIF (TG_OP = 'DELETE') THEN
    IF OLD.target_id IS NOT NULL THEN
      IF OLD.tipe = 'NABUNG' THEN
        UPDATE targets SET terkumpul = GREATEST(0, terkumpul - OLD.nominal) WHERE id = OLD.target_id;
      ELSIF OLD.tipe = 'KELUAR' THEN
        UPDATE targets SET terkumpul = terkumpul + OLD.nominal WHERE id = OLD.target_id;
      END IF;
    END IF;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_sync_target_balance ON transaksi;
CREATE TRIGGER trg_sync_target_balance
AFTER INSERT OR DELETE ON transaksi
FOR EACH ROW EXECUTE FUNCTION sync_target_balance();

-- 4. TABEL JALAN-JALAN / DATE BUCKET LIST
CREATE TABLE IF NOT EXISTS places (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nama TEXT NOT NULL,
  lokasi TEXT DEFAULT '',
  maps_url TEXT DEFAULT '',
  kategori TEXT DEFAULT 'Kafe & Kuliner',
  status TEXT NOT NULL DEFAULT 'wishlist' CHECK (status IN ('wishlist', 'visited')),
  tanggal_kunjungan DATE,
  estimasi_biaya BIGINT DEFAULT 0,
  rating INT DEFAULT 0 CHECK (rating BETWEEN 0 AND 5),
  catatan TEXT DEFAULT '',
  foto_url TEXT DEFAULT '',
  oleh TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. TABEL ALBUM KENANGAN (MEMORIES)
CREATE TABLE IF NOT EXISTS memories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  judul TEXT NOT NULL,
  tanggal DATE NOT NULL DEFAULT CURRENT_DATE,
  lokasi TEXT DEFAULT '',
  cerita TEXT DEFAULT '',
  foto_url TEXT NOT NULL,
  mood TEXT DEFAULT '🥰 Bahagia',
  oleh TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PRIVATE BUCKET STORAGE UNTUK FOTO PASANGAN, TEMPAT, & KENANGAN
-- (Privasi penuh: foto hanya bisa dibuka lewat Signed URL oleh akun yang login)
INSERT INTO storage.buckets (id, name, public)
VALUES ('couple-media', 'couple-media', false)
ON CONFLICT (id) DO UPDATE SET public = false;

-- 7. ROW LEVEL SECURITY (HANYA AKUN LOGIN / AUTHENTICATED)
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE targets ENABLE ROW LEVEL SECURITY;
ALTER TABLE transaksi ENABLE ROW LEVEL SECURITY;
ALTER TABLE places ENABLE ROW LEVEL SECURITY;
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;

-- Bersihkan policy lama jika ada
DROP POLICY IF EXISTS "Auth only settings" ON settings;
DROP POLICY IF EXISTS "Auth only targets" ON targets;
DROP POLICY IF EXISTS "Auth only transaksi" ON transaksi;
DROP POLICY IF EXISTS "Auth only places" ON places;
DROP POLICY IF EXISTS "Auth only memories" ON memories;

CREATE POLICY "Auth only settings" ON settings
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Auth only targets" ON targets
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Auth only transaksi" ON transaksi
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Auth only places" ON places
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Auth only memories" ON memories
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Policy Storage Bucket Private (Hanya user login yang bisa baca/unggah/hapus)
DROP POLICY IF EXISTS "Auth select couple-media" ON storage.objects;
DROP POLICY IF EXISTS "Auth insert couple-media" ON storage.objects;
DROP POLICY IF EXISTS "Auth update couple-media" ON storage.objects;
DROP POLICY IF EXISTS "Auth delete couple-media" ON storage.objects;

CREATE POLICY "Auth select couple-media" ON storage.objects
  FOR SELECT TO authenticated USING (bucket_id = 'couple-media');

CREATE POLICY "Auth insert couple-media" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'couple-media');

CREATE POLICY "Auth update couple-media" ON storage.objects
  FOR UPDATE TO authenticated USING (bucket_id = 'couple-media');

CREATE POLICY "Auth delete couple-media" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'couple-media');

-- 8. AKTIFKAN REALTIME SYNC (Agar perubahan langsung tampil di HP pasangan)
DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE settings;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE targets;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE transaksi;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE places;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE memories;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
