CREATE TABLE calendar_systems (id text PRIMARY KEY, name text NOT NULL);
INSERT INTO calendar_systems VALUES ('ad','Gregorian'),('bs','Bikram Sambat'),('ns','Nepal Sambat'),('vs','Hindu Vikram Samvat'),('hijri','Islamic Hijri'),('hebrew','Hebrew'),('chinese','Chinese'),('tibetan','Tibetan'),('saka','Indian national calendar');
CREATE TABLE sources (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, calendar_id text REFERENCES calendar_systems, source_url text NOT NULL, license text NOT NULL, convention text NOT NULL, sha256 char(64) NOT NULL, reviewer text, status text NOT NULL CHECK(status IN ('pending','approved','rejected')), CHECK(status <> 'approved' OR reviewer IS NOT NULL));
CREATE TABLE calendar_dates (source_id bigint REFERENCES sources, ad_date date NOT NULL, local_date text NOT NULL, PRIMARY KEY(source_id,ad_date), UNIQUE(source_id,local_date));
CREATE VIEW approved_dates AS SELECT d.*,s.calendar_id,s.convention FROM calendar_dates d JOIN sources s ON s.id=d.source_id WHERE s.status='approved';

CREATE UNIQUE INDEX one_approved_source_per_calendar ON sources(calendar_id) WHERE status='approved';
CREATE TABLE IF NOT EXISTS wp_users(id BIGSERIAL PRIMARY KEY,username TEXT UNIQUE NOT NULL,salt TEXT NOT NULL,password_hash TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS wp_sessions(token_hash TEXT PRIMARY KEY,user_id BIGINT REFERENCES wp_users ON DELETE CASCADE,expires_at TIMESTAMPTZ NOT NULL);
CREATE TABLE IF NOT EXISTS wp_calendars(id BIGSERIAL PRIMARY KEY,owner_id BIGINT REFERENCES wp_users ON DELETE CASCADE,name TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS wp_members(calendar_id BIGINT REFERENCES wp_calendars ON DELETE CASCADE,user_id BIGINT REFERENCES wp_users ON DELETE CASCADE,PRIMARY KEY(calendar_id,user_id));
CREATE TABLE IF NOT EXISTS wp_events(id BIGSERIAL PRIMARY KEY,calendar_id BIGINT REFERENCES wp_calendars ON DELETE CASCADE,payload JSONB NOT NULL);
CREATE TABLE IF NOT EXISTS wp_birth(id BIGSERIAL PRIMARY KEY,user_id BIGINT REFERENCES wp_users ON DELETE CASCADE,ciphertext TEXT NOT NULL);