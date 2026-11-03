-- схема базы данных YungFly
-- запуск: psql "$DATABASE_URL" -f db/schema.sql

CREATE EXTENSION IF NOT EXISTS "pgcrypto"; -- для gen_random_uuid()

CREATE TABLE IF NOT EXISTS countries (
  id            SERIAL PRIMARY KEY,
  slug          VARCHAR(60) UNIQUE NOT NULL, -- например 'tokyo' — совпадает с мок-id на фронтенде
  name          VARCHAR(120) NOT NULL,
  city          VARCHAR(120) NOT NULL,
  region        VARCHAR(60)  NOT NULL,
  lat           NUMERIC(8,4) NOT NULL,
  lon           NUMERIC(8,4) NOT NULL,
  image_url     TEXT,
  description   TEXT,
  rating        NUMERIC(2,1) DEFAULT 4.5,
  created_at    TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tours (
  id              SERIAL PRIMARY KEY,
  country_id      INTEGER NOT NULL REFERENCES countries(id) ON DELETE CASCADE,
  title           VARCHAR(160) NOT NULL,
  price           INTEGER NOT NULL,
  old_price       INTEGER,
  duration_nights INTEGER NOT NULL DEFAULT 7,
  badge           VARCHAR(40),        -- например '-30%', 'Хит продаж', 'Новинка'
  is_active       BOOLEAN DEFAULT true,
  created_at      TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS hotels (
  id                SERIAL PRIMARY KEY,
  country_id        INTEGER NOT NULL REFERENCES countries(id) ON DELETE CASCADE,
  name              VARCHAR(160) NOT NULL,
  image_url         TEXT,
  rating            NUMERIC(2,1) DEFAULT 4.5,
  stars             SMALLINT DEFAULT 4,
  beach_distance_m  INTEGER,          -- NULL, если направление не пляжное
  price_per_night   INTEGER NOT NULL,
  amenities         JSONB DEFAULT '[]'::jsonb,
  created_at        TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS users (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name           VARCHAR(120) NOT NULL,
  email          VARCHAR(160) UNIQUE NOT NULL,
  password_hash  TEXT NOT NULL,
  created_at     TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID REFERENCES users(id) ON DELETE SET NULL,
  tour_id          INTEGER REFERENCES tours(id) ON DELETE SET NULL,
  hotel_id         INTEGER REFERENCES hotels(id) ON DELETE SET NULL,
  traveler_name    VARCHAR(120) NOT NULL,
  traveler_email   VARCHAR(160) NOT NULL,
  travelers_count  SMALLINT DEFAULT 1,
  price            INTEGER NOT NULL,
  installment_months SMALLINT,        -- NULL при оплате полностью
  status           VARCHAR(30) DEFAULT 'confirmed', -- confirmed | pending | cancelled
  voucher_path     TEXT,              -- относительный путь до сгенерированного PDF
  qr_payload       TEXT,              -- данные, закодированные в QR-коде ваучера
  created_at       TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reviews (
  id           SERIAL PRIMARY KEY,
  country_id   INTEGER NOT NULL REFERENCES countries(id) ON DELETE CASCADE,
  author_name  VARCHAR(120) NOT NULL,
  rating       SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  text         TEXT NOT NULL,
  photo_url    TEXT,
  created_at   TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_tours_country ON tours(country_id);
CREATE INDEX IF NOT EXISTS idx_hotels_country ON hotels(country_id);
CREATE INDEX IF NOT EXISTS idx_bookings_tour ON bookings(tour_id);
CREATE INDEX IF NOT EXISTS idx_reviews_country ON reviews(country_id);
