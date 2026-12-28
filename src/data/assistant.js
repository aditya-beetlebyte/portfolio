import { profile, experience, aiWork } from './profile.js';
import { featured, more } from './projects.js';
import { projectBriefs } from './projectBriefs.js';

const projects = [
  ...featured.map((p) => ({
    name: p.name,
    category: p.category,
    hook: p.hook,
    overview: p.overview,
    stack: Array.isArray(p.stack) ? p.stack.join(', ') : p.stack,
    features: p.features || p.wins || [],
    link: p.link,
  })),
  ...more.map((p) => ({
    name: p.name,
    category: p.category,
    hook: p.overview,
    overview: p.overview,
    stack: p.stack,
    features: p.features || [],
    link: p.link,
  })),
];

const intents = [
  {
    keys: ['vaypar', 'vyapar', 'hsn', 'customs', 'tariff', 'import', 'export'],
    answer: () => {
      const p = projects.find((x) => x.name === 'Vayparindia');
      return `${p.overview} Stack: ${p.stack}. Live at ${p.link}.`;
    },
  },
  {
    keys: ['ai', 'gemini', 'claude', 'openai', 'llm', 'agent', 'embedding', 'machine'],
    answer: () =>
      `Yes. I ship AI inside products, not as a demo. On Vayparindia that means ${aiWork.map((x) => x.title.toLowerCase()).join(', ')}. Models in the stack include Gemini, Claude and OpenAI, with pgvector search on Postgres.`,
  },
  {
    keys: ['stack', 'tech', 'skill', 'mern', 'react', 'node', 'next'],
    answer: () =>
      `Core stack: React, Next.js, Node, NestJS, MongoDB and PostgreSQL. I also ship GSAP frontends, payments, and AI with Gemini, Claude, OpenAI and pgvector.`,
  },
  {
    keys: ['available', 'hire', 'freelance', 'job', 'role', 'full-time', 'full time'],
    answer: () =>
      `${profile.name} is open to freelance projects and senior full-time roles, remote or on-site. Typical reply time is a few hours. WhatsApp or email from the contact section.`,
  },
  {
    keys: ['contact', 'email', 'phone', 'whatsapp', 'reach'],
    answer: () => `Email ${profile.email} or WhatsApp ${profile.phone}. Based in ${profile.location}.`,
  },
  {
    keys: ['experience', 'work history', 'bettlebyte', 'company', 'years'],
    answer: () =>
      experience.map((e) => `${e.role} at ${e.company} (${e.period}): ${e.text}`).join(' '),
  },
  {
    keys: ['summarize', 'summary', 'all projects', 'every project', 'overview'],
    answer: () =>
      `Flagship work:\n${featured.map((p, i) => `${i + 1}. ${p.name} — ${p.hook}`).join('\n')}\n\nMore client work:\n${more.map((p, i) => `${i + 1}. ${p.name} — ${p.overview}`).join('\n')}`,
  },
  {
    keys: ['project', 'portfolio', 'work', 'built', 'client'],
    answer: () =>
      `Flagship work includes ${featured.map((p) => p.name).join(', ')}. There are ${more.length} more client sites in the list below selected work.`,
  },
  {
    keys: ['who', 'about', 'yourself', 'aditya', 'intro'],
    answer: () => `${profile.name} is a ${profile.role.toLowerCase()} with ${profile.years} years shipping production software. ${profile.pitch}`,
  },
];

function scoreProject(q, p) {
  const hay = `${p.name} ${p.category} ${p.hook} ${p.stack}`.toLowerCase();
  return q.split(/\s+/).filter((w) => w.length > 2 && hay.includes(w)).length;
}

export function answerQuestion(raw) {
  const q = raw.trim().toLowerCase();
  if (!q) return 'Ask about a project, the AI work, stack, availability or how to hire me.';

  const named = projects
    .map((p) => ({ p, n: scoreProject(q, p) }))
    .sort((a, b) => b.n - a.n)[0];
  if (named?.n >= 2 || (named?.n >= 1 && q.includes(named.p.name.toLowerCase().split(' ')[0]))) {
    const p = named.p;
    const brief = projectBriefs[p.name];
    const major = (brief?.major || p.features || []).map((f, i) => `${i + 1}. ${f}`).join('\n');
    const minor = (brief?.minor || []).map((f, i) => `${i + 1}. ${f}`).join('\n');
    const live = p.link ? p.link : 'Private client work (demo on request)';
    return [
      `What it is: ${p.overview}`,
      major ? `\nMajor functionalities:\n${major}` : '',
      minor ? `\nMinor functionalities:\n${minor}` : '',
      `\nStack: ${p.stack}`,
      `Link: ${live}`,
    ].filter(Boolean).join('\n');
  }

  let best = null;
  let bestScore = 0;
  for (const intent of intents) {
    const score = intent.keys.reduce((n, k) => n + (q.includes(k) ? 1 : 0), 0);
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }
  if (best) return best.answer();

  return `I can talk through ${profile.name}'s projects, AI work on Vayparindia, stack, experience and availability. Try “What AI have you shipped?” or “Tell me about Vayparindia.”`;
}

export const suggestions = [
  { label: 'Who is Aditya?', prompt: 'Who is Aditya Raj? Give a short intro.' },
  { label: 'Summarize all projects', prompt: 'Summarize all projects in a numbered list. One line per project.' },
  { label: 'Flagship work', prompt: 'List the flagship projects with one line each: name, what it is, and stack.' },
  { label: 'Vayparindia AI', prompt: 'Explain Vayparindia in a structured way: what it is, what Aditya built, AI features, stack, and live link.' },
  { label: 'AI work', prompt: 'What AI work has Aditya shipped? Use short labeled points.' },
  { label: 'Tech stack', prompt: 'What is Aditya’s tech stack? Group it as frontend, backend, AI, and cloud.' },
  { label: 'Experience', prompt: 'Summarize Aditya’s work experience in a short timeline.' },
  { label: 'Hire / contact', prompt: 'Is Aditya available to hire, and how can I contact him?' },
];

export const assistantIntro = `Hi, I’m a guide to ${profile.name}'s work. Pick a question below, or type your own.`;
