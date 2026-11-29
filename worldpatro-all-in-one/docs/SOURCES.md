# Source verification plan
Candidate references (not imported or independently audited in this release):
- Nepal Panchanga Nirnayak Bikas Samiti: seek official BS month lengths and festival publications, permission and historical coverage.
- Nepal Sambat: seek reviewed tables from recognized calendar scholars and cultural institutions; document lunar month, leap month and day naming conventions.
- Indian national calendar: https://www.india.gov.in/ (reference verification pending).
- JPL Horizons: https://ssd.jpl.nasa.gov/horizons/ (future astronomy validation).
- IANA: https://www.iana.org/time-zones (timezone conventions).
- Unicode CLDR: https://cldr.unicode.org/ (localization).
- Hong Kong Observatory: https://www.hko.gov.hk/ (Chinese calendar reference).

Review workflow: acquire legally usable dataset, document edition and convention, compare independent sources, verify boundaries and round trips, record reviewer and license, hash exact bytes, approve, import. Do not scrape or redistribute proprietary data without permission. A checksum proves integrity, not truth. Reject uncertain or unsupported dates. Hijri observational dates and Tibetan variants require explicit regional conventions.

## V0.2 research (2026-11-29)
- https://npns.gov.np/content/15/notification-regarding-acceptance-of-the-calendar/ — official approval notice; redistribution permission not established.
- https://namunaone.github.io/nMiti/docs.html — reported CC0 data / MIT code; core 1975–2083, projected tail excluded. Raw files not acquired.
- https://rjach.github.io/sambat/explanation/calendar-data.html — Apache-2.0 project; reported official reference checks 2082–2083, disputes 1989,1991,1993,2004,2062. Raw files and notices not acquired.
- https://github.com/sanamhub/nepdate — reported MIT; not government affiliated; future range not accepted as official.
- https://www.nepal-lipi.com/wp-content/uploads/2024/11/NS1145-12-month-calendar-for-nlo.pdf — Nepal Sambat reference; redistribution permission unknown.
- https://trisambat.com/about?lang=en — astronomical Nepal Sambat approach; possible one-day differences, no dataset license established.
No datasets bundled or approved. Obtain exact files, licenses, source checksums and independent review before importing. Nepal Sambat local_date must identify leap months and actual civil days uniquely; simple tithi labels are insufficient.