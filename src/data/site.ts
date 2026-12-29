export type ProjectStatus = "IN PROGRESS" | "COMPLETED" | "PLACEHOLDER";

export interface ExperienceItem {
  company: string;
  companyUrl?: string;
  role: string;
  type?: string;
  location?: string;
  period: string;
  summary: string;
  highlights: string[];
  tags?: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  metric?: string;
  notes?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  status: ProjectStatus;
  year: string;
  description: string;
  details: string;
  tagline: string;
  tech: string[];
  liveUrl?: string;
  sourceUrl?: string;
  featured: boolean;
  isPlaceholder?: boolean;
  blueprintVariant: "inference" | "physics" | "retrieval" | "robotics" | "terminal" | "grid";
}

export type SkillCategory =
  | "All"
  | "AI & ML"
  | "Inference"
  | "Robotics & Sim"
  | "Systems"
  | "Web & Stack";

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "All">;
  iconKey:
    | "python"
    | "pytorch"
    | "vllm"
    | "ollama"
    | "lora"
    | "langchain"
    | "groq"
    | "pinn"
    | "autograd"
    | "numpy"
    | "typescript"
    | "javascript"
    | "react"
    | "nextjs"
    | "tailwind"
    | "framer"
    | "cpp"
    | "cmake"
    | "bash"
    | "linux"
    | "docker"
    | "git"
    | "github"
    | "robotics"
    | "html";
}

export const siteConfig = {
  name: "Jeet Pratap Singh Rajput",
  shortName: "jpsr",
  domain: "jpsr-portfolio-dev.vercel.app",
  url: "https://jpsr-portfolio-dev.vercel.app",
  title: "Jeet Pratap Singh Rajput — Applied AI Engineer & Systems",
  description:
    "Portfolio of Jeet Pratap Singh Rajput (jpsr), Applied AI Engineer Intern & Mechanical Engineering student at SGSITS, Indore. Building AI, ML, Robotics, Linux systems, and open-source tools.",
  avatar: "/avatar.png",
  location: "Indore, India",
  timezone: "Asia/Kolkata",
  availability: "Open to opportunities & freelance",
  roles: [
    "Applied AI Engineer Intern",
    "Linux & Systems Tinkerer",
    "Robotics & Open Source Builder",
    "Inference & ML Explorer",
  ],
  heroBio:
    "I love breaking, tweaking, repairing, and making projects and technology work. I ditched Windows years ago and live on Linux alongside my virtual coding buddies.",
  status: {
    building:
      "Local-first AI tools, robotics simulation experiments, and clean developer systems.",
    learning:
      "AI, ML, Robotics, inference efficiency, and open-source development.",
  },
  about: {
    paragraphs: [
      "I'm an Applied AI Engineer Intern and Mechanical Engineering undergrad at SGSITS, Indore. What excites me most is digging beneath abstractions — breaking things apart, figuring out how they actually behave, tweaking the knobs, and putting them back together better than before.",
      "I moved off Windows years ago and daily-drive Arch Linux with a terminal-first workflow and AI coding buddies. Most of my time sits at the intersection of applied ML, inference efficiency, robotics, and open-source engineering.",
    ],
    snapshotTitle: "DEVELOPER SNAPSHOT",
    snapshot: [
      "Applied AI Engineer Intern · Indore, India",
      "B.Tech Mechanical Engineering · SGSITS (2024 – Present)",
      "Daily-drives Arch Linux & terminal-first workflows",
      "Interested in AI, ML, Robotics & open-source dev",
      "Tinkerer at heart — break, tweak, repair, ship",
    ],
  },
  experience: [
    {
      company: "InTacht Labs",
      role: "ML Intern",
      type: "Remote",
      period: "May 2026 – Jul 2026",
      summary:
        "Engineered GenUI, a generative UI framework turning real-time corporate financial data into frontend components via structured JSON streaming.",
      highlights: [
        "Fine-tuned a LoRA-adapted Mistral-7B on 12,000+ JSON-to-UI mapping pairs, lifting held-out structural accuracy from 76% to 94%.",
        "Cut rendering latency from 850 ms to 220 ms using token-chunk streaming into live UI primitives.",
      ],
      tags: ["Mistral-7B", "LoRA", "JSON Streaming", "GenUI"],
    },
    {
      company: "Xoidlabs",
      role: "AI Model Trainer",
      type: "Remote",
      period: "Feb 2026 – Apr 2026",
      summary:
        "Built high-precision computer vision annotation workflows supporting reliable model development pipelines.",
      highlights: [
        "Annotated computer vision datasets at 98%+ accuracy across structured training and evaluation pipelines.",
      ],
      tags: ["Computer Vision", "Data Pipelines", "QA"],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      institution: "Shri Govindram Seksaria Institute of Technology and Science (SGSITS)",
      degree: "B.Tech in Mechanical Engineering",
      period: "2024 – Present",
      location: "Indore, India",
      metric: "CGPA 6.47 / 10",
      notes: "Research interests: inference efficiency, physics-informed learning, retrieval systems.",
    },
  ] satisfies EducationItem[],
  certifications: [
    {
      title: "Mathematics for Machine Learning: Linear Algebra",
      issuer: "Imperial College London · Coursera",
    },
    {
      title: "Mathematics for Machine Learning: Multivariable Calculus",
      issuer: "Imperial College London · Coursera",
    },
    {
      title: "Mathematics for Machine Learning: PCA",
      issuer: "Imperial College London · Coursera",
    },
  ] satisfies CertificationItem[],
  // Set to true when the project showcase is ready to publish.
  showProjects: false,
  projects: [
    {
      id: "project-slot-01",
      title: "Project Slot 01",
      status: "PLACEHOLDER",
      year: "2026",
      description:
        "Reserved for your first featured build — swap in a title, summary, links, and screenshot inside src/data/site.ts.",
      details:
        "This card is intentionally left as a placeholder while you curate your featured showcase. You can drop in an AI inference project, robotics sim, or live app with preview imagery and metrics right here.",
      tagline: "Ready to ship something real.",
      tech: ["Python", "PyTorch", "vLLM"],
      featured: true,
      isPlaceholder: true,
      blueprintVariant: "inference",
    },
    {
      id: "project-slot-02",
      title: "Project Slot 02",
      status: "PLACEHOLDER",
      year: "2026",
      description:
        "Reserved for a second featured project — ideal for a research experiment, physics-informed model, or systems tool.",
      details:
        "Expandable details work out of the box. Replace this entry in src/data/site.ts with architecture notes, benchmark numbers, and repository or demo URLs whenever you're ready.",
      tagline: "Built to be inspected under the hood.",
      tech: ["PyTorch", "Autograd", "NumPy"],
      featured: true,
      isPlaceholder: true,
      blueprintVariant: "physics",
    },
    {
      id: "project-slot-03",
      title: "Project Slot 03",
      status: "PLACEHOLDER",
      year: "2026",
      description:
        "Reserved for a retrieval, RAG, or developer tooling project with live links and stack badges.",
      details:
        "Supports optional live demo and source links, status badges (IN PROGRESS / COMPLETED), and filterable tags on the /projects archive route.",
      tagline: "Fast feedback loops, minimal friction.",
      tech: ["Python", "LangChain", "Groq API"],
      featured: true,
      isPlaceholder: true,
      blueprintVariant: "retrieval",
    },
    {
      id: "project-slot-04",
      title: "Project Slot 04",
      status: "PLACEHOLDER",
      year: "2026",
      description:
        "Reserved for a robotics, simulation, or open-source contribution highlight.",
      details:
        "Add GIFs, screenshots, or keep the crisp monochrome blueprint card until final assets are ready. All project data lives in one typed file.",
      tagline: "From math on paper to moving machines.",
      tech: ["Robotics", "C++", "Linux"],
      featured: true,
      isPlaceholder: true,
      blueprintVariant: "robotics",
    },
    {
      id: "archive-slot-05",
      title: "Archive Slot 05",
      status: "PLACEHOLDER",
      year: "2025",
      description:
        "Extra slot on the /projects archive page for smaller experiments, scripts, dotfiles, or weekend hacks.",
      details:
        "Use non-featured entries to keep the homepage crisp at 2×2 while preserving a full catalog of everything you've built and broken.",
      tagline: "Experiments worth keeping around.",
      tech: ["Arch Linux", "Bash / Shell", "Git"],
      featured: false,
      isPlaceholder: true,
      blueprintVariant: "terminal",
    },
    {
      id: "archive-slot-06",
      title: "Archive Slot 06",
      status: "PLACEHOLDER",
      year: "2025",
      description:
        "Extra slot on the /projects archive page for web builds, prototypes, or hackathon submissions.",
      details:
        "Filter chips on /projects update automatically from the tech stacks listed across every project item.",
      tagline: "Clean interfaces, sharp edges.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      featured: false,
      isPlaceholder: true,
      blueprintVariant: "grid",
    },
  ] satisfies ProjectItem[],
  skills: [
    { name: "Python", category: "AI & ML", iconKey: "python" },
    { name: "PyTorch", category: "AI & ML", iconKey: "pytorch" },
    { name: "LoRA / Fine-Tuning", category: "AI & ML", iconKey: "lora" },
    { name: "PINNs", category: "AI & ML", iconKey: "pinn" },
    { name: "Autograd", category: "AI & ML", iconKey: "autograd" },
    { name: "NumPy", category: "AI & ML", iconKey: "numpy" },
    { name: "vLLM", category: "Inference", iconKey: "vllm" },
    { name: "Ollama", category: "Inference", iconKey: "ollama" },
    { name: "LangChain", category: "Inference", iconKey: "langchain" },
    { name: "Groq API", category: "Inference", iconKey: "groq" },
    { name: "Robotics", category: "Robotics & Sim", iconKey: "robotics" },
    { name: "C++", category: "Robotics & Sim", iconKey: "cpp" },
    { name: "CMake", category: "Robotics & Sim", iconKey: "cmake" },
    { name: "Arch Linux", category: "Systems", iconKey: "linux" },
    { name: "Bash / Shell", category: "Systems", iconKey: "bash" },
    { name: "Docker", category: "Systems", iconKey: "docker" },
    { name: "Git", category: "Systems", iconKey: "git" },
    { name: "GitHub", category: "Systems", iconKey: "github" },
    { name: "TypeScript", category: "Web & Stack", iconKey: "typescript" },
    { name: "JavaScript", category: "Web & Stack", iconKey: "javascript" },
    { name: "React", category: "Web & Stack", iconKey: "react" },
    { name: "Next.js", category: "Web & Stack", iconKey: "nextjs" },
    { name: "Tailwind CSS", category: "Web & Stack", iconKey: "tailwind" },
    { name: "Framer Motion", category: "Web & Stack", iconKey: "framer" },
    { name: "HTML / CSS", category: "Web & Stack", iconKey: "html" },
  ] satisfies SkillItem[],
  github: {
    username: "jeetpratapsinghrajput",
    profileUrl: "https://github.com/jeetpratapsinghrajput",
    readmeRepoNote: "https://github.com/jeetpratapsinghrajput/jeetpratapsinghrajput",
  },
  socials: {
    github: "https://github.com/jeetpratapsinghrajput",
    linkedin: "https://www.linkedin.com/in/jeet-pratap-singh-rajput",
    x: "https://x.com/0xfox_daemon",
    xHandle: "@0xfox_daemon",
    email: "jeetpratapsinghrajput.17122006@gmail.com",
    // Drop a PDF at public/resume.pdf and update this to "/resume.pdf"
    resumeUrl: "",
  },
  contact: {
    eyebrow: "CONTACT",
    heading: "Let's build something.",
    body: "Always down to talk applied AI, Linux setups, robotics experiments, open-source contributions, or interesting freelance builds.",
  },
  nav: [
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;
