window.PORTFOLIO_DATA = {
  owner: {
    brand: "SOURAV-40",
    name: "Sourav Ranjan Jena",
    role: "Web3, Zero-Knowledge & AI Engineer",
    location: "Bhubaneswar / Mumbai, India",
    availability: "IST (UTC+5:30) · Open to Build",
    email: "lohitmishra25@gmail.com",
    github: "https://github.com/lohit-40",
    githubHandle: "lohit-40",
    publicRepos: 34,
  },

  projects: [
    {
      slug: "eclipse-id",
      name: "EclipseID",
      category: "Zero-Knowledge & Identity",
      filterGroup: "web3",
      year: "2026",
      featured: true,
      brushColor: "#fde1fd",
      img: "assets/images/eclipseid.jpg",
      hoverImg: "assets/images/eclipseid-hover.svg",
      logo: "assets/images/logo-eclipseid.svg",
      repoUrl: "https://github.com/lohit-40/EclipseID",
      liveUrl: "https://eclipse-id.vercel.app",
      stack: ["Midnight Network", "Compact ZK", "TypeScript", "Next.js", "CI/CD"],
      summary:
        "Decentralized, privacy-preserving credential verification built on the Midnight Network using Compact smart contracts and selective disclosure.",
      context: [
        "In the current Web3 ecosystem, decentralized applications routinely force users to publicly dox themselves on-chain just to prove basic compliance—linking real identity documents directly to public wallet addresses.",
        "EclipseID was built to close this privacy gap on Midnight Network: allowing protocols to verify KYC, unique humanity, or age eligibility without ever exposing raw user data."
      ],
      solution: [
        "Engineered custom Compact zero-knowledge circuits that validate private user witnesses off-chain while publishing only minimal selective-disclosure proofs on-chain.",
        "Implemented clean verification flows for Sybil-resistant airdrops, permissioned DeFi/RWA allowlists, and cryptographic age-gating (> 18 proofs without revealing birth dates), backed by automated CI checks and a live Vercel deployment."
      ],
      metrics: [
        { label: "ZK Stack", value: "Midnight + Compact" },
        { label: "Verification", value: "Private Witness Proofs" },
        { label: "Deployment", value: "Live on Vercel" }
      ]
    },
    {
      slug: "web3-guard",
      name: "Web3 Guard",
      category: "Multi-Chain AI Security",
      filterGroup: "web3",
      year: "2026",
      featured: true,
      brushColor: "#ff5400",
      img: "assets/images/web3guard.jpg",
      hoverImg: "assets/images/web3guard-hover.svg",
      logo: "assets/images/logo-web3guard.svg",
      repoUrl: "https://github.com/lohit-40/web3-guard-stellar",
      liveUrl: "https://web3-guard-stellar-gilt.vercel.app/",
      extraLink: { label: "NPM Package", url: "https://www.npmjs.com/package/web3guard-cli" },
      stack: ["Rust / Soroban", "FastAPI", "Next.js", "Gemini AI", "Horizon SSE"],
      summary:
        "Production-ready multi-chain AI smart contract auditing & security oracle across Soroban, Solana, and EVM with immutable Stellar on-chain audit proofs.",
      context: [
        "Smart contract audits are often slow, expensive, and static—leaving teams vulnerable between releases while false positives drown out real zero-day exploits across Rust and Solidity repositories.",
        "Web3 Guard brings continuous autonomous auditing directly to developer workflows and live blockchain streams."
      ],
      solution: [
        "Built an AI vulnerability engine powered by Gemini API with contextual RAG agent memory that learns from dismissed false positives across scans.",
        "Shipped a webhook-authenticated GitHub App PR auto-fix bot, real-time Stellar Horizon SSE transaction anomaly streaming, a published NPM CLI (`web3guard-cli`), and a Soroban Rust contract that anchors every audit hash and severity score immutably on Stellar."
      ],
      metrics: [
        { label: "Chains", value: "Stellar, Solana & EVM" },
        { label: "Tooling", value: "web3guard-cli + GitHub Bot" },
        { label: "Proof Layer", value: "Soroban Rust Contract" }
      ]
    },
    {
      slug: "lexa-ai",
      name: "Lexa AI",
      category: "GenAI & LegalTech",
      filterGroup: "ai",
      year: "2026",
      featured: true,
      brushColor: "#14382c",
      img: "assets/images/lexa.jpg",
      hoverImg: "assets/images/lexa-hover.svg",
      logo: "assets/images/logo-lexa.svg",
      repoUrl: "https://github.com/lohit-40/legal-ease-ai",
      liveUrl: "https://legal-ease-ai-henna-kappa.vercel.app",
      stack: ["Strict TypeScript", "Next.js", "Gemini AI", "Google Workspace", "Jest"],
      summary:
        "GenAI-powered Legal Expert Assistant translating dense contracts into plain English, flagging legal risks, and connecting directly with Google Workspace.",
      context: [
        "Legal agreements are intentionally dense, making it difficult for everyday individuals and founders to spot hidden liabilities, unfavorable clauses, or urgent obligations before signing.",
        "Lexa was engineered to make legal understanding accessible with high-rigor strict TypeScript architecture and clear ethical guardrails."
      ],
      solution: [
        "Integrated Google Drive import, instant plain-English and multilingual translation (English, Spanish, French, Hindi), one-click export to Google Docs, and automatic Google Calendar/Meet consultation prompts when high-severity risks are detected.",
        "Added a grounded conversational Q&A assistant, local legal directory via Maps, and a persistent non-dismissible ethical boundary notice—hitting 100% across code quality, security, testing, and accessibility checks."
      ],
      metrics: [
        { label: "Codebase", value: "Strict TypeScript (Zero any)" },
        { label: "Integrations", value: "Drive, Docs, Meet, Maps" },
        { label: "Quality", value: "Tested + A11Y Compliant" }
      ]
    },
    {
      slug: "ace-marketer",
      name: "Ace Marketer",
      category: "Autonomous AI & x402",
      filterGroup: "ai",
      year: "2026",
      featured: true,
      brushColor: "#f25525",
      img: "assets/images/acemarketer.jpg",
      hoverImg: "assets/images/acemarketer-hover.svg",
      logo: "assets/images/logo-acemarketer.svg",
      repoUrl: "https://github.com/lohit-40/oobe-ace-agent",
      liveUrl: "",
      stack: ["TypeScript", "SAP Mainnet", "x402 Protocol", "Ace Data Cloud"],
      summary:
        "Fully autonomous on-chain AI marketing agent registered on Synapse Agent Protocol (SAP) Mainnet settling LLM, image, and TTS API calls via x402.",
      context: [
        "Most AI demos still rely on centralized API keys and human-in-the-loop triggers. The next wave of agentic software requires autonomous service discovery and machine-to-machine payment settlement.",
        "Built for the OOBE Protocol & Ace Data Cloud Bounty, Ace Marketer operates completely autonomously on-chain."
      ],
      solution: [
        "Registered the agent on Synapse Agent Protocol (SAP) Mainnet to discover tools dynamically and orchestrate a 4-stage marketing pipeline: Research, LLM Copywriting, Image Generation, and Speech/TTS Voiceover.",
        "Wired every external inference call through Ace Data Cloud's x402 payment facilitator and Synapse RPC, generating real context-aware crypto campaigns with zero human intervention."
      ],
      metrics: [
        { label: "Protocol", value: "SAP Mainnet + x402" },
        { label: "Modalities", value: "Chat, Image & Audio TTS" },
        { label: "Execution", value: "100% Autonomous" }
      ]
    },
    {
      slug: "civicguide-ai",
      name: "CivicGuide AI",
      category: "CivicTech & Brutalist PWA",
      filterGroup: "ai",
      year: "2026",
      featured: true,
      brushColor: "#1a54e4",
      img: "assets/images/civicguide.jpg",
      hoverImg: "assets/images/civicguide-hover.svg",
      logo: "assets/images/logo-civicguide.svg",
      repoUrl: "https://github.com/lohit-40/CIVICGUIDE-AI",
      liveUrl: "",
      stack: ["Next.js 14", "Gemini 2.5 Flash", "Playwright", "PWA", "TypeScript"],
      summary:
        "Hyper-accessible, Neo-Brutalist Progressive Web App empowering informed Indian voters with official ECI resources and Gemini 2.5 Flash.",
      context: [
        "Navigating the world's largest democratic electoral system—spanning 968M+ registered voters and 7 election phases—can feel fragmented and intimidating, especially for first-time voters.",
        "CivicGuide AI was built for the Virtual Prompt War Hackathon 2026 to turn official civic guidance into an approachable, high-contrast experience."
      ],
      solution: [
        "Crafted a Neo-Brutalist Progressive Web App in Next.js 14 pairing official Election Commission of India (ECI) workflows with non-partisan Gemini 2.5 Flash explanations and interactive knowledge checks.",
        "Verified the entire user journey with Playwright E2E regression suites and engineered the interface for 100% WCAG accessibility and offline PWA resilience."
      ],
      metrics: [
        { label: "Model", value: "Gemini 2.5 Flash" },
        { label: "Verification", value: "Playwright E2E + 100% A11Y" },
        { label: "Format", value: "Installable PWA" }
      ]
    },
    {
      slug: "ethmumbai",
      name: "ETHMumbai Maxi",
      category: "Web3 & Community Hub",
      filterGroup: "web3",
      year: "2025",
      featured: true,
      brushColor: "#8b33d6",
      img: "assets/images/ethmumbai.jpg",
      hoverImg: "assets/images/ethmumbai-hover.svg",
      logo: "assets/images/logo-ethmumbai.svg",
      repoUrl: "https://github.com/lohit-40/ethmumbai",
      liveUrl: "",
      stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express"],
      summary:
        "Gamified ETHMumbai Community Hub with multi-layer parallax Mumbai skyline, BEST bus visuals, Maxi Score checker, leaderboard, and Bus Pass tickets.",
      context: [
        "Community conferences thrive on shared culture and playful participation. ETHMumbai needed an interactive hub that captured the unmistakable energy of Mumbai's iconic BEST red buses and Ethereum builders.",
        "Designed to drive social engagement ahead of the event through wallet-linked identity and friendly leaderboard competition."
      ],
      solution: [
        "Built a smooth parallax landing experience in React + Vite featuring drifting clouds, Mumbai skyline silhouettes, and floating 3D ETH tokens.",
        "Implemented wallet and X (Twitter) handle verification via Express backend to compute custom Maxi Scores, rank participants from Verified Degen to Giga Maxi, and generate shareable custom Bus Pass tickets."
      ],
      metrics: [
        { label: "Frontend", value: "React + Vite + Tailwind" },
        { label: "Backend", value: "Node.js + Express" },
        { label: "Feature", value: "Dynamic Bus Pass Generator" }
      ]
    },
    {
      slug: "riskon",
      name: "Riskon",
      category: "DeFi & On-Browser AI",
      filterGroup: "web3",
      year: "2026",
      featured: false,
      brushColor: "#153fe3",
      img: "assets/images/riskon.svg",
      hoverImg: "assets/images/riskon-hover.svg",
      logo: "assets/images/logo-riskon.svg",
      repoUrl: "https://github.com/lohit-40/riskon",
      liveUrl: "https://riskon.vercel.app",
      stack: ["React", "On-Browser AI", "Soroban", "Stellar Testnet"],
      summary:
        "Open-source React app computing DeFi risk scores locally with on-browser AI and committing verifiable scores onto a Soroban smart contract in one click.",
      context: [
        "DeFi risk scoring usually relies on opaque off-chain APIs with zero cryptographic audit trail.",
        "Riskon runs risk inference directly inside the user's browser and anchors the result natively on Stellar's Soroban smart contract layer."
      ],
      solution: [
        "Paired client-side AI scoring models with a streamlined Soroban contract invocation flow so users can evaluate and record portfolio risk snapshots in a single transaction."
      ],
      metrics: [
        { label: "Inference", value: "On-Browser AI" },
        { label: "Settlement", value: "Soroban / Stellar Testnet" },
        { label: "Live App", value: "riskon.vercel.app" }
      ]
    },
    {
      slug: "kiit-attendance",
      name: "Kitto",
      category: "Mobile & Full-Stack",
      filterGroup: "fullstack",
      year: "2026",
      featured: false,
      brushColor: "#ff5400",
      img: "assets/images/kitto.svg",
      hoverImg: "assets/images/kitto-hover.svg",
      logo: "assets/images/logo-kitto.svg",
      repoUrl: "https://github.com/lohit-40/kiit-attendance",
      liveUrl: "",
      stack: ["React Native", "Expo", "Node.js", "Mobile UX"],
      summary:
        "Mobile-first student attendance engine with interactive calendar tracking, 75% threshold simulations, and fast daily check-ins.",
      context: [
        "Students juggle shifting timetables and strict 75% attendance thresholds without clear visibility into how a single missed class impacts each subject.",
        "Kitto turns messy university schedules into a calm, swipe-friendly mobile companion."
      ],
      solution: [
        "Built an Expo / React Native mobile app backed by a dedicated sync backend featuring day-by-day calendar views, subject health cards, and instant margin calculators."
      ],
      metrics: [
        { label: "Platform", value: "React Native + Expo" },
        { label: "Sync", value: "Dedicated Backend API" },
        { label: "Focus", value: "Zero-Friction Daily UX" }
      ]
    }
  ],

  capabilities: [
    {
      top: "Zero-Knowledge",
      bottom: "Privacy",
      desc: "Midnight Compact circuits, private witnesses, and selective disclosure proofs that verify compliance without doxxing users.",
      icon: "zk"
    },
    {
      top: "Smart",
      bottom: "Contracts",
      desc: "Production Rust/Soroban, Solana Anchor, and EVM contracts built with deterministic state and on-chain verification.",
      icon: "contracts"
    },
    {
      top: "Autonomous",
      bottom: "AI Agents",
      desc: "Multi-step LLM agents, RAG feedback loops, and SAP + x402 on-chain payment pipelines that execute end-to-end.",
      icon: "agents"
    },
    {
      top: "Security",
      bottom: "Auditing",
      desc: "Automated vulnerability hunting, GitHub PR auto-fix bots, Horizon SSE monitors, and CLI tooling for Web3 teams.",
      icon: "security"
    },
    {
      top: "Full-Stack",
      bottom: "Web3 Apps",
      desc: "Strict TypeScript, Next.js 15, React, and FastAPI architectures engineered for speed, clarity, and reliability.",
      icon: "fullstack"
    },
    {
      top: "Developer",
      bottom: "Tooling",
      desc: "NPM CLIs, VS Code extensions, Playwright E2E regression suites, and CI/CD pipelines that keep shipping effortless.",
      icon: "tooling"
    },
    {
      top: "Interactive",
      bottom: "Frontend",
      desc: "GSAP motion choreography, kinetic typography, tactile UI systems, and 100% accessible PWAs with real personality.",
      icon: "motion"
    }
  ],

  highlights: [
    {
      headline: "Privacy-first credentials without sacrificing compliance",
      author: "EclipseID · Midnight Network",
      role: "Compact ZK Circuits & Selective Disclosure",
      initials: "ZK",
      body: "Engineered private witness verification on Midnight Network so protocols can gate airdrops, KYC allowlists, and age checks cryptographically—without storing or leaking raw identity documents on-chain. Live on Vercel with automated CI."
    },
    {
      headline: "Multi-chain AI auditing anchored on Stellar Soroban",
      author: "Web3 Guard · Stellar + Solana + EVM",
      role: "Published NPM CLI + GitHub Auto-Fix Bot",
      initials: "WG",
      body: "Combined Gemini vulnerability heuristics, contextual RAG memory for false-positive suppression, real-time Stellar Horizon SSE transaction streaming, and a Soroban Rust contract anchoring every audit hash immutably."
    },
    {
      headline: "Autonomous on-chain marketing paid via x402",
      author: "Ace Marketer · OOBE & SAP Mainnet",
      role: "Research -> Copy -> Visuals -> TTS Pipeline",
      initials: "AM",
      body: "Registered an autonomous agent on Synapse Agent Protocol (SAP) Mainnet that discovers AI endpoints, generates full multi-modal campaigns, and settles every API request automatically through Ace Data Cloud's x402 facilitator."
    },
    {
      headline: "Strict TypeScript legal assistant hitting 100% eval scores",
      author: "Lexa AI · Google Workspace + Gemini",
      role: "Drive Import · Risk Analyzer · Docs Export",
      initials: "LX",
      body: "Built a zero-`any` TypeScript legal intelligence app uniting Google Drive, Docs, Translate, Maps, and Calendar/Meet scheduling with grounded document Q&A and prominent ethical boundaries."
    },
    {
      headline: "100% accessible Neo-Brutalist civic PWA tested with Playwright",
      author: "CivicGuide AI · Virtual Prompt War 2026",
      role: "Next.js 14 · Gemini 2.5 Flash · E2E Verified",
      initials: "CG",
      body: "Crafted an installable voter-education PWA grounded in official ECI workflows, combining bold high-contrast typography with full Playwright regression coverage and 100% accessibility compliance."
    }
  ],

  faqs: [
    {
      q: "What kind of engineering projects do you build?",
      a: "I focus on the intersection of Web3, zero-knowledge privacy, and autonomous AI systems—from Midnight Compact circuits and Soroban Rust contracts to Next.js interfaces, FastAPI backends, and published developer CLIs."
    },
    {
      q: "Which blockchains and protocols do you work with most?",
      a: "Primarily Stellar (Soroban / Rust), Midnight Network (Compact ZK), Solana (Anchor / Rust), and EVM chains, plus agentic protocols like Synapse Agent Protocol (SAP) and x402 micro-payments."
    },
    {
      q: "Are your portfolio projects actually live and open source?",
      a: "Yes. Every featured project on this site links straight to its GitHub repository under github.com/lohit-40, and deployed builds like EclipseID, Web3 Guard, Lexa AI, and Riskon run live on Vercel."
    },
    {
      q: "What does your day-to-day full-stack toolkit look like?",
      a: "TypeScript (strict mode), React / Next.js, Tailwind CSS, GSAP for kinetic motion, Python & FastAPI for AI/data services, Rust for on-chain contracts, and Playwright + GitHub Actions for verification."
    },
    {
      q: "How do you approach AI integration in production apps?",
      a: "Not just raw prompt wrappers. I build structured tool-calling agents, contextual RAG memory loops (like Web3 Guard's false-positive suppression), strict schema validation, and grounded context retrieval."
    },
    {
      q: "Are you open to freelance builds, hackathons, or full-time roles?",
      a: "Yes—I collaborate on high-impact Web3 & AI products, developer tools, and ambitious frontend experiences. Hit 'Let's Talk' or email lohitmishra25@gmail.com to start a conversation."
    }
  ],

  allSkills: [
    "Compact ZK", "Midnight Network", "Soroban Rust", "Solana Anchor",
    "Solidity", "TypeScript", "Next.js 15", "React / Vite",
    "React Native", "Python", "FastAPI", "Gemini AI",
    "x402 Protocol", "SAP Mainnet", "GSAP & Lenis", "Playwright E2E",
    "Docker", "GitHub Actions", "NPM CLI Tooling", "Tailwind CSS",
    "Google Workspace APIs", "Webhooks & SSE", "System Architecture", "Product UI"
  ]
};

