// Every string, project, post and photo on the site lives in this file.
// Start here when you make the template your own.

export const SITE = {
  name: 'Sai Ashish',
  /** The two lines of the giant name on the home page. */
  heroName: ['sai', 'ashish'],
  designer: 'G Sai Ashish',
  role: 'Full-stack development',
  heroIntro: 'Full-stack developer. I build web apps with React, Node and AI, from the interface to the API.',
  intro: 'Full-stack developer building complete web apps: React interfaces, Node and Python APIs, and AI features that do real work.',
  city: 'India',
  email: 'saiashish236@gmail.com',
  phone: '',
  address: ['Sai Ashish', 'India'],
  hours: 'Open to internships, freelance and full-time roles',
  availability: 'Open to internships, freelance and full-time roles',
  socials: [
    { label: 'GitHub', href: 'https://github.com/SaiAshish1234' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sai-ashish-a496a3273' },
  ],
} as const

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/works' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contact', to: '/contact' },
] as const

/** The three links in the top bar. */
export const NAV_PRIMARY = [
  { label: 'Work', to: '/works' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

// ---------------------------------------------------------------------------
// Photography. Every photo on the site goes through PHOTOS: point `src` at your
// own files in public/images/ (or any URL) and update the alt text.

export type Photo = { src: string; alt: string; cutout?: boolean }

export const PHOTOS = {
  portrait: { src: '/images/portrait.jpg', alt: 'Portrait of Sai Ashish at a restaurant table, wearing glasses and a light grey sweatshirt' },
  'art-bugsnap': { src: '/images/art-bugsnap.jpg', alt: 'Abstract graphite ring floating above a pale surface' },
  'art-task': { src: '/images/art-task.jpg', alt: 'Abstract sage green blocks stacked in soft light' },
  'art-resumex': { src: '/images/art-resumex.jpg', alt: 'Abstract folded coral planes with thin edges' },
  'art-ransomware': { src: '/images/art-ransomware.jpg', alt: 'Abstract fractured teal glass sphere held by thin wire lines' },
  'art-portfolio': { src: '/images/art-portfolio.jpg', alt: 'Abstract ivory arcs layered like ceramic rings' },
  'art-shortener': { src: '/images/art-shortener.jpg', alt: 'Abstract glossy blue chain of rounded links on a cream background' },
  'art-creditrisk': { src: '/images/art-creditrisk.jpg', alt: 'Abstract graphite sphere balanced on thin stacked plates' },
  'art-voiceguard': { src: '/images/art-voiceguard.jpg', alt: 'Abstract teal glass waves with thin wire arcs above them' },
  'art-flipit': { src: '/images/art-flipit.jpg', alt: 'Abstract coral paper planes fanned out, one sage green' },
} as const satisfies Record<string, Photo>
export type PhotoKey = keyof typeof PHOTOS

// ---------------------------------------------------------------------------
// Project art. The SVG shapes in src/components/ProductRender.tsx are abstract
// stand-ins: four shapes in six colour palettes. Give a view a `photo` key to
// show a real screenshot instead; the SVG returns if the image is missing.

export type RenderKind = 'puck' | 'speaker' | 'lamp' | 'dial'
export type ToneKey = 'teal' | 'sand' | 'coral' | 'graphite' | 'sage' | 'ivory'

/** Colour palettes for the shapes: highlight, base, shade, deep, page well. */
export const TONES: Record<ToneKey, { name: string; light: string; base: string; shade: string; deep: string; well: string }> = {
  teal: { name: 'Glacier teal', light: '#c9dde2', base: '#8db3bc', shade: '#5f8791', deep: '#3d5e67', well: '#eef3f4' },
  sand: { name: 'Dune sand', light: '#efe5d6', base: '#d8c6ab', shade: '#ae977a', deep: '#7c6a54', well: '#f4f1ec' },
  coral: { name: 'Fired coral', light: '#f4c9b8', base: '#e0957b', shade: '#b8674f', deep: '#83442f', well: '#f6eeea' },
  graphite: { name: 'Graphite', light: '#9a9ca2', base: '#5e6067', shade: '#3c3e44', deep: '#222327', well: '#ececea' },
  sage: { name: 'Lichen sage', light: '#d9e2cf', base: '#a9b99a', shade: '#7d8f6e', deep: '#56664a', well: '#f0f2ec' },
  ivory: { name: 'Bone ivory', light: '#fbf8f1', base: '#e8e1d2', shade: '#c4b9a4', deep: '#8f8470', well: '#f5f4f0' },
}

export type View = { kind: RenderKind; tone: ToneKey; angle: number; caption: string; photo?: PhotoKey }

export const CATEGORIES = ['Frontend', 'Full-stack', 'AI tools', 'Data & ML', 'Security'] as const
export type Category = (typeof CATEGORIES)[number]

/** The small floating badge on every project: what state the work is in. */
export type ProjectStatus = 'live' | 'building' | 'planned'
export const STATUS: Record<ProjectStatus, { label: string; dot: string; body: string }> = {
  live: { label: 'live', dot: 'bg-success', body: 'Live now' },
  building: { label: 'building', dot: 'bg-[#d98a24]', body: 'In progress' },
  planned: { label: 'planned', dot: 'bg-ink/35', body: 'Planned' },
}

export type Project = {
  slug: string
  title: string
  tagline: string
  client: string
  year: number
  category: Category
  /** Shown as a small floating badge on the card and the project page. */
  status: ProjectStatus
  kind: RenderKind
  tone: ToneKey
  /** Word shown on the abstract shape, like a mark. */
  mark: string
  role: string[]
  materials: string[]
  duration: string
  summary: string
  challenge: string
  approach: string
  outcome: string
  stats: { value: string; label: string }[]
  process: { title: string; body: string }[]
  views: View[]
  /** Optional close-up for the home hero and the project header. */
  heroPhoto?: PhotoKey
  links?: { label: string; href: string }[]
  award?: string
  featured?: boolean
}

export const PROJECTS: Project[] = [
  {
    slug: 'bugsnap',
    status: 'live',
    title: 'BugSnap',
    tagline: 'Paste an error, get the cause and a fix in plain English.',
    client: 'Personal project',
    year: 2026,
    category: 'AI tools',
    kind: 'puck',
    tone: 'graphite',
    mark: 'bugsnap',
    role: ['Frontend', 'AI prompt design', 'Product design'],
    materials: ['React', 'Vite', 'Gemini API', 'localStorage'],
    duration: '3 weeks',
    summary: 'A developer tool that reads a cryptic stack trace, explains the root cause and returns a working code fix.',
    challenge: 'Error messages are written for compilers, not for people. Junior developers lose hours on a single line that says what broke but never why, and searching usually returns a different bug.',
    approach: 'I shaped the prompt around three steps: identify the failing line, state the cause in one sentence, then write the fix. The interface keeps the error on the left and the answer on the right so you can compare them, and recent lookups stay in the browser.',
    outcome: 'BugSnap is live and used by classmates during project work. The prompt now asks for the cause before the fix, which cut long, vague answers.',
    stats: [
      { value: '3', label: 'Steps in the prompt' },
      { value: '1 min', label: 'Typical answer time' },
      { value: '0', label: 'Backend services' },
    ],
    process: [
      { title: 'Prompt shape', body: 'Cause first, then fix, then one line to prevent it.' },
      { title: 'Side-by-side', body: 'Error and answer visible together, so the fix can be checked.' },
      { title: 'Local history', body: 'Recent lookups stay in the browser and never leave the device.' },
    ],
    views: [
      { kind: 'puck', tone: 'graphite', angle: -10, caption: 'BugSnap: error in, cause and fix out', photo: 'art-bugsnap' },
      { kind: 'puck', tone: 'teal', angle: 6, caption: 'A fix with the failing line marked' },
      { kind: 'puck', tone: 'ivory', angle: -2, caption: 'Recent lookups, kept on the device' },
    ],
    links: [
      { label: 'Live site', href: 'https://bugsnap-ten.vercel.app' },
      { label: 'Code', href: 'https://github.com/SaiAshish1234/bugsnap' },
    ],
    award: 'Live and in daily use',
    featured: true,
  },
  {
    slug: 'ai-task-manager',
    status: 'live',
    title: 'AI Task Manager',
    tagline: 'A Kanban board where AI breaks a big task into small ones.',
    client: 'Personal project',
    year: 2026,
    category: 'Full-stack',
    kind: 'speaker',
    tone: 'sage',
    mark: 'task',
    role: ['Frontend', 'Backend', 'Auth', 'AI integration'],
    materials: ['React', 'Supabase', 'PostgreSQL', 'Gemini AI', 'JWT'],
    duration: '6 weeks',
    summary: 'A full-stack task app with sign-in, columns you can drag, and an AI helper that turns one vague task into a list of clear next steps.',
    challenge: 'Most task apps ask you to do the hard planning work yourself. Large tasks sit in the backlog because nobody knows where to start, and tools that do help often hide the plan in a chat window.',
    approach: 'I built the board first, then added the assistant as one button on the task. It returns small, ordered steps that are added as real cards, so they can be edited, moved or deleted like any other task. Supabase row-level security keeps each account separate.',
    outcome: 'The app showed me that an AI feature only works when its output becomes part of the product, not a side panel. The board stays fast with 200 cards.',
    stats: [
      { value: '200', label: 'Cards on a board, still fast' },
      { value: '4', label: 'Columns, drag to move' },
      { value: '1', label: 'Button to break a task down' },
    ],
    process: [
      { title: 'Board first', body: 'Drag, keyboard moves and a calm empty state before any AI.' },
      { title: 'Steps as cards', body: 'AI output becomes real tasks, so it can be edited and removed.' },
      { title: 'Per-user data', body: 'Row-level security in Postgres, not checks in the browser.' },
    ],
    views: [
      { kind: 'speaker', tone: 'sage', angle: -8, caption: 'The board with four columns', photo: 'art-task' },
      { kind: 'speaker', tone: 'sand', angle: 6, caption: 'A task broken into next steps' },
      { kind: 'speaker', tone: 'graphite', angle: -2, caption: 'Sign in and per-account data' },
    ],
    links: [
      { label: 'Live site', href: 'https://ai-task-manager-flax.vercel.app' },
      { label: 'Code', href: 'https://github.com/SaiAshish1234/ai-task-manager' },
    ],
    featured: true,
  },
  {
    slug: 'resumex',
    status: 'live',
    title: 'ResumeX',
    tagline: 'Upload a resume, paste a job post, get a match score.',
    client: 'Personal project',
    year: 2026,
    category: 'Full-stack',
    kind: 'lamp',
    tone: 'coral',
    mark: 'resumex',
    role: ['Frontend', 'Python API', 'PDF parsing', 'AI analysis'],
    materials: ['React', 'FastAPI', 'Python', 'Gemini API', 'REST'],
    duration: '4 weeks',
    summary: 'A resume analyser that scores a resume against a job post and names the strengths, the gaps and the missing keywords.',
    challenge: 'Applicants guess why they get no reply. A score alone does not help; they need to know which words are missing and which lines carry the match.',
    approach: 'The API reads the PDF, cleans the text and sends both documents to the model with a fixed rubric. The answer must return a score, three strengths, three gaps and the keywords from the post that the resume never uses.',
    outcome: 'The keyword list became the most used part: it turns a vague score into a short edit list.',
    stats: [
      { value: '3', label: 'Parts: score, strengths, gaps' },
      { value: '1', label: 'PDF upload' },
      { value: '4 wks', label: 'From idea to live' },
    ],
    process: [
      { title: 'PDF to text', body: 'Parsed on the API so the browser handles no files.' },
      { title: 'Fixed rubric', body: 'The model scores against stated rules, not a mood.' },
      { title: 'Missing words', body: 'Keywords from the post that the resume never uses.' },
    ],
    views: [
      { kind: 'lamp', tone: 'coral', angle: 0, caption: 'Score, strengths and gaps', photo: 'art-resumex' },
      { kind: 'lamp', tone: 'ivory', angle: -6, caption: 'Missing keywords, ready to add' },
    ],
    links: [
      { label: 'Live site', href: 'https://resumex-eight.vercel.app' },
      { label: 'Code', href: 'https://github.com/SaiAshish1234/resumex' },
    ],
    featured: true,
  },
  {
    slug: 'ransomware-simulator',
    status: 'live',
    title: 'Ransomware Simulator',
    tagline: 'A safe lab that shows how ransomware works, and how to catch it.',
    client: 'Personal project',
    year: 2025,
    category: 'Security',
    kind: 'puck',
    tone: 'teal',
    mark: 'defend',
    role: ['Python', 'Blue team detection', 'Dashboard'],
    materials: ['Python', 'Flask', 'watchdog', 'AES', 'MITRE ATT&CK'],
    duration: '5 weeks',
    summary: 'A sandboxed simulator that encrypts test files, beacons to a local server, and a detector that spots both in real time.',
    challenge: 'Ransomware is hard to study without a safe target. Students read about encryption and beacons but never watch the behaviour happen and see a detector react to it.',
    approach: 'The simulator only touches a folder it creates. A Flask dashboard shows each stage: file writes, entropy rise, the beacon. A watchdog process watches the same folder and raises an alert when entropy jumps or files change faster than a person could type.',
    outcome: 'The lab maps each step to a MITRE ATT&CK technique, so the alerts can be read as defence, not just logs.',
    stats: [
      { value: '2', label: 'Sides: red and blue' },
      { value: '5', label: 'ATT&CK techniques mapped' },
      { value: '0', label: 'Files touched outside the sandbox' },
    ],
    process: [
      { title: 'Sandbox only', body: 'One folder, created by the tool, with a hard path check.' },
      { title: 'Entropy watch', body: 'Encrypted files jump in entropy; the monitor reads the change.' },
      { title: 'ATT&CK map', body: 'Each stage has a technique id, so alerts teach defence.' },
    ],
    views: [
      { kind: 'puck', tone: 'teal', angle: 6, caption: 'The dashboard during a simulated run', photo: 'art-ransomware' },
      { kind: 'puck', tone: 'graphite', angle: -8, caption: 'An alert as the files change' },
    ],
    links: [{ label: 'Code', href: 'https://github.com/SaiAshish1234/ransomware-sim' }],
    featured: true,
  },
  {
    slug: 'portfolio',
    status: 'live',
    title: 'Portfolio',
    tagline: 'This site: an editorial portfolio with real project pages.',
    client: 'Personal project',
    year: 2026,
    category: 'Frontend',
    kind: 'lamp',
    tone: 'ivory',
    mark: 'sai',
    role: ['Frontend', 'Design', 'Deploy'],
    materials: ['React', 'Tailwind CSS', 'Vite', 'Vercel'],
    duration: '2 weeks',
    summary: 'A personal site with case studies, a works index, a journal and a contact form that sends email.',
    challenge: 'A list of project cards says what you built but not how you think. Recruiters and clients want to see the brief, the choices and the result.',
    approach: 'Each project gets a full page: the brief, the approach, the result and links to the code. The index can be filtered by category and the layout can switch between grid and list.',
    outcome: 'The site replaced a single-page portfolio and made each project a real case study.',
    stats: [
      { value: '5', label: 'Projects with a full page' },
      { value: '2', label: 'Views: grid and list' },
      { value: '1', label: 'Contact form, one send' },
    ],
    process: [
      { title: 'Content first', body: 'Every project written as a brief, an approach and a result.' },
      { title: 'One system', body: 'Colour, type and spacing set once, used on every page.' },
      { title: 'Ship small', body: 'Static build on a CDN, no server to keep awake.' },
    ],
    views: [
      { kind: 'lamp', tone: 'ivory', angle: 0, caption: 'The home page', photo: 'art-portfolio' },
      { kind: 'lamp', tone: 'sage', angle: 3, caption: 'The works index' },
    ],
    links: [{ label: 'Code', href: 'https://github.com/SaiAshish1234/portfolio' }],
  },
  {
    slug: 'url-shortener',
    title: 'short.ly',
    tagline: 'A URL shortener on AWS serverless, built from Terraform to a live CDN.',
    client: 'Personal project',
    status: 'live',
    year: 2026,
    category: 'Full-stack',
    kind: 'dial',
    tone: 'teal',
    mark: 'short',
    role: ['Backend', 'Infrastructure as code', 'CI/CD'],
    materials: ['Python', 'AWS Lambda', 'DynamoDB', 'API Gateway', 'Terraform', 'GitHub Actions'],
    duration: '2 weeks',
    summary: 'A short link service that runs on AWS: one Lambda function makes a 6-character code, DynamoDB stores it, and the link redirects in one hop.',
    challenge: 'A shortener looks simple until it has to stay up. Most tutorials stop at a local server, and then the link breaks the moment the server sleeps or someone opens it from another country.',
    approach: 'I wrote the whole stack as Terraform, so the API gateway, the table, the bucket and the CDN are one file to review and one command to rebuild. Every push runs the tests, and a merge to main deploys: lint, test, package, apply, sync, cache clear, then a smoke test of a real link.',
    outcome: 'The service costs about nothing on the AWS free tier, and the pipeline means a deploy is a merge, not a list of console clicks.',
    stats: [
      { value: '6', label: 'Characters in a code' },
      { value: '95%', label: 'Test coverage' },
      { value: '$0', label: 'Monthly cost at my use' },
    ],
    process: [
      { title: 'Infra first', body: 'Terraform builds the table, the function and the CDN.' },
      { title: 'Safe codes', body: 'Random codes with a length check, and a retry on a clash.' },
      { title: 'Expiry', body: 'DynamoDB time-to-live removes old links on its own.' },
    ],
    views: [
      { kind: 'dial', tone: 'teal', angle: 0, caption: 'Paste a link, get a short one', photo: 'art-shortener' },
      { kind: 'dial', tone: 'graphite', angle: -6, caption: 'The AWS path: CDN, API, Lambda, table' },
    ],
    links: [
      { label: 'Live site', href: 'https://d1wahrswrbzjbf.cloudfront.net/index.html' },
      { label: 'Code', href: 'https://github.com/SaiAshish1234/url-shortener' },
    ],
    featured: true,
  },
  {
    slug: 'credit-risk-predictor',
    title: 'Credit Risk Predictor',
    tagline: 'A model that scores a loan application and says why.',
    client: 'Personal project',
    status: 'live',
    year: 2026,
    category: 'Data & ML',
    kind: 'dial',
    tone: 'graphite',
    mark: 'risk',
    role: ['Data analysis', 'Model training', 'Explainability', 'Streamlit app'],
    materials: ['Python', 'XGBoost', 'SHAP', 'Scikit-learn', 'Streamlit'],
    duration: '4 weeks',
    summary: 'An end-to-end machine learning project: 307,000 real loan applications, an XGBoost model, and a plain-English reason for every score.',
    challenge: 'A credit score that says only yes or no cannot be used in the real world. A bank must tell the applicant and the regulator which facts moved the number, and by how much.',
    approach: 'I built 12 financial features from the raw columns, trained XGBoost on a class-balanced set, then added SHAP values so each prediction lists its top factors. The Streamlit app turns those values into sentences and also shows the money involved: defaults caught and the loss avoided.',
    outcome: 'The honest result: AUC 0.74, which is the ceiling for this single data file. The useful result: the app shows the risk as a reason, not a number.',
    stats: [
      { value: '307K', label: 'Loan applications' },
      { value: '0.74', label: 'AUC on held-out data' },
      { value: '12', label: 'Features built from raw data' },
    ],
    process: [
      { title: 'Clean and shape', body: 'Missing values and 12 domain features, checked one by one.' },
      { title: 'Balance', body: 'SMOTE on the rare default class, scored on the real mix.' },
      { title: 'Explain', body: 'SHAP values become the reasons on the screen.' },
    ],
    views: [
      { kind: 'dial', tone: 'graphite', angle: 0, caption: 'A risk score with its top reasons', photo: 'art-creditrisk' },
      { kind: 'dial', tone: 'sand', angle: 6, caption: 'The factors that raised the risk' },
    ],
    links: [
      { label: 'Live app', href: 'https://huggingface.co/spaces/igniz123/credit-risk-predictor' },
      { label: 'Code', href: 'https://github.com/SaiAshish1234/credit-risk-predictor' },
    ],
    featured: true,
  },
  {
    slug: 'voiceguard',
    title: 'VoiceGuard',
    tagline: 'Telling a real voice from a cloned one.',
    client: 'Personal project',
    status: 'building',
    year: 2026,
    category: 'Security',
    kind: 'puck',
    tone: 'teal',
    mark: 'voice',
    role: ['Audio features', 'Data preparation', 'Model plan'],
    materials: ['Python', 'Librosa', 'NumPy', 'Scikit-learn', 'ASVspoof 2019'],
    duration: 'Ongoing',
    summary: 'A deepfake audio detector in progress: I extract acoustic features from real and synthetic speech so a model can tell them apart.',
    challenge: 'Voice cloning is good enough to fool a listener on a phone call. A detector needs a way to see what the ear cannot: small differences in the spectrum of a generated voice.',
    approach: 'Week one was data: I opened the ASVspoof 2019 logical access set, read its protocol files, and built a 455-value feature vector per clip from MFCCs and mel spectrograms. The next step is a baseline classifier, then a CNN on log-mel images, measured with equal error rate.',
    outcome: 'The pipeline and the feature set work on a sample of 5,000 clips. No detection claim yet: training and evaluation are next.',
    stats: [
      { value: '455', label: 'Features per clip' },
      { value: '5,000', label: 'Clips prepared' },
      { value: '2', label: 'Models planned' },
    ],
    process: [
      { title: 'Read the data', body: 'Protocols mapped to real and spoofed labels.' },
      { title: 'Features', body: 'MFCCs and mel spectrograms, summarised per clip.' },
      { title: 'Baseline next', body: 'A simple model first, then a CNN on the spectrograms.' },
    ],
    views: [
      { kind: 'puck', tone: 'teal', angle: -6, caption: 'Waveforms of real and cloned speech', photo: 'art-voiceguard' },
      { kind: 'puck', tone: 'graphite', angle: 4, caption: 'A mel spectrogram, where the tell shows' },
    ],
    links: [{ label: 'Code', href: 'https://github.com/SaiAshish1234/voiceguard' }],
  },
  {
    slug: 'flipitnews',
    title: 'FlipItNews',
    tagline: 'A news classifier that names the section of a headline.',
    client: 'Personal project',
    status: 'live',
    year: 2026,
    category: 'Data & ML',
    kind: 'speaker',
    tone: 'coral',
    mark: 'flip',
    role: ['Model training', 'Text pipeline', 'Deployment'],
    materials: ['Python', 'TensorFlow', 'Keras', 'TF-IDF', 'Streamlit'],
    duration: '3 weeks',
    summary: 'Paste a headline and the app returns its news category, from a neural network trained on text turned into numbers.',
    challenge: 'Text is not a number, so a model cannot read it. The whole job is the step before training: turn each headline into a vector that keeps the words that carry meaning.',
    approach: 'I cleaned and tokenised the text, ran TF-IDF to weight the words, and trained a Keras network on the result. The model, the vectoriser and the label encoder are saved together, so the app loads the same three files the training used.',
    outcome: 'The app is live on Streamlit and answers in under a second. Saving the vectoriser was the fix that made it work outside the notebook.',
    stats: [
      { value: '3', label: 'Saved files: model, vectoriser, encoder' },
      { value: '1 s', label: 'Answer time' },
      { value: '2', label: 'Places to run: local and cloud' },
    ],
    process: [
      { title: 'Clean the text', body: 'Lower case, strip noise, keep the words that matter.' },
      { title: 'TF-IDF', body: 'Common words get low weight, rare ones get high weight.' },
      { title: 'Save together', body: 'Model, vectoriser and encoder ship as one set.' },
    ],
    views: [
      { kind: 'speaker', tone: 'coral', angle: -4, caption: 'A headline and its predicted section', photo: 'art-flipit' },
      { kind: 'speaker', tone: 'sage', angle: 5, caption: 'Confidence for the top categories' },
    ],
    links: [
      { label: 'Live app', href: 'https://flipitnews-c94kvmtjy5zhmmnesmznda.streamlit.app/' },
      { label: 'Code', href: 'https://github.com/SaiAshish1234/FlipItNews' },
    ],
  },
]

export const FEATURED = PROJECTS.filter((p) => p.featured)

// ---------------------------------------------------------------------------
// Services and process

export const SERVICES = [
  {
    title: 'Interfaces',
    body: 'React pages that stay clear on a phone and feel quick on a slow connection, with motion that helps and never blocks.',
    items: ['React and Vite', 'Tailwind CSS', 'Responsive layouts', 'Accessibility'],
  },
  {
    title: 'Backends and APIs',
    body: 'The part behind the page: data models, endpoints, sign-in and the checks that keep users apart.',
    items: ['Node.js and FastAPI', 'REST endpoints', 'Auth and data rules', 'PostgreSQL, MongoDB'],
  },
  {
    title: 'AI features',
    body: 'Model calls that return something the product can use, with prompts written and tested like code.',
    items: ['Gemini and Claude', 'Prompt design', 'Structured output', 'Loading and error states'],
  },
  {
    title: 'Ship and maintain',
    body: 'I stay from the first commit to the live URL, so the app you approve is the app that runs.',
    items: ['Git and reviews', 'Vercel deploys', 'Testing the key paths', 'Small, fast fixes'],
  },
]

export const PROCESS = [
  { title: 'Talk', weeks: '2 to 4 days', body: 'A short call and a written list of what the app must do.' },
  { title: 'Plan', weeks: '2 to 4 days', body: 'Screen sketches, data shape and the order of the build.' },
  { title: 'Build', weeks: '1 to 6 weeks', body: 'Working screens early, then the API and the edge cases.' },
  { title: 'Test', weeks: '3 to 5 days', body: 'Small screens, slow networks and the paths that break.' },
  { title: 'Ship', weeks: '1 to 2 days', body: 'Deploy, a short handover and the first fixes after launch.' },
]

export const ENGAGEMENTS = [
  { title: 'Sprint', price: 'Fixed scope', length: '1 to 3 weeks', body: 'One feature or one page, scoped in writing and shipped at the end.' },
  { title: 'Project', price: 'Per project', length: '4 to 10 weeks', body: 'A full app: interface, API, data and a live URL.' },
  { title: 'Partner', price: 'Retainer', length: 'Monthly', body: 'A part-time developer for a product that keeps growing.' },
]

// ---------------------------------------------------------------------------
// About

export const ABOUT = {
  headline: 'Web apps that are as solid under the hood as they look.',
  bio: [
    'I am Sai Ashish, a developer and IT student. I build web apps end to end: the interface in React, the API behind it, and the deploy that puts it online.',
    'I learn by shipping. BugSnap, ResumeX and the Ransomware Simulator each began as a problem I hit myself, and each one taught me a part of the stack I could not learn from a tutorial.',
    'I care about clear screens, fast pages and code the next person can read. I am open to internships, freelance work and full-time roles.',
  ],
  stats: [
    { value: '10+', label: 'Projects built' },
    { value: '2+', label: 'Years coding' },
    { value: '5', label: 'Tech stacks used' },
    { value: '24h', label: 'Typical reply time' },
  ],
  clients: ['React', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'Gemini API', 'Tailwind'],
  recognition: [
    { year: 2026, title: 'BugSnap shipped', detail: 'AI error explainer, live on Vercel' },
    { year: 2026, title: 'ResumeX shipped', detail: 'Resume and job match scoring' },
    { year: 2026, title: 'AI Task Manager shipped', detail: 'Kanban board with AI task breakdown' },
    { year: 2025, title: 'Ransomware Simulator', detail: 'Red team and blue team lab' },
  ],
  timeline: [
    { years: '2024 to now', title: 'Freelance full-stack developer', place: 'Remote' },
    { years: '2023 to now', title: 'IT student', place: 'India' },
    { years: '2022', title: 'Started with HTML, CSS and JavaScript', place: 'Self-taught' },
  ],
}

// ---------------------------------------------------------------------------
// Journal

export type Post = {
  slug: string
  title: string
  excerpt: string
  date: string
  readMinutes: number
  topic: 'Frontend' | 'AI' | 'Security'
  cover: { photo: PhotoKey } | { kind: RenderKind; tone: ToneKey; angle: number }
  body: string[]
}

export const POSTS: Post[] = [
  {
    slug: 'shipping-without-a-backend',
    title: 'Shipping an AI tool with no backend',
    excerpt: 'BugSnap makes model calls from the browser. Here is what that costs, and when it is fine.',
    date: '2026-09-18',
    readMinutes: 4,
    topic: 'AI',
    cover: { kind: 'puck', tone: 'sage', angle: -8 },
    body: [
      'BugSnap has no server. The page calls the model directly and keeps recent lookups in the browser. For a small tool this removes a whole part of the build: no API to deploy, no database to watch, no bill when nobody visits.',
      'The cost is the key. A key in the browser can be read by anyone who opens the network tab, so this only works when you accept that, or when the key is limited to your own use. For a public tool with a paid key, put a small proxy in front of it.',
      'The second cost is what you can store. I chose local history on purpose: nothing a user pastes leaves their device except the model call itself.',
    ],
  },
  {
    slug: 'why-the-score-alone-is-useless',
    title: 'Why a score alone is useless',
    excerpt: 'ResumeX returns a number. The part people use is the list of missing words.',
    date: '2026-08-06',
    readMinutes: 3,
    topic: 'AI',
    cover: { kind: 'lamp', tone: 'coral', angle: 4 },
    body: [
      'The first version of ResumeX returned one number out of a hundred. People looked at it, felt something, and closed the tab. A score tells you where you stand but not what to do next.',
      'So the rubric changed. The model must return three strengths, three gaps and the keywords from the job post that the resume never uses. The score stayed, but it moved to the side.',
      'The lesson repeats in every AI feature I build: an answer only earns its place when it turns into an action the user can take in the product.',
    ],
  },
  {
    slug: 'a-ransomware-lab-you-can-run',
    title: 'A ransomware lab you can run safely',
    excerpt: 'How the simulator stays inside one folder, and why the detector matters more than the attack.',
    date: '2026-05-22',
    readMinutes: 5,
    topic: 'Security',
    cover: { kind: 'puck', tone: 'graphite', angle: -6 },
    body: [
      'The simulator creates its own folder and refuses any path outside it. That rule is checked on every write, not just at start-up, because a moved file is the easiest way to break a sandbox.',
      'On the defence side, a watchdog process watches the same folder. Encrypted files jump in entropy, and a burst of writes is faster than a person can type. Both are simple signals, and both catch the simulation in seconds.',
      'Each stage carries a MITRE ATT&CK id, so the dashboard reads as a lesson in detection rather than a list of logs.',
    ],
  },
  {
    slug: 'small-details-that-feel-fast',
    title: 'Small details that feel fast',
    excerpt: 'Speed is a feeling as much as a number. Four things I do on every page.',
    date: '2026-02-14',
    readMinutes: 4,
    topic: 'Frontend',
    cover: { kind: 'speaker', tone: 'sage', angle: 6 },
    body: [
      'Reserve space for images and cards before they load, so nothing jumps when the data arrives.',
      'Show the result of a click at once, even if the work is not done: a pressed state, a spinner where the content will be, a disabled button.',
      'Send less over the wire. A page that loads in one second on a fast laptop can take six on a phone on a train.',
      'Test the slow path on purpose. Throttle the network to 3G and click through the main flow; the problems will be obvious in a minute.',
    ],
  },
]

export const POST_TOPICS = ['Frontend', 'AI', 'Security'] as const

// ---------------------------------------------------------------------------
// Contact form choices (shared with the Worker's validation)

export const PROJECT_TYPES = ['Website', 'Web app', 'AI feature', 'Something else'] as const
export const BUDGETS = ['Under $500', '$500 to $2,000', '$2,000 to $5,000', 'Not sure yet'] as const
export const TIMELINES = ['As soon as possible', 'Within 3 months', 'Within 6 months', 'Just exploring'] as const

export const CLIENTS_LINE = `Built with ${ABOUT.clients.slice(0, -1).join(', ')} and ${ABOUT.clients[ABOUT.clients.length - 1]}.`
