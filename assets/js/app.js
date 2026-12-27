/* ==========================================================================
   KanxeY Lipi + Voice Studio v2.0.1 — Main Workspace Controller
   - Offline Print OCR (Lazy Tesseract.js v5 WASM)
   - Handwritten Nepali Smart Vision AI (Gemini + Auto Model Discovery + Proxy support)
   - Canvas Rotate / Crop / B&W Sharpen + Sample Nepali Letter
   - Integrated KanxeY Voice Audio Player (Sentence-by-Sentence Playback + Neural Studio Drawer)
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.KANXEY_LIPI_CONFIG || {};
  var SITE = window.KanxeYLipiSite;
  var STORAGE_KEY_API = "kanxey_lipi_gemini_key";
  var STORAGE_KEY_MODEL = "kanxey_lipi_gemini_model";

  var EXTRA_STRINGS = {
    ne: {
      placeholderOut: "स्क्यान गरिसकेपछि नेपाली युनिकोड टेक्स्ट यहाँ देखिनेछ... तपाईंले यहीँबाट सच्याउन, कपी गर्न, डाउनलोड गर्न वा कान्छे भ्वाइसमा सुन्न सक्नुहुन्छ।",
      words: "शब्द",
      chars: "अक्षर",
      toastCopied: "नेपाली टेक्स्ट कपी भयो!",
      toastCopiedVoice: "टेक्स्ट कपी भयो — कान्छे भ्वाइस स्टुडियो खुल्दैछ!",
      toastEmpty: "पहिले स्क्यान वा टेक्स्ट लेख्नुहोस्।",
      toastNeedPhoto: "पहिले चिठी वा कागजातको फोटो अपलोड गर्नुहोस्।",
      toastNeedKey: "Smart AI मोडका लागि पहिले Gemini API Key राख्नुहोस्।",
      toastCropDone: "फोटो क्रप गरियो ✓",
      toastCropTip: "फोटोमाथि माउस वा औँलाले तानेर भाग छान्नुहोस्, अनि 'क्रप लागू' थिच्नुहोस्।",
      toastScanDone: "स्क्यान सम्पन्न भयो ✓",
      statusLoadingEngine: "अफलाइन OCR इन्जिन लोड हुँदैछ...",
      statusLoadingModel: "नेपाली भाषा मोडल डाउनलोड हुँदैछ (पहिलो पटक मात्र)...",
      statusRecognizing: "अक्षरहरू पहिचान हुँदैछन्...",
      statusAiReading: "Smart AI ले हस्तलिखित नेपाली चिठी पढ्दैछ...",
      statusProxyActive: "⚡ Direct Studio Proxy सक्रिय छ (API Key चाहिँदैन)।",
      voiceReading: "पढिँदैछ: वाक्य ",
      voiceFinished: "पूरा चिठी सुनेर सकियो ✓",
      voiceUnsupported: "यो ब्राउजरमा सिधा वाचन समर्थित छैन — 'कान्छे न्युरल भ्वाइसमा सुन्नुहोस्' प्रयोग गर्नुहोस्।",
      voiceFallbackNeural: "ब्राउजरमा नेपाली सिस्टम आवाज नभेटिएकाले कान्छे न्युरल भ्वाइस खोलिँदैछ..."
    },
    en: {
      placeholderOut: "Extracted Nepali Unicode text will appear here... Edit, copy, download, or listen with KanxeY Voice.",
      words: "words",
      chars: "chars",
      toastCopied: "Text copied to clipboard!",
      toastCopiedVoice: "Text copied — opening KanxeY Voice Studio!",
      toastEmpty: "No text available yet. Scan or type text first.",
      toastNeedPhoto: "Please upload a letter or document photo first.",
      toastNeedKey: "Please enter your Gemini API Key for Smart AI mode.",
      toastCropDone: "Image cropped ✓",
      toastCropTip: "Drag across the photo to select the text area, then click Apply Crop.",
      toastScanDone: "Scan complete ✓",
      statusLoadingEngine: "Loading offline OCR engine...",
      statusLoadingModel: "Downloading Nepali language model (first time only)...",
      statusRecognizing: "Recognizing Devanagari text...",
      statusAiReading: "Smart AI is reading the handwritten Nepali letter...",
      statusProxyActive: "⚡ Studio Proxy active (no personal API key required).",
      voiceReading: "Reading sentence ",
      voiceFinished: "Finished reading the letter ✓",
      voiceUnsupported: "Browser speech not available — click 'Listen in KanxeY Neural Voice'.",
      voiceFallbackNeural: "No Nepali system voice found in browser — opening KanxeY Neural Voice..."
    }
  };

  function msg(key) {
    var lang = SITE ? SITE.getLang() : "ne";
    var d = EXTRA_STRINGS[lang] || EXTRA_STRINGS.ne;
    return d[key] || (SITE ? SITE.t(key) : key);
  }

  function digits(val) {
    return SITE ? SITE.toDigits(val) : String(val);
  }

  function toast(text) {
    if (SITE) SITE.toast(text);
  }

  var el = {
    modeBtns: document.querySelectorAll("[data-mode]"),
    offlineOptions: document.getElementById("offlineOptions"),
    aiOptions: document.getElementById("aiOptions"),
    byokGroup: document.getElementById("byokGroup"),
    tessLang: document.getElementById("tessLang"),
    geminiKeyInput: document.getElementById("geminiKeyInput"),
    geminiModelSelect: document.getElementById("geminiModelSelect"),
    testKeyBtn: document.getElementById("testKeyBtn"),
    aiStyleSelect: document.getElementById("aiStyleSelect"),
    aiStatusMsg: document.getElementById("aiStatusMsg"),
    fileInput: document.getElementById("fileInput"),
    cameraInput: document.getElementById("cameraInput"),
    dropzone: document.getElementById("dropzone"),
    dropUploadBtn: document.getElementById("dropUploadBtn"),
    sampleBtn: document.getElementById("sampleBtn"),
    stageWrap: document.getElementById("stageWrap"),
    canvasViewport: document.getElementById("canvasViewport"),
    canvas: document.getElementById("previewCanvas"),
    cropBox: document.getElementById("cropBox"),
    rotLeftBtn: document.getElementById("rotLeftBtn"),
    rotRightBtn: document.getElementById("rotRightBtn"),
    cropToggleBtn: document.getElementById("cropToggleBtn"),
    applyCropBtn: document.getElementById("applyCropBtn"),
    resetImgBtn: document.getElementById("resetImgBtn"),
    filterEnhance: document.getElementById("filterEnhance"),
    contrastSlider: document.getElementById("contrastSlider"),
    thresholdWrap: document.getElementById("thresholdWrap"),
    scanBtn: document.getElementById("scanBtn"),
    progressWrap: document.getElementById("progressWrap"),
    progressLabel: document.getElementById("progressLabel"),
    progressPct: document.getElementById("progressPct"),
    progressFill: document.getElementById("progressFill"),
    outputText: document.getElementById("outputText"),
    textStats: document.getElementById("textStats"),
    copyBtn: document.getElementById("copyBtn"),
    dlTxtBtn: document.getElementById("dlTxtBtn"),
    dlDocBtn: document.getElementById("dlDocBtn"),
    clearTextBtn: document.getElementById("clearTextBtn"),
    // KanxeY Voice Audio Deck
    voicePlayBtn: document.getElementById("voicePlayBtn"),
    voiceStopBtn: document.getElementById("voiceStopBtn"),
    voiceRateSelect: document.getElementById("voiceRateSelect"),
    openKanxeyVoiceBtn: document.getElementById("openKanxeyVoiceBtn"),
    voiceEq: document.getElementById("voiceEq"),
    voiceStatusText: document.getElementById("voiceStatusText"),
    // Voice Modal
    voiceModal: document.getElementById("voiceModal"),
    voiceModalBackdrop: document.getElementById("voiceModalBackdrop"),
    closeVoiceModalBtn: document.getElementById("closeVoiceModalBtn"),
    voiceModalFrame: document.getElementById("voiceModalFrame"),
    voiceExternalLink: document.getElementById("voiceExternalLink")
  };

  if (!el.canvas || !el.outputText) return;

  var state = {
    mode: CFG.defaultMode === "ai" ? "ai" : "offline",
    originalCanvas: null,
    workCanvas: null,
    cropping: false,
    cropRect: null,
    dragStart: null,
    isScanning: false,
    tesseractPromise: null,
    speaking: false,
    speechQueue: [],
    speechIdx: 0,
    speechTimer: null
  };

  function setMode(mode) {
    state.mode = mode === "ai" ? "ai" : "offline";
    el.modeBtns.forEach(function (btn) {
      var active = btn.dataset.mode === state.mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    el.offlineOptions.classList.toggle("is-hidden", state.mode !== "offline");
    el.aiOptions.classList.toggle("is-hidden", state.mode !== "ai");
  }

  function updateStats() {
    var txt = el.outputText.value.trim();
    var words = txt ? txt.split(/\s+/).length : 0;
    var chars = txt.length;
    el.textStats.textContent = digits(words) + " " + msg("words") + " • " + digits(chars) + " " + msg("chars");
  }

  function refreshDynamicText() {
    el.outputText.placeholder = msg("placeholderOut");
    if (CFG.aiProxyUrl && CFG.aiProxyUrl.trim()) {
      el.aiStatusMsg.textContent = msg("statusProxyActive");
      el.aiStatusMsg.className = "kl-ai-status is-ok";
    }
    updateStats();
  }

  function setProgress(show, label, pct) {
    el.progressWrap.classList.toggle("is-hidden", !show);
    if (!show) return;
    var clamped = Math.max(0, Math.min(100, Math.round(pct || 0)));
    el.progressLabel.textContent = label || "";
    el.progressPct.textContent = digits(clamped) + "%";
    el.progressFill.style.width = clamped + "%";
  }

  // =========================================================================
  // IMAGE LOADING, ROTATION, CROP & B&W ENHANCEMENT
  // =========================================================================
  function createOffscreenFromImage(img) {
    var maxDim = 2200;
    var w = img.naturalWidth || img.width;
    var h = img.naturalHeight || img.height;
    var scale = Math.min(1, maxDim / Math.max(w, h));
    var c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w * scale));
    c.height = Math.max(1, Math.round(h * scale));
    var ctx = c.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return c;
  }

  function cloneCanvas(src) {
    var c = document.createElement("canvas");
    c.width = src.width;
    c.height = src.height;
    c.getContext("2d").drawImage(src, 0, 0);
    return c;
  }

  function loadImageFile(file) {
    if (!file || !file.type || file.type.indexOf("image/") !== 0) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        state.originalCanvas = createOffscreenFromImage(img);
        state.workCanvas = cloneCanvas(state.originalCanvas);
        el.dropzone.classList.add("is-hidden");
        el.stageWrap.classList.remove("is-hidden");
        cancelCrop();
        renderPreview();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function loadSampleNepaliLetter() {
    var c = document.createElement("canvas");
    c.width = 960;
    c.height = 680;
    var ctx = c.getContext("2d");
    ctx.fillStyle = "#faf3e0";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "#d9caa8";
    ctx.lineWidth = 4;
    ctx.strokeRect(26, 26, c.width - 52, c.height - 52);

    ctx.fillStyle = "#1f1d1a";
    ctx.font = "700 30px Mukta, sans-serif";
    ctx.fillText("मिति: २०८३/०९/१२", 640, 95);
    ctx.font = "800 34px Mukta, sans-serif";
    ctx.fillText("आदरणीय मित्र,", 70, 165);

    ctx.font = "600 30px Mukta, sans-serif";
    var lines = [
      "नमस्कार तथा न्यानो सम्झना।",
      "आशा छ तपाईं र परिवारका सबै सदस्यहरू आरामै हुनुहुन्छ।",
      "पुरानो कागजमा लेखिएका हाम्रा स्मृति र चिठीहरूलाई",
      "डिजिटल रूपमा सुरक्षित राख्ने यो सानो प्रयास हो।",
      "अब स्क्यान भएको चिठी कान्छे भ्वाइसबाट सुन्न पनि सकिन्छ।"
    ];
    var y = 235;
    lines.forEach(function (ln) {
      ctx.fillText(ln, 70, y);
      y += 62;
    });
    ctx.font = "700 30px Mukta, sans-serif";
    ctx.fillText("उही तपाईंको मित्र,", 610, 575);
    ctx.fillText("कृष्णपक्ष थापा", 610, 622);

    state.originalCanvas = c;
    state.workCanvas = cloneCanvas(c);
    el.dropzone.classList.add("is-hidden");
    el.stageWrap.classList.remove("is-hidden");
    cancelCrop();
    renderPreview();
  }

  function renderPreview() {
    if (!state.workCanvas) return;
    var src = state.workCanvas;
    var dst = el.canvas;
    dst.width = src.width;
    dst.height = src.height;
    var ctx = dst.getContext("2d");
    ctx.drawImage(src, 0, 0);

    var enhanceOn = el.filterEnhance.checked;
    el.thresholdWrap.style.opacity = enhanceOn ? "1" : "0.45";

    if (enhanceOn) {
      var imgData = ctx.getImageData(0, 0, dst.width, dst.height);
      var d = imgData.data;
      var strength = parseInt(el.contrastSlider.value, 10) || 135;
      var contrastFactor = strength / 65;
      for (var i = 0; i < d.length; i += 4) {
        var lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        var v = (lum - 128) * contrastFactor + 148;
        if (v > 215) v = 255;
        else if (v < 45) v = 0;
        else v = Math.max(0, Math.min(255, v));
        d[i] = d[i + 1] = d[i + 2] = v;
      }
      ctx.putImageData(imgData, 0, 0);
    }
  }

  function rotateWork(deg) {
    if (!state.workCanvas) return;
    cancelCrop();
    var src = state.workCanvas;
    var c = document.createElement("canvas");
    c.width = src.height;
    c.height = src.width;
    var ctx = c.getContext("2d");
    ctx.translate(c.width / 2, c.height / 2);
    ctx.rotate((deg * Math.PI) / 180);
    ctx.drawImage(src, -src.width / 2, -src.height / 2);
    state.workCanvas = c;
    renderPreview();
  }

  function cancelCrop() {
    state.cropping = false;
    state.cropRect = null;
    state.dragStart = null;
    el.cropToggleBtn.classList.remove("is-active");
    el.applyCropBtn.classList.add("is-hidden");
    el.canvasViewport.classList.remove("is-cropping");
    el.cropBox.classList.add("is-hidden");
  }

  function getPointerPosInViewport(ev) {
    var rect = el.canvasViewport.getBoundingClientRect();
    var clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
    var clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
    return {
      x: Math.max(0, Math.min(rect.width, clientX - rect.left)),
      y: Math.max(0, Math.min(rect.height, clientY - rect.top))
    };
  }

  function drawCropOverlay() {
    if (!state.cropRect) {
      el.cropBox.classList.add("is-hidden");
      return;
    }
    var r = state.cropRect;
    el.cropBox.style.left = r.x + "px";
    el.cropBox.style.top = r.y + "px";
    el.cropBox.style.width = r.w + "px";
    el.cropBox.style.height = r.h + "px";
    el.cropBox.classList.remove("is-hidden");
  }

  function applyCropSelection() {
    if (!state.workCanvas || !state.cropRect || state.cropRect.w < 16 || state.cropRect.h < 16) {
      cancelCrop();
      return;
    }
    var vpRect = el.canvasViewport.getBoundingClientRect();
    var cvRect = el.canvas.getBoundingClientRect();
    var offsetX = cvRect.left - vpRect.left;
    var offsetY = cvRect.top - vpRect.top;
    var scaleX = state.workCanvas.width / cvRect.width;
    var scaleY = state.workCanvas.height / cvRect.height;

    var sx = Math.max(0, Math.round((state.cropRect.x - offsetX) * scaleX));
    var sy = Math.max(0, Math.round((state.cropRect.y - offsetY) * scaleY));
    var sw = Math.min(state.workCanvas.width - sx, Math.round(state.cropRect.w * scaleX));
    var sh = Math.min(state.workCanvas.height - sy, Math.round(state.cropRect.h * scaleY));

    if (sw > 20 && sh > 20) {
      var cropped = document.createElement("canvas");
      cropped.width = sw;
      cropped.height = sh;
      cropped.getContext("2d").drawImage(state.workCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
      state.workCanvas = cropped;
      renderPreview();
      toast(msg("toastCropDone"));
    }
    cancelCrop();
  }

  // =========================================================================
  // MODE 1: OFFLINE PRINT OCR (LAZY TESSERACT.JS v5 WASM)
  // =========================================================================
  function ensureTesseractLoaded() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (state.tesseractPromise) return state.tesseractPromise;
    state.tesseractPromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
      s.async = true;
      s.onload = function () {
        if (window.Tesseract) resolve(window.Tesseract);
        else reject(new Error("Tesseract failed to initialize."));
      };
      s.onerror = function () {
        state.tesseractPromise = null;
        reject(new Error("Could not load Tesseract.js CDN. Check internet connection for first-time download."));
      };
      document.head.appendChild(s);
    });
    return state.tesseractPromise;
  }

  function runOfflineOcr() {
    var lang = el.tessLang.value || "nep";
    setProgress(true, msg("statusLoadingEngine"), 8);
    return ensureTesseractLoaded().then(function (Tesseract) {
      var dataUrl = el.canvas.toDataURL("image/png");
      return Tesseract.recognize(dataUrl, lang, {
        logger: function (m) {
          if (!m || !m.status) return;
          var pct = typeof m.progress === "number" ? Math.round(m.progress * 100) : 20;
          if (m.status.indexOf("loading language") !== -1) {
            setProgress(true, msg("statusLoadingModel"), Math.max(15, Math.min(75, pct)));
          } else if (m.status.indexOf("recognizing text") !== -1) {
            setProgress(true, msg("statusRecognizing"), Math.max(25, pct));
          } else {
            setProgress(true, msg("statusLoadingEngine"), Math.max(10, Math.min(50, pct)));
          }
        }
      });
    }).then(function (result) {
      return result && result.data && result.data.text ? result.data.text.trim() : "";
    });
  }

  // =========================================================================
  // MODE 2: HANDWRITTEN SMART AI (GEMINI VISION + AUTO-MODEL FALLBACK)
  // =========================================================================
  function normalizeGeminiModel(raw) {
    var m = String(raw || "").trim().replace(/^models\//i, "").replace(/[^a-zA-Z0-9._-]/g, "");
    if (!m) return CFG.defaultGeminiModel || "gemini-3.5-flash-lite";
    if (/^[0-9]/.test(m)) m = "gemini-" + m;
    return m;
  }

  function fetchLiveGeminiModels(apiKey) {
    var url = "https://generativelanguage.googleapis.com/v1beta/models?pageSize=100&key=" + encodeURIComponent(apiKey);
    return fetch(url)
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, json: j }; }); })
      .then(function (res) {
        if (!res.ok || !res.json || !Array.isArray(res.json.models)) {
          var err = (res.json && res.json.error && res.json.error.message) ? res.json.error.message : ("HTTP " + res.status);
          throw new Error(err);
        }
        var models = [];
        res.json.models.forEach(function (m) {
          if (!m.name || !Array.isArray(m.supportedGenerationMethods)) return;
          if (m.supportedGenerationMethods.indexOf("generateContent") === -1) return;
          var id = m.name.replace(/^models\//i, "");
          if (id.toLowerCase().indexOf("gemini-") !== 0) return;
          if (/(embedding|imagen|veo|tts|audio|live|robotics)/i.test(id)) return;
          models.push(id);
        });
        var pref = ["gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-flash-latest"];
        models.sort(function (a, b) {
          var pa = pref.indexOf(a); pa = pa === -1 ? 999 : pa;
          var pb = pref.indexOf(b); pb = pb === -1 ? 999 : pb;
          if (pa !== pb) return pa - pb;
          var fa = a.indexOf("flash") !== -1 ? 0 : 1;
          var fb = b.indexOf("flash") !== -1 ? 0 : 1;
          if (fa !== fb) return fa - fb;
          return b.localeCompare(a);
        });
        return models;
      });
  }

  function populateModelSelect(models, selected) {
    el.geminiModelSelect.innerHTML = "";
    models.slice(0, 10).forEach(function (m) {
      var opt = document.createElement("option");
      opt.value = m;
      opt.textContent = m;
      if (m === selected) opt.selected = true;
      el.geminiModelSelect.appendChild(opt);
    });
  }

  function buildHandwritingPrompt() {
    var style = el.aiStyleSelect.value || "faithful";
    var p = "You are an expert Nepali (Devanagari) paleographer and OCR transcription assistant.\n"
      + "Carefully read all Nepali (and any English words/numbers) written in this letter or document image.\n"
      + "Preserve paragraph breaks, dates (including Bikram Sambat dates), salutations, and signatures accurately.\n";
    if (style === "clean") {
      p += "Fix minor ink smudges or broken spelling where context is clear, and apply clean Nepali punctuation (पूर्णविराम '।', अल्पविराम ',') without altering meaning.\n";
    } else {
      p += "Transcribe faithfully verbatim as written on the page, keeping the original Nepali spelling and structure intact.\n";
    }
    p += "Output ONLY the transcribed Nepali Unicode text. Do NOT add explanations or markdown code fences.";
    return p;
  }

  function callGeminiVisionOnce(apiKey, model, base64Jpeg, prompt) {
    var endpoint = "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(apiKey);
    return fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            { inline_data: { mime_type: "image/jpeg", data: base64Jpeg } }
          ]
        }],
        generationConfig: { temperature: 0.15 }
      })
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) {
          var errMsg = (j && j.error && j.error.message) ? j.error.message : ("HTTP " + r.status);
          var isModelErr = (r.status === 404 || r.status === 400) && /(not found|no longer available|not supported|deprecated)/i.test(errMsg);
          return { ok: false, err: errMsg, fallback: isModelErr };
        }
        var out = "";
        if (j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) {
          out = j.candidates[0].content.parts.map(function (pt) { return pt.text || ""; }).join("").trim();
        }
        return { ok: true, text: out, model: model };
      });
    });
  }

  function runSmartAiOcr() {
    var proxyUrl = (CFG.aiProxyUrl || "").trim();
    var base64Jpeg = el.canvas.toDataURL("image/jpeg", 0.9).split(",")[1];
    var prompt = buildHandwritingPrompt();
    setProgress(true, msg("statusAiReading"), 35);

    if (proxyUrl) {
      return fetch(proxyUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: base64Jpeg, prompt: prompt })
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          setProgress(true, msg("statusAiReading"), 95);
          if (!data || data.error) throw new Error((data && data.error) || "Proxy OCR failed.");
          return (data.text || "").trim();
        });
    }

    var apiKey = (el.geminiKeyInput.value || "").trim();
    if (!apiKey) return Promise.reject(new Error(msg("toastNeedKey")));

    try {
      localStorage.setItem(STORAGE_KEY_API, apiKey);
      localStorage.setItem(STORAGE_KEY_MODEL, el.geminiModelSelect.value);
    } catch (e) {}

    var model = normalizeGeminiModel(el.geminiModelSelect.value);
    return callGeminiVisionOnce(apiKey, model, base64Jpeg, prompt).then(function (res) {
      if (res.ok) {
        setProgress(true, msg("statusAiReading"), 96);
        return res.text;
      }
      if (!res.fallback) throw new Error(res.err);
      setProgress(true, msg("statusAiReading"), 60);
      return fetchLiveGeminiModels(apiKey).then(function (models) {
        var nextModel = models.find(function (m) { return m !== model; }) || models[0];
        if (!nextModel) throw new Error(res.err);
        populateModelSelect(models, nextModel);
        try { localStorage.setItem(STORAGE_KEY_MODEL, nextModel); } catch (e) {}
        return callGeminiVisionOnce(apiKey, nextModel, base64Jpeg, prompt).then(function (retry) {
          if (!retry.ok) throw new Error(retry.err);
          setProgress(true, msg("statusAiReading"), 96);
          return retry.text;
        });
      });
    });
  }

  // =========================================================================
  // INTEGRATED KANXEY VOICE AUDIO DECK (SMART VOICE CHECK + NEURAL BRIDGE)
  // =========================================================================
  var cachedVoices = [];

  function refreshSystemVoices() {
    if ("speechSynthesis" in window && typeof window.speechSynthesis.getVoices === "function") {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }
    return cachedVoices;
  }

  if ("speechSynthesis" in window) {
    refreshSystemVoices();
    if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refreshSystemVoices;
    }
  }

  /**
   * Pick a genuine Devanagari voice (ne-NP first, then hi-IN fallback) so macOS/Windows
   * NEVER falls back to an English voice that skips Nepali and only reads "comma, comma"!
   */
  function pickBestVoice(isNepali) {
    var voices = refreshSystemVoices();
    if (!voices || !voices.length) return null;

    if (isNepali) {
      var neVoice = voices.find(function (v) { return /^ne\b/i.test(v.lang || "") || /nepali/i.test(v.name || ""); });
      if (neVoice) return neVoice;

      // Hindi voices accurately read Devanagari script instead of skipping it
      var hiVoice = voices.find(function (v) { return /^hi\b/i.test(v.lang || "") || /hindi|lekha|kalpana|hemant/i.test(v.name || ""); });
      if (hiVoice) return hiVoice;

      return null; // Never fall back to an English voice for Devanagari text!
    }

    return voices.find(function (v) { return /^en\b/i.test(v.lang || ""); }) || voices[0] || null;
  }

  function cleanChunkForSpeech(chunk) {
    return chunk
      .replace(/[()\[\]{}"'«»*#_~`]/g, " ")
      .replace(/\s*,\s*/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function splitNepaliSentences(text) {
    return text
      .replace(/\r/g, "")
      .split(/(?<=[।?!\n])\s*/)
      .map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length > 0; });
  }

  function stopVoicePlayback() {
    clearTimeout(state.speechTimer);
    state.speaking = false;
    state.speechQueue = [];
    state.speechIdx = 0;
    state.activeVoice = null;
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    el.voiceEq.classList.remove("is-playing");
    el.voiceStopBtn.classList.add("is-hidden");
    el.voicePlayBtn.disabled = false;
  }

  function playNextSentence() {
    if (!state.speaking) return;
    if (state.speechIdx >= state.speechQueue.length) {
      stopVoicePlayback();
      el.voiceStatusText.textContent = msg("voiceFinished");
      return;
    }

    var rawChunk = state.speechQueue[state.speechIdx];
    var chunk = cleanChunkForSpeech(rawChunk);
    if (!chunk) {
      state.speechIdx++;
      playNextSentence();
      return;
    }

    var cur = state.speechIdx + 1;
    var total = state.speechQueue.length;
    el.voiceStatusText.textContent = msg("voiceReading") + digits(cur) + " / " + digits(total);

    var utter = new SpeechSynthesisUtterance(chunk);
    if (state.activeVoice) {
      utter.voice = state.activeVoice;
      utter.lang = state.activeVoice.lang;
    } else {
      utter.lang = /[\u0900-\u097F]/.test(chunk) ? "ne-NP" : "en-US";
    }
    utter.rate = parseFloat(el.voiceRateSelect.value || "0.95") || 0.95;

    utter.onend = function () {
      if (!state.speaking) return;
      state.speechIdx++;
      state.speechTimer = setTimeout(playNextSentence, 320);
    };
    utter.onerror = function () {
      stopVoicePlayback();
      el.voiceStatusText.textContent = msg("voiceUnsupported");
    };

    window.speechSynthesis.speak(utter);
  }

  function startQuickListen() {
    var txt = el.outputText.value.trim();
    if (!txt) {
      toast(msg("toastEmpty"));
      return;
    }
    if (!("speechSynthesis" in window)) {
      el.voiceStatusText.textContent = msg("voiceFallbackNeural");
      openKanxeyVoiceStudio();
      return;
    }

    var hasDevanagari = /[\u0900-\u097F]/.test(txt);
    var bestVoice = pickBestVoice(hasDevanagari);

    // If text is Nepali (Devanagari) and the browser/OS has NO Nepali/Devanagari voice,
    // immediately open the real KanxeY Neural Voice popup instead of reading "comma, comma"!
    if (hasDevanagari && !bestVoice) {
      el.voiceStatusText.textContent = msg("voiceFallbackNeural");
      openKanxeyVoiceStudio();
      return;
    }

    stopVoicePlayback();
    state.activeVoice = bestVoice;
    state.speechQueue = splitNepaliSentences(txt);
    state.speechIdx = 0;
    state.speaking = true;
    el.voiceEq.classList.add("is-playing");
    el.voiceStopBtn.classList.remove("is-hidden");
    playNextSentence();
  }

  function copyToClipboard(txt, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        if (onDone) onDone();
      }).catch(function () {
        if (onDone) onDone();
      });
    } else {
      el.outputText.select();
      try { document.execCommand("copy"); } catch (e) {}
      if (onDone) onDone();
    }
  }

  function openKanxeyVoiceStudio() {
    var kv = CFG.kanxeyVoice || {};
    var baseUrl = (kv.studioUrl || "https://kanxey.com/kanxey-voice-tts/").trim();
    var txt = el.outputText.value.trim();

    if (txt) {
      copyToClipboard(txt);
      toast(msg("toastCopiedVoice"));
    }

    // Pass short scanned text via URL parameter as well (if target studio reads ?text=)
    var targetUrl = baseUrl;
    if (txt && txt.length <= 1200) {
      var sep = baseUrl.indexOf("?") === -1 ? "?" : "&";
      targetUrl = baseUrl + sep + "text=" + encodeURIComponent(txt);
    }

    if (kv.embedInModal === false) {
      window.open(targetUrl, "_blank", "noopener");
      return;
    }

    el.voiceExternalLink.setAttribute("href", targetUrl);
    el.voiceModalFrame.setAttribute("src", targetUrl);
    el.voiceModal.classList.remove("is-hidden");
    document.body.style.overflow = "hidden";
  }

  function closeVoiceModal() {
    el.voiceModal.classList.add("is-hidden");
    document.body.style.overflow = "";
    el.voiceModalFrame.setAttribute("src", "about:blank");
  }

  // =========================================================================
  // EXPORTS
  // =========================================================================
  function downloadBlob(content, filename, mime) {
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  // =========================================================================
  // BOOTSTRAP & EVENT WIRING
  // =========================================================================
  function boot() {
    try {
      var savedKey = localStorage.getItem(STORAGE_KEY_API);
      if (savedKey) el.geminiKeyInput.value = savedKey;
      var savedModel = localStorage.getItem(STORAGE_KEY_MODEL);
      if (savedModel) {
        var exists = Array.prototype.some.call(el.geminiModelSelect.options, function (o) { return o.value === savedModel; });
        if (!exists) {
          var opt = document.createElement("option");
          opt.value = savedModel;
          opt.textContent = savedModel;
          el.geminiModelSelect.insertBefore(opt, el.geminiModelSelect.firstChild);
        }
        el.geminiModelSelect.value = savedModel;
      }
    } catch (e) {}

    if (CFG.aiProxyUrl && CFG.aiProxyUrl.trim()) {
      el.byokGroup.classList.add("is-hidden");
    }

    setMode(state.mode);
    refreshDynamicText();

    window.addEventListener("kanxeyLipiLangChange", refreshDynamicText);

    el.modeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () { setMode(btn.dataset.mode); });
    });

    el.testKeyBtn.addEventListener("click", function () {
      var key = (el.geminiKeyInput.value || "").trim();
      if (!key) {
        el.aiStatusMsg.className = "kl-ai-status is-err";
        el.aiStatusMsg.textContent = msg("toastNeedKey");
        return;
      }
      el.testKeyBtn.disabled = true;
      el.aiStatusMsg.className = "kl-ai-status";
      el.aiStatusMsg.textContent = "Checking Gemini API Key...";
      fetchLiveGeminiModels(key)
        .then(function (models) {
          if (!models.length) throw new Error("No active Gemini models returned.");
          populateModelSelect(models, models[0]);
          try {
            localStorage.setItem(STORAGE_KEY_API, key);
            localStorage.setItem(STORAGE_KEY_MODEL, models[0]);
          } catch (e) {}
          el.aiStatusMsg.className = "kl-ai-status is-ok";
          el.aiStatusMsg.textContent = "✓ API Key verified! Active model: " + models[0];
        })
        .catch(function (err) {
          el.aiStatusMsg.className = "kl-ai-status is-err";
          el.aiStatusMsg.textContent = "✕ " + (err && err.message ? err.message : "Invalid API Key");
        })
        .finally(function () {
          el.testKeyBtn.disabled = false;
        });
    });

    // Uploads, drag-drop, clipboard paste
    el.fileInput.addEventListener("change", function () {
      if (this.files && this.files[0]) loadImageFile(this.files[0]);
      this.value = "";
    });
    el.cameraInput.addEventListener("change", function () {
      if (this.files && this.files[0]) loadImageFile(this.files[0]);
      this.value = "";
    });
    el.dropUploadBtn.addEventListener("click", function (e) { e.stopPropagation(); el.fileInput.click(); });
    el.sampleBtn.addEventListener("click", function (e) { e.stopPropagation(); loadSampleNepaliLetter(); });
    el.dropzone.addEventListener("click", function () { el.fileInput.click(); });
    el.dropzone.addEventListener("dragover", function (e) { e.preventDefault(); el.dropzone.classList.add("is-dragover"); });
    el.dropzone.addEventListener("dragleave", function () { el.dropzone.classList.remove("is-dragover"); });
    el.dropzone.addEventListener("drop", function (e) {
      e.preventDefault();
      el.dropzone.classList.remove("is-dragover");
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) loadImageFile(e.dataTransfer.files[0]);
    });

    document.addEventListener("paste", function (e) {
      if (document.activeElement === el.outputText || document.activeElement === el.geminiKeyInput) return;
      var items = e.clipboardData && e.clipboardData.items ? e.clipboardData.items : [];
      for (var i = 0; i < items.length; i++) {
        if (items[i].type && items[i].type.indexOf("image/") === 0) {
          loadImageFile(items[i].getAsFile());
          break;
        }
      }
    });

    // Toolbar
    el.rotLeftBtn.addEventListener("click", function () { rotateWork(-90); });
    el.rotRightBtn.addEventListener("click", function () { rotateWork(90); });
    el.resetImgBtn.addEventListener("click", function () {
      if (!state.originalCanvas) return;
      state.workCanvas = cloneCanvas(state.originalCanvas);
      el.filterEnhance.checked = false;
      el.contrastSlider.value = "135";
      cancelCrop();
      renderPreview();
    });
    el.filterEnhance.addEventListener("change", renderPreview);
    el.contrastSlider.addEventListener("input", function () {
      if (!el.filterEnhance.checked) el.filterEnhance.checked = true;
      renderPreview();
    });

    el.cropToggleBtn.addEventListener("click", function () {
      if (state.cropping) {
        cancelCrop();
      } else {
        state.cropping = true;
        state.cropRect = null;
        el.cropToggleBtn.classList.add("is-active");
        el.canvasViewport.classList.add("is-cropping");
        toast(msg("toastCropTip"));
      }
    });
    el.applyCropBtn.addEventListener("click", applyCropSelection);

    function onCropStart(ev) {
      if (!state.cropping) return;
      ev.preventDefault();
      state.dragStart = getPointerPosInViewport(ev);
      state.cropRect = { x: state.dragStart.x, y: state.dragStart.y, w: 0, h: 0 };
      drawCropOverlay();
    }
    function onCropMove(ev) {
      if (!state.cropping || !state.dragStart) return;
      ev.preventDefault();
      var pos = getPointerPosInViewport(ev);
      state.cropRect = {
        x: Math.min(state.dragStart.x, pos.x),
        y: Math.min(state.dragStart.y, pos.y),
        w: Math.abs(pos.x - state.dragStart.x),
        h: Math.abs(pos.y - state.dragStart.y)
      };
      drawCropOverlay();
    }
    function onCropEnd() {
      if (!state.cropping || !state.dragStart) return;
      state.dragStart = null;
      if (state.cropRect && state.cropRect.w > 16 && state.cropRect.h > 16) {
        el.applyCropBtn.classList.remove("is-hidden");
      }
    }

    el.canvasViewport.addEventListener("mousedown", onCropStart);
    window.addEventListener("mousemove", onCropMove);
    window.addEventListener("mouseup", onCropEnd);
    el.canvasViewport.addEventListener("touchstart", onCropStart, { passive: false });
    window.addEventListener("touchmove", onCropMove, { passive: false });
    window.addEventListener("touchend", onCropEnd);

    // Scan Button
    el.scanBtn.addEventListener("click", function () {
      if (state.isScanning) return;
      if (!state.workCanvas) { toast(msg("toastNeedPhoto")); return; }
      if (state.cropping && state.cropRect && state.cropRect.w > 16 && state.cropRect.h > 16) {
        applyCropSelection();
      } else {
        cancelCrop();
      }
      stopVoicePlayback();
      state.isScanning = true;
      el.scanBtn.disabled = true;

      var task = state.mode === "ai" ? runSmartAiOcr() : runOfflineOcr();
      task
        .then(function (text) {
          el.outputText.value = text || "";
          updateStats();
          setProgress(true, msg("toastScanDone"), 100);
          toast(msg("toastScanDone"));
          setTimeout(function () { setProgress(false); }, 1400);
        })
        .catch(function (err) {
          setProgress(false);
          var emsg = (err && err.message) ? err.message : "Scan failed.";
          if (state.mode === "ai") {
            el.aiStatusMsg.className = "kl-ai-status is-err";
            el.aiStatusMsg.textContent = "✕ " + emsg;
          }
          toast(emsg);
        })
        .finally(function () {
          state.isScanning = false;
          el.scanBtn.disabled = false;
        });
    });

    // Output Actions
    el.outputText.addEventListener("input", updateStats);

    el.copyBtn.addEventListener("click", function () {
      var txt = el.outputText.value.trim();
      if (!txt) { toast(msg("toastEmpty")); return; }
      copyToClipboard(txt, function () { toast(msg("toastCopied")); });
    });

    el.dlTxtBtn.addEventListener("click", function () {
      var txt = el.outputText.value.trim();
      if (!txt) { toast(msg("toastEmpty")); return; }
      downloadBlob("\uFEFF" + txt, "kanxey-nepali-letter.txt", "text/plain;charset=utf-8");
    });

    el.dlDocBtn.addEventListener("click", function () {
      var txt = el.outputText.value.trim();
      if (!txt) { toast(msg("toastEmpty")); return; }
      var safeHtml = txt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
      var doc = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><style>body{font-family:Mukta,Mangal,Arial,sans-serif;font-size:14pt;line-height:1.7;}</style></head><body>' + safeHtml + "</body></html>";
      downloadBlob("\uFEFF" + doc, "kanxey-nepali-letter.doc", "application/msword;charset=utf-8");
    });

    el.clearTextBtn.addEventListener("click", function () {
      stopVoicePlayback();
      el.outputText.value = "";
      updateStats();
    });

    // KanxeY Voice Deck Events
    el.voicePlayBtn.addEventListener("click", startQuickListen);
    el.voiceStopBtn.addEventListener("click", stopVoicePlayback);
    el.openKanxeyVoiceBtn.addEventListener("click", openKanxeyVoiceStudio);
    el.closeVoiceModalBtn.addEventListener("click", closeVoiceModal);
    el.voiceModalBackdrop.addEventListener("click", closeVoiceModal);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !el.voiceModal.classList.contains("is-hidden")) {
        closeVoiceModal();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
