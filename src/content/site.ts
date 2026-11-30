import type {
  Belief,
  ContactRow,
  InfoCard,
  Job,
  Principle,
  Section,
  Stat,
  ToolGroup,
} from "./types";
import { caseStudies } from "./case-studies";

/**
 * ALL site copy lives here (case-study long-form lives in ./case-studies/*).
 * Markers: **bold**, [[TODO: …]] (dev-only placeholder), [[CONFIRM]] (dev-only sign-off flag).
 */

export const site = {
  url: "https://virajlande.vercel.app",
  name: "Viraj Lande",
  firstName: "Viraj",
  lastName: "Lande",
  email: "landeviraj@gmail.com",
  linkedin: "https://www.linkedin.com/in/viraj-lande",
  resume: "/Viraj_Lande_Resume.pdf",
  headshot: "", // e.g. "/headshot.jpg" — empty shows the VL mark instead

  seo: {
    title: "Viraj Lande — Product Manager | Fintech & GenAI",
    description:
      "Product Manager building B2B fintech and AI-powered products — AP/P2P automation, GenAI POCs and published ML research.",
    jobTitle: "Product Associate",
    worksFor: "CredAble",
    alumniOf: "K.J. Somaiya College of Engineering",
    ogLine: "₹500 Cr+ / month processed · 6 → 2 months go-live · 97.05% ML model (IEEE)",
  },

  nav: {
    links: [
      { href: "#about", label: "About" },
      { href: "#experience", label: "Work" },
      { href: "#case-studies", label: "Case Studies" },
      { href: "#ai-ml", label: "AI/ML" },
      { href: "#research", label: "Research" },
      { href: "#contact", label: "Contact" },
    ],
    resumeLabel: "Resume",
    openPill: "Open to opportunities",
    themeLabel: "Switch colour theme",
    menuLabel: "Menu",
  },

  hero: {
    eyebrow: "Product Manager · Fintech · GenAI",
    status: "Open to APM & PM roles · Anywhere in the world",
    roles: ["Product Manager", "Fintech builder", "GenAI solutioner", "ML researcher", "Implementation lead"],
    rolePrefix: "",
    oneLiner:
      "PRDs, enterprise rollouts, bank MVPs, GenAI demos, a published ML model — I've owned each of them. That range is how I turn messy finance workflows into products people trust.",
    statsTitle: "The short version",
    stats: [
      {
        kicker: "Experience",
        prefix: "~",
        value: 2.5,
        decimals: 1,
        suffix: " years",
        label: "building B2B fintech products for enterprises and banks",
        source: "CredAble · Global PayEX",
      },
      {
        kicker: "Building",
        value: 10,
        suffix: "+ features",
        label: "shipped from zero to one, from discovery to production",
        source: "From 15+ gaps found benchmarking 20+ enterprises",
      },
      {
        kicker: "Speed",
        prefix: "6 → ",
        value: 2,
        suffix: " months",
        label: "to take a new enterprise client live",
        source: "After I rebuilt our implementation playbook",
      },
      {
        kicker: "AI depth",
        value: 97.05,
        decimals: 2,
        suffix: "%",
        label: "accuracy of the ML model I built to detect Parkinson's disease from speech",
        source: "Published on IEEE Xplore",
      },
    ] satisfies Stat[],
    ctaPrimary: "Let's talk",
    ctaResume: "Download resume",
    ctaScroll: "About me ↓",
    workedWith: "Delivered for ITC · JSW · KONE · Lloyds Bank",
    photoAlt: "Viraj Lande",
    photoTodo: "[[TODO: professional headshot, square, ≥ 800px → /public/headshot.jpg]]",
  },

  ticker: [
    "Product Manager",
    "Fintech",
    "Accounts Payable & P2P",
    "GenAI POCs",
    "ML Researcher",
    "Human-in-the-loop AI",
    "CSPO",
    "Presales",
    "2400 on Chess.com",
    "Reader",
  ],

  sections: {
    about: { id: "about", label: "01 · e4 — About", headline: "Engineer by training. / Product manager by choice." },
    experience: {
      id: "experience",
      label: "02 · Nf3 — Experience",
      headline: "The track record.",
      intro: "Two fintech companies, enterprise and bank clients, and outcomes I can put a number on.",
    },
    caseStudies: {
      id: "case-studies",
      label: "03 · Bc4 — Case studies",
      headline: "Problems I've solved.",
      intro:
        "Each one starts with a messy real-world workflow. Open a card for the problem, the trade-offs and the outcome.",
    },
    ai: {
      id: "ai-ml",
      label: "04 · O-O — AI & ML",
      headline: "AI that a CFO can trust.",
      intro: "I treat AI as a product capability with failure modes — not a feature to bolt on.",
    },
    research: {
      id: "research",
      label: "05 · d4 — Research",
      headline: "Before product, I built models.",
      intro:
        "A published IEEE paper on detecting Parkinson's disease from speech — and what it taught me about how models fail.",
    },
    toolkit: { id: "toolkit", label: "06 · Re1 — Toolkit", headline: "The kit I bring to the table." },
    beyond: { id: "beyond", label: "07 · h3 — Beyond work", headline: "Off the clock." },
    contact: {
      id: "contact",
      label: "08 · Qh5 — Contact",
      headline: "Have a messy workflow? / Let's make it / simple.",
      intro: "I reply within a day. [[CONFIRM]]",
    },
  } satisfies Record<string, Section>,

  about: {
    bio: [
      "I came to product through engineering. I studied Information Technology at K.J. Somaiya, and before I graduated I worked on a machine-learning model that screens for **Parkinson's disease from a person's voice**. I framed the problem, worked through the data and wrote the paper, which IEEE published. The headline accuracy was the easy part to report; most of what I learned came from the cases the model got wrong.",
      "My first job, at **Global PayEX**, was about making software work inside large companies. I implemented accounts-payable and receivables automation for clients like **ITC, JSW and KONE**: learning how their invoices and payments really moved, connecting our product to their ERPs, and taking it through testing, security audits and go-live. Over two years I led **7–8 of the company's biggest rollouts**, mostly on my own.",
      "After that many rollouts, I kept seeing the same gaps, so I started taking them back to the product. I worked with the CEO on turning our accounts-payable tool into a **full procure-to-pay platform**, including invoice reading that hands unclear invoices to a person instead of guessing. I also built GenAI demos for prospects, which pulled me into sales conversations. That's when I realised what I enjoy most: taking a problem apart and leading how we solve it. Product is the best seat for that — you solve the problem and hear straight back from the people it was for.",
      "Today I'm a Product Associate at **CredAble**. I own the requirements for an invoice-discounting product that lets enterprises and banks pay suppliers early, I'm the product owner for a white-labelled platform we're building for **Lloyds Bank**, and I work with our AI team on proofs of concept when a client brings a problem our product doesn't solve yet.",
    ],
    tags: [
      "Fintech",
      "Accounts Payable / P2P",
      "Accounts Receivable",
      "Supply chain finance",
      "B2B SaaS",
      "Payments",
      "ERP & API integrations",
      "GenAI",
      "Applied ML",
    ],
    cards: [
      {
        title: "Currently",
        body: "Product Associate at CredAble — invoice discounting for enterprises and banks, and GenAI proofs of concept",
        emphasised: true,
      },
      { title: "Before that", body: "Business Analyst / Project Manager at Global PayEX (2024–26) — led AP/AR automation rollouts for ITC, JSW, KONE and others" },
      {
        title: "Education",
        body: "B.Tech in Information Technology, K.J. Somaiya College of Engineering (2020–24), CGPA 8.53 · Certified Scrum Product Owner",
      },
      { title: "Open to", body: "APM and PM roles in fintech, B2B SaaS and AI-first products — anywhere in the world, on-site or remote" },
    ] satisfies InfoCard[],
  },

  statement: {
    lead: "Good product management isn't making every move.",
    accent: "It's choosing the right one.",
    support:
      "Enterprise clients ask for everything. My job is to find the one change that moves the outcome — and say no to the rest.",
  },

  experience: [
    {
      company: "CredAble",
      role: "Product Associate",
      domain: "B2B fintech SaaS for enterprises & banks",
      location: "Mumbai",
      dates: "Aug 2026 — Present",
      summary:
        "I own requirement solutioning and implementation for the invoice discounting product on the Accounts Payable side, and work with the AI team on POCs for new clients.",
      bullets: [
        "Took **3 enterprise clients** through UAT and go-live; turned recurring production issues into permanent product fixes, cutting repeat support tickets by **~25%**.",
        "**Solution new problem statements** from clients and banks into PRDs, user stories and acceptance criteria that engineering and QA build and test against.",
        "Work with the **AI team to build working POCs** for prospective clients — helping convert opportunities into signed projects and revenue. [[TODO: number of POCs / deals won / revenue impact, even as ranges or %]]",
        "Run capacity planning and sprint commitments; prioritise the backlog with **RICE and value-vs-effort**.",
        "Product owner for a **white-labelled payables-finance platform for Lloyds Bank** (see case study).",
      ],
      metrics: ["3 clients live", "~25% fewer repeat tickets", "AI POCs → deals"],
    },
    {
      company: "Global PayEX",
      role: "Business Analyst / Project Manager",
      domain: "AR/AP automation",
      location: "Mumbai",
      dates: "Jun 2024 — Apr 2026",
      summary:
        "I led implementation for the company's largest enterprise accounts and worked with the CEO to grow the AP product into an AI-assisted procure-to-pay platform.",
      bullets: [
        "Implemented AR/AP automation and ERP integrations enabling **₹500 Cr+ (~USD 60M) in monthly transaction processing**.",
        "Cut go-live timelines from **6 months to ~2 months** with new implementation SOPs, a product configuration checklist, and going live on the base product before client change requests.",
        "**Single-handedly led end-to-end implementation of 7–8 of the organisation's largest projects** — requirements, product solutioning, user stories and journeys, stakeholder management and security audits (Audit & VAPT).",
        "Worked **directly with the CEO** to expand the AP product into **procure-to-pay (P2P)** and to improve its ML-OCR engine with fallbacks and human-in-the-loop review.",
        "Built **GenAI POCs** that moved me into **presales**, supporting new-business pitches. [[TODO: how many POCs, what they demoed, deals influenced]]",
        "Ran ceremonies for 2–3 concurrent Scrum teams (**+20% sprint velocity**); prioritised the roadmap with MoSCoW and RICE; RAID logs and escalation frameworks cut delivery blockers by **~30%**.",
      ],
      metrics: ["₹500 Cr+ / month processed", "6 → 2 months go-live", "+20% sprint velocity", "7–8 flagship projects"],
    },
  ] satisfies Job[],

  caseStudies,
  caseStudyHint: "Click any card — each opens the full story",
  caseStudyCta: "Read the case study →",
  caseStudyClose: "Back to all case studies",
  caseBlockTitles: {
    problem: "The problem",
    role: "My role",
    constraints: "Constraints",
    options: "Options I weighed",
    decision: "Key decision",
    shipped: "What we shipped",
    measured: "How we measured it",
    outcome: "Outcome",
    differently: "What I'd do differently",
  },

  beliefs: {
    workflow: { n: 1, line: "Start with the workflow, not the feature." },
    confident: { n: 2, line: "Automate the confident cases. Route the rest to a human." },
    mvp: { n: 3, line: "An MVP is a promise you can keep." },
    poc: { n: 4, line: "A working POC beats a forty-slide deck." },
  } satisfies Record<string, Belief>,
  beliefAttribution: "— how I work, #",

  ai: {
    principles: [
      {
        title: "Design for the low-confidence case",
        body: "An OCR model will misread some invoices. I designed fallbacks and human-in-the-loop review so a wrong extraction never becomes a wrong payment.",
        source: "CS-1 · AI-assisted P2P",
      },
      {
        title: "Prove value with a POC before a roadmap",
        body: "A working demo on the client's own problem settles more questions than a deck. My GenAI POCs pulled me into presales at Global PayEX and CredAble.",
        source: "CS-1 · CS-2",
      },
      {
        title: "Controls are a feature in fintech",
        body: "Automation only ships if finance can govern it. RBAC, maker-checker and configurable approvals wrap every automated step.",
        source: "CS-1 · CS-3",
      },
      {
        title: "I've built the models myself",
        body: "Feature selection, class imbalance, ensembles — I know where models break because I've broken them.",
        source: "Research · IEEE",
      },
    ] satisfies Principle[],
    hitlTitle: "Invoice extraction with a human in the loop",
    hitlToggle: { high: "High-confidence path", low: "Low-confidence path" },
    hitlCaption: {
      high: "Confident extractions flow straight to the 3-way match and the approval workflow.",
      low: "Uncertain extractions stop at a reviewer. Their corrections feed back into the model.",
    },
    toolsTitle: "AI tools I work with",
    tools: ["Claude", "Claude Code", "ChatGPT", "Cursor", "Lovable", "n8n", "Perplexity", "NotebookLM"],
  },

  research: {
    title: "A Machine Learning Model for Prediction of Parkinson's Disease using Vocal Features",
    venue: "ICAST 2023 — 6th International Conference on Advances in Science and Technology",
    publisher: "IEEE Xplore",
    url: "https://ieeexplore.ieee.org/document/10455006",
    authors: "Snigdha Bangal, Dipti Pawade, Malay Thakkar, **Viraj Lande**, Neelanjaan De, Bharat Dedhia",
    contribution:
      "I shaped the research side of the project — understanding and analysing the data and deciding how to approach the problem statement — and I wrote the entire paper.",
    contributionLabel: "My contribution",
    summary:
      "Parkinson's disease is usually confirmed through medical history, imaging (MRI, CT, DaTscan) and neurological exams. Research shows speech changes can be an early, measurable signal — making speech-based screening non-invasive and far cheaper. We built a speech-based classifier using the UCI Parkinson's speech dataset.",
    pipeline: [
      { label: "UCI speech dataset", note: "Input" },
      { label: "SMOTE", note: "Fix class imbalance" },
      { label: "Mutual information", note: "Feature selection" },
      { label: "KNN · SVM · XGBoost", note: "Base models" },
      { label: "Stacking classifier", note: "Ensemble" },
      { label: "97.05% accuracy", note: "Result", highlight: true },
    ],
    chips: ["97.05% accuracy", "Stacking ensemble", "3 base learners", "SMOTE"],
    whyLabel: "Why this matters for product work",
    why: "It taught me how models fail — imbalanced data, noisy features, overfitting — which is exactly what I design guardrails for in production AI features.",
    cta: "See the paper on IEEE →",
  },

  toolkit: [
    {
      title: "Product",
      items: [
        "Discovery",
        "Requirement solutioning",
        "PRDs & user stories",
        "User journeys",
        "RICE / MoSCoW",
        "Capacity & sprint planning",
        "Roadmapping",
        "Wireframing",
        "Presales & POCs",
      ],
    },
    {
      title: "AI / ML",
      items: [
        "GenAI prototyping",
        "ML-OCR & human-in-the-loop design",
        "Feature selection",
        "Ensemble models",
        "Prompt design & LLM evaluation",
        "Python (scikit-learn, XGBoost) [[TODO: confirm/add libraries]]",
      ],
    },
    {
      title: "Technical",
      items: ["SQL", "Python", "APIs & ERP integrations", "Postman", "MySQL", "MongoDB", "n8n"],
    },
    { title: "Tools", items: ["Jira", "Confluence", "Figma", "Visio / Draw.io", "MS Office"] },
    {
      title: "Leadership",
      items: [
        "Stakeholder management with CXOs and banks",
        "Running 2–3 Scrum teams",
        "Risk & dependency management (RAID)",
        "Certified Scrum Product Owner",
      ],
    },
  ] satisfies ToolGroup[],

  beyond: {
    chess: {
      icon: "♟",
      title: "Chess",
      body: "Rated 2400 on Chess.com. Chess is how I practise thinking several moves ahead and choosing under uncertainty.",
      detail: "",
      profileUrl: "", // e.g. "https://www.chess.com/member/USERNAME"
      profileLabel: "Play me on Chess.com →",
      opening: "",
    },
    reading: {
      icon: "📚",
      title: "Reading",
      currentLabel: "Currently reading",
      current: "",
      favouritesLabel: "Up next",
      favourites: ["The Brothers Karamazov — Fyodor Dostoevsky", "The Trial — Franz Kafka"],
    },
    third: {
      icon: "",
      title: "",
      body: "[[TODO: optional third interest — or leave empty for a 2-column layout]]",
    },
  },

  contact: {
    rows: [
      { kind: "email", label: "Email", value: "landeviraj@gmail.com", href: "mailto:landeviraj@gmail.com" },
      {
        kind: "linkedin",
        label: "LinkedIn",
        value: "linkedin.com/in/viraj-lande",
        href: "https://www.linkedin.com/in/viraj-lande",
      },
      { kind: "resume", label: "Resume", value: "Download PDF", href: "/Viraj_Lande_Resume.pdf" },
    ] satisfies ContactRow[],
    copyLabel: "Copy email",
    copyToast: "Email copied — talk soon.",
  },

  diagrams: {
    hitl: {
      shared: ["Invoice in", "OCR extraction", "Confidence check"],
      high: { label: "High confidence", steps: ["Auto 3-way match · PO / GRN / invoice", "Approval workflow · maker-checker", "Payable"] },
      low: { label: "Low confidence", steps: ["Human review queue", "Reviewer corrects fields", "Feedback loop → model"] },
      rejoin: "Corrected invoice rejoins the 3-way match",
    },
    reverseFactoring: [
      { actor: "Buyer", label: "Approves the supplier's invoice" },
      { actor: "Supplier", label: "Requests early payment" },
      { actor: "Bank", label: "Funds the invoice at a discount" },
      { actor: "Buyer", label: "Pays the bank on the due date" },
    ],
    reverseFactoringNote: "Platform layer: supplier onboarding · limits · RBAC · maker-checker · settlement",
  },

  footer: {
    left: "© 2026 Viraj Lande · Built with Claude Code",
    backToTop: "Back to top ↑",
    linkedin: "LinkedIn",
    privacy: "Privacy",
  },

  consent: {
    text: "This site uses Google Analytics to understand visits.",
    accept: "Accept",
    decline: "Decline",
    more: "Privacy note",
  },

  privacy: {
    title: "Privacy",
    body: "This site uses Google Analytics 4 only if you accept it in the banner. It records anonymous, aggregated information — pages and sections viewed, which case studies were opened, clicks on the resume and contact links, the referring site and your device type — to help me understand what visitors find useful. It does not collect your name, email or any other personal details, and nothing is sold or shared for advertising. Until you accept, Analytics runs in a cookieless, denied-consent mode. You can change your choice at any time below; it is stored only in your browser.",
    reset: "Change my analytics choice",
    back: "← Back to the site",
  },
};

export type Site = typeof site;
