/* ==========================================================================
   KanxeY Lipi + Voice Studio v2.0.0 — Shared Site Controller (All Pages)
   Handles Config Binding, Mobile Hamburger Drawer, Persistent NE/EN i18n & Toasts
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.KANXEY_LIPI_CONFIG || {};
  var STORAGE_LANG = "kanxey_lipi_ui_lang";

  var DICT = {
    ne: {
      topBadge: "✨ निःशुल्क नेपाली खुला उपकरण • KanxeY Lipi × KanxeY Voice",
      topVoiceLink: "🎙️ KanxeY Voice",
      tagline: CFG.brandTaglineNe || "नेपाली चिठी स्क्यानर तथा कान्छे भ्वाइस स्टुडियो",
      navStudio: "स्टुडियो",
      navGuide: "कसरी चलाउने",
      navAbout: "परिचय",
      navPrivacy: "गोपनीयता",
      navLicense: "इजाजतपत्र",
      navContact: "सम्पर्क",
      footerTag: "नेपाली चिठी स्क्यानर × कान्छे भ्वाइस",
      footerDesc: "पुराना नेपाली चिठी, कागजात र साहित्यिक सामग्रीलाई सजिलै डिजिटल युनिकोड र नेपाली आवाजमा रूपान्तरण गर्ने खुला सामाजिक पहल।",
      ftPagesTitle: "स्टुडियो पेजहरू",
      ftEcosystemTitle: "KanxeY इकोसिस्टम",
      ftVoiceStudio: "🎙️ KanxeY Voice (नेपाली TTS)",
      ftPortfolio: "🎨 KanxeY.com — वेब डिजाइन र थिम",
      ftTales: "🎬 KanxeY Tales — कथा र लघुचलचित्र",
      footerCredit: "निर्मित:",
      upstreamCredit: "ओपन–सोर्स श्रेय: Tesseract.js (Apache-2.0), Piper VITS / KanxeY Voice, र Google Gemini Vision API",

      // Studio Page
      chipOffline: "⚡ १००% अफलाइन प्रिन्ट OCR",
      chipHandwriting: "✍️ हस्तलिखित चिठी AI",
      chipVoice: "🎙️ KanxeY Voice जडित",
      heroTitle: "फोटो र पुराना नेपाली चिठीलाई १ क्लिकमा नेपाली टेक्स्ट र आवाजमा बदल्नुहोस्",
      heroDesc: "किताब, नोटिस वा बाजे–बज्यैका हस्तलिखित चिठीको फोटो अपलोड गर्नुहोस्, क्रप र सफा पार्नुहोस्, शुद्ध नेपाली युनिकोड निकाल्नुहोस् र सिधै KanxeY Voice बाट सुन्नुहोस्।",
      stat1Num: "० बाइट",
      stat1Txt: "अफलाइन मोडमा सर्भर अपलोड",
      stat2Num: "२ मोड",
      stat2Txt: "छापिएको (WASM) + हस्तलिखित (AI)",
      stat3Num: "निःशुल्क",
      stat3Txt: "CC BY-NC 4.0 खुला स्टुडियो",
      modeOfflineTitle: "छापिएको कागजात (अफलाइन WASM)",
      modeOfflineSub: "किताब, नोटिस, टाइप चिठी • १००% ब्राउजरमा • API Key चाहिँदैन",
      modeAiTitle: "हातले लेखेको चिठी (Smart Vision AI)",
      modeAiSub: "पुरानो हस्तलिखित चिठी, डिको र मसी बुझ्ने उच्च शुद्धता",
      ocrLangLabel: "स्क्यान भाषा:",
      langNepOnly: "नेपाली मात्र (Nepali)",
      langNepEng: "नेपाली + English",
      langEngOnly: "English Only",
      offlinePrivacy: "🔒 फोटो तपाईंको ब्राउजरबाट कतै जाँदैन",
      testKeyBtn: "🔍 Key जाँच्नुहोस्",
      aiStyleLabel: "शैली:",
      styleFaithful: "जस्ताको तस्तै (Verbatim)",
      styleClean: "शुद्ध र सफा (Clean Punctuation)",
      aiKeyNote: "🔑 तपाईंको API Key केवल आफ्नै ब्राउजरमा सुरक्षित रहन्छ। निःशुल्क Key Google AI Studio बाट लिन सकिन्छ।",
      getKeyLink: "निःशुल्क API Key लिनुहोस् ↗",
      inputPaneTitle: "चिठी वा फोटो अपलोड र सफा गर्नुहोस्",
      uploadBtn: "फोटो छान्नुहोस्",
      cameraBtn: "📷 क्यामेरा",
      dropMain: "यहाँ चिठी वा कागजातको फोटो तान्नुहोस्, क्लिक गर्नुहोस् वा Ctrl+V पेस्ट गर्नुहोस्",
      dropSub: "JPG, PNG, WebP समर्थित • स्पष्ट उज्यालोमा खिचेको फोटोले उत्कृष्ट नतिजा दिन्छ",
      choosePhoto: "फोटो अपलोड गर्नुहोस्",
      trySampleBtn: "नमुना नेपाली चिठी परीक्षण गर्नुहोस्",
      rotLeft: "बायाँ",
      rotRight: "दायाँ",
      cropBtn: "क्रप",
      applyCrop: "क्रप लागू",
      resetImg: "रिसेट",
      enhanceFilter: "अक्षर गाढा पार्नुहोस् (B&W)",
      contrastLabel: "तीव्रता:",
      scanNowBtn: "✨ नेपाली टेक्स्ट स्क्यान गर्नुहोस्",
      outputPaneTitle: "तयार भएको नेपाली टेक्स्ट",
      copyBtn: "📋 कपी गर्नुहोस्",
      dlTxtBtn: "⬇️ .TXT डाउनलोड",
      dlDocBtn: "📝 Word (.DOC)",
      clearBtn: "सफा",
      voiceDeckTitle: "स्क्यान भएको चिठी नेपाली आवाजमा सुन्नुहोस्",
      voiceQuickListen: "▶️ तुरुन्त सुन्नुहोस्",
      stopSpeakBtn: "⏹ रोक्नुहोस्",
      voiceSpeedLabel: "गति:",
      openVoiceStudioBtn: "✨ कान्छे न्युरल भ्वाइसमा सुन्नुहोस् ↗",
      voiceIdleHint: "नेपाली युनिकोड वाक्य–वाक्यमा पढेको सुन्न प्ले थिच्नुहोस् वा कान्छे न्युरल TTS स्टुडियो खोल्नुहोस्।",
      voiceModalHeading: "🎙️ KanxeY Voice — नेपाली न्युरल TTS स्टुडियो",
      voiceModalHint: "तपाईंको स्क्यान गरिएको नेपाली टेक्स्ट क्लिपबोर्डमा कपी भइसकेको छ — तलको बक्समा सिधै पेस्ट (Ctrl+V) गरी सुन्नुहोस्।",
      openNewTabBtn: "नयाँ ट्याबमा खोल्नुहोस् ↗",
      card1Title: "🔒 गोपनीयता पहिलो",
      card1Desc: "अफलाइन मोडमा Tesseract WebAssembly सिधै तपाईंको ब्राउजरमा चल्छ—तपाईंको निजी चिठी वा कागजात कुनै सर्भरमा अपलोड हुँदैन।",
      card2Title: "✍️ हस्तलिखित चिठी समर्थन",
      card2Desc: "बाजे–बज्यैका पुराना चिठी, डायरी वा नोट्स पढ्न Smart AI मोडले देवनागरी डिको र संयुक्ताक्षरलाई सफा युनिकोडमा उतारिदिन्छ।",
      card3Title: "🎙️ KanxeY Voice सँग एकीकृत",
      card3Desc: "स्क्यान भएको चिठीलाई एकै क्लिकमा कपी गरी आफ्नै नेपाली न्युरल भ्वाइस (KanxeY Voice TTS) स्टुडियोमा सुन्न र सुरक्षित राख्न सकिन्छ।",

      // How It Works Page
      guideBadge: "📖 प्रयोगकर्ता गाइड",
      guideTitle: "KanxeY Lipi कसरी चलाउने?",
      guideLead: "छापिएका कागजात र हातले लेखेका पुराना नेपाली चिठीबाट उच्च शुद्धतासहित नेपाली युनिकोड निकाल्ने ४ सरल चरण र उत्कृष्ट टिप्स।",
      gStep1Title: "सही मोड छान्नुहोस्",
      gStep1Desc: "किताब, पत्रिका वा टाइप गरिएका कागजातका लागि छापिएको कागजात (अफलाइन WASM) छान्नुहोस्। हातले लेखेको चिठी, डायरी वा नोट्सका लागि हातले लेखेको चिठी (Smart AI) मोड छान्नुहोस्।",
      gStep2Title: "फोटो अपलोड, क्रप र सफा पार्नुहोस्",
      gStep2Desc: "मोबाइल क्यामेरा, फाइल वा Ctrl+V बाट फोटो राख्नुहोस्। बाङ्गो भए Rotate गर्नुहोस्, अनावश्यक छेउ Crop गरी काट्नुहोस्, र पहेँलो/पुरानो कागज भए B&W फिल्टर अन गर्नुहोस्।",
      gStep3Title: "स्क्यान गरी टेक्स्ट सच्याउनुहोस्",
      gStep3Desc: "नेपाली टेक्स्ट स्क्यान गर्नुहोस् थिच्नुहोस्। केही सेकेन्डमै दायाँ बक्समा नेपाली युनिकोड तयार हुन्छ। कुनै अक्षर मसीले धमिलो भएको भए त्यही बक्समै सिधै सच्याउन सक्नुहुन्छ।",
      gStep4Title: "डाउनलोड वा KanxeY Voice मा सुन्नुहोस्",
      gStep4Desc: "तयार चिठीलाई १ क्लिकमा Copy, .TXT वा Word (.DOC) मा सुरक्षित गर्नुहोस्—अथवा तलको KanxeY Voice प्लेयरबाट सिधै नेपाली आवाजमा सुन्नुहोस्।",
      photoTipsTitle: "📸 उच्च शुद्धताका लागि फोटो खिच्ने ४ नियम",
      doTitle: "✅ यसो गर्नुहोस्",
      do1: "चिठीलाई समथर टेबलमा राखेर ठीक माथिबाट (९० डिग्रीमा) फोटो खिच्नुहोस्।",
      do2: "झ्यालको उज्यालो वा समान प्रकाशमा खिच्नुहोस् ताकि फोनको छाया अक्षरमा नपरोस्।",
      do3: "एउटै पानामा धेरै कोलम भए एक–एक प्याराग्राफ क्रप गरेर स्क्यान गर्नुहोस्।",
      do4: "अफलाइन मोडमा पहेँलो कागजका लागि 'अक्षर गाढा पार्नुहोस् (B&W)' प्रयोग गर्नुहोस्।",
      dontTitle: "❌ यसो नगर्नुहोस्",
      dont1: "छड्के कोण वा टाढाबाट धमिलो (blurry) फोटो नखिच्नुहोस्।",
      dont2: "चिठीमाथि सिधै फ्ल्यास लाइटको सेतो चम्काइ (glare) नपार्नुहोस्।",
      dont3: "हातले लेखेको घुमाउरो अक्षरलाई अफलाइन प्रिन्ट मोडमा नराख्नुहोस्—Smart AI मोड चलाउनुहोस्।",
      dont4: "अत्यन्त कम रिजोल्युसनको स्क्रिनसटभन्दा मूल क्यामेरा फोटो प्रयोग गर्नुहोस्।",
      apiGuideTitle: "🔑 निःशुल्क Gemini API Key कसरी लिने? (हस्तलिखित मोडका लागि)",
      apiS1: "Google AI Studio (aistudio.google.com/apikey) खोली आफ्नो Google खाताबाट साइन इन गर्नुहोस्।",
      apiS2: "Create API key बटनमा क्लिक गरी प्राप्त भएको AIzaSy... की कपी गर्नुहोस्।",
      apiS3: "KanxeY Lipi को हातले लेखेको चिठी (Smart AI) ट्याबमा पेस्ट गरी 🔍 Key जाँच्नुहोस् थिच्नुहोस्—त्यसपछि सक्रिय मोडल स्वतः छानिन्छ।",
      faqTitle: "❓ धेरै सोधिने प्रश्नहरू (FAQ)",
      faq1Q: "के अफलाइन मोड प्रयोग गर्दा इन्टरनेट चाहिन्छ?",
      faq1A: "पहिलो पटक मात्र नेपाली भाषा मोडल (करिब १०–१५ MB) ब्राउजरमा डाउनलोड हुन्छ। त्यसपछि सो मोडल ब्राउजर क्यासमा बस्छ र तपाईंका कुनै पनि फोटो कहिल्यै सर्भरमा पठाइँदैनन्।",
      faq2Q: "हातले लेखेको नेपाली चिठी किन अफलाइन मोडभन्दा Smart AI मोडमा राम्रो पढिन्छ?",
      faq2A: "नेपाली हस्तलेखनमा व्यक्तैपिच्छे डिको, मात्रा र संयुक्ताक्षर फरक–फरक हुन्छन्। Tesseract मुख्यतः छापिएका अक्षरका लागि बनेको हो, जबकि Smart Vision AI ले सन्दर्भ र हस्तलेखन दुवै बुझेर शुद्ध युनिकोड निकाल्छ।",
      faq3Q: "मेरो Gemini API Key सुरक्षित रहन्छ?",
      faq3A: "हो। तपाईंले राख्नुभएको Key केवल तपाईंको आफ्नै ब्राउजरको localStorage मा रहन्छ र सिधै Google को आधिकारिक API मा मात्र जान्छ—KanxeY सँग यसको कुनै पहुँच हुँदैन।",
      faq4Q: "स्क्यान भएको चिठी कान्छे भ्वाइस (KanxeY Voice) मा कसरी सुन्ने?",
      faq4A: "टेक्स्ट तयार भएपछि दायाँ प्यानलकै तल ▶️ तुरुन्त सुन्नुहोस् थिच्न सक्नुहुन्छ, वा ✨ कान्छे न्युरल भ्वाइसमा सुन्नुहोस् थिचेर कृष्णपक्ष थापाको आफ्नै नेपाली न्युरल भ्वाइस स्टुडियोमा सुन्न सक्नुहुन्छ।",
      backToStudioBtn: "✨ अहिले नै स्टुडियो चलाउनुहोस् →",

      // About Page
      aboutBadge: "🇳🇵 नेपाली डिजिटल सम्पदा पहल",
      aboutTitle: "KanxeY Lipi को उद्देश्य र कथा",
      aboutLead: "प्रत्येक नेपाली घरमा बाजे–बज्यैका चिठी, हस्तलिखित कविता, डायरी र पुराना दस्तावेजहरू छन्। ती अमूल्य अक्षरलाई डिजिटल युनिकोड र नेपाली आवाजमा जोगाइराख्नु नै यस स्टुडियोको लक्ष्य हो।",
      creatorRole: "वेब डिजाइनर • थिम डेभलपर • नेपाली AI टुल निर्माता",
      creatorName: "कृष्णपक्ष थापा (KanxeY)",
      creatorBio: "नेपाली र अङ्ग्रेजी वेब डिजाइन, हल्का WordPress तथा Blogger थिम विकास, नेपाली साहित्य र कथावाचन (KanxeY Tales), र आफ्नै आवाजमा तालिम दिइएको नेपाली न्युरल Text-to-Speech (KanxeY Voice) निर्माणपछि, KanxeY Lipi नेपाली समुदायका लागि अर्को निःशुल्क खुला उपकरण हो।",
      techTitle: "⚙️ प्रविधि र हल्का संरचना (Zero-Bloat Architecture)",
      tech1: "छापिएका नेपाली र अङ्ग्रेजी कागजातका लागि १००% ब्राउजर-आधारित अफलाइन OCR।",
      tech2: "हातले लेखेका चिठी, देवनागरी डिको र पुरानो मसी पहिचान गर्ने आधुनिक भिजन एआई।",
      tech3: "स्क्यान गरिएको नेपाली टेक्स्टलाई नेपाली आवाजमा सुन्न एकीकृत अडियो प्लेयर र स्टुडियो ब्रिज।",
      tech4: "कुनै भारी फ्रेमवर्क बिना तुरुन्त खुल्ने क्रप, रोटेट र कन्ट्रास्ट फिल्टर—GitHub Pages मै १००% चल्ने।",
      roadTitle: "🗺️ आगामी योजना (Roadmap)",
      road1: "हाइब्रिड ब्राउजर स्टुडियो (अफलाइन प्रिन्ट WASM + हस्तलिखित Smart AI + इमेज क्रप/फिल्टर)",
      road2: "नियो–ब्रुटालिज्म पूर्ण पोर्टल, KanxeY Voice अडियो एकीकरण र सबै आधिकारिक पेजहरू",
      road3: "समुदायको सहयोगमा खुला नेपाली हस्तलिखित डेटासेट संकलन र स्वतन्त्र ओपन–सोर्स नेपाली HTR मोडल तालिम",

      // Privacy Page
      privBadge: "🔒 पारदर्शी गोपनीयता नीति",
      privTitle: "तपाईंका निजी चिठी र डेटा सुरक्षित छन्",
      privLead: "KanxeY Lipi पूर्ण रूपमा स्थिर (Static) GitHub Pages वेब एप्लिकेसन हो। हामी कुनै पनि प्रयोगकर्ताको फोटो, चिठी, टेक्स्ट वा व्यक्तिगत विवरण हाम्रो सर्भरमा भण्डारण गर्दैनौँ।",
      privS1Title: "१. अफलाइन प्रिन्ट मोड (१००% स्थानीय प्रोसेसिङ)",
      privS1Body: "जब तपाईं छापिएको कागजात (अफलाइन WASM) मोड प्रयोग गर्नुहुन्छ, तपाईंको फोटो, क्रप र OCR प्रक्रिया सम्पूर्ण रूपमा तपाईंको आफ्नै डिभाइसको ब्राउजरभित्रै (WebAssembly मार्फत) चल्छ। कुनै पनि इमेज वा टेक्स्ट इन्टरनेटमार्फत बाहिर पठाइँदैन।",
      privS2Title: "२. हस्तलिखित Smart AI मोड (तपाईंको आफ्नै API Key)",
      privS2Body: "हातले लेखेको चिठी (Smart AI) मोडमा स्क्यान थिच्दा मात्र तपाईंले क्रप गरेको फोटो सिधै तपाईंको ब्राउजरबाट Google को आधिकारिक Gemini API मा पठाइन्छ र प्राप्त टेक्स्ट तपाईंको स्क्रिनमा देखाइन्छ। तपाईंले राख्नुभएको Gemini API Key केवल तपाईंको आफ्नै ब्राउजरको localStorage मा सेभ हुन्छ।",
      privS3Title: "३. KanxeY Voice अडियो र स्थानीय क्यास",
      privS3Body: "अडियो सुन्दा टेक्स्ट तपाईंको ब्राउजरको स्पिच इन्जिन वा KanxeY Voice को ब्राउजर-आधारित WebAssembly इन्जिनमार्फत प्रशोधन हुन्छ। भाषा छनोट र अन्तिम मोडल नाम मात्र स्थानीय रूपमा सुरक्षित राखिन्छ।",
      privS4Title: "४. शून्य ट्र्याकिङ र शून्य विज्ञापन",
      privS4Body: "यस स्टुडियोमा कुनै पनि तेस्रो–पक्ष विज्ञापन स्क्रिप्ट (AdSense), ट्र्याकिङ कुकी वा प्रयोगकर्ता प्रोफाइलिङ राखिएको छैन।",

      // License Page
      licBadge: "⚖️ खुला इजाजतपत्र",
      licTitle: "इजाजतपत्र र ओपन–सोर्स श्रेय",
      licLead: "KanxeY Lipi Studio गैर–व्यावसायिक खुला इजाजतपत्र (CC BY-NC 4.0) अन्तर्गत सार्वजनिक रूपमा उपलब्ध गराइएको छ।",
      licSummaryTitle: "Creative Commons Attribution-NonCommercial 4.0 (CC BY-NC 4.0)",
      licCanTitle: "✅ तपाईंले गर्न सक्नुहुन्छ",
      licCan1: "व्यक्तिगत, शैक्षिक, अनुसन्धान, पत्रकारिता र पारिवारिक अभिलेखका लागि निःशुल्क प्रयोग गर्न।",
      licCan2: "उचित श्रेय (Attribution) दिएर गैर–व्यावसायिक रूपमा शेयर वा परिमार्जन गर्न।",
      licCan3: "स्क्यानिङबाट प्राप्त तपाईंको आफ्नै चिठी वा दस्तावेजको टेक्स्टमा तपाईंको पूर्ण अधिकार रहन्छ।",
      licCantTitle: "⚠️ अनुमति आवश्यक",
      licCant1: "यो स्टुडियोको कोड वा ब्रान्डिङलाई सशुल्क SaaS वा व्यावसायिक उत्पादनका रूपमा पुनः बिक्री गर्न।",
      licCant2: "निर्माता र अपस्ट्रिम ओपन–सोर्स श्रेय हटाएर आफ्नो नाममा प्रकाशित गर्न।",
      licAttrTitle: "श्रेय (Attribution) नमुना",
      upTitle: "🙏 अपस्ट्रिम ओपन–सोर्स श्रेय (Upstream Credits)",
      thComp: "प्रविधि / परियोजना",
      thRole: "प्रयोग",
      thLic: "इजाजतपत्र",
      up1: "अफलाइन नेपाली र अङ्ग्रेजी प्रिन्ट OCR इन्जिन (WebAssembly)",
      up2: "नेपाली न्युरल Text-to-Speech एकीकरण र आवाज स्टुडियो",
      up3: "वैकल्पिक हस्तलिखित नेपाली चिठी पहिचान (प्रयोगकर्ताको आफ्नै API Key मार्फत)",
      up4: "देवनागरी नेपाली र अङ्ग्रेजी टाइपोग्राफी",

      // Contact & 404
      conBadge: "🤝 सम्पर्क र सहकार्य",
      conTitle: "सहकार्य, सुझाव वा वेब डिजाइनका लागि सम्पर्क गर्नुहोस्",
      conLead: "तपाईंको वेबसाइट, कस्टम WordPress/Blogger थिम, नेपाली AI टुल वा यस स्टुडियोमा कुनै सुधारको सुझाव छ भने सीधा जोडिनुहोस्।",
      con1Title: "वेब डिजाइन र थिम निर्माण (Hire KanxeY)",
      con1Desc: "हल्का, छिटो खुल्ने र आकर्षक कस्टम WordPress थिम, Blogger XML टेम्प्लेट, समाचार पोर्टल वा सिर्जनात्मक वेब एप निर्माणका लागि पोर्टफोलियो हेर्नुहोस्।",
      con1Btn: "KanxeY.com मा सम्पर्क गर्नुहोस् ↗",
      con2Title: "बग रिपोर्ट वा नयाँ फिचर सुझाव",
      con2Desc: "कुनै चिठी स्क्यान गर्दा समस्या आयो वा नयाँ सुविधा थप्ने विचार छ? GitHub Repository मा Issue खोलेर जानकारी दिनुहोस्।",
      con2Btn: "GitHub मा सुझाव दिनुहोस् ↗",
      con3Title: "नेपाली हस्तलिखित डेटासेट पहल",
      con3Desc: "भविष्यमा १००% स्वतन्त्र र अफलाइन नेपाली हस्तलिखित OCR मोडल बनाउन इच्छुक अनुसन्धानकर्ता, लेखक वा स्वयंसेवकहरूसँग सहकार्य गर्न हामी सधैँ खुला छौँ।",
      con3Btn: "परियोजनाबारे बुझ्नुहोस् ↗",
      notFoundTitle: "माफ गर्नुहोस्, यो पेज भेटिएन!",
      notFoundDesc: "लिङ्क बदलिएको वा मेटिएको हुन सक्छ। मुख्य स्टुडियोमा फर्किएर नेपाली चिठी स्क्यान गर्न सुरु गर्नुहोस्।"
    },
    en: {
      topBadge: "✨ Free Open Nepali Utility • KanxeY Lipi × KanxeY Voice",
      topVoiceLink: "🎙️ KanxeY Voice",
      tagline: CFG.brandTaglineEn || "Nepali Letter OCR & KanxeY Voice Studio",
      navStudio: "Studio",
      navGuide: "How It Works",
      navAbout: "About",
      navPrivacy: "Privacy",
      navLicense: "License",
      navContact: "Contact",
      footerTag: "Nepali Letter OCR × KanxeY Voice",
      footerDesc: "An open social initiative to convert aged Nepali letters, documents, and literary archives into clean Unicode text and Nepali speech.",
      ftPagesTitle: "Studio Pages",
      ftEcosystemTitle: "KanxeY Ecosystem",
      ftVoiceStudio: "🎙️ KanxeY Voice (Nepali TTS)",
      ftPortfolio: "🎨 KanxeY.com — Web Design & Themes",
      ftTales: "🎬 KanxeY Tales — Short Films & Stories",
      footerCredit: "Crafted by:",
      upstreamCredit: "Open-source credits: Tesseract.js (Apache-2.0), Piper VITS / KanxeY Voice, & Google Gemini Vision API",

      // Studio Page
      chipOffline: "⚡ 100% Offline Print OCR",
      chipHandwriting: "✍️ Handwritten Letter AI",
      chipVoice: "🎙️ KanxeY Voice Connected",
      heroTitle: "Turn Photos & Handwritten Nepali Letters Into Clean Text and Nepali Voice in 1 Click",
      heroDesc: "Upload books, notices, or handwritten family letters, crop and sharpen them in-browser, extract accurate Nepali Unicode, and listen directly with KanxeY Voice.",
      stat1Num: "0 Bytes",
      stat1Txt: "Uploaded in Offline Mode",
      stat2Num: "2 Modes",
      stat2Txt: "Printed (WASM) + Handwritten (AI)",
      stat3Num: "Free",
      stat3Txt: "CC BY-NC 4.0 Open Studio",
      modeOfflineTitle: "Printed Document (Offline WASM)",
      modeOfflineSub: "Books, notices, typed letters • 100% in-browser • No API Key",
      modeAiTitle: "Handwritten Letter (Smart Vision AI)",
      modeAiSub: "High accuracy for handwritten Nepali letters & aged ink",
      ocrLangLabel: "OCR Language:",
      langNepOnly: "Nepali Only",
      langNepEng: "Nepali + English",
      langEngOnly: "English Only",
      offlinePrivacy: "🔒 Image never leaves your browser",
      testKeyBtn: "🔍 Test Key",
      aiStyleLabel: "Style:",
      styleFaithful: "Verbatim (Exact)",
      styleClean: "Clean Punctuation",
      aiKeyNote: "🔑 Your API key stays strictly in your own browser storage. Get a free key from Google AI Studio.",
      getKeyLink: "Get Free API Key ↗",
      inputPaneTitle: "Upload & Clean Letter Photo",
      uploadBtn: "Choose Photo",
      cameraBtn: "📷 Camera",
      dropMain: "Drop a letter/document photo here, click to browse, or press Ctrl+V",
      dropSub: "Supports JPG, PNG, WebP • Even lighting gives the cleanest Devanagari text",
      choosePhoto: "Upload Photo",
      trySampleBtn: "Try Sample Nepali Letter",
      rotLeft: "Left",
      rotRight: "Right",
      cropBtn: "Crop",
      applyCrop: "Apply Crop",
      resetImg: "Reset",
      enhanceFilter: "Sharpen Text (B&W)",
      contrastLabel: "Strength:",
      scanNowBtn: "✨ Scan to Nepali Text",
      outputPaneTitle: "Extracted Nepali Text",
      copyBtn: "📋 Copy Text",
      dlTxtBtn: "⬇️ Download .TXT",
      dlDocBtn: "📝 Word (.DOC)",
      clearBtn: "Clear",
      voiceDeckTitle: "Listen to Your Scanned Letter in Nepali Voice",
      voiceQuickListen: "▶️ Quick Listen",
      stopSpeakBtn: "⏹ Stop",
      voiceSpeedLabel: "Speed:",
      openVoiceStudioBtn: "✨ Listen in KanxeY Neural Voice ↗",
      voiceIdleHint: "Press Quick Listen for instant sentence-by-sentence playback or open KanxeY Neural Voice TTS Studio.",
      voiceModalHeading: "🎙️ KanxeY Voice — Nepali Neural TTS Studio",
      voiceModalHint: "Your scanned Nepali text has been copied to your clipboard — press Ctrl+V inside the studio below to hear it!",
      openNewTabBtn: "Open in New Tab ↗",
      card1Title: "🔒 Privacy First",
      card1Desc: "Offline mode runs Tesseract WebAssembly directly inside your browser—private letters never touch any server.",
      card2Title: "✍️ Handwritten Support",
      card2Desc: "Smart AI mode reads cursive Devanagari top-bars, conjuncts, and older family letters into clean Unicode.",
      card3Title: "🎙️ Connected to KanxeY Voice",
      card3Desc: "Send your scanned letter straight to KanxeY Voice Nepali Neural TTS with one click to listen aloud.",

      // How It Works Page
      guideBadge: "📖 User Guide",
      guideTitle: "How to Use KanxeY Lipi Studio",
      guideLead: "4 simple steps and photography tips to get the cleanest Nepali Unicode from both printed documents and handwritten family letters.",
      gStep1Title: "Pick the Right Mode",
      gStep1Desc: "Use Printed Document (Offline WASM) for books, notices, and typed pages. Switch to Handwritten Letter (Smart AI) for handwritten Nepali letters, diaries, and notes.",
      gStep2Title: "Upload, Crop & Enhance",
      gStep2Desc: "Upload via file picker, mobile camera, or Ctrl+V paste. Rotate crooked pages, Crop out borders, and toggle the B&W filter on yellowed paper.",
      gStep3Title: "Scan & Fine-Tune Text",
      gStep3Desc: "Click Scan to Nepali Text. Clean Unicode appears in seconds on the right pane where you can easily proofread or fix smudged characters.",
      gStep4Title: "Export or Listen in KanxeY Voice",
      gStep4Desc: "Copy to clipboard, download .TXT or Word .DOC, or listen aloud right away using the integrated KanxeY Voice audio deck.",
      photoTipsTitle: "📸 4 Rules for Ultra-Clear Letter Photos",
      doTitle: "✅ Do This",
      do1: "Lay the letter flat on a table and photograph straight from above (90 degrees).",
      do2: "Use bright, even daylight near a window so your phone casts no shadow.",
      do3: "Crop multi-column pages into one clean block at a time.",
      do4: "Enable 'Sharpen Text (B&W)' when scanning aged yellow printed paper offline.",
      dontTitle: "❌ Avoid This",
      dont1: "Avoid angled shots or blurry photos taken from far away.",
      dont2: "Avoid harsh direct camera flash glare over glossy or faded ink.",
      dont3: "Don't expect Offline Print mode to read cursive handwriting—use Smart AI mode.",
      dont4: "Prefer original camera photos over heavily compressed chat screenshots.",
      apiGuideTitle: "🔑 How to Get a Free Gemini API Key (For Handwritten Mode)",
      apiS1: "Visit Google AI Studio (aistudio.google.com/apikey) and sign in with your Google account.",
      apiS2: "Click Create API key and copy the generated AIzaSy... key.",
      apiS3: "Paste it into the Handwritten Letter (Smart AI) tab and click 🔍 Test Key to auto-select the best active Vision model.",
      faqTitle: "❓ Frequently Asked Questions",
      faq1Q: "Does Offline Print mode require internet?",
      faq1A: "Only on your very first scan to download the ~10–15 MB Nepali language data into browser cache. Your photos are never uploaded to any server.",
      faq2Q: "Why does Smart AI mode read handwritten Nepali much better?",
      faq2A: "Every writer shapes Devanagari top-bars (diko) and conjuncts differently. Tesseract is built for print, whereas Vision AI understands handwriting context accurately.",
      faq3Q: "Is my Gemini API Key safe?",
      faq3A: "Yes. Your key is stored solely in your own browser localStorage and communicates directly with Google's official API endpoint.",
      faq4Q: "How do I listen to scanned text in KanxeY Voice?",
      faq4A: "Use the ▶️ Quick Listen button right inside the output panel, or click ✨ Listen in KanxeY Neural Voice to launch Krishna Paksha Thapa's custom Piper Nepali TTS studio.",
      backToStudioBtn: "✨ Open the Studio Now →",

      // About Page
      aboutBadge: "🇳🇵 Nepali Digital Heritage Initiative",
      aboutTitle: "The Mission Behind KanxeY Lipi",
      aboutLead: "Countless Nepali families hold handwritten letters, poems, and old documents. Preserving those memories as searchable Unicode and natural Nepali audio is why this studio exists.",
      creatorRole: "Web Designer • Theme Developer • Nepali AI Toolmaker",
      creatorName: "Krishna Paksha Thapa (KanxeY)",
      creatorBio: "Following lightweight WordPress & Blogger theme craftsmanship, digital storytelling on KanxeY Tales, and the self-trained Nepali neural TTS KanxeY Voice, KanxeY Lipi is another free open-source utility built for the Nepali community.",
      techTitle: "⚙️ Lightweight Zero-Bloat Architecture",
      tech1: "100% client-side offline print OCR for Nepali and English documents via WebAssembly.",
      tech2: "Modern Vision AI accurately transcribing handwritten Devanagari letters and aged ink.",
      tech3: "Integrated Nepali audio reader and 1-click bridge to KanxeY Voice Neural TTS Studio.",
      tech4: "Zero framework bloat—pure HTML5 Canvas crop, rotate, and sharpen running statically on GitHub Pages.",
      roadTitle: "🗺️ Project Roadmap",
      road1: "Hybrid browser studio (Offline Print WASM + Handwritten Smart AI + Crop/Rotate/Enhance)",
      road2: "Full Neo-Brutalism portal, KanxeY Voice audio integration & all professional pages",
      road3: "Community open Nepali handwriting dataset & custom fine-tuned open-source Nepali HTR model",

      // Privacy Page
      privBadge: "🔒 Transparent Privacy Policy",
      privTitle: "Your Private Letters & Data Stay Yours",
      privLead: "KanxeY Lipi is a 100% static GitHub Pages web application. We never store your uploaded images, scanned text, or personal information on any server.",
      privS1Title: "1. Offline Print Mode (100% Local)",
      privS1Body: "In Offline Print mode, cropping, image enhancement, and Tesseract OCR execute entirely inside your own browser via WebAssembly. Zero image bytes leave your device.",
      privS2Title: "2. Handwritten Smart AI Mode (BYOK)",
      privS2Body: "When scanning in Smart AI mode, only your cropped image is sent directly from your browser to Google's official Gemini API. Your API key stays strictly in your browser localStorage.",
      privS3Title: "3. KanxeY Voice Audio & Local Preferences",
      privS3Body: "Audio playback runs via your browser speech engine or KanxeY Voice WebAssembly studio. Only your UI language and selected model name are saved locally.",
      privS4Title: "4. Zero Tracking & Zero Ads",
      privS4Body: "This studio contains zero third-party ad scripts, zero tracking cookies, and zero user profiling.",

      // License Page
      licBadge: "⚖️ Open License",
      licTitle: "License & Open-Source Credits",
      licLead: "KanxeY Lipi Studio is released under Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0).",
      licSummaryTitle: "Creative Commons Attribution-NonCommercial 4.0 (CC BY-NC 4.0)",
      licCanTitle: "✅ You Are Free To",
      licCan1: "Use freely for personal, educational, archival, research, and journalism purposes.",
      licCan2: "Share and adapt for non-commercial projects with proper attribution.",
      licCan3: "Retain 100% ownership over any text scanned from your own letters or documents.",
      licCantTitle: "⚠️ Permission Required",
      licCant1: "Reselling this studio code or packaging it as a paid commercial SaaS product.",
      licCant2: "Removing creator attribution or upstream open-source license notices.",
      licAttrTitle: "Attribution Snippet",
      upTitle: "🙏 Upstream Open-Source Credits",
      thComp: "Project / Library",
      thRole: "Role",
      thLic: "License",
      up1: "Offline Nepali & English print OCR WebAssembly engine",
      up2: "Nepali neural Text-to-Speech integration & voice studio",
      up3: "Optional handwritten Nepali letter vision recognition (user API key)",
      up4: "Clean Devanagari Nepali & English typography",

      // Contact & 404
      conBadge: "🤝 Contact & Collaborate",
      conTitle: "Get in Touch for Web Design, Feedback & Collaboration",
      conLead: "Need a lightweight custom WordPress or Blogger theme, creative portfolio, or want to suggest an improvement to KanxeY Lipi? Reach out directly.",
      con1Title: "Web Design & Custom Themes (Hire KanxeY)",
      con1Desc: "Fast, handcrafted WordPress themes, Blogger XML templates, news portals, and interactive web apps built without heavy page-builder bloat.",
      con1Btn: "Contact via KanxeY.com ↗",
      con2Title: "Bug Reports & Feature Ideas",
      con2Desc: "Found an issue scanning a letter or have an idea to make this studio even better? Open an issue on our GitHub repository.",
      con2Btn: "Open GitHub Issue ↗",
      con3Title: "Nepali Handwriting Dataset Initiative",
      con3Desc: "Researchers, writers, and volunteers interested in building a future 100% offline open-source Nepali handwriting model are warmly invited to collaborate.",
      con3Btn: "Learn More at KanxeY.com ↗",
      notFoundTitle: "Sorry, This Page Was Not Found!",
      notFoundDesc: "The link may have moved. Head back to the main studio to scan Nepali letters and documents."
    }
  };

  function getByPath(obj, path) {
    return path.split(".").reduce(function (acc, k) {
      return (acc && acc[k] !== undefined) ? acc[k] : "";
    }, obj);
  }

  var currentLang = CFG.defaultUiLang === "en" ? "en" : "ne";
  try {
    var saved = localStorage.getItem(STORAGE_LANG);
    if (saved === "ne" || saved === "en") currentLang = saved;
  } catch (e) {}

  var toastTimer = null;

  function showToast(msg) {
    var box = document.getElementById("toast");
    if (!box) return;
    box.textContent = msg;
    box.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      box.classList.remove("is-show");
    }, 2700);
  }

  function applyConfigBindings() {
    document.querySelectorAll("[data-cfg-href]").forEach(function (a) {
      var val = getByPath(CFG, a.getAttribute("data-cfg-href"));
      if (val) a.setAttribute("href", val);
    });
    document.querySelectorAll("[data-cfg-text]").forEach(function (node) {
      var val = getByPath(CFG, node.getAttribute("data-cfg-text"));
      if (val) node.textContent = val;
    });
  }

  function applySiteLang(lang) {
    currentLang = lang === "en" ? "en" : "ne";
    document.documentElement.lang = currentLang;
    document.body.classList.toggle("lang-ne", currentLang === "ne");
    document.body.classList.toggle("lang-en", currentLang === "en");

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.setLang === currentLang);
    });

    var dict = DICT[currentLang] || DICT.ne;
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (key && dict[key]) {
        node.textContent = dict[key];
      }
    });

    try { localStorage.setItem(STORAGE_LANG, currentLang); } catch (e) {}
    window.dispatchEvent(new CustomEvent("kanxeyLipiLangChange", { detail: { lang: currentLang } }));
  }

  function initNav() {
    var burger = document.getElementById("klBurgerBtn");
    var nav = document.getElementById("klMainNav");
    if (burger && nav) {
      burger.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applySiteLang(btn.dataset.setLang);
      });
    });
  }

  // Expose tiny shared API for app.js
  window.KanxeYLipiSite = {
    getLang: function () { return currentLang; },
    setLang: applySiteLang,
    t: function (key) {
      var d = DICT[currentLang] || DICT.ne;
      return d[key] || DICT.en[key] || key;
    },
    toDigits: function (val) {
      var s = String(val);
      if (currentLang !== "ne") return s;
      var map = { "0": "०", "1": "१", "2": "२", "3": "३", "4": "४", "5": "५", "6": "६", "7": "७", "8": "८", "9": "९" };
      return s.replace(/[0-9]/g, function (d) { return map[d]; });
    },
    toast: showToast
  };

  function boot() {
    applyConfigBindings();
    initNav();
    applySiteLang(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
