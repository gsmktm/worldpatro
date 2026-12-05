"use client";
import Link from "next/link";
import {legacyProgress} from "@/lib/history/legacy-profiles";
import {useState} from "react";
import {LEGACY_RECORDS,LEGACY_CATEGORIES,LEGACY_ERAS,filterLegacy} from "@/lib/history/nepal-legacy";
export default function LegacyStudio(){
 const [q,setQ]=useState(""),[category,setCategory]=useState(""),[era,setEra]=useState(""),[page,setPage]=useState(1);
 const rows=filterLegacy(q,category,era),pageSize=24,progress=legacyProgress();
 return <article className="vd-studio">
 <header className="vd-hero"><p>ॐ · WORLD PATRO · NEPAL LEGACY ATLAS</p><h1>नेपालको ऐतिहासिक विरासत</h1><p>प्राचीन कालदेखि वि.सं. २०८२ सम्म · इतिहास, सार्वजनिक योगदान र स्रोत</p><p>लक्ष्य {progress.target} · थप अध्ययन भएका {progress.enriched} · बाँकी नयाँ नाम {progress.remaining}</p><p>{LEGACY_RECORDS.length} प्रारम्भिक अभिलेख · {Object.keys(LEGACY_CATEGORIES).length} कार्यक्षेत्र · {Object.keys(LEGACY_ERAS).length} कालखण्ड</p></header>
 <p>पृथ्वीपथ यहाँ नेपाल एकीकरणको अध्ययन श्रेणी हो। कालखण्ड र कार्यक्षेत्रले राजनीतिक मूल्याङ्कन वा प्राथमिकता जनाउँदैनन्। पौराणिक परम्परा र ऐतिहासिक तथ्य अलग राखिएका छन्।</p>
 <label className="vd-search">नाम वा योगदान खोज्नुहोस्<input maxLength={80} value={q} onChange={e=>{setQ(e.target.value);setPage(1);}}/></label>
 <div className="vd-grid"><label>कार्य क्षेत्र<select value={category} onChange={e=>{setCategory(e.target.value);setPage(1);}}><option value="">सबै कार्यक्षेत्र</option>{Object.entries(LEGACY_CATEGORIES).map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
 <label>कालखण्ड<select value={era} onChange={e=>{setEra(e.target.value);setPage(1);}}><option value="">सबै कालखण्ड</option>{Object.entries(LEGACY_ERAS).map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label></div>
 <p role="status">{rows.length} अभिलेख</p>
 <div className="vd-grid">{rows.slice((page-1)*pageSize,page*pageSize).map(r=><section className="vd-card" key={r.id}><small>{LEGACY_CATEGORIES[r.category]}</small><h2><Link href={"/app/legacy/"+r.id}>{r.name}</Link></h2><p>{r.role}</p><p>{r.eras.map(e=>LEGACY_ERAS[e]).join(" · ")}</p>{r.kind==="traditional"&&<p>धार्मिक/साहित्यिक परम्परा</p>}<a href={r.source} target="_blank" rel="noopener noreferrer">{r.sourceName} ↗</a><p><Link href={"/app/legacy/"+r.id}>छुट्टै प्रोफाइल →</Link></p></section>)}</div>
 {!rows.length&&<p>यस श्रेणीका अभिलेख थप्न बाँकी छन् वा खोजसँग मिलेनन्।</p>}
 <nav aria-label="अभिलेख पृष्ठ"><button disabled={page===1} onClick={()=>setPage(page-1)}>← अघिल्लो</button> <span>{page} / {Math.max(1,Math.ceil(rows.length/pageSize))}</span> <button disabled={page*pageSize>=rows.length} onClick={()=>setPage(page+1)}>अर्को →</button></nav>
 <p>यो प्रारम्भिक ऐतिहासिक अनुक्रमणिका हो, पूर्ण जीवनी होइन। स्रोतको दाबी र मितिको विस्तृत समीक्षा आवश्यक हुन सक्छ।</p></article>;
}
