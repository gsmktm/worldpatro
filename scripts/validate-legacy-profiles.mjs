import assert from "node:assert/strict";
import {LEGACY_RECORDS,LEGACY_CATEGORIES} from "../src/lib/history/nepal-legacy.ts";
import {getLegacyProfile,legacyProgress} from "../src/lib/history/legacy-profiles.ts";
import {createResearchQueue,LEGACY_AGENTS} from "../src/lib/history/legacy-agents.ts";
assert.equal(legacyProgress().target,999);
assert.equal(legacyProgress().indexed,LEGACY_RECORDS.length);
assert.equal(legacyProgress().remaining,999-LEGACY_RECORDS.length);
assert.equal(getLegacyProfile("invalid"),null);
for(const r of LEGACY_RECORDS){const p=getLegacyProfile(r.id);assert(p);assert.equal(p.chart.status,"not-calculated");for(const c of [...p.work,...p.contributions,...p.controversies])assert(c.source.url.startsWith("https://")&&c.text&&c.when);}
const queue=createResearchQueue();assert.equal(queue.length,LEGACY_RECORDS.length);assert.equal(new Set(queue.map(x=>x.profileId)).size,queue.length);
const cats=LEGACY_AGENTS.flatMap(a=>[...a.categories]);assert.equal(new Set(cats).size,Object.keys(LEGACY_CATEGORIES).length);assert.equal(cats.length,Object.keys(LEGACY_CATEGORIES).length);
console.log("Legacy profile coverage and research queue checks passed.");
