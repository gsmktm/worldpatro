import assert from "node:assert/strict";
import {LEGACY_RECORDS,LEGACY_CATEGORIES,LEGACY_ERAS,filterLegacy} from "../src/lib/history/nepal-legacy.ts";
assert.equal(LEGACY_RECORDS.length,69);
assert.equal(new Set(LEGACY_RECORDS.map(r=>r.id)).size,LEGACY_RECORDS.length);
assert(LEGACY_RECORDS.every(r=>Object.hasOwn(LEGACY_CATEGORIES,r.category)&&r.eras.length&&r.eras.every(e=>Object.hasOwn(LEGACY_ERAS,e))&&r.source.startsWith("https://")));
assert(filterLegacy("पृथ्वीनारायण","prithvipath","unification").length===1);
assert(filterLegacy("","governance","federal").length>0);
assert.equal(filterLegacy("no-match-xyz","","").length,0);
console.log("Nepal legacy index checks passed");
