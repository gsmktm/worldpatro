import Link from "next/link";

export const metadata = {
  title: "विधान · Vidhan · World Patro",
  description: "Cultural knowledge and respectful remembrance, with source and tradition boundaries."
};

export default function Page() {
  return <article style={{maxWidth:960,margin:"0 auto",padding:"clamp(16px,4vw,40px)"}}>
    <header>
      <p>ॐ · WORLD PATRO / VIDHAN</p>
      <h1>विधान — संस्कार र परम्परा</h1>
      <p>जन्मदेखि जीवनयात्रासम्मका संस्कार, परम्परा र सांस्कृतिक ज्ञानको अध्ययन।</p>
    </header>
    <section aria-labelledby="sanskar-title" style={{border:"1px solid currentColor",borderRadius:16,padding:24,marginBlock:24}}>
      <p>अध्याय ०१ · Chapter 01</p>
      <h2 id="sanskar-title">मृत्यु संस्कार · Antyeshti</h2>
      <p>अन्त्येष्टि, शोक, स्मरण र पारिवारिक परम्परासम्बन्धी शैक्षिक जानकारी। विधि समुदाय र परिवारअनुसार फरक हुन सक्छ।</p>
      <Link href="/app/vidhan/mrityu-sanskar">अध्याय खोल्नुहोस् · Open chapter →</Link>
    </section>
    <section aria-labelledby="study-title">
      <h2 id="study-title">सम्बन्धित अध्ययन साधन</h2>
      <p><Link href="/app/religions">धार्मिक परम्परा · Traditions</Link> · <Link href="/app/panchang">पञ्चाङ्ग · Panchang</Link></p>
      <p>जीवित व्यक्तिका जीवनी र व्यक्तिगत ज्योतिष अध्ययन यस अध्यायबाट अलग राखिन्छन्।</p>
    </section>
  </article>;
}
