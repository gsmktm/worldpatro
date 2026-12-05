// Public historical contributions and official roles; independent of memorial/funeral and astrology systems.
// Era assignments are broad historical indexing, not exact dates or political ratings.
export const LEGACY_CATEGORIES={
  "tradition": "पौराणिक तथा सांस्कृतिक परम्परा",
  "spirituality": "धर्म, दर्शन तथा अध्यात्म",
  "statecraft": "काजी, मुख्तियार तथा राज्य सञ्चालन",
  "royal": "राजसंस्था तथा राजवंश",
  "prithvipath": "पृथ्वीपथ — एकीकरण अध्ययन",
  "rana": "राणा शासन र प्रशासन",
  "governance": "राजनीति तथा सार्वजनिक शासन",
  "military": "सैन्य इतिहास",
  "literature": "भाषा तथा साहित्य",
  "art": "कला तथा वास्तुकला",
  "industry": "उद्योग, व्यापार तथा अर्थतन्त्र",
  "education": "शिक्षा तथा ज्ञान",
  "society": "सामाजिक सुधार तथा महिला अधिकार",
  "mountaineering": "पर्वतारोहण तथा अन्वेषण",
  "sports": "खेलकुद",
  "science": "विज्ञान, प्रविधि तथा स्वास्थ्य",
  "justice": "न्याय तथा कानुन",
  "media": "पत्रकारिता तथा सञ्चार",
  "diplomacy": "कूटनीति तथा अन्तर्राष्ट्रिय सम्बन्ध"
} as const;
export const LEGACY_ERAS={
  "ancient": "प्राचीन तथा पौराणिक",
  "medieval": "मध्यकाल तथा एकीकरणपूर्व",
  "unification": "एकीकरण तथा प्रारम्भिक शाहकाल",
  "rana": "राणा काल · १९०३–२००७",
  "transition": "२००७–२०१७",
  "panchayat": "२०१७–२०४६",
  "constitutional": "२०४७–२०६२",
  "peace": "२०६३–२०७१",
  "federal": "२०७२–२०८२"
} as const;
export type LegacyRecord={id:string;name:string;category:keyof typeof LEGACY_CATEGORIES;eras:(keyof typeof LEGACY_ERAS)[];role:string;source:string;sourceName:string;kind:string};
export const LEGACY_RECORDS:readonly LegacyRecord[]=[
  {
    "id": "bhimsen-thapa",
    "name": "भीमसेन थापा",
    "category": "statecraft",
    "eras": [
      "unification"
    ],
    "role": "मुख्तियार",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "rangnath-paudyal",
    "name": "रङ्गनाथ पौड्याल",
    "category": "statecraft",
    "eras": [
      "unification"
    ],
    "role": "मुख्तियार",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "pushkar-shah",
    "name": "पुष्कर शाह",
    "category": "statecraft",
    "eras": [
      "unification"
    ],
    "role": "मुख्तियार",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "ranjang-pande",
    "name": "रणजङ्ग पाण्डे",
    "category": "statecraft",
    "eras": [
      "unification"
    ],
    "role": "मुख्तियार",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "fateh-jang-shah",
    "name": "फत्यजङ्ग शाह",
    "category": "statecraft",
    "eras": [
      "unification"
    ],
    "role": "मुख्तियार",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "mathabar-thapa",
    "name": "माथवरसिंह थापा",
    "category": "statecraft",
    "eras": [
      "unification"
    ],
    "role": "प्रधानमन्त्री",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "jung-bahadur",
    "name": "जङ्गबहादुर राणा",
    "category": "rana",
    "eras": [
      "rana"
    ],
    "role": "प्रधानमन्त्री",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "bam-bahadur",
    "name": "बमबहादुर राणा",
    "category": "rana",
    "eras": [
      "rana"
    ],
    "role": "प्रधानमन्त्री",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "ranodip-singh",
    "name": "रणोद्दीप सिंह राणा",
    "category": "rana",
    "eras": [
      "rana"
    ],
    "role": "प्रधानमन्त्री",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "bir-shamsher",
    "name": "वीर शमशेर",
    "category": "rana",
    "eras": [
      "rana"
    ],
    "role": "प्रधानमन्त्री",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "dev-shamsher",
    "name": "देव शमशेर",
    "category": "rana",
    "eras": [
      "rana"
    ],
    "role": "प्रधानमन्त्री",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "chandra-shamsher",
    "name": "चन्द्र शमशेर",
    "category": "rana",
    "eras": [
      "rana"
    ],
    "role": "प्रधानमन्त्री",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "bhim-shamsher",
    "name": "भीम शमशेर",
    "category": "rana",
    "eras": [
      "rana"
    ],
    "role": "प्रधानमन्त्री",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "juddha-shamsher",
    "name": "जुद्ध शमशेर",
    "category": "rana",
    "eras": [
      "rana"
    ],
    "role": "प्रधानमन्त्री",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "padma-shamsher",
    "name": "पद्म शमशेर",
    "category": "rana",
    "eras": [
      "rana"
    ],
    "role": "प्रधानमन्त्री",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "mohan-shamsher",
    "name": "मोहन शमशेर",
    "category": "rana",
    "eras": [
      "rana",
      "transition"
    ],
    "role": "प्रधानमन्त्री",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "historical"
  },
  {
    "id": "matrika-koirala",
    "name": "मातृकाप्रसाद कोइराला",
    "category": "governance",
    "eras": [
      "transition"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "tanka-acharya",
    "name": "टंकप्रसाद आचार्य",
    "category": "governance",
    "eras": [
      "transition"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "ki-singh",
    "name": "डा. के.आई. सिंह",
    "category": "governance",
    "eras": [
      "transition"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "subarna-rana",
    "name": "सुवर्ण शमशेर",
    "category": "governance",
    "eras": [
      "transition"
    ],
    "role": "मन्त्रिपरिषद्का अध्यक्ष",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "bp-koirala",
    "name": "विश्वेश्वरप्रसाद कोइराला",
    "category": "governance",
    "eras": [
      "transition",
      "panchayat"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "tulsi-giri",
    "name": "डा. तुलसी गिरी",
    "category": "governance",
    "eras": [
      "panchayat"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "surya-thapa",
    "name": "सूर्यबहादुर थापा",
    "category": "governance",
    "eras": [
      "panchayat",
      "constitutional"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "kirti-bista",
    "name": "कीर्तिनिधि विष्ट",
    "category": "governance",
    "eras": [
      "panchayat"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "nagendra-rijal",
    "name": "नगेन्द्रप्रसाद रिजाल",
    "category": "governance",
    "eras": [
      "panchayat"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "lokendra-chand",
    "name": "लोकेन्द्रबहादुर चन्द",
    "category": "governance",
    "eras": [
      "panchayat",
      "constitutional"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "marichman-shrestha",
    "name": "मरिचमान सिंह श्रेष्ठ",
    "category": "governance",
    "eras": [
      "panchayat"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "krishna-bhattarai",
    "name": "कृष्णप्रसाद भट्टराई",
    "category": "governance",
    "eras": [
      "constitutional"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "girija-koirala",
    "name": "गिरिजाप्रसाद कोइराला",
    "category": "governance",
    "eras": [
      "constitutional",
      "peace"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "manmohan-adhikari",
    "name": "मनमोहन अधिकारी",
    "category": "governance",
    "eras": [
      "constitutional"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "sher-bahadur-deuba",
    "name": "शेरबहादुर देउवा",
    "category": "governance",
    "eras": [
      "constitutional",
      "federal"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "pushpa-kamal-dahal",
    "name": "पुष्पकमल दाहाल",
    "category": "governance",
    "eras": [
      "peace",
      "federal"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "madhav-nepal",
    "name": "माधवकुमार नेपाल",
    "category": "governance",
    "eras": [
      "peace"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "jhalanath-khanal",
    "name": "झलनाथ खनाल",
    "category": "governance",
    "eras": [
      "peace"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "baburam-bhattarai",
    "name": "डा. बाबुराम भट्टराई",
    "category": "governance",
    "eras": [
      "peace"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "khilraj-regmi",
    "name": "खिलराज रेग्मी",
    "category": "governance",
    "eras": [
      "peace"
    ],
    "role": "मन्त्रिपरिषद्का अध्यक्ष",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "sushil-koirala",
    "name": "सुशील कोइराला",
    "category": "governance",
    "eras": [
      "peace",
      "federal"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "kp-oli",
    "name": "केपी शर्मा ओली",
    "category": "governance",
    "eras": [
      "federal"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "sushila-karki",
    "name": "सुशीला कार्की",
    "category": "governance",
    "eras": [
      "federal"
    ],
    "role": "सरकारी कार्यकाल अभिलेख",
    "source": "https://www.opmcm.gov.np/pages/former-prime-ministers/",
    "sourceName": "प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
    "kind": "public-office"
  },
  {
    "id": "janak",
    "name": "राजा जनक",
    "category": "tradition",
    "eras": [
      "ancient"
    ],
    "role": "मिथिलाको धार्मिक तथा साहित्यिक परम्परा",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "traditional"
  },
  {
    "id": "sita",
    "name": "सीता",
    "category": "tradition",
    "eras": [
      "ancient"
    ],
    "role": "रामायण परम्पराकी प्रमुख पात्र",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "traditional"
  },
  {
    "id": "buddha",
    "name": "गौतम बुद्ध",
    "category": "spirituality",
    "eras": [
      "ancient"
    ],
    "role": "बौद्ध दर्शन",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "amshuvarma",
    "name": "अंशुवर्मा",
    "category": "statecraft",
    "eras": [
      "ancient"
    ],
    "role": "लिच्छविकालीन शासन",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "araniko",
    "name": "अरनिको",
    "category": "art",
    "eras": [
      "medieval"
    ],
    "role": "कला तथा वास्तुकला",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "ram-shah",
    "name": "रामशाह",
    "category": "royal",
    "eras": [
      "medieval"
    ],
    "role": "गोरखा राज्यको इतिहास",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "prithvi-narayan",
    "name": "पृथ्वीनारायण शाह",
    "category": "prithvipath",
    "eras": [
      "unification"
    ],
    "role": "गोरखा राज्य विस्तार तथा नेपाल एकीकरण",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "balbhadra",
    "name": "बलभद्र कुँवर",
    "category": "military",
    "eras": [
      "unification"
    ],
    "role": "नेपाल–अङ्ग्रेज युद्धको इतिहास",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "amar-singh",
    "name": "अमरसिंह थापा",
    "category": "military",
    "eras": [
      "unification"
    ],
    "role": "नेपाल–अङ्ग्रेज युद्धको इतिहास",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "bhanubhakta",
    "name": "भानुभक्त आचार्य",
    "category": "literature",
    "eras": [
      "rana"
    ],
    "role": "नेपाली साहित्य",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "motiram",
    "name": "मोतीराम भट्ट",
    "category": "literature",
    "eras": [
      "rana"
    ],
    "role": "नेपाली साहित्य",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "tribhuvan",
    "name": "त्रिभुवन शाह",
    "category": "royal",
    "eras": [
      "transition"
    ],
    "role": "२००७ सालको राजनीतिक परिवर्तन",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "shankhadhar",
    "name": "शङ्खधर साख्वा",
    "category": "society",
    "eras": [
      "medieval"
    ],
    "role": "नेपाल संवत्सँग सम्बन्धित परम्परा",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "pasang-lhamu",
    "name": "पासाङ ल्हामु शेर्पा",
    "category": "mountaineering",
    "eras": [
      "constitutional"
    ],
    "role": "सगरमाथा आरोहण",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "phalgunanda",
    "name": "फल्गुनन्द लिङ्देन",
    "category": "spirituality",
    "eras": [
      "rana"
    ],
    "role": "किरात धार्मिक तथा सामाजिक परम्परा",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "bhakti-thapa",
    "name": "भक्ति थापा",
    "category": "military",
    "eras": [
      "unification"
    ],
    "role": "नेपाल–अङ्ग्रेज युद्धको इतिहास",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "jaya-prithvi",
    "name": "जयपृथ्वीबहादुर सिंह",
    "category": "education",
    "eras": [
      "rana"
    ],
    "role": "शिक्षा र मानवतावादी विचार",
    "source": "https://learning.cehrd.gov.np/pluginfile.php/40228/mod_folder/content/0/L%203%20Nepal%20KO%20Itihass.pdf?forcedownload=1",
    "sourceName": "शिक्षा तथा मानव स्रोत विकास केन्द्र — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "dravya-shah",
    "name": "द्रव्य शाह",
    "category": "royal",
    "eras": [
      "medieval"
    ],
    "role": "गोरखा राज्यको स्थापना",
    "source": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
    "sourceName": "नेपाल पर्यटन बोर्ड — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "mahendra-shah",
    "name": "महेन्द्र शाह",
    "category": "royal",
    "eras": [
      "panchayat"
    ],
    "role": "पञ्चायतकालीन राज्यव्यवस्था",
    "source": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
    "sourceName": "नेपाल पर्यटन बोर्ड — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "birendra-shah",
    "name": "वीरेन्द्र शाह",
    "category": "royal",
    "eras": [
      "panchayat",
      "constitutional"
    ],
    "role": "पञ्चायत तथा संवैधानिक राजतन्त्र",
    "source": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
    "sourceName": "नेपाल पर्यटन बोर्ड — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "gyanendra-shah",
    "name": "ज्ञानेन्द्र शाह",
    "category": "royal",
    "eras": [
      "transition",
      "constitutional",
      "peace"
    ],
    "role": "शाह राजतन्त्रको अन्तिम चरण",
    "source": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
    "sourceName": "नेपाल पर्यटन बोर्ड — नेपालको इतिहास",
    "kind": "historical"
  },
  {
    "id": "lekhnath",
    "name": "लेखनाथ पौड्याल",
    "category": "literature",
    "eras": [
      "rana",
      "transition"
    ],
    "role": "नेपाली साहित्यको इतिहास",
    "source": "https://publishing.cdlib.org/ucpressebooks/public/book/himalayan-voices-an-introduction-to-modern-nepali-literature.html",
    "sourceName": "University of California Press — Himalayan Voices",
    "kind": "historical"
  },
  {
    "id": "balkrishna-sama",
    "name": "बालकृष्ण सम",
    "category": "literature",
    "eras": [
      "rana",
      "transition"
    ],
    "role": "नेपाली साहित्यको इतिहास",
    "source": "https://publishing.cdlib.org/ucpressebooks/public/book/himalayan-voices-an-introduction-to-modern-nepali-literature.html",
    "sourceName": "University of California Press — Himalayan Voices",
    "kind": "historical"
  },
  {
    "id": "devkota",
    "name": "लक्ष्मीप्रसाद देवकोटा",
    "category": "literature",
    "eras": [
      "rana",
      "transition"
    ],
    "role": "नेपाली साहित्यको इतिहास",
    "source": "https://publishing.cdlib.org/ucpressebooks/public/book/himalayan-voices-an-introduction-to-modern-nepali-literature.html",
    "sourceName": "University of California Press — Himalayan Voices",
    "kind": "historical"
  },
  {
    "id": "ramlal-golchha",
    "name": "रामलाल गोल्छा",
    "category": "industry",
    "eras": [
      "rana"
    ],
    "role": "जुट व्यापार तथा उद्योगको प्रारम्भिक इतिहास",
    "source": "https://golchhagroup.com.np/history/",
    "sourceName": "Golchha Group — corporate history",
    "kind": "historical"
  },
  {
    "id": "lunkarandas",
    "name": "लुनकरणदास चौधरी",
    "category": "industry",
    "eras": [
      "transition",
      "panchayat"
    ],
    "role": "व्यापार तथा औद्योगिक विकास",
    "source": "https://newbusinessage.com/news/7967/chaudhary-group/",
    "sourceName": "New Business Age",
    "kind": "historical"
  },
  {
    "id": "yogmaya",
    "name": "योगमाया न्यौपाने",
    "category": "society",
    "eras": [
      "rana"
    ],
    "role": "महिला अधिकार तथा सामाजिक सुधार",
    "source": "https://academic.oup.com/isagsq/article/5/1/ksaf007/8019455",
    "sourceName": "International Studies Global Quarterly",
    "kind": "historical"
  },
  {
    "id": "sahana-pradhan",
    "name": "सहाना प्रधान",
    "category": "governance",
    "eras": [
      "peace"
    ],
    "role": "राजनीतिक नेतृत्व र परराष्ट्र मन्त्रालय",
    "source": "https://academic.oup.com/isagsq/article/5/1/ksaf007/8019455",
    "sourceName": "International Studies Global Quarterly",
    "kind": "historical"
  },
  {
    "id": "mangala-devi",
    "name": "मङ्गलादेवी सिंह",
    "category": "society",
    "eras": [
      "transition"
    ],
    "role": "महिला अधिकार आन्दोलन",
    "source": "https://www.archivenepal.org/womenofnepal",
    "sourceName": "Archive Nepal",
    "kind": "historical"
  },
  {
    "id": "baikuntha",
    "name": "वैकुण्ठ मानन्धर",
    "category": "sports",
    "eras": [
      "panchayat"
    ],
    "role": "ओलम्पिक एथलेटिक्स",
    "source": "https://www.nocnepal.org.np/olympians-from-nepal-in-1984-ad",
    "sourceName": "Nepal Olympic Committee",
    "kind": "public-career"
  },
  {
    "id": "yalumber",
    "name": "यलम्बर",
    "category": "tradition",
    "eras": [
      "ancient"
    ],
    "role": "किरात शासनसम्बन्धी ऐतिहासिक तथा महाभारत परम्परा",
    "kind": "traditional",
    "source": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
    "sourceName": "नेपाल पर्यटन बोर्ड"
  },
  {
    "id": "bhrikuti",
    "name": "भृकुटी",
    "category": "diplomacy",
    "eras": [
      "ancient"
    ],
    "role": "नेपाल–तिब्बत ऐतिहासिक सम्बन्धको परम्परा",
    "kind": "traditional",
    "source": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
    "sourceName": "नेपाल पर्यटन बोर्ड"
  },
  {
    "id": "yaksha-malla",
    "name": "यक्ष मल्ल",
    "category": "royal",
    "eras": [
      "medieval"
    ],
    "role": "मल्लकालीन शासन र उपत्यकाको राज्य विभाजन",
    "kind": "historical",
    "source": "https://trade.ntb.gov.np/know-nepal/nepals-history/",
    "sourceName": "नेपाल पर्यटन बोर्ड"
  },
  {
    "id": "ganesh-man-singh",
    "name": "गणेशमान सिंह",
    "category": "governance",
    "eras": [
      "transition",
      "panchayat"
    ],
    "role": "२०१७ सालपछि सुन्दरीजलमा बन्दी बनाइएका सार्वजनिक राजनीतिक व्यक्तित्व; संग्रहालय अभिलेख",
    "source": "https://info.gokarneshwormun.gov.np/tourist-places/20",
    "sourceName": "गोकर्णेश्वर नगरपालिका — बीपी सङ्ग्रहालय",
    "kind": "historical"
  },
  {
    "id": "surya-prasad-upadhyaya",
    "name": "सूर्यप्रसाद उपाध्याय",
    "category": "governance",
    "eras": [
      "transition",
      "panchayat"
    ],
    "role": "२०१७ सालपछि सुन्दरीजलमा बन्दी बनाइएका सार्वजनिक राजनीतिक व्यक्तित्व; संग्रहालय अभिलेख",
    "source": "https://info.gokarneshwormun.gov.np/tourist-places/20",
    "sourceName": "गोकर्णेश्वर नगरपालिका — बीपी सङ्ग्रहालय",
    "kind": "historical"
  },
  {
    "id": "ram-narayan-mishra",
    "name": "रामनारायण मिश्र",
    "category": "governance",
    "eras": [
      "transition",
      "panchayat"
    ],
    "role": "२०१७ सालपछि सुन्दरीजलमा बन्दी बनाइएका सार्वजनिक राजनीतिक व्यक्तित्व; संग्रहालय अभिलेख",
    "source": "https://info.gokarneshwormun.gov.np/tourist-places/20",
    "sourceName": "गोकर्णेश्वर नगरपालिका — बीपी सङ्ग्रहालय",
    "kind": "historical"
  },
  {
    "id": "diwan-singh-rai",
    "name": "दीवान सिंह राई",
    "category": "governance",
    "eras": [
      "transition",
      "panchayat"
    ],
    "role": "२०१७ सालपछि सुन्दरीजलमा बन्दी बनाइएका सार्वजनिक राजनीतिक व्यक्तित्व; संग्रहालय अभिलेख",
    "source": "https://info.gokarneshwormun.gov.np/tourist-places/20",
    "sourceName": "गोकर्णेश्वर नगरपालिका — बीपी सङ्ग्रहालय",
    "kind": "historical"
  },
  {
    "id": "yogendra-man-sherchan",
    "name": "योगेन्द्रमान शेरचन",
    "category": "governance",
    "eras": [
      "transition",
      "panchayat"
    ],
    "role": "२०१७ सालपछि सुन्दरीजलमा बन्दी बनाइएका सार्वजनिक राजनीतिक व्यक्तित्व; संग्रहालय अभिलेख",
    "source": "https://info.gokarneshwormun.gov.np/tourist-places/20",
    "sourceName": "गोकर्णेश्वर नगरपालिका — बीपी सङ्ग्रहालय",
    "kind": "historical"
  },
  {
    "id": "jaman-singh-gurung",
    "name": "जमन सिंह गुरुङ",
    "category": "governance",
    "eras": [
      "transition",
      "panchayat"
    ],
    "role": "२०१७ सालपछि सुन्दरीजलमा बन्दी बनाइएका सार्वजनिक राजनीतिक व्यक्तित्व; संग्रहालय अभिलेख",
    "source": "https://info.gokarneshwormun.gov.np/tourist-places/20",
    "sourceName": "गोकर्णेश्वर नगरपालिका — बीपी सङ्ग्रहालय",
    "kind": "historical"
  },
  {
    "id": "prem-raj-angdambe",
    "name": "प्रेमराज आङ्दम्बे",
    "category": "governance",
    "eras": [
      "transition",
      "panchayat"
    ],
    "role": "२०१७ सालपछि सुन्दरीजलमा बन्दी बनाइएका सार्वजनिक राजनीतिक व्यक्तित्व; संग्रहालय अभिलेख",
    "source": "https://info.gokarneshwormun.gov.np/tourist-places/20",
    "sourceName": "गोकर्णेश्वर नगरपालिका — बीपी सङ्ग्रहालय",
    "kind": "historical"
  }
];
export function filterLegacy(q:string,category:string,era:string){const needle=q.trim().toLowerCase();return LEGACY_RECORDS.filter(r=>(!category||r.category===category)&&(!era||r.eras.some(e=>e===era))&&[r.name,r.id,r.role].some(v=>v.toLowerCase().includes(needle)));}
