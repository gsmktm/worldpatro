import Link from "next/link";

export const metadata = { title: "मृत्यु संस्कार · World Patro" };

const topics = [
  ["अन्त्येष्टि", "अन्तिम संस्कारका विविध सांस्कृतिक परम्पराको स्रोतसहित अध्ययन।"],
  ["शोक र किरिया", "परिवार र समुदायअनुसार फरक हुने शोक तथा किरिया विधिको अध्ययन।"],
  ["श्राद्ध र तर्पण", "पितृस्मरणका परम्परा, पञ्चाङ्ग र तिथिको सम्बन्धको अध्ययन।"],
  ["स्मृति अभिलेख", "निधन सार्वजनिक रूपमा पुष्टि भएका व्यक्तिको सम्मानपूर्ण, स्रोतमा आधारित ऐतिहासिक स्मरण।"]
];

export default function Page() {
  return <article style={{maxWidth:960,margin:"0 auto",padding:"clamp(16px,4vw,40px)"}}>
    <Link href="/app/vidhan">← विधान</Link>
    <header>
      <p>ॐ · अध्याय ०१</p>
      <h1>मृत्यु संस्कार</h1>
      <p>सम्मान · परम्परा · स्मरण</p>
    </header>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))",gap:16,marginBlock:24}}>
      {topics.map(([title,description])=><section key={title} style={{border:"1px solid currentColor",borderRadius:12,padding:18}}>
        <h2>{title}</h2><p>{description}</p><small>स्रोत समीक्षा बाँकी · Pending editorial review</small>
      </section>)}
    </div>
    <section>
      <h2>स्मृति अभिलेख</h2>
      <p>अहिले कुनै प्रमाणित स्मृति अभिलेख प्रकाशित गरिएको छैन। मृत्यु पुष्टि नभएका व्यक्तिको विवरण यस अध्यायमा राखिँदैन।</p>
      <p>कुनै व्यक्तिको मृत्यु मिति, आयु वा मृत्युयोगको अनुमान यस सेवाले गर्दैन।</p>
    </section>
    <p>धार्मिक जानकारी शैक्षिक प्रयोजनका लागि हो। परिवारको परम्परा र योग्य संस्कारविद्को मार्गदर्शनलाई सम्मान गर्नुहोस्।</p>
    <Link href="/app/panchang">पञ्चाङ्ग अध्ययन →</Link>
  </article>;
}
