export type VidhanArticle={slug:string;title:string;summary:string;body:string;sourceUrl:string;sourceName:string;tradition:string};
export const VIDHAN_SOURCE_DATE="2026-12-05";
const pashupati="https://pashupati.gov.np/services/";
const heritage="https://nepaliculturalheritage.com/life-events/";
const museum="https://www.sepulkralmuseum.de/en/exhibition/pashupatinath/";
export const VIDHAN_ARTICLES:readonly VidhanArticle[]=[
 {slug:"antyeshti",title:"अन्त्येष्टि",summary:"जीवनयात्राको अन्तिम संस्कार र सम्मानपूर्ण बिदाइ।",body:"नेपाली हिन्दू परम्परामा अन्त्येष्टिले दिवंगत व्यक्तिलाई सम्मानपूर्वक बिदाइ गर्ने धार्मिक र सामाजिक भूमिका निर्वाह गर्छ। पशुपति क्षेत्र विकास कोषले घाट सेवा र किरियापुत्री सेवाको विवरण प्रकाशित गरेको छ। संस्कारको वास्तविक विधि परिवार र समुदायको परम्पराअनुसार निर्धारण हुन्छ।",sourceUrl:pashupati,sourceName:"पशुपति क्षेत्र विकास कोष",tradition:"नेपाली हिन्दू परम्परा"},
 {slug:"ghat-sewa",title:"घाट सेवा",summary:"अन्तिम संस्कारमा परिवारलाई सहयोग गर्ने संस्थागत सेवा।",body:"पशुपतिनाथको बागमती किनारमा घाट सेवा सञ्चालन भएको कोषको प्रकाशित विवरणमा उल्लेख छ। सेवा उपलब्धता, आवश्यक कागजपत्र र शुल्कबारे सम्बन्धित निकायसँग प्रत्यक्ष पुष्टि गर्नु उपयुक्त हुन्छ।",sourceUrl:pashupati,sourceName:"पशुपति क्षेत्र विकास कोष",tradition:"पशुपति क्षेत्र"},
 {slug:"kriya",title:"किरिया र शोक",summary:"शोकाकुल परिवार, समुदाय र स्मरणको समय।",body:"किरिया र शोकको अवधि तथा अभ्यास परिवार र समुदायअनुसार फरक हुन्छ। सांस्कृतिक अभिलेखमा शोकका विविध अवधि र चरण वर्णित छन्। एउटै विधि सबैमा अनिवार्य ठान्नु हुँदैन।",sourceUrl:heritage,sourceName:"Nepali Cultural Heritage",tradition:"विविध नेपाली परम्परा"},
 {slug:"shraddha",title:"श्राद्ध र पितृस्मरण",summary:"दिवंगत पूर्वजप्रतिको श्रद्धा र स्मरण।",body:"नेपाली हिन्दू संस्कारमा श्राद्ध पितृस्मरणसँग सम्बन्धित छ। वार्षिक स्मरणको वास्तविक तिथि परिवारको परम्परा, अभिलेख र पञ्चाङ्गको आधारमा योग्य संस्कारविद्सँग पुष्टि गर्न सकिन्छ।",sourceUrl:heritage,sourceName:"Nepali Cultural Heritage",tradition:"नेपाली हिन्दू परम्परा"},
 {slug:"pashupati",title:"पशुपतिनाथ र बागमती",summary:"अन्तिम संस्कारसँग जोडिएको सांस्कृतिक स्थल।",body:"काठमाडौंको बागमती किनारस्थित पशुपतिनाथ क्षेत्र नेपाली हिन्दू अन्तिम संस्कारको महत्वपूर्ण सांस्कृतिक स्थल हो। यसको घाट र धार्मिक महत्त्वबारे Museum of Sepulchral Culture ले पनि विवरण प्रस्तुत गरेको छ। परिवारको गोपनीयता र शोकको सम्मान आवश्यक छ।",sourceUrl:museum,sourceName:"Museum of Sepulchral Culture",tradition:"पशुपति क्षेत्र"},
 {slug:"remembrance",title:"स्मृति र सांस्कृतिक निरन्तरता",summary:"श्रद्धा, परिवार र पुस्ताबीचको सम्बन्ध।",body:"स्मरण र वार्षिक श्राद्धले परिवारलाई आफ्ना दिवंगत पूर्वज सम्झने सांस्कृतिक अवसर दिन्छ। स्मृति अभिलेख तथ्य, मर्यादा र परिवारको गोपनीयतामा आधारित हुनुपर्छ। मृत्यु पुष्टि नभएको व्यक्तिको स्मृति अभिलेख बनाइँदैन।",sourceUrl:heritage,sourceName:"Nepali Cultural Heritage",tradition:"विविध नेपाली परम्परा"}
];
export function isVidhanEditorial(record:{slug:string;kind:string;status:string;sourceUrl:string;tradition:string}){
  return record.kind==="article"&&record.status==="published"&&record.slug.startsWith("vidhan-ritual-")&&record.tradition==="Vidhan"&&record.sourceUrl.startsWith("https://");
}
export function searchVidhan(query:string){
  const q=query.trim().toLowerCase();
  return VIDHAN_ARTICLES.filter(r=>[r.title,r.summary,r.body,r.tradition,r.slug].some(v=>v.toLowerCase().includes(q)));
}
