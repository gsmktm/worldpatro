import {LEGACY_RECORDS} from "./nepal-legacy.ts";
export type Evidence={url:string;title:string;accessed:string};
export type HistoricalClaim={when:string;text:string;source:Evidence};
export type BirthRecord={ad:string|null;bs:string|null;precision:"day"|"year";source:Evidence;state:"secondary"|"corroborated"};
type Enrichment={birth:BirthRecord|null;work:HistoricalClaim[];contributions:HistoricalClaim[];controversies:HistoricalClaim[]};
const ENRICHMENTS:Record<string,Enrichment>={
  "prithvi-narayan": {
    "birth": {
      "ad": "1723-01-07",
      "bs": null,
      "precision": "day",
      "source": {
        "url": "https://en.wikipedia.org/wiki/Prithvi_Narayan_Shah",
        "title": "Prithvi Narayan Shah — secondary reference; date requires archival corroboration",
        "accessed": "2026-12-05"
      },
      "state": "secondary"
    },
    "work": [
      {
        "when": "1743–1775",
        "text": "गोरखा राज्यको शासन र एकीकरण अभियान।",
        "source": {
          "url": "https://en.wikipedia.org/wiki/Prithvi_Narayan_Shah",
          "title": "Biographical reference",
          "accessed": "2026-12-05"
        }
      },
      {
        "when": "1769",
        "text": "काठमाडौं उपत्यकाको विजयपछि एकीकृत राज्यको राजधानी काठमाडौंमा स्थापित।",
        "source": {
          "url": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
          "title": "नेपाल पर्यटन बोर्ड",
          "accessed": "2026-12-05"
        }
      }
    ],
    "contributions": [
      {
        "when": "1769",
        "text": "गोरखाबाट विस्तार भएको राज्यलाई काठमाडौं केन्द्रित शासनमा रूपान्तरण।",
        "source": {
          "url": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
          "title": "नेपाल पर्यटन बोर्ड",
          "accessed": "2026-12-05"
        }
      }
    ],
    "controversies": [
      {
        "when": "एकीकरण काल",
        "text": "नेपाल पर्यटन बोर्डले कीर्तिपुरसहित उपत्यकाका स्वतन्त्र राज्यहरूको विजय र राजनीतिक स्वायत्तताको अन्त्य वर्णन गरेको छ। यसका सामाजिक परिणामको विस्तृत बहुस्रोत अध्ययन बाँकी छ।",
        "source": {
          "url": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
          "title": "नेपाल पर्यटन बोर्ड",
          "accessed": "2026-12-05"
        }
      }
    ]
  },
  "jung-bahadur": {
    "birth": {
      "ad": "1817-06-18",
      "bs": null,
      "precision": "day",
      "source": {
        "url": "https://www.biographnepal.com/politicians/prime-minister/biography-of-jung-bahadur-rana/",
        "title": "Biograph Nepal — secondary biographical source",
        "accessed": "2026-12-05"
      },
      "state": "secondary"
    },
    "work": [
      {
        "when": "1846–1877",
        "text": "प्रधानमन्त्री र राणा शासनका संस्थापक।",
        "source": {
          "url": "https://www.biographnepal.com/politicians/prime-minister/biography-of-jung-bahadur-rana/",
          "title": "Biograph Nepal",
          "accessed": "2026-12-05"
        }
      }
    ],
    "contributions": [
      {
        "when": "1850–1854",
        "text": "युरोप भ्रमण र मुलुकी ऐन निर्माणसँग सम्बन्धित प्रशासनिक तथा कानुनी परिवर्तन।",
        "source": {
          "url": "https://www.biographnepal.com/politicians/prime-minister/biography-of-jung-bahadur-rana/",
          "title": "Biograph Nepal",
          "accessed": "2026-12-05"
        }
      }
    ],
    "controversies": [
      {
        "when": "1846 पछि",
        "text": "नेपाल पर्यटन बोर्डका अनुसार वंशानुगत प्रधानमन्त्री पदको स्थापना र राजाको प्रत्यक्ष शक्ति सीमित गर्ने शासन।",
        "source": {
          "url": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
          "title": "नेपाल पर्यटन बोर्ड",
          "accessed": "2026-12-05"
        }
      }
    ]
  },
  "bp-koirala": {
    "birth": {
      "ad": "1914-09-08",
      "bs": "1971-06-24",
      "precision": "day",
      "source": {
        "url": "https://radionepalonline.com/en/2023/07/22/359471.html",
        "title": "Radio Nepal — birth date; article contains unrelated death-date typo",
        "accessed": "2026-12-05"
      },
      "state": "corroborated"
    },
    "work": [
      {
        "when": "1959–1960",
        "text": "नेपालको पहिलो निर्वाचित प्रधानमन्त्री; १९६० मा सरकार हटाइयो।",
        "source": {
          "url": "https://myrepublica.nagariknetwork.com/index.php/news/bp-for-the-under-27s",
          "title": "Republica",
          "accessed": "2026-12-05"
        }
      },
      {
        "when": "1976",
        "text": "राष्ट्रिय एकता तथा मेलमिलापको नीतिसहित नेपाल फर्किए।",
        "source": {
          "url": "https://bpmuseum.org/",
          "title": "BP Museum",
          "accessed": "2026-12-05"
        }
      }
    ],
    "contributions": [
      {
        "when": "साहित्यिक जीवन",
        "text": "तीन घुम्ती, सुम्निमा, मोदीआइन लगायत साहित्यिक कृतिहरू।",
        "source": {
          "url": "https://info.gokarneshwormun.gov.np/tourist-places/20",
          "title": "गोकर्णेश्वर नगरपालिका — बीपी सङ्ग्रहालय",
          "accessed": "2026-12-05"
        }
      }
    ],
    "controversies": [
      {
        "when": "1950–1951",
        "text": "राणा शासनविरुद्ध नेपाली कांग्रेसको सशस्त्र आन्दोलनमा नेतृत्वको भूमिका; हिंसात्मक र राजनीतिक इतिहासको विस्तृत अध्ययन बाँकी।",
        "source": {
          "url": "https://myrepublica.nagariknetwork.com/index.php/news/bp-for-the-under-27s",
          "title": "Republica",
          "accessed": "2026-12-05"
        }
      }
    ]
  },
  "mahendra-shah": {
    "birth": null,
    "work": [
      {
        "when": "1959",
        "text": "नयाँ संविधान जारी र संसदीय निर्वाचन सम्पन्न।",
        "source": {
          "url": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
          "title": "नेपाल पर्यटन बोर्ड",
          "accessed": "2026-12-05"
        }
      },
      {
        "when": "1960",
        "text": "संसद् विघटन र निर्वाचित सरकार हटाइयो।",
        "source": {
          "url": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
          "title": "नेपाल पर्यटन बोर्ड",
          "accessed": "2026-12-05"
        }
      }
    ],
    "contributions": [
      {
        "when": "1959",
        "text": "राष्ट्रिय सभाका लागि निर्वाचनको संवैधानिक प्रक्रिया।",
        "source": {
          "url": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
          "title": "नेपाल पर्यटन बोर्ड",
          "accessed": "2026-12-05"
        }
      }
    ],
    "controversies": [
      {
        "when": "1960",
        "text": "निर्वाचित सरकार हटाइएपछि बहुदलीय शासन अवरुद्ध भयो।",
        "source": {
          "url": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
          "title": "नेपाल पर्यटन बोर्ड",
          "accessed": "2026-12-05"
        }
      }
    ]
  },
  "birendra-shah": {
    "birth": null,
    "work": [
      {
        "when": "1990",
        "text": "जनआन्दोलनपछि संवैधानिक सुधार स्वीकार र बहुदलीय संसद्को स्थापना।",
        "source": {
          "url": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
          "title": "नेपाल पर्यटन बोर्ड",
          "accessed": "2026-12-05"
        }
      }
    ],
    "contributions": [
      {
        "when": "1990",
        "text": "संवैधानिक राजतन्त्र र बहुदलीय संसदीय व्यवस्थामा संक्रमण।",
        "source": {
          "url": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
          "title": "नेपाल पर्यटन बोर्ड",
          "accessed": "2026-12-05"
        }
      }
    ],
    "controversies": []
  }
};
export const LEGACY_TARGET=999;
export function getLegacyProfile(id:string){
 const record=LEGACY_RECORDS.find(r=>r.id===id);
 if(!record)return null;
 const detail=ENRICHMENTS[id];
 return {...record,birth:detail?.birth??null,work:detail?.work??[],contributions:detail?.contributions??[],controversies:detail?.controversies??[],reviewState:detail?"source-linked-draft":"index-only",chart:{status:"not-calculated",reason:"Verified birth time, historical timezone and coordinates are not established. No natal chart is inferred."}};
}
export function legacyProgress(){return {target:LEGACY_TARGET,indexed:LEGACY_RECORDS.length,enriched:Object.keys(ENRICHMENTS).length,remaining:Math.max(0,LEGACY_TARGET-LEGACY_RECORDS.length),charts:0};}
