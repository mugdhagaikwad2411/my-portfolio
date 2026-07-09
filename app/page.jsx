"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const email = "mugdhagaikwad.2411@gmail.com";

const tickerItems = [
  "RBI-compliant lending journeys",
  "0 → 1 regulatory launches",
  "User research on the ground",
  "Fintech & social impact",
  "GPT-powered workflows",
  "Cross-functional execution",
];

const companies = [
  { src: "/rd-logo.png", alt: "Rang De", name: "Rang De", meta: "P2P FINTECH" },
  { src: "/supra-logo.png", alt: "Supra Oncology", name: "Supra Oncology", meta: "HEALTHTECH" },
  { src: "/iitb-logo.png", alt: "IIT Bombay", name: "IIT Bombay", meta: "CLASS OF '24" },
];

const timeline = [
  {
    when: "Apr 2025 — Present",
    title: "Product Manager",
    where: "Rang De P2P Financial Services · Mumbai (Remote)",
  },
  {
    when: "Jul 2024 — Mar 2025",
    title: "Associate Product Manager",
    where: "Rang De P2P Financial Services · (Remote)",
  },
  {
    when: "May — Jul 2023",
    title: "Product Management Intern",
    where: "Supra Oncology · Bengaluru",
  },
  {
    when: "2020 — 2024",
    title: "B.Tech, Aerospace Engineering",
    where: "IIT Bombay",
  },
];

const recognition = [
  {
    icon: "🏆",
    title: "Employee of the Quarter",
    body: "Rang De, Oct–Dec '24 — for high-ownership execution of the RBI T+1 settlement rollout",
  },
  {
    icon: "📈",
    title: "Promoted to PM within a year",
    body: "APM → Product Manager for leading time-sensitive regulatory initiatives",
  },
  {
    icon: "🎨",
    title: "Overall Coordinator, Kaladarshan",
    body: "IIT Bombay's fine arts festival — 200+ volunteers, ₹3L budget, 25% cost reduction",
  },
  {
    icon: "📷",
    title: "Photography & Fine Arts Convener",
    body: "Led 30+ institute-level events with 10+ pan-India artists",
  },
];

const workCards = [
  {
    id: "case-1",
    code: "a",
    num: "01 / 04",
    tag: "0 → 1 · Regulatory",
    title: (
      <>
        Racing the RBI clock: the <em>T+1 settlement</em> transition
      </>
    ),
    body: "Rebuilt the platform's entire investment model — checkout, mandates, settlement — to meet RBI's T+1 regulation, in 80 days flat.",
    metrics: [],
    visual: "Add product mockup — checkout / Live Invest flow",
  },
  {
    id: "case-2",
    code: "b",
    num: "02 / 04",
    tag: "Redesign · Engagement",
    title: (
      <>
        A dashboard that makes <em>social investing</em> feel personal
      </>
    ),
    body: "Led the end-to-end redesign of the Social Investor dashboard — turning user research into a structured experience weaving reporting, content, and community.",
    metrics: [],
    visual: "Add product mockup — investor dashboard",
  },
  {
    id: "case-3",
    code: "c",
    num: "03 / 04",
    tag: "Platform · Field ops",
    title: (
      <>
        Seven apps walk into a Play Store. <em>One walks out.</em>
      </>
    ),
    body: "Migrated the loan application from 7 fragmented legacy APKs into a single Play Store-compliant app for field officers working in low-connectivity regions.",
    metrics: [],
    visual: "Add product mockup — unified field app",
  },
  {
    id: "case-4",
    code: "d",
    num: "04 / 04",
    tag: "AI · Underwriting",
    title: (
      <>
        Teaching the loan journey to <em>think in risk</em>
      </>
    ),
    body: "Shipped a risk-aligned underwriting workflow — bureau data, AI-based risk scoring, DTI validation — plus a GPT-powered pipeline that writes borrower stories.",
    metrics: [],
    visual: "Add product mockup — underwriting / GPT workflow",
  },
];

const toolGroups = [
  {
    tone: "tc-teal",
    label: "Product craft",
    items: ["PRDs & user stories", "Journey mapping", "Compliance workflows", "Figma", "Jira", "Agile", "Stakeholder mgmt"],
  },
  {
    tone: "tc-coral",
    label: "Analytics",
    items: ["WebEngage", "A/B testing", "RCA", "Excel & Power Query", "SQL — CTEs, joins"],
  },
  {
    tone: "tc-indigo",
    label: "Data & tech",
    items: ["GPT-based automation", "API integrations", "AI risk scoring", "Vendor coordination"],
  },
];

const experiments = [
  {
    className: "",
    title: "Building with AI",
    body: "Brushing up my technical chops by building things with AI tools like Claude — including this very website. Late-night prompt, morning portfolio.",
    pic: "add screenshot — this site / an AI build",
    stat: "current streak: strong ☕",
  },
  {
    className: "clip",
    title: "Through the Lens",
    body: "Photography never left after IIT Bombay — from running 30+ fine-arts events to chasing the right light on weekend walks around Mumbai.",
    pic: "add photo — your favourite shot",
    stat: "camera roll: 18,000+ 📷",
  },
  {
    className: "",
    title: "Fintech Teardowns",
    body: "I pull apart lending and investing apps to see how they handle the unglamorous stuff — consent, disclosures, mandates — and how I'd do it better.",
    pic: "add image — notes / teardown sketch",
    stat: "latest: UPI Autopay flows 🔍",
  },
];

const fanImages = [
  { src: "/kd.jpeg", alt: "kaladarshan", className: "c1" },
  { src: "/kd-team.jpeg", alt: "kaladarshan team", className: "c2" },
  { src: "/art1.jpeg", alt: "art 1", className: "c3" },
  { src: "/art3.jpeg", alt: "quilling", className: "c4" },
  { src: "/art4.jpeg", alt: "clay art", className: "c5" },
];

const testimonials = [
  {
    initials: "MN",
    quote:
      "[Add a quote from your current manager — e.g. about how you handled the T+1 rollout under a hard regulatory deadline, or your ownership across teams.]",
    name: "[Manager name]",
    title: "[Title], Rang De · current manager",
  },
  {
    initials: "SL",
    quote:
      "[Add a quote from a senior stakeholder or founder — e.g. about your APM-to-PM growth, the Employee of the Quarter award, or how you work with engineering.]",
    name: "[Stakeholder name]",
    title: "[Title], Rang De",
  },
  {
    initials: "PR",
    quote:
      "[Add a quote from your Supra Oncology mentor or an IIT Bombay professor — a different voice rounds out the picture nicely.]",
    name: "[Mentor name]",
    title: "[Title], Supra Oncology / IIT Bombay",
  },
];

const caseStudies = [
  {
    id: "case-1",
    crumb: "Case study 01 / 04 — Rang De",
    tag: "0 → 1 · Regulatory · 2024–25",
    title: (
      <>
        Racing the RBI clock: the <em>T+1 settlement</em> transition
      </>
    ),
    intro:
      'When the RBI mandated T+1 settlement for P2P platforms, the entire investment model had to be rebuilt — checkout, payments, settlement — with a hard regulatory deadline and zero room for "we\'ll fix it later".',
    facts: [
      ["My role", "APM, end-to-end owner"],
      ["Timeline", "80 days to rollout"],
      ["Scope", "Checkout, mandates, settlement"],
      ["Stakes", "Regulatory compliance"],
    ],
    imageBg: "#E6F0EE",
    imageLabel: "Hero image — before/after investment flow",
    sections: [
      {
        title: "The problem",
        body: [
          "Rang De's investment model let social investors fund borrowers with money held on-platform. The RBI's revised P2P guidelines changed the rules: funds had to settle within T+1, ending the existing escrow-holding pattern. Non-compliance wasn't a degraded experience — it was an existential risk to the platform's license.",
          "The catch: real-time money movement meant every investment now needed a live, authorised payment — without making investing feel like filing paperwork.",
        ],
      },
      {
        title: "Mapping the constraint space",
        list: [
          'Sat with compliance and legal to translate the circular into product requirements — what "settlement" legally meant, which flows died, which could be reshaped.',
          "Audited the funnel: most investments came from repeat investors who valued the low-friction, wallet-like behaviour we were about to lose.",
          "Evaluated payment rails against the deadline — UPI Autopay and E-Mandate emerged as the pair that preserved a near-one-tap experience within the new rules.",
        ],
        quote:
          "The reframe that unlocked the design: stop trying to recreate the wallet. Build a mandate once, and make every future investment feel instant — legally.",
      },
      {
        title: "The bet",
        body: [
          'Rebuild checkout around mandate-based infrastructure: investors authorise once via UPI Autopay or E-Mandate, and subsequent investments execute in real time within T+1. Pair it with a new "Live Invest" flow so investors could fund open borrower requirements the moment they appeared.',
        ],
      },
      {
        title: "Execution",
        list: [
          "Broke the 80 days into three releases: mandate registration → rebuilt checkout → Live Invest. Each independently shippable, so a slip in one couldn't sink compliance.",
          "Ran weekly syncs across engineering, the payment vendor, compliance, and ops — one shared tracker, decisions logged, no surprise blockers.",
          "Embedded the full RBI-compliant journey: e-signatures for explicit borrower consent, automated repayments, and KFS disclosures inside the loan flow.",
          "Stress-tested edge cases that only fintech can produce: mandate failures, partial settlements, cancelled UPI requests mid-investment.",
        ],
      },
      {
        title: "Impact",
        metrics: [
          ["80 days", "idea → compliant rollout"],
          ["+15%", "borrower requirement fulfilment"],
          ["100%", "RBI T+1 adherence"],
          ["EoQ award", "+ promotion to PM"],
        ],
        body: [
          "The rollout met the regulatory deadline, Live Invest lifted borrower requirement fulfilment by 15%, and the redesigned Investee Listing page improved discoverability and conversion. The execution earned Employee of the Quarter and a promotion to Product Manager within a year.",
        ],
      },
      {
        title: "What I'd do differently",
        body: [
          "Bring the payment vendor into design reviews from week one — their sandbox quirks cost us an integration sprint we could have anticipated. And I'd draft investor-facing comms about the mandate change earlier; trust messaging deserves as much iteration as the flow itself.",
        ],
      },
    ],
  },
  {
    id: "case-2",
    crumb: "Case study 02 / 04 — Rang De",
    tag: "Redesign · Engagement · 2025",
    title: (
      <>
        A dashboard that makes <em>social investing</em> feel personal
      </>
    ),
    intro:
      "Social investors at Rang De aren't chasing returns — they're funding rural entrepreneurs. The dashboard treated them like spreadsheet users. We rebuilt it to show them the change their money creates.",
    facts: [
      ["My role", "Lead PM, end-to-end"],
      ["Timeline", "2025, ongoing iterations"],
      ["Users", "Social investors"],
      ["North star", "Engagement & repeat investing"],
    ],
    imageBg: "#E7EAF7",
    imageLabel: "Hero image — dashboard before/after",
    sections: [
      {
        title: "The problem",
        body: [
          'The investor dashboard answered one question — "how much have I invested?" — when the investors\' real question was "what happened because I invested?". Transparency gaps meant lower engagement, fewer repeat investments, and impact stories that never reached the people funding them.',
        ],
      },
      {
        title: "Discovery",
        list: [
          "Conducted user research across investor segments — first-timers, regulars, and dormant investors — to map what each actually checked the dashboard for.",
          "Found three unmet jobs: track my money clearly, see the human impact, and feel part of a community doing the same.",
          "Benchmarked impact-investing and fintech dashboards to define structural patterns worth borrowing — and noise worth avoiding.",
        ],
        quote: "Investors didn't want more charts. They wanted proof their trust was well placed.",
      },
      {
        title: "The bet",
        body: [
          "Restructure the dashboard into a multi-section experience: clean financial reporting at the top, borrower stories and impact content woven in, and community features that connect investors to the mission — not just their ledger.",
        ],
      },
      {
        title: "Execution",
        list: [
          "Translated research into a sectioned information architecture, prototyped in Figma, and iterated through investor feedback rounds before a line of code.",
          "Worked with engineering to phase the build — reporting first (trust), then content, then community — so each release stood on its own.",
          "Instrumented analytics (WebEngage) across every section to track what investors actually used, building the feedback loop into the launch itself.",
        ],
      },
      {
        title: "Impact",
        metrics: [
          ["3-in-1", "reporting + content + community"],
          ["Full-funnel", "analytics instrumentation"],
          ["Research-led", "every section maps to a user job"],
        ],
        body: [
          "The redesigned dashboard shipped as a structured, multi-section experience with usage analytics guiding ongoing refinement — turning the dashboard from a statement page into a reason to come back.",
        ],
      },
      {
        title: "What I'd do differently",
        body: [
          'Define the engagement success metric more sharply before designing, not after. "More engagement" is a direction; "X% of investors view an impact story within a session" is a target. We tightened this post-launch — next time it leads the brief.',
        ],
      },
    ],
  },
  {
    id: "case-3",
    crumb: "Case study 03 / 04 — Rang De",
    tag: "Platform · Field ops · 2025",
    title: (
      <>
        Seven apps walk into a Play Store. <em>One walks out.</em>
      </>
    ),
    intro:
      "480+ field officers across rural India were running loan applications on seven different legacy APKs — sideloaded, version-fragmented, and impossible to support. This is the unglamorous migration that fixed it.",
    facts: [
      ["My role", "PM, migration owner"],
      ["Users", "480+ field officers"],
      ["Constraint", "Low-connectivity regions"],
      ["Outcome", "1 Play Store-compliant app"],
    ],
    imageBg: "#FBF3D9",
    imageLabel: "Hero image — unified field app screens",
    sections: [
      {
        title: "The problem",
        body: [
          "Loan origination on the ground ran on seven legacy APKs, each handling part of the journey, each updated by sharing installer files over WhatsApp. The result: officers on different versions seeing different bugs, support unable to reproduce issues, and every update a small logistics operation across rural India.",
        ],
      },
      {
        title: "Discovery",
        list: [
          "Shadowed field workflows to map which APK did what, where journeys crossed apps, and where officers had built their own workarounds.",
          "Catalogued device and connectivity realities — older Android versions, patchy networks — that any unified app had to survive.",
          "Identified the riskiest part wasn't the build: it was switching 480+ people mid-operations without halting loan disbursals.",
        ],
        quote:
          "A migration like this isn't a feature launch. It's an organ transplant on a patient who can't stop running.",
      },
      {
        title: "The bet",
        body: [
          "One Play Store-compliant app, consolidating all journeys, with Play-managed updates ending sideloading forever. Roll out region by region, run old and new in parallel during transition, and treat field officer training as a first-class workstream — not an afterthought.",
        ],
      },
      {
        title: "Execution",
        list: [
          'Prioritised journey parity ruthlessly: replicate what officers needed, fix the workflow debt, resist scope creep ("while we\'re at it…" was the project\'s biggest threat).',
          "Phased rollout by region with a feedback channel from officers straight to the build team; issues fixed before the next region onboarded.",
          "Coordinated ops, engineering, and support on a single cutover plan with rollback criteria at every stage.",
        ],
      },
      {
        title: "Impact",
        metrics: [
          ["7 → 1", "apps consolidated"],
          ["480+", "officers migrated"],
          ["Zero", "version fragmentation"],
        ],
        body: [
          "The unified app eliminated version fragmentation, cut on-ground operational disruptions, and turned updates from a logistics problem into a Play Store toggle.",
        ],
      },
      {
        title: "What I'd do differently",
        body: [
          'Recruit "champion officers" in each region before rollout, not during. The regions where a respected senior officer advocated for the new app adopted in days; the others took weeks. People migrate apps; trust migrates people.',
        ],
      },
    ],
  },
  {
    id: "case-4",
    crumb: "Case study 04 / 04 — Rang De",
    tag: "AI · Underwriting · 2025",
    title: (
      <>
        Teaching the loan journey to <em>think in risk</em>
      </>
    ),
    intro:
      "Two AI bets in one quarter: a risk-aligned underwriting workflow for dynamic loan sanctioning, and a GPT-powered pipeline that cut borrower-story drafting time by more than half.",
    facts: [
      ["My role", "PM, AI workflows"],
      ["Scope", "Underwriting + content ops"],
      ["Inputs", "Bureau data, AI scoring, DTI"],
      ["Principle", "AI assists, humans approve"],
    ],
    imageBg: "#FCEAE8",
    imageLabel: "Hero image — underwriting workflow / GPT pipeline",
    sections: [
      {
        title: "The problem",
        body: [
          "Two bottlenecks, one theme. Underwriting relied on relatively static criteria, leaving repayment performance and sanction sizing less informed than the data allowed. Meanwhile, every borrower published on the platform needed a hand-written profile story — a content pipeline consuming 50+ team hours a month.",
        ],
      },
      {
        title: "Discovery",
        list: [
          "Worked with credit and ops to map the underwriting decision: which signals existed (bureau data, income, obligations) versus which were actually used.",
          "Timed the borrower-story workflow end to end — drafting, review, edits — to find where hours actually went (first drafts, overwhelmingly).",
          "Set non-negotiables for both: explainable risk decisions, and human review on every AI-generated story before publishing.",
        ],
      },
      {
        title: "The bet",
        body: [
          "For underwriting: an integrated workflow combining bureau pulls, AI-based risk scoring, and Debt-to-Income validation, enabling dynamic loan sanctioning instead of one-size-fits-all approvals. For content: a custom GPT workflow that drafts borrower stories from structured field data, with humans editing instead of writing from scratch.",
        ],
        quote:
          "The goal was never to remove people from the loop — it was to move them from typists to editors, and from rule-followers to risk thinkers.",
      },
      {
        title: "Execution",
        list: [
          "Defined the underwriting logic with credit stakeholders, then phased integration: bureau data first, scoring next, DTI validation to close the loop.",
          "Built prompt templates for the GPT workflow grounded in real field inputs, with tone and consistency guidelines baked in — quality couldn't dip just because speed rose.",
          "Measured both relentlessly: repayment performance and sanction quality on one side; drafting time, hours saved, and editorial pass rates on the other.",
        ],
      },
      {
        title: "Impact",
        metrics: [
          ["-55%", "story drafting time"],
          ["50+ hrs", "saved per month"],
          ["Dynamic", "risk-aligned sanctioning"],
        ],
        body: [
          "Underwriting now sanctions loans dynamically against real risk signals, improving repayment performance and investor transparency. The GPT pipeline cut drafting time by 55% while making published profiles more consistent — freeing the team for the work only humans can do.",
        ],
      },
      {
        title: "What I'd do differently",
        body: [
          "Version the prompts like code from day one. Early prompt tweaks lived in chat threads and were impossible to audit when output quality shifted. A simple prompt changelog fixed it — and it's now my default for every AI workflow.",
        ],
      },
    ],
  },
];

function PlaneIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 2L11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function SectionTitle({ eyebrow, title, body }) {
  return (
    <div className="section-head rv">
      <span className="eyebrow">
        <span className="dot"></span>
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
    </div>
  );
}

export default function Home() {
  const [copyNote, setCopyNote] = useState("");
  const [activeCase, setActiveCase] = useState(null);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const overlayRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    const revealItems = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("in"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", overlayOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [overlayOpen]);

  useEffect(() => {
    if (!overlayOpen || !activeCase) return;
    overlayRef.current?.querySelector(".case.active .close-btn")?.focus();
  }, [overlayOpen, activeCase]);

  async function copyEmail() {
    let copied = false;

    if (navigator.clipboard?.writeText) {
      try {
        await Promise.race([
          navigator.clipboard.writeText(email),
          new Promise((_, reject) => window.setTimeout(() => reject(new Error("Clipboard write timed out")), 500)),
        ]);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-999px";
      document.body.appendChild(textarea);
      textarea.select();
      copied = document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopyNote(copied ? "copied! talk soon ✦" : email);
    window.setTimeout(() => setCopyNote(""), 3000);
  }

  function openCase(id, trigger) {
    const overlay = overlayRef.current;
    lastTriggerRef.current = trigger || null;
    setActiveCase(id);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && trigger && overlay) {
      const rect = trigger.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const maxRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
      setOverlayOpen(true);
      overlay.scrollTop = 0;
      requestAnimationFrame(() => {
        overlay.style.transition = "clip-path .7s cubic-bezier(.2,.7,.2,1), opacity .3s";
        overlay.style.clipPath = `circle(${maxRadius}px at ${x}px ${y}px)`;
      });
      window.setTimeout(() => {
        overlay.style.clipPath = "none";
        overlay.style.transition = "opacity .3s";
      }, 750);
    } else {
      setOverlayOpen(true);
      if (overlay) overlay.scrollTop = 0;
    }
  }

  function closeCase() {
    const overlay = overlayRef.current;
    setOverlayOpen(false);
    if (overlay) overlay.style.clipPath = "none";
    lastTriggerRef.current?.focus();
  }

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape" && overlayOpen) closeCase();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [overlayOpen]);

  return (
    <>
      <nav className="nav" aria-label="Main">
        <div className="wrap">
          <a className="logo" href="#top">
            Mugdha Gaikwad
          </a>
          <div className="links">
            <a className="link" href="#about">
              About
            </a>
            <a className="link" href="#work">
              Recent Work
            </a>
            <a className="link" href="#fun">
              Beyond Work
            </a>
            <a className="cta" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-glow"></div>
        <div className="hero-glow two"></div>
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <span className="hero-status">
                <span className="pulse"></span>
                Product Manager · Mumbai · Open to opportunities
              </span>
              <h1>
                Building products that <em>matter</em>
              </h1>
              <p className="sub">
                Hi, I&apos;m Mugdha, a Product Manager based in Mumbai. I currently work on digital lending at Rang De, where I help translate complex
                requirements and user needs into products people can actually use. Having worked across cancer care and financial inclusion, I&apos;ve come to
                appreciate the role technology can play in making essential services more accessible. I like messy problems, get oddly invested in the details,
                and care a lot about what actually ships
              </p>
              <div className="hero-ctas">
                <a className="btn-grad" href="#work">
                  <span>View my work</span>
                </a>
                <a className="link-arrow" href="https://linkedin.com/in/mugdha-gaikwad" target="_blank" rel="noopener">
                  LinkedIn ↗
                </a>
              </div>
            </div>
            <div className="hero-photo">
              <div className="frame">
                <img className="cover-img rounded-28" src="/photo.jpg" alt="Mugdha Gaikwad" />
              </div>
              <div className="badge">
                <i></i>Product Manager @ Rang De
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>

      <section className="companies">
        <div className="wrap rv">
          <p className="label">Places that shaped my craft</p>
          <div className="logo-row">
            {companies.map((company) => (
              <span className="logo-chip" key={company.name}>
                <img className="logo-img" src={company.src} alt={company.alt} />
                {company.name} <small>{company.meta}</small>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="wrap">
          <SectionTitle
            eyebrow="The journey so far"
            title={
              <>
                The road to <em>fintech for impact.</em>
              </>
            }
            body="A few years in, across lending, healthtech, and one very busy campus. Here's where I've been and what I picked up along the way"
          />

          <div className="exp-grid">
            <div className="timeline rv">
              {timeline.map((item) => (
                <div className="t-item" key={`${item.when}-${item.title}`}>
                  <span className="when">{item.when}</span>
                  <h3>{item.title}</h3>
                  <span className="where">{item.where}</span>
                </div>
              ))}
            </div>

            <aside className="recog rv">
              <span className="hand-note">a few gold stars ⭐</span>
              {recognition.map((item) => (
                <div className="recog-item" key={item.title}>
                  <span className="ic">{item.icon}</span>
                  <span>
                    <b>{item.title}</b>
                    <small>{item.body}</small>
                  </span>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>

      <section className="section work-dark" id="work">
        <div className="wrap">
          <SectionTitle
            eyebrow="Recent work"
            title={
              <>
                Case studies, <em>with receipts.</em>
              </>
            }
            body="Real regulatory deadlines, real field constraints, real numbers. Hit the button for the full execution story."
          />

          <div className="work-stack">
            {workCards.map((card) => (
              <article className="work-card rv" data-c={card.code} key={card.id}>
                <span className="work-num">{card.num}</span>
                <div className="work-info">
                  <span className="work-tag">{card.tag}</span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  <button className="ship-btn" data-case={card.id} type="button" onClick={(event) => openCase(card.id, event.currentTarget)}>
                    <span className="labels">
                      <span>
                        Read more<span className="alt">Take me there ✦</span>
                      </span>
                    </span>
                    <span className="plane" aria-hidden="true">
                      <PlaneIcon />
                    </span>
                  </button>
                </div>
                <div className="work-visual">
                  <div className="orb"></div>
                  <span>{card.visual}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tools">
        <div className="wrap">
          <SectionTitle
            eyebrow="Toolbox"
            title={
              <>
                A few tools I know my <em>way around</em>
              </>
            }
          />
          <div className="tools-grid">
            {toolGroups.map((group) => (
              <div className={`tool-card ${group.tone} rv`} key={group.label}>
                <span className="lbl">
                  <i></i>
                  {group.label}
                </span>
                <div className="tool-chips">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section night" id="night">
        <div className="wrap">
          <div className="night-title rv">
            <span className="cherry">🍒</span>
            <h2>
              Fun Experiments at 2 AM
              <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8 C 40 2, 80 11, 120 6 S 180 4, 198 7" fill="none" stroke="#F0574A" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </h2>
            <p>The work day ends, but the curiosity doesn&apos;t. These are the things I tinker with on my own time</p>
          </div>
        </div>
        <div className="night-marquee" aria-label="Late-night experiments">
          <div className="night-track" id="nightTrack">
            {[...experiments, ...experiments].map((item, index) => (
              <div className={item.className ? `paper-card ${item.className}` : "paper-card"} key={`${item.title}-${index}`}>
                {!item.className.includes("clip") ? <div className="tape"></div> : null}
                <h3>{item.title}</h3>
                <span className="quote">&quot;</span>
                <p>{item.body}</p>
                <div className="pic">{item.pic}</div>
                <span className="stat">{item.stat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fun" id="fun">
        <div className="wrap">
          <div className="fan rv">
            {fanImages.map((image) => (
              <div className={`card ${image.className}`} key={image.src}>
                <img className="cover-img rounded-22 absolute-fill" src={image.src} alt={image.alt} />
              </div>
            ))}
          </div>
          <h2 className="rv">Things I do for fun</h2>
          <p className="sub rv">
            You&apos;ll usually find me crocheting, playing the ukulele, trying out new recipes, or somewhere near a good playlist. I&apos;ve always had a
            creative streak, and these hobbies are how I switch off and recharge
          </p>
          <div className="nutshell rv">
            <p>
              <strong>Life in a nutshell:</strong>
              {" product, for me, is more than shipping features — it's about creating meaning. I'm fascinated by how good products quietly shape behaviour, solve real-world problems, and make complex things feel simple."}
            </p>
            <p>What drives me is the curiosity to understand deeply, the joy of collaboration, and the challenge of building with intention.</p>
          </div>
        </div>
      </section>

      <section className="section" id="testimonials" style={{ paddingTop: "30px" }}>
        <div className="wrap">
          <SectionTitle
            eyebrow="Word on the street"
            title={
              <>
                What the people I&apos;ve <em>worked with</em> say.
              </>
            }
            body="Swap these placeholders with real quotes from your managers — short, specific ones land best."
          />
          <div className="testi-grid">
            {testimonials.map((item) => (
              <div className="testi rv" key={item.initials}>
                <span className="qmark">&quot;</span>
                <p>{item.quote}</p>
                <div className="who">
                  <span className="avatar">{item.initials}</span>
                  <span>
                    <b>{item.name}</b>
                    <small>{item.title}</small>
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="lor-strip rv">
            <p>
              📜 <b>Letters of recommendation</b> available on request — or link them right here.
            </p>
            <a className="link-arrow" href="#" title="Link your LoR PDFs here">
              View LoRs ↗
            </a>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap rv">
          <span className="eyebrow">
            <span className="dot"></span>
            Let&apos;s connect
          </span>
          <h2>
            Open to <em>good conversations.</em>
          </h2>
          <p className="sub">Hiring for a PM role, building something in fintech, or just want to talk product, compliance, or photography — reach out.</p>
          <div className="contact-ctas">
            <a className="btn-grad" href={`mailto:${email}?subject=Hello%20Mugdha`}>
              <span>Send an email</span>
              <ArrowIcon />
            </a>
            <button className="btn-outline" id="copyEmail" type="button" onClick={copyEmail}>
              Copy email
            </button>
            <a className="btn-outline" href="https://linkedin.com/in/mugdha-gaikwad" target="_blank" rel="noopener">
              LinkedIn ↗
            </a>
          </div>
          <p className="copy-note" id="copyNote" aria-live="polite">
            {copyNote}
          </p>
          <div className="contact-links">
            <a href={`mailto:${email}`}>MUGDHAGAIKWAD.2411@GMAIL.COM</a>
            <a href="#" title="Link your resume PDF here">
              RESUME ↓
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <span className="made">
            made with passion <span className="heart">♥</span>
          </span>
          <small>© 2026 MUGDHA GAIKWAD · MUMBAI, IN</small>
        </div>
      </footer>

      <div ref={overlayRef} className={`case-overlay ${overlayOpen ? "open" : ""}`} id="caseOverlay" role="dialog" aria-modal="true" aria-label="Case study">
        {caseStudies.map((caseStudy) => (
          <div className={`case ${activeCase === caseStudy.id ? "active" : ""}`} id={caseStudy.id} key={caseStudy.id}>
            <div className="case-top">
              <span className="crumb">{caseStudy.crumb}</span>
              <button className="close-btn" data-close type="button" onClick={closeCase}>
                ✕ &nbsp;Back to work
              </button>
            </div>
            <div className="wrap">
              <div className="case-hero">
                <span className="work-tag">{caseStudy.tag}</span>
                <h1>{caseStudy.title}</h1>
                <p className="sub">{caseStudy.intro}</p>
                <div className="case-facts">
                  {caseStudy.facts.map(([label, value]) => (
                    <div className="fact" key={`${caseStudy.id}-${label}`}>
                      <small>{label}</small>
                      <b>{value}</b>
                    </div>
                  ))}
                </div>
                <div className="case-img" style={{ background: caseStudy.imageBg }}>
                  <span>{caseStudy.imageLabel}</span>
                </div>
              </div>
              <div className="case-body">
                {caseStudy.sections.map((section, index) => (
                  <Fragment key={`${caseStudy.id}-${section.title}`}>
                    <h2>
                      <span className="step">{String(index + 1).padStart(2, "0")}</span>
                      {section.title}
                    </h2>
                    {section.metrics ? (
                      <div className="case-mrow">
                        {section.metrics.map(([label, value]) => (
                          <div className="m" key={`${label}-${value}`}>
                            <b>{label}</b>
                            <small>{value}</small>
                          </div>
                        ))}
                      </div>
                    ) : null}
                    {section.body?.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.list ? (
                      <ul>
                        {section.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    {section.quote ? <div className="case-quote">{section.quote}</div> : null}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
