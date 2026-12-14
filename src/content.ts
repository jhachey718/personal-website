export interface LinkItem {
  label: string;
  href: string;
}

export interface Writeup {
  problem: string;
  approach: string;
  result: string;
  change: string;
}

export interface Project {
  title: string;
  summary: string;
  stack: string[];
  links: LinkItem[];
  video?: { youtubeId: string; title: string };
  writeup?: Writeup;
}

export const site = {
  name: "Jacob Hachey",
  role: "Software Engineer",
  intro:
    "Software engineer with two years of Java and C++ experience, looking for my next developer role. Scroll down for what I’ve built and worked on.",
  email: "jhachey718@gmail.com",
  contactNote:
    "Open to software developer or any computer science adjacent roles. Email is the quickest way to reach me.",
  resumeHref: "/resume.pdf",
  links: [
    { label: "GitHub", href: "https://github.com/jhachey718" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jacobshachey/" },
  ] as LinkItem[],
};

export const about: string[] = [
  "At work, I build part of a real-time display product. Data arrives through back-end messaging, gets pulled from databases and run through calculation logic, and ends up on a live map in front of an operator. It has to be correct and it has to stay up, so I write unit tests, take code review seriously, and design for the next engineer who has to maintain it. My team also designs the controls and input methods operators use, so part of the job is anticipating what they’ll need.",
  "I started at ASRC Federal as an intern in January 2024 and joined full time after graduating from Rowan University in May 2025 (B.S. in Computer Science, Cyber Security Defense concentration, 3.985 GPA). Since then I’ve contributed 1,000+ lines of production code across several repositories, designed and populated new windows, mentored new engineers, and received a Certificate of Appreciation from company leadership.",
  "Outside of work I’m usually hiking (Acadia National Park was my latest stop), reading, exploring the night sky with my telescope, tinkering with devices and automating tasks.",
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: [
      "Java",
      "C++",
      "C",
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
      "Bash",
      "Ada",
      "HTML and CSS",
    ],
  },
  { group: "Frameworks", items: ["React", "Qt"] },
  { group: "Databases", items: ["MySQL", "MongoDB", "Neo4j"] },
  { group: "Platforms", items: ["Linux (RHEL)", "Unix", "Windows"] },
  {
    group: "Practices",
    items: [
      "Object-oriented design",
      "Unit testing",
      "Agile and Scrum",
      "Code review",
    ],
  },
  {
    group: "Security",
    items: ["Nmap", "Cryptography", "Reverse engineering", "Network analysis"],
  },
];

export const projects: Project[] = [
  {
    title: "What’s in my Library?",
    summary:
      "A game that plays clips from your own Spotify library and scores your guesses.",
    stack: ["React", "JavaScript", "Spotify Web API", "Netlify Functions"],
    video: { youtubeId: "TJR1ZvyfgNI", title: "Demo of What’s in my Library?" },
    links: [
      {
        label: "Source",
        href: "https://github.com/jhachey718/whats-in-my-library",
      },
      {
        label: "Live app (invite only)",
        href: "https://whats-in-my-library.netlify.app/",
      },
    ],
    writeup: {
      problem:
        "Music quizzes usually draw from fixed playlists. I wanted one built from a person’s own library, so every round is music they actually listen to.",
      approach:
        "The game is built on the Spotify Web API and Web Playback SDK, with several game modes that shuffle through a player’s whole library. Login uses OAuth 2.0 through Netlify Functions, with state validation and automatic token refresh, so the client secret never reaches the browser. Responses are normalized and cached in localStorage, and Levenshtein-based fuzzy matching accepts near-miss answers.",
      result:
        "The app is deployed on Netlify and friends have played it and enjoyed it. It’s in Spotify’s development mode, so only approved users can sign in. The demo video above shows a full round, and if you’d like to try it, email me and I’ll add you as a tester.",
      change:
        "I’d make the music-service layer modular, with login, playback and library access behind a common interface, so I could add services like Apple Music without rewriting the game.",
    },
  },
];
