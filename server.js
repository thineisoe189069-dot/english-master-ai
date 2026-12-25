const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.GEMINI_API_KEY;
const ROOT = path.join(__dirname, "public");

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/api/teach") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", async () => {
      try {
        const { message, history = [] } = JSON.parse(body || "{}");
        if (!message || typeof message !== "string") {
          res.writeHead(400, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ error: "စာတစ်ကြောင်း ရိုက်ထည့်ပေးပါ။" }));
        }
        if (!API_KEY) {
          res.writeHead(503, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({
            error: "Gemini AI ကို ဖွင့်ရန် hosting environment မှာ GEMINI_API_KEY ထည့်ပေးပါ။"
          }));
        }
        const contents = [
          ...history.slice(-8),
          { role: "user", parts: [{ text: message }] }
        ];
        const response = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(API_KEY),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              system_instruction: {
                parts: [{ text: "You are a kind, patient English teacher for Burmese-speaking learners. Explain in simple Burmese, give natural English examples, correct mistakes gently, and adapt to beginner level unless the learner asks otherwise." }]
              },
              contents,
              generationConfig: { temperature: 0.6, maxOutputTokens: 800 }
            })
          }
        );
        const data = await response.json();
        if (!response.ok) throw new Error(data.error?.message || "Gemini API request failed");
        const answer = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("\n") || "အဖြေမရရှိသေးပါ။ ထပ်မေးကြည့်ပါ။";
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ answer }));
      } catch (err) {
        res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ error: "AI ချိတ်ဆက်မှု မအောင်မြင်ပါ။ " + err.message }));
      }
    });
    return;
  }

  const requested = req.url === "/" ? "index.html" : decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "");
  const file = path.join(ROOT, requested);
  if (!file.startsWith(ROOT)) {
    res.writeHead(403); return res.end("Forbidden");
  }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    const ext = path.extname(file);
    const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript" };
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(PORT, () => console.log(`English Master AI running on ${PORT}`));
