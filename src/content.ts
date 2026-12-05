// All of the portfolio's personal content lives here.
// Edit this file to change the name, links, projects, education and so on.
// Lines marked TODO still need your real details.

export const site = {
  name: "Shaikh Azan",
  role: "Full-stack developer",
  handle: "azan.dev", // used in the terminal and logo
  brand: "Azan.dev",
  slug: "azan",
  email: "sazan1351@gmail.com",
  location: "Karachi, Pakistan",
  timezone: "PKT (UTC+5)",
  links: {
    github: "https://github.com/Azanshai",
    linkedin: "https://www.linkedin.com/in/sheikh-azan-002005439/",
    upwork: "", // add your Upwork URL here to show the Upwork button
  },
  intro:
    "React, Next.js, Node.js and MongoDB, from the first sketch to the deployed product. Fast interfaces, clean APIs, admin panels that teams actually enjoy.",
  roles: ["booking platforms", "AI chatbots", "admin dashboards", "SaaS products", "real-time chat"],

  education: {
    diploma: "Advanced Diploma in Software Engineering",
    short: "ADSE",
    institute: "Aptech",
    years: "2022 – 2025",
    summary:
      "A hands-on software engineering diploma covering programming fundamentals, databases, web development and full-stack application building.",
    topics: [
      "Programming fundamentals and OOP",
      "HTML, CSS and JavaScript",
      "Databases and SQL",
      "Full-stack web applications",
      "Software project work",
    ],
    // earlier education, shown under the diploma
    previous: [
      { title: "Intermediate (Pre-Engineering)", institute: "Jinnah Government College, Board of Intermediate Education Karachi" },
    ],
  },

  experience: [
    {
      role: "Full-stack developer",
      company: "Alkhair Institute of Technology",
      short: "AIT",
      duration: "Present",
      text: "Currently building and maintaining full-stack web apps, from database and API to the user interface.",
      c: "#ff5a36",
    },
    {
      role: "QA intern",
      company: "Alkhair Institute of Technology",
      short: "AIT",
      duration: "4 months",
      text: "Tested web apps, wrote test cases and reported bugs before releases.",
      c: "#79c2ff",
    },
  ],

  projects: [
    {
      id: "lamhe",
      name: "Video Lamhe",
      kind: "Booking marketplace",
      c: "#ff5a36",
      text: "A wedding drone videography marketplace for Pakistan. Couples browse drones and video shorts, then reach operators by chat or WhatsApp.",
      pts: [
        "Operator listings across multiple cities",
        "Video shorts feed with in-app chat",
        "Admin panel for operators and uploads",
        "Light and dark theme, login only to contact",
      ],
      stack: ["React", "Node.js", "Express", "MongoDB"],
      snippet: [
        "routes/operators.js",
        "// nearest available drone operators\nconst operators = await Operator\n  .find({ city, available: true })\n  .sort({ rating: -1 });",
      ],
    },
    {
      id: "sourcebot",
      name: "SourceBot",
      kind: "AI SaaS",
      c: "#79c2ff",
      text: "Paste any website URL: SourceBot scrapes its content, audits the site, and powers a chatbot that answers only from that content, with sources.",
      pts: [
        "Full-site scraping and a website audit with scores and fixes",
        "Grounded chatbot with an embeddable widget",
        "Per-site keys, REST API and MCP server",
        "Multi-organization plans, roles and quotas",
      ],
      stack: ["Next.js", "FastAPI", "Scraping", "LLM / MCP"],
      snippet: [
        "lib/bot.ts",
        "const pages = await crawl(url, { depth: 3 });\nconst index = await embed(pages);\n// answers only from the scraped site\nreturn bot.ask(question, { index });",
      ],
    },
    {
      id: "ams",
      name: "AMS",
      kind: "Multi-org platform",
      c: "#ffc857",
      text: "A management product sold to schools, universities and NGOs, where every organization configures its own campuses and forms.",
      pts: ["Multi-organization architecture", "Configurable multi-stage campus forms", "Role-based admin workflows"],
      stack: ["Next.js", "Django", "PostgreSQL"],
      snippet: [
        "forms/Campus.tsx",
        "// every organization defines its own stages\nconst { stages } = org.forms.campus;\nreturn stages.map(s => <Stage key={s.id} {...s} />);",
      ],
    },
  ],

  stack: [
    { t: "Frontend", c: "#ff5a36", s: ["React", "Next.js", "TypeScript", "Tailwind", "Three.js"] },
    { t: "Backend", c: "#79c2ff", s: ["Node.js", "Express", "REST APIs", "JWT Auth", "Django"] },
    { t: "Data", c: "#5fd3a5", s: ["MongoDB", "PostgreSQL", "Mongoose", "Redis"] },
    { t: "Shipping", c: "#ffc857", s: ["Git", "Docker", "Vercel", "VPS", "Claude Code"] },
  ],

  services: [
    { t: "Full web apps", p: "Idea to deployed MVP with React or Next.js and a Node API.", c: "#ff5a36", code: "npx create-next-app" },
    { t: "Admin panels", p: "Dashboards, roles and data tables your team will actually use.", c: "#79c2ff", code: "<AdminPanel />" },
    { t: "AI chatbots", p: "Chatbots grounded in your own website or documents.", c: "#5fd3a5", code: "bot.train(site)" },
    { t: "Fixes and features", p: "Bugs, speed-ups and new features in an existing codebase.", c: "#ffc857", code: 'git commit -m "fix"' },
  ],

  process: [
    { h: "a1f3c9e", t: "feat", m: "discovery call", d: "We agree on goals, users and scope. You get a short written plan with milestones.", c: "#79c2ff" },
    { h: "7be20d4", t: "feat", m: "schema + UI design", d: "Data model, API contract and screen designs, before any heavy code.", c: "#c792ea" },
    { h: "3c9a51f", t: "feat", m: "build sprints", d: "Weekly demos on a live preview link, so you see progress every week.", c: "#ff5a36" },
    { h: "e04d7b2", t: "test", m: "QA + polish", d: "Edge cases, mobile, speed and accessibility checks.", c: "#ffc857" },
    { h: "9f61ac0", t: "chore", m: "deploy + handover", d: "Production deploy, docs and a walkthrough. Support after launch.", c: "#5fd3a5", tag: "v1.0.0" },
  ],
};
