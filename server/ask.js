import { portfolioKnowledge, SYSTEM_PROMPT } from './knowledge.js';

const MODEL = () => process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function toGeminiContents(messages) {
  return messages
    .filter((m) => m?.text && (m.role === 'user' || m.role === 'ai'))
    .slice(-12)
    .map((m) => ({
      role: m.role === 'ai' ? 'model' : 'user',
      parts: [{ text: String(m.text).slice(0, 4000) }],
    }));
}

const BRIEF_PROMPT = `You are a project brief assistant for Aditya Raj (Full-Stack + AI Developer).
Turn the visitor's rough product idea into a short, clear WhatsApp-ready project brief.
Use plain text only. No markdown, no asterisks, no bullet symbols.
Use these exact 4 labeled lines:
Goal:
Users:
Must-have features:
Suggested stack:
Pick a realistic stack from Aditya's actual skills (React, Next.js, Node.js, NestJS, Express, MongoDB, PostgreSQL, Socket.IO, Razorpay/PhonePe, Gemini/Claude/pgvector, AWS/GCP/R2). Keep each line to 1 short sentence.`;

const MATCH_PROMPT = `You are Aditya Raj's personal project-fit assistant.
A client or recruiter is describing what they want to build or hire for.
First line MUST start with "PITCH: " followed by 1-2 short sentences. Be strictly honest, never oversell:
- Only say Aditya has built in that industry if a listed project is genuinely in the SAME industry (same product type, e.g. food delivery, healthcare, ed-tech, real estate, travel). Shared tech or logistics alone does NOT count as the same industry.
- If it is NOT the same industry, start with "Aditya hasn't built a [industry] product yet." Then name the specific transferable experience and which project shows it (e.g. vendor/order workflows, live GPS tracking, OTP/RBAC, payments, Socket.IO real-time updates), and say why it applies. Do not claim scale, live users, or product results that are not in the portfolio knowledge.
After the PITCH line, return 1 to 3 lines of only the projects that genuinely show a relevant or transferable skill. Skip any project that is not relevant to the request. Use this exact format:
Exact Project Name | One short sentence explaining the specific match or transferable skill
Use plain text only. No markdown, no asterisks, no numbering. Use exact project names from the portfolio knowledge.`;

function instructionFor(mode) {
  if (mode === 'brief') return BRIEF_PROMPT;
  if (mode === 'match') return `${MATCH_PROMPT}\n\nPORTFOLIO KNOWLEDGE:\n${portfolioKnowledge()}`;
  return `${SYSTEM_PROMPT}\n\nPORTFOLIO KNOWLEDGE:\n${portfolioKnowledge()}`;
}

async function streamGemini(messages, res, mode = 'ask') {
  const key = process.env.GEMINI_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL()}:streamGenerateContent?alt=sse`;
  const upstream = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': key,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: instructionFor(mode) }],
      },
      contents: toGeminiContents(messages),
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 1400,
      },
    }),
  });

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => '');
    const err = new Error(`Gemini request failed (${upstream.status})`);
    err.detail = detail.slice(0, 300);
    throw err;
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() || '';
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;
      try {
        const jsonLine = JSON.parse(payload);
        const parts = jsonLine.candidates?.[0]?.content?.parts || [];
        const text = parts.filter((p) => p.text && !p.thought).map((p) => p.text).join('');
        if (text) res.write(`data: ${JSON.stringify({ text })}\n\n`);
      } catch {
        // Ignore partial or non-JSON keepalive lines.
      }
    }
  }

  res.write('data: [DONE]\n\n');
  res.end();
}

export function attachAskApi(middlewares) {
  middlewares.use(async (req, res, next) => {
    const url = req.url?.split('?')[0];
    if (url === '/api/ask/status' && req.method === 'GET') {
      return json(res, 200, { live: Boolean(process.env.GEMINI_API_KEY), model: MODEL() });
    }
    if (url !== '/api/ask' || req.method !== 'POST') return next();

    if (!process.env.GEMINI_API_KEY) {
      return json(res, 503, { error: 'Gemini is not configured.' });
    }

    try {
      const body = await readBody(req);
      const messages = Array.isArray(body.messages) ? body.messages : [];
      const mode = ['ask', 'brief', 'match'].includes(body.mode) ? body.mode : 'ask';
      if (!messages.some((m) => m.role === 'user' && m.text?.trim())) {
        return json(res, 400, { error: 'Ask a question first.' });
      }
      await streamGemini(messages, res, mode);
    } catch (err) {
      if (!res.headersSent) json(res, 502, { error: 'Gemini could not answer right now.' });
      else res.end();
    }
  });
}
