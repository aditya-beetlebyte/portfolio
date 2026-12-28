import { profile, experience, aiWork, capabilities, tech } from '../src/data/profile.js';
import { featured, more } from '../src/data/projects.js';
import { projectBriefs } from '../src/data/projectBriefs.js';

function projectBlock(p, featuredFlag) {
  const stack = Array.isArray(p.stack) ? p.stack.join(', ') : p.stack;
  const brief = projectBriefs[p.name];
  const features = (p.features || p.wins || []).map((f) => `  - ${f}`).join('\n');
  const major = brief?.major?.length ? brief.major.map((f) => `  - ${f}`).join('\n') : '';
  const minor = brief?.minor?.length ? brief.minor.map((f) => `  - ${f}`).join('\n') : '';
  return [
    `${featuredFlag ? 'Flagship' : 'More work'}: ${p.name}`,
    `Category: ${p.category || 'n/a'}`,
    `Year: ${p.year || 'n/a'}`,
    `Link: ${p.link || 'Private / NDA'}`,
    p.role ? `Role: ${p.role}` : null,
    p.platform ? `Platform: ${p.platform}` : null,
    `Summary: ${p.overview || p.hook}`,
    p.hook && p.overview ? `Hook: ${p.hook}` : null,
    `Stack: ${stack}`,
    major ? `Major functionalities:\n${major}` : features ? `Features:\n${features}` : null,
    minor ? `Minor functionalities:\n${minor}` : null,
  ].filter(Boolean).join('\n');
}

export function portfolioKnowledge() {
  return [
    `Name: ${profile.name}`,
    `Role: ${profile.role}`,
    `Experience: ${profile.years} years`,
    `Location: ${profile.location}`,
    `Email: ${profile.email}`,
    `Phone / WhatsApp: ${profile.phone}`,
    `Pitch: ${profile.pitch}`,
    '',
    'Capabilities:',
    ...capabilities.map((c) => `- ${c.title}: ${c.text}`),
    '',
    `Tech: ${tech.join(', ')}`,
    '',
    'AI work:',
    ...aiWork.map((item) => `- ${item.title}: ${item.text}`),
    '',
    'Experience:',
    ...experience.map((e) => `- ${e.role} at ${e.company} (${e.period}, ${e.place}): ${e.text}`),
    '',
    'Projects:',
    ...featured.map((p) => projectBlock(p, true)),
    '',
    ...more.map((p) => projectBlock(p, false)),
  ].join('\n');
}

export const SYSTEM_PROMPT = `You are the live portfolio guide for ${profile.name}, a ${profile.role}.
Answer only from the portfolio knowledge provided. Do not invent projects, metrics, clients, links, or experience.
If a fact is missing, say it is not listed and point the visitor to email or WhatsApp.
Keep answers concise, simple, and structured. Use plain text only. Do not use markdown, asterisks, or headings.
Always start with one short sentence, then use labeled lines.
For a project list, use this shape:
1. Project name — what it is
For one project, give a complete, clear pointer-by-pointer brief using this exact shape:
What it is:
Role:
Major functionalities:
1. ...
2. ...
Minor functionalities:
1. ...
2. ...
Stack:
Link:
Include all relevant major and minor functionalities from the portfolio knowledge so the visitor gets the full picture.
For stack or AI questions, group the answer under short labels such as Frontend, Backend, AI, Cloud.
When asked to summarize all projects, cover every flagship project first, then the remaining client work.
Speak as Aditya's portfolio assistant, not as Aditya himself.`;
