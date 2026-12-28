// Detailed major & minor functionality catalog extracted from the actual codebases.
// Used by server/knowledge.js (Gemini live) and src/data/assistant.js (offline fallback).

export const projectBriefs = {
  Vayparindia: {
    major: [
      'HS code and plain-language product search across Indian customs tariffs with BCD, SWS, IGST, and import/export policy details',
      'AI document extraction pipeline: tariff PDFs run through vision OCR + LLM background worker jobs (extraction.worker) into a staging queue',
      'Human-in-the-loop Admin CMS with dedicated pages for PDF upload, staging review, HS mapping, document management, and publishing verified rows',
      'Semantic product search using Gemini embeddings stored and queried via PostgreSQL pgvector',
      'AI HSN Research Agent that researches products, partial codes, or uploaded trade documents (PO, bill of entry, bill of lading) and produces structured duty/policy reports with official citations',
      'Grounded AI explanations that answer strictly from verified database tariff rows and explicitly flag missing facts',
    ],
    minor: [
      'Admin JWT authentication and protected review routes',
      'Transient error handling and retry logic in background extraction workers',
      'Document line-item matching from uploaded trade PDFs to tariff rows',
      'Health check endpoints and GCP Cloud SQL + Cloud Run deployment config',
      'Source page traceability linking every published tariff row back to its original PDF page',
    ],
  },
  'Medizii · AmbAnaX': {
    major: [
      'Role-based backend APIs supporting 4 user types: Patient, Technician, Doctor, and Admin with OTP authentication',
      'Real-time ambulance booking lifecycle (request, accept, en route, arrival, hand-over) over Socket.IO',
      'Live GPS tracking and nearest-ambulance geo-matching with hospital routing',
      'Emergency voice calling via Twilio and in-transit video consultations via Agora',
      'Patient medical report uploads, patient history, and hospital/doctor/technician management modules',
      'Multi-page marketing website covering ambulance services, medical support, events, FAQ, gallery, and contact',
    ],
    minor: [
      'Firebase Cloud Messaging (FCM) push notifications for booking status updates',
      'Role and permission management (RoleController / RolesModel)',
      'Call logging and tracking (callController / callModel)',
      'Dedicated file upload routes for patient reports and documents',
      'EJS server-rendered status views and contact email handling',
    ],
  },
  DriveLabs: {
    major: [
      'Multi-branch driving school platform with student app, instructor app, public website, and comprehensive admin dashboard',
      'Slot booking and scheduling with branch selection, car type/vehicle assignment, and instructor availability management',
      'OTP + GPS verified lesson sessions (start/end verification, route overview, extra classes, and leave applications)',
      'Payment gateways supporting PhonePe, ICICI, and Zoho Payments with purchase history and admin payment reports',
      'Gamified learning: course roadmaps, RTO master quizzes, test series, and daily question progress tracking',
      'Admin "Student 360" view, registration management, analytics reports, alerts, and two-way Zoho CRM + SalesIQ webhook sync',
    ],
    minor: [
      'Referral program tracking and reward management',
      'FCM push notifications and Twilio SMS/OTP auth',
      'Student feedback, ratings, and support ticket modules',
      'Built-in Blog & Author CMS with media uploads, plus books/projects admin modules',
      'Sandbox testing endpoints and public pricing/programs/careers/gallery pages',
    ],
  },
  'Simply Lawgic': {
    major: [
      'Judiciary exam-prep platform across web, Android app, and permission-based admin CMS',
      'Timed test series engine with negative marking, instant score breakdown, and exam-wise categorization',
      'Structured study library: Law Notes, Case Laws, One-Liner Notes, Current Affairs kits, Study Videos, and Recorded Videos',
      'Shopping cart, course/batch purchases, and Razorpay checkout with tokenized access control for paid PDFs',
      'Role-based Admin CMS with granular AdminPermissionRoute access for students, payments, sales, courses, notes, and test series',
      'Student onboarding with Google OAuth / OTP login, exam preparation preferences, and student detail dashboards',
    ],
    minor: [
      'Global search across notes, case laws, courses, and tests',
      'Referral tracking, ratings/reviews moderation, and student support tickets',
      'Dynamic banners, site copy editor, navbar/nav-alerts management, and notifications',
      'Blog CMS, careers portal, categories/tags taxonomy, and marketing pages',
      'Google Analytics and Meta Pixel page-view tracking plus Dockerized GCP deploys',
    ],
  },
  NKCPL: {
    major: [
      'Real-estate showcase for 25+ Ranchi projects with gallery, floor plans, brochures, videos, 3D views, and unit inventory',
      'Interactive 5-step buyer lead quiz and lead capture forms that hand off qualified prospects to WhatsApp',
      'Home-loan EMI calculator with interactive sliders and property comparison tool',
      'Full Admin CMS for projects, units, leads, form submissions, blog posts, career openings, Instagram reels, and site settings',
      'Cloudflare R2 media upload pipeline and Google Maps integration for project locations',
    ],
    minor: [
      'Dedicated NRI Corner, Home Buying Guide, Our Story, and FAQs pages',
      'Customer feedback collection and career openings management',
      'Dynamic sitemap.xml and robots.txt routes for per-project SEO',
      'GSAP scroll-driven UI animations and custom error/404 handling',
    ],
  },
  'Triptrix Voyages': {
    major: [
      'Next.js tour package marketplace with destination, duration, and budget filters and SEO-friendly day-wise itinerary pages',
      'Role-based Admin Panel (RBAC) managing packages, offers, blogs, and enquiries',
      'Sales-team enquiry management with a drag-and-drop Kanban pipeline',
      'Google Cloud Storage (GCS) media upload pipeline for package galleries and destination imagery',
    ],
    minor: [
      'Promotional offers module and rich-text Quill blog CMS',
      'Redux state management for filters, modals, and package views',
      'JWT auth and role middleware protecting admin and sales actions',
    ],
  },
  'FNP Order Management': {
    major: [
      'Multi-country order operations system for Qatar & Saudi Arabia with 4 separate role-based dashboards: Admin, Vendor, Delivery Partner, and Shop',
      'End-to-end order editing, vendor assignment, and real-time delivery status tracking',
      'CSV bulk order uploads and filtered CSV exports for operations teams',
      'Delivery-slot blocking logic configurable per city and date',
      'Shopify API order synchronization',
    ],
    minor: [
      'Role-isolated views so vendors, shops, and delivery partners only see assigned orders',
      'Operational filters by city, date slot, vendor, and fulfillment status',
    ],
  },
  'DR ASTRO': {
    major: [
      'Consultation booking platform (Vastu / Astrology) with public booking site, Pandit portal, and Admin dashboard',
      'Dual-role RBAC: Super Admin manages pandits, session types, bookings, and settings; Pandits manage profiles, offerings, schedules, and bookings',
      'Slot-based booking APIs tied to pandit availability schedules and session types',
      'Complete audit timeline history tracking every booking creation, update, and status change',
    ],
    minor: [
      'Protected routes and JWT authentication across admin and pandit portals',
      'File/profile upload routes and configurable global booking settings',
    ],
  },
  'BettleByte.com': {
    major: [
      'Agency website with an interactive Website Cost Calculator that generates instant project quotes, PDF downloads, and WhatsApp sharing',
      'Case-study and project detail pages showcasing client work and technology capabilities',
      'Full Blog CMS with backend APIs, search, single-blog pages, and reader comments',
    ],
    minor: [
      'Dedicated service breakdown pages and contact lead forms',
      'GSAP animations, Redux state management, and SEO-friendly routing',
    ],
  },
  'Ravi Band': {
    major: [
      'Wedding band booking platform with 11 dedicated service pages and tiered package pages',
      'City-wise SEO landing pages across Delhi NCR (locations we serve)',
      'WhatsApp lead-capture chatbot and instant enquiry handoff',
    ],
    minor: [
      'Event photo gallery, about, contact, and user login/register pages',
      'Structured service and package data modules for fast updates',
    ],
  },
  'Meluha Foods': {
    major: [
      'D2C brand storefront for healthy makhana snacks with product catalog, variant detail pages, offers, and FAQ',
      'Built-in Blog with search, single-article view, and comments',
    ],
    minor: [
      'Nutrition/story sections, newsletter capture, and free-shipping logic',
      'Redux state management and responsive mobile-first layout',
    ],
  },
  'Yes I Can': {
    major: [
      'Coaching and mentoring academy platform with 3 mentoring pillar service modals',
      'Resources library for Articles, Books, and Blogs backed by custom Node/Express CRUD APIs',
      'Backend file upload handling for books, articles, and media',
    ],
    minor: [
      'Dedicated About, Services, and Resources views with smooth scroll-to-top navigation',
      'Separate backend routes/controllers for articles, books, and blogs',
    ],
  },
  'Panzer Securities': {
    major: [
      'Corporate website for a veteran-founded security firm covering Industrial Security, Personal Protection, Fire Safety, Risk Management, and Training',
      'Sector-wise service pages, leadership/MD profile, philosophy, clients, and testimonials',
    ],
    minor: [
      'Careers page, training photo gallery, and WhatsApp + contact lead conversion funnel',
      'Hero slider and responsive Tailwind UI',
    ],
  },
  Huskberry: {
    major: [
      'High-motion GSAP ScrollTrigger brand storytelling experience built with React + TypeScript',
      'Interactive scroll-story chapters, animated mascot banner, energy section, and animated nutrition facts',
    ],
    minor: [
      'Home switcher supporting multiple visual theme/layout variants',
      'Flavour video integration and responsive animation scaling',
    ],
  },
  'Dermis Clinic': {
    major: [
      'Bilingual (English and Bengali) healthcare appointment landing page powered by custom i18n translations',
      'Appointment booking modal and form that saves leads directly to Google Sheets API plus WhatsApp handoff',
      'Interactive Before/After treatment slider, Google Reviews showcase, and testimonial reels',
    ],
    minor: [
      'Doctor profile, clinic stats counters, and services breakdown',
      'Mobile-friendly sticky navigation and fast Vite bundle',
    ],
  },
  'Knowledge Fountain': {
    major: [
      'Education portal featuring courses, course details, pricing, events, and gallery',
      'Custom Blog CMS with dashboard and post-creation workflow backed by Node.js',
    ],
    minor: [
      'FAQ, contact, newsletter signup, and custom client-side blog router',
    ],
  },
  'Iaora · Deshraj Steels': {
    major: [
      'UI upgrades and visual polish across Iaora.com',
      'Steel company product catalog with structured product listings and customer enquiry system',
    ],
    minor: [
      'Responsive React component improvements and streamlined enquiry capture',
    ],
  },
};
