-- Guestbook portofolio. Jalankan sekali: npx wrangler d1 migrations apply farhan-guestbook --remote
CREATE TABLE IF NOT EXISTS komentar (
  id     INTEGER PRIMARY KEY AUTOINCREMENT,
  nama   TEXT    NOT NULL,
  isi    TEXT    NOT NULL,
  waktu  INTEGER NOT NULL,           -- milidetik sejak 1970 (UTC)
  ip     TEXT    NOT NULL,           -- hash SHA-256 (bukan IP asli), hanya untuk batas kirim
  tampil INTEGER NOT NULL DEFAULT 1  -- 0 = disembunyikan oleh Farhan
);
CREATE INDEX IF NOT EXISTS komentar_tampil_id ON komentar (tampil, id DESC);
CREATE INDEX IF NOT EXISTS komentar_ip_waktu ON komentar (ip, waktu);
