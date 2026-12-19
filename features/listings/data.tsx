export type ListingLink = {
  label: string;
  url: string;
};

export type ListingImageKey = "placeholder";

export type JobListing = {
  id: string;
  title: string;
  websiteUrl: string;
  description: string;
  imageKey?: ListingImageKey;
  tags?: string[];
  extraLinks?: ListingLink[];
};

/** Tag rules:
- No country tags (France, Germany, etc.).
- Region tags:
  - "EU": company primarily hires in Europe.
  - "Remote-worldwide": company is fully remote and can hire anywhere.
- Domain tags (1–2): FinTech, HealthTech, Consulting, Gaming, E-commerce, AI / Data, etc.
- Product/business model tags (0–1): SaaS, Marketplace, Platform, Agency, Enterprise.
- Tech/function tags (1–3): A/B Testing, Personalization, Learning & Development, Real Estate, Financial Advisory, Software Development, Cloud, IoT, AR/VR, Data & Analytics, etc.
- About 3–7 tags per listing, mixing domain + tech + region. */

export const listings: JobListing[] = [
  {
    id: "3commas",
    title: "3Commas",
    websiteUrl: "https://3commas.io",
    description:
      "Crypto trading-automation platform for retail and professional traders. Provides multi-exchange portfolio management, DCA/grid/signal bots, backtesting, SmartTrade execution, and AI-assisted strategy research through QuantPilot.",
    tags: ["AI", "FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/3commas",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/3commas-io",
      },
    ],
  },
  {
    id: "360_learning",
    title: "360Learning",
    websiteUrl: "https://360learning.com",
    description:
      "Online learning platform that helps companies create and share internal courses. Employees can publish short lessons, track progress, and build skills without heavy LMS setup.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/360learning",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/360learning",
      },
    ],
  },
  {
    id: "aareon",
    title: "Aareon",
    websiteUrl: "https://www.aareon.com",
    description:
      "European software company that provides cloud-based property management systems for real estate companies. Their platform helps housing associations and commercial property managers handle rent, contracts, maintenance, and reporting in one system.",
    tags: ["SaaS", "Data", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.aareon.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/aareon",
      },
    ],
  },
  {
    id: "ab_tasty",
    title: "AB Tasty",
    websiteUrl: "https://www.abtasty.com",
    description:
      "French SaaS company that provides an all-in-one platform for A/B testing, personalization, and feature management. Marketing and product teams use it to run experiments, optimize websites, and roll out new features safely.",
    tags: ["SaaS", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.abtasty.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ab-tasty",
      },
    ],
  },
  {
    id: "accuracy",
    title: "Accuracy",
    websiteUrl: "https://www.accuracy.com",
    description:
      "Independent global consulting firm that advises companies and investors on high-stakes decisions. Teams work on M&A and valuations, disputes and arbitration, crises and restructurings, and corporate strategy.",
    tags: ["Consulting", "FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.accuracy.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/accuracy",
      },
    ],
  },
  {
    id: "actimage",
    title: "Actimage",
    websiteUrl: "https://www.actimage.com",
    description:
      "French-German digital agency that builds custom software and cloud solutions for companies and public organizations. Teams work on web and mobile apps, UX/UI design, data projects, IoT, and mixed-reality (AR/VR) solutions.",
    tags: ["ITServices", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://jobs.actimage.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/actimage",
      },
    ],
  },
  {
    id: "activeviam",
    title: "ActiveViam",
    websiteUrl: "https://www.activeviam.com",
    description:
      "Financial-data and risk-analytics company. Its Atoti platform gives capital-markets, treasury, and risk teams a real-time, AI-native view of trading, P&L, exposure, and regulatory data for faster decision-making.",
    tags: ["AI", "FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.activeviam.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/activeviam",
      },
    ],
  },
  {
    id: "adacore",
    title: "AdaCore",
    websiteUrl: "https://www.adacore.com",
    description:
      "Software-tools company for high-integrity development in Ada, SPARK, C/C++, and Rust. Provides compilers, IDEs, static analysis, verification, and certification-support tools for safety- and security-critical industries.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.adacore.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/adacore",
      },
    ],
  },
  {
    id: "adelean",
    title: "Adelean",
    websiteUrl: "https://www.adelean.com",
    description:
      "Paris-based consulting and software company specialized in search engines and data platforms. Teams build and optimize enterprise search, data extraction/transformation, and analytics solutions using technologies like Elasticsearch, Solr, and OpenSearch.",
    tags: ["Data", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.adelean.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/adelean",
      },
    ],
  },
  {
    id: "advanced_schema",
    title: "Advanced Schema",
    websiteUrl: "https://www.advanced-schema.com",
    description:
      "International data consulting firm that helps companies build data warehouses, business intelligence, and CRM systems. Teams work on data engineering, analytics, cloud platforms, and digital transformation projects across Europe and North America.",
    tags: ["Data", "Consulting", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/advancedschema",
      },
    ],
  },
  {
    id: "aghanim",
    title: "Aghanim",
    websiteUrl: "https://aghanim.com",
    description:
      "Commerce, live-ops automation, community engagement, and payments platform for video games. Helps game studios sell directly to players, manage digital goods and payments, and operate direct-to-player relationships.",
    tags: ["Gaming", "FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/aghanim",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/aghanim",
      },
    ],
  },
  {
    id: "agilebio",
    title: "AgileBio",
    websiteUrl: "https://agilebio.com",
    description:
      "Laboratory software and IT-solutions provider. Develops LabCollector LIMS/ELN and related hardware, integrations, hosting, and consulting to help labs manage samples, workflows, instruments, quality, and traceability.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://agilebio.com/career-at-agilebio",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/agilebio",
      },
    ],
  },
  {
    id: "air_apps",
    title: "Air Apps",
    websiteUrl: "https://airapps.co",
    description:
      "Consumer app company building AI-powered utility and productivity apps. Develops and operates apps such as Translate Now and Calculator Air, with a focus on mobile tools that simplify everyday tasks.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/airapps",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/airapps",
      },
    ],
  },
  {
    id: "aircall",
    title: "Aircall",
    websiteUrl: "https://aircall.io",
    description:
      "Cloud phone system for sales and support teams. Combines VoIP calling with CRM integrations, call analytics, and automation so teams can manage calls, follow-ups, and performance in one place.",
    tags: ["SaaS", "Media", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Greenhouse)",
        url: "https://job-boards.greenhouse.io/aircallioinc",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/aircall",
      },
    ],
  },
  {
    id: "akeneo",
    title: "Akeneo",
    websiteUrl: "https://www.akeneo.com",
    description:
      "Product information management (PIM) platform that helps brands centralize, enrich, and distribute product data across e-commerce, marketplaces, and print. Used by retail and manufacturing teams to keep product catalogs consistent.",
    tags: ["SaaS", "Ecommerce", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.akeneo.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/akeneo",
      },
    ],
  },
  {
    id: "akqa",
    title: "AKQA",
    websiteUrl: "https://www.akqa.com",
    description:
      "Global design and innovation agency that creates digital products, campaigns, and experiences for large brands. Teams work on strategy, UX/UI, content, and technology for web, mobile, and connected devices.",
    tags: ["ITServices", "Media", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.akqa.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/akqa",
      },
    ],
  },
  {
    id: "akur8",
    title: "Akur8",
    websiteUrl: "https://www.akur8.com",
    description:
      "Insurtech company that provides AI-powered pricing and underwriting software for insurers. Their platform uses advanced statistical models to help insurance companies set more accurate premiums and manage risk.",
    tags: ["FinTech", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.akur8.com/career",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/akur8",
      },
    ],
  },
  {
    id: "alan",
    title: "Alan",
    websiteUrl: "https://alan.com",
    description:
      "Digital health insurance company offering simple, online health plans for employees and self-employed people. Combines insurance coverage with a mobile app for claims, reimbursements, and telemedicine services.",
    tags: ["HealthTech", "FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/alan",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/avec-alan",
      },
    ],
  },
  {
    id: "alcatel_lucent",
    title: "Alcatel-Lucent",
    websiteUrl: "https://www.al-enterprise.com",
    description:
      "Global provider of networking and communications solutions for enterprises and service providers. Products include cloud PBX, Wi‑Fi, LAN, and unified communications systems for offices and campuses.",
    tags: ["ITServices", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.al-enterprise.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/alcatellucententerprise",
      },
    ],
  },
  {
    id: "aldecis",
    title: "Aldecis",
    websiteUrl: "https://aldecis.com",
    description:
      "Paris-based decision-intelligence and business-analytics firm. Uses AI, OLAP, financial modeling, and lean-management methods to detect insights, explain performance, forecast scenarios, and recommend corrective actions.",
    tags: ["AI", "ITServices", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/aldecis",
      },
    ],
  },
  {
    id: "aletiq",
    title: "Aletiq",
    websiteUrl: "https://www.aletiq.com",
    description:
      "French IT services company that designs and manages secure IT infrastructure for mid-sized and large organizations. Services cover cloud, cybersecurity, networks, workplace support, and project management.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/aletiq/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/aletiq",
      },
    ],
  },
  {
    id: "algolia",
    title: "Algolia",
    websiteUrl: "https://www.algolia.com",
    description:
      "Search and discovery API platform that helps apps and websites add fast, relevant search, recommendations, and personalization. Used by e-commerce and media companies to improve product and content discovery.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.algolia.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/algolia",
      },
    ],
  },
  {
    id: "alice_&_bob",
    title: "Alice & Bob",
    websiteUrl: "https://alice-bob.com",
    description:
      "Quantum computing startup building fault-tolerant quantum processors and software. Focuses on hardware architecture and error correction to make quantum computers reliable for real-world problems.",
    tags: ["AI", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://alice-bob.com/join-us",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/alice-bob",
      },
    ],
  },
  {
    id: "allphins",
    title: "Allphins",
    websiteUrl: "https://www.allphins.com",
    description:
      "InsurTech platform for risk management in insurance and reinsurance. Uses data and machine learning to help underwriters analyze exposure, assess complex risks, and make more informed underwriting decisions.",
    tags: ["FinTech", "Data", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/allphins/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/allphins",
      },
    ],
  },
  {
    id: "alma",
    title: "Alma",
    websiteUrl: "https://almapay.com",
    description:
      "Buy-now-pay-later and installment payment solution for online merchants. Integrates with e-commerce platforms to offer flexible payment options at checkout while managing risk and compliance for shops.",
    tags: ["FinTech", "Ecommerce", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/alma/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/almapay",
      },
    ],
  },
  {
    id: "alpaca",
    title: "Alpaca",
    websiteUrl: "https://alpaca.markets",
    description:
      "Global brokerage-infrastructure platform for stocks, ETFs, options, crypto, and other assets. Provides APIs and embedded-finance tools that let fintechs, platforms, and developers build trading, investing, and wealth products.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://alpaca.markets/hiring",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/alpacamarkets",
      },
    ],
  },
  {
    id: "alpic",
    title: "Alpic",
    websiteUrl: "https://alpic.ai",
    description:
      "Cloud platform for building, deploying, monitoring, and distributing MCP servers and ChatGPT apps. Provides developer tooling, hosting, security, observability, and distribution for AI-native conversational interfaces.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/alpic-ai",
      },
    ],
  },
  {
    id: "alqen",
    title: "Alqen",
    websiteUrl: "https://alqen.com",
    description:
      "AI-powered marketplace intelligence platform for Amazon and Walmart sellers. Tracks competitors, buy-box ownership, inventory, pricing, and profitability to help sellers research products and maximize margins.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/alqenhq",
      },
    ],
  },
  {
    id: "altherias",
    title: "Altherias",
    websiteUrl: "https://altherias.com",
    description:
      "Automation-first IT staffing and consulting firm focused on European institutions and regulated markets. Provides staff augmentation, project teams, and consulting for technology, data, and transformation roles.",
    tags: ["ITServices", "Europe"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/altherias",
      },
    ],
  },
  {
    id: "american_express",
    title: "American Express",
    websiteUrl: "https://www.americanexpress.com",
    description:
      "Global financial services company known for credit cards, charge cards, and travel services. Offers consumer and business payment products, plus rewards, lounge access, and merchant services.",
    tags: ["FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.americanexpress.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/american-express",
      },
    ],
  },
  {
    id: "amplemarket",
    title: "Amplemarket",
    websiteUrl: "https://www.amplemarket.com",
    description:
      "Sales engagement and lead generation platform for B2B teams. Provides email automation, calling, LinkedIn outreach, and analytics to help sales and marketing teams find and convert prospects.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.amplemarket.com/careers",
      },
    ],
  },
  {
    id: "amplitude_studios",
    title: "Amplitude Studios",
    websiteUrl: "https://www.amplitude-studios.com",
    description:
      "Video-game development studio known for strategy games and the Games2gether community-driven development model. Creates original game worlds, systems, and franchises for PC and console players.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/amplitude-studios",
      },
    ],
  },
  {
    id: "ankorstore",
    title: "Ankorstore",
    websiteUrl: "https://www.ankorstore.com",
    description:
      "B2B commerce platform connecting independent retailers with European brands. Lets retailers discover and order products with flexible terms, while helping brands manage wholesale sales, catalogs, payments, and customer relationships.",
    tags: ["Ecommerce", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://my.ankorstore.com/join-us/en",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ankorstore",
      },
    ],
  },
  {
    id: "anthropic",
    title: "Anthropic",
    websiteUrl: "https://www.anthropic.com",
    description:
      "AI safety and research company building Claude and frontier AI systems. Conducts research on model behavior, interpretability, and alignment, and develops AI products and APIs for individuals, developers, and enterprises.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.anthropic.com/careers/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/anthropicresearch",
      },
    ],
  },
  {
    id: "appquantum",
    title: "AppQuantum",
    websiteUrl: "https://appquantum.com",
    description:
      "Mobile game publisher and developer that acquires, optimizes, and scales games across app stores. Works with external studios and internal teams on user acquisition, monetization, and live operations.",
    tags: ["Gaming", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://appquantum.pinpointhq.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/appquantum",
      },
    ],
  },
  {
    id: "approach_people",
    title: "Approach People",
    websiteUrl: "https://www.approachpeople.com",
    description:
      "International recruitment agency specializing in technology, engineering, life sciences, finance, and business functions. Connects candidates with permanent and contract opportunities across Europe and North America.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.approachpeople.com/job-search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/approach-people-recruitment",
      },
    ],
  },
  {
    id: "apsia",
    title: "Apsia",
    websiteUrl: "https://www.apsia.eu",
    description:
      "Cybersecurity and digital sovereignty consulting firm. Helps organizations secure their systems, manage identities, and implement trusted cloud and data solutions, often for public-sector and regulated industries.",
    tags: ["ITServices", "Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.apsia.eu/rejoignez-nous",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sharpdx",
      },
    ],
  },
  {
    id: "argos_multilingual",
    title: "Argos Multilingual",
    websiteUrl: "https://www.argosmultilingual.com",
    description:
      "Global language-services provider offering translation, localization, interpretation, transcription, and multilingual content solutions. Supports enterprises across technology, life sciences, manufacturing, legal, and public-sector markets.",
    tags: ["ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (BambooHR)",
        url: "https://argosmultilingual.bamboohr.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/argos-multilingual",
      },
    ],
  },
  {
    id: "arkema",
    title: "Arkema",
    websiteUrl: "https://www.arkema.com",
    description:
      "Global materials science company producing specialty chemicals and advanced materials for industries like aerospace, automotive, electronics, and construction. Focuses on sustainable and high-performance solutions.",
    tags: ["Climate", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.arkema.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/arkema",
      },
    ],
  },
  {
    id: "artefact",
    title: "Artefact",
    websiteUrl: "https://www.artefact.com",
    description:
      "Data and AI consulting company that helps businesses use data for marketing, sales, and product decisions. Services include analytics, customer data platforms, personalization, and AI-driven campaigns.",
    tags: ["AI", "Data", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.artefact.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/artefact-global",
      },
    ],
  },
  {
    id: "ashby",
    title: "Ashby",
    websiteUrl: "https://www.ashbyhq.com",
    description:
      "Recruitment software platform combining ATS, CRM, and analytics for hiring teams. Helps companies manage candidates, automate workflows, and track recruiting metrics in one system.",
    tags: ["SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.ashbyhq.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ashbyhq",
      },
    ],
  },
  {
    id: "asobo_studio",
    title: "Asobo Studio",
    websiteUrl: "https://www.asobostudio.com",
    description:
      "Animation and visual effects studio creating content for film, series, and games. Teams work on 2D/3D animation, character design, and storytelling for entertainment projects.",
    tags: ["Gaming", "Media", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.asobostudio.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/asobo-studio",
      },
    ],
  },
  {
    id: "assemblyai",
    title: "AssemblyAI",
    websiteUrl: "https://www.assemblyai.com",
    description:
      "API platform for speech-to-text and audio understanding. Provides transcription, speaker diarization, summarization, and other NLP features for developers building voice and audio applications.",
    tags: ["AI", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.assemblyai.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/assemblyai",
      },
    ],
  },
  {
    id: "atlas_v",
    title: "Atlas V",
    websiteUrl: "https://atlasv.io",
    description:
      "Paris-based immersive-entertainment company creating VR, AR, mixed-reality, gaming, and location-based experiences. Its Albyon unit provides real-time production services at the intersection of games, film, and interactive storytelling.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://atlasv.io/career",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/atlasv",
      },
    ],
  },
  {
    id: "aubay",
    title: "Aubay",
    websiteUrl: "https://aubay.com",
    description:
      "Pan-European IT services and consulting company specializing in critical applications. Provides consulting, software development, cloud and DevOps, data and analytics, cybersecurity, testing, and AI services across banking, insurance, industry, and telecom.",
    tags: ["Consulting", "ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://aubay.com/join-aubay",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/aubay",
      },
    ],
  },
  {
    id: "avelsen",
    title: "Avelsen",
    websiteUrl: "https://avelsen.com",
    description:
      "Tech consulting firm specializing in data, AI, software engineering, and platform engineering. Places senior engineers and consultants with scale-ups and large enterprises for AI, cloud, DevOps, and product delivery projects.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/avelsen",
      },
    ],
  },
  {
    id: "aveva",
    title: "AVEVA",
    websiteUrl: "https://www.aveva.com",
    description:
      "Industrial-software company providing engineering, operations, asset-performance, and industrial AIoT solutions. Helps energy, manufacturing, infrastructure, chemicals, and utilities customers connect data, optimize operations, and use AI safely at industrial scale.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://aveva.wd3.myworkdayjobs.com/AVEVA_careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/aveva",
      },
    ],
  },
  {
    id: "aviv_group",
    title: "AVIV Group",
    websiteUrl: "https://www.aviv-group.com",
    description:
      "European real estate investment and asset management group focused on office and mixed-use properties. Manages property portfolios, development projects, and leasing across major cities.",
    tags: ["FinTech", "Europe"],
    extraLinks: [
      {
        label: "Careers page (SmartRecruiters)",
        url: "https://careers.smartrecruiters.com/avivgroup",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/aviv-group",
      },
    ],
  },
  {
    id: "axa",
    title: "AXA",
    websiteUrl: "https://www.axa.com",
    description:
      "Global insurance and asset management group offering life, health, property, and casualty insurance. Operates in many countries with large teams in underwriting, claims, IT, and digital products.",
    tags: ["FinTech", "HealthTech", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.axa.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/axa",
      },
    ],
  },
  {
    id: "axway",
    title: "Axway",
    websiteUrl: "https://www.axway.com",
    description:
      "Global software company providing API management, integration, B2B connectivity, managed file transfer, and data-governance solutions. Helps enterprises securely connect systems, partners, data, and AI-enabled workflows.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (iCIMS)",
        url: "https://careers-axway.icims.com/jobs/intro",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/axway",
      },
    ],
  },
  {
    id: "back_market",
    title: "Back Market",
    websiteUrl: "https://www.backmarket.com",
    description:
      "Global online marketplace for professionally refurbished electronics. Connects buyers with vetted refurbishers for phones, laptops, and appliances, with warranties and quality checks to extend device lifecycles and reduce e-waste.",
    tags: ["Ecommerce", "Climate", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/backmarket",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/back-market",
      },
    ],
  },
  {
    id: "banqup",
    title: "Banqup",
    websiteUrl: "https://www.banqup.com",
    description:
      "Business finance platform for e-invoicing, e-payments, e-reporting, and compliance. Automates invoicing, payment, and reporting workflows while helping companies exchange compliant electronic documents across international networks.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.banqup.com/working-at-banqup",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/banqup-group",
      },
    ],
  },
  {
    id: "basikon",
    title: "Basikon",
    websiteUrl: "https://www.basikon.com",
    description:
      "French IT consulting firm that advises companies on systems, software, and digital projects. Services include IT strategy, architecture, software design, and implementation for mid-sized and large organizations.",
    tags: ["ITServices", "Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://basikon.welcomekit.co",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/basikon",
      },
    ],
  },
  {
    id: "bastion_technologies",
    title: "Bastion Technologies",
    websiteUrl: "https://bastion.tech",
    description:
      "AI-native security and compliance platform for technology companies. Automates compliance evidence, security controls, and remediation workflows while embedding security tooling and expert guidance into engineering workflows.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://bastion.tech/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/bastiontech",
      },
    ],
  },
  {
    id: "batvoiceai",
    title: "BatvoiceAI",
    websiteUrl: "https://www.bevoiceai.com",
    description:
      "AI startup focused on voice and audio technologies. Builds tools for analyzing, transcribing, or enhancing audio content using machine learning and speech-processing models.",
    tags: ["AI", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/bevoiceai",
      },
    ],
  },
  {
    id: "becpg",
    title: "beCPG",
    websiteUrl: "https://www.becpg.net",
    description:
      "Open-source PLM SaaS for food, beverage, cosmetics, and consumer-goods manufacturers. Centralizes recipes, ingredients, packaging, allergens, nutrition, regulatory labeling, supplier data, quality, and product-launch workflows.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/becpg",
      },
    ],
  },
  {
    id: "beev",
    title: "Beev",
    websiteUrl: "https://www.beev.co",
    description:
      "Electric-mobility platform for businesses and individuals. Helps companies finance EVs, install workplace and home charging stations, manage fleets, optimize car policies, and simplify the transition to electric vehicles.",
    tags: ["Climate", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/beev/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/beev",
      },
    ],
  },
  {
    id: "believe",
    title: "Believe",
    websiteUrl: "https://www.believe.com",
    description:
      "Global digital music company that distributes and promotes music for independent artists and labels. Offers distribution to streaming platforms, marketing, analytics, and label services through brands like TuneCore.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.believe.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/believeglobal",
      },
    ],
  },
  {
    id: "bending_spoons",
    title: "Bending Spoons",
    websiteUrl: "https://bendingspoons.com",
    description:
      "Technology company that builds and acquires consumer mobile apps and digital products. Operates a portfolio of apps (e.g., Evernote, Remini, WeTransfer) with a shared infrastructure for growth and monetization.",
    tags: ["SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.bendingspoons.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/bendingspoons",
      },
    ],
  },
  {
    id: "better_collective",
    title: "Better Collective",
    websiteUrl: "https://bettercollective.com",
    description:
      "Global digital sports-media and esports-media group. Owns brands such as HLTV, Action Network, Playmaker, FUTBIN, and The Nation Network, combining editorial content, communities, data products, betting-adjacent services, and advertising technology.",
    tags: ["Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://bettercollective.recruitee.com/better-collective-open-positions",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/better-collective",
      },
    ],
  },
  {
    id: "binance",
    title: "Binance",
    websiteUrl: "https://www.binance.com",
    description:
      "Global cryptocurrency exchange and digital-asset platform. Enables users to trade, stake, and store cryptocurrencies, with products for spot and derivatives trading, NFTs, and yield services.",
    tags: ["FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.binance.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/binance",
      },
    ],
  },
  {
    id: "biomemory",
    title: "Biomemory",
    websiteUrl: "https://www.biomemory.com",
    description:
      "Deep-tech company industrializing DNA data storage for long-term, low-energy digital preservation. Builds molecular storage infrastructure and DNA Shield, a managed service for sovereign protection of critical data.",
    tags: ["Climate", "Data", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/biomemory",
      },
    ],
  },
  {
    id: "bitstack",
    title: "Bitstack",
    websiteUrl: "https://www.bitstack-app.com",
    description:
      "Mobile app that makes saving and investing in Bitcoin simple. Offers recurring purchases and round-up savings on everyday spending, targeting long-term Bitcoin savers in Europe.",
    tags: ["FinTech", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.bitstack-app.com/en/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/bitstack-app",
      },
    ],
  },
  {
    id: "blablacar",
    title: "BlaBlaCar",
    websiteUrl: "https://www.blablacar.com",
    description:
      "Shared-mobility marketplace connecting drivers and passengers for carpooling, bus travel, and train journeys. Helps people travel affordably and sustainably across Europe and other markets through its consumer app and mobility infrastructure.",
    tags: ["Climate", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.blablacar.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/blablacar",
      },
    ],
  },
  {
    id: "blockchain.com",
    title: "Blockchain.com",
    websiteUrl: "https://www.blockchain.com",
    description:
      "Cryptocurrency financial-services platform providing wallets, trading, institutional products, custody, lending, savings, and blockchain data infrastructure. Helps consumers and institutions buy, hold, trade, and use digital assets.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.blockchain.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/blockchain",
      },
    ],
  },
  {
    id: "botpress",
    title: "Botpress",
    websiteUrl: "https://botpress.com",
    description:
      "Conversational AI platform for building chatbots and AI agents. Provides tools to design, train, and deploy LLM-powered bots for customer support, lead capture, and workflow automation.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://botpress.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/botpress",
      },
    ],
  },
  {
    id: "brandbastion",
    title: "BrandBastion",
    websiteUrl: "https://www.brandbastion.com",
    description:
      "AI-powered social-media management and brand-protection platform. Helps brands monitor conversations, moderate harmful content, manage communities, respond to customers, and protect reputation across major social platforms.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/brandbastion",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/brandbastion",
      },
    ],
  },
  {
    id: "braze",
    title: "Braze",
    websiteUrl: "https://www.braze.com",
    description:
      "Customer-engagement platform for brands and enterprises. Combines customer data, cross-channel messaging, journey orchestration, experimentation, and AI to help teams personalize and automate marketing across email, SMS, mobile, and web.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.braze.com/company/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/braze",
      },
    ],
  },
  {
    id: "brevo",
    title: "Brevo",
    websiteUrl: "https://www.brevo.com",
    description:
      "Cloud marketing platform (formerly Sendinblue) for email, SMS, and marketing automation. Provides tools for campaigns, transactional messages, CRM, landing pages, and chat to help businesses manage customer communication.",
    tags: ["SaaS", "Media", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.brevo.com/careers/open-positions",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/brevo",
      },
    ],
  },
  {
    id: "buildkite",
    title: "Buildkite",
    websiteUrl: "https://buildkite.com",
    description:
      "Continuous integration and delivery (CI/CD) platform for software teams. Orchestrates build, test, and deployment pipelines on infrastructure companies control, used by high-scale engineering organizations.",
    tags: ["SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://buildkite.com/about/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/buildkite",
      },
    ],
  },
  {
    id: "cadence",
    title: "Cadence",
    websiteUrl: "https://www.cadence.com",
    description:
      "Engineering software company that provides electronic design automation (EDA) tools for designing chips, circuit boards, and complex electronic systems. Used by semiconductor and electronics companies to simulate, verify, and optimize hardware before manufacturing.",
    tags: ["SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.cadence.com/en_US/home/company/life-at-cadence/careers.html",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/cadence",
      },
    ],
  },
  {
    id: "cainiao",
    title: "Cainiao",
    websiteUrl: "https://global.cainiao.com",
    description:
      "Global logistics and supply-chain technology company, part of Alibaba Group. Builds smart logistics networks, cross-border shipping solutions, and warehouse/last-mile technology for e-commerce merchants worldwide.",
    tags: ["Ecommerce", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://cainiao.teamtailor.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/cainiaogroup",
      },
    ],
  },
  {
    id: "canal+",
    title: "Canal+",
    websiteUrl: "https://www.canalplusgroup.com",
    description:
      "Global media and entertainment group operating pay-TV channels, streaming services, and production studios. Creates and distributes films, series, sports, and original content across Europe, Africa, and Asia.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://joinus.canalplus.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/canal-",
      },
    ],
  },
  {
    id: "canonical",
    title: "Canonical",
    websiteUrl: "https://canonical.com",
    description:
      "Company behind the Ubuntu Linux operating system. Provides enterprise support, security updates, and management tools for Ubuntu on desktops, servers, cloud, and IoT devices, used by developers and IT teams worldwide.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://canonical.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/canonical",
      },
    ],
  },
  {
    id: "capgemini",
    title: "Capgemini",
    websiteUrl: "https://www.capgemini.com",
    description:
      "Global consulting, technology-services, and digital-transformation company. Helps organizations with AI, cloud, data, cybersecurity, engineering, enterprise systems, and industry-specific digital platforms.",
    tags: ["AI", "Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.capgemini.com/careers/join-capgemini/job-search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/capgemini",
      },
    ],
  },
  {
    id: "capi_money",
    title: "Capi Money",
    websiteUrl: "https://capimoney.com",
    description:
      "Cross-border payments platform for businesses in emerging markets. Helps importers pay international suppliers faster and at lower cost through local payment methods, FX, compliance, and settlement infrastructure.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/capimoney",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/capimoney",
      },
    ],
  },
  {
    id: "carrefour",
    title: "Carrefour",
    websiteUrl: "https://www.carrefour.fr",
    description:
      "Global multi-format retailer operating hypermarkets, supermarkets, convenience stores, cash-and-carry, e-commerce, and franchise networks. Sells food, household goods, and services while investing in digital commerce, data, and supply chain.",
    tags: ["Ecommerce", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://recrute.carrefour.fr/offres",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/carrefour",
      },
    ],
  },
  {
    id: "catenda",
    title: "Catenda",
    websiteUrl: "https://catenda.com",
    description:
      "Open common-data-environment platform for architecture, engineering, construction, and operations. Connects BIM models, drawings, documents, project data, and AI workflows to improve collaboration and reduce rework across the asset lifecycle.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/catenda-as/",
      },
    ],
  },
  {
    id: "cegedim",
    title: "Cegedim",
    websiteUrl: "https://www.cegedim.com",
    description:
      "French technology and services group for healthcare and B2B data flows. Provides health-professional software, insurance and payroll platforms, cloud and cybersecurity services, data hosting, document digitization, and business-process outsourcing.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.cegedim.com/annonces",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/cegedim",
      },
    ],
  },
  {
    id: "cegid",
    title: "Cegid",
    websiteUrl: "https://www.cegid.com",
    description:
      "French software publisher of cloud-based business management solutions. Offers ERP, payroll, finance, tax, and retail software for accountants, retailers, and mid-sized enterprises.",
    tags: ["SaaS", "FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.cegid.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/cegid",
      },
    ],
  },
  {
    id: "centric",
    title: "Centric",
    websiteUrl: "https://www.centricsoftware.com",
    description:
      "AI-enabled product concept-to-commercialization software for retailers, brands, and manufacturers. Offers PLM, planning and pricing, market intelligence, visual boards, and PXM (PIM, DAM, content syndication, digital shelf analytics), plus Centric AI Studio for generative product creation.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://centricsoftware.wd501.myworkdayjobs.com/Centric",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/centric-software",
      },
    ],
  },
  {
    id: "cfm",
    title: "CFM",
    websiteUrl: "https://www.cfm.com",
    description:
      "Paris-based quantitative and systematic asset manager. Uses machine learning, data science, and large-scale market and alternative data to develop diversified investment strategies across global markets.",
    tags: ["AI", "FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.cfm.com/search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/capital-fund-management",
      },
    ],
  },
  {
    id: "checkout.com",
    title: "Checkout.com",
    websiteUrl: "https://www.checkout.com",
    description:
      "Global payment service provider that helps online businesses accept and manage payments. Offers payment gateway, acquiring, fraud prevention, and payout solutions through a unified API for enterprise merchants.",
    tags: ["FinTech", "Ecommerce", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.checkout.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/checkout",
      },
    ],
  },
  {
    id: "christy_media",
    title: "Christy Media",
    websiteUrl: "https://www.christy-media.com",
    description:
      "Digital media and ad-tech company that operates content sites and monetizes traffic through advertising and affiliate marketing. Teams work on SEO, content strategy, programmatic ads, and revenue optimization.",
    tags: ["Media", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.christy-media.com/job-results",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/christy-media-solutions",
      },
    ],
  },
  {
    id: "clerk",
    title: "Clerk",
    websiteUrl: "https://clerk.com",
    description:
      "E-commerce personalization platform that helps online shops increase conversions with tailored product recommendations, email capture, and behavioral targeting. Integrates with major e-commerce platforms.",
    tags: ["SaaS", "Ecommerce", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://clerk.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/clerkinc",
      },
    ],
  },
  {
    id: "click&boat",
    title: "Click&Boat",
    websiteUrl: "https://www.clickandboat.com",
    description:
      "Peer-to-peer boat rental marketplace connecting private and professional owners with renters. Lets users charter sailboats, motorboats, yachts, and other vessels with or without a skipper across Europe and beyond.",
    tags: ["Ecommerce", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://clickboat.teamtailor.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/click-&-boat",
      },
    ],
  },
  {
    id: "clipboard",
    title: "Clipboard",
    websiteUrl: "https://www.clipboard.com",
    description:
      "Healthcare software company building tools for clinical documentation and care coordination. Provides digital charting, templates, and workflow automation for hospitals and medical practices.",
    tags: ["HealthTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.clipboard.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/clipboard",
      },
    ],
  },
  {
    id: "clipmyhorse",
    title: "ClipMyHorse",
    websiteUrl: "https://www.clipmyhorse.tv",
    description:
      "Streaming platform dedicated to equestrian sports. Broadcasts live competitions, on-demand videos, and original content for horse-riding enthusiasts worldwide.",
    tags: ["Media", "Europe"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/clipmyhorse-tv",
      },
    ],
  },
  {
    id: "clone",
    title: "Clone",
    websiteUrl: "https://www.getclone.io",
    description:
      "Virtual-takeout platform for restaurants. Helps kitchens launch delivery-focused virtual brands, consolidate orders from major delivery platforms, optimize menus with data, and manage marketing and operations.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/clone-fr",
      },
    ],
  },
  {
    id: "cloudflare",
    title: "Cloudflare",
    websiteUrl: "https://www.cloudflare.com",
    description:
      "Web infrastructure and security company that protects and accelerates websites and applications. Provides CDN, DDoS protection, DNS, Zero Trust security, and developer platforms used by millions of sites.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.cloudflare.com/careers/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/cloudflare",
      },
    ],
  },
  {
    id: "coachhub",
    title: "CoachHub",
    websiteUrl: "https://www.coachhub.com",
    description:
      "Digital coaching and talent-development platform for enterprises. Combines human coaches, behavioral science, and its AIMY AI coach to deliver personalized, measurable coaching and leadership-development programs at scale.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/CoachHub%20Careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/coachhub",
      },
    ],
  },
  {
    id: "cohere",
    title: "Cohere",
    websiteUrl: "https://cohere.com",
    description:
      "Enterprise AI company building foundation models, retrieval, and agentic AI solutions for businesses. Provides secure, deployable AI for search, generation, automation, and knowledge work across private and sovereign infrastructure.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/cohere",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/cohere-ai",
      },
    ],
  },
  {
    id: "coinspaid",
    title: "Coinspaid",
    websiteUrl: "https://coinspaid.com",
    description:
      "Crypto payment gateway and treasury platform for online businesses. Enables merchants to accept cryptocurrencies, manage digital assets, and convert to fiat with integrated risk and compliance tools.",
    tags: ["FinTech", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.eu.lever.co/coinspaid",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/coinspaid-com",
      },
    ],
  },
  {
    id: "collective_work",
    title: "Collective.work",
    websiteUrl: "https://www.collective.work",
    description:
      "AI recruiting platform for modern talent teams. Provides an AI sourcing agent, ATS, job board, candidate matching, outreach, and workflow automation to help recruiters source and engage candidates more efficiently.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.collective.work/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/usecollective",
      },
    ],
  },
  {
    id: "colonies",
    title: "Colonies",
    websiteUrl: "https://www.livecolonies.com",
    description:
      "Residential real-estate operator creating furnished coliving, shared apartments, and private apartments in major European cities. Combines housing design, operations, community services, and digital tools for flexible, all-inclusive living.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.livecolonies.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/colonies",
      },
    ],
  },
  {
    id: "connecting_flow",
    title: "Connecting Flow",
    websiteUrl: "https://www.connectingflow.com",
    description:
      "Document automation platform for asset managers. Centralizes data, automates production and translation of regulatory and marketing documents, and manages compliant publication across languages and jurisdictions.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Indeed)",
        url: "https://fr.indeed.com/cmp/Connecting-Flow/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/connectingflow",
      },
    ],
  },
  {
    id: "connecting_food",
    title: "Connecting Food",
    websiteUrl: "https://connecting-food.com",
    description:
      "Supply-chain transparency platform for food, cosmetics, pharmaceuticals, and other resource-based industries. Helps companies collect, verify, and analyze upstream supplier data to improve traceability, compliance, quality, and sustainability.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://connecting-food.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/connecting-food",
      },
    ],
  },
  {
    id: "consensys",
    title: "Consensys",
    websiteUrl: "https://consensys.io",
    description:
      "Blockchain software company behind MetaMask and Ethereum infrastructure tools. Builds wallets, developer platforms, and protocol clients that power decentralized applications and onchain finance.",
    tags: ["FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/consensys-incorporated",
      },
    ],
  },
  {
    id: "conserto",
    title: "Conserto",
    websiteUrl: "https://conserto.pro",
    description:
      "French digital-consulting and engineering firm specializing in software development, DevOps, cloud infrastructure, agile delivery, data, AI, and responsible technology. Helps enterprises design, build, run, and modernize digital systems.",
    tags: ["AI", "Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://carrieres.conserto.pro/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/conserto",
      },
    ],
  },
  {
    id: "constellr",
    title: "ConstellR",
    websiteUrl: "https://www.constellr.com",
    description:
      "Space-tech startup building a constellation of small satellites to measure land surface temperature and other Earth-observation data. Sells analytics to agriculture, climate, and environmental sectors.",
    tags: ["Climate", "Data", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Greenhouse)",
        url: "https://job-boards.eu.greenhouse.io/constellrgmbh",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/constellr",
      },
    ],
  },
  {
    id: "contentsquare",
    title: "Contentsquare",
    websiteUrl: "https://contentsquare.com",
    description:
      "Digital experience analytics platform that shows how users interact with websites and apps. Combines session replays, heatmaps, journey analytics, and feedback to help teams improve UX and conversions.",
    tags: ["Data", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/contentsquare",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/contentsquare",
      },
    ],
  },
  {
    id: "contractbook",
    title: "Contractbook",
    websiteUrl: "https://contractbook.com",
    description:
      "Legal-tech platform that automates contract creation and management for companies. Provides templates, workflows, and e-signature to streamline drafting, negotiating, and storing contracts.",
    tags: ["LegalTech", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/contractbook/about",
      },
    ],
  },
  {
    id: "converteo",
    title: "Converteo",
    websiteUrl: "https://converteo.com",
    description:
      "Digital agency specialized in e-commerce and performance marketing. Helps brands optimize conversion rates, run paid campaigns, and improve online sales through data-driven strategies.",
    tags: ["ITServices", "Ecommerce", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://jobs.converteo.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/converteo",
      },
    ],
  },
  {
    id: "corma",
    title: "Corma",
    websiteUrl: "https://www.corma.io",
    description:
      "AI productivity startup building tools to reduce distractions and help knowledge workers focus. Combines AI with workflow management to prioritize tasks and minimize context switching.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://corma.welcomekit.co",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/getcorma",
      },
    ],
  },
  {
    id: "corsearch",
    title: "Corsearch",
    websiteUrl: "https://corsearch.com",
    description:
      "Brand protection and trademark management platform. Uses AI and expert services to monitor online channels, detect counterfeits, enforce IP rights, and manage domain portfolios for global brands.",
    tags: ["LegalTech", "AI", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.corsearch.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/corsearchinc",
      },
    ],
  },
  {
    id: "cozycozy",
    title: "Cozycozy",
    websiteUrl: "https://www.cozycozy.com",
    description:
      "Travel-tech platform that aggregates accommodation listings across booking sites. Helps travelers compare hotels, apartments, cabins, and other stays in one search, with filters for price, location, and amenities.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.cozycozy.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/cozycozy",
      },
    ],
  },
  {
    id: "creative_fabrica",
    title: "Creative Fabrica",
    websiteUrl: "https://www.creativefabrica.com",
    description:
      "Online marketplace for digital design assets like fonts, graphics, and templates. Serves designers, crafters, and creators with subscriptions and à la carte downloads for personal and commercial projects.",
    tags: ["Ecommerce", "Media", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.creativefabrica.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/creative-fabrica",
      },
    ],
  },
  {
    id: "criteo",
    title: "Criteo",
    websiteUrl: "https://www.criteo.com",
    description:
      "Ad-tech company that powers performance advertising and retargeting campaigns. Uses AI to deliver personalized ads across the web and help retailers and brands increase online sales.",
    tags: ["AI", "Media", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.criteo.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/criteo",
      },
    ],
  },
  {
    id: "cryptonext_security",
    title: "CryptoNext Security",
    websiteUrl: "https://www.cryptonext-security.com",
    description:
      "Cybersecurity firm specialized in quantum-safe cryptography and post-quantum security solutions. Helps organizations protect data and communications against future quantum-computing threats.",
    tags: ["FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/cryptonext-security",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/cryptonext-security",
      },
    ],
  },
  {
    id: "cursor",
    title: "Cursor",
    websiteUrl: "https://cursor.com",
    description:
      "AI-native code editor and software development environment. Helps developers write, edit, and debug code with AI agents, codebase context, terminal actions, and multi-step task execution.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://cursor.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/cursorai",
      },
    ],
  },
  {
    id: "cyera",
    title: "Cyera",
    websiteUrl: "https://www.cyera.com",
    description:
      "Data, identity, and AI security platform that helps organizations discover sensitive data, govern identities, and secure AI agents. Combines classification, context, and automated remediation to reduce enterprise data risk.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.cyera.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/cyera",
      },
    ],
  },
  {
    id: "d_studio",
    title: "D-Studio",
    websiteUrl: "https://www.dstudio.company",
    description:
      "Paris-based creative and technology agency helping brands and entrepreneurs design digital products and experiences. Combines branding, UX/UI, web and mobile development, AI, marketing, and scalable architecture.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/d-studio-company",
      },
    ],
  },
  {
    id: "dailymotion",
    title: "Dailymotion",
    websiteUrl: "https://www.dailymotion.com",
    description:
      "Video hosting and streaming platform where users can upload, share, and watch videos. Offers ad-supported content and programmatic video advertising for publishers and brands.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.dailymotion.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/dailymotion",
      },
    ],
  },
  {
    id: "darktrace",
    title: "Darktrace",
    websiteUrl: "https://www.darktrace.com",
    description:
      "AI cybersecurity company providing behavioral defense across email, network, cloud, endpoint, and AI environments. Uses adaptive AI to detect anomalous activity, investigate threats, and automate response across enterprise systems.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://darktrace.wd3.myworkdayjobs.com/DarktaceExternal",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/darktrace",
      },
    ],
  },
  {
    id: "dash0",
    title: "Dash0",
    websiteUrl: "https://www.dash0.com",
    description:
      "Observability platform built on OpenTelemetry for monitoring logs, metrics, and traces. Helps engineering teams detect issues, analyze performance, and automate incident response across cloud and AI systems.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/dash0",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/dash0hq",
      },
    ],
  },
  {
    id: "dashdoc",
    title: "Dashdoc",
    websiteUrl: "https://www.dashdoc.com",
    description:
      "Healthtech startup building digital care pathway and patient engagement tools. Helps clinics and hospitals coordinate care, collect patient-reported outcomes, and improve treatment adherence.",
    tags: ["HealthTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/dashdoc/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/dashdoc-eu",
      },
    ],
  },
  {
    id: "dashlane",
    title: "Dashlane",
    websiteUrl: "https://www.dashlane.com",
    description:
      "Password manager and digital identity platform for consumers and businesses. Stores passwords, passkeys, and personal data securely, with breach alerts and autofill across devices.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.dashlane.com/about/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/dashlane",
      },
    ],
  },
  {
    id: "dassault_aviation",
    title: "Dassault Aviation",
    websiteUrl: "https://www.dassault-aviation.com",
    description:
      "French aerospace company designing, manufacturing, selling, and supporting military aircraft, business jets, and space systems. Works across aircraft design, production, software, avionics, supply chain, maintenance, and customer services.",
    tags: ["France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://dassault-aviation-cand.talent-soft.com/offre-de-emploi/liste-offres.aspx",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/dassault-aviation",
      },
    ],
  },
  {
    id: "dassault_systèmes",
    title: "Dassault Systèmes",
    websiteUrl: "https://www.3ds.com",
    description:
      "Software company behind 3D design, simulation, and product lifecycle management (PLM) solutions. Provides the 3DEXPERIENCE platform used in aerospace, automotive, life sciences, and manufacturing.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.3ds.com/careers/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/dassaultsystemes",
      },
    ],
  },
  {
    id: "datadog",
    title: "Datadog",
    websiteUrl: "https://www.datadoghq.com",
    description:
      "Cloud monitoring and analytics platform for applications, infrastructure, and logs. Provides dashboards, alerts, and tracing to help engineering teams detect and fix performance issues.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.datadoghq.com/all-jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/datadog",
      },
    ],
  },
  {
    id: "datadome",
    title: "DataDome",
    websiteUrl: "https://datadome.co",
    description:
      "Cybersecurity company providing real-time bot and agent-trust management. Uses AI to distinguish human, bot, and AI-agent traffic, protecting websites, apps, APIs, and MCP servers against scraping, account takeover, credential stuffing, DDoS, and ad fraud.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.datadome.co/en/open-positions",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/datadome",
      },
    ],
  },
  {
    id: "datagalaxy",
    title: "DataGalaxy",
    websiteUrl: "https://www.datagalaxy.com",
    description:
      "Data catalog and governance platform that maps metadata, lineage, and business definitions. Helps organizations discover, understand, and trust their data assets across teams.",
    tags: ["Data", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/datagalaxy/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/datagalaxy",
      },
    ],
  },
  {
    id: "dataiku",
    title: "Dataiku",
    websiteUrl: "https://www.dataiku.com",
    description:
      "Enterprise AI and data science platform (Data Science Studio) for building, deploying, and governing analytics and machine learning projects. Supports code and no-code workflows for mixed teams.",
    tags: ["AI", "Data", "France"],
    extraLinks: [
      {
        label: "Careers page (Greenhouse)",
        url: "https://job-boards.greenhouse.io/dataiku",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/dataiku",
      },
    ],
  },
  {
    id: "deca_games",
    title: "DECA Games",
    websiteUrl: "https://decagames.com",
    description:
      "Mobile gaming company that acquires, operates, and grows live-service games. Works with external studios on user acquisition, monetization, product management, and live operations.",
    tags: ["Gaming", "Europe"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/deca-games",
      },
    ],
  },
  {
    id: "dedalus",
    title: "Dedalus",
    websiteUrl: "https://www.dedalus.com",
    description:
      "Healthcare IT company providing electronic health records, laboratory systems, and diagnostic software for hospitals and care networks. Focuses on clinical workflows and interoperability across care settings.",
    tags: ["HealthTech", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.dedalus.com/global/working-at-dedalus/our-job-offers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/dedalus-group",
      },
    ],
  },
  {
    id: "deel",
    title: "Deel",
    websiteUrl: "https://www.deel.com",
    description:
      "Global HR and payroll platform for hiring and paying employees and contractors in many countries. Offers employer-of-record, payroll, benefits, and HRIS tools for remote and international teams.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.deel.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/deel",
      },
    ],
  },
  {
    id: "deepki",
    title: "Deepki",
    websiteUrl: "https://www.deepki.com",
    description:
      "ESG and sustainability intelligence platform for real estate. Helps owners, managers, and investors collect energy and environmental data, benchmark portfolios, identify savings, manage compliance, and accelerate decarbonization.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.deepki.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/deepki",
      },
    ],
  },
  {
    id: "deezer",
    title: "Deezer",
    websiteUrl: "https://www.deezer.com",
    description:
      "Music streaming service offering on-demand access to a large catalog of songs, albums, playlists, and podcasts. Provides subscription plans for consumers and family, plus ad-supported tiers and artist tools.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.deezerjobs.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/deezer",
      },
    ],
  },
  {
    id: "degetel",
    title: "Degetel",
    websiteUrl: "https://www.degetel.com",
    description: "",
    tags: [],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.degetel.com/nous-rejoindre",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/degetel",
      },
    ],
  },
  {
    id: "deloitte",
    title: "Deloitte",
    websiteUrl: "https://www.deloitte.com",
    description:
      "Global professional services firm offering audit, consulting, tax, and advisory services. Helps large organizations with strategy, technology implementation, operations, risk, and M&A projects.",
    tags: ["Consulting", "FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.deloitte.com/global/en/careers/job-search.html",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/deloitte",
      },
    ],
  },
  {
    id: "descartes_&_mauss_verra",
    title: "Descartes & Mauss (Verra)",
    websiteUrl: "https://verra.work",
    description:
      "Strategy-tech startup building an AI-powered assistant for strategic decision-making. Analyzes market signals and internal data to help leadership teams identify opportunities and model long-term scenarios.",
    tags: ["AI", "Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/descartes-mauss/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/verra-work",
      },
    ],
  },
  {
    id: "descartes_underwriting",
    title: "Descartes Underwriting",
    websiteUrl: "https://descartesunderwriting.com",
    description:
      "Insurtech specializing in parametric insurance for climate, cyber, and emerging risks. Uses data, AI, and climate science to design policies that pay out automatically when predefined triggers (e.g., wind speed, rainfall) are met.",
    tags: ["FinTech", "Climate", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://descartesunderwriting.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/descartesunderwriting",
      },
    ],
  },
  {
    id: "devoteam",
    title: "Devoteam",
    websiteUrl: "https://www.devoteam.com",
    description:
      "Tech-native AI consulting firm helping enterprises transform with cloud, data, cybersecurity, and agentic AI. Provides strategy, engineering, managed services, and forward-deployed teams across EMEA.",
    tags: ["AI", "Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.devoteam.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/devoteam",
      },
    ],
  },
  {
    id: "dext",
    title: "Dext",
    websiteUrl: "https://dext.com",
    description:
      "Accounting automation platform for accountants, bookkeepers, and finance teams. Uses AI and machine learning to capture, extract, validate, and reconcile financial documents, connecting accounting software with banks, suppliers, and marketplaces.",
    tags: ["AI", "FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/Dext-Careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/dextfrance",
      },
    ],
  },
  {
    id: "diabolocom",
    title: "Diabolocom",
    websiteUrl: "https://www.diabolocom.com",
    description:
      "European AI-first cloud contact-center and customer-experience platform. Combines proprietary AI, telecom infrastructure, CRM integrations, and omnichannel tools to automate service workflows and improve customer and agent experiences.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.eu.lever.co/diabolocom",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/diabolocom",
      },
    ],
  },
  {
    id: "diduenjoy",
    title: "Diduenjoy",
    websiteUrl: "https://www.diduenjoy.com",
    description:
      "Customer feedback and voice-of-customer platform. Collects surveys, reviews, and social signals, then uses AI to analyze sentiment and surface actionable insights for product, marketing, and support teams.",
    tags: ["Data", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/diduenjoy/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/diduenjoy",
      },
    ],
  },
  {
    id: "digisap-solutions",
    title: "Digisap Solutions",
    websiteUrl: "https://www.digisap-solutions.com",
    description:
      "IT services and consulting company delivering software development, integration, and support projects. Works with clients on custom applications, modernization, and managed services.",
    tags: ["ITServices", "Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://digisapsolutions.teamtailor.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/digisap-solutions",
      },
    ],
  },
  {
    id: "disruptive_games",
    title: "Disruptive Games",
    websiteUrl: "https://www.disruptivegames.com",
    description:
      "Independent game development studio founded by industry veterans. Builds online and multiplayer games, providing design, engineering, live-ops, and backend services for partners and original titles.",
    tags: ["Gaming", "Europe"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/disruptive-games",
      },
    ],
  },
  {
    id: "distribusion",
    title: "Distribusion",
    websiteUrl: "https://www.distribusion.com",
    description:
      "Ground-transportation technology platform connecting rail, bus, ferry, and airport-transfer operators with travel retailers. Provides APIs and booking tools for search, pricing, and ticketing across multiple carriers.",
    tags: ["SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.distribusion.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/distribusion",
      },
    ],
  },
  {
    id: "docebo",
    title: "Docebo",
    websiteUrl: "https://www.docebo.com",
    description:
      "AI-powered learning platform for enterprises. Helps organizations create, deliver, manage, and measure employee, customer, partner, and compliance training through an LMS, content tools, automation, and integrations.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.docebo.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/docebo",
      },
    ],
  },
  {
    id: "doctrine",
    title: "Doctrine",
    websiteUrl: "https://www.doctrine.fr",
    description:
      "Legal-tech platform offering AI-powered legal research, document analysis, and drafting tools. Aggregates court decisions and legal texts to help lawyers and legal departments work faster and more accurately.",
    tags: ["LegalTech", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.doctrine.fr/recrutement",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/doctrine",
      },
    ],
  },
  {
    id: "doubleverify",
    title: "DoubleVerify",
    websiteUrl: "https://doubleverify.com",
    description:
      "Digital advertising verification platform that measures ad viewability, fraud, brand safety, and attention. Helps advertisers and agencies ensure ads are seen by real users in suitable environments.",
    tags: ["Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://doubleverify.com/en/company/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/doubleverify-inc",
      },
    ],
  },
  {
    id: "dust",
    title: "Dust",
    websiteUrl: "https://dust.tt",
    description:
      "Enterprise AI platform for building and deploying AI agents that connect to company data and tools. Enables teams to automate workflows across apps like Notion, Slack, and Salesforce with shared, governed agents.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/dust",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/dust-tt",
      },
    ],
  },
  {
    id: "edenity",
    title: "edenity",
    websiteUrl: "https://edenity.co",
    description:
      "Talent and organizational advisory firm for technology companies. Helps founders and leadership teams build product, engineering, data, and AI teams through executive search, workforce planning, embedded delivery, and market intelligence.",
    tags: ["Consulting", "ITServices", "Europe"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/edenity-talent",
      },
    ],
  },
  {
    id: "ekimetrics",
    title: "Ekimetrics",
    websiteUrl: "https://www.ekimetrics.com",
    description:
      "Data science and AI consulting firm helping companies optimize marketing, pricing, and operations. Builds custom analytics solutions, marketing mix models, and decision tools combining data, business strategy, and sustainability.",
    tags: ["Data", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/ekimetrics",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ekimetrics",
      },
    ],
  },
  {
    id: "electra",
    title: "Electra",
    websiteUrl: "https://www.go-electra.com",
    description:
      "European EV fast-charging network operator. Deploys and operates high-power charging hubs for drivers, fleets, and businesses while building charging, payment, and energy-management technology.",
    tags: ["Climate", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.go-electra.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/electra-charge",
      },
    ],
  },
  {
    id: "elevenlabs",
    title: "ElevenLabs",
    websiteUrl: "https://elevenlabs.io",
    description:
      "AI voice research and product company. Provides text-to-speech, voice cloning, dubbing, and conversational voice agents used by creators, developers, and enterprises for content, customer support, and interactive experiences.",
    tags: ["AI", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://elevenlabs.io/careers/positions",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/elevenlabs",
      },
    ],
  },
  {
    id: "enapi",
    title: "ENAPI",
    websiteUrl: "https://enapi.com",
    description:
      "EV charging infrastructure platform providing roaming and clearing services between charge-point operators and e-mobility apps. Implements OCPI standards to enable cross-network charging and settlement across Europe.",
    tags: ["Climate", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://enapi.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/enapi",
      },
    ],
  },
  {
    id: "eneba",
    title: "Eneba",
    websiteUrl: "https://www.eneba.com",
    description:
      "Digital marketplace for video game keys, gift cards, and in-game content. Connects gamers with verified sellers offering PC, console, and subscription products at competitive prices.",
    tags: ["Gaming", "Ecommerce", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/eneba",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/enebagames",
      },
    ],
  },
  {
    id: "ensol",
    title: "Ensol",
    websiteUrl: "https://www.goensol.com",
    description:
      "Residential solar and home energy company offering solar panels, batteries, EV chargers, and heat pumps. Provides end-to-end installation and an app to monitor and optimize energy production and consumption.",
    tags: ["Climate", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/ensol/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ensol-solaire",
      },
    ],
  },
  {
    id: "entrust",
    title: "Entrust",
    websiteUrl: "https://www.entrust.com",
    description:
      "Identity-centric security company providing digital identity verification, authentication, PKI, certificate and key management, HSMs, and post-quantum cryptography. Helps organizations secure people, devices, payments, and data.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://entrust.wd1.myworkdayjobs.com/EntrustCareers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/entrust",
      },
    ],
  },
  {
    id: "epam",
    title: "Epam",
    websiteUrl: "https://www.epam.com",
    description:
      "Global digital platform engineering and consulting company. Helps enterprises with software engineering, cloud, data, AI, product design, cybersecurity, and digital transformation across industries.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.epam.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/epam-systems",
      },
    ],
  },
  {
    id: "equativ",
    title: "Equativ",
    websiteUrl: "https://www.equativ.com",
    description:
      "Independent adtech platform offering an ad server, SSP, and DSP for publishers and advertisers. Supports programmatic and direct deals across display, video, and connected TV with a focus on transparency and performance.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/equativ",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/equativ",
      },
    ],
  },
  {
    id: "escape",
    title: "Escape",
    websiteUrl: "https://escape.tech",
    description:
      "AI-powered offensive security platform for APIs, web applications, and cloud infrastructure. Discovers attack surface, runs business-logic-aware testing and agentic penetration testing, and helps teams validate and remediate vulnerabilities.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://escape.tech/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/escapetech",
      },
    ],
  },
  {
    id: "escape_velocity_entertainment",
    title: "Escape Velocity Entertainment",
    websiteUrl: "https://eve.games",
    description:
      "Independent game development studio creating new genres with inclusive, accessible gameplay. Builds multiplayer and competitive titles designed for players of all skill levels and backgrounds.",
    tags: ["Gaming", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://eve.games/home/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/escape-velocity-entertainment",
      },
    ],
  },
  {
    id: "euroclear",
    title: "Euroclear",
    websiteUrl: "https://www.euroclear.com",
    description:
      "Financial market infrastructure providing settlement, custody, and post-trade services for bonds, equities, funds, and derivatives. Operates central securities depositories and clearing systems across multiple European markets.",
    tags: ["FinTech", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.euroclear.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/euroclear",
      },
    ],
  },
  {
    id: "euronext",
    title: "Euronext",
    websiteUrl: "https://www.euronext.com",
    description:
      "Leading European stock exchange operator running regulated markets in multiple countries. Provides listing, trading, clearing, and settlement for equities, bonds, derivatives, commodities, and indices such as the CAC 40 and AEX.",
    tags: ["FinTech", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.euronext.com/about/careers/open-positions",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/euronext",
      },
    ],
  },
  {
    id: "expaceo",
    title: "EXPACEO",
    websiteUrl: "https://www.expaceo.com",
    description:
      "French IT consulting and expertise firm focused on Microsoft technologies. Supports enterprises with Azure, cloud platforming, data and AI, security, software engineering, and Microsoft-centric digital transformation.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/expaceo",
      },
    ],
  },
  {
    id: "extia",
    title: "Extia",
    websiteUrl: "https://www.extia-group.com",
    description:
      "IT and digital consulting firm placing consultants in client teams across sectors like finance, telecom, energy, and retail. Supports projects in development, infrastructure, data, cybersecurity, and agile transformation.",
    tags: ["ITServices", "Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.extia-group.com/join-us",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/extia",
      },
    ],
  },
  {
    id: "f4",
    title: "F4",
    websiteUrl: "https://www.f4-group.com",
    description:
      "Technology and consulting group helping enterprises modernize systems and operations. Provides engineering, cloud, data, AI, cybersecurity, and digital-transformation services across industries.",
    tags: ["AI", "Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.f4-group.com/carrieres.html",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/f4-group",
      },
    ],
  },
  {
    id: "fabulous",
    title: "Fabulous",
    websiteUrl: "https://www.thefabulous.co",
    description:
      "Health-and-wellness app company using behavioral science to help people build sustainable habits. Provides guided routines, coaching, and personalized programs for sleep, focus, fitness, stress, and wellbeing.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/fabulousco",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/fabulous-app",
      },
    ],
  },
  {
    id: "fairly_made",
    title: "Fairly Made",
    websiteUrl: "https://www.fairlymade.com",
    description:
      "Sustainability platform for fashion and luxury brands. Provides supply-chain traceability, environmental impact measurement (LCA), ecodesign simulations, and digital product passports to help brands meet regulations and communicate transparently with consumers.",
    tags: ["Climate", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.fairlymade.com/career",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/fairly-made",
      },
    ],
  },
  {
    id: "fairmat",
    title: "Fairmat",
    websiteUrl: "https://www.fairmat.tech",
    description:
      "Deep-tech company recycling carbon fiber composite waste into high-performance recycled materials. Combines robotics, AI, software, and a proprietary recycling process to build a circular supply chain for mobility, sports, energy, and industrial applications.",
    tags: ["Climate", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/Fairmat",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/fairmat-tech",
      },
    ],
  },
  {
    id: "featherless_ai",
    title: "Featherless AI",
    websiteUrl: "https://featherless.ai",
    description:
      "Serverless AI-inference platform giving developers API access to tens of thousands of open-source models. Provides GPU orchestration, model loading, fine-tuning, and cost-efficient deployment infrastructure for AI applications.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/featherlessai",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/featheress-ai",
      },
    ],
  },
  {
    id: "figma",
    title: "Figma",
    websiteUrl: "https://www.figma.com",
    description:
      "Collaborative design platform used by product teams to create UI/UX designs, prototypes, design systems, and websites. Runs in the browser with real-time collaboration, plugins, and AI-assisted workflows.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.figma.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/figma",
      },
    ],
  },
  {
    id: "filigran",
    title: "Filigran",
    websiteUrl: "https://filigran.io",
    description:
      "Open-source cybersecurity company building an eXtended Threat Management platform. Combines threat intelligence, exposure validation, breach and attack simulation, and cyber risk management to help security teams act proactively.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://filigran.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/filigran",
      },
    ],
  },
  {
    id: "fingerprint",
    title: "Fingerprint",
    websiteUrl: "https://fingerprint.com",
    description:
      "Device intelligence platform that identifies browsers and devices to detect fraud, bots, and account abuse. Provides signals for risk scoring, authentication, and payment security used by thousands of online businesses.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://fingerprint.com/careers/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/fingerprintjs",
      },
    ],
  },
  {
    id: "flexai",
    title: "FlexAI",
    websiteUrl: "https://flex.ai",
    description:
      "AI infrastructure platform that orchestrates GPU compute across clouds and hardware providers. Offers managed inference, fine-tuning, and training for AI teams, abstracting away cloud complexity and vendor lock-in.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://flex.ai/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/flexaihq",
      },
    ],
  },
  {
    id: "flowdesk",
    title: "Flowdesk",
    websiteUrl: "https://flowdesk.co",
    description:
      "Crypto market maker and digital-asset liquidity provider. Offers market-making-as-a-service, brokerage, custody, and treasury management for token issuers, exchanges, and institutions across centralized and decentralized venues.",
    tags: ["FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.flowdesk.co/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/flowdesk-france",
      },
    ],
  },
  {
    id: "fluence_cloud",
    title: "Fluence Cloud",
    websiteUrl: "https://fluence.ai",
    description:
      "GPU cloud platform for AI workloads. Provides on-demand and reserved GPUs across global data centers for training, inference, fine-tuning, and model serving, with transparent pricing and flexible infrastructure options.",
    tags: ["AI", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://cloudless.dev/join",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/fluence-cloud",
      },
    ],
  },
  {
    id: "fnac_darty",
    title: "Fnac Darty",
    websiteUrl: "https://www.fnacdarty.com",
    description:
      "French retail group operating Fnac and Darty across consumer electronics, culture, leisure, home appliances, and services. Combines omnichannel retail, e-commerce, repair, installation, energy services, and customer support.",
    tags: ["France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://carrieres.fnacdarty.com/search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/fnac-darty",
      },
    ],
  },
  {
    id: "forgotten_empires",
    title: "Forgotten Empires",
    websiteUrl: "https://www.forgottenempires.net",
    description:
      "Game development studio specializing in real-time strategy titles, notably the Age of Empires series. Provides full-service PC game development, from design and engineering to art, QA, and live operations.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/forgotten-empires",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/forgotten-empires",
      },
    ],
  },
  {
    id: "formance",
    title: "Formance",
    websiteUrl: "https://www.formance.com",
    description:
      "Open-source financial infrastructure platform for building and operating flows of funds. Provides a programmable ledger, payment connectivity, wallet and workflow orchestration, and reconciliation across banks and payment providers.",
    tags: ["FinTech", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/formance",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/formancehq",
      },
    ],
  },
  {
    id: "foundever",
    title: "Foundever",
    websiteUrl: "https://foundever.com",
    description:
      "Global customer-experience and business-process outsourcing company. Provides customer support, technical support, sales, digital CX, AI-enabled automation, consulting, and back-office services for major brands.",
    tags: ["AI", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.foundever.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/foundever",
      },
    ],
  },
  {
    id: "fountain",
    title: "Fountain",
    websiteUrl: "https://www.fountain.com",
    description:
      "AI-native hiring and workforce platform for frontline and hourly workers. Provides applicant tracking, AI screening, scheduling, onboarding, and workforce management to help enterprises hire and manage large teams.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://fountain.scalis.ai/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/fountaininc",
      },
    ],
  },
  {
    id: "france_billet",
    title: "France billet",
    websiteUrl: "https://www.francebillet.com",
    description:
      "French ticketing platform for cultural and entertainment events. Provides ticket sales, distribution, marketing, and audience solutions for venues, promoters, festivals, and event organizers.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/francebillet",
      },
    ],
  },
  {
    id: "front",
    title: "Front",
    websiteUrl: "https://front.com",
    description:
      "Customer operations platform with a shared inbox for email, chat, and other channels. Combines team collaboration, automation, and AI to help support, sales, and operations teams manage customer conversations at scale.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://front.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/fronthq",
      },
    ],
  },
  {
    id: "gaijin_entertainment",
    title: "Gaijin Entertainment",
    websiteUrl: "https://gaijinent.com",
    description:
      "Independent European game developer and publisher behind War Thunder, Enlisted, Crossout, and CRSED. Builds cross-platform multiplayer games using its proprietary Dagor Engine, with teams across Europe and remote contributors worldwide.",
    tags: ["Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://gaijinent.com/job",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gaijinentertainment",
      },
    ],
  },
  {
    id: "galadrim",
    title: "Galadrim",
    websiteUrl: "https://galadrim.fr",
    description:
      "Digital product agency designing and building AI, web, and mobile products. Supports clients with product strategy, UX/UI, software engineering, AI agents, and end-to-end delivery from prototype to production.",
    tags: ["AI", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://galadrim.fr/carrieres",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/galadrim",
      },
    ],
  },
  {
    id: "gameloft",
    title: "Gameloft",
    websiteUrl: "https://www.gameloft.com",
    description:
      "Mobile game developer and publisher with a large portfolio of franchises (e.g., Asphalt, Disney Dreamlight Valley). Creates and operates games for mobile, PC, and consoles with live-ops and global distribution.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.gameloft.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gameloft",
      },
    ],
  },
  {
    id: "gamescribes",
    title: "GameScribes",
    websiteUrl: "https://www.gamescribes.com",
    description:
      "Video-game localization company providing translation, audio, dubbing, and linguistic QA across roughly 50 languages and 100+ dialects. Supports studios worldwide through a network of freelance linguists, testers, and dubbing professionals.",
    tags: ["Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.gamescribes.com/join-us",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gamescribes",
      },
    ],
  },
  {
    id: "gandi",
    title: "Gandi",
    websiteUrl: "https://www.gandi.net",
    description:
      "Domain registrar and web services provider offering domain names, hosting, email, and SSL certificates. Focuses on simplicity, security, and ethical practices for individuals and businesses.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Taleez)",
        url: "https://gandi.taleez.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gandi",
      },
    ],
  },
  {
    id: "ge_healthcare",
    title: "GE HealthCare",
    websiteUrl: "https://www.gehealthcare.com",
    description:
      "Global medical technology company providing imaging systems, ultrasound, patient monitoring, anesthesia, and pharmaceutical diagnostics. Builds AI-enabled devices and software to support diagnosis, treatment, and hospital workflows.",
    tags: ["HealthTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.gehealthcare.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gehealthcare",
      },
    ],
  },
  {
    id: "genetec",
    title: "Genetec",
    websiteUrl: "https://www.genetec.com",
    description:
      "Security and public-safety software company providing unified physical-security, video-surveillance, access-control, ALPR, and cloud solutions. Helps cities, enterprises, transport operators, and critical infrastructure manage security and operations.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/genetec-inc",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/genetec",
      },
    ],
  },
  {
    id: "gentis",
    title: "Gentis",
    websiteUrl: "https://www.gentis.com",
    description:
      "Global recruitment and staffing agency specializing in IT, engineering, finance, life sciences, and construction. Connects professionals with permanent and contract roles across Europe, the Middle East, and North America.",
    tags: ["ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.gentis.com/vacancies/list/1",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gentis-group",
      },
    ],
  },
  {
    id: "gestimum",
    title: "Gestimum",
    websiteUrl: "https://www.gestimum.com",
    description:
      "French ERP software publisher for SMEs. Provides integrated modules for sales, purchasing, inventory, accounting, and asset management, with industry-specific configurations and web services for integrations.",
    tags: ["SaaS", "FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.gestimum.com/recrutement",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gestimum",
      },
    ],
  },
  {
    id: "gestinnov",
    title: "Gestinnov",
    websiteUrl: "https://www.gestinnov.com",
    description:
      "Microsoft-focused consulting and systems-integration firm. Helps organizations implement ERP, CRM, HRIS, e-commerce, data, AI, and Power Platform solutions to modernize operations and digital workflows.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.gestinnov.com/carriere",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gestinnov",
      },
    ],
  },
  {
    id: "getvocal_ai",
    title: "GetVocal AI",
    websiteUrl: "https://www.getvocal.ai",
    description:
      "AI voice platform for realistic text-to-speech and voice cloning. Enables creators and businesses to generate natural-sounding audio in multiple languages for content, ads, and applications.",
    tags: ["AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/getvocal-ai",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/getvocal",
      },
    ],
  },
  {
    id: "gitguardian",
    title: "GitGuardian",
    websiteUrl: "https://www.gitguardian.com",
    description:
      "Secrets detection and security platform for code and developer tools. Scans repositories, CI/CD pipelines, and collaboration apps to find and remediate leaked API keys, credentials, and tokens before they cause breaches.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.gitguardian.com/job-openings",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gitguardian",
      },
    ],
  },
  {
    id: "gitlab",
    title: "GitLab",
    websiteUrl: "https://about.gitlab.com",
    description:
      "DevOps platform that combines source code management, CI/CD, security scanning, and project management in a single application. Enables teams to plan, build, test, and ship software with end-to-end traceability.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://about.gitlab.com/jobs/all-jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gitlab-com",
      },
    ],
  },
  {
    id: "gladia",
    title: "Gladia",
    websiteUrl: "https://www.gladia.io",
    description:
      "AI audio infrastructure API for speech recognition, transcription, and enrichment. Provides multilingual, real-time transcription and speaker diarization for apps, contact centers, and media platforms.",
    tags: ["AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/gladia/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gladia-io",
      },
    ],
  },
  {
    id: "glera_games",
    title: "Glera Games",
    websiteUrl: "https://www.glera-games.com",
    description:
      "Mobile game development studio creating casual and mid-core games for global audiences. Handles full production from concept and art to live operations and monetization.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://glera-games.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gleragames",
      },
    ],
  },
  {
    id: "global_enterprise_partners",
    title: "Global Enterprise Partners",
    websiteUrl: "https://www.globalenterprisepartners.com",
    description:
      "Global technology recruitment and consulting firm connecting enterprises with SAP, ERP, cloud, AI, cybersecurity, and digital-transformation talent. Provides contract recruitment, permanent hiring, and global employment solutions.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.globalenterprisepartners.com/en-us/job-search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/globalenterprisepartners",
      },
    ],
  },
  {
    id: "goodai",
    title: "GoodAI",
    websiteUrl: "https://www.goodai.com",
    description:
      "AI research and development company building general AI, long-term-memory agents, autonomous systems, and AI-enabled games. Works on LLM agents, robotics, simulation, and applied AI for entertainment, business, and science.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Greenhouse)",
        url: "https://job-boards.eu.greenhouse.io/goodai-swarm-robotics",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/goodai",
      },
    ],
  },
  {
    id: "google",
    title: "Google",
    websiteUrl: "https://www.google.com",
    description:
      "Global technology company building search, advertising, cloud, AI, Android, Chrome, hardware, and developer products. Helps people and businesses access, organize, and act on information at internet scale.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.google.com/about/careers/applications/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/google",
      },
    ],
  },
  {
    id: "gorgias",
    title: "Gorgias",
    websiteUrl: "https://www.gorgias.com",
    description:
      "Conversational AI platform for ecommerce. Helps brands automate customer support, personalize shopping experiences, and drive sales through an AI agent, helpdesk, chat, and deep Shopify and ecommerce integrations.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.gorgias.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/gorgias",
      },
    ],
  },
  {
    id: "graphmytech",
    title: "GraphMyTech",
    websiteUrl: "https://www.graphmytech.com",
    description:
      "Innovation intelligence platform using AI and graph modeling to analyze patents, scientific papers, and technical data. Helps R&D and strategy teams detect emerging technologies and prioritize innovation opportunities.",
    tags: ["AI", "Data", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.graphmytech.com/nous-recrutons",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/graphmytech",
      },
    ],
  },
  {
    id: "greenly",
    title: "Greenly",
    websiteUrl: "https://greenly.earth",
    description:
      "Carbon accounting and climate management platform for businesses. Automates Scope 1–3 emissions measurement, reduction planning, and regulatory reporting (CSRD, CBAM) with expert support.",
    tags: ["Climate", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.greenly.earth/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/greenly-earth",
      },
    ],
  },
  {
    id: "greenspark",
    title: "Greenspark",
    websiteUrl: "https://www.getgreenspark.com",
    description:
      "Climate action plugin and API for e-commerce and apps. Enables brands to plant trees, rescue plastic, and offset carbon per order, review, or subscription, with impact dashboards and customer-facing widgets.",
    tags: ["Climate", "Ecommerce", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Notion)",
        url: "https://getgreenspark.notion.site/Join-our-team-at-Greenspark-a3a1148f7d034ce2b09229090d44977b",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/get-greenspark",
      },
    ],
  },
  {
    id: "green_tomato_media",
    title: "Green Tomato Media",
    websiteUrl: "https://greentomatomedia.com",
    description:
      "Remote-first media and mobile-apps company building digital products and content networks. Operates SEO, YouTube, gaming, and iGaming-affiliate businesses, using AI, data, and performance marketing to grow audiences and monetize traffic.",
    tags: ["Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (BambooHR)",
        url: "https://greentomatomedialimited.bamboohr.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/greentomatomedia",
      },
    ],
  },
  {
    id: "groupe_alliance",
    title: "Groupe Alliance",
    websiteUrl: "https://www.groupealliance.eu",
    description:
      "French IT consulting and engineering group helping enterprises modernize applications, cloud, data, AI, cybersecurity, and workplace infrastructure. Provides architecture, development, DevOps, managed services, and digital-transformation delivery.",
    tags: ["AI", "Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.groupealliance.eu/carrieres",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/groupe-alliance",
      },
    ],
  },
  {
    id: "groupe_bpce",
    title: "Groupe BPCE",
    websiteUrl: "https://www.groupebpce.com",
    description:
      "Second-largest banking group in France, operating retail banks (Banque Populaire, Caisse d'Epargne), corporate and investment banking (Natixis), asset management, insurance, and payment services across Europe.",
    tags: ["FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://recrutement.bpce.fr/offres-emploi",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/bpce",
      },
    ],
  },
  {
    id: "groupe_creative",
    title: "Groupe Créative",
    websiteUrl: "https://www.groupe-creative.fr",
    description:
      "French IT consulting and software-engineering group specializing in custom applications, web platforms, mobile apps, testing, data, cloud, and legacy-system modernization. Serves enterprise clients through consulting and delivery teams.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Hellowork)",
        url: "https://www.hellowork.com/fr-fr/entreprises/groupe-creative-15042.html",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/groupe-creative",
      },
    ],
  },
  {
    id: "groupe_gr",
    title: "Groupe GR",
    websiteUrl: "https://www.groupe-gr.com",
    description:
      "French staffing and workforce-services group providing recruitment, interim staffing, and managed talent solutions. Its GR International Profiles practice places technical, administrative, and business professionals across client companies.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.groupe-gr.com/nos-offres/gr-interim-recrutement",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/groupegr",
      },
    ],
  },
  {
    id: "h_company",
    title: "H Company",
    websiteUrl: "https://hcompany.ai",
    description:
      "AI research and product company building action-oriented agents that operate computers and browsers. Develops models and tools that automate complex workflows for enterprises.",
    tags: ["AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/hcompany",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/h-company-ai",
      },
    ],
  },
  {
    id: "harfanglab",
    title: "HarfangLab",
    websiteUrl: "https://harfanglab.io",
    description:
      "French cybersecurity company providing EDR (Endpoint Detection and Response) and endpoint protection. Offers a unified, ANSSI-certified platform for preventing, detecting, and responding to cyberattacks on workstations and servers.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://harfanglab-1666711819.teamtailor.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/harfanglab",
      },
    ],
  },
  {
    id: "harvest",
    title: "Harvest",
    websiteUrl: "https://www.harvest.fr",
    description:
      "French digital group offering consulting, integration, and managed services in cloud, data, cybersecurity, and application development. Supports large enterprises and public sector organizations in their digital transformation.",
    tags: ["ITServices", "Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page (Taleez)",
        url: "https://groupe-harvest.taleez.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/harvest-sas",
      },
    ],
  },
  {
    id: "harvey",
    title: "Harvey",
    websiteUrl: "https://www.harvey.ai",
    description:
      "Legal AI platform for law firms and corporate legal teams. Uses specialized models and agents to automate contract analysis, due diligence, compliance, litigation research, and document drafting.",
    tags: ["LegalTech", "AI", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.harvey.ai/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/harvey-ai",
      },
    ],
  },
  {
    id: "hcltech",
    title: "HCLTech",
    websiteUrl: "https://www.hcltech.com",
    description:
      "Global technology and IT-services company delivering digital, engineering, cloud, AI, cybersecurity, and business-process services. Works with enterprises across industries to modernize technology and operations.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://careers.hcltech.com/go/NonTPDemand/9558355",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hcltech",
      },
    ],
  },
  {
    id: "hegia",
    title: "Hegia",
    websiteUrl: "https://hegia.fr",
    description:
      "Legal-tech startup building AI tools for legal professionals. Focuses on automating legal research, document review, and analysis to help lawyers and in-house teams work more efficiently.",
    tags: ["LegalTech", "AI", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/heg-ia",
      },
    ],
  },
  {
    id: "hellobetter",
    title: "HelloBetter",
    websiteUrl: "https://hellobetter.de",
    description:
      "Digital mental health company offering evidence-based online therapy programs and an AI companion for stress, anxiety, sleep, and other conditions. Provides prescription-covered digital therapeutics in Germany.",
    tags: ["HealthTech", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Personio)",
        url: "https://geton.jobs.personio.de",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hellobetter",
      },
    ],
  },
  {
    id: "hellowork",
    title: "HelloWork",
    websiteUrl: "https://www.hellowork.com",
    description:
      "French employment, recruitment, and training technology group. Operates job-search and recruitment platforms, ATS and employer-branding tools, career sites, virtual recruitment events, and training-marketplace products.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://carrieres.hellowork-group.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/helloworkcom",
      },
    ],
  },
  {
    id: "helpline",
    title: "Helpline",
    websiteUrl: "https://www.helpline.fr",
    description:
      "IT service desk and digital workplace provider. Delivers user support, application support, and IT asset management for enterprises, combining human expertise with AI-enhanced tools.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (SmartRecruiters)",
        url: "https://careers.smartrecruiters.com/EVERIENCE/helpline",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/helpline-service-desk",
      },
    ],
  },
  {
    id: "hercules",
    title: "Hercules",
    websiteUrl: "https://hercules.app",
    description:
      "AI app builder for businesses. Lets users create and deploy custom software such as CRMs, ERPs, HRIS platforms, client portals, and inventory systems using AI agents and a full-stack application platform.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://hercules.app/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/herculeshq",
      },
    ],
  },
  {
    id: "hexa",
    title: "Hexa",
    websiteUrl: "https://www.hexa.com",
    description:
      "Crypto wallet and on-ramp platform simplifying access to Web3. Provides a user-friendly interface for buying, storing, and managing digital assets across multiple blockchains.",
    tags: ["FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.hexa.com/positions",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/joinhexa",
      },
    ],
  },
  {
    id: "hexaly",
    title: "Hexaly",
    websiteUrl: "https://www.hexaly.com",
    description:
      "Mathematical optimization software company. Provides a next-generation solver and low-code studio for routing, scheduling, packing, and supply-chain problems used by logistics, manufacturing, and tech companies.",
    tags: ["SaaS", "Data", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.hexaly.com/join-us",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hexaly",
      },
    ],
  },
  {
    id: "hgh_infrared_systems",
    title: "HGH Infrared Systems",
    websiteUrl: "https://hgh-infrared.com",
    description:
      "Electro-optics and infrared technology company designing surveillance, thermography, and test-and-measurement systems. Serves defense, security, and industrial markets with panoramic IR cameras and calibration equipment.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://hgh-infrared.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hgh-infrared-systems",
      },
    ],
  },
  {
    id: "hicareer",
    title: "HiCareer",
    websiteUrl: "https://hicareer.com",
    description:
      "AI-powered career and recruitment platform. Helps candidates discover opportunities, tailor resumes, prepare for interviews, and track applications, while giving employers sourcing, talent-pool, and hiring tools.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hicareer",
      },
    ],
  },
  {
    id: "hightouch",
    title: "Hightouch",
    websiteUrl: "https://hightouch.com",
    description:
      "Data activation and composable CDP platform. Syncs customer data from warehouses to 300+ marketing, sales, and support tools, and provides AI-driven audience building and campaign orchestration.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://hightouch.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hightouchio",
      },
    ],
  },
  {
    id: "hijob_work",
    title: "HiJob.work",
    websiteUrl: "https://www.hijob.work",
    description:
      "AI-powered job-matching and remote-work ecosystem. Connects businesses with verified professionals, helping companies find talent and professionals discover remote opportunities through profiles, matching, and trust-based workflows.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hijob-work",
      },
    ],
  },
  {
    id: "hivemq",
    title: "HiveMQ",
    websiteUrl: "https://www.hivemq.com",
    description:
      "Industrial data and AI platform built on MQTT. Helps manufacturers, automotive companies, utilities, and other enterprises connect devices, stream and govern operational data, and deploy AI-ready workflows from edge to cloud.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.hivemq.com/company/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hivemq-gmbh",
      },
    ],
  },
  {
    id: "homa",
    title: "Homa",
    websiteUrl: "https://www.homagames.com",
    description:
      "Mobile game developer and publisher focused on hyper-casual and casual titles. Provides data-driven tools, funding, and user-acquisition expertise to help studios scale hit games.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/homa-games",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/homa-games",
      },
    ],
  },
  {
    id: "honoré_gaming",
    title: "Honoré Gaming",
    websiteUrl: "https://honore-gaming.com",
    description:
      "Betting software provider for regulated iGaming operators. Offers a turnkey platform for sports betting, horse racing (pari-mutuel), lottery, and casino with integrated odds, risk management, and reporting.",
    tags: ["Gaming", "FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.honore-gaming.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/honore-gaming",
      },
    ],
  },
  {
    id: "horizon3",
    title: "Horizon3",
    websiteUrl: "https://horizon3.ai",
    description:
      "AI-native proactive security company behind NodeZero. Autonomously tests infrastructure, cloud, identity, and web applications to uncover exploitable attack paths, prioritize remediation, and verify fixes.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://horizon3.ai/join-our-team",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/horizon3ai",
      },
    ],
  },
  {
    id: "hrflow_ai",
    title: "HrFlow.ai",
    websiteUrl: "https://hrflow.ai",
    description:
      "API-first AI platform for HR and talent data. Provides parsing, tagging, embedding, search, scoring, matching, and upskilling APIs, plus connectors that help employers, staffing firms, and HR-tech products automate hiring workflows.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://hrflow.ai/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hrflowai",
      },
    ],
  },
  {
    id: "hublo",
    title: "Hublo",
    websiteUrl: "https://hublo.com",
    description:
      "Alumni and community engagement platform for schools, universities, and organizations. Provides networking, mentoring, job boards, and events tools to strengthen alumni relations and career support.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.hublo.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hublo-fr",
      },
    ],
  },
  {
    id: "hugging_face",
    title: "Hugging Face",
    websiteUrl: "https://huggingface.co",
    description:
      "AI platform and open-source community for machine learning. Provides models, datasets, Spaces, inference and training infrastructure, developer tools, and enterprise services that help teams build and deploy AI applications.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/huggingface",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/huggingface",
      },
    ],
  },
  {
    id: "hunter_io",
    title: "Hunter.io",
    websiteUrl: "https://hunter.io",
    description:
      "B2B prospecting and email-intelligence platform. Helps sales, marketing, and recruiting teams find professional email addresses, verify contacts, enrich leads, and run outreach campaigns.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://hunter.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hunterio",
      },
    ],
  },
  {
    id: "hurryman",
    title: "Hurryman",
    websiteUrl: "https://www.hurryman.fr",
    description:
      "French recruitment firm specializing in cybersecurity, cloud, data, AI, and IT. Helps enterprises, software vendors, and consultancies hire technical talent and build critical technology capabilities.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.hurryman.fr/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/hurrymanpage",
      },
    ],
  },
  {
    id: "huxley",
    title: "Huxley",
    websiteUrl: "https://www.huxley.com",
    description:
      "Global technology and financial-services recruitment consultancy within SThree. Connects enterprises with specialists across IT, fintech, data, cybersecurity, transformation, engineering, and supply chain.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.sthree.com/fr-fr/carrieres/job-search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/huxley",
      },
    ],
  },
  {
    id: "ibanfirst",
    title: "IBanFirst",
    websiteUrl: "https://ibanfirst.com",
    description:
      "European cross-border payments and FX platform for SMEs. Provides multi-currency accounts, international payments, payment tracking, FX conversion, and hedging tools to help businesses trade and manage currency risk.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://ibanfirst.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ibanfirst",
      },
    ],
  },
  {
    id: "ibm",
    title: "IBM",
    websiteUrl: "https://www.ibm.com",
    description:
      "Global technology and consulting company providing hybrid cloud, AI, quantum computing, and enterprise software. Offers consulting, infrastructure, security, and automation solutions for large organizations.",
    tags: ["AI", "Consulting", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.ibm.com/careers/search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ibm",
      },
    ],
  },
  {
    id: "icd_international",
    title: "ICD INTERNATIONAL",
    websiteUrl: "https://icdint.fr",
    description:
      "Engineering and digital consulting firm supporting clients in automotive, aerospace, energy, and industry. Provides R&D, embedded systems, IT, and digital transformation services across Europe.",
    tags: ["ITServices", "Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://icdint.fr/carrieres",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/icd-international-icdsc",
      },
    ],
  },
  {
    id: "ideawise_group",
    title: "IDEAWISE GROUP",
    websiteUrl: "https://www.ideawisegroup.com",
    description:
      "Digital product and technology group building web and mobile applications for startups and scale-ups. Combines product strategy, UX/UI design, and engineering to launch and scale digital products.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ideawise-group",
      },
    ],
  },
  {
    id: "igalia",
    title: "Igalia",
    websiteUrl: "https://www.igalia.com",
    description:
      "Employee-owned open-source consultancy contributing to browsers, graphics, multimedia, JavaScript engines, and the Linux kernel. Helps device makers, platforms, and enterprises build and maintain critical open-source software.",
    tags: ["AI", "ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.igalia.com/jobs/open",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/igalia",
      },
    ],
  },
  {
    id: "iliad",
    title: "Iliad",
    websiteUrl: "https://www.iliad.fr",
    description:
      "French telecom group operating Free Mobile, Freebox, and data-center infrastructure. Provides mobile, fixed-line, and internet services to consumers and businesses in Europe.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://recrutement.iliad-free.fr",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/groupe-iliad",
      },
    ],
  },
  {
    id: "implicity",
    title: "Implicity",
    websiteUrl: "https://implicity.com",
    description:
      "Digital health startup offering remote monitoring and decision-support tools for breast cancer care. Provides AI-assisted imaging analysis and care coordination for radiologists and oncologists.",
    tags: ["HealthTech", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://implicity.welcomekit.co",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/implicity-healthcare",
      },
    ],
  },
  {
    id: "inato",
    title: "Inato",
    websiteUrl: "https://www.inato.com",
    description:
      "Clinical trial management platform for biotech and medtech companies. Provides tools for feasibility, site selection, budgeting, and regulatory tracking to accelerate study start-up and execution.",
    tags: ["HealthTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.inato.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/inato",
      },
    ],
  },
  {
    id: "inetum",
    title: "Inetum",
    websiteUrl: "https://www.inetum.com",
    description:
      "European IT services and consulting group supporting digital transformation for large enterprises and public sector. Offers application development, infrastructure, cloud, data, and cybersecurity services.",
    tags: ["ITServices", "Consulting", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.inetum.com/global/en/careers/jobs.html",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/inetum",
      },
    ],
  },
  {
    id: "infinitivity_design_labs",
    title: "Infinitivity Design Labs",
    websiteUrl: "https://infinitivitydesignlabs.com",
    description:
      "French design and research studio combining UX, learning science, gamification, human-centered AI, explainable AI, NLP, and audiovisual signal processing. Builds digital-learning products and AI-enabled experiences for enterprise, education, and public-sector projects.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/infinitivitydesignlabs",
      },
    ],
  },
  {
    id: "infinity_constellation",
    title: "Infinity Constellation",
    websiteUrl: "https://www.infinityconstellation.com",
    description:
      "AI-native services company builder and holding company. Partners with founder-operators to launch and scale AI-enabled professional-services businesses across hiring, compliance, finance, data, executive support, and other verticals.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.infinityconstellation.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/infinity-constellation",
      },
    ],
  },
  {
    id: "ingenico",
    title: "Ingenico",
    websiteUrl: "https://ingenico.com",
    description:
      "Global provider of payment terminals and solutions for merchants, banks, and service providers. Designs secure hardware and software for in-store, online, and mobile payments, including POS systems and tokenization.",
    tags: ["FinTech", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.ingenico.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ingenico",
      },
    ],
  },
  {
    id: "ingenius",
    title: "Ingenius",
    websiteUrl: "https://www.ingenius.global",
    description:
      "AI product studio building custom AI applications and agents for companies. Combines product design, engineering, and applied AI to deliver end-to-end solutions from prototype to production.",
    tags: ["AI", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.ingenius.global/career",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ingeniusai",
      },
    ],
  },
  {
    id: "initi8_recruitment",
    title: "Initi8 Recruitment",
    websiteUrl: "https://www.initi8recruitment.com",
    description:
      "International technology-recruitment agency placing permanent and contract talent across software, cloud, data, AI, product, architecture, and leadership roles. Serves clients in the UK, Europe, and the United States.",
    tags: ["Consulting", "ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.initi8recruitment.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/initi8-recruitment",
      },
    ],
  },
  {
    id: "inpulse",
    title: "Inpulse",
    websiteUrl: "https://www.inpulse.ai",
    description:
      "AI-powered sales intelligence platform for B2B teams. Enriches lead data, scores prospects, and automates outreach to help sales and marketing teams focus on high-potential opportunities.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/deepsight/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/inpulseai",
      },
    ],
  },
  {
    id: "institut_français_d'intelligence_artificielle",
    title: "Institut Français d'Intelligence Artificielle",
    websiteUrl: "https://www.institut-ia.com",
    description:
      "French AI research and training institute offering courses, certifications, and applied research projects in machine learning, deep learning, and generative AI. Works with students, professionals, and companies to build AI skills and solutions.",
    tags: ["AI", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/institut-fran%C3%A7ais-d-intelligence-artificielle",
      },
    ],
  },
  {
    id: "interex_group",
    title: "InterEx Group",
    websiteUrl: "https://interex-group.com",
    description:
      "Global technology recruitment and consulting firm specializing in data, ERP, and CRM transformation. Connects enterprises with specialized talent and delivers project-based, outcome-driven technology programs.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://interex-group.com/join-us",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/interex-group",
      },
    ],
  },
  {
    id: "interstellar_lab",
    title: "Interstellar Lab",
    websiteUrl: "https://interstellarlab.com",
    description:
      "Deep-tech company building AI-powered biospheric systems and autonomous greenhouses. Its BioPods optimize plant cultivation for cosmetics, fragrance, pharmaceutical, and nutraceutical industries on Earth, while supporting plant research in space.",
    tags: ["AI", "Climate", "France"],
    extraLinks: [
      {
        label: "Careers page (Greenhouse)",
        url: "https://job-boards.greenhouse.io/interstellarlab",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/interstellar-lab",
      },
    ],
  },
  {
    id: "jobadder",
    title: "JobAdder",
    websiteUrl: "https://jobadder.com",
    description:
      "Cloud-based recruitment software for staffing agencies and HR teams. Provides applicant tracking, candidate management, job posting, and reporting tools to streamline hiring workflows.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobadder.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/jobadder-com",
      },
    ],
  },
  {
    id: "jobgether",
    title: "Jobgether",
    websiteUrl: "https://jobgether.com",
    description:
      "Remote job board and career platform focused on flexible and location-independent roles. Aggregates remote opportunities across tech, marketing, customer support, and more, with company profiles and salary insights.",
    tags: ["SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobgether.com/remote-jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/jobgether",
      },
    ],
  },
  {
    id: "joko",
    title: "Joko",
    websiteUrl: "https://home.joko.com",
    description:
      "Cashback and rewards app that gives users money back on everyday purchases. Partners with major retailers and brands to offer automatic cashback when shopping online or in-store via linked cards.",
    tags: ["FinTech", "Ecommerce", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/joko/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/jokoapp",
      },
    ],
  },
  {
    id: "jus_mundi",
    title: "Jus Mundi",
    websiteUrl: "https://jusmundi.com",
    description:
      "Legal research platform specializing in international arbitration and public international law. Provides access to case law, treaties, awards, and scholarly content with AI-powered search for lawyers and academics.",
    tags: ["LegalTech", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://jus-mundi.welcomekit.co",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/jus-mundi",
      },
    ],
  },
  {
    id: "justrelate",
    title: "JustRelate",
    websiteUrl: "https://www.justrelate.com",
    description:
      "Digital agency and software studio building web and mobile products for startups and enterprises. Offers product strategy, UX/UI design, and full-stack development with a focus on scalable, user-centric solutions.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.justrelate.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/justrelate-group",
      },
    ],
  },
  {
    id: "kaisa",
    title: "Kaisa",
    websiteUrl: "https://www.kaisa.io",
    description:
      "Customer engagement platform for high-consideration purchases such as cars and marketplaces. Combines conversational data, AI voice agents, and automation to personalize buyer journeys and improve conversion across channels.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.kaisa.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/kaisa-io",
      },
    ],
  },
  {
    id: "kameleoon",
    title: "Kameleoon",
    websiteUrl: "https://www.kameleoon.com",
    description:
      "AI-powered experimentation and personalization platform for digital products and marketing. Helps teams run A/B and feature experiments, manage feature rollouts, personalize experiences, and use AI to build and optimize customer journeys.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://career.kameleoon.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/kameleoon",
      },
    ],
  },
  {
    id: "kapela",
    title: "Kapela",
    websiteUrl: "https://www.kapela.fr",
    description:
      "French IT consulting and software-engineering firm within the Constellation group. Helps enterprises modernize information systems through custom software, data, sovereign AI, cloud-native architecture, DevOps, and digital-transformation programs.",
    tags: ["AI", "Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Constellation)",
        url: "https://recrutement.constellation.fr/constellation",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/kapelabyconstellation",
      },
    ],
  },
  {
    id: "katchme",
    title: "KatchMe",
    websiteUrl: "https://www.katchme.fr",
    description:
      "Paris- and Bordeaux-based recruitment firm specializing in IT, digital, sales, and finance. Places candidates in permanent roles and freelance missions, including executive search through its Black Search practice.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.katchme.fr/offres-emploi-it-digital-finance-sales",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/katchme2",
      },
    ],
  },
  {
    id: "kbrw",
    title: "Kbrw",
    websiteUrl: "https://kbrw.com",
    description:
      "Supply chain software publisher offering OMS and WMS solutions for retailers, luxury brands, and industrial companies. Orchestrates orders, inventory, and fulfillment in real time across complex, multi-channel environments.",
    tags: ["SaaS", "Data", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.kbrw.fr/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/kbrw",
      },
    ],
  },
  {
    id: "kicklox",
    title: "Kicklox",
    websiteUrl: "https://www.kicklox.com",
    description:
      "French engineering and technology talent platform connecting companies with freelance and permanent engineers, developers, designers, and consultants. Provides AI-assisted matching, sourcing, contracting, and project delivery support.",
    tags: ["AI", "Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://app.kicklox.com/missions",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/kicklox",
      },
    ],
  },
  {
    id: "klara",
    title: "Klara",
    websiteUrl: "https://www.klarahr.com",
    description:
      "Employee development and skills platform for frontline and deskless teams. Uses AI to map skills, track progress, and guide training and career paths, helping managers improve performance and retention.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/madtech/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/klarahr",
      },
    ],
  },
  {
    id: "kolsquare",
    title: "Kolsquare",
    websiteUrl: "https://www.kolsquare.com",
    description:
      "Influencer marketing platform that uses AI and big data to find creators, manage campaigns, and measure ROI. Covers Instagram, TikTok, YouTube, and other social networks for brands and agencies.",
    tags: ["AI", "Media", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://kolsquareteamblue.teamtailor.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/kolsquare",
      },
    ],
  },
  {
    id: "komodo",
    title: "Komodo",
    websiteUrl: "https://www.komodohealth.com",
    description:
      "Healthcare data and AI company building a large-scale patient journey map. Provides analytics and insights for life sciences, payers, and providers to improve treatments, access, and outcomes.",
    tags: ["HealthTech", "Data", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Greenhouse)",
        url: "https://job-boards.greenhouse.io/komodohealth",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/komodo-health",
      },
    ],
  },
  {
    id: "kong",
    title: "Kong",
    websiteUrl: "https://konghq.com",
    description:
      "API and AI connectivity platform company. Provides API gateway, service mesh, and AI gateway technology that helps organizations secure, route, govern, observe, and monetize traffic across APIs, LLMs, and AI services.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/kong",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/konghq",
      },
    ],
  },
  {
    id: "koyeb",
    title: "Koyeb",
    websiteUrl: "https://www.koyeb.com",
    description:
      "Serverless platform for deploying and running applications, APIs, and workers globally. Lets developers ship from Git or containers without managing servers or Kubernetes, with automatic scaling and edge deployment.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.koyeb.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/koyeb",
      },
    ],
  },
  {
    id: "kpmg",
    title: "KPMG",
    websiteUrl: "http://www.kpmg.com",
    description:
      "Global professional services firm offering audit, tax, and advisory services. Helps organizations with financial reporting, risk, compliance, strategy, and digital transformation across industries.",
    tags: ["Consulting", "FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://kpmg.com/xx/en/careers/job-search.html",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/kpmg",
      },
    ],
  },
  {
    id: "kyriba",
    title: "Kyriba",
    websiteUrl: "https://www.kyriba.com",
    description:
      "Cloud treasury and liquidity performance platform for CFOs and treasurers. Centralizes cash management, payments, forecasting, and risk to give real-time visibility and control over global liquidity.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/kyriba/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/kyriba",
      },
    ],
  },
  {
    id: "l_acoustics",
    title: "L-Acoustics",
    websiteUrl: "https://www.l-acoustics.com",
    description:
      "Professional audio company designing and manufacturing loudspeakers, amplifiers, software, and immersive sound systems. Serves live events, festivals, venues, houses of worship, hospitality, retail, and residential installations worldwide.",
    tags: ["AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://lgroup.wd3.myworkdayjobs.com/L-Acoustics_Group_career",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/l-acoustics",
      },
    ],
  },
  {
    id: "lagardère_travel_retail",
    title: "Lagardère Travel Retail",
    websiteUrl: "https://www.lagardere-tr.com",
    description:
      "Global travel retail operator running shops and restaurants in airports and train stations. Manages duty-free, fashion, travel essentials, and dining brands such as Relay and Aelia across dozens of countries.",
    tags: ["Ecommerce", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.lagardere-tr.com/join-us/join-us",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lagarderetravelretail",
      },
    ],
  },
  {
    id: "lago",
    title: "Lago",
    websiteUrl: "https://getlago.com",
    description:
      "Open-source billing infrastructure for usage-based and subscription pricing. Provides APIs and dashboards to meter usage, configure plans, generate invoices, and sync with payment providers and accounting tools.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://getlago.com/hiring",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/getlago",
      },
    ],
  },
  {
    id: "larian",
    title: "Larian",
    websiteUrl: "https://larian.com",
    description:
      "Independent video-game developer and publisher known for the Divinity series and Baldur's Gate 3. Creates large-scale RPGs with its proprietary Divinity Engine, operating studios across Europe, Asia, and North America.",
    tags: ["Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://larian.com/careers/search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/larian-studios",
      },
    ],
  },
  {
    id: "launchmetrics",
    title: "Launchmetrics",
    websiteUrl: "https://www.launchmetrics.com",
    description:
      "Brand performance cloud for fashion, luxury, and beauty. Combines media monitoring, influencer data, and event management to measure campaign impact and optimize marketing strategies.",
    tags: ["Media", "Data", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.launchmetrics.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/launchmetrics",
      },
    ],
  },
  {
    id: "le_wagon",
    title: "Le Wagon",
    websiteUrl: "https://www.lewagon.com",
    description:
      "Tech bootcamp offering intensive courses in web development, data, and AI. Trains students and professionals through live, project-based programs on campus and online, with career support.",
    tags: ["ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Notion)",
        url: "https://lewagon.notion.site/career-at-le-wagon",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/school/le-wagon",
      },
    ],
  },
  {
    id: "leadfeeder",
    title: "Leadfeeder",
    websiteUrl: "https://www.leadfeeder.com",
    description:
      "B2B website-visitor identification and sales-intelligence platform. Helps marketing and sales teams identify companies visiting their site, understand intent and behavior, enrich accounts, and prioritize outbound and account-based marketing.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.leadfeeder.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/leadfeeder",
      },
    ],
  },
  {
    id: "leboncoin",
    title: "Leboncoin",
    websiteUrl: "https://www.leboncoin.fr",
    description:
      "Leading French online marketplace for classified ads. Connects buyers and sellers for real estate, cars, jobs, home goods, and services, with both consumer and professional listings.",
    tags: ["Ecommerce", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.leboncoin.fr/boutique/11532/postulez_aux_offres_d_emploi_leboncoin.htm",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/leboncoin",
      },
    ],
  },
  {
    id: "ledger",
    title: "Ledger",
    websiteUrl: "https://www.ledger.com",
    description:
      "Crypto security company designing hardware wallets and software for self-custody of digital assets. Provides devices and apps to store, manage, and transact with cryptocurrencies and NFTs securely.",
    tags: ["FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/ledger",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ledgerhq",
      },
    ],
  },
  {
    id: "lefty",
    title: "Lefty",
    websiteUrl: "https://lefty.io",
    description:
      "Influencer-marketing platform for brands and agencies. Helps teams discover and qualify creators, manage ambassador relationships, track content, automate reporting, measure performance, and benchmark competitors.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/lefty/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lefty",
      },
    ],
  },
  {
    id: "lemlist",
    title: "Lemlist",
    websiteUrl: "https://www.lemlist.com",
    description:
      "AI-powered sales engagement platform for multichannel outbound. Combines lead database, enrichment, and automated sequences across email, LinkedIn, calls, and messaging to personalize outreach at scale.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/lemlist",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lemlist",
      },
    ],
  },
  {
    id: "lexifi",
    title: "LexiFi",
    websiteUrl: "https://www.lexifi.com",
    description:
      "Financial-software company for derivatives and structured products. Provides pricing, lifecycle management, document generation, and risk tools for banks, asset managers, insurers, brokers, and fintech firms.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.lexifi.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lexifi",
      },
    ],
  },
  {
    id: "licorne_society",
    title: "Licorne Society",
    websiteUrl: "https://www.licornesociety.com",
    description:
      "Recruitment firm specialized in tech, digital, and startups. Connects startups and scale-ups with candidates in engineering, data, product, sales, marketing, and operations across France and Europe.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.licornesociety.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/licorne-society",
      },
    ],
  },
  {
    id: "lightdash",
    title: "Lightdash",
    websiteUrl: "https://www.lightdash.com",
    description:
      "Open-source, AI-first BI platform for modern data teams. Connects to dbt and data warehouses to define metrics once and expose them via dashboards, AI agents, and embedded analytics.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/lightdash",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lightdash",
      },
    ],
  },
  {
    id: "lightspeed",
    title: "Lightspeed",
    websiteUrl: "https://www.lightspeedhq.com",
    description:
      "Cloud commerce platform providing POS, payments, inventory, and ecommerce for retail and hospitality. Unifies in-store and online sales, procurement, and reporting for merchants worldwide.",
    tags: ["Ecommerce", "FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.lightspeedhq.com/careers/openings",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lightspeedcommerce",
      },
    ],
  },
  {
    id: "limova.ai",
    title: "Limova.ai",
    websiteUrl: "https://www.limova.ai",
    description:
      "Platform of autonomous AI agents for business operations. Automates legal documents, compliance checks, marketing, sales, and customer tasks by connecting to everyday tools via chat interfaces.",
    tags: ["AI", "LegalTech", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/limova",
      },
    ],
  },
  {
    id: "linear",
    title: "Linear",
    websiteUrl: "https://linear.app",
    description:
      "Product development system for software teams. Combines issue tracking, roadmaps, and AI-powered workflows to plan, build, and ship products with tight integration to code and CI/CD.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://linear.app/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/linearapp",
      },
    ],
  },
  {
    id: "liss_solutions",
    title: "Liss Solutions",
    websiteUrl: "https://lisssolutions.com",
    description:
      "Digital agency providing web and app development, UI/UX design, branding, e-commerce, digital marketing, SEO, and AI-enabled automation. Helps businesses build and grow custom digital experiences.",
    tags: ["AI", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/liss-solutions",
      },
    ],
  },
  {
    id: "lity",
    title: "Lity",
    websiteUrl: "https://lity.so",
    description:
      "Multi-specialist recruitment agency covering tech, sales, marketing, finance, legal, and people roles. Supports startups and large companies across France with permanent and freelance hiring.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://lity.so/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lityso",
      },
    ],
  },
  {
    id: "lokad",
    title: "Lokad",
    websiteUrl: "https://www.lokad.com",
    description:
      "AI-native supply-chain optimization platform. Combines probabilistic forecasting, machine learning, and quantitative decision automation to help companies improve inventory, pricing, purchasing, and production planning.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.lokad.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lokad",
      },
    ],
  },
  {
    id: "lr_technologies",
    title: "LR Technologies",
    websiteUrl: "https://lrtechnologies.fr",
    description:
      "French engineering and technology consulting group supporting complex industrial projects. Provides expertise in AI, cybersecurity, critical software, embedded systems, energy, aerospace, automotive, rail, defense, and industrial operations.",
    tags: ["AI", "Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://groupelrtechnologies.teamtailor.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lr-technologies---groupe",
      },
    ],
  },
  {
    id: "lseg",
    title: "LSEG",
    websiteUrl: "https://www.lseg.com",
    description:
      "Global financial markets infrastructure and data provider. Operates the London Stock Exchange and offers data & analytics, indices, risk intelligence, trading, clearing, and post-trade services.",
    tags: ["FinTech", "Data", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://lseg.wd3.myworkdayjobs.com/Careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/london-stock-exchange-group",
      },
    ],
  },
  {
    id: "luma_ai",
    title: "Luma AI",
    websiteUrl: "https://lumalabs.ai",
    description:
      "Creative AI platform for generating and editing video, images, and 3D content. Provides AI agents and models that assist with visual creation from concept to final render.",
    tags: ["AI", "Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://lumalabs.ai/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lumalabsai",
      },
    ],
  },
  {
    id: "lumapps",
    title: "Lumapps",
    websiteUrl: "https://www.lumapps.com",
    description:
      "Employee experience platform combining intranet, communications, AI, and workflows. Connects employees, tools, and knowledge in a unified hub for internal comms, learning, and operations.",
    tags: ["SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://job.lumapps.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lumapps",
      },
    ],
  },
  {
    id: "lumiform",
    title: "Lumiform",
    websiteUrl: "https://lumiformapp.com",
    description:
      "Mobile-first operations platform for frontline teams. Helps multi-site businesses digitize inspections, audits, checklists, training, and corrective actions while turning field data into compliance reporting and operational analytics.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Join)",
        url: "https://join.com/companies/lumiform",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lumiform",
      },
    ],
  },
  {
    id: "lumy",
    title: "Lumy",
    websiteUrl: "https://lumy.studio",
    description:
      "Creative technology studio building AI-enabled digital products, interactive experiences, and generative tools. Combines design, engineering, and AI to help brands and teams create and scale new digital experiences.",
    tags: ["AI", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Join)",
        url: "https://join.com/companies/lumy",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lumy-agency",
      },
    ],
  },
  {
    id: "lyceum",
    title: "Lyceum",
    websiteUrl: "https://lyceum.technology",
    description:
      "Sovereign European AI cloud for open-source model inference and GPU compute. Provides serverless inference APIs, GPU virtual machines, dedicated clusters, and European data-center infrastructure for AI workloads.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://lyceum.technology/company/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/lyceum-technology",
      },
    ],
  },
  {
    id: "madbox",
    title: "Madbox",
    websiteUrl: "https://madbox.io",
    description:
      "Mobile gaming studio that creates and self-publishes casual games for a global audience. Focuses on hyper-casual and hybrid-casual titles with large-scale user acquisition and live operations.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.madbox.io",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/madbox",
      },
    ],
  },
  {
    id: "mallow",
    title: "Mallow",
    websiteUrl: "https://mallow.fr",
    description:
      "Edtech startup creating screen-free audio learning experiences for children. Combines storytelling, voice interaction, and AI to build educational games that develop concentration, memory, and confidence.",
    tags: ["AI", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/mallow-kids",
      },
    ],
  },
  {
    id: "malou",
    title: "Malou",
    websiteUrl: "https://www.malou.io",
    description:
      "AI-powered marketing platform for multi-location restaurant groups. Centralizes local SEO, listings, reviews, and social media to improve visibility, attract diners, and automate reputation management.",
    tags: ["AI", "Media", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/malou/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/malou",
      },
    ],
  },
  {
    id: "mambu",
    title: "Mambu",
    websiteUrl: "https://mambu.com",
    description:
      "Cloud-native core banking platform for lenders and financial institutions. Provides composable SaaS infrastructure for deposits, loans, and digital banking products with open APIs and integrations.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers-mambu.icims.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/mambu",
      },
    ],
  },
  {
    id: "mastercard",
    title: "Mastercard",
    websiteUrl: "https://www.mastercard.com",
    description:
      "Global payments technology company operating one of the world’s largest card networks. Enables secure electronic transactions for consumers, merchants, and financial institutions across debit, credit, and digital payments.",
    tags: ["FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.mastercard.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/mastercard",
      },
    ],
  },
  {
    id: "matter_labs",
    title: "Matter Labs",
    websiteUrl: "https://matterlabs.com",
    description:
      "Blockchain infrastructure company building Prividium, an institutional platform for digital-asset services, and zero-knowledge technology for scalable, privacy-preserving finance. Develops zkSync and related cryptographic systems.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/matter-labs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/matter-labs",
      },
    ],
  },
  {
    id: "medusa",
    title: "Medusa",
    websiteUrl: "https://medusajs.com",
    description:
      "Open-source, headless commerce platform for building custom ecommerce experiences. Provides a modular backend with APIs for products, cart, checkout, payments, and order management, designed for developers.",
    tags: ["Ecommerce", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://medusajs.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/medusajs",
      },
    ],
  },
  {
    id: "meetic",
    title: "Meetic",
    websiteUrl: "https://www.meetic-europe.com",
    description:
      "European dating and social-discovery group within Match Group. Operates dating brands including Meetic, Match, DisonsDemain, OurTime, and LoveScout, combining product, AI, data, marketing, trust-and-safety, and customer-care capabilities.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.meetic-europe.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/meetic",
      },
    ],
  },
  {
    id: "meltwater",
    title: "Meltwater",
    websiteUrl: "https://www.meltwater.com",
    description:
      "Media and consumer intelligence platform for PR, marketing, and insights teams. Monitors news, social media, and online conversations, and uses AI to analyze sentiment, trends, and brand perception.",
    tags: ["Media", "AI", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://meltwatercareers.ttcportals.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/meltwater",
      },
    ],
  },
  {
    id: "meritis",
    title: "Meritis",
    websiteUrl: "https://meritis.fr",
    description:
      "IT and digital transformation consulting group. Supports clients with IT strategy, project management, software engineering, data, cloud, cybersecurity, and finance-related technology projects.",
    tags: ["ITServices", "Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://meritis.fr/home-career",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/meritis-b-corp%E2%84%A2",
      },
    ],
  },
  {
    id: "metabase",
    title: "Metabase",
    websiteUrl: "https://www.metabase.com",
    description:
      "Open-source business intelligence and analytics platform. Lets teams explore data, build dashboards, and ask questions via a visual interface or AI, with options to embed analytics in other products.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.metabase.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/metabase",
      },
    ],
  },
  {
    id: "micro1",
    title: "micro1",
    websiteUrl: "https://www.micro1.ai",
    description:
      "AI data lab providing expert human data, reinforcement-learning environments, and evaluation infrastructure for frontier models and agents. Helps AI labs and enterprises train, benchmark, and improve AI systems across software, robotics, healthcare, and enterprise domains.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.micro1.ai/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/micro1",
      },
    ],
  },
  {
    id: "mind7_consulting",
    title: "Mind7 Consulting",
    websiteUrl: "https://mind7.com",
    description:
      "Consulting and services group helping organizations with digital transformation, IT strategy, and sustainable tech. Combines project management, microservices architecture, data engineering, and Green IT expertise.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/mind7/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/groupe-mind7-consulting",
      },
    ],
  },
  {
    id: "minitap",
    title: "minitap",
    websiteUrl: "https://www.minitap.ai",
    description:
      "AI quality-assurance platform for mobile and web applications. Its agent, mini, understands product specs, tickets, and codebases to map user journeys, test releases, investigate failures, and produce actionable QA reports.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.minitap.ai/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/minitap-ai",
      },
    ],
  },
  {
    id: "mintlify",
    title: "Mintlify",
    websiteUrl: "https://www.mintlify.com",
    description:
      "AI-native documentation platform for developer teams. Helps teams create, host, maintain, and improve technical documentation with AI authoring, codebase-aware agents, search, analytics, and developer-facing product experiences.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.mintlify.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/mintlify",
      },
    ],
  },
  {
    id: "miralia",
    title: "Miralia",
    websiteUrl: "https://miralia.ai",
    description:
      "AI company building applied AI products and services. Develops AI-enabled solutions for business workflows, data, and automation, with a focus on practical deployment and enterprise adoption.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/miralia",
      },
    ],
  },
  {
    id: "mistral",
    title: "Mistral",
    websiteUrl: "https://mistral.ai",
    description:
      "French AI company developing large language models and an enterprise AI platform. Offers open-weight models, custom model training, and sovereign AI infrastructure for deploying assistants and agents from cloud to edge.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/mistral.ai",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/mistralai",
      },
    ],
  },
  {
    id: "mobiapps",
    title: "Mobiapps",
    websiteUrl: "https://mobiapps.fr",
    description:
      "Mobile and digital agency designing, developing, and managing multi-platform apps and enterprise mobility solutions. Covers UX/UI, native and hybrid development, testing, and mobile device management for businesses.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://mobiapps.fr/job/nos-offres-demploi",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/mobiappsfr",
      },
    ],
  },
  {
    id: "molotov",
    title: "Molotov",
    websiteUrl: "https://www.molotov.tv",
    description:
      "Streaming TV platform aggregating live channels, replay, and on-demand content in a unified interface. Provides free and premium plans with cloud recording, multi-screen support, and advanced discovery features.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/molotov/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/molotov-tv",
      },
    ],
  },
  {
    id: "monday_com",
    title: "monday.com",
    websiteUrl: "https://monday.com",
    description:
      "AI-powered work-management platform for projects, CRM, service desks, software development, and business operations. Combines no-code workflows, automations, dashboards, integrations, and AI agents to help teams execute work at scale.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://monday.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/mondaydotcom",
      },
    ],
  },
  {
    id: "monster_theater",
    title: "Monster Theater",
    websiteUrl: "https://www.monstertheater.games",
    description:
      "Independent game developer and publisher making unconventional, comedic, and experimental games. Builds original titles such as Atomic Owl and The Dark Queen of Mortholme, while supporting creators through its Phantom Program.",
    tags: ["Media", "Worldwide"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/monster-theater",
      },
    ],
  },
  {
    id: "montreal_associates",
    title: "Montreal Associates",
    websiteUrl: "https://www.montrealassociates.com",
    description:
      "Specialist technology recruitment and workforce-solutions firm serving Europe and North America. Places talent in SAP, Salesforce, ServiceNow, Microsoft, cloud, data, cybersecurity, AI, and software-engineering roles.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.montrealassociates.com/uk/candidates/job-search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/montreal-associates",
      },
    ],
  },
  {
    id: "moriarty_group",
    title: "Moriarty Group",
    websiteUrl: "https://www.moriartygroup.ie",
    description:
      "Irish family-owned retail and hospitality group operating SuperValu supermarkets, hotels, and food-service businesses in Dublin. Provides grocery retail, fresh food, accommodation, hospitality, and customer-service services.",
    tags: ["Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.moriartygroup.ie/careers.html",
      },
    ],
  },
  {
    id: "mui",
    title: "MUI",
    websiteUrl: "https://mui.com",
    description:
      "Open-source React component library and design system toolkit. Provides Material UI, Base UI, and advanced components (data grid, date pickers, charts) to help teams build accessible, production-ready interfaces.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://mui.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/mui",
      },
    ],
  },
  {
    id: "multiversx",
    title: "MultiversX",
    websiteUrl: "https://multiversx.com",
    description:
      "Layer-1 blockchain infrastructure company building scalable, secure, and interoperable decentralized networks. Provides adaptive state sharding, Secure Proof of Stake, smart contracts, developer tooling, and enterprise blockchain solutions.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/multiversx",
      },
    ],
  },
  {
    id: "murex",
    title: "Murex",
    websiteUrl: "https://www.murex.com",
    description:
      "Enterprise software platform for cross-asset trading, risk management, and post-trade processing. Serves banks, asset managers, and corporates with an integrated front-to-back solution for derivatives, securities, and commodities.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://murex.wd3.myworkdayjobs.com/MurexCareerPage1",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/murex",
      },
    ],
  },
  {
    id: "mwm",
    title: "MWM",
    websiteUrl: "https://mwm.ai",
    description:
      "Mobile-app technology company covering creation, growth, operations, publishing, and data intelligence. Known for creative apps in music, photo, and video, it also offers AI tools for building and launching native mobile apps.",
    tags: ["AI", "Media", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://mwm.teamtailor.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/mwmcompany",
      },
    ],
  },
  {
    id: "my.games",
    title: "MY.GAMES",
    websiteUrl: "https://my.games",
    description:
      "European video game developer and publisher with over a billion registered users. Creates and operates mobile, PC, and console titles across genres including shooters, strategy, and RPGs, plus a premium publishing label.",
    tags: ["Gaming", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.my.games",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/mygames",
      },
    ],
  },
  {
    id: "myconnectedcompany",
    title: "myConnectedCompany",
    websiteUrl: "https://www.myconnectedcompany.com",
    description:
      "Digital workplace consultancy and IT services firm. Helps companies with digital transformation, VIP/Apple support, workspace design, and employee experience through consulting, managed services, and custom tools.",
    tags: ["ITServices", "Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page (SmartRecruiters)",
        url: "https://careers.smartrecruiters.com/EVERIENCE/myconnectedcompany",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/myconnectedcompany",
      },
    ],
  },
  {
    id: "myedspace",
    title: "myEdSpace",
    websiteUrl: "https://myedspace.co.uk",
    description:
      "Online education platform offering live, interactive group lessons for UK students. Combines expert teachers, structured curriculum, and a learning platform with recordings, workbooks, and practice for KS3, GCSE, and A-level.",
    tags: ["Europe"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/myedspacecareers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/myedspace",
      },
    ],
  },
  {
    id: "n8n",
    title: "n8n",
    websiteUrl: "https://n8n.io",
    description:
      "Workflow automation platform with native AI capabilities. Enables teams to visually build and code-customize automations and AI agents that connect apps, APIs, and data sources, with self-hosted or cloud deployment.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://n8n.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/n8n",
      },
    ],
  },
  {
    id: "nabla",
    title: "Nabla",
    websiteUrl: "https://www.nabla.com",
    description:
      "Clinical AI company building ambient documentation, dictation, coding, and agentic workflow tools for healthcare. Integrates with Epic and major EHRs to help clinicians reduce administrative burden and focus on patient care.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/nabla",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/nablahq",
      },
    ],
  },
  {
    id: "nagarro",
    title: "Nagarro",
    websiteUrl: "https://www.nagarro.com",
    description:
      "Global digital-engineering and AI consulting company. Helps enterprises build intelligent products and platforms through software engineering, cloud, data, AI, automation, testing, ERP/CRM, and digital transformation.",
    tags: ["AI", "Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.nagarro.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/nagarro",
      },
    ],
  },
  {
    id: "natixis",
    title: "Natixis",
    websiteUrl: "https://www.interepargne.natixis.com",
    description:
      "Leading French provider of employee savings and retirement products. Manages company savings plans, pension schemes, and investment funds for corporate clients and individual savers.",
    tags: ["FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.interepargne.natixis.com/epargnants/a-propos/rejoignez-nous",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/natixis-interepargne",
      },
    ],
  },
  {
    id: "nekki",
    title: "Nekki",
    websiteUrl: "https://nekki.com",
    description:
      "Game developer and publisher behind the Shadow Fight and Vector franchises. Creates mobile, PC, and console games and develops Cascadeur, an AI-assisted animation tool for physics-based character animation.",
    tags: ["AI", "Media", "Worldwide"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/nekki",
      },
    ],
  },
  {
    id: "neo4j",
    title: "Neo4j",
    websiteUrl: "https://neo4j.com",
    description:
      "Graph database and graph intelligence platform. Stores and queries data as nodes and relationships to power use cases like fraud detection, recommendations, master data management, and AI knowledge graphs.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://neo4j.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/neo4j",
      },
    ],
  },
  {
    id: "neomi",
    title: "Neomi",
    websiteUrl: "https://neomi.immo",
    description:
      "French proptech platform simplifying collaboration between real-estate developers, banks, and guarantors. Helps manage project financing, documentation, workflows, and funding follow-up across the development lifecycle.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://neomi.immo/carriere",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/neomi-immo",
      },
    ],
  },
  {
    id: "neon",
    title: "Neon",
    websiteUrl: "https://neon.com",
    description:
      "Serverless Postgres platform that separates compute and storage. Provides instant database branching, scale-to-zero, and a modern developer experience for building backend services and AI applications.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.databricks.com/company/careers/open-positions",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/neondatabase",
      },
    ],
  },
  {
    id: "neosoft",
    title: "Neosoft",
    websiteUrl: "https://www.neosoft.fr",
    description:
      "French digital-transformation consulting group with expertise across AI, cloud, cybersecurity, data, software engineering, agility, and enterprise systems. Helps organizations design, build, secure, and scale digital products and platforms.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://neosoft.wd3.myworkdayjobs.com/neo-soft",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/neosoft-",
      },
    ],
  },
  {
    id: "new_tales",
    title: "New Tales",
    websiteUrl: "https://www.newtales.com",
    description:
      "Independent video game publisher and developer. Partners with external studios to publish titles internationally and builds its own IPs, covering PC, console, mobile, and VR with community-centric marketing.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.newtales.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/newtales",
      },
    ],
  },
  {
    id: "nexen",
    title: "Nexen",
    websiteUrl: "https://nexen-tech.fr",
    description:
      "Virtual Power Plant (VPP) software for residential and commercial batteries. Aggregates distributed storage to optimize self-consumption and participate in grid flexibility markets using AI-driven control.",
    tags: ["Climate", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://nexen-tech.fr/carrieres",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/nexen-grid-technologies",
      },
    ],
  },
  {
    id: "nextcloud",
    title: "Nextcloud",
    websiteUrl: "https://nextcloud.com",
    description:
      "Open-source content-collaboration and digital-sovereignty platform. Provides self-hosted file sharing, communication, office collaboration, workflow automation, and privacy-preserving AI tools for organizations and public institutions.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://nextcloud.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/nextcloud-gmbh",
      },
    ],
  },
  {
    id: "nexters",
    title: "Nexters",
    websiteUrl: "https://www.nexters.com",
    description:
      "International game developer and publisher creating accessible mobile games with deep progression, multiplayer, and storytelling systems. Known for Hero Wars, Island Hoppers, and other free-to-play titles.",
    tags: ["Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.nexters.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/nexters",
      },
    ],
  },
  {
    id: "nexway",
    title: "Nexway",
    websiteUrl: "https://www.nexway.com",
    description:
      "Global eCommerce and payment solutions provider acting as Merchant of Record. Helps software and digital businesses scale with subscription management, tax compliance, fraud prevention, and worldwide payment acceptance.",
    tags: ["Ecommerce", "FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.nexway.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/nexway",
      },
    ],
  },
  {
    id: "no_code_factory",
    title: "Nocode Factory",
    websiteUrl: "https://www.nocodefactory.fr",
    description:
      "Paris-based no-code and low-code agency building custom web and mobile products, internal tools, automations, and AI-enabled workflows. Supports clients from product definition through design, development, launch, and optimization.",
    tags: ["AI", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.nocodefactory.fr/rejoindre-lequipe",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/nocode-factory",
      },
    ],
  },
  {
    id: "nonplusultra",
    title: "Nonplusultra",
    websiteUrl: "https://nonplusultra.eu",
    description:
      "EMEA Retail as a Service partner for consumer electronics brands. Manages distribution, field sales, data intelligence, and marketplace operations across Europe as an embedded retail team.",
    tags: ["Ecommerce", "Consulting", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://nonplusultra.eu/career",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/nonplusultra",
      },
    ],
  },
  {
    id: "noota",
    title: "Noota",
    websiteUrl: "https://www.noota.io",
    description:
      "AI meeting and interview assistant that records, transcribes, summarizes, and turns conversations into structured follow-up. Automates meeting notes, action items, emails, and CRM or ATS updates for recruiters and business teams.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.noota.io/join-us",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/noota",
      },
    ],
  },
  {
    id: "notion",
    title: "Notion",
    websiteUrl: "https://www.notion.com",
    description:
      "All-in-one AI workspace for notes, docs, wikis, databases, and project management. Combines structured knowledge with AI writing, Q&A, and agents to automate tasks across teams.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.notion.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/notionhq",
      },
    ],
  },
  {
    id: "novaspace",
    title: "Novaspace",
    websiteUrl: "https://nova.space",
    description:
      "Global consulting and market-intelligence firm focused on the space sector. Provides strategy, technology consulting, market data, training, and executive summits across satellite, ground, defence, and space-industry markets.",
    tags: ["Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/novaspace",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/novaspace-leadingconsulting",
      },
    ],
  },
  {
    id: "novutech",
    title: "Novutech",
    websiteUrl: "https://www.novutech.com",
    description:
      "Finance transformation partner for European scale-ups. Implements and integrates NetSuite and adjacent finance tools, and builds AI-powered workflows to automate quote-to-cash and reporting.",
    tags: ["FinTech", "ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.novutech.com/company/career",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/novutech",
      },
    ],
  },
  {
    id: "numeral",
    title: "Numeral",
    websiteUrl: "https://www.numeral.com",
    description:
      "AI-native tax-compliance platform for digital businesses. Automates sales-tax registration, nexus monitoring, rate calculation, exemption management, filing, and remittance across U.S. and international jurisdictions.",
    tags: ["AI", "FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.numeral.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/numeralhq",
      },
    ],
  },
  {
    id: "nunu_ai",
    title: "Nunu.ai",
    websiteUrl: "https://nunu.ai",
    description:
      "AI-native engineering company building multimodal AI agents for game and software QA. Its agents test and play games on real devices, helping teams automate quality assurance, simulate player behavior, and improve live-game experiences.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Notion)",
        url: "https://nunu-ai.notion.site",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/nunu-ai",
      },
    ],
  },
  {
    id: "octopus_energy",
    title: "Octopus Energy",
    websiteUrl: "https://octopus.energy",
    description:
      "Global clean-energy and technology group. Provides renewable electricity, smart tariffs, EV charging, heat pumps, solar and battery solutions, and Kraken software for energy retailers, utilities, and grid operators.",
    tags: ["AI", "Climate", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://octopus.energy/careers/join-us",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/octopusenergy",
      },
    ],
  },
  {
    id: "ocus",
    title: "Ocus",
    websiteUrl: "https://www.ocus.com",
    description:
      "Visual-tech company providing end-to-end imagery services for businesses. Combines a global creator network with AI-powered moderation, editing, and visual-performance tools to produce and optimize photos and videos at scale.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/ocus/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ocus",
      },
    ],
  },
  {
    id: "odaseva",
    title: "Odaseva",
    websiteUrl: "https://www.odaseva.com",
    description:
      "Enterprise data platform for Salesforce. Provides backup, archiving, encryption, masking, and data movement to secure and manage large-scale Salesforce data across orgs and regions.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/odaseva",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/odaseva",
      },
    ],
  },
  {
    id: "odyssee_technologies",
    title: "Odyssee Technologies",
    websiteUrl: "https://www.odyssee-technologies.com",
    description:
      "French precision-mechanics manufacturer serving aerospace, defense, energy, space, and industrial customers. Provides machining, grinding, electroerosion, assembly, quality control, and increasingly automated and AI-enabled production capabilities.",
    tags: ["France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/odyssee-technologies",
      },
    ],
  },
  {
    id: "ogury",
    title: "Ogury",
    websiteUrl: "https://www.ogury.com",
    description:
      "Global adtech company delivering personified, privacy-first advertising. Uses consented personas and attention-optimized formats to activate audiences across mobile, in-app, and digital channels.",
    tags: ["Media", "AI", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.ogury.com/job-listings",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ogury-ltd",
      },
    ],
  },
  {
    id: "okta",
    title: "Okta",
    websiteUrl: "https://www.okta.com",
    description:
      "Identity and access management platform for workforce and customers. Provides single sign-on, multi-factor authentication, lifecycle management, and API security to connect people safely to applications.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.okta.com/company/careers/job-listing",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/okta-inc-",
      },
    ],
  },
  {
    id: "old_skull_games",
    title: "Old Skull Games",
    websiteUrl: "https://www.oldskullgames.com",
    description:
      "Independent video game studio creating original IPs. Focuses on community-driven development and player-centric design across PC and console titles.",
    tags: ["Gaming", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.oldskullgames.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/old-skull-games",
      },
    ],
  },
  {
    id: "onepoint",
    title: "Onepoint",
    websiteUrl: "https://www.groupeonepoint.com",
    description:
      "International consulting and tech group driving digital transformation. Combines strategy, design, data, AI, cloud, cybersecurity, and software engineering for enterprises and public sector clients.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://onepoint.wd3.myworkdayjobs.com/OnepointFR",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/onepoint",
      },
    ],
  },
  {
    id: "onibi",
    title: "Onibi",
    websiteUrl: "https://www.onibi.gg",
    description:
      "Gaming company building AI-enabled products and experiences for players and game communities. Combines game design, AI, and interactive technology to create engaging player-facing products.",
    tags: ["AI", "Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.onibi.gg/career",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/onibi-inc",
      },
    ],
  },
  {
    id: "openreplay",
    title: "OpenReplay",
    websiteUrl: "https://openreplay.com",
    description:
      "Open-source session replay and product analytics platform. Enables self-hosted replay of user sessions, error tracking, and co-browsing to debug issues and improve UX while keeping data under full control.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/openreplay",
      },
    ],
  },
  {
    id: "opensuccess",
    title: "OpenSuccess",
    websiteUrl: "https://www.opensuccess.fr",
    description:
      "French recruitment and executive-search firm within the OpenSourcing group. Helps companies source, assess, and hire commercial, technical, and leadership talent through market mapping, direct approach, and AI-enabled sourcing.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://candidat.opensourcing.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/opensuccess",
      },
    ],
  },
  {
    id: "orbis",
    title: "Orbis",
    websiteUrl: "https://www.orbis.com",
    description:
      "Global active investment manager applying a fundamental, long-term, contrarian investment philosophy. Manages equity strategies and funds for institutional and individual investors, combining investment research with data, technology, and client operations.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://vhr-orbis.wd3.myworkdayjobs.com/Orbis_Careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/orbis-investment-advisory",
      },
    ],
  },
  {
    id: "orchestrade",
    title: "Orchestrade",
    websiteUrl: "https://www.orchestrade.com",
    description:
      "Cross-asset trading and risk management platform for finance and energy markets. Covers front-to-back workflows for derivatives, commodities, power, gas, emissions, and renewables with real-time risk analytics.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.orchestrade.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/orchestrade",
      },
    ],
  },
  {
    id: "original_games",
    title: "Original Games",
    websiteUrl: "https://originalgames.io",
    description:
      "Mobile-game studio creating relaxing, rewarding casual games. Develops and operates free-to-play titles such as Merge Inn, combining game design, live operations, analytics, and performance marketing.",
    tags: ["Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://originalgames.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/originalgames",
      },
    ],
  },
  {
    id: "orisha",
    title: "Orisha",
    websiteUrl: "https://www.orisha.com",
    description:
      "European B2B software publisher serving retail, real estate, healthcare, agrifood, and construction. Provides sector-specific management software enhanced with AI to automate tasks and support decision-making.",
    tags: ["SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.orisha.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/orisha-group",
      },
    ],
  },
  {
    id: "orki",
    title: "Orki",
    websiteUrl: "https://orki.green",
    description:
      "Climate software for corporate carbon accounting and LCA. Helps companies calculate emissions, define reduction plans, and report in line with regulations and CSR goals.",
    tags: ["Climate", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/orki",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/orkigreen",
      },
    ],
  },
  {
    id: "orus",
    title: "Orus",
    websiteUrl: "https://www.orus.eu",
    description:
      "Digital insurer for SMBs and self-employed professionals. Offers professional liability, multi-risk, and health insurance with instant quotes, flexible contracts, and fast claims handling.",
    tags: ["FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.orus.eu/carrieres",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/orus-insurance",
      },
    ],
  },
  {
    id: "ory",
    title: "Ory",
    websiteUrl: "https://www.ory.com",
    description:
      "Open-source identity and access-management company. Provides authentication, authorization, identity verification, and customer-identity infrastructure that helps organizations secure users, devices, and AI agents.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Personio)",
        url: "https://ory.jobs.personio.de",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ory-corp",
      },
    ],
  },
  {
    id: "osf_digital",
    title: "OSF Digital",
    websiteUrl: "https://osf.digital",
    description:
      "AI-forward, Salesforce-centric digital-transformation consultancy. Helps enterprises modernize commerce, marketing, service, and data operations through Salesforce implementation, Agentforce, multi-agent AI, cloud, and managed services.",
    tags: ["AI", "Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://osf.digital/career/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/osf-digital",
      },
    ],
  },
  {
    id: "outsight",
    title: "Outsight",
    websiteUrl: "https://www.outsight.ai",
    description:
      "Physical AI company turning 3D LiDAR data into spatial intelligence. Tracks people and vehicles in real time to optimize operations, safety, and visitor experience in airports, venues, and infrastructure.",
    tags: ["AI", "Data", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.outsight.ai/company/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/outsight",
      },
    ],
  },
  {
    id: "ovhcloud",
    title: "OVHcloud",
    websiteUrl: "https://www.ovhcloud.com",
    description:
      "Leading European cloud provider offering public and private cloud, VPS, dedicated servers, and web hosting. Operates its own data centers and network to deliver open, reversible, and cost-effective infrastructure.",
    tags: ["ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.ovhcloud.com/search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ovhgroup",
      },
    ],
  },
  {
    id: "ovrsea",
    title: "OVRSEA",
    websiteUrl: "https://www.ovrsea.com",
    description:
      "Digital freight forwarder simplifying international shipping. Combines logistics expertise with a platform for quotes, booking, customs, and real-time tracking across sea, air, and road.",
    tags: ["FinTech", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/ovrsea/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ovrsea",
      },
    ],
  },
  {
    id: "owkin",
    title: "Owkin",
    websiteUrl: "https://www.owkin.com",
    description:
      "AI-powered drug discovery and diagnostics company. Combines multimodal patient data, biological models, and agentic AI to help biopharma companies identify targets, design experiments, and develop better treatments and diagnostics.",
    tags: ["AI", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.owkin.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/owkin",
      },
    ],
  },
  {
    id: "padoa",
    title: "Padoa",
    websiteUrl: "https://www.padoa.fr",
    description:
      "SaaS platform for occupational health and workplace prevention. Connects occupational health services, employers, and employees to manage risk assessments, medical follow-ups, and regulatory compliance.",
    tags: ["HealthTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/padoa/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/padoa",
      },
    ],
  },
  {
    id: "parity",
    title: "Parity",
    websiteUrl: "https://www.parity.io",
    description:
      "Blockchain infrastructure company behind Polkadot and the Polkadot SDK. Builds core protocol components, developer tooling, and modular blockchain frameworks to enable interoperable Web3 networks.",
    tags: ["FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.parity.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/paritytech",
      },
    ],
  },
  {
    id: "pathway",
    title: "Pathway",
    websiteUrl: "https://pathway.com",
    description:
      "Frontier AI research company building post-transformer architectures and models that learn, reason, and adapt continuously. Develops BDH, a memory-and-reasoning architecture, alongside real-time data-processing infrastructure for enterprise AI applications.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://pathway.com/join",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/pathway",
      },
    ],
  },
  {
    id: "patients_know_best",
    title: "Patients Know Best",
    websiteUrl: "https://patientsknowbest.com",
    description:
      "Personal Health Record platform that gives patients a single, secure record combining data from providers, devices, and self-reported information. Enables sharing with clinicians and carers to support coordinated, proactive care.",
    tags: ["HealthTech", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/patients",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/patients-know-best",
      },
    ],
  },
  {
    id: "payabli",
    title: "Payabli",
    websiteUrl: "https://www.payabli.com",
    description:
      "Embedded-payments infrastructure platform for vertical SaaS companies. Provides APIs and low-code components for payment acceptance, payouts, onboarding, reconciliation, compliance, and monetization of financial services.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/payabli",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/payabli",
      },
    ],
  },
  {
    id: "payfit",
    title: "PayFit",
    websiteUrl: "https://payfit.com",
    description:
      "Cloud payroll and HR platform for SMBs. Automates payslips, statutory filings, and core HR processes with local compliance in multiple countries, backed by expert payroll teams and AI-assisted checks.",
    tags: ["FinTech", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.payfit.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/payfit",
      },
    ],
  },
  {
    id: "payrollpanda",
    title: "PayrollPanda",
    websiteUrl: "https://www.payrollpanda.my",
    description:
      "Malaysian cloud payroll and HR software. Automates salary calculations, statutory contributions, tax forms, and payslips while ensuring compliance with local regulations for SMEs.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://app.welcometothejungle.com/companies/Payroll-Panda",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/payroll-panda",
      },
    ],
  },
  {
    id: "payxpert",
    title: "PayXpert",
    websiteUrl: "https://www.payxpert.com",
    description:
      "European omnichannel payment provider and Société Générale subsidiary. Helps merchants accept and optimize payments online and in-store, including cross-border payments, fraud prevention, payment orchestration, and alternative payment methods.",
    tags: ["FinTech", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.payxpert.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/payxpert",
      },
    ],
  },
  {
    id: "pelico",
    title: "Pelico",
    websiteUrl: "https://www.pelico.ai",
    description:
      "AI-driven manufacturing orchestration platform. Connects shop-floor data and ERP systems to anticipate disruptions, optimize inventory, and coordinate recovery actions across complex production networks.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.pelico.ai/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/pelico-io",
      },
    ],
  },
  {
    id: "pennylane",
    title: "Pennylane",
    websiteUrl: "https://www.pennylane.com",
    description:
      "All-in-one financial management and accounting platform for SMEs and startups. Combines invoicing, expense management, cash flow tracking, bank account, and full accounting production in a single tool.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/pennylane",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/pennylaneaccounting",
      },
    ],
  },
  {
    id: "percona",
    title: "Percona",
    websiteUrl: "https://www.percona.com",
    description:
      "Enterprise open-source database software and services. Provides distributions, support, managed operations, and tooling for MySQL, PostgreSQL, MongoDB, MariaDB, and Redis/Valkey across cloud and on-prem.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.percona.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/percona",
      },
    ],
  },
  {
    id: "phantom",
    title: "Phantom",
    websiteUrl: "https://phantom.com",
    description:
      "Consumer crypto and trading platform. Provides a self-custody wallet and trading app for discovering tokens, managing digital assets, trading, and interacting with blockchain applications across major networks.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://phantom.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/phantom-app",
      },
    ],
  },
  {
    id: "phantombuster",
    title: "PhantomBuster",
    websiteUrl: "https://phantombuster.com",
    description:
      "Cloud automation platform for sales prospecting and growth. Automates data extraction, enrichment, and outreach workflows across LinkedIn, Sales Navigator, and other web sources without code.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.phantombuster.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/phantombuster-official",
      },
    ],
  },
  {
    id: "phorest",
    title: "Phorest",
    websiteUrl: "https://www.phorest.com",
    description:
      "All-in-one salon, spa, and aesthetic clinic software. Manages online booking, POS, payments, marketing automation, loyalty, and client records with tools tailored to premium beauty and aesthetics businesses.",
    tags: ["SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.phorest.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/phorest",
      },
    ],
  },
  {
    id: "pigment",
    title: "Pigment",
    websiteUrl: "https://www.pigment.com",
    description:
      "AI-powered business planning platform for FP&A and corporate performance management. Enables budgeting, forecasting, headcount planning, and scenario modeling with live data and AI agents.",
    tags: ["FinTech", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/pigment",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/pigment",
      },
    ],
  },
  {
    id: "pivot",
    title: "Pivot",
    websiteUrl: "https://www.pivotapp.ai",
    description:
      "AI operating system for procurement. Connects to ERPs and finance systems to manage intake, sourcing, contracts, purchasing, invoicing, and payments with real-time visibility into committed spend and AI-driven workflows.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/Pivot",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/pivothq",
      },
    ],
  },
  {
    id: "pixys",
    title: "Pixys",
    websiteUrl: "https://www.pixys.com",
    description:
      "French company specializing in control-room design, engineering, and IT solutions for mission-critical environments. Serves transportation, airports, telecom, energy, banking, insurance, and defense with operations centers, software, and consulting.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.pixys.com/about-us/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/pixys-s-a-",
      },
    ],
  },
  {
    id: "playmakers",
    title: "PlayMakers",
    websiteUrl: "https://www.playmakers.co",
    description:
      "Community toolset for game studios. Enables user-generated content, social quests, voting, and referral campaigns to drive installs, engagement, and liveops through a no-code platform with API and Discord integration.",
    tags: ["Gaming", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Wellfound)",
        url: "https://wellfound.com/company/playmakers-3",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/playmakersgames",
      },
    ],
  },
  {
    id: "playplay",
    title: "PlayPlay",
    websiteUrl: "https://playplay.com",
    description:
      "AI-powered video and visual creation platform for marketing, communications, HR, and internal-communications teams. Lets non-specialists create professional, on-brand videos and images from templates or scratch, without traditional video-editing skills.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://playplay.teamtailor.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/playplay",
      },
    ],
  },
  {
    id: "playrix",
    title: "Playrix",
    websiteUrl: "https://playrix.com",
    description:
      "Global mobile game developer and publisher behind hits like Gardenscapes, Homescapes, Township, and Fishdom. Combines match-3 puzzles with story-driven decoration mechanics for a worldwide audience.",
    tags: ["Gaming", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://playrix.com/job/open",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/playrix-entertainment",
      },
    ],
  },
  {
    id: "posthog",
    title: "PostHog",
    websiteUrl: "https://posthog.com",
    description:
      "Open-source product analytics and experimentation platform. Combines event analytics, session replay, feature flags, experiments, surveys, error tracking, and a built-in data warehouse in a single system.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://posthog.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/posthog",
      },
    ],
  },
  {
    id: "pragmatike",
    title: "Pragmatike",
    websiteUrl: "https://www.pragmatike.com",
    description:
      "Remote tech-talent platform and recruitment firm matching companies with vetted software, AI/ML, data, product, design, and cybersecurity professionals. Provides candidate sourcing, technical screening, interview coordination, and onboarding support.",
    tags: ["AI", "Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.pragmatike.com/talents",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/pragmatikee",
      },
    ],
  },
  {
    id: "prelude",
    title: "Prelude",
    websiteUrl: "https://prelude.so",
    description:
      "Authentication and fraud prevention infrastructure. Uses telco intelligence and device/network signals to verify users via phone or email, detect abuse, and manage risk-based controls across 230+ countries.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://prelude.so/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/prelude-so",
      },
    ],
  },
  {
    id: "primer",
    title: "Primer",
    websiteUrl: "https://primer.io",
    description:
      "Unified payments infrastructure platform. Provides a single API and no-code workflows to connect hundreds of PSPs, payment methods, and fraud tools, optimizing routing, reconciliation, FX, and checkout performance.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/primer.io",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/primerapi",
      },
    ],
  },
  {
    id: "prisma",
    title: "Prisma",
    websiteUrl: "https://www.prisma.io",
    description:
      "Next-generation ORM and data layer for TypeScript and Node.js. Offers type-safe queries, migrations, and a visual data editor for PostgreSQL, MongoDB, MySQL, and SQLite with strong developer ergonomics.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.prisma.io/company/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/prisma-io",
      },
    ],
  },
  {
    id: "proton",
    title: "Proton",
    websiteUrl: "https://proton.me",
    description:
      "Privacy-focused suite of encrypted services including email, calendar, drive, VPN, and password manager. Uses end-to-end and zero-access encryption with servers in Switzerland to protect user data.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://proton.me/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/protonprivacy",
      },
    ],
  },
  {
    id: "psd_group",
    title: "PSD Group",
    websiteUrl: "https://psdgroup.com",
    description:
      "International executive-search and recruitment consultancy specializing in executive, management, and board-level hires. Serves sectors including financial services, technology, hospitality, retail, industry, real estate, sport, and professional services.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://psdgroup.com/current-opportunities",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/psd-group",
      },
    ],
  },
  {
    id: "pubstack",
    title: "Pubstack",
    websiteUrl: "https://www.pubstack.io",
    description:
      "Monetization management platform for digital publishers. Provides a no-code interface to connect, control, monitor, and optimize all ad inventory and revenue sources across client- and server-side setups.",
    tags: ["Media", "SaaS", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/pubstack",
      },
    ],
  },
  {
    id: "pullup_entertainment",
    title: "Pullup Entertainment",
    websiteUrl: "https://pullupent.com",
    description:
      "Independent video game group developing, publishing, and distributing AA and indie titles worldwide. Operates multiple studios and labels across action, simulation, strategy, and narrative genres.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://pullupent.com/career/open-positions",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/pullup-entertainment",
      },
    ],
  },
  {
    id: "pwc",
    title: "PwC",
    websiteUrl: "https://www.pwc.fr",
    description:
      "French member firm of the PwC network offering audit, consulting, tax, legal, and transaction services. Supports organizations across strategy, risk, deals, managed services, and digital transformation.",
    tags: ["Consulting", "FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://carrieres.pwc.fr",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/pwc-france",
      },
    ],
  },
  {
    id: "pydantic",
    title: "Pydantic",
    websiteUrl: "https://pydantic.dev",
    description:
      "AI-engineering company building an end-to-end stack for teams shipping AI in production. Offers Pydantic AI for type-safe agents, Logfire for observability, Evals for evaluation, an AI Gateway, and Agent Sandboxes for running agent-generated code.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://pydantic.dev/about",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/pydantic",
      },
    ],
  },
  {
    id: "qevlar",
    title: "Qevlar",
    websiteUrl: "https://www.qevlar.com",
    description:
      "AI SOC platform that autonomously investigates security alerts across the entire stack. Delivers evidence-based verdicts, reduces false positives and MTTR, and turns each case into reusable intelligence for detection and response.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://qevlar-1721317262.teamtailor.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/qevlar",
      },
    ],
  },
  {
    id: "qlik",
    title: "Qlik",
    websiteUrl: "https://www.qlik.com",
    description:
      "End-to-end data integration and analytics platform. Combines data pipelines, catalogs, and an associative analytics engine with AI-powered insights to enable self-service BI and governed data products.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careerhub.qlik.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/qlik",
      },
    ],
  },
  {
    id: "qonto",
    title: "Qonto",
    websiteUrl: "https://qonto.com",
    description:
      "All-in-one business banking and finance management platform for freelancers and SMEs. Provides IBAN accounts, cards, invoicing, bookkeeping, spend controls, and cash-flow tools with local compliance across Europe.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://qonto.com/en/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/qonto",
      },
    ],
  },
  {
    id: "qualcomm",
    title: "Qualcomm",
    websiteUrl: "https://www.qualcomm.com",
    description:
      "Semiconductor and wireless technology company. Designs Snapdragon mobile and edge AI platforms, modems, RF systems, and connectivity solutions, and licenses foundational cellular and Wi‑Fi patents used in billions of devices.",
    tags: ["FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.qualcomm.com/company/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/qualcomm",
      },
    ],
  },
  {
    id: "qualio",
    title: "Qualio",
    websiteUrl: "https://www.qualio.com",
    description:
      "AI-powered quality and compliance platform for life sciences. Unifies QMS, document control, training, risk, and supplier management with automated gap analysis and continuous monitoring for FDA/ISO/GxP readiness.",
    tags: ["HealthTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.qualio.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/qualiohq",
      },
    ],
  },
  {
    id: "quantic_dream",
    title: "Quantic Dream",
    websiteUrl: "https://www.quanticdream.com",
    description:
      "French video game developer and publisher known for narrative-driven interactive experiences. Creator of Heavy Rain, Beyond: Two Souls, and Detroit: Become Human, and publisher of independent story-focused titles.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.eu.lever.co/quanticdream",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/quantic-dream",
      },
    ],
  },
  {
    id: "quotacom",
    title: "Quotacom",
    websiteUrl: "https://quotacom.com",
    description:
      "Executive-search firm specializing in digital transformation. Helps enterprises, scale-ups, and technology vendors hire leaders and specialists across AI, data and analytics, cloud, cybersecurity, IoT, and emerging technologies.",
    tags: ["AI", "Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://quotacom.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/quotacom",
      },
    ],
  },
  {
    id: "reality_defender",
    title: "Reality Defender",
    websiteUrl: "https://www.realitydefender.com",
    description:
      "Deepfake and synthetic media detection company. Provides real-time voice, video, image, and text detection APIs and tools for enterprises, platforms, and governments to prevent fraud and disinformation.",
    tags: ["AI", "Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.realitydefender.com/careers/open-roles",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/reality-defender",
      },
    ],
  },
  {
    id: "relationalai",
    title: "RelationalAI",
    websiteUrl: "https://www.relational.ai",
    description:
      "Decision intelligence platform and AI coprocessor for Snowflake. Builds relational knowledge graphs and semantic models to enable graph analytics, reasoning, optimization, and composite AI workloads on enterprise data.",
    tags: ["Data", "AI", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Greenhouse)",
        url: "https://job-boards.greenhouse.io/relationalai",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/relationalai",
      },
    ],
  },
  {
    id: "renaissance_fusion",
    title: "Renaissance Fusion",
    websiteUrl: "https://renfusion.eu",
    description:
      "Fusion-energy company developing simplified stellarator technology and enabling industrial systems. Works on high-temperature superconducting magnets, liquid-metal walls, fuel-cycle solutions, and lithium enrichment to advance scalable fusion power.",
    tags: ["Climate", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://renfusion.eu/job-openings",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/renaissance-fusion",
      },
    ],
  },
  {
    id: "reply",
    title: "Reply",
    websiteUrl: "https://www.reply.com",
    description:
      "Global consulting, systems-integration, and digital-services group. Helps enterprises transform through AI, data, cloud, cybersecurity, IoT, automation, and industry-specific digital platforms.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.reply.com/en/about/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/reply",
      },
    ],
  },
  {
    id: "rerun",
    title: "Rerun",
    websiteUrl: "https://rerun.io",
    description:
      "Unified data layer for physical AI. Provides SDKs and a visualizer to log, query, and explore multimodal, time-series data from robotics, computer vision, simulation, and embodied AI pipelines.",
    tags: ["AI", "Data", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://rerun.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/rerun-io",
      },
    ],
  },
  {
    id: "revenuecat",
    title: "RevenueCat",
    websiteUrl: "https://www.revenuecat.com",
    description:
      "Subscription and in-app-purchase infrastructure for mobile and web apps. Provides SDKs, APIs, analytics, experiments, and revenue-management tools that help developers launch, operate, and grow subscription businesses across iOS, Android, and web.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/revenuecat",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/revenuecat",
      },
    ],
  },
  {
    id: "right_hand_cybersecurity",
    title: "Right-Hand Cybersecurity",
    websiteUrl: "https://right-hand.ai",
    description:
      "AI-powered human-risk-management and security-awareness platform. Uses agentic AI, phishing and deepfake simulations, behavioral insights, and personalized training to help enterprises reduce social-engineering and workforce cyber risk.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://right-hand.ai/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/righthandai",
      },
    ],
  },
  {
    id: "riot",
    title: "Riot",
    websiteUrl: "https://tryriot.com",
    description:
      "Hiring platform connecting candidates with top startups and tech companies. Combines curated opportunities, skill-based matching, and a streamlined application process to accelerate recruitment for engineering and product roles.",
    tags: ["ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/riot",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/tryriot",
      },
    ],
  },
  {
    id: "rise_up",
    title: "Rise Up",
    websiteUrl: "https://www.riseup.ai",
    description:
      "French learning-management and workforce-development platform. Helps organizations create, deliver, and manage blended learning through personalized learning paths, skills assessments, content authoring, virtual classrooms, and analytics.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://www.careers.riseup.ai/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/rise-up-ai-france",
      },
    ],
  },
  {
    id: "riskdata",
    title: "Riskdata",
    websiteUrl: "https://www.riskdata.com",
    description:
      "Paris-based financial-risk technology company for asset managers. Provides real-time pre- and post-trade portfolio risk analytics, scenario analysis, and risk decomposition across asset classes for hedge funds and institutional investors.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.riskdata.com/career-opportunities",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/riskdata",
      },
    ],
  },
  {
    id: "river",
    title: "River",
    websiteUrl: "https://river.com",
    description:
      "U.S. Bitcoin financial-services company. Offers Bitcoin brokerage, full-reserve cold-storage custody, recurring purchases, interest-bearing Bitcoin products, and proof-of-reserves for individuals and businesses.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/river",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/riverfinancial",
      },
    ],
  },
  {
    id: "rollstack",
    title: "Rollstack",
    websiteUrl: "https://www.rollstack.com",
    description:
      "AI presentation and reporting platform that turns business data into automated, up-to-date slides and documents. Connects analytics and BI tools to presentation workflows so teams can scale reporting and make faster data-driven decisions.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.rollstack.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/rollstack",
      },
    ],
  },
  {
    id: "rtb_house",
    title: "RTB House",
    websiteUrl: "https://www.rtbhouse.com",
    description:
      "Next-generation performance DSP powered by proprietary deep learning. Runs first‑party, privacy-safe display and retargeting campaigns across web and app, with self-serve and managed solutions for brands and agencies.",
    tags: ["Media", "AI", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.rtbhouse.com/careers-offers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/rtb-house/",
      },
    ],
  },
  {
    id: "runware",
    title: "Runware",
    websiteUrl: "https://runware.ai",
    description:
      "AI inference infrastructure company building a unified API for image, video, audio, 3D, and LLM models. Provides serverless GPU compute, dedicated capacity, and developer tooling designed to make AI features fast and cost-efficient to deploy.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/runware",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/runware",
      },
    ],
  },
  {
    id: "runway",
    title: "Runway",
    websiteUrl: "https://runway.com",
    description:
      "Generative AI company building foundational models and tools for video, image, and audio creation. Offers text-to-video, editing, and multimodal generation used by creators, filmmakers, and developers via cloud and API.",
    tags: ["AI", "Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://runway.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/runwayml",
      },
    ],
  },
  {
    id: "s_p_global",
    title: "S&P Global",
    websiteUrl: "https://www.spglobal.com",
    description:
      "Global provider of financial-market intelligence, benchmarks, credit ratings, commodity and energy data, ESG analytics, and risk solutions. Helps businesses, governments, and investors make decisions with trusted data and technology.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.spglobal.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/spglobal",
      },
    ],
  },
  {
    id: "saas.group",
    title: "saas.group",
    websiteUrl: "https://saas.group",
    description:
      "SaaS holding company that acquires, operates, and grows bootstrapped or lightly funded B2B software businesses. Focuses on product-led, profitable SaaS in marketing, development, CX, and productivity, providing capital and shared expertise post-acquisition.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://saas.group/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/saas-group",
      },
    ],
  },
  {
    id: "sabio",
    title: "Sabio",
    websiteUrl: "https://sabiogroup.com",
    description:
      "Customer experience consultancy and technology partner. Combines CX strategy, contact centre solutions, AI automation, and data analytics to transform customer service operations for large enterprises across Europe.",
    tags: ["Consulting", "AI", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Pinpoint)",
        url: "https://sabio.pinpointhq.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sabio",
      },
    ],
  },
  {
    id: "sagemcom",
    title: "Sagemcom",
    websiteUrl: "https://sagemcom.com",
    description:
      "Global provider of connected terminals and solutions for broadband, audio‑video, and smart energy. Supplies CPE, set‑top boxes, smart meters, and grid communication systems to ISPs, utilities, and broadcasters worldwide.",
    tags: ["ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.sagemcom.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sagemcom",
      },
    ],
  },
  {
    id: "sander",
    title: "Sander",
    websiteUrl: "https://www.wearesander.com",
    description:
      "Recruitment consultancy specializing in Finance, IT, Legal, and HR roles. Supports permanent and contract hiring with sector‑expert consultants across Belgium and Europe, combining traditional search with HR‑tech tools.",
    tags: ["ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.wearesander.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/wearesander",
      },
    ],
  },
  {
    id: "sandfall_interactive",
    title: "Sandfall Interactive",
    websiteUrl: "https://www.sandfall.co",
    description:
      "Montpellier-based game studio developing premium single-player 3D games for PC and consoles. Created Clair Obscur: Expedition 33, a turn-based RPG built in Unreal Engine 5 and published by Kepler Interactive.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sandfall-interactive",
      },
    ],
  },
  {
    id: "sanofi",
    title: "Sanofi",
    websiteUrl: "https://www.sanofi.com",
    description:
      "Global biopharmaceutical company focused on immunology, rare diseases, oncology, neurology, and vaccines. Develops, manufactures, and markets prescription medicines and vaccines, increasingly leveraging AI in R&D and operations.",
    tags: ["HealthTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.sanofi.com/search-jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sanofi",
      },
    ],
  },
  {
    id: "sap",
    title: "SAP",
    websiteUrl: "https://www.sap.com",
    description:
      "Enterprise software company best known for ERP and cloud business applications. Provides integrated suites for finance, supply chain, HR, procurement, and analytics, with embedded AI and industry-specific solutions.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.sap.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sap",
      },
    ],
  },
  {
    id: "savencia",
    title: "Savencia",
    websiteUrl: "https://savencia.com",
    description:
      "International family-owned food group focused on dairy and cocoa. Develops and sells premium food brands across retail, food service, and ingredients, including cheese, butter, chocolate, deli, and seafood products.",
    tags: ["France"],
    extraLinks: [
      {
        label: "Careers page (Oracle Cloud)",
        url: "https://eoct.fa.em2.oraclecloud.com/hcmUI/CandidateExperience",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/savencia-groupe",
      },
    ],
  },
  {
    id: "scalemath",
    title: "ScaleMath",
    websiteUrl: "https://scalemath.com",
    description:
      "Growth and product-operations consultancy for startups and category-leading software companies. Provides senior teams and advisory across growth marketing, SEO, content strategy, product marketing, lifecycle marketing, paid acquisition, and product documentation.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://scalemath.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/scalemath",
      },
    ],
  },
  {
    id: "scalesys",
    title: "Scalesys",
    websiteUrl: "https://scalesys.fr",
    description:
      "French SAP consulting and systems-integration firm. Helps enterprises modernize and operate SAP environments through implementation, S/4HANA migration, managed services, support, and specialized SAP expertise.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://scalesys.fr/offre-emploi",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/scalesysfrance",
      },
    ],
  },
  {
    id: "scaleway",
    title: "Scaleway",
    websiteUrl: "https://www.scaleway.com",
    description:
      "European sovereign cloud and AI provider. Offers compute, storage, networking, Kubernetes, managed databases, serverless, and GPU infrastructure for AI workloads, with a focus on transparency, sustainability, and data residency in Europe.",
    tags: ["ITServices", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/scaleway",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/scaleway",
      },
    ],
  },
  {
    id: "schneider_electric",
    title: "Schneider Electric",
    websiteUrl: "https://www.se.com",
    description:
      "Global energy-technology company enabling electrification, automation, and digitalization for buildings, data centers, industry, infrastructure, and grids. Provides electrical distribution, industrial automation, energy management, and AI-enabled digital services.",
    tags: ["Climate", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.se.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/schneider-electric",
      },
    ],
  },
  {
    id: "scopic",
    title: "Scopic",
    websiteUrl: "https://scopic.eu",
    description:
      "Fully remote custom-software and digital-marketing company. Builds AI applications, web and mobile software, data solutions, and marketing programs for clients worldwide, with a distributed team across the Americas, Europe, and APAC.",
    tags: ["AI", "Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Zoho)",
        url: "https://scopicsoftware.zohorecruit.com/jobs/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/scopic",
      },
    ],
  },
  {
    id: "scoreplay",
    title: "ScorePlay",
    websiteUrl: "https://www.scoreplay.io",
    description:
      "AI-powered sports-media platform that helps teams, leagues, and federations create, manage, distribute, and monetize photo and video content. Centralizes media workflows across broadcast, digital channels, and commercial partnerships.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/scoreplay",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/scoreplay",
      },
    ],
  },
  {
    id: "scortex",
    title: "Scortex",
    websiteUrl: "https://scortex.io",
    description:
      "AI-powered visual inspection solutions for manufacturing quality control. Provides turnkey camera kits and software that use deep learning to detect defects in real time on production lines across cosmetics, automotive, electronics, and packaging.",
    tags: ["AI", "Climate", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://scortex.welcomekit.co",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/scortex",
      },
    ],
  },
  {
    id: "seidor",
    title: "Seidor",
    websiteUrl: "https://www.seidor.com",
    description:
      "Global technology consulting and IT services firm headquartered in Barcelona. Delivers SAP, cloud, AI, cybersecurity, digital transformation, and outsourcing projects, and is an SAP Global Platinum Reseller Partner.",
    tags: ["AI", "Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.seidor.com/talent",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/seidor",
      },
    ],
  },
  {
    id: "sekoia",
    title: "Sekoia",
    websiteUrl: "https://www.sekoia.com",
    description:
      "Agentic cybersecurity company building an autonomous SOC platform. Combines detection, threat intelligence, and AI agents to investigate alerts end-to-end and deliver audit-ready verdicts with automated response actions.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.sekoia.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sekoia",
      },
    ],
  },
  {
    id: "semble",
    title: "Semble",
    websiteUrl: "https://www.semble.io",
    description:
      "Healthcare practice-management and electronic-health-record platform for private providers. Helps clinics manage bookings, clinical notes, e-prescriptions, billing, patient communication, and multi-site operations in one connected system.",
    tags: ["SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.semble.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/semble-health",
      },
    ],
  },
  {
    id: "seyna",
    title: "Seyna",
    websiteUrl: "https://www.seyna.eu",
    description:
      "AI-native insurer and platform for brokers. Enables rapid design and launch of white-label insurance products (professional risks, health, pet, protection, affinity) with built-in distribution and management tools to optimize performance.",
    tags: ["FinTech", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/seyna",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/seyna-insurance",
      },
    ],
  },
  {
    id: "seyos",
    title: "Seyos",
    websiteUrl: "https://www.seyos.fr",
    description:
      "IT and digital recruitment consultancy based in France. Specializes in technical, functional, and leadership roles across software, infrastructure, data, cybersecurity, and AI, supporting startups to large enterprises nationwide.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.seyos.fr/offres",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/seyos-recrutement-it",
      },
    ],
  },
  {
    id: "shadow",
    title: "Shadow",
    websiteUrl: "https://shadow.tech",
    description:
      "Cloud PC platform that streams a full Windows machine with high-end GPU to any device. Lets gamers, creators, and businesses run games, apps, and workloads remotely with low latency and full software freedom.",
    tags: ["Gaming", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/shadow/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/shadowpc",
      },
    ],
  },
  {
    id: "shift",
    title: "Shift",
    websiteUrl: "https://www.shift-technology.com",
    description:
      "AI platform for insurers. Provides agentic and generative AI to detect fraud, automate claims, assess liability, and optimize underwriting across P&C, health, travel, and life insurance.",
    tags: ["AI", "FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.shift-technology.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/shift-technology",
      },
    ],
  },
  {
    id: "shine",
    title: "Shine",
    websiteUrl: "https://shine.co",
    description:
      "Business finance platform for freelancers and small businesses. Combines banking, invoicing, accounting, payroll, payments, and tax filing in one tool to simplify day-to-day administration.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.shine.co/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/shine-global-tools",
      },
    ],
  },
  {
    id: "shippeo",
    title: "Shippeo",
    websiteUrl: "https://www.shippeo.com",
    description:
      "Real-time multimodal transportation visibility platform. Connects shippers, carriers, and logistics systems across road, rail, sea, and air to provide predictive ETAs, exception alerts, and AI-driven operational insights.",
    tags: ["FinTech", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.shippeo.com/company/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/shippeo",
      },
    ],
  },
  {
    id: "shopify",
    title: "Shopify",
    websiteUrl: "https://www.shopify.com",
    description:
      "All-in-one commerce platform for online and in-person selling. Provides storefronts, payments, inventory, fulfillment, marketing, and APIs for merchants and developers to run businesses globally.",
    tags: ["Ecommerce", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.shopify.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/shopify",
      },
    ],
  },
  {
    id: "sidetrade",
    title: "Sidetrade",
    websiteUrl: "https://www.sidetrade.com",
    description:
      "AI-native Order-to-Cash platform for large enterprises. Automates credit, invoicing, collections, cash application, and dispute resolution with domain-specific AI agents and a proprietary O2C data lake.",
    tags: ["FinTech", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.sidetrade.com/company/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sidetrade",
      },
    ],
  },
  {
    id: "sinch",
    title: "Sinch",
    websiteUrl: "https://sinch.com",
    description:
      "Global CPaaS provider for customer communications. Offers APIs and platforms for SMS, RCS, voice, video, email, verification, and fraud prevention across 60+ countries.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.group.sinch.com/careers/join-us",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sinch",
      },
    ],
  },
  {
    id: "sitecore",
    title: "Sitecore",
    websiteUrl: "https://www.sitecore.com",
    description:
      "Digital experience and content platform for enterprises. Combines CMS, DAM, personalization, commerce, and AI to manage and deliver content across web, mobile, and other channels.",
    tags: ["SaaS", "Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/sitecore",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sitecore",
      },
    ],
  },
  {
    id: "skaleet",
    title: "Skaleet",
    websiteUrl: "https://skaleet.com",
    description:
      "Cloud-native core-banking SaaS platform for banks, fintechs, and embedded-finance providers. Provides modular, API-first infrastructure for accounts, cards, payments, lending, savings, KYC, and banking operations across EMEA.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.skaleet.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/skaleet",
      },
    ],
  },
  {
    id: "skello",
    title: "Skello",
    websiteUrl: "https://www.skello.io",
    description:
      "Workforce management platform for shift-based teams. Automates scheduling, time tracking, payroll prep, and HR administration for hospitality, retail, healthcare, and other frontline industries.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://skello.teamtailor.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/skello",
      },
    ],
  },
  {
    id: "sloclap",
    title: "Sloclap",
    websiteUrl: "https://sloclap.com",
    description:
      "Independent video game studio known for stylized action titles. Creator of Absolver and Sifu, focusing on challenging gameplay systems, martial arts-inspired combat, and hand-crafted animation.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.sloclap.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sloclap",
      },
    ],
  },
  {
    id: "sofatutor",
    title: "Sofatutor",
    websiteUrl: "https://www.sofatutor.com",
    description:
      "German online learning platform for K-12 students. Provides explainer videos, interactive exercises, worksheets, and teacher support across school subjects, with tools for self-paced and classroom learning.",
    tags: ["Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.sofatutor.com/job-uebersicht",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sofatutor-gmbh",
      },
    ],
  },
  {
    id: "solina",
    title: "Solina",
    websiteUrl: "https://www.solina.com",
    description:
      "Global food solutions company creating customized culinary ingredients for savory food manufacturers. Provides seasonings, sauces, coatings, and functional mixes with R&D and production across Europe and beyond.",
    tags: ["Climate", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://solina.wd502.myworkdayjobs.com/Sol_ext_car",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/solina-group",
      },
    ],
  },
  {
    id: "solutec",
    title: "Solutec",
    websiteUrl: "https://www.solutec.fr",
    description:
      "French IT-engineering and consulting company. Provides software development, infrastructure and operations, project management, digital transformation, and business-support services, with a strong focus on recruiting and developing technical talent.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://career.solutec.fr",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/solutec",
      },
    ],
  },
  {
    id: "soors",
    title: "Soors",
    websiteUrl: "https://soors.io",
    description:
      "French technology and AI consulting firm helping organizations design, deliver, and automate high-impact solutions. Works across software engineering, data, AI agents, product delivery, modernization, and recruitment automation.",
    tags: ["AI", "Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Collective)",
        url: "https://www.collective.work/company/soors/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/soors",
      },
    ],
  },
  {
    id: "sopra_steria",
    title: "Sopra Steria",
    websiteUrl: "https://www.soprasteria.com",
    description:
      "European technology and consulting group. Provides digital transformation, systems integration, software development, cloud, cybersecurity, and AI services to public and private sector clients.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.soprasteria.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/soprasteria",
      },
    ],
  },
  {
    id: "sparagus",
    title: "Sparagus",
    websiteUrl: "https://www.sparagus.be",
    description:
      "Belgian talent, consulting, and managed-services company. Connects enterprises with specialists across IT, engineering, business operations, energy, aerospace, manufacturing, and financial services through recruitment, project consulting, and managed delivery.",
    tags: ["Consulting", "ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.sparagus.be/careers/work-at-sparagus",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sparagus",
      },
    ],
  },
  {
    id: "sparteo",
    title: "Sparteo",
    websiteUrl: "https://corporate.sparteo.com",
    description:
      "Adtech suite for publishers combining display, video, audio, consent management, and analytics. Uses AI and first-party data to optimize ad monetization on sustainable, sovereign infrastructure.",
    tags: ["Media", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://sparteo.teamtailor.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sparteo",
      },
    ],
  },
  {
    id: "spendesk",
    title: "Spendesk",
    websiteUrl: "https://www.spendesk.com",
    description:
      "Spend management platform for finance teams. Centralizes corporate cards, expenses, invoices, procurement, and budgets with automated approvals, reconciliation, and real-time visibility into company spend.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://career.spendesk.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/spendesk",
      },
    ],
  },
  {
    id: "spiko",
    title: "Spiko",
    websiteUrl: "https://www.spiko.io",
    description:
      "European cash-management fintech giving businesses, nonprofits, financial advisers, and fintechs access to institutional-grade money-market products through an app and API. Builds the full issuance, operating, and distribution infrastructure.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://spiko.teamtailor.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/spiko-tech",
      },
    ],
  },
  {
    id: "spinergie",
    title: "Spinergie",
    websiteUrl: "https://www.spinergie.com",
    description:
      "Maritime data intelligence platform. Uses vessel, operational, and environmental data to optimize fleet performance, reduce fuel consumption, and support decarbonization across shipping and offshore operations.",
    tags: ["Climate", "Data", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.spinergie.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/spinergie",
      },
    ],
  },
  {
    id: "sporty_group",
    title: "Sporty Group",
    websiteUrl: "https://sportygroup.com",
    description:
      "Global consumer-internet and media company operating sports media, gaming, social, and fintech products. Builds SportyTV, Sporty.com, and SportyBet, serving large audiences across Africa, Europe, and other international markets.",
    tags: ["FinTech", "Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.sporty.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sportygroup",
      },
    ],
  },
  {
    id: "stackblitz",
    title: "StackBlitz",
    websiteUrl: "https://stackblitz.com",
    description:
      "Developer platform behind WebContainers and Bolt. Lets developers run full web development environments in the browser and use AI to create, edit, and launch web applications from natural-language prompts.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Greenhouse)",
        url: "https://job-boards.greenhouse.io/stackblitz",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/boltdotnew",
      },
    ],
  },
  {
    id: "stackdrop",
    title: "Stackdrop",
    websiteUrl: "https://stackdrop.co",
    description:
      "Software consultancy building production-critical internal platforms, workflow automation, data foundations, and AI-enabled systems for enterprises and startups. Uses Retool and Anthropic to turn fragmented operations into governed, maintainable software.",
    tags: ["AI", "Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.stackdrop.co",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/stackdrop",
      },
    ],
  },
  {
    id: "stakha",
    title: "Stakha",
    websiteUrl: "https://stakha.io",
    description:
      "Paris-based boutique recruitment and headhunting firm for technology, product, growth, and operations talent. Helps startups and scale-ups hire permanent employees and contractors through sourcing, screening, and embedded hiring sprints.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://stakha.io/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/stakha",
      },
    ],
  },
  {
    id: "starbreeze",
    title: "Starbreeze",
    websiteUrl: "https://www.starbreeze.com",
    description:
      "Swedish independent game developer, publisher, and distributor behind the PAYDAY franchise. Creates long-lived multiplayer PC and console games through internal studios and external development partnerships.",
    tags: ["Media", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://jobs.starbreeze.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/starbreeze",
      },
    ],
  },
  {
    id: "station_f",
    title: "Station F",
    websiteUrl: "https://stationf.co",
    description:
      "World’s largest startup campus in Paris. Hosts 1,000+ startups and 30+ programs with access to investors, corporates, mentors, and services for founders from idea to scale.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://jobs.stationf.co/search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/stationf",
      },
    ],
  },
  {
    id: "steerlab",
    title: "Steerlab",
    websiteUrl: "https://www.steerlab.ai",
    description:
      "AI proposal-automation platform for B2B sales and security teams. Helps organizations respond to RFPs, RFIs, and security questionnaires with sourced answers, managed content libraries, collaboration workflows, and win-probability insights.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Notion)",
        url: "https://steerlab.notion.site",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/steerlab",
      },
    ],
  },
  {
    id: "storyblok",
    title: "Storyblok",
    websiteUrl: "https://www.storyblok.com",
    description:
      "Headless CMS with a visual editor for developers and marketers. Provides API-first content modeling, workflows, localization, and omnichannel delivery for websites, apps, and AI-driven experiences.",
    tags: ["SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.storyblok.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/storyblok",
      },
    ],
  },
  {
    id: "strangebee",
    title: "StrangeBee",
    websiteUrl: "https://strangebee.com",
    description:
      "Cybersecurity company behind TheHive and Cortex. Provides collaborative case management, alert triage, threat intelligence, and automated response tools for SOCs, CERTs, and MSSPs.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.strangebee.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/strangebee",
      },
    ],
  },
  {
    id: "streem_energy",
    title: "Streem Energy",
    websiteUrl: "https://www.streem.eu",
    description:
      "SaaS platform for commercial management of renewable-energy assets. Helps producers, aggregators, suppliers, and asset managers optimize operations, market participation, forecasting, contracts, and portfolio performance across Europe.",
    tags: ["Climate", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page (SmartRecruiters)",
        url: "https://careers.smartrecruiters.com/StreemEnergy",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/streemenergy",
      },
    ],
  },
  {
    id: "suez",
    title: "SUEZ",
    websiteUrl: "https://www.suez.com",
    description:
      "Global water and waste-management company providing drinking-water, wastewater, circular-economy, resource-recovery, and environmental-services solutions. Operates across more than 40 countries and combines infrastructure, operations, and digital services.",
    tags: ["Climate", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.suez.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/suez",
      },
    ],
  },
  {
    id: "sunday",
    title: "Sunday",
    websiteUrl: "https://sundayapp.com",
    description:
      "Restaurant-payments company offering QR-code-based ordering, bill splitting, tipping, and payment experiences for hospitality venues. Helps guests pay quickly at the table while giving restaurants tools for service and customer engagement.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.sundayapp.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sundaytech",
      },
    ],
  },
  {
    id: "sunstice",
    title: "Sunstice",
    websiteUrl: "https://www.sunstice.com",
    description:
      "Supply-chain planning and revenue-growth-management software company, formerly FuturMaster. Helps consumer-goods, retail, and industrial companies forecast demand, optimize supply chains, plan promotions, and improve resilience.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.sunstice.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sunstice1",
      },
    ],
  },
  {
    id: "supabase",
    title: "Supabase",
    websiteUrl: "https://supabase.com",
    description:
      "Open-source backend platform built on Postgres. Provides database, auth, storage, realtime, edge functions, and vector embeddings with auto-generated APIs for building full-stack applications.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://supabase.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/supabase",
      },
    ],
  },
  {
    id: "survision",
    title: "Survision",
    websiteUrl: "https://www.survisiongroup.com",
    description:
      "French developer of LPR/ANPR cameras and vehicle-identification systems. Provides triggerless, serverless license-plate recognition for parking, access control, security, tolling, intelligent transportation, and smart-city applications.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.survisiongroup.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/survision",
      },
    ],
  },
  {
    id: "suse",
    title: "SUSE",
    websiteUrl: "https://www.suse.com",
    description:
      "Enterprise open-source software company. Provides Linux, Kubernetes, edge, and cloud-native solutions with support and services to run and secure workloads from data center to edge.",
    tags: ["ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://suse.wd3.myworkdayjobs.com/Jobsatsuse",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/suse",
      },
    ],
  },
  {
    id: "swan",
    title: "Swan",
    websiteUrl: "https://www.swan.io",
    description:
      "European Banking-as-a-Service platform. Enables companies to embed accounts, cards, payments, and compliance into their products via APIs and white-label interfaces across Europe.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/swan/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/swan-embedded-banking",
      },
    ],
  },
  {
    id: "swapcard",
    title: "Swapcard",
    websiteUrl: "https://www.swapcard.com",
    description:
      "AI-powered event-management platform for trade shows, conferences, associations, and communities. Helps organizers manage registration, matchmaking, networking, exhibitor ROI, content, and event operations across in-person, hybrid, and virtual formats.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/swapcard",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/swapcard",
      },
    ],
  },
  {
    id: "swissborg",
    title: "SwissBorg",
    websiteUrl: "https://swissborg.com",
    description:
      "Swiss wealth-management platform for crypto assets. Provides a mobile app for buying, holding, and managing digital assets, with community-driven investment products, analytics, and access to crypto markets.",
    tags: ["FinTech", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/swissborg",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/swissborg",
      },
    ],
  },
  {
    id: "swivel",
    title: "Swivel",
    websiteUrl: "https://swivel.ai",
    description:
      "AI-powered operations platform for service businesses. Automates customer communication, scheduling, dispatch, and workflow coordination so teams can manage service delivery more efficiently.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://swivel.ai/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/swivel-ops",
      },
    ],
  },
  {
    id: "synapsys",
    title: "Synapsys",
    websiteUrl: "https://synapsys-groupe.com",
    description:
      "IT infrastructure consulting and services firm. Helps clients modernize cloud, DevOps, digital workplace, cybersecurity, and AI/data platforms from strategy to implementation and training.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://synapsys-groupe.com/offres-emploi",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/synapsys-sas",
      },
    ],
  },
  {
    id: "syndigo",
    title: "Syndigo",
    websiteUrl: "https://syndigo.com",
    description:
      "Product experience cloud for brands, retailers, and distributors. Centralizes product data and content, manages master data, and syndicates listings to thousands of retailers, marketplaces, and AI surfaces.",
    tags: ["Ecommerce", "Data", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://syndigo.com/open-positions",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/syndigo",
      },
    ],
  },
  {
    id: "synopsia",
    title: "Synopsia",
    websiteUrl: "https://www.synopsia.com",
    description:
      "Paris-based software-engineering company providing technical expertise, architecture, project management, and development services. Helps clients deliver custom digital projects and build long-term technology capabilities.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.synopsia.com/?page_id=682",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/synopsia",
      },
    ],
  },
  {
    id: "tactical_adventures",
    title: "Tactical Adventures",
    websiteUrl: "https://www.tactical-adventures.com",
    description:
      "French video game development and publishing studio specializing in tactical role-playing games. Known for Solasta: Crown of the Magister and focused on bringing tabletop RPG-style systems to PC and console games.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/tactical-adventures",
      },
    ],
  },
  {
    id: "talan",
    title: "Talan",
    websiteUrl: "https://www.talan.com",
    description:
      "Global consulting firm combining strategy, data, AI, and technology delivery. Helps enterprises design and operationalize AI and data transformations, including cloud platforms, data engineering, generative AI, and business-process modernization.",
    tags: ["AI", "Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.talan.com/global/en/our-job-offers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/talan",
      },
    ],
  },
  {
    id: "tapnation",
    title: "TapNation",
    websiteUrl: "https://www.tap-nation.io",
    description:
      "Paris-based mobile-game publisher that helps independent developers turn prototypes into global hits. Provides creative development, AI-driven user acquisition, monetization, live operations, and distribution across major mobile markets.",
    tags: ["AI", "Media", "France"],
    extraLinks: [
      {
        label: "Careers page (Teamtailor)",
        url: "https://careers.tap-nation.io/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/tapnation",
      },
    ],
  },
  {
    id: "teads",
    title: "Teads",
    websiteUrl: "https://www.teads.com",
    description:
      "Omnichannel advertising platform connecting brands with premium publishers. Uses audience and contextual data, creative formats, and predictive technology to run and measure advertising campaigns across screens.",
    tags: ["Media", "AI", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.teads.com/teads-careers/job-openings",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/teads",
      },
    ],
  },
  {
    id: "team.is",
    title: "team.is",
    websiteUrl: "https://team-is.fr",
    description:
      "Recruitment firm focused on strategic hiring in technology, AI, deep tech, gaming, engineering, industry, and business roles. Works with startups, scale-ups, and established companies in France and internationally.",
    tags: ["Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://team-is.fr/offres",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/teamis",
      },
    ],
  },
  {
    id: "techshack",
    title: "TechShack",
    websiteUrl: "https://www.tech-shack.co",
    description:
      "Technology recruitment firm connecting companies with software, data, cloud, cybersecurity, product, and digital-transformation talent. Supports permanent, contract, and project-based hiring across technology markets.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.tech-shack.co/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/https-www.tech-shack.co-about",
      },
    ],
  },
  {
    id: "tekkare",
    title: "Tekkare",
    websiteUrl: "https://tekkare.com",
    description:
      "French HealthTech company building data and AI tools for healthcare and life sciences. Its Open Innovation Program organizes official medical and scientific data to support research, market access, competitive intelligence, analytics, and AI projects.",
    tags: ["HealthTech", "Data", "AI", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/tekkare",
      },
    ],
  },
  {
    id: "telmar",
    title: "Telmar",
    websiteUrl: "https://telmarhelixa.com",
    description:
      "Audience-intelligence and media-planning technology company, formerly Telmar and Helixa. Helps brands, agencies, and media owners understand audiences and optimize media investments through consumer insights, segmentation, campaign planning, and data analytics.",
    tags: ["AI", "FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://telmarhelixa.com/people-culture",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/telmargroupinc",
      },
    ],
  },
  {
    id: "temporal",
    title: "Temporal",
    websiteUrl: "https://temporal.io",
    description:
      "Durable execution platform for building reliable distributed applications. Lets developers define workflows in code and automatically recover, retry, or resume them after failures.",
    tags: ["SaaS", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://temporal.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/temporal-technologies",
      },
    ],
  },
  {
    id: "tenable",
    title: "Tenable",
    websiteUrl: "https://www.tenable.com",
    description:
      "Cybersecurity company providing exposure-management software. Helps organizations identify, prioritize, and remediate vulnerabilities and cyber risk across cloud, identity, operational technology, and traditional IT environments.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.tenable.com/careers/search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/tenableinc",
      },
    ],
  },
  {
    id: "terminalfour",
    title: "Terminalfour",
    websiteUrl: "https://www.terminalfour.com",
    description:
      "Digital-engagement and web-content-management platform for higher education. Helps universities and colleges manage websites, portals, course search, personalization, AI search, email marketing, and online assessment.",
    tags: ["AI", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page (HireHive)",
        url: "https://terminalfour.hirehive.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/terminalfour",
      },
    ],
  },
  {
    id: "tesla",
    title: "Tesla",
    websiteUrl: "https://www.tesla.com",
    description:
      "Electric vehicle and clean energy company. Designs and sells electric cars, battery storage, and solar energy products, alongside charging, software, and related services.",
    tags: ["Climate", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.tesla.com/careers/search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/tesla-motors",
      },
    ],
  },
  {
    id: "theodo",
    title: "Theodo",
    websiteUrl: "https://www.theodo.com",
    description:
      "Digital and technology consulting group that designs and builds software products. Helps organizations with product strategy, web and mobile development, data, cloud, and digital transformation.",
    tags: ["Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.theodo.com/offres-emploi",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/theodo",
      },
    ],
  },
  {
    id: "theory",
    title: "Theory",
    websiteUrl: "https://www.theory.com",
    description:
      "Contemporary fashion brand producing clothing and accessories for women and men, with a focus on modern design, premium fabrics, and everyday wear.",
    tags: ["Ecommerce", "Worldwide"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/theory",
      },
    ],
  },
  {
    id: "tiger_data",
    title: "Tiger Data",
    websiteUrl: "https://www.tigerdata.com",
    description:
      "PostgreSQL data platform built for time-series, sensor, and machine data. Offers managed cloud and enterprise products that support fast ingestion, real-time queries, analytics, and AI workloads.",
    tags: ["Data", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.tigerdata.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/tigerdata",
      },
    ],
  },
  {
    id: "tiffany_&_co",
    title: "Tiffany & Co",
    websiteUrl: "https://www.tiffany.com",
    description:
      "Global luxury jewelry and accessories brand founded in 1837. Designs, manufactures, and sells fine jewelry, watches, and home objects through retail stores, e-commerce, and client services worldwide.",
    tags: ["SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.tiffanycareers.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/tiffany-and-co",
      },
    ],
  },
  {
    id: "thelios",
    title: "Thélios",
    websiteUrl: "https://www.thelios.com",
    description:
      "LVMH-owned luxury eyewear company that designs, manufactures, and distributes eyewear for LVMH Maisons and partner brands. Combines craftsmanship, industrial production, retail, brand management, and digital innovation.",
    tags: ["France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.thelios.com/static/tlk/en/index.html",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/thelios",
      },
    ],
  },
  {
    id: "thundersoft",
    title: "ThunderSoft",
    websiteUrl: "https://www.thundersoft.com",
    description:
      "Global provider of intelligent operating-system technologies and solutions for automotive, mobile, AIoT, enterprise, and 5G. Builds smart-cockpit, autonomous-driving, edge-AI, IoT, and embedded-software products and services.",
    tags: ["AI", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/thundersoft",
      },
    ],
  },
  {
    id: "tohmo",
    title: "Tohmo",
    websiteUrl: "https://go-tohmo.com",
    description:
      "European EV-charging company helping residents and businesses install and manage charging infrastructure. Provides charging stations, installation, maintenance, and support for homes, apartment buildings, and workplaces.",
    tags: ["Climate", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/tohmo",
      },
    ],
  },
  {
    id: "too_good_to_go",
    title: "Too Good To Go",
    websiteUrl: "https://www.toogoodtogo.com/",
    description:
      "Social impact company helping prevent food waste. Its marketplace connects consumers with shops, restaurants, and food businesses selling surplus food, and it also provides surplus-food management tools for retailers.",
    tags: ["Climate", "Ecommerce", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.toogoodtogo.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/too-good-to-go",
      },
    ],
  },
  {
    id: "toshiba_europe",
    title: "Toshiba Europe",
    websiteUrl: "https://www.toshiba.eu",
    description:
      "European arm of Toshiba delivering digital, quantum, and sustainable-transformation technologies. Provides energy systems, SCiB batteries, semiconductors, storage, IoT, smart metering, quantum-safe communications, and quantum-inspired optimization solutions.",
    tags: ["AI", "Climate", "SaaS", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.toshiba.eu",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/toshibaemea",
      },
    ],
  },
  {
    id: "totalenergies",
    title: "TotalEnergies",
    websiteUrl: "https://totalenergies.com",
    description:
      "Global integrated energy company producing and marketing oil, natural gas, electricity, biofuels, and renewable energy. Operates across the energy value chain while investing in lower-carbon power and fuels.",
    tags: ["Climate", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.totalenergies.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/totalenergies",
      },
    ],
  },
  {
    id: "transatel",
    title: "Transatel",
    websiteUrl: "https://www.transatel.com",
    description:
      "Global cellular-connectivity and IoT company within NTT. Provides MVNO enablement, multi-country SIM and eSIM connectivity, Ubigi travel data, and managed connectivity for vehicles, industrial equipment, and consumer devices.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.transatel.com/join-us",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/transatel",
      },
    ],
  },
  {
    id: "transcend",
    title: "Transcend",
    websiteUrl: "https://transcend.io",
    description:
      "Data-governance and AI-control platform for enterprises. Helps organizations manage consent, data rights, privacy, and AI-agent permissions in real time, enabling responsible use of customer data across products and AI systems.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://transcend.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/transcend-io",
      },
    ],
  },
  {
    id: "tree_top_staffing",
    title: "Tree Top Staffing",
    websiteUrl: "https://treetopstaffing.com",
    description:
      "U.S. staffing and recruitment firm placing professionals across administrative, customer-service, project-management, HR, manufacturing, and operations roles. Supports employers with temporary, contract, and direct-hire workforce solutions.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://treetopstaffing.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/tree-top-staffing-llc",
      },
    ],
  },
  {
    id: "ubisoft",
    title: "Ubisoft",
    websiteUrl: "https://www.ubisoft.com",
    description:
      "Global video game developer and publisher behind franchises including Assassin’s Creed, Far Cry, Rainbow Six, Just Dance, and The Crew. Creates games, live services, Ubisoft Connect, and Ubisoft+ subscription offerings.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.ubisoft.com/en-us/company/careers/working-at-ubisoft",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ubisoft",
      },
    ],
  },
  {
    id: "understanding_recruitment",
    title: "Understanding Recruitment",
    websiteUrl: "https://www.understandingrecruitment.com",
    description:
      "Technology recruitment consultancy connecting companies with talent across software engineering, AI, data, cloud, and emerging technology. Operates in the UK, Europe, and the US.",
    tags: ["ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.lifeatur.com/job-search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/understanding-recruitment",
      },
    ],
  },
  {
    id: "unikraft",
    title: "Unikraft",
    websiteUrl: "https://unikraft.com",
    description:
      "Cloud infrastructure platform for running Docker-based workloads as lightweight, isolated microVMs. Provides millisecond cold starts, scale-to-zero, and high-density compute for AI agents, sandboxes, CI, and serverless workloads.",
    tags: ["ITServices", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.unikraft.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/unikraft-sdk",
      },
    ],
  },
  {
    id: "unipile",
    title: "Unipile",
    websiteUrl: "https://www.unipile.com",
    description:
      "Unified messaging API for developers and SaaS products. Connects LinkedIn, email, WhatsApp, Instagram, Telegram, and calendars through one REST API, enabling inbox synchronization, automated outreach, and multi-channel messaging features.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.unipile.com/careers",
      },
    ],
  },
  {
    id: "upbound",
    title: "Upbound",
    websiteUrl: "https://www.upbound.io",
    description:
      "Cloud infrastructure platform built around Crossplane. Helps platform teams create, operate, and govern declarative control planes for provisioning and managing cloud resources across environments.",
    tags: ["SaaS", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.upbound.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/upbound-io",
      },
    ],
  },
  {
    id: "upcloud",
    title: "UpCloud",
    websiteUrl: "https://upcloud.com",
    description:
      "European cloud hosting provider offering compute, storage, networking, managed databases, and Kubernetes. Serves developers and businesses with high-performance infrastructure and a 100% uptime SLA.",
    tags: ["ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://upcloud.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/upcloud",
      },
    ],
  },
  {
    id: "upcominds",
    title: "UpcoMinds",
    websiteUrl: "https://upcominds.com",
    description:
      "European IT-services and AI consulting company with offices in Brussels, Athens, and Limassol. Provides staff augmentation, end-to-end software delivery, cloud and mobile development, AI/ML solutions, and R&D for finance, insurance, telecom, and public-sector clients.",
    tags: ["AI", "Consulting", "ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page (Jobs4IT)",
        url: "https://www.jobs4it.gr",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/upcominds",
      },
    ],
  },
  {
    id: "upfluence",
    title: "Upfluence",
    websiteUrl: "https://www.upfluence.com",
    description:
      "Influencer marketing platform for ecommerce and social commerce brands. Helps identify creators, manage partnerships and affiliates, run UGC campaigns, and attribute sales through Shopify, WooCommerce, Amazon, and other integrations.",
    tags: ["Media", "AI", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (JazzHR)",
        url: "https://20210622225953_gzcqqm2mip0nmi2b.applytojob.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/upfluence",
      },
    ],
  },
  {
    id: "upway",
    title: "Upway",
    websiteUrl: "https://upway.fr",
    description:
      "Marketplace for new and professionally refurbished electric bikes. Buys, inspects, repairs, and resells e-bikes with warranty, return options, and trade-in services across Europe and the US.",
    tags: ["Climate", "Ecommerce", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.upway.shop",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/shopupway",
      },
    ],
  },
  {
    id: "uscreen",
    title: "Uscreen",
    websiteUrl: "https://www.uscreen.tv",
    description:
      "Video-monetization and membership platform for creators, coaches, and independent media businesses. Provides branded web, mobile, and TV apps, subscriptions, live streaming, communities, courses, and commerce tools.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (BambooHR)",
        url: "https://uscreen.bamboohr.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/uscreen-tv",
      },
    ],
  },
  {
    id: "urban_linker",
    title: "Urban Linker",
    websiteUrl: "https://urbanlinker.com",
    description:
      "Tech and AI recruitment firm specializing in software engineering, data, cloud, product, and technology leadership roles. Supports startups, scale-ups, and technology companies across France and Europe.",
    tags: ["ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://urbanlinker.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/urban-linker",
      },
    ],
  },
  {
    id: "vaadigm",
    title: "Vaadigm",
    websiteUrl: "https://vaadigm.studio",
    description:
      "Paris-based multidisciplinary creative studio shaping brand narratives through visual identity, digital design, editorial work, motion, and video. Works with brands, public institutions, and cultural organizations.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/vaadigm",
      },
    ],
  },
  {
    id: "valtech",
    title: "Valtech",
    websiteUrl: "https://www.valtech.com",
    description:
      "Global experience innovation and digital transformation consultancy. Combines strategy, design, commerce, data, AI, and engineering to build digital products and customer experiences for enterprises.",
    tags: ["Consulting", "ITServices", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.valtech.com/career/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/valtech",
      },
    ],
  },
  {
    id: "veeam",
    title: "Veeam",
    websiteUrl: "https://www.veeam.com",
    description:
      "Data resilience, cyber-resilience, and AI-trust platform provider. Helps organizations protect, recover, govern, and secure data across cloud, SaaS, Kubernetes, endpoints, and on-premises environments, with backup, disaster recovery, and AI-security capabilities.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.veeam.com/search-jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/veeam-software",
      },
    ],
  },
  {
    id: "veepee",
    title: "Veepee",
    websiteUrl: "http://www.veepee.com",
    description:
      "French members-only flash-sales retailer offering limited-time deals across fashion, home, beauty, travel, technology, and lifestyle categories. Operates Veepee and Privalia across European markets, combining merchandising, logistics, marketing, and technology.",
    tags: ["FinTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/veepee",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/veepee",
      },
    ],
  },
  {
    id: "veesual",
    title: "Veesual",
    websiteUrl: "https://www.veesual.ai",
    description:
      "AI company for fashion e-commerce. Uses generative AI to create virtual try-on, model switching, styling, and product-video experiences that help brands personalize and scale visual content.",
    tags: ["AI", "Ecommerce", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://veesual.welcomekit.co",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/veesual",
      },
    ],
  },
  {
    id: "veeva",
    title: "Veeva",
    websiteUrl: "https://www.veeva.com",
    description:
      "Industry cloud for life sciences. Provides cloud software, data, AI, and consulting for clinical development, regulatory, quality, safety, medical affairs, and commercial operations.",
    tags: ["HealthTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.veeva.com/job-search-results",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/veeva-systems",
      },
    ],
  },
  {
    id: "velora",
    title: "Velora",
    websiteUrl: "https://www.velora.xyz",
    description:
      "DeFi protocol and decentralized exchange aggregator, formerly ParaSwap. Connects wallets and traders to Ethereum-native tokens by routing trades across decentralized liquidity sources in a single interface.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/veloradex",
      },
    ],
  },
  {
    id: "vianova",
    title: "Vianova",
    websiteUrl: "https://vianova.io",
    description:
      "Mobility intelligence platform for cities, fleets, and transport providers. Aggregates spatial and mobility data to improve traffic management, road safety, shared mobility, curb management, and decarbonization.",
    tags: ["Climate", "Data", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/vianova-io",
      },
    ],
  },
  {
    id: "virtuos",
    title: "Virtuos",
    websiteUrl: "https://www.virtuosgames.com",
    description:
      "Global video game development and art production company. Provides full-cycle development, engineering, art, porting, remakes, and live-service support for console, PC, and mobile games.",
    tags: ["Gaming", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Oracle Cloud)",
        url: "https://fa-exhj-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/virtuosgames",
      },
    ],
  },
  {
    id: "visable",
    title: "Visable",
    websiteUrl: "https://www.visable.com",
    description:
      "B2B digital visibility company operating europages and wer liefert was (wlw) marketplaces. Helps industrial and B2B companies reach professional buyers through listings, digital marketing, and advertising services.",
    tags: ["Ecommerce", "Media", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.visable.com/en_int/career/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/visable-company",
      },
    ],
  },
  {
    id: "vizzia",
    title: "Vizzia",
    websiteUrl: "https://www.vizzia.com",
    description:
      "Cleantech company providing connected tools for local authorities. Uses 4G/5G sensors, image analysis, and remote monitoring to detect illegal dumping, support urban safety, and improve public-space management.",
    tags: ["Climate", "AI", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/vizzia/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/vizziafr",
      },
    ],
  },
  {
    id: "vo2_group",
    title: "VO2 Group",
    websiteUrl: "https://www.vo2-group.com",
    description:
      "French independent technology and digital consultancy. Helps enterprises deliver Salesforce, data, AI, cloud, CRM, and digital-transformation projects through consulting, implementation, managed services, and specialized talent.",
    tags: ["AI", "Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Lever)",
        url: "https://jobs.lever.co/vo2-group",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/vo2-group",
      },
    ],
  },
  {
    id: "voodoo",
    title: "Voodoo",
    websiteUrl: "https://voodoo.io",
    description:
      "Global mobile games and apps company. Develops and publishes casual and hyper-casual titles, while supporting creators and studios with technology, distribution, and monetization tools.",
    tags: ["Gaming", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://voodoo.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/voodoo.io",
      },
    ],
  },
  {
    id: "vusion",
    title: "Vusion",
    websiteUrl: "https://www.vusion.com",
    description:
      "Global provider of AI-powered digitalization solutions for physical retail. Provides electronic shelf labels, computer vision, smart-store infrastructure, and data platforms that help retailers automate pricing, inventory, and in-store operations.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (SmartRecruiters)",
        url: "https://careers.smartrecruiters.com/VusionGroupSA",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/vusiongroup",
      },
    ],
  },
  {
    id: "wakeo",
    title: "Wakeo",
    websiteUrl: "https://wakeo.co",
    description:
      "AI-powered SaaS platform providing real-time, multimodal visibility for international shipments. Combines predictive ETAs, disruption alerts, transport analytics, and emissions tracking to help shippers and logistics providers build more resilient supply chains.",
    tags: ["Data", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/wakeo/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/wakeo",
      },
    ],
  },
  {
    id: "walter_learning",
    title: "Walter Learning",
    websiteUrl: "https://walter-learning.com",
    description:
      "French online training company that designs, produces, and delivers professional courses. Its e-learning combines expert-led video lessons, quizzes, downloadable materials, virtual classes, and learner support.",
    tags: ["France"],
    extraLinks: [
      {
        label: "Careers page (We Recruit)",
        url: "https://careers.werecruit.io/walter-learning",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/walter-learning",
      },
    ],
  },
  {
    id: "we+",
    title: "WE+",
    websiteUrl: "https://www.we-plus.fr",
    description:
      "French IT and digital-transformation consultancy within the Alan Allman Associates ecosystem. Provides project management, business analysis, software development, QA, infrastructure, cloud, data, and AI services, with onshore and nearshore delivery capabilities.",
    tags: ["AI", "Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.we-plus.fr/carriere",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/we-plus",
      },
    ],
  },
  {
    id: "webb_traders",
    title: "WEBB Traders",
    websiteUrl: "https://www.webbtraders.com",
    description:
      "Proprietary trading and market-making firm using its own capital and electronic trading technology in global equity and derivatives markets. WEBB Traders is now part of Marex’s Market Making division.",
    tags: ["FinTech", "Data", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.webbtraders.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/webb-traders",
      },
    ],
  },
  {
    id: "webnet",
    title: "Webnet",
    websiteUrl: "https://www.webnet.fr",
    description:
      "French digital services and IT consulting firm specializing in web and mobile architectures. Provides custom software, product and UX design, cloud and DevOps, application maintenance, data, and AI services.",
    tags: ["ITServices", "Consulting", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/webnet/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/webnet",
      },
    ],
  },
  {
    id: "wedia",
    title: "Wedia",
    websiteUrl: "https://www.wedia-group.com",
    description:
      "Digital-asset-management and marketing-technology platform for global brands. Helps teams centralize, govern, enrich, distribute, and measure visual content across channels, with AI-powered tagging, search, content scoring, and brand-governance tools.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.wedia-group.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/wedia",
      },
    ],
  },
  {
    id: "weglot",
    title: "Weglot",
    websiteUrl: "https://www.weglot.com",
    description:
      "No-code website-translation and localization platform. Helps businesses make websites multilingual through automated translation, human review, SEO optimization, language routing, and centralized multilingual content management.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/weglot/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/weglot",
      },
    ],
  },
  {
    id: "welcome_to_the_jungle",
    title: "Welcome To The Jungle",
    websiteUrl: "https://www.welcometothejungle.com",
    description:
      "Recruitment and employer-branding platform helping candidates discover companies and jobs while giving employers tools for sourcing, applicant tracking, and recruiting. Combines company profiles, job matching, recruitment software, and career content.",
    tags: ["SaaS", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/en/companies/wttj/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/wttj-en",
      },
    ],
  },
  {
    id: "wezen",
    title: "Wezen",
    websiteUrl: "https://wezen.com",
    description:
      "SaaS platform for AI-assisted, multilingual content production. Helps brands and content teams create, localize, manage, and publish high-quality copy across markets, combining semantic analysis, collaboration, and AI workflows.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/wezen",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/wezentech",
      },
    ],
  },
  {
    id: "whize",
    title: "WHIZE",
    websiteUrl: "https://whize.fr",
    description:
      "French technology consultancy and Neurones subsidiary specializing in cloud-native development, Microsoft 365, data intelligence, and custom software. Helps enterprises modernize applications and build serverless solutions on Azure, AWS, and Google Cloud.",
    tags: ["AI", "Consulting", "ITServices", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://whize.fr/offres-demploi",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/whize-france",
      },
    ],
  },
  {
    id: "wiremind",
    title: "Wiremind",
    websiteUrl: "https://www.wiremind.io",
    description:
      "AI-powered SaaS company building revenue, inventory, distribution, and capacity optimization software for passenger transport, air cargo, and live events. Its tools support forecasting, pricing, ticketing, and operational planning.",
    tags: ["AI", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.wiremind.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/wiremind",
      },
    ],
  },
  {
    id: "witco",
    title: "Witco",
    websiteUrl: "https://www.witco.io",
    description:
      "Workplace experience platform that brings hybrid-work management, desk and room booking, visitor management, workplace services, and employee communications into one app.",
    tags: ["SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/witco/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/witcoapp",
      },
    ],
  },
  {
    id: "withings",
    title: "Withings",
    websiteUrl: "https://www.withings.com",
    description:
      "French connected-health company making smart scales, health-tracking watches, blood-pressure monitors, sleep devices, and related apps. Its products help consumers and healthcare professionals monitor health measurements over time.",
    tags: ["HealthTech", "France"],
    extraLinks: [
      {
        label: "Careers page (Workable)",
        url: "https://apply.workable.com/withings",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/withings",
      },
    ],
  },
  {
    id: "wiz",
    title: "Wiz",
    websiteUrl: "https://www.wiz.io",
    description:
      "Cloud and AI security platform that connects code, cloud, and runtime context to identify, prioritize, and help remediate security risks across cloud environments.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.wiz.io/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/wizsecurity",
      },
    ],
  },
  {
    id: "wolters_kluwer",
    title: "Wolters Kluwer",
    websiteUrl: "https://www.wolterskluwer.com",
    description:
      "Global provider of expert software, information, and professional-services solutions. Serves healthcare, tax and accounting, legal and regulatory, financial compliance, and corporate performance markets with AI-powered workflow and knowledge platforms.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Workday)",
        url: "https://wk.wd3.myworkdayjobs.com/External",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/wolters-kluwer",
      },
    ],
  },
  {
    id: "worldline",
    title: "Worldline",
    websiteUrl: "https://worldline.com",
    description:
      "Global payments technology company providing payment services for merchants, banks, and public-sector organizations. Offers in-store and online acquiring, payment processing, digital services, and financial-services technology.",
    tags: ["FinTech", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.worldline.com/search",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/worldlineglobal",
      },
    ],
  },
  {
    id: "workethix",
    title: "WorkEthix",
    websiteUrl: "https://workethixrec.com",
    description:
      "Technology recruitment consultancy focused on the Greek market. Helps startups and enterprises hire software, product, data, cybersecurity, and commercial talent through end-to-end recruitment and hiring advisory.",
    tags: ["Consulting", "ITServices", "Europe"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://workethixrec.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/workethix",
      },
    ],
  },
  {
    id: "xapo_bank",
    title: "Xapo Bank",
    websiteUrl: "https://www.xapobank.com",
    description:
      "Gibraltar-regulated private bank combining Bitcoin and traditional banking. Provides a fully remote banking platform where members can hold USD and BTC, earn interest, invest, and use Bitcoin payments through the Lightning Network.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.xapobank.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/xapobankapp",
      },
    ],
  },
  {
    id: "xbow",
    title: "XBOW",
    websiteUrl: "https://xbow.com",
    description:
      "Autonomous offensive security platform that uses AI agents to discover, chain, and validate exploitable vulnerabilities in web applications and APIs. Delivers continuous penetration testing with proof-of-exploit findings.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/xbowcareers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/xbow",
      },
    ],
  },
  {
    id: "ykone",
    title: "YKONE",
    websiteUrl: "https://ykone.com",
    description:
      "Global influencer-marketing and social-media group headquartered in Paris. Helps brands build campaigns and cultural programs through creator strategy, data intelligence, production, talent management, and its Campaygn technology platform.",
    tags: ["Media", "France"],
    extraLinks: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/ykone",
      },
    ],
  },
  {
    id: "yodo1",
    title: "Yodo1",
    websiteUrl: "https://www.yodo1.com",
    description:
      "Global mobile-game growth company helping developers publish, monetize, and scale games. Provides managed ad monetization, user acquisition, live operations, China publishing, and IP collaborations between game studios and entertainment brands.",
    tags: ["AI", "Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.yodo1.com/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/yodo1",
      },
    ],
  },
  {
    id: "yuno",
    title: "Yuno",
    websiteUrl: "https://y.uno",
    description:
      "Global payment-orchestration platform for enterprises. Lets merchants integrate payment methods, processors, fraud-prevention tools, and financial services through one API, with real-time routing, reconciliation, and analytics.",
    tags: ["AI", "FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://y.uno/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/yunopay",
      },
    ],
  },
  {
    id: "youtrust",
    title: "Youtrust",
    websiteUrl: "https://youtrust.com",
    description:
      "European digital-trust platform, formerly Yousign. Combines e-signature, identity and document verification, KYC/KYB workflows, electronic seals, and API-based automation for compliant digital transactions.",
    tags: ["LegalTech", "SaaS", "France"],
    extraLinks: [
      {
        label: "Careers page (Welcome to the Jungle)",
        url: "https://www.welcometothejungle.com/companies-v1/youtrust/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/youtrust",
      },
    ],
  },
  {
    id: "zama",
    title: "Zama",
    websiteUrl: "https://www.zama.org",
    description:
      "Open-source cryptography company building fully homomorphic encryption (FHE) technology. Enables confidential computation on encrypted data for blockchain, AI, cloud, and privacy-preserving applications.",
    tags: ["AI", "FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://jobs.zama.org",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/zama-org",
      },
    ],
  },
  {
    id: "zapier",
    title: "Zapier",
    websiteUrl: "https://zapier.com",
    description:
      "Remote-first automation platform that connects more than 9,000 apps. Helps businesses and individuals build no-code workflows, automate repetitive tasks, and integrate AI across tools such as Gmail, Slack, Salesforce, and HubSpot.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://zapier.com/jobs",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/zapier",
      },
    ],
  },
  {
    id: "zeffy",
    title: "Zeffy",
    websiteUrl: "https://www.zeffy.com",
    description:
      "Free fundraising and donor-management platform for nonprofits. Provides donation forms, event ticketing, memberships, auctions, peer-to-peer campaigns, payments, and donor communications with no platform or transaction fees.",
    tags: ["FinTech", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://www.zeffy.com/home/careers",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/zeffy",
      },
    ],
  },
  {
    id: "zefir",
    title: "Zefir",
    websiteUrl: "https://www.zefir.fr",
    description:
      "AI-powered real-estate sales platform that coordinates a network of agents to sell homes faster. Provides valuation, listing distribution, buyer matching, and transaction support for property sellers.",
    tags: ["AI", "FinTech", "France"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/zefir",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/zefir-fr",
      },
    ],
  },
  {
    id: "zenimax",
    title: "ZeniMax",
    websiteUrl: "https://www.zenimax.com",
    description:
      "Video-game developer and publisher within Microsoft Gaming, known for Bethesda, id Software, Arkane, MachineGames, and ZeniMax Online Studios. Creates and publishes major PC and console franchises including The Elder Scrolls, Fallout, DOOM, and Quake.",
    tags: ["Media", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page",
        url: "https://careers.zenimax.com",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/zenimax",
      },
    ],
  },
  {
    id: "zoe",
    title: "ZOE",
    websiteUrl: "https://zoe.com",
    description:
      "Personalized-nutrition and health-science company. Uses microbiome testing, continuous glucose monitoring, AI-based recommendations, and clinical research to help people understand their individual responses to food and improve metabolic health.",
    tags: ["AI", "SaaS", "Worldwide"],
    extraLinks: [
      {
        label: "Careers page (Ashby)",
        url: "https://jobs.ashbyhq.com/zoe",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/joinzoe",
      },
    ],
  },
];
