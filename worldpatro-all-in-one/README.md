# WorldPatro OS Core Engine V0.2
Nepal-first calendar research prototype. Nine calendar interfaces, two algorithmic implementations. No production deployment.

## Local Docker setup
Install Docker and Compose. Copy `.env.example` to `.env`, replace the password, then run `docker compose up --build`. Open http://localhost:3000 and API documentation at http://localhost:8000/docs. Stop with `docker compose down` (keeps database volume). No public ports are bound by default.

## Without Docker
Backend: `cd backend; python -m venv .venv; source .venv/bin/activate; pip install -r requirements.txt; uvicorn main:app --port 8000`.
Frontend in another terminal: `cd web; npm install; npm run dev`.
Tests: from backend, `PYTHONPATH=. pytest -q`.

## Calendar coverage
Gregorian and Indian national Shaka are algorithmic. BS, Nepal Sambat, Hindu Vikram Samvat, Hijri, Hebrew, Chinese and Tibetan are table adapters awaiting approved data. No date estimates are substituted. Gregorian uses proleptic Gregorian dates. Shaka follows the March 21 leap-year / March 22 ordinary-year start convention. Historical applicability is not independently certified. Table local identifiers must be unique, including leap-month qualifiers where needed. Each table currently supports one convention per calendar.

## Data onboarding
Place `<calendar-id>.csv` and `<calendar-id>.json` in backend/data. CSV columns: `ad,local_date`. Use real reviewed mappings only. JSON fields: source, license, reviewer, sha256, convention, status (approved). Compute SHA-256 from exact CSV bytes. Restart API. Approval metadata is a local trust assertion, not independent verification; maintain reviewer evidence and restrict filesystem access. The loader rejects missing provenance, duplicate mappings and mismatched hashes. See docs/SOURCES.md.

## Limitations
PostgreSQL schema is provided and initialized by Compose, but the API currently uses in-memory CSV adapters, not PostgreSQL queries. Panchang endpoint computes indices from caller-supplied angles only; no ephemeris, live astronomy, festival rules, or astrological predictions. No authentication, payment, mobile native app, or production security audit. Frontend dependency installation/build and Docker integration have not been verified in this environment. Backend tests use the installed environment, not a fresh pinned install. Dependencies need lockfiles and vulnerability review before release. No external calendar data bundled.

## V0.2 PostgreSQL integration
Docker Compose starts the database and waits for readiness before starting the API. Use an alphanumeric local POSTGRES_PASSWORD (URL-reserved characters require encoding). With DATABASE_URL configured the API loads approved PostgreSQL mappings at startup; without it the original CSV mode remains available. Restart API following import. No automatic promotion or overwrite. For an existing V0.1 database, apply database/migrations/002.sql first with psql; do not delete the volume.

After independent review, place the actual mapping CSV and manifest in backend/data. Example command (filenames illustrative):

    docker compose exec api python import_data.py bs data/bs.csv data/bs.json --confirm-reviewed
    docker compose restart api

CSV columns: ad,local_date. Manifest keys: status (approved), source, license, reviewer, convention, sha256. Approval is an operator assertion, not proof of accuracy. Never approve test fixtures or projections as authoritative. The database accepts one active source per calendar; replacement requires a reviewed migration. See docs/SOURCES.md.

Verification: 18 local Python tests passed, including mocked PostgreSQL repository tests. Real PostgreSQL and Docker unavailable in build environment; Next.js dependency unavailable. See docs/BUILD_REPORT.txt. No production deployment. V0.2 does not bundle BS or NS mappings.

## V0.3 astronomy preview
GET `/api/v1/astronomy/snapshot?at=2024-04-08T18:21:00Z&lat=27.7172&lon=85.324&tz=Asia/Kathmandu` returns computed astronomy and Panchang with UTC boundaries. See docs/V03.md for limitations and AGPL dependency obligations. No JPL verification or approved BS/NS data yet. Run live DB tests only with a disposable database initialized with database/schema.sql and TEST_DATABASE_URL set. Never use production DB.

## V0.4 update
Five algorithmic adapters: Gregorian, Shaka, fixed Hebrew (pyluach 2.3.0), tabular civil Hijri, Chinese (Node ICU, Gregorian years 1900–2100). Chinese leap months use `bis`. Node is required on the backend. ICU version may affect results; pin and independently compare before release. Civil dates do not represent religious sunset or moon-sighting boundaries. BS, Nepal Sambat, Hindu Vikram Samvat and Tibetan remain approved-table adapters without data. No new reference dataset was imported. Run `cd backend && python verify_jpl.py` for a live Horizons comparison; inspect raw output and coordinate conventions before accepting it. No production deployment.

## V0.5 Jyotish preview
GET `/api/v1/jyotish/kundali?at=2024-01-01T00:00:00Z&lat=27.7172&lon=85.324` returns nine grahas, Lagna, seven divisional sign charts and Vimshottari periods. GET `/api/v1/jyotish/muhurat` accepts the same parameters plus `tz` and returns Panchang inputs only. The UI includes a sign-grid chart and expandable periods. Birth timestamps are sent in URL query strings; use locally only (server logs may contain them). No persistence is added.

Conventions: Lahiri, mean lunar nodes, whole signs, 365.25-day dasha year, sign-relative D60. These traditional formulas need independent practitioner/reference validation; D60 conventions vary and birth time sensitivity is high. No predictive claims. Swiss Ephemeris licensing remains a release gate.

V0.5 verification: see docs/TEST_REPORT.txt, JPL_REPORT.txt, BUILD_REPORT.txt and V05.md. Four calendar datasets remain unavailable; no mappings invented. No production deployment.

## V0.6 Personal OS
Apply database/migrations/003.sql to existing databases before startup. Generate a profile encryption key with `python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"` and set PROFILE_KEY in .env. Preserve the key securely. Personal API documentation is at /docs. Sessions are bearer tokens held in browser memory; eight-hour expiry. Calendar owners write, invited members read. Recurrence is bounded daily/weekly with fixed offset; no DST recurrence rules. Reminders are queryable due events, not push delivery. ICS supports a restricted timed-event subset; dependency unavailable locally, so ICS runtime untested. PWA caches public shell and public calendar snapshot only; private data is never intentionally cached. No private offline editing. Account deletion cascades through owned data. No rate limiting, recovery, MFA, or production TLS configuration yet. Do not expose publicly. Existing Kundali GET endpoint still has URL privacy limitations. No new verified calendar datasets. See actual reports in docs.

## V0.7 AI assistant
POST `/api/v1/assistant/ask` with `{"action":"knowledge","language":"ne","topic":"calendar"}`. Explicit actions: knowledge, convert, astronomy, kundali, chat. Chat is stateless and opt-in (`use_model:true`), unverified, and has no tool access. Never enter sensitive information. For optional local Ollama: `docker compose -f compose.yaml -f compose.ai.yaml up -d --build`, then `docker compose -f compose.yaml -f compose.ai.yaml exec ollama ollama pull qwen2.5:3b`. Model download requires internet. See docs/V07.md and actual reports. Existing database migrations still apply. No production deployment.

## V0.8 mobile preview
See `mobile/README.md` and `docs/V08.md`. Flutter source is uncompiled; generated native runners and widget targets are not included. Run bootstrap on an SDK-equipped machine. Existing backend remains compatible. No deployment.

## V0.9 audit
See docs/V09.md for the release decision and actual reports. Legacy GET Kundali removed; use POST. No production release.

## Consolidated V0.9.1 all-in-one
Use `./scripts/setup-local.sh` for a fresh local Docker installation. Use `./scripts/verify.sh` after installing dependencies; reports go to `docs/current/`. See `docs/ALL_IN_ONE.md` and the historical V09 release gates. This is not production certified.