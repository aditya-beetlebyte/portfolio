import { featured, more } from './projects.js';
import { projectBriefs } from './projectBriefs.js';

export const allProjects = [...featured, ...more];

const SYNONYMS = {
  food: ['food', 'foods', 'snack', 'snacks', 'makhana', 'beverage', 'drink', 'flavour', 'nutrition', 'cake', 'bakery', 'gifting'],
  health: ['health', 'healthcare', 'ambulance', 'hospital', 'doctor', 'clinic', 'medical', 'patient', 'dermis', 'skin'],
  healthcare: ['health', 'healthcare', 'ambulance', 'hospital', 'doctor', 'clinic', 'medical', 'patient', 'dermis'],
  ecommerce: ['ecommerce', 'e-commerce', 'shopify', 'storefront', 'cart', 'checkout', 'd2c', 'product', 'order'],
  shop: ['shopify', 'storefront', 'cart', 'checkout', 'd2c', 'e-commerce', 'order'],
  ai: ['ai', 'gemini', 'claude', 'openai', 'llm', 'agent', 'pgvector', 'embedding', 'ocr', 'vision'],
  real: ['real estate', 'property', 'emi', 'ranchi', 'housing', 'unit'],
  travel: ['travel', 'tour', 'itinerary', 'package', 'destination', 'voyages'],
  education: ['ed-tech', 'exam', 'judiciary', 'course', 'coaching', 'academy', 'student', 'quiz', 'school', 'law'],
  payment: ['razorpay', 'phonepe', 'icici', 'checkout', 'payment', 'payments'],
};

export async function askGemini(prompt, mode = 'ask', onChunk) {
  const res = await fetch('/api/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mode, messages: [{ role: 'user', text: prompt }] }),
  });
  if (!res.ok || !res.body) throw new Error('offline');

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let full = '';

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
        const chunk = JSON.parse(payload);
        if (chunk.text) {
          full += chunk.text;
          onChunk?.(full.replace(/\*\*/g, ''));
        }
      } catch {
        // Ignore incomplete SSE frames.
      }
    }
  }
  const clean = full.replace(/\*\*/g, '').trim();
  if (!clean) throw new Error('empty');
  return clean;
}

export function fallbackBrief(idea) {
  const text = idea.trim();
  const lower = text.toLowerCase();
  const stack = ['React / Next.js', 'Node.js / Express'];
  if (/ai|llm|chat|search|agent|pdf|doc/.test(lower)) stack.push('Gemini + pgvector', 'PostgreSQL');
  else stack.push('MongoDB');
  if (/pay|checkout|order|shop|ecom|store/.test(lower)) stack.push('Razorpay / PhonePe');
  if (/live|gps|track|real-time|realtime|socket/.test(lower)) stack.push('Socket.IO');

  return [
    `Goal: Build and launch ${text}`,
    'Users: End customers and an internal admin team',
    'Must-have features: Core user flow, authentication, admin panel, and notifications',
    `Suggested stack: ${stack.join(', ')}`,
  ].join('\n');
}

export function parseMatches(raw) {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  let pitch = '';
  const items = [];
  for (const rawLine of lines) {
    if (/^pitch:/i.test(rawLine)) {
      pitch = rawLine.replace(/^pitch:\s*/i, '').trim();
      continue;
    }
    const line = rawLine.replace(/^\d+[\).\s-]+/, '').trim();
    const [rawName, ...rest] = line.split('|');
    if (!rawName || !rest.length) continue;
    const target = rawName.trim().toLowerCase();
    const project = allProjects.find(
      (p) => p.name.toLowerCase() === target || p.name.toLowerCase().includes(target) || target.includes(p.name.toLowerCase()),
    );
    if (project && !items.some((x) => x.project.name === project.name)) {
      items.push({ project, reason: rest.join('|').trim() });
    }
  }
  return { pitch, items: items.slice(0, 3) };
}

export function fallbackMatch(query) {
  const baseWords = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1);

  const expanded = new Set(baseWords);
  for (const w of baseWords) {
    if (SYNONYMS[w]) SYNONYMS[w].forEach((s) => expanded.add(s));
  }
  const terms = [...expanded];

  const scored = allProjects
    .map((project) => {
      const stack = Array.isArray(project.stack) ? project.stack.join(' ') : project.stack || '';
      const brief = projectBriefs[project.name];
      const briefText = [...(brief?.major || []), ...(brief?.minor || [])].join(' ');
      const features = (project.features || project.wins || []).join(' ');
      const titleHay = `${project.name} ${project.category}`.toLowerCase();
      const bodyHay = `${project.hook || ''} ${project.overview || ''} ${stack} ${features} ${briefText}`.toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (titleHay.includes(t)) score += baseWords.includes(t) ? 5 : 3;
        else if (bodyHay.includes(t)) score += baseWords.includes(t) ? 2 : 1;
      }
      return { project, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length > 0) {
    return {
      pitch: `Yes — Aditya has shipped live production work closely aligned with "${query.trim()}". Here are the most relevant projects:`,
      items: scored.map(({ project }) => ({
        project,
        reason: project.hook || project.overview,
      })),
    };
  }

  return {
    pitch: `Aditya hasn't listed a direct "${query.trim()}" build yet, but he is a strong fit to build it end to end — 4+ years shipping React/Next.js, Node/NestJS, PostgreSQL/MongoDB, payments (Razorpay/PhonePe), real-time Socket.IO, RBAC admin panels, and Gemini AI pipelines.`,
    items: featured.slice(0, 3).map((project) => ({
      project,
      reason: `Transferable architecture: ${project.hook}`,
    })),
  };
}
