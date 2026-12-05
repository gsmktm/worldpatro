# ॐ World Patro · विधान V1
Written: 2026-12-05 | Status: draft feature branch | Not published to production

## Scope
A new cultural learning section, beginning with मृत्यु संस्कार (Antyeshti). It is not a death prediction, targeting, or surveillance tool. Nepal's diverse ritual traditions are documented without treating one practice as compulsory.

## Routes
- /app/vidhan — chapter index
- /app/vidhan/mrityu-sanskar — educational chapter and remembrance archive placeholder
- Existing /app/people — independent evidence-based public biographies
- Existing /app/kundli — independent birth chart tool for personal, consensual use; no automated linking to remembrance.

## Editorial content model (proposed, not deployed)
RitualArticle: id, slug, title_ne, title_en, tradition_label, educational_text, source_refs, editorial_status, reviewed_at, reviewer_id, version.
MemorialArticle: id, display_name, verified_death_date, public_death_source_refs, biography_summary, source_refs, editorial_status, reviewed_at, version.
SourceReference: publisher, canonical_url, published_at, retrieved_at, claim_supported, verification_state.
No living-person record, speculative death date, death scoring, health inference, contact information or private birth details in the memorial archive. No automated monitoring of named individuals for death.

## Workflow
Draft → source verification → cultural review → human approval → publish → correction/retraction.
Only confirmed deaths supported by reliable public evidence qualify. Conflicting reports remain unpublished. Use the existing source registry and editorial workflow rather than a parallel intelligence system. Keep all unpublished data server-side, with authorized access and audit trail. Do not add real-person records in public Git fixtures.

## Astrology boundary
The existing birth chart system remains a separate voluntary study tool. Use verified input date/time and timezone, show missing birth time as unknown, do not fabricate lagna or divisional charts, and distinguish astronomical computation from traditional interpretation. No linkage between charts of living people and funeral planning or mortality predictions.

## Release checks
- Navigation and routes resolve; mobile/desktop, bilingual labels, accessible heading/link structure.
- No real personal records or secrets committed.
- No claim that ritual content is verified before editorial review.
- Existing typecheck, build, icon and navigation checks must pass.
- DB/API migrations, publishing workflow and verified historical content require later review; this branch includes no persistent records or new API.
