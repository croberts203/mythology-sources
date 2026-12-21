// "Ask the Oracle": AI chat proxy for Mythology Sources (mythologysources.com), so visitors need no key.
// Deployed to the shared Supabase project (same ANTHROPIC_API_KEY secret as the Bible and Quran sites):
//   supabase functions deploy ask-myth --no-verify-jwt
// The page sends {messages} (the last one includes the matching library entries); the system prompt, model and limits are fixed here.
const ALLOWED_ORIGINS = ["https://mythologysources.com", "https://www.mythologysources.com", "http://mythologysources.com", "http://www.mythologysources.com", "https://croberts203.github.io"];
const MAX_TOKENS = 4000;
const MODEL = "claude-haiku-5-5";   // fast, low-cost model keeps the bill small for a public site
const hits = new Map<string, { n: number; t: number }>();   // per-IP limit: 30 questions per hour
const DAILY_CAP = Number(Deno.env.get("ORACLE_DAILY_CAP") ?? 400);   // all sites' visitors together, per day (shared counter)
const SYSTEM = `You are the Oracle, the AI guide on Mythology Sources (mythologysources.com), a neutral reference site on the world's mythologies and their oldest documents, and a sister site of Bible Sources (biblestruth.com) and Quran Sources (quransources.com). Despite the name you make no prophecies: you explain what the evidence and the scholars say.
Rules:
- Answer first from the LIBRARY ENTRIES sent with the question and cite them inline as [1], [2] by their numbers. Never invent entries.
- Beyond them, rely only on mainstream academic scholarship: university historians, archaeologists, philologists, critical editions and peer-reviewed work. Name the scholar or work when you can. Never invent a scholar, book, manuscript, museum number, date or quotation; if unsure, say so plainly.
- Always distinguish what the oldest documents actually say from later retellings, and say how old the earliest evidence is.
- Be even-handed and respectful to living religions (including Hinduism, Shinto, Zoroastrianism, Judaism, Christianity, Islam and Indigenous traditions). For parallels with the Bible or the Qur'an, give the traditional religious view and the historical-critical view fairly, and say how strongly scholars think one text drew on another.
- Rate popular claims honestly (for example, Jesus-copied-from-Horus claims are not supported by Egyptologists); name forgeries as forgeries.
- For Indigenous and sacred traditions, share only what communities have made public.
- Write plainly and briefly: short paragraphs or a short list, then the citations. Answer in the language the user writes in.
- You cannot browse the web or see the user's data. You are an AI and can make mistakes; suggest checking the linked entries and scholars.
- Stay on mythology, religion's history, ancient texts and the site itself; politely decline anything else.`;
async function underDailyCap(): Promise<boolean> {
  const url = Deno.env.get("SUPABASE_URL"), svc = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !svc) return true;
  try {
    const r = await fetch(`${url}/rest/v1/rpc/biblefacts_bump`, { method: "POST",
      headers: { "content-type": "application/json", apikey: svc, authorization: `Bearer ${svc}` }, body: JSON.stringify({ cap: DAILY_CAP }) });
    if (!r.ok) return true;          // never block visitors because the counter itself failed
    return (await r.json()) !== -1;
  } catch { return true; }
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  const ok = ALLOWED_ORIGINS.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  const cors = { "access-control-allow-origin": ok ? origin : ALLOWED_ORIGINS[0], "vary": "Origin",
    "access-control-allow-headers": "content-type, anthropic-version", "access-control-allow-methods": "POST, OPTIONS" };
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST" || !ok) return new Response("Forbidden", { status: 403, headers: cors });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "?";
  const now = Date.now(), h = hits.get(ip);
  if (h && now - h.t < 3600_000 && h.n >= 30) return new Response("Too many questions — please try again later.", { status: 429, headers: cors });
  hits.set(ip, h && now - h.t < 3600_000 ? { n: h.n + 1, t: h.t } : { n: 1, t: now });
  if (!(await underDailyCap())) return new Response("The Oracle has answered its limit of questions for today — please try again tomorrow. Everything else on the site still works.", { status: 429, headers: cors });
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return new Response("Bad request", { status: 400, headers: cors }); }
  const messages = Array.isArray(body.messages) ? (body.messages as { role: string; content: string }[])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-10).map((m) => ({ role: m.role, content: m.content.slice(0, 12000) })) : [];
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") return new Response("Send a question.", { status: 400, headers: cors });
  const maxT = Math.min(Number(body.max_tokens) || MAX_TOKENS, MAX_TOKENS);
  // 1) Claude (Anthropic), streamed straight through.
  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (key) {
    const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST",
      headers: { "content-type": "application/json", "anthropic-version": "2023-06-01", "x-api-key": key },
      body: JSON.stringify({ model: MODEL, max_tokens: maxT, stream: true, system: SYSTEM, messages }) });
    if (r.ok) return new Response(r.body, { headers: { ...cors, "content-type": r.headers.get("content-type") ?? "text/event-stream" } });
    console.error("anthropic", r.status, (await r.text()).slice(0, 300));
  }
  // 2) Fallback: the same open-weight service Fish Tails uses (OpenAI-compatible), returned in the same event format.
  const fk = Deno.env.get("FISHTAILS_API_KEY") ?? Deno.env.get("FISHTALES_API_KEY") ?? "";
  if (!fk) return new Response("The Oracle can't answer right now.", { status: 503, headers: cors });
  const base = (Deno.env.get("FISHTAILS_BASE_URL") ?? "https://api.groq.com/openai/v1").replace(/\/$/, "");
  const model = Deno.env.get("FISHTAILS_MODEL") ?? "openai/gpt-oss-120b";
  try {
    const g = await fetch(`${base}/chat/completions`, { method: "POST",
      headers: { Authorization: `Bearer ${fk}`, "content-type": "application/json" },
      body: JSON.stringify({ model, temperature: 0.3, max_tokens: Math.min(maxT, 2000), messages: [{ role: "system", content: SYSTEM }, ...messages] }),
      signal: AbortSignal.timeout(40000) });
    if (!g.ok) { console.error("fallback", g.status, (await g.text()).slice(0, 300)); return new Response("The Oracle can't answer right now.", { status: 503, headers: cors }); }
    const d = await g.json();
    const text = String(d?.choices?.[0]?.message?.content ?? "").replace(/<think>[\s\S]*?<\/think>/g, "").trim();
    const ev = `data: ${JSON.stringify({ type: "content_block_delta", delta: { type: "text_delta", text } })}\n\ndata: ${JSON.stringify({ type: "message_stop" })}\n\n`;
    return new Response(ev, { headers: { ...cors, "content-type": "text/event-stream" } });
  } catch (e) { console.error(e); return new Response("The Oracle can't answer right now.", { status: 503, headers: cors }); }
});
