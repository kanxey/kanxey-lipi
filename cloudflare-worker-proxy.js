/**
 * Optional Free Cloudflare Worker Proxy for KanxeY Lipi Studio (Handwritten Smart AI Mode)
 *
 * Deploy Steps (Optional — only if you want visitors to scan handwritten letters WITHOUT entering their own Gemini API Key):
 * 1. Create a free Worker at https://dash.cloudflare.com -> Workers & Pages -> Create Worker
 * 2. Paste this file and click Deploy
 * 3. Go to Worker Settings -> Variables and Secrets -> Add Secret:
 *      GEMINI_API_KEY = your_google_ai_studio_key
 * 4. Optional Variable: ALLOWED_ORIGIN = https://yourusername.github.io (or *)
 * 5. Copy your Worker URL and paste it into `aiProxyUrl` inside `config.js`
 */
export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || "*";
    const cors = {
      "Access-Control-Allow-Origin": allowedOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "POST required" }), { status: 405, headers: { ...cors, "Content-Type": "application/json" } });
    }

    try {
      const { imageBase64, prompt } = await request.json();
      if (!imageBase64 || !prompt) {
        return new Response(JSON.stringify({ error: "Missing image or prompt" }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } });
      }
      if (imageBase64.length > 6_000_000) {
        return new Response(JSON.stringify({ error: "Image too large (max ~4MB)" }), { status: 413, headers: { ...cors, "Content-Type": "application/json" } });
      }

      const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: prompt },
              { inline_data: { mime_type: "image/jpeg", data: imageBase64 } }
            ]
          }],
          generationConfig: { temperature: 0.15 }
        })
      });

      const data = await res.json();
      if (!res.ok) {
        return new Response(JSON.stringify({ error: data?.error?.message || "Gemini API error" }), { status: res.status, headers: { ...cors, "Content-Type": "application/json" } });
      }

      const text = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("").trim();
      return new Response(JSON.stringify({ text }), { status: 200, headers: { ...cors, "Content-Type": "application/json" } });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message || "Worker error" }), { status: 500, headers: { ...cors, "Content-Type": "application/json" } });
    }
  }
};
