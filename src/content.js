// Everything the page says lives here, so updating the site means editing
// this one file. Two rules: each fact appears once, in the section it belongs
// to; and every claim must be true and explainable in an interview (project
// numbers are backed by the READMEs, work numbers by the resume).

export const person = {
  name: 'Punya Jain',
  role: 'Backend Engineer',
  email: 'punyajain312@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/punyajain312', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/punya-jain/', icon: 'linkedin' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/punya_jain312/', icon: 'leetcode' },
  ],
}

// The hero's typing line, after "> building ". General engineering
// qualities, each one shown in the work below (refresh-token reuse detection,
// deduplicated storage, a 512 MB service, idempotent Temporal steps).
export const phrases = [
  'secure, replay-proof authentication',
  'storage that never keeps a byte twice',
  'lean services with no wasted memory',
  'workflows that survive retries and crashes',
  'APIs that fail safely and predictably',
]

// Counted up when they scroll into view. The standard portfolio set, all
// true: experience counts the two internships (about 14 months in all);
// projects are the 8 project repos on GitHub (ByteSafe, DocQA, DataDome,
// Radlands, E-Commerce, Gesture Game Controller, URL shortener, VICAS);
// 500+ pipelines run on Superflow (resume); LeetCode is 262 as of Dec 2026.
export const stats = [
  { value: 1, suffix: '+', label: 'Years experience' },
  { value: 500, suffix: '+', label: 'Live payment pipelines' },
  { value: 8, suffix: '', label: 'Projects built' },
  { value: 250, suffix: '+', label: 'DSA problems solved' },
]

export const stack = [
  'Python', 'Go', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Temporal', 'Qdrant', 'WebSockets',
  'Docker', 'AWS S3', 'GitHub Actions', 'React', 'TypeScript', 'ONNX Runtime', 'Java', 'SQL',
]

export const about = {
  // Parts in `strong` are set brighter.
  intro: [
    'I work on SureSign, the eSign platform at ',
    { strong: 'SurePass Technologies' },
    ': contract workflows, real-time document editing and identity verification.',
  ],
  more: 'Outside work I build and deploy my own projects in Go and Python.',
  facts: [
    { label: 'Current', value: 'Software Developer, SurePass' },
    { label: 'Education', value: 'B.Tech CSE, VIT Vellore, 2026' },
    { label: 'Languages', value: 'Python, Go, Java, SQL' },
  ],
}

export const projects = [
  {
    name: 'ByteSafe',
    description:
      'File storage with content-addressed deduplication: identical uploads are stored once across all accounts. Supports private files, per-user sharing and public links.',
    highlights: [
      'Race-safe deduplication with one Postgres upsert and reference counting',
      'Rotating single-use refresh tokens with reuse detection',
      '40+ integration tests against a real Postgres database',
    ],
    demo: 'https://bytesafe.vercel.app',
    source: 'https://github.com/punyajain312/ByteSafe',
    tech: ['Go', 'PostgreSQL', 'React', 'TypeScript'],
  },
  {
    name: 'DocQA',
    description:
      'Question answering over PDFs. Answers cite the source page, and questions the documents don’t cover are refused.',
    highlights: [
      'Raised top-1 retrieval accuracy from 67% to 94% with a reranker chosen by benchmark',
      '45/45 answerable questions cited correctly; 8/8 unanswerable refused',
      'Runs in 512 MB of memory; CI tests the container at that limit',
    ],
    demo: 'https://rag-docqa-3avp.onrender.com',
    source: 'https://github.com/punyajain312/RAG_DocsQA',
    tech: ['Python', 'FastAPI', 'Qdrant', 'ONNX Runtime', 'Groq'],
  },
  {
    name: 'DataDo.me',
    description:
      'Automated data cleaning: KNN imputation, DBSCAN outlier detection and deduplication. Finalist and domain winner at Yantra Central Hackathon 2025.',
    source: 'https://github.com/punyajain312/DataDome',
    tech: ['Python', 'scikit-learn'],
  },
  {
    name: 'Radlands',
    description: 'Web version of the Radlands card game: a turn-based rules engine behind a REST API, with JWT auth and Google sign-in.',
    source: 'https://github.com/punyajain312/Radlands',
    tech: ['Python', 'FastAPI', 'PostgreSQL'],
  },
]

export const experience = [
  {
    dates: 'Feb 2026 – Present',
    title: 'Software Developer, Backend',
    company: 'SurePass Technologies',
    points: [
      'Work on SureSign, SurePass\u2019s eSign platform where businesses draft, negotiate and sign legally binding contracts with Aadhaar eSign.',
      'Built the contract lifecycle module end to end on Temporal workflows that are safe to retry after any failure.',
      'Built Superflow, a no-code workflow builder now running 500+ live payment pipelines.',
      'Made the real-time collaborative contract editor production-ready, and secured signing with KYC liveness and face-match checks.',
    ],
    tech: ['Python', 'FastAPI', 'MongoDB', 'Temporal', 'WebSockets', 'AWS S3'],
  },
  {
    dates: 'Jul – Aug 2025',
    title: 'Data Analyst Intern',
    company: 'NEC Corporation India',
    points: ['Built a real-time telemetry pipeline for 300+ shipping containers, used in Central Warehousing Corporation reporting.'],
    tech: ['Python'],
  },
  {
    dates: 'Jun – Jul 2024',
    title: 'Web Developer Intern',
    company: 'DPIIT, Government of India',
    points: ['Integrated 12+ REST APIs and built Laravel backend features for the Jan Vishwas portal.'],
    tech: ['Laravel', 'PHP', 'React'],
  },
]

export const education = {
  school: 'Vellore Institute of Technology',
  degree: 'B.Tech, Computer Science and Engineering',
  dates: '2022 – 2026',
  note: 'CGPA 8.73',
}

export const contact = {
  title: 'Contact',
  text: 'Email is the fastest way to reach me.',
}
