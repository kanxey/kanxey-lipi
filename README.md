---
title: KanxeY Lipi Studio
emoji: ✍️
colorFrom: yellow
colorTo: red
sdk: static
pinned: false
license: cc-by-nc-4.0
short_description: Nepali Letter & Document Hybrid OCR + KanxeY Voice Studio
---
# KanxeY Lipi × KanxeY Voice Studio (v2.0.0)

नेपाली छापिएका कागजात (१००% अफलाइन WASM) र हातले लेखेका पुराना चिठीहरू (Smart Vision AI) स्क्यान गरी शुद्ध नेपाली युनिकोड निकाल्ने तथा सिधै **KanxeY Voice** बाट नेपाली आवाजमा सुन्ने पूर्ण **Neo-Brutalism** GitHub Pages स्टुडियो।

Crafted by **Krishna Paksha Thapa (KanxeY)** — [kanxey.com](https://kanxey.com)

## समावेश गरिएका पेजहरू (सबै नेपाली | EN द्विभाषिक)
- `index.html` — मुख्य हाइब्रिड OCR स्टुडियो + एकीकृत **KanxeY Voice** अडियो प्लेयर र स्टुडियो ड्रअर
- `how-it-works.html` — ४-चरण प्रयोगकर्ता गाइड, फोटो खिच्ने टिप्स, निःशुल्क Gemini API Key गाइड र FAQ
- `about.html` — नेपाली डिजिटल सम्पदा उद्देश्य, निर्माता परिचय, प्रविधि र रोडम्याप
- `privacy.html` — पारदर्शी गोपनीयता नीति (अफलाइन प्रोसेसिङ, स्थानीय API Key र शून्य ट्र्याकिङ)
- `license.html` — CC BY-NC 4.0 इजाजतपत्र र अपस्ट्रिम ओपन–सोर्स श्रेय
- `contact.html` — वेब डिजाइन/थिम निर्माण (Hire KanxeY), बग रिपोर्ट र नेपाली हस्तलिखित डेटासेट सहकार्य
- `404.html` — GitHub Pages का लागि कस्टम Neo-Brutalism ४०४ पेज

## १ मिनेटमा कस्टमाइज र GitHub Pages मा लाइभ गर्ने तरिका
1. `config.js` खोलेर `kanxeyVoice.studioUrl` मा तपाईंको लाइभ **KanxeY Voice** GitHub Studio वा वेबसाइट लिङ्क राख्नुहोस् (र `githubRepoUrl` अपडेट गर्नुहोस्)।
2. सबै फाइलहरू GitHub को नयाँ Public Repository (जस्तै `kanxey-lipi-studio`) को root मा अपलोड गर्नुहोस्।
3. Repository को **Settings → Pages → Branch: `main` (`/root`) → Save** गर्नुहोस्।

## License & Upstream Credits
- Released under **CC BY-NC 4.0** (`LICENSE`).
- Upstream credits: Tesseract.js (Apache-2.0), Piper VITS / KanxeY Voice, Google Gemini Vision API, Mukta & DM Sans Fonts (SIL OFL).
