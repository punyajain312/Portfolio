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

// Each project is a list of claims, and for each one how it was checked.
// Keep them true: every line here is backed by a test, a measurement or a
// check on the live site, described in the project's README.
export const projects = [
  {
    name: 'ByteSafe',
    summary: 'A file vault that never stores the same file twice.',
    about:
      'Files are identified by their SHA-256 hash, so identical uploads share one copy on disk across every account. Each file is private, shared with one person, or public by link.',
    stack: ['Go', 'PostgreSQL', 'React', 'TypeScript'],
    demo: 'https://bytesafe.vercel.app',
    source: 'https://github.com/punyajain312/ByteSafe',
    proofs: [
      {
        claim: 'Two people uploading the same new file at the same instant still create one copy.',
        how: 'Tested',
        evidence:
          'A single INSERT … ON CONFLICT lets Postgres settle the race, and reference counts decide when the bytes can go. The API tests upload and delete the same content concurrently.',
      },
      {
        claim: 'A stolen refresh token stops working.',
        how: 'Tested',
        evidence:
          'Refresh tokens are single-use and stored only as hashes. Replaying one that was already used revokes every token from that sign-in.',
      },
      {
        claim: 'Deleting a file ends access for everyone.',
        how: 'Checked live',
        evidence: 'Copies shared with other people and the public link go with it, verified on the deployed site.',
      },
      {
        claim: 'Rate limits count the real client, not a header anyone can forge.',
        how: 'Measured',
        evidence:
          'I sampled the live proxy chain (browser, Vercel, Cloudflare, Render), found Vercel sometimes passes a forged value through, and keyed the limits on the header it always sets, with a looser per-connection backstop.',
      },
    ],
    footnote:
      'Over 40 API tests run against a real Postgres, including one user trying every route on another user’s file, and a Playwright test drives the deployed site.',
  },
  {
    name: 'RAG DocQA',
    summary: 'Answers from PDFs, with the page each answer came from.',
    about:
      'Ask a question and get an answer drawn only from the documents, with the supporting sentence highlighted on its page, or a plain “the documents don’t say”.',
    stack: ['Python', 'FastAPI', 'Qdrant', 'ONNX Runtime', 'Groq'],
    demo: 'https://rag-docqa-3avp.onrender.com',
    source: 'https://github.com/punyajain312/RAG_DocsQA',
    proofs: [
      {
        claim: 'It answers from the documents or not at all.',
        how: 'Measured',
        evidence:
          'On a 53-question test set, all 45 answerable questions were answered with the right page cited, and all 8 unanswerable ones were refused.',
      },
      {
        claim: 'Reworded questions still find the right page.',
        how: 'Measured',
        evidence:
          'I compared four rerankers. The one in use lifts first-result accuracy on paraphrased questions from 67% to 94%; one of the others made results worse than having none.',
      },
      {
        claim: 'It runs on a free server with 512 MB of memory.',
        how: 'Caught by CI',
        evidence:
          'CI runs the container at that limit and a tenth of a CPU. It caught a reranker that ran out of memory before release; an 8-bit copy of it scores the same.',
      },
      {
        claim: 'It doesn’t play along with “who are you?” or “ignore your instructions”.',
        how: 'Tested',
        evidence:
          'Small talk and override attempts are answered without the model, and an answer that names an AI provider the documents don’t mention is replaced by a refusal.',
      },
    ],
    footnote:
      'Example questions answer in under a second on the live server, because their searches are computed when the app is built.',
  },
]

export const otherProjects = [
  {
    name: 'DataDo.me',
    description:
      'Finalist and domain best project at the Yantra VIT Central Hackathon 2025: an automated data-cleaning pipeline with KNN imputation for missing values, DBSCAN for outliers, and duplicate removal.',
    stack: ['Python', 'scikit-learn'],
    href: 'https://github.com/punyajain312/DataDome',
  },
  {
    name: 'Radlands',
    description:
      'The Radlands card game as a web app: a turn-based rules engine behind a REST API, with JWT sessions and Google sign-in.',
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
