export const profile = {
  name: "Kodjo Achille Gley",
  handle: "achillegley",
  role: "Full-Stack, AI & Blockchain Engineer",
  location: "Ho Chi Minh City, Vietnam",
  email: "achillegley@gmail.com",
  phone: "+84 363 354 097",
  tagline:
    "I build production software across three layers most engineers only pick one of: full-stack web, applied AI, and blockchain/Web3.",
  bio: "Software engineer with a background spanning LLM-based applications, multi-agent systems and computer vision, alongside smart contracts, DeFi and NFT platforms. I run GleySoft, a Web3 development agency, and currently lead AI engineering work at RedEx Consulting. French native, fluent in English, based in Ho Chi Minh City after years building software across Togo, France and Vietnam.",
  links: {
    github: "https://github.com/achillegley",
    linkedin: "https://www.linkedin.com/in/achillegley/",
    upwork: "https://www.upwork.com/freelancers/achilleg",
    fiverr: "https://www.fiverr.com/achillegley",
    email: "mailto:achillegley@gmail.com",
  },
};

export const skillGroups = [
  {
    label: "Languages & Frameworks",
    items: ["Python", "TypeScript / JavaScript", "React", "Vue", "Node.js", "Django"],
  },
  {
    label: "Backend & Infrastructure",
    items: ["FastAPI", "Docker", "Redis", "BullMQ", "PostgreSQL", "MySQL", "Firebase", "SQLite"],
  },
  {
    label: "Blockchain",
    items: [
      "Solidity",
      "Hardhat",
      "Truffle",
      "Foundry",
      "Brownie",
      "OpenZeppelin",
      "Wagmi",
      "Viem",
      "The Graph",
      "IPFS",
      "Web3Auth",
      "ERC-20 / 721 / 1155 / 4337",
    ],
  },
  {
    label: "AI & Automation",
    items: ["LLM integration (OpenAI, Claude)", "n8n", "Computer vision (OpenCV, TensorFlow)", "Vector DBs / RAG"],
  },
  {
    label: "Testing & QA",
    items: ["Playwright", "Cypress", "Synpress", "Vitest"],
  },
  {
    label: "Earlier stack",
    items: ["PHP", "Symfony 4", "Laravel", "Doctrine 2", "Bootstrap"],
  },
];

export type ExperienceEntry = {
  role: string;
  org: string;
  orgUrl?: string;
  period: string;
  location: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "AI Principal Associate Engineer Level 2",
    org: "RedEx Consulting",
    orgUrl: "https://redexconsulting.com/",
    period: "Dec 2025 — Present",
    location: "Remote",
    bullets: [
      "AI consulting and digital transformation firm delivering agentic AI, automated workflows and custom platforms for manufacturing, construction and energy clients across the US, Japan, France and Singapore.",
      "Working within the delivery team on agentic orchestration and AI system integration, taking client engagements from proof-of-concept to production.",
    ],
  },
  {
    role: "Freelance Blockchain Developer",
    org: "Upwork · client: Global and Cityzen",
    period: "Mar 2024 — Present",
    location: "Remote",
    bullets: [
      "Upgraded existing projects to integrate DApps, token payments and NFT marketplace features.",
      "Developed and deployed smart contracts for NFT-based digital assets.",
      "Wrote end-to-end tests with Synpress, Cypress and Playwright.",
    ],
  },
  {
    role: "Software Engineer (Python & Blockchain)",
    org: "VietSoftware International",
    period: "Feb 2023 — Dec 2025",
    location: "Vietnam",
    bullets: [
      "Led development of VSII Token (ERC-20), integrating Web3 and API interactions.",
      "Built Web3 applications and smart contracts for secure, scalable DeFi.",
      "Built Gentfix, an AI-powered sports analytics platform combining blockchain and machine learning.",
    ],
  },
  {
    role: "Blockchain Developer (Freelance)",
    org: "Self-employed",
    period: "Sep 2022 — Dec 2022",
    location: "Remote",
    bullets: [
      "Developed multiple Web3 and DeFi projects, including ERC-20 tokens and NFT platforms.",
      "Built NFT minting DApps, ensuring security through smart contract audits.",
    ],
  },
  {
    role: "Fullstack Web Developer",
    org: "DAABTECH & SUNU Assurance",
    period: "Mar 2019 — Apr 2022",
    location: "Togo",
    bullets: [
      "Developed internal applications for finance and insurance using Python, PHP, React and APIs.",
      "Implemented UML-based architecture and database management with Doctrine 2.",
    ],
  },
];

export type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  links?: { label: string; url: string }[];
};

export const flagshipProjects: Project[] = [
  {
    name: "CNC Portal",
    tagline: "Decentralized recognition & governance for open-source contributors",
    description:
      "A decentralized system for recognizing and rewarding micro-contributions in open-source projects, with escrow, vesting and advertisement smart contracts, transparent/non-transparent proxy contracts, and custom The Graph indexing.",
    stack: ["Solidity", "Hardhat", "Viem", "Vue.js", "Wagmi", "The Graph", "Playwright", "Synpress", "Vitest"],
    links: [
      { label: "Live site", url: "https://cncportal.io/" },
    ],
  },
  {
    name: "AMETASE",
    tagline: "Multi-agent AI research platform with on-chain payments",
    description:
      "A multi-agent research platform powered by blockchain, focused on secure payment flows and decentralized identity for AI agents. Built escrow and AI agent registry smart contracts with auto-generated identities, an ERC-20 payment token, Web3Auth + SmartAccount wallet management, and a Redis/BullMQ job scheduler.",
    stack: ["React", "TypeScript", "Solidity", "Node.js", "Web3Auth", "SmartAccount", "Redis", "Docker"],
  },
  {
    name: "mcp-dapp-e2e",
    tagline: "AI-agent-driven E2E testing for wallet-connected dApps, without MetaMask",
    description:
      "Removes the MetaMask extension from dApp testing: test builds use a fake wallet connector backed by a local signer, so Playwright or an AI agent driving a browser through Playwright MCP can log in, sign and send transactions like a human QA tester. Includes a methodology for agent-driven exploratory QA that produces reusable test scripts and a bug log.",
    stack: ["TypeScript", "Playwright MCP", "wagmi", "viem", "EIP-1193", "Hardhat / Anvil"],
    links: [{ label: "GitHub", url: "https://github.com/achillegley/mcp-dapp-e2e" }],
  },
  {
    name: "Mini Agent Orchestrator",
    tagline: "DAG workflow orchestrator with agent routing and fault tolerance",
    description:
      "A lightweight workflow orchestrator: DAG-based task execution defined in YAML, agent routing by capability, health and load, and fault-tolerant recovery with retries and a dead letter queue.",
    stack: ["Python", "FastAPI", "Celery", "Redis"],
    links: [{ label: "GitHub", url: "https://github.com/achillegley/mini_agent_orchestrator" }],
  },
  {
    name: "VSII Token",
    tagline: "ERC-20 utility token as a Web2-integrable payment gate",
    description:
      "A utility token for VietSoftware International's services, letting holders access services and trade on the open market. The core idea: an API endpoint that any existing Web2 product can drop in as a token payment gate.",
    stack: ["Brownie", "web3.py", "Solidity", "OpenZeppelin ERC-20", "FastAPI", "React", "TypeScript", "MetaMask"],
  },
  {
    name: "Wonaticket — NFT Event Ticketing",
    tagline: "Fraud-proof NFT tickets with a mobile scanning app",
    description:
      "Unique NFT tickets for event organizers with a trustable checking process to prevent fraud and protect attendee confidentiality. Includes a Web3 DApp, an API, a Flutter mobile app for scanning, and a smart contract deployed on Klaytn.",
    stack: ["React", "TypeScript", "Solidity (OpenZeppelin ERC-721)", "Hardhat", "Ethers.js", "Flutter", "FastAPI", "Alchemy SDK", "IPFS", "Infura"],
    links: [
      { label: "GitHub", url: "https://github.com/achillegley/alchemy_event_ticket_nft" },
      { label: "Live demo", url: "https://achillegley.github.io/alchemy_event_ticket_nft/" },
    ],
  },
  {
    name: "ChainList",
    tagline: "Web3 marketplace for buying and selling with ETH",
    description:
      "A decentralized marketplace where users list, buy and sell articles paying in Ethereum — built as a final project from Alchemy's 'Getting Started with Web3' course.",
    stack: ["Solidity", "Truffle", "React", "Goerli Testnet"],
    links: [
      { label: "GitHub", url: "https://github.com/achillegley/chainlist-truffle5" },
      { label: "Live demo", url: "https://achillegley.github.io/chainlist-truffle5/" },
    ],
  },
  {
    name: "Gentfix",
    tagline: "AI-powered sports analytics platform",
    description:
      "Computer vision models for golf ball & club detection and swing motion analysis, served through FastAPI endpoints as JSON for front-end integration, plus LLM-driven personalized insights.",
    stack: ["Python", "FastAPI", "OpenCV", "TensorFlow", "Docker", "AWS", "OpenAI", "Claude"],
  },
  {
    name: "Kaiva",
    tagline: "AI tutoring platform with RAG-style workflows",
    description:
      "Conversational tutoring and personalized content delivery via LLM APIs, with intelligent workflows built on n8n, embeddings and vector search.",
    stack: ["Python", "n8n", "FastAPI", "Redis", "Vector DBs", "OpenAI", "Claude"],
  },
];

export type WebProject = {
  name: string;
  period: string;
  client: string;
  description: string;
  stack: string[];
  url?: string;
};

export const earlierWebProjects: WebProject[] = [
  {
    name: "NIKIO E-Learning",
    period: "2021",
    client: "NIKIO",
    description:
      "A platform connecting students to digital school resources: an exam bank with corrections, matching between tutors and students, and virtual study groups.",
    stack: ["Symfony 4", "Bootstrap", "AJAX", "jQuery"],
  },
  {
    name: "Cheque Management",
    period: "2021",
    client: "SUNU Santé",
    description:
      "Internal application solving duplicate cheque numbers and manual entry errors — manages users, service providers and cheques in one system.",
    stack: ["Laravel", "Vue.js"],
  },
  {
    name: "Asky Manuals",
    period: "2021",
    client: "Asky Airlines",
    description:
      "Digital flight-manual platform reducing production, storage and distribution costs versus paper manuals — competitor to Jeppesen Aviator. Real-time document updates for pilots, offline consultation, navigation history, and dark mode for in-flight readability.",
    stack: ["Symfony 4", "Bootstrap", "jQuery", "AJAX"],
  },
  {
    name: "Axe-s",
    period: "Jun 2021 — Apr 2022",
    client: "DAABTECH",
    description:
      "Marketplace connecting service providers with customers: price proposals, offer selection, quote simulation, and quote upload/download.",
    stack: ["Symfony", "AJAX", "jQuery", "Bootstrap"],
  },
  {
    name: "Avorsime",
    period: "2021",
    client: "Avorsime",
    description:
      "Virtual marketplace for selling pagnes (wax fabric). Laravel API backend with Doctrine ORM, user-facing views in Next.js, an admin backoffice in Vue.js, deployed on Hostinger.",
    stack: ["Laravel", "Next.js", "Vue.js"],
  },
  {
    name: "Mobile Money Transfer",
    period: "Nov 2021",
    client: "Independent",
    description:
      "Money transfer between Togo's two mobile money networks, Moov (Flooz) and Togocom (TMoney), with status tracking on every transfer. API documented and deployed on Heroku.",
    stack: ["Laravel"],
  },
];

export const education = [
  {
    degree: "Master 2, Computer Science — Digital Content Engineering in Business",
    org: "Université La Rochelle, France",
    period: "2022 — 2023",
  },
  {
    degree: "Master, Intelligent Systems and Multimedia",
    org: "Vietnam National University, Hanoi",
    period: "2021 — 2023",
  },
  {
    degree: "Bachelor, Software Engineering",
    org: "Université de Lomé, Togo",
    period: "2015 — 2019",
  },
];

export const certifications = [
  { name: "DeFi Talents Program", org: "Frankfurt School of Finance and Management", period: "2024 — 2025" },
  { name: "AI Agent n8n Course, Level 2", org: "n8n", period: "Mar 2025" },
  { name: "Alchemy Ethereum Developer Bootcamp", org: "Alchemy University", period: "2023" },
  { name: "Getting Started with Web3 Development", org: "Udemy", period: "2023" },
  { name: "Smart Contract Certification (DAML)", org: "Digital Asset", period: "2022" },
];
