export const meta = {
  name: 'Rafael Boceanu',
  role: 'Software Engineer',
  tagline:
    `Software engineer across game development, web, and cloud · C++, Unreal Engine 5, React/TypeScript, Go/AWS`,
  location: 'UK',
  available: true,
  email: 'mailto:rafaelboceanu@gmail.com',
}

export const stats = [
  { num: '40%', label: 'Manual processes automated · Haas F1 Team' },
  { num: 'MSc',  label: 'Games Dev · Distinction' },
  { num: '3+',   label: 'Live apps deployed · React/Go/Python' },
]

export const about = {
  paragraphs: [
    "I'm a software engineer with an MSc in Computer Games Development (Distinction) from Manchester Metropolitan University and a BSc in IT Management for Business from Loughborough University.",
    "My work spans both game development and web engineering. I've worked on Unreal Engine 5 games at Active Fungus Studios and INFINITY27, worked with real-time data systems during my internship at the Haas F1 Team, and built a live travel app (Bocora) currently deployed as a PWA.",
    "Previously I've worked in cloud and enterprise roles at Barclays UK (Go/AWS) and Oracle, which gives me a grounding in professional engineering culture that most games-track developers don't have.",
    "I'm open to roles across game studios (C++/UE5) and software engineering teams (TypeScript/React), and I bring the same rigour to both.",
  ],
  stack: [
    {
      label: 'Game dev',
      variant: 'green' as const,
      tags: ['C++', 'Unreal Engine 5', 'C#', 'Unity', 'Blueprint'],
    },
    {
      label: 'Web',
      variant: 'blue' as const,
      tags: ['TypeScript', 'React', 'Vite', 'Tailwind', 'Node.js'],
    },
    {
      label: 'Infrastructure & tools',
      variant: 'gray' as const,
      tags: ['AWS', 'Go', 'Git', 'Agile', 'Android TWA'],
    },
    {
      label: 'Education',
      variant: 'green' as const,
      tags: ['MSc Computer Games Dev (Distinction), Manchester Metropolitan University', 'BSc ITMB, Loughborough University'],
    },
  ],
}

export type TagVariant = 'green' | 'blue' | 'gray'

export interface ExperienceItem {
  date: string
  role: string
  company: string
  description: string
  tags: { label: string; variant: TagVariant }[]
}

export const experience: ExperienceItem[] = [
  {
    date: 'Sep 2025 - Nov 2025',
    role: 'Junior Software Developer (Contract)',
    company: 'Smedley Group Advanced Technology',
    description:
      `• Designed and delivered real-time visualisation and data tools in C#, Python, and TypeScript, covering the full cycle from scoping requirements and prototyping through to production deployment. 
       • Collaborated with engineering stakeholders across disciplines to ensure tools met operational requirements, communicating findings and progress clearly throughout.`,
    tags: [
      { label: 'C#', variant: 'green' },
      { label: 'Python', variant: 'blue' },
      { label: 'TypeScript', variant: 'blue' },
      { label: 'Real-time systems', variant: 'gray' },      
      { label: 'Motorsport', variant: 'gray' },
    ],
  },
  {
    date: 'Mar 2025 - May 2025',
    role: 'Interactive Real-Time 3D Developer (Contract)',
    company: 'INFINITY27',
    description:
     `• Integrated and refined gameplay prototypes in Unreal Engine 5, working directly in an existing production codebase on a proprietary title.
      • Delivered production-ready features remotely within a creative cross-discipline team, participating in feedback and testing sessions to improve quality and workflow.
      • Applied strong C++ and Blueprint skills to gameplay systems, including character mechanics, working to engine performance constraints.`,
    tags: [
      { label: 'C++', variant: 'green' },
      { label: 'Blueprints', variant: 'green' },
      { label: 'UE5', variant: 'gray' },
    ]
  },  
  {
    date: 'Jul 2023 - Jun 2024',
    role: 'IT Support Intern',
    company: 'Haas F1 Team',
    description:
      `• Automated IT and data operations workflows with PowerShell and Power Automate, reducing manual processes by 40%.
       • Supported mission-critical systems used in race-day operations, ensuring infrastructure reliability and performance at scale.
       • Worked daily with mission-critical, real-time systems supporting race operations`,
    tags: [
      { label: 'PowerShell', variant: 'blue' },
      { label: 'Power Automate', variant: 'blue' },
      { label: 'Real-time systems', variant: 'gray' },
      { label: 'Motorsport', variant: 'gray' },
    ],
  },
  {
    date: 'Feb 2023 - May 2023',
    role: 'Unity MR Programmer',
    company: 'University of Manchester',
    description:
      `• Built a modular mixed-reality simulation in Unity (C#) for a live academic showcase, covering gameplay logic, UI and interactive experience design end-to-end.`,
    tags: [
      { label: 'C#', variant: 'green' },
      { label: 'Unity', variant: 'green' },
      { label: 'Mixed Reality', variant: 'gray' },
    ]
  },
  {

    date: 'Oct 2022 - Feb 2023',
    role: 'Game Developer',
    company: 'Active Fungus Studios',
    description:
      `• Developed gameplay features in Unreal Engine using C++ and Blueprints: camera systems, puzzle mini-games, and character controls.
       • Participated in code review, discussed implementation approaches with the team, and iterated on solutions under tight deadlines in a remote agile environment.
       • Investigated and resolved bugs across existing gameplay systems, communicating findings clearly with leads and implementing targeted fixes.`,
    tags: [
      { label: 'C++', variant: 'green' },
      { label: 'Blueprints', variant: 'green' },
      { label: 'UE5', variant: 'green' },
      { label: 'Agile', variant: 'gray' },
    ],
  },
  {
    date: 'Aug 2021 - Sep 2022',
    role: 'Cloud Developer',
    company: 'Barclays',
    description:
      `• Proactively learned Golang from scratch to deliver production systems on AWS, which gave me a real appreciation for picking up new languages quickly and working with senior engineers in a fast-paced Agile team.
       • Developed solid grounding in code quality, design patterns and task management practices while shipping customer-facing features on schedule.`,
    tags: [
      { label: 'Go', variant: 'blue' },
      { label: 'AWS', variant: 'blue' },
      { label: 'Enterprise', variant: 'gray' },
    ],
  },
  {
    date: 'Jul 2019 - Jul 2020',
    role: 'Cloud Solutions Architect',
    company: 'Oracle',
    description:
      `• Supported the design and delivery of cloud-based solutions for public sector clients
       • Contributed to system architecture design, requirements analysis, and solution implementation
       • Delivered technical presentations and workshops, improving stakeholder understanding of complex systems
       • Gained exposure to large-scale enterprise systems and infrastructure design`,
    tags: [
      { label: 'Cloud', variant: 'gray' },
      { label: 'Enterprise pre-sales', variant: 'gray' },
    ],
  },
]

export interface Project {
  label: string
  title: string
  description: string
  tags: { label: string; variant: TagVariant }[]
  category: 'game' | 'app'
  href?: string
  featured?: boolean
  featuredExtra?: string
  liveUrl?: string
  badge?: string
  youtubeId?: string
}

export const projects: Project[] = [
  {
    label: 'React · TypeScript · Vite · PWA',
    title: 'Bocora',
    category: 'app',
    description:
      'A travel budget and trip-tracking PWA built with React, TypeScript, and Vite. Deployed as a PWA web app. Features multi-currency expense tracking, SVG charts, REST Countries API integration.',
    tags: [
      { label: 'React', variant: 'blue' },
      { label: 'TypeScript', variant: 'blue' },
      { label: 'Vite', variant: 'blue' },
      { label: 'Android TWA', variant: 'gray' },
    ],
    featured: true,
    badge: 'Live',
    featuredExtra:
      'Built solo end to end. Offline-first PWA architecture, every component written from scratch, then packaged for Android as a TWA via Bubblewrap. Handles multi-currency expense tracking with live conversion, SVG-rendered spending charts, and REST Countries integration for per-country context. Born from a need I hit while travelling myself.',
    liveUrl: 'https://bocora.vercel.app',
    href: 'https://github.com/RafaelBoceanu/bocora-budget-tracker',
  },
  {
    label: 'React · TypeScript · Vite · Python',
    title: 'F1 Telemetry Dashboard',
    category: 'app',
    description:
      'Interactive F1 race telemetry visualiser built out of passion for F1 and real-time data systems. The idea came from my previous roles in motorsport and was born out of a desire to visualise and interact with the rich telemetry data generated during F1 races.',
    tags: [
      { label: 'React', variant: 'blue' },
      { label: 'TypeScript', variant: 'blue' },
      { label: 'Vite', variant: 'blue' },
      { label: 'Python', variant: 'blue' },
    ],
    featured: true,
    badge: 'Live',
    featuredExtra:
      'I developed this small project from scratch with React, TypeScript and Python (FastAPI, FastF1). It consumes live data from the FastF1 API, which provides real-time telemetry and session data, and visualises it in an interactive dashboard. The project is currently deployed as a live web app.',
    liveUrl: 'https://f1-telemetry-sigma.vercel.app',
    href: 'https://github.com/RafaelBoceanu/f1-telemetry',
  },
  {
    label: 'Next.js · React · TypeScript',
    title: 'Atlas in your Pocket',
    category: 'app',
    description:
      'An interactive world atlas that lets users explore countries, view details, and navigate across borders through a responsive map interface.',
    tags: [
      { label: 'Next.js', variant: 'blue' },
      { label: 'React', variant: 'blue' },
      { label: 'TypeScript', variant: 'blue' },
      { label: 'Leaflet', variant: 'green' },
      { label: 'Zustand', variant: 'green' },
      { label: 'GeoJSON', variant: 'green' },
      { label: 'REST API', variant: 'gray' },
    ],
    featured: true,
    badge: 'Live',
    featuredExtra:
      'Built with Next.js (App Router) and React, TypeScript throughout, with Leaflet and GeoJSON for the mapping layer, REST Countries for the data, and Zustand holding state. The piece I am proudest of is the bidirectional sync between the map and the UI: click a country or click its panel entry and both stay in lockstep, without a re-render storm.',
    liveUrl: 'https://atlas-in-your-pocket.vercel.app',
    href: 'https://github.com/RafaelBoceanu/pocket-atlas',
  },
  {
    label: 'Python · FastAPI · FastF1 · XGBoost · React · TypeScript',
    title: 'Pit Wall: F1 Strategy Tool',
    category: 'app',
    description:
      'A strategy tool that drafts a pit plan for any circuit from its historical race data. Where the prediction model asks who will win, this asks how to win: it fits tyre degradation curves from real timing data, then brute-forces and ranks every legal stint plan the way a pit wall would',
    tags: [
      { label: 'Python', variant: 'blue' },
      { label: 'React', variant: 'blue' },
      { label: 'TypeScript', variant: 'blue' },
      { label: 'FastAPI', variant: 'green' },
      { label: 'FastF1', variant: 'green' },
      { label: 'XGBoost', variant: 'green'},
    ],
    featured: true,
    badge: 'Open Source',
    featuredExtra:
      'Pulls multiple editions of a Grand Prix via FastF1, fits per-compound degradation curves, and extracts pit loss and safety-car frequency from real timing data. Ranks every legal stint plan against constraints derived from what teams actually run at that circuit, with a stop-risk penalty so extra stops must earn their place. Flags compounds with data too thin to model reliably rather than presenting a confident wrong number, and cross-checks each plan against historical practice with an XGBoost validation layer.',
    href: 'https://github.com/RafaelBoceanu/f1-pit-strategy',
  },
  {
    label: 'Python · scikit-learn · XGBoost · pandas',
    title: 'F1 Race Prediction Model',
    category: 'app',
    description:
      'A machine learning system that predicts Formula 1 race outcomes using historical data from 2015-2026. Built out of the same passion for F1 and data that drove the telemetry dashboard, this project focuses on feature engineering and model comparison rather than visualisation',
    tags: [
      { label: 'Python', variant: 'blue' },
      { label: 'scikit-learn', variant: 'green' },
      { label: 'XGBoost', variant: 'green' },
      { label: 'pandas', variant: 'green' },
      { label: 'Jupyter', variant: 'gray' },
    ],
    featured: true,
    badge: 'Open Source',
    featuredExtra:
      'Fetches and engineers 10 predictive features per driver per race (rolling form, reliability, circuit history, constructor strength) from a custom data pipeline built on f1api.dev. Trains and compares Logistic Regression, Random Forest, Gradient Boosting, and XGBoost models, selecting the best performer for each prediction target.',
    href: 'https://github.com/RafaelBoceanu/f1-race-prediction',
  },
  {
    label: 'C++ · React · TypeScript · Stockfish',
    title: 'Chess Trainer',
    category: 'app',
    description:
      'A chess training tool built around a C++ rules engine I wrote from scratch, with legal move generation, check and checkmate detection, and full game-state handling, wired to Stockfish over the UCI protocol for analysis. A React/TypeScript review panel walks you back through a game move by move, so you can see where a line went wrong rather than just being handed an eval.',
    tags: [
      { label: 'C++', variant: 'green' },
      { label: 'React', variant: 'blue' },
      { label: 'TypeScript', variant: 'blue' },
      { label: 'Stockfish', variant: 'green' },
      { label: 'UCI', variant: 'gray' },
    ],
    featured: true,
    badge: 'Open Source',
    featuredExtra:
      'The rules engine is mine end to end rather than a library drop-in, which meant owning the edge cases most engines hide: castling rights, en passant, and promotion all handled explicitly. Stockfish runs over UCI, and its analysis is translated into per-move feedback in the review panel. The hardest part was that review layer, reconciling my engine\'s game state with Stockfish\'s evaluation at every ply so the walkthrough stays accurate as you step backward and forward through a game.',
    href: 'https://github.com/RafaelBoceanu/chess-trainer',
  },
  {
    label: 'Unreal Engine 5 · C++',
    title: 'Dungeon Thief',
    category: 'game',
    description:
      'Physics-based puzzle game with pick-up and weight mechanics.',
    tags: [
      { label: 'C++', variant: 'green' },
      { label: 'UE5', variant: 'green' },
    ],
    href: 'https://github.com/RafaelBoceanu/dungeon-thief',
    youtubeId: '9Y25jIaFYTw',
  },
  {
    label: 'Unity · C#',
    title: 'The Deserter',
    category: 'game',
    description:
      'Third-person shooter built from scratch for my BSc Final Year Project. Full game loop, enemy AI, and combat system.',
    tags: [
      { label: 'C#', variant: 'green' },
      { label: 'Unity', variant: 'green' },
    ],
    href: 'https://github.com/RafaelBoceanu/the-deserter',
    youtubeId: 'dSp0RiyjPpg',
  },
  {
    label: 'Unity · C#',
    title: 'The Light Within',
    category: 'game',
    description:
      'Unique game concept built around encouranging kindness and empathy. The player controls a light trapped inside a dark labyrinth. The light can\'t survive on its own and needs to be nurtured by the player\'s kindness, which is expressed through interactions with the NPCs.',
    tags: [
      { label: 'C#', variant: 'green' },
      { label: 'Unity', variant: 'green' },
    ],
    href: 'https://github.com/RafaelBoceanu/the-light-within',
    youtubeId: 'c1qARqYqaRc',
  },
  {
    label: 'Unreal Engine 5 · C++',
    title: 'Homeship',
    category: 'game',
    description:
      'Space-themed game project developed in UE5. Focused on third-person projectile shooting, ragdoll, and enemy patrolling mechanics.',
    tags: [
      { label: 'C++', variant: 'green' },
      { label: 'UE5', variant: 'green' },
    ],
    href: 'https://github.com/RafaelBoceanu/homeship',
    youtubeId: 'ba_Wq4IJS-M',
  },
  {
    label: 'Unreal Engine 5 · C++',
    title: 'Up in the Sky',
    category: 'game',
    description:
      'UE5 project focused on rotation mechanics and third-person character control.',
    tags: [
      { label: 'C++', variant: 'green' },
      { label: 'UE5', variant: 'green' },
    ],
    href: 'https://github.com/RafaelBoceanu/up-in-the-sky',
    youtubeId: 'SZN9yEwtW08',
  },  
  {
    label: 'Unity · C#',
    title: 'Hoopaholics',
    category: 'game',
    description:
      'Basketball arcade game with escalating difficulty.',
    tags: [
      { label: 'C#', variant: 'green' },
      { label: 'Unity', variant: 'green' },
    ],
    href: 'https://github.com/RafaelBoceanu/hoopaholics',
    youtubeId: 'AifaRMMdAQQ',
  },
  {
    label: 'Unity · C#',
    title: 'Lone Gun',
    category: 'game',
    description:
      'Prototype developed for the AI and Games Jam 2022. Top-down shooter with a focus on AI enemy system. Based on different states (patrol, chase, cover, retreat etc.), it makes the best decision for a given situation considering each enemy\'s stats',
    tags: [
      { label: 'C#', variant: 'green' },
      { label: 'Unity', variant: 'green' },
    ],
    href: 'https://github.com/RafaelBoceanu/lone-gun',
    youtubeId: 'iS_7OQftITc',
  },
  {
    label: 'Unreal Engine 5 · C++',
    title: 'Turret Destroyer',
    category: 'game',
    description:
      'Small game focusing on projectile shooting mechanics and visual effects.',
    tags: [
      { label: 'C++', variant: 'green' },
      { label: 'UE5', variant: 'green' },
    ],
    href: 'https://github.com/RafaelBoceanu/turret-destroyer',
    youtubeId: 'iAoS4cjSh3M',
  },
  {
    label: 'Unity · C#',
    title: 'FlyBee',
    category: 'game',
    description:
      'My first mobile game project. Simple  Flappy Bird-style game developed from scratch, including endless procedural level generation and physics system.',
    tags: [
      { label: 'C#', variant: 'green' },
      { label: 'Unity', variant: 'green' },
    ],
    href: 'https://github.com/RafaelBoceanu/flybee',
    youtubeId: 'WOcqqqAOBlE',
  },
  {
    label: 'Unity · C#',
    title: 'Sizemorphosis',
    category: 'game',
    description:
      '"Sizemorphosis" is all about strategising your approach so your size fits the level best. Use the mouse scroll wheel to change the player\'s size.',
    tags: [
      { label: 'C#', variant: 'green' },
      { label: 'Unity', variant: 'green' },
    ],
    href: 'https://github.com/RafaelBoceanu/sizemorphosis',
    youtubeId: 'dI2iQKUgYBM',
  },
]

export interface CertBadge {
  type: 'credly'
  id: string
}

export interface Certificate {
  title: string
  issuer: string
  date: string
  href: string
  tags: { label: string; variant: TagVariant }[]
  badge?: CertBadge
}

export const certificates: Certificate[] = [
  {
    title: 'Microsoft Certified: Azure AI Fundamentals',
    issuer: 'Microsoft',
    date: 'Aug 2026',
    href: 'https://learn.microsoft.com/en-gb/users/rafaelboceanu/credentials/certification/azure-ai-fundamentals?tab=credentials-tab',
    tags: [
      { label: 'Artificial Intelligence (AI)', variant: 'blue' },
      { label: 'Microsoft Azure', variant: 'blue' },
      { label: 'Azure AI Foundry', variant: 'blue' },
      { label: 'Generative AI', variant: 'blue' },
      { label: 'Natural Language Processing (NLP)', variant: 'blue' },
      { label: 'Computer Vision', variant: 'blue' },
      { label: 'AI Applications', variant: 'gray' },
      { label: 'AI Capabilities', variant: 'gray' },
      { label: 'AI Ethics', variant: 'gray' },
    ],
  },
  {
    title: 'AI Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'Aug 2026',
    href: 'https://www.credly.com/earner/earned/badge/c8ae7f2f-c2d2-4d34-8a01-7880deda46a3',
    badge: { type: 'credly', id: 'c8ae7f2f-c2d2-4d34-8a01-7880deda46a3' },
    tags: [
      { label: 'Artificial Intelligence (AI)', variant: 'blue' },
      { label: 'Machine Learning', variant: 'blue' },
      { label: 'Deep Learning', variant: 'blue' },
      { label: 'Artificial Neural Networks', variant: 'blue' },
      { label: 'Natural Language Processing (NLP)', variant: 'blue' },
      { label: 'Computer Vision', variant: 'blue' },
      { label: 'AI Applications', variant: 'gray' },
      { label: 'AI Capabilities', variant: 'gray' },
      { label: 'AI Ethics', variant: 'gray' },
      { label: 'Chatbots', variant: 'gray' },
      { label: 'Watson Studio', variant: 'gray' },
    ],
  },
  {
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic Education',
    date: 'May 2026',
    href: 'https://verify.skilljar.com/c/nnotjj9k6vf8',
    tags: [
      {label: 'Generative AI', variant: 'blue'},
      {label: 'Prompt Engineering', variant: 'blue'},
      {label: 'AI Ethics', variant: 'blue'},
      {label: 'Artificial Intelligence (AI)', variant: 'gray'},
      {label: 'Human-AI Collaboration', variant: 'gray'},
    ],
  },
  {
    title: 'Building with the Claude API',
    issuer: 'Anthropic Education',
    date: 'May 2026',
    href: 'https://verify.skilljar.com/c/myqu8gs5zvpw',
    tags: [
      {label: 'Python', variant: 'blue'},
      {label: 'Anthropic Claude', variant: 'blue'},
      {label: 'Model Context Protocol (MCP)', variant: 'blue'},
      {label: 'Retrieval-Augmented Generation (RAG)', variant: 'blue'},
      {label: 'Prompt Engineering', variant: 'gray'},
      {label: 'AI Agent Architecture', variant: 'gray'},
    ],
  },
  {
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'Aug 2026',
    href: 'https://www.credly.com/badges/541751ff-0cff-4671-9613-2a652fecca17/public_url',
    badge: { type: 'credly', id: '541751ff-0cff-4671-9613-2a652fecca17' },
    tags: [
      { label: 'Data Analytics', variant: 'blue' },
      { label: 'Data Architecture', variant: 'blue' },
      { label: 'Relational Databases', variant: 'blue' },
      { label: 'Microsoft Excel', variant: 'green' },
      { label: 'SQL', variant: 'green' },
      { label: 'Tableau', variant: 'green' },
    ],
  },
  {
    title: 'Interactive Real-Time 3D (iRT3D)',
    issuer: 'INFINITY27 · UK Government Skills Bootcamp',
    date: 'Mar 2025',
    href: 'https://www.linkedin.com/in/rafael-boceanu/overlay/Certifications/1804364481/treasury/?profileId=ACoAACR8dgEB5P2F6ogj9ZDgOMcOjMZxMX2dXEM',
    tags: [
      {label: 'UE5', variant: 'green'},
      {label: 'C++', variant: 'green'},
      {label: 'Real-Time 3D', variant: 'gray'},
    ],
  },
  {
    title: 'Unreal Engine 5 C++ Developer: Learn C++ & Make Video Games',
    issuer: 'Udemy',
    date: 'Apr 2023',
    href: 'https://www.udemy.com/certificate/UC-4dbbaac7-fb7c-4638-be09-66075a1bdd18/',
    tags: [
      { label: 'UE5', variant: 'green' },
      { label: 'C++', variant: 'green' },
    ],
  },
  {
    title: 'Unity Certified User: Programmer',
    issuer: 'Unity Technologies',
    date: 'Apr 2023',
    href: 'https://www.credly.com/badges/50975afe-e58c-4c92-8c5e-3805a1dda9ca',
    badge: { type: 'credly', id: '50975afe-e58c-4c92-8c5e-3805a1dda9ca' },
    tags: [
      { label: 'Unity', variant: 'green' },
      { label: 'C#', variant: 'green' },
    ],
  },
]

export const links = {
  linkedin: 'https://www.linkedin.com/in/rafael-boceanu/',
  github:   'https://github.com/RafaelBoceanu',
  itch:     'https://cheesyhills.itch.io',
  bocora:   'https://bocora.vercel.app',
}
