/**
 * KanxeY Lipi + Voice Studio (v2.0.0) — Central Configuration
 * Edit only this file to customize links, KanxeY Voice integration, and AI proxy settings.
 */
window.KANXEY_LIPI_CONFIG = {
  brandName: "KanxeY Lipi",
  brandTaglineNe: "नेपाली चिठी स्क्यानर तथा कान्छे भ्वाइस स्टुडियो",
  brandTaglineEn: "Nepali Letter OCR & KanxeY Voice Studio",
  version: "v2.0",

  // Creator & Portfolio Links
  creatorNameNe: "कृष्णपक्ष थापा (KanxeY)",
  creatorNameEn: "Krishna Paksha Thapa (KanxeY)",
  portfolioUrl: "https://kanxey.com",
  portfolioLabel: "kanxey.com",
  talesUrl: "https://kanxeytales.com",
  githubRepoUrl: "https://github.com/kanxey/kanxey-lipi", // Update with your exact GitHub repository URL
  contactUrl: "https://kanxey.com/contact/",
  emailDisplay: "contact@kanxey.com",

  // KanxeY Voice (Nepali Neural TTS) Integration
  kanxeyVoice: {
    nameNe: "कान्छे भ्वाइस (KanxeY Nepali TTS)",
    nameEn: "KanxeY Voice (Nepali Neural TTS)",
    /**
     * Paste your live KanxeY Voice GitHub Studio URL below
     * Example: "https://kanxey.github.io/kanxey-voice-tts/" or "https://kanxey.github.io/kanxey-voice-tts/"
     * When set, clicking "कान्छे भ्वाइस स्टुडियोमा सुन्नुहोस्" opens your neural voice studio directly
     * inside an embedded Neo-Brutalism modal drawer (or new tab) with your scanned Nepali text copied!
     */
    studioUrl: "https://kanxey.github.io/kanxey-tts/",
    wordpressPluginUrl: "https://kanxey.com",
    embedInModal: true // true = opens KanxeY Voice inside studio modal drawer; false = opens in new tab
  },

  // Studio Defaults
  defaultUiLang: "ne", // "ne" or "en"
  defaultMode: "offline", // "offline" (Printed WASM) or "ai" (Handwritten Vision AI)
  defaultGeminiModel: "gemini-3.5-flash-lite",

  /**
   * Optional Free Cloudflare Worker Proxy URL (from cloudflare-worker-proxy.js):
   * Leave "" for BYOK mode (visitors use their own free Gemini API Key in browser localStorage).
   * Paste your Worker URL to allow 1-click handwritten scanning without requiring visitors' own API key.
   */
  aiProxyUrl: ""
};
