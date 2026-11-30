import type { CaseStudy } from "../types";

/**
 * Case studies, in page order (AI-led first). Each detail view follows the 9-block template (CLAUDE.md 5A.5).
 * A block whose value is only a [[TODO: …]] is hidden in production until filled in.
 */

const aiP2p: CaseStudy = {
  id: "ai-p2p",
  title: "From AP automation to AI-assisted Procure-to-Pay",
  category: "GenAI · ML-OCR",
  status: "Shipped",
  company: "Global PayEX · with the CEO",
  hook: "Grew a 3-way-match AP tool into a procure-to-pay platform — with OCR that knows when to ask a human.",
  tags: ["GenAI", "ML-OCR", "Human-in-the-loop", "P2P", "0→1"],
  metrics: ["15+ product gaps found", "10+ features shipped 0→1"],
  featured: true,
  thumb: "hitl",
  diagram: "hitl",
  blocks: {
    problem:
      "Global PayEX's Accounts Payable product reconciled purchase orders, goods receipt notes and invoices (3-way match) to tell a corporate what it owed each vendor — for clients like **JSW, KONE, Norican and Badia Spices**. It covered reconciliation but not the rest of procure-to-pay, and its ML-OCR extraction had to become more accurate and more trustworthy before finance teams would rely on it.",
    role: "I worked directly with the CEO on product vision and solutioning, and owned 0→1 delivery of 10+ features.",
    constraints: [
      "Finance teams won't accept a wrong payable — one bad auto-posted invoice costs more trust than a hundred good ones save.",
      "OCR on real vendor invoices is never 100% right, so the design had to assume errors.",
      "OCR cost is paid per page, so it grows with every invoice a client sends.",
      "Every new feature had to roll out across live client environments.",
    ],
    options: [
      "**Stay on Amazon Textract** — accurate, but the per-page bill grows with every client and every invoice.",
      "**Switch to a cheaper open-source OCR model and auto-post everything** — cheaper, but more misreads reach finance.",
      "**Switch to the cheaper model and route low-confidence reads to a person** — cheaper, and errors are caught before they become payables.",
    ],
    decision:
      "Route low-confidence OCR extractions to a human reviewer instead of auto-posting them. We traded some straight-through processing speed for accuracy that finance teams would actually trust — and that made the cheaper model safe to use.",
    shipped: [
      "**Discovery first:** benchmarked 20+ enterprises and client feedback to find 15+ product gaps.",
      "**P2P features:** vendor onboarding, a vendor portal, role-based access control and permissions, maker-checker controls and configurable approval workflows.",
      "**A new OCR engine:** moved invoice extraction off Amazon Textract to **PaddleOCR**, an open-source model we could run ourselves at a fraction of the per-page cost. [[CONFIRM]]",
      "**Fallbacks and human-in-the-loop review:** every extracted field carries a confidence score; anything below the threshold goes to a review queue instead of being posted, and reviewer corrections feed back into improving extraction.",
      "**GenAI POCs** for prospects — an assistant that read vendors' payment-status emails and drafted replies from live invoice data, and plain-English questions over AP data (\"which invoices are stuck in approval?\"). These pulled me into presales. [[CONFIRM]]",
    ],
    measured: "OCR cost per invoice, and how many invoices needed a manual correction before posting.",
    outcome: [
      "15+ gaps identified and 10+ features shipped 0→1 across client environments.",
      "Invoice extraction got cheaper to run, and low-confidence invoices were caught by a reviewer instead of turning into wrong payables.",
      "Clients moved from a reconciliation tool to a full procure-to-pay workflow: vendor onboarding, approvals and payables in one place.",
    ],
    differently: "[[TODO: one honest line]]",
  },
};

const genaiPocs: CaseStudy = {
  id: "genai-pocs",
  title: "GenAI POCs that won business",
  category: "GenAI · Presales",
  status: "Ongoing",
  company: "CredAble · with the AI team",
  hook: "When a prospect's problem doesn't fit the product, I put a working demo in front of them instead of a deck.",
  tags: ["GenAI", "Presales", "Revenue"],
  metrics: ["POCs → signed projects"],
  thumb: "poc",
  blocks: {
    problem:
      "Prospective enterprise and bank clients bring problem statements that don't fit the existing product. A slide deck can't show them it will work — so deals stall at the decision stage.",
    role: "I solution the problem with the client, scope the POC with the AI team and get a working demo in front of the decision-maker.",
    constraints: [
      "A POC had to be ready in weeks, while the deal was still warm.",
      "Client documents are sensitive, so we worked on sample or masked data.",
      "A wrong answer in a demo loses the room — every POC needed a person-in-the-loop fallback.",
    ],
    options: [
      "**Slides and a roadmap** — fast to make, but asks the client to imagine the result.",
      "**A broad demo** of everything the AI team can do — impressive, but not their problem.",
      "**A narrow POC on the client's own documents** — slower to set up, but shows their workflow working.",
    ],
    decision:
      "Build a narrow working POC on the client's own sample data instead of a broad demo, so the decision-maker saw their own problem solved. [[CONFIRM]]",
    shipped: [
      "A repeatable path: solution the problem with the client → scope a POC with the AI team → demo it on their data to de-risk the decision.",
      "**Invoice checks before funding.** A bank partner reviewed every invoice and supporting document by hand before funding a discounting request. The POC read the documents, pulled out the key fields and flagged mismatches against the buyer-approved invoice, so reviewers only looked at the exceptions. [[CONFIRM]]",
      "**Supplier onboarding from documents.** An enterprise wanted its suppliers onboarded for early payment without its team re-keying KYC and bank details. The POC extracted them from documents suppliers already had and pre-filled the onboarding form for a person to approve. [[CONFIRM]]",
      "**Matching payments to invoices.** Settlement teams matched incoming payments to invoices using remittance advice that arrived as emails and PDFs. The POC read the remittances, proposed a match for each payment and left the uncertain ones for a person to confirm. [[CONFIRM]]",
    ],
    measured: "Whether the client's decision-maker agreed to a paid project after seeing the POC. [[CONFIRM]]",
    outcome: ["POCs converted into signed projects, adding revenue.", "[[TODO: count or range of deals / revenue influenced]]"],
    differently: "[[TODO: one honest line]]",
  },
};

const lloyds: CaseStudy = {
  id: "lloyds-scf",
  title: "White-labelled payables finance platform for Lloyds Bank",
  category: "Banking · Product ownership",
  status: "In progress",
  company: "CredAble · Aug 2026 – Present",
  hook: "Scoped a bank-grade reverse-factoring platform into an MVP the bank could sign off — and kept it on its timeline.",
  tags: ["Fintech", "Banking", "Product Ownership", "MVP scoping"],
  metrics: ["MVP on its planned timeline"],
  thumb: "reverse-factoring",
  diagram: "reverse-factoring",
  belief: { n: 3, line: "An MVP is a promise you can keep." },
  blocks: {
    problem:
      "Lloyds Bank wanted a white-labelled payables finance (reverse factoring) platform for its corporate clients — supplier onboarding, invoice upload and approval, early-payment requests, limits, funding and settlement. The bank wanted all of it; a bank also can't go live with anything that isn't controlled and auditable.",
    role: "Product owner — I ran discovery, wrote the scope and agreed the MVP with the bank.",
    constraints: [
      "Bank-grade controls are non-negotiable: access, approvals and audit trails must work on day one.",
      "Many stakeholders — bank teams, design and engineering — each with their own must-haves.",
      "A fixed timeline the bank was planning around.",
    ],
    options: "[[TODO: 2–3 options weighed for the MVP cut, one line each]]",
    decision:
      "Keep branding, role-based access and maker-checker in the MVP — the controls a bank needs to go live — and move nice-to-have features to later phases. [[CONFIRM]]",
    shipped: [
      "Discovery with bank stakeholders, design and engineering.",
      "Scope broken into epics and user stories covering configurable branding, role-based access and maker-checker workflows.",
      "A release plan and capacity model, with MVP separated from later phases — agreed with the bank.",
    ],
    measured: "[[TODO: the success metric agreed before building]]",
    outcome: ["MVP kept on its planned timeline.", "[[TODO: status / any shareable milestone]]"],
    differently: "[[TODO: one honest line]]",
  },
};

const itc: CaseStudy = {
  id: "itc-ar",
  title: "AR automation for ITC Limited — the company's largest rollout",
  category: "AR automation",
  status: "Delivered",
  company: "Global PayEX · Aug–Dec 2024",
  hook: "Payment reconciliation and billing automation at high volume, for Global PayEX's biggest client.",
  tags: ["AR Automation", "Reconciliation", "Enterprise rollout"],
  metrics: ["Largest client rollout"],
  thumb: "ar",
  blocks: {
    problem:
      "ITC needed payment reconciliation and billing automated at high volume — the largest rollout Global PayEX had taken on.",
    role: "I owned requirements, change management, traceability, UAT, Audit & VAPT and business sign-off.",
    constraints: "[[TODO: what made it hard — volume, ERP landscape, audit requirements, timeline]]",
    options: "[[TODO: 2–3 options weighed, one line each]]",
    decision: "[[TODO: the key call and the trade-off accepted]]",
    shipped: "Payment reconciliation and billing automation, taken through UAT, security audit (Audit & VAPT) and business sign-off.",
    measured: "[[TODO: success metric chosen before building]]",
    outcome: "[[TODO: volume / time saved / reconciliation rate if shareable]]",
    differently: "[[TODO: one honest line]]",
  },
};

const playbook: CaseStudy = {
  id: "implementation-playbook",
  title: "Implementation playbook: 6 months → ~2 months go-live",
  category: "Process design",
  status: "Delivered",
  company: "Global PayEX",
  hook: "Turned 7–8 one-off enterprise implementations into a repeatable path — and cut go-live by two-thirds.",
  tags: ["Process design", "Delivery", "Stakeholder management"],
  metrics: ["6 → 2 months go-live", "~30% fewer blockers"],
  thumb: "playbook",
  blocks: {
    problem:
      "Enterprise go-lives took about six months each. Requirement gathering dragged on, and we tried to build every client-specific request before go-live — so every month of implementation was another month before the client started paying.",
    role: "I led end-to-end implementation for 7–8 of the company's largest projects and designed the process changes.",
    constraints: [
      "Every client had a different ERP and its own approval process.",
      "Security audits (Audit & VAPT) and business sign-off couldn't be skipped.",
    ],
    options: [
      "**Keep building each client's full wish list before go-live** — clients get everything at once, but wait six months for it.",
      "**Add more people to each implementation** — faster, but it doesn't fix the open-ended requirement phase.",
      "**Go live on the base product first and deliver change requests after** — clients wait a little longer for custom pieces, but start using the product months earlier.",
    ],
    decision:
      "Go live on the base product first and deliver client-specific change requests in later releases. Clients waited longer for their customisations, but they started using — and paying for — the product months earlier.",
    shipped: [
      "**New SOPs for the whole implementation team**, so every rollout followed the same steps from kickoff to sign-off.",
      "**A product configuration list** that turned open-ended requirement gathering into a checklist of what to configure — closing requirements much faster.",
      "**Base product first, change requests later:** go-live no longer waited for custom development.",
      "RAID logs and escalation frameworks to surface risks and dependencies early.",
    ],
    measured: "Time from kickoff to go-live, and delivery blockers per project.",
    outcome: [
      "Go-live cut from **6 months to ~2 months**.",
      "Delivery blockers down **~30%**; on-time go-lives improved and revenue arrived sooner.",
    ],
    differently: "[[TODO: one honest line]]",
  },
};

export const caseStudies: CaseStudy[] = [aiP2p, genaiPocs, lloyds, itc, playbook];
