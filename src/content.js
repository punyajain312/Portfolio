// Everything the page says lives here, so updating the site means editing
// this one file.

export const person = {
  name: 'Punya Jain',
  role: 'Backend engineer',
  summary:
    'I work at SurePass Technologies, where I build the contract, eSign and identity-verification systems behind legally binding digital signatures. Mostly Python and FastAPI at work, Go on my own time.',
  email: 'punyajain312@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/punyajain312' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/punya-jain/' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/punya_jain312/' },
  ],
}

export const experience = [
  {
    company: 'SurePass Technologies',
    title: 'Software Developer',
    dates: 'Feb 2026 – present',
    points: [
      'Designed and built the Contract Lifecycle Management module of SureSign (FastAPI, MongoDB with Beanie, S3): multi-party negotiation rounds over immutable document versions, approval gates, and magic-link sessions over REST and WebSocket.',
      'Own biometric identity verification for the Aadhaar eSign platform: KYC liveness and face-match checks on every signer path of the signing state machine.',
      'Built Superflow, a no-code workflow builder: a drag-and-drop canvas of HTTP, conditional and transform blocks on React Flow and Redux.',
    ],
  },
  {
    company: 'NEC Corporation India',
    title: 'Data Analyst Intern',
    dates: 'Jul – Aug 2025',
    points: [
      'Built a data pipeline over real-time telemetry from container logistics tracking, used for route visibility and Central Warehousing Corporation performance reporting.',
    ],
  },
  {
    company: 'Department for Promotion of Industry and Internal Trade',
    title: 'Web Developer Intern',
    dates: 'Jun – Jul 2024',
    points: [
      'Full-stack work on the Government of India’s Jan Vishwas portal: React frontend, Laravel backend, and integration and testing of its REST APIs.',
    ],
  },
]

export const featured = {
  name: 'ByteSafe',
  tagline: 'A file vault that never stores the same file twice',
  description:
    'Files are identified by their SHA-256 hash, so identical uploads share one copy on disk, across every account. Each file is private, shared with one person, or public by link.',
  stack: ['Go', 'PostgreSQL', 'React', 'TypeScript'],
  links: [
    { label: 'Open the live demo', href: 'https://bytesafe.vercel.app', primary: true },
    { label: 'Source', href: 'https://github.com/punyajain312/ByteSafe' },
  ],
  shots: [
    { src: './bytesafe-home.jpg', alt: 'ByteSafe home page: storage used, space saved by deduplication, and recent files', label: 'Home' },
    { src: './bytesafe-files.jpg', alt: 'ByteSafe file grid with image thumbnails', label: 'Files' },
    { src: './bytesafe-admin.jpg', alt: 'ByteSafe admin overview with upload charts and storage by type', label: 'Admin' },
  ],
  details: [
    {
      title: 'Deduplication that survives a race',
      body: 'Two people uploading the same new file at the same instant would both see “not found” and both insert. One INSERT … ON CONFLICT statement lets Postgres settle it, and reference counts decide when the bytes can be deleted.',
    },
    {
      title: 'Sessions that expire',
      body: 'A 15-minute access token kept only in memory, and a rotating refresh token in an HttpOnly cookie. Replaying a used refresh token revokes that whole login.',
    },
    {
      title: 'Rate limits measured in production',
      body: 'The forwarding header arrives as browser, Vercel, Cloudflare, Render. I sampled the live chain, found Vercel sometimes passes a forged value through, and keyed the limits on the one header it always sets.',
    },
    {
      title: 'Tested against the real thing',
      body: 'Over 40 API tests run the real HTTP handler against a real Postgres, including one user trying every route on another user’s file. A Playwright suite drives the deployed site.',
    },
  ],
}

export const projects = [
  {
    name: 'RAG DocQA',
    description:
      'Ask questions of PDFs and get answers drawn only from them, with the page each came from, or a refusal when the documents don\u2019t say. A cross-encoder reranker, chosen by measuring four candidates on a 53-question test set, lifts first-result accuracy on paraphrased questions from 67% to 94%. CI runs the container at the free host\u2019s 512 MB limit, which caught a reranker that ran out of memory.',
    stack: ['Python', 'FastAPI', 'Qdrant', 'ONNX Runtime', 'Groq'],
    href: 'https://github.com/punyajain312/RAG_DocsQA',
    demo: 'https://rag-docqa-3avp.onrender.com',
  },
  {
    name: 'DataDo.me',
    description:
      'Finalist and domain best project at the Yantra VIT Central Hackathon 2025. An automated data-cleaning pipeline: KNN imputation for missing values, DBSCAN for outliers, and duplicate removal.',
    stack: ['Python', 'scikit-learn'],
    href: 'https://github.com/punyajain312/DataDome',
  },
  {
    name: 'Radlands',
    description:
      'A digital version of the Radlands card game: a turn-based rules engine behind a REST API, with JWT sessions and Google sign-in.',
    stack: ['Python', 'FastAPI', 'PostgreSQL'],
    href: 'https://github.com/punyajain312/Radlands',
  },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'Go', 'TypeScript', 'Java', 'SQL'] },
  { group: 'Backend', items: ['FastAPI', 'PostgreSQL', 'MongoDB', 'Temporal', 'WebSockets', 'REST API design'] },
  { group: 'Infrastructure', items: ['Docker', 'AWS S3', 'GitHub Actions', 'Vercel', 'Render'] },
  { group: 'Frontend', items: ['React', 'Redux Toolkit', 'React Flow', 'Tailwind CSS'] },
]

export const education = {
  school: 'VIT University, Vellore',
  degree: 'B.Tech, Computer Science and Engineering',
  dates: '2022 – 2026',
  note: 'CGPA 8.73',
}
