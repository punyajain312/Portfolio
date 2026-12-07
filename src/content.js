// Everything the page says lives here, so updating the site means editing
// this one file. Keep it true: every project highlight is backed by a test,
// a measurement or a check on the live site, described in that project's
// README.

export const person = {
  name: 'Punya Jain',
  role: 'Backend Engineer',
  tagline: 'I build backend systems that need to be correct: digital signatures, identity checks and the APIs around them.',
  email: 'punyajain312@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/punyajain312', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/punya-jain/', icon: 'linkedin' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/punya_jain312/', icon: 'leetcode' },
  ],
}

// The hero's typing line: "building systems that …". Each one is true of
// the work below.
export const phrases = [
  'power legally binding eSign.',
  'never store the same file twice.',
  'answer with the page they came from.',
  'survive a retried step without double-sending.',
]

// Counted up when they scroll into view. The work numbers are the ones on
// the resume; value is the number, the rest is how it is written.
export const stats = [
  { value: 500, suffix: '+', label: 'live payment pipelines built on Superflow, my workflow builder at SurePass' },
  { value: 300, suffix: '+', label: 'shipping containers tracked by my real-time telemetry pipeline at NEC' },
  { value: 12, suffix: '+', label: 'REST APIs integrated and tested for a Government of India portal' },
  { value: 250, suffix: '+', label: 'LeetCode problems solved' },
]

export const stack = [
  'Python', 'Go', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Temporal', 'Qdrant', 'WebSockets',
  'Docker', 'AWS S3', 'GitHub Actions', 'React', 'TypeScript', 'ONNX Runtime', 'Java', 'SQL',
]

// Paragraphs of the About section. Parts in `strong` are set brighter.
export const about = [
  [
    'I’m a backend engineer at ',
    { strong: 'SurePass Technologies' },
    ', where I build the contract, eSign and identity-verification systems behind legally binding digital signatures: multi-party contract workflows on Temporal, real-time collaborative editing over WebSockets, and the liveness and face-match checks on every signing path.',
  ],
  [
    'Outside work I build things to see where they break. ',
    { strong: 'ByteSafe' },
    ' is a file vault in Go that stores each file once across all its users, and ',
    { strong: 'DocQA' },
    ' answers questions from PDFs and shows the page each answer came from. Both are live, tested and measured, and their READMEs explain every decision.',
  ],
  [
    'I studied Computer Science at VIT Vellore, and I’m happiest on problems where correctness matters: payments, identity and infrastructure.',
  ],
]

export const experience = [
  {
    dates: 'Feb 2026 – Present',
    title: 'Software Developer',
    company: 'SurePass Technologies',
    points: [
      'Built the Contract Lifecycle Management backend for the SureSign eSign product: multi-party negotiation rounds over immutable document versions, approval gates, deadlines with reminders, and magic-link sessions for external parties.',
      'Ran the contract lifecycle as Temporal workflows with idempotent steps, so a retried or crashed step never sends a duplicate email or applies a change twice.',
      'Integrated KYC liveness and face-match checks into every signer path of the Aadhaar eSign flow, and hardened the real-time editing service against oversized and forged messages.',
    ],
    tech: ['Python', 'FastAPI', 'MongoDB', 'Temporal', 'WebSockets', 'AWS S3'],
  },
  {
    dates: 'Jul – Aug 2025',
    title: 'Data Analyst Intern',
    company: 'NEC Corporation India',
    points: [
      'Built a data pipeline over real-time telemetry from tracked shipping containers, used for Central Warehousing Corporation route visibility and performance reporting.',
    ],
    tech: ['Python'],
  },
  {
    dates: 'Jun – Jul 2024',
    title: 'Web Developer Intern',
    company: 'Department for Promotion of Industry and Internal Trade',
    points: [
      'Built Laravel backend features for the Government of India’s Jan Vishwas portal, and integrated and tested its REST APIs with the React frontend.',
    ],
    tech: ['Laravel', 'PHP', 'React'],
  },
]

export const projects = [
  {
    name: 'ByteSafe',
    description:
      'A file vault that never stores the same file twice. Files are identified by their SHA-256 hash, so identical uploads share one copy across every account; each file is private, shared with a person, or public by link.',
    highlights: [
      'Two uploads of the same new file at the same instant are settled by one Postgres upsert, with reference counting',
      'Single-use rotating refresh tokens: replaying a used one revokes the whole sign-in',
      'Over 40 API tests against a real Postgres; rate limits verified on the live proxy chain',
    ],
    demo: 'https://bytesafe.vercel.app',
    source: 'https://github.com/punyajain312/ByteSafe',
    tech: ['Go', 'PostgreSQL', 'React', 'TypeScript'],
  },
  {
    name: 'DocQA',
    description:
      'Ask questions of PDFs and get answers drawn only from them, with the supporting sentence highlighted on its page, or a plain answer that the documents don’t cover it.',
    highlights: [
      'Chose the reranker by testing four: first-result accuracy on reworded questions went from 67% to 94%',
      'On a 53-question test set, 45 of 45 answered with the right page cited, 8 of 8 unanswerable refused',
      'Fits a free 512 MB server; CI runs the container at that limit and caught an out-of-memory crash before release',
    ],
    demo: 'https://rag-docqa-3avp.onrender.com',
    source: 'https://github.com/punyajain312/RAG_DocsQA',
    tech: ['Python', 'FastAPI', 'Qdrant', 'ONNX Runtime', 'Groq'],
  },
  {
    name: 'DataDo.me',
    description:
      'Finalist and domain best project at the Yantra VIT Central Hackathon 2025: an automated data-cleaning pipeline with KNN imputation for missing values, DBSCAN for outliers, and duplicate removal.',
    source: 'https://github.com/punyajain312/DataDome',
    tech: ['Python', 'scikit-learn'],
  },
  {
    name: 'Radlands',
    description:
      'The Radlands card game as a web app: a turn-based rules engine behind a REST API, with JWT sessions and Google sign-in.',
    source: 'https://github.com/punyajain312/Radlands',
    tech: ['Python', 'FastAPI', 'PostgreSQL'],
  },
]

export const education = {
  school: 'Vellore Institute of Technology',
  degree: 'B.Tech in Computer Science and Engineering',
  dates: '2022 – 2026',
  note: 'CGPA 8.73. Also: 250+ problems solved on LeetCode.',
}
