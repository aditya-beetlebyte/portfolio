export const profile = {
  name: 'Aditya Raj',
  initials: 'AR',
  role: 'Full-Stack + AI Developer',
  years: '4+',
  location: 'India · Remote worldwide',
  email: 'aadiyadav56837492@gmail.com',
  phone: '+91 93040 12137',
  phoneHref: 'tel:+919304012137',
  whatsapp:
    'https://wa.me/919304012137?text=Hi%20Aditya%2C%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20a%20project.',
  resume: 'Aditya_Raj_Resume.pdf',
  pitch:
    'I design, build and ship production web products end to end: real-time backends, payments, admin panels, animated frontends and AI features that sit inside the product. 16+ products live for clients in healthcare, ed-tech, trade, real estate, travel and e-commerce.',
};

export const stats = [
  { value: 4, suffix: '+', label: 'Years shipping production code', decimals: 0 },
  { value: 16, suffix: '+', label: 'Client products live' },
  { value: 7, suffix: '', label: 'Industries served' },
  { value: 12, suffix: '+', label: 'Payment, cloud & comms integrations' },
];

export const capabilities = [
  {
    no: '01',
    icon: 'AI',
    title: 'AI in the product',
    text: 'Gemini, Claude and OpenAI pipelines: document extraction, embeddings, grounded answers and research agents.',
  },
  {
    no: '02',
    icon: '{ }',
    title: 'Backend & real-time',
    text: 'Node, Express, NestJS and MongoDB/Postgres APIs with RBAC, Socket.IO events, live GPS and geo-matching.',
  },
  {
    no: '03',
    icon: '◐',
    title: 'Frontend & motion',
    text: 'React, Next.js and TypeScript interfaces with GSAP and Framer Motion, built fast and responsive.',
  },
  {
    no: '04',
    icon: '₹',
    title: 'Payments & auth',
    text: 'Razorpay, PhonePe and ICICI checkouts. OTP, Google OAuth, JWT and tokenized paid content.',
  },
  {
    no: '05',
    icon: '☁',
    title: 'Cloud & integrations',
    text: 'AWS, GCS, Cloud Run and Cloudflare R2. FCM push, Twilio voice, Agora video, Zoho CRM sync.',
  },
];

export const tech = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS', 'Express', 'MongoDB', 'PostgreSQL',
  'Gemini', 'Claude', 'OpenAI', 'pgvector', 'Socket.IO', 'GraphQL',
  'Redux', 'Tailwind', 'GSAP', 'Framer Motion', 'AWS', 'GCP', 'Firebase', 'Cloudflare R2',
  'Razorpay', 'PhonePe', 'Twilio', 'Agora', 'Zoho', 'Shopify APIs',
];

export const aiWork = [
  {
    no: '01',
    title: 'Document extraction',
    text: 'Tariff PDFs go through vision OCR and an LLM, then a reviewer checks every row before it goes live.',
  },
  {
    no: '02',
    title: 'Semantic search',
    text: 'Product names become Gemini embeddings and match tariff lines in Postgres with pgvector.',
  },
  {
    no: '03',
    title: 'Grounded answers',
    text: 'The model explains duty and policy from verified rows only. Missing facts stay marked as missing.',
  },
  {
    no: '04',
    title: 'Research agents',
    text: 'The HSN agent takes a product, a partial code or a document and returns a structured, cited report.',
  },
];

export const experience = [
  {
    company: 'BettleByte Software',
    role: 'Senior MERN Developer',
    period: 'Apr 2025 — Dec 2026',
    place: 'Noida',
    text: 'Lead developer on 16+ client products, from ambulance dispatch and driving-school platforms to exam prep, real-estate, travel and AI customs search. I own the architecture, APIs, payments, admin CMS and AI pipelines.',
  },
  {
    company: 'Seventh Triangle Consulting',
    role: 'MERN + Shopify Developer',
    period: 'Apr 2023 — Mar 2025',
    place: 'Noida',
    text: 'Built the full FNP order management system for Qatar & Saudi Arabia: 4 role-based dashboards, vendor assignment, bulk uploads and delivery-slot logic.',
  },
  {
    company: 'Masai School',
    role: 'Website Developer Intern',
    period: 'Jul 2022 — Dec 2022',
    place: 'Bangalore',
    text: 'Built React and Chakra UI pages and MongoDB REST endpoints. Ranked 3rd of 1,500 students in the coding competition.',
  },
];
