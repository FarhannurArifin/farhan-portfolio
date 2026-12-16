-- Foto profil komentar (opsional). Gambar sudah dipotong bulat-persegi & dikecilkan di perangkat
-- pengunjung (±480×480, < 300 KB) sebelum dikirim. Disimpan terpisah supaya daftar komentar tetap ringan.
-- Sembunyikan foto saja: UPDATE komentar SET ada_foto=0 WHERE id=123
ALTER TABLE komentar ADD COLUMN ada_foto INTEGER NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS foto (
  id    INTEGER PRIMARY KEY,   -- sama dengan komentar.id
  tipe  TEXT    NOT NULL,      -- image/jpeg | image/webp | image/png
  data  BLOB    NOT NULL
);
