import {LEGACY_RECORDS} from "./nepal-legacy.ts";
export const LEGACY_AGENTS=[
 {id:"historical",label:"इतिहास",categories:["tradition","statecraft","royal","prithvipath","rana"],subagents:["chronology","archive-sources"]},
 {id:"governance",label:"सार्वजनिक शासन",categories:["governance","justice","diplomacy"],subagents:["office-records","policy-effects"]},
 {id:"economy",label:"अर्थतन्त्र",categories:["industry"],subagents:["enterprise-history","public-economic-records"]},
 {id:"culture",label:"संस्कृति",categories:["spirituality","literature","art"],subagents:["published-works","cultural-history"]},
 {id:"knowledge",label:"ज्ञान",categories:["education","science"],subagents:["institutions","publications"]},
 {id:"society",label:"समाज",categories:["society","media"],subagents:["social-history","public-records"]},
 {id:"service",label:"सेवा तथा अन्वेषण",categories:["military","mountaineering","sports"],subagents:["service-history","documented-achievements"]}
] as const;
export const REVIEW_SUBAGENTS=["identity-and-deduplication","claim-source-review","birth-date-provenance","contrary-evidence","editorial-review"] as const;
export function createResearchQueue(){
 return LEGACY_RECORDS.map(r=>{
   const agent=LEGACY_AGENTS.find(a=>(a.categories as readonly string[]).includes(r.category));
   if(!agent)throw Error("Unassigned category: "+r.category);
   return {profileId:r.id,agent:agent.id,subagents:[...agent.subagents,...REVIEW_SUBAGENTS],source:r.source,status:"queued" as const};
 });
}
