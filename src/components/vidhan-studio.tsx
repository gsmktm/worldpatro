"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {searchVidhan,VIDHAN_SOURCE_DATE,type VidhanArticle} from "@/lib/vidhan/catalog";
type Editorial={slug:string;title:string;summary:string;body:string;sourceUrl:string;updatedAt:string|null};
export default function VidhanStudio(){
 const [q,setQ]=useState("");
 const [records,setRecords]=useState<Editorial[]>([]);
 const [state,setState]=useState("loading");
 useEffect(()=>{
   const c=new AbortController();
   setState("loading");setRecords([]);
   fetch("/api/v1/vidhan?q="+encodeURIComponent(q),{signal:c.signal,cache:"no-store"})
    .then(async r=>{if(!r.ok)throw Error("Content service unavailable.");return r.json();})
    .then(v=>{if(!c.signal.aborted){setRecords(v.editorial);setState(v.editorialState);}})
    .catch(()=>{if(!c.signal.aborted)setState("unavailable");});
   return ()=>c.abort();
 },[q]);
 const catalog:readonly VidhanArticle[]=searchVidhan(q);
 return <article className="vd-studio">
   <Link href="/app/vidhan">← विधान</Link>
   <header className="vd-hero"><p>ॐ · WORLD PATRO · अध्याय ०१</p><h1>मृत्यु संस्कार</h1><p>सम्मान । परम्परा । स्मरण । सांस्कृतिक निरन्तरता</p><p>संस्कारका विधि परिवार र समुदायअनुसार फरक हुन्छन्।</p></header>
   <label className="vd-search">संस्कार खोज्नुहोस् · Search<input value={q} maxLength={80} onChange={e=>setQ(e.target.value)} placeholder="अन्त्येष्टि, किरिया, श्राद्ध…"/></label>
   <h2>स्रोतमा आधारित अध्ययन · Cultural library</h2><p>प्रारम्भिक स्रोत समीक्षा: {VIDHAN_SOURCE_DATE}</p>
   <div className="vd-grid">{catalog.map(r=><section className="vd-card" key={r.slug}><small>{r.tradition}</small><h3>{r.title}</h3><p>{r.summary}</p><details><summary>विस्तृत अध्ययन</summary><p>{r.body}</p></details><a href={r.sourceUrl} target="_blank" rel="noopener noreferrer">{r.sourceName} ↗</a></section>)}</div>
   {!catalog.length&&<p>मिल्दो प्रारम्भिक सामग्री भेटिएन।</p>}
   <h2>सम्पादकीय प्रकाशन · Reviewed publications</h2>
   {state==="loading"&&<p role="status">लोड हुँदैछ…</p>}
   {state==="unavailable"&&<p role="status">सम्पादकीय डेटाबेस उपलब्ध छैन। माथिका स्रोतमा आधारित सामग्री हेर्न सकिन्छ।</p>}
   {state==="available"&&!records.length&&<p>अहिले मिल्दो सम्पादकीय प्रकाशन छैन।</p>}
   <div className="vd-grid">{records.map(r=><section className="vd-card" key={r.slug}><h3>{r.title}</h3><p>{r.summary}</p><details><summary>विस्तृत अध्ययन</summary><p className="vd-body">{r.body}</p></details><a href={r.sourceUrl} target="_blank" rel="noopener noreferrer">मूल स्रोत ↗</a></section>)}</div>
   <section className="vd-card"><h2>स्मृति र मर्यादा</h2><p>दिवंगत व्यक्तिको सार्वजनिक रूपमा प्रमाणित इतिहासमात्र स्मरणको विषय हुन सक्छ। मृत्युको अनुमान, मृत्युयोग वा जीवित व्यक्तिको अन्तिम संस्कार योजना यस सेवामा छैन।</p><p>सांस्कृतिक मार्गदर्शनका लागि परिवार र योग्य संस्कारविद्सँग परामर्श गर्नुहोस्।</p><Link href="/app/panchang">पञ्चाङ्ग अध्ययन →</Link></section>
 </article>;
}
