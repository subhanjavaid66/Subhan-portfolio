// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  the site — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Subhan Javaid",
  firstName: "Subhan",
  lastName: "Javaid",
  role: "AI/ML & Backend Software Engineer",
  location: "Lahore, Pakistan",
  timezone: "Asia/Karachi",
  email: "subhanjavaid66@gmail.com",
  phone: "+92 304 4632791",
  // TODO: replace with your real profile URLs
  linkedin: "https://www.linkedin.com/in/your-handle",
  github: "https://github.com/your-handle",
  cv: "/Subhan-Javaid-CV.pdf",
  status: "AI/ML Engineer Intern @ PITB",
  rotatingRoles: [
    "Backend Engineer",
    "AI/ML Engineer Intern @ PITB",
    "GeoAI Builder",
    "API Architect",
  ],
  summary:
    "Final-year Software Engineering student building at the intersection of solid backend engineering and applied AI. I ship secure REST APIs and full-stack systems in Laravel, Node.js and Django — and I train, evaluate and deploy models, from YOLOv8 object detection to local LLM agents and satellite-imagery change detection.",
  about: [
    "I'm a BS Software Engineering student at The Superior University, Lahore, currently an AI/ML Engineer Intern on the AIRI team at the Punjab Information Technology Board (PITB).",
    "My roots are in the backend: database design, authentication, access control and testing. That foundation is what makes my AI work production-minded: every model I build gets evaluated honestly, documented with its failure cases, and wrapped in something people can actually use.",
  ],
  stats: [
    { value: 3, suffix: "", label: "Engineering internships" },
    { value: 6, suffix: "", label: "Shipped projects" },
    { value: 25, suffix: "+", label: "REST endpoints built" },
    { value: 100, suffix: "%", label: "Test pass rate (SIAMS)" },
  ],
};

export const featured = {
  title: "Punjab GeoGuardian",
  tagline: "AI-based monitoring of urban expansion and farmland loss",
  context: "AIRI Team PITB · AI Internship Task 3",
  year: "2026",
  description:
    "A GeoAI prototype that compares Sentinel-2 satellite imagery of a Lahore peri-urban zone from 2019 and 2025, computes vegetation and built-up indices, classifies land cover, and highlights where agricultural or green land has likely converted into built-up area — then quantifies it and puts it on an interactive map.",
  stack: [
    "Python",
    "Google Earth Engine",
    "Sentinel-2",
    "NDVI / NDBI",
    "Scikit-learn",
    "Random Forest",
    "Geemap / Folium",
    "Streamlit",
    "Google Colab",
  ],
  pipeline: [
    { k: "01", t: "Area of Interest", d: "Select a peri-urban expansion zone and two comparison years." },
    { k: "02", t: "Sentinel-2 Ingest", d: "Filter by date and <20% cloud cover, build median composites." },
    { k: "03", t: "Spectral Indices", d: "Compute NDVI for vegetation and NDBI for built-up surfaces." },
    { k: "04", t: "Classification", d: "Label pixels: Vegetation / Built-up / Other." },
    { k: "05", t: "Change Detection", d: "Flag vegetation → built-up conversion between years." },
    { k: "06", t: "Area Statistics", d: "Estimate converted area and % of AOI affected." },
    { k: "07", t: "Validation", d: "50+ manually checked points and 15+ error cases analysed." },
    { k: "08", t: "Dashboard", d: "Interactive layer-toggle map with before / after views." },
  ],
  formulas: [
    { name: "NDVI", expr: "(NIR − Red) / (NIR + Red)", note: "High → vegetation / crops" },
    { name: "NDBI", expr: "(SWIR − NIR) / (SWIR + NIR)", note: "High → built-up surfaces" },
  ],
  // Fill these in with your real results and they appear as stat cards.
  // Leave the array empty to hide the block.
  results: [] as { value: string; label: string }[],
  links: {
    repo: "", // e.g. "https://github.com/your-handle/punjab-geoguardian"
    demo: "",
  },
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  tags: string[];
  points: string[];
  visual: "metrics" | "agent" | "tests" | "api" | "crud";
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "helmet",
    title: "Safety Helmet Detection",
    subtitle: "YOLOv8n computer vision · PITB AIRI Task 1",
    year: "2026",
    tags: ["YOLOv8n", "Python", "Roboflow", "Colab T4", "Streamlit"],
    points: [
      "Manually annotated 174 images across 3 classes with a 70/20/10 split.",
      "Trained at 640×640 on a Tesla T4; evaluated on 17 held-out test images.",
      "Error analysis plus a deployed Streamlit app for image-based detection.",
    ],
    visual: "metrics",
  },
  {
    slug: "trendpilot",
    title: "TrendPilot",
    subtitle: "Local agentic AI for content ideas · PITB AIRI Task 2",
    year: "2026",
    tags: ["Python", "Ollama", "Gemma 3 4B", "Tool calling", "Agents"],
    points: [
      "Planner → executor → generator → reviewer pipeline, fully local.",
      "Tools for trend research, hashtag suggestion and content analysis.",
      "Conversation memory, output saving and documented agent failure modes.",
    ],
    visual: "agent",
  },
  {
    slug: "siams",
    title: "Student Information & Academic Management",
    subtitle: "Security-hardened Laravel 12 platform",
    year: "2026",
    tags: ["Laravel 12", "PHP", "MySQL", "Blade", "PHPUnit"],
    points: [
      "Separate admin and student portals for departments, cohorts and courses.",
      "Fixed IDOR-prone URLs, timing-safe captchas, session invalidation on role change.",
      "15 PHPUnit tests · 60 assertions · 100% pass rate.",
    ],
    visual: "tests",
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Platform",
    subtitle: "Full-stack React + Express + MySQL",
    year: "2026",
    tags: ["React", "Vite", "Tailwind", "Node.js", "Express", "MySQL", "JWT"],
    points: [
      "15+ RESTful endpoints for products, users, carts and orders.",
      "JWT sessions, validation and centralized error handling.",
      "Keyword search and category filtering on a normalized schema.",
    ],
    visual: "api",
  },
  {
    slug: "ums",
    title: "User Management System",
    subtitle: "MVC REST API · deployed live on Render",
    year: "2025",
    tags: ["Node.js", "Express", "MySQL", "Handlebars", "JWT"],
    points: [
      "Full CRUD with modular routing, middleware and MVC structure.",
      "JWT authentication with server-side validation.",
      "Publicly accessible live instance.",
    ],
    visual: "crud",
    // TODO: add your Render URL
    links: [],
  },
];

export const experience = [
  {
    role: "AI/ML Engineer Intern",
    org: "Punjab Information Technology Board (PITB)",
    team: "AIRI Team · Lahore",
    period: "Oct 2026 — Present",
    current: true,
    points: [
      "Built and deployed a YOLOv8n safety-helmet detector, from manual annotation to a Streamlit app.",
      "Built TrendPilot, a local agentic assistant that plans, calls tools and reviews its own output.",
      "Building Punjab GeoGuardian, satellite-based detection of urban expansion and farmland loss.",
    ],
  },
  {
    role: "Backend Software Engineer Intern",
    org: "Punjab Information Technology Board (PITB)",
    team: "Lahore",
    period: "Aug 2026 — Oct 2026",
    points: [
      "Contributed to PHP-based backend development on enterprise-level government applications.",
      "Worked across server-side logic, database management and application architecture.",
    ],
  },
  {
    role: "Backend Software Engineer Intern",
    org: "Focusteck",
    team: "Software Development Company · Lahore",
    period: "Jul 2025 — Aug 2025",
    points: [
      "Developed and tested 10+ RESTful API endpoints with Node.js and MySQL.",
      "Collaborated on a full User Management System across backend and frontend integration.",
    ],
  },
];

export const education = [
  {
    title: "BS Software Engineering",
    org: "The Superior University, Lahore",
    period: "2024 — 2028",
    note: "Web Engineering · Database Systems · OO Software Design · DSA",
  },
  {
    title: "ICS (Higher Secondary)",
    org: "Punjab Group of Colleges, Lahore",
    period: "2021 — 2023",
    note: "Member of the university coding society",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI / ML",
    items: ["YOLOv8", "Object Detection", "Roboflow", "Model Evaluation", "Ollama", "Gemma", "LLM Agents", "Tool Calling", "Google Earth Engine", "Scikit-learn", "Streamlit"],
  },
  {
    group: "Backend",
    items: ["PHP", "Laravel", "Node.js", "Express.js", "Python", "Django", "DRF", "REST APIs", "JWT", "RBAC", "Middleware"],
  },
  { group: "Databases", items: ["MySQL", "SQL Server", "SQLite", "Relational Design", "Django ORM"] },
  { group: "Frontend", items: ["React", "Tailwind CSS", "JavaScript", "Blade", "Handlebars", "Bootstrap"] },
  { group: "Tooling", items: ["Git", "GitHub", "Postman", "PHPUnit", "VS Code", "Colab"] },
  { group: "Foundations", items: ["OOP", "DSA", "MVC / MVT", "Debugging", "QA Testing", "C++"] },
];

export const marquee = [
  "Laravel", "Node.js", "Python", "YOLOv8", "Django", "MySQL", "Google Earth Engine",
  "Ollama", "React", "Express", "Sentinel-2", "JWT", "PHPUnit", "Streamlit", "REST",
];
