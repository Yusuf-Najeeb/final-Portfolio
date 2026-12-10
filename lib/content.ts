export type Project = { title: string; label: string; description: string; image?: string; tags: string[]; categories: string[]; href?: string; visual?: "agents" | "backend" };
export type Article = { title: string; type: "Research" | "Article"; date: string; readTime: string; summary: string; href: string };
export const projects: Project[] = [
  { title: "Mortgage AI Advisory Platform", label: "AI ADVISORY PLATFORM · 2026", description: "A multi-agent advisory system combining LangGraph routing, RAG, document processing, observability, and Azure deployment.", tags: ["LangGraph", "FastAPI", "RAG", "Azure"], categories: ["AI Systems", "Backend"], visual: "agents" },
  { title: "Meridian Electronics AI Backend", label: "BACKEND PRODUCT SYSTEM · 2026", description: "Production REST API with authentication, background tasks, MCP tools, caching, tests, and deployment.", tags: ["Python", "PostgreSQL", "Redis", "MCP"], categories: ["Backend", "AI Systems"], visual: "backend" },
  { title: "Staid Global CMS", label: "OPERATIONS DASHBOARD · 2024", description: "A responsive operations dashboard for tracking customers, staff, and internal activity with actionable data views.", image: "/images/Staid_CMS.png", tags: ["React", "Tailwind CSS", "MongoDB"], categories: ["Interfaces"], href: "https://mercurius-fronted.vercel.app/auth" },
  { title: "JCI ASO Website", label: "PUBLIC-FACING WEBSITE · 2023", description: "A chapter website focused on clean content structure, responsive layouts, and a smooth public experience.", image: "/images/JCI_Aso.png", tags: ["React", "Node.js", "MongoDB"], categories: ["Interfaces"], href: "https://jciaso.com/" },
  { title: "IMS Electrical Website", label: "ELECTRICAL SERVICES WEBSITE · 2024", description: "A service-led website that gives an electrical engineering company a clearer digital presence and a direct path to enquiries.", image: "/images/ims.png", tags: ["React", "Responsive UI", "Service UX"], categories: ["Interfaces"] },
];
export const filters = ["All", "AI Systems", "Backend", "Interfaces"];
export const articles: Article[] = [
  { title: "What a multi-agent system actually needs", type: "Research", date: "2026", readTime: "8 min read", summary: "Architecture notes from building systems that route work between specialized agents.", href: "https://medium.com/" },
  { title: "Moving from software to data science", type: "Article", date: "2026", readTime: "6 min read", summary: "A learning log connecting engineering practice to better models and decisions.", href: "https://medium.com/" },
  { title: "Designing APIs that stay useful as products grow", type: "Article", date: "2025", readTime: "5 min read", summary: "Practical notes on boundaries, contracts, and the small decisions that keep a backend maintainable.", href: "https://medium.com/" },
  { title: "A field guide to grounded AI features", type: "Research", date: "2025", readTime: "10 min read", summary: "Thinking through retrieval, evaluation, and the difference between a demo and a dependable feature.", href: "https://medium.com/" },
  { title: "The interface is part of the system", type: "Article", date: "2024", readTime: "4 min read", summary: "Why clarity at the edge of a product matters as much as the services behind it.", href: "https://medium.com/" },
];
export const contactOptions = ["Full-stack product", "AI engineering", "Backend system", "Interface design", "Something else"];
