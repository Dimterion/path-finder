export type PlatformLink = {
  label: string;
  url: string;
};

export type PlatformImageKey = "linkedin" | "welcometothejungle" | "glassdoor";

export type JobPlatform = {
  id: string;
  title: string;
  websiteUrl: string;
  description: string;
  imageKey?: PlatformImageKey;
  tags?: string[];
  extraLinks?: PlatformLink[];
};

// Images are optional and can be added as:
// imageKey: "linkedin",

export const platforms: JobPlatform[] = [
  {
    id: "linkedin",
    title: "LinkedIn",
    websiteUrl: "https://www.linkedin.com",
    description:
      "Use LinkedIn primarily for professional networking, finding roles through your existing contacts, and researching companies and recruiters. It is especially useful for keeping your profile visible to employers and for reaching out directly about opportunities. Treat job applications as one part of a broader strategy: engage with relevant companies, follow recruiters, and use referrals where possible.",
    tags: ["Networking", "Jobs", "Company Research"],
    extraLinks: [
      {
        label: "Help Center",
        url: "https://www.linkedin.com/help/linkedin",
      },
    ],
  },
  {
    id: "welcome_to_the_jungle",
    title: "Welcome to the Jungle",
    websiteUrl: "https://www.welcometothejungle.com",
    description:
      "Use Welcome to the Jungle mainly to discover companies through their culture, values, teams, and working environment before applying. It is particularly helpful when you want more context than a standard job listing provides, especially for roles at startups and scale-ups. Browse company profiles first, then use the job search to find openings that match your interests.",
    tags: ["Jobs", "Company Research", "Startup"],
    extraLinks: [
      {
        label: "Help Center",
        url: "https://help.welcometothejungle.com",
      },
    ],
  },
  {
    id: "glassdoor",
    title: "Glassdoor",
    websiteUrl: "https://www.glassdoor.com",
    description:
      "Use Glassdoor primarily for company research before applying or interviewing. Check employee reviews, salary ranges, interview experiences, and company ratings to understand what a workplace may be like. It is most valuable as a due-diligence tool rather than as your main source of job listings.",
    tags: ["Company Research", "Salaries", "Interviews"],
    extraLinks: [
      {
        label: "Help Center",
        url: "https://help.glassdoor.com",
      },
    ],
  },
  {
    id: "google_jobs",
    title: "Google Jobs",
    websiteUrl: "https://www.google.com/search?q=jobs",
    description:
      "Use Google Jobs to quickly aggregate job listings from many sources in one search. It is best for getting a broad overview of available roles, comparing titles and locations, and finding listings that may not appear on a single platform. Use it for discovery, then apply through the original employer or job board whenever possible.",
    tags: ["Jobs", "Search", "Aggregator"],
  },
  {
    id: "indeed",
    title: "Indeed",
    websiteUrl: "https://indeed.com",
    description:
      "Use Indeed as a high-volume general job search engine for finding roles across many industries and experience levels. It is especially useful for setting up targeted alerts, filtering by location and contract type, and quickly comparing a large number of listings. Start here for broad discovery, but apply through the employer’s own site when that option is available.",
    tags: ["Jobs", "Search", "Aggregator"],
    extraLinks: [
      {
        label: "Help Center",
        url: "https://www.indeed.com/help",
      },
    ],
  },
  {
    id: "monster",
    title: "Monster",
    websiteUrl: "https://www.monster.com",
    description:
      "Use Monster for broad job discovery across sectors and seniority levels, particularly when you want to cast a wide net beyond specialized platforms. Create alerts for relevant titles and locations, then focus your applications on listings that closely match your skills. It can be a useful supplementary source, but it is rarely the only platform you need.",
    tags: ["Jobs", "Search", "Aggregator"],
  },
  {
    id: "urban_linker",
    title: "Urban Linker",
    websiteUrl: "https://urbanlinker.com",
    description:
      "Use Urban Linker mainly for tech, digital, product, and design opportunities in France and wider Europe. It is particularly relevant if you want recruiter support for software engineering, data, cloud, cybersecurity, or product roles at startups, scale-ups, and technology companies. Browse current openings, but also consider a spontaneous application if your target role is not currently listed.",
    tags: ["Jobs", "Tech", "Recruiter"],
    extraLinks: [
      {
        label: "Job Offers",
        url: "https://urbanlinker.com/jobs",
      },
    ],
  },
  {
    id: "upwork",
    title: "Upwork",
    websiteUrl: "https://www.upwork.com",
    description:
      "Use Upwork primarily for freelance, contract, and remote project work rather than traditional full-time employment. Build a focused profile and portfolio, search for short- or long-term projects, and submit tailored proposals with a clear rate. It is most useful once you have a defined service or skill set and are comfortable managing client communication and payments.",
    tags: ["Freelance", "Remote", "Contracts"],
    extraLinks: [
      {
        label: "Help Center",
        url: "https://support.upwork.com",
      },
    ],
  },
  {
    id: "hellowork",
    title: "HelloWork",
    websiteUrl: "https://www.hellowork.com",
    description:
      "Use HelloWork primarily for job searching in France, with listings across permanent contracts, temporary work, internships, and apprenticeships. Create a profile and alerts for relevant roles, then filter by location, sector, function, and contract type. It is a good general-purpose French platform for both broad discovery and more targeted local searches.",
    tags: ["Jobs", "Search", "France"],
  },
  {
    id: "malt",
    title: "Malt",
    websiteUrl: "https://www.malt.com",
    description:
      "Use Malt mainly to find freelance and independent contract work, particularly for tech, design, data, marketing, and communication projects in France and other European markets. Create a clear profile with your skills, rate, and portfolio, then respond to relevant project proposals or client searches. It is best suited to freelancers who want a European client base and integrated contracting and payment tools.",
    tags: ["Freelance", "Remote", "Contracts"],
  },
  {
    id: "jobteaser",
    title: "JobTeaser",
    websiteUrl: "https://www.jobteaser.com",
    description:
      "Use JobTeaser primarily for internships, apprenticeships, first jobs, and early-career opportunities offered through schools and universities. Check whether your institution provides access to its Career Center, where you can find employer profiles, vacancies, career events, and guidance. It is especially useful for students and recent graduates looking for roles targeted at their field of study.",
    tags: ["Jobs", "Internships", "Early Career"],
    extraLinks: [
      {
        label: "Career Advice",
        url: "https://www.jobteaser.com/advices",
      },
    ],
  },
  {
    id: "jobfound",
    title: "Jobfound",
    websiteUrl: "https://jobfound.org",
    description:
      "Use Jobfound primarily as a job aggregator that pulls listings from across the web into a single searchable feed. It is especially useful for remote, hybrid, and on-site roles in the US, UK, and India, plus worldwide remote positions. Browse the aggregated feed for discovery, then click through to apply directly on the employer's career page or original job board—Jobfound does not act as an intermediary.",
    tags: ["Jobs", "Aggregator", "Remote"],
    extraLinks: [
      {
        label: "Remote Jobs",
        url: "https://jobfound.org/remote",
      },
    ],
  },
  {
    id: "the_hub",
    title: "The Hub",
    websiteUrl: "https://thehub.io",
    description:
      "Use The Hub primarily for startup and scale-up opportunities in the Nordic region (Denmark, Sweden, Finland, Norway, and Iceland). It is especially useful if you want to work at early-stage or growth companies rather than established corporations. Browse roles by country or startup, and apply through the platform's lightweight application process—The Hub connects candidates directly with hiring startups without acting as a staffing agency.",
    tags: ["Jobs", "Startup", "Nordic"],
    extraLinks: [
      {
        label: "About The Hub",
        url: "https://thehub.io/about",
      },
    ],
  },
  {
    id: "station_f",
    title: "Station F",
    websiteUrl: "https://jobs.stationf.co",
    description:
      "Use Station F's job board primarily to explore opportunities at the 1,000+ startups housed on its Paris campus. It is especially useful if you want to work in the French tech ecosystem and prefer a high-density startup environment over traditional corporate roles. All openings from resident startups are listed on the board, and you can also filter for roles with the Station F team itself.",
    tags: ["Jobs", "Startup", "France"],
    extraLinks: [
      {
        label: "Station F Team Jobs",
        url: "https://jobs.stationf.co/companies/station-f",
      },
    ],
  },
  {
    id: "we_work_remotely",
    title: "We Work Remotely",
    websiteUrl: "https://weworkremotely.com",
    description:
      "Use We Work Remotely primarily for fully remote roles, especially in tech, design, customer support, and marketing. It is one of the largest and longest-running remote-only job boards, with listings from companies that are serious about remote hiring rather than treating it as an afterthought. Browse by category or use the search to filter by location and timezone, then apply directly through the platform or the employer's site. Note that some features require a paid subscription, though a free browsing option exists.",
    tags: ["Remote", "Jobs", "Tech"],
    extraLinks: [
      {
        label: "Remote Jobs",
        url: "https://weworkremotely.com/categories/remote-programming-jobs",
      },
    ],
  },
  {
    id: "google_careers",
    title: "Google Careers",
    websiteUrl: "https://www.google.com/about/careers",
    description:
      "Use Google Careers exclusively to apply for roles at Google itself, not as a general job search engine. It is useful if you are specifically targeting Google as an employer and want to browse openings by location, organization, or skills. Create a Careers Profile with your resume, then apply directly through the portal. Keep in mind that you can apply to a limited number of roles within a rolling window, so focus on the best matches.",
    tags: ["Jobs", "Tech", "Company"],
    extraLinks: [
      {
        label: "Search Jobs",
        url: "https://www.google.com/about/careers/applications/jobs/results",
      },
    ],
  },
];
