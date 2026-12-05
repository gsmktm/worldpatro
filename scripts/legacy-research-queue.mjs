import {createResearchQueue} from "../src/lib/history/legacy-agents.ts";
import {legacyProgress} from "../src/lib/history/legacy-profiles.ts";
console.log(JSON.stringify({progress:legacyProgress(),jobs:createResearchQueue(),note:"Research task manifest only. No agent invocation, monitoring, external writes or automatic publication."},null,2));
