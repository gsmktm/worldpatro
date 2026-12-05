import Link from "next/link";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import "@/app/styles/vidhan.css";
import {LEGACY_RECORDS,LEGACY_CATEGORIES,LEGACY_ERAS} from "@/lib/history/nepal-legacy";
import {getLegacyProfile,type HistoricalClaim} from "@/lib/history/legacy-profiles";
export function generateStaticParams(){return LEGACY_RECORDS.map(r=>({slug:r.id}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const p=getLegacyProfile((await params).slug);return {title:p?p.name+" · Nepal Legacy Atlas":"Profile not found"};}
function Claims({title,claims}:{title:string;claims:HistoricalClaim[]}){return <section className="vd-card"><h2>{title}</h2>{claims.length?claims.map((c,i)=><article key={i}><h3>{c.when}</h3><p>{c.text}</p><a href={c.source.url} target="_blank" rel="noopener noreferrer">{c.source.title} ↗</a><p><small>स्रोत हेरिएको: {c.source.accessed}</small></p></article>):<p>यस विषयको प्रमाणित विवरण थप्न बाँकी छ।</p>}</section>;}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const p=getLegacyProfile((await params).slug);if(!p)notFound();
 return <article className="vd-studio"><Link href="/app/legacy">← नेपाल ऐतिहासिक विरासत</Link>
 <header className="vd-hero"><p>ॐ · {LEGACY_CATEGORIES[p.category]}</p><h1>{p.name}</h1><p>{p.role}</p><p>{p.eras.map(e=>LEGACY_ERAS[e]).join(" · ")}</p><small>{p.reviewState==="index-only"?"प्रारम्भिक नाम अभिलेख":"स्रोतसहितको समीक्षाधीन मस्यौदा"}</small></header>
 <section className="vd-card"><h2>जन्म अभिलेख</h2>{p.birth?<><p>ईस्वी: {p.birth.ad||"अज्ञात"} · वि.सं.: {p.birth.bs||"अज्ञात"}</p><p>{p.birth.state==="secondary"?"द्वितीयक स्रोत; अभिलेखीय पुष्टि बाँकी":"एकभन्दा बढी स्रोतमा मिलेको जन्ममिति"}</p><a href={p.birth.source.url} target="_blank" rel="noopener noreferrer">{p.birth.source.title} ↗</a></>:<p>प्रमाणित जन्ममिति थप्न बाँकी।</p>}<p>जन्मसमय: अप्रमाणित</p></section>
 <div className="vd-grid"><Claims title="कार्य इतिहास" claims={p.work}/><Claims title="दस्तावेजित योगदान" claims={p.contributions}/><Claims title="विवाद, आलोचना र परिणाम" claims={p.controversies}/></div>
 <section className="vd-card"><h2>स्वतन्त्र ज्योतिष अध्ययन</h2><p>कुण्डली गणना गरिएको छैन। विश्वसनीय जन्मसमय, स्थान तथा ऐतिहासिक समयक्षेत्र आवश्यक छन्। ज्योतिषबाट व्यक्तिको नैतिकता वा मृत्युको निष्कर्ष निकालिँदैन।</p><Link href="/app/kundli">स्वतन्त्र कुण्डली साधन →</Link></section>
 <section className="vd-card"><h2>मूल अभिलेख</h2><a href={p.source} target="_blank" rel="noopener noreferrer">{p.sourceName} ↗</a><p>खाली विवरणले योगदान वा विवाद नभएको अर्थ दिँदैन। यो इतिहास अध्ययन हो, व्यक्तिको नैतिक वा राजनीतिक श्रेणीकरण होइन।</p></section></article>;
}
