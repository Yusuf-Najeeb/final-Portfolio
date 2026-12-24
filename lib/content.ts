import syncedArticles from "../data/articles.json";

export type Project = {
  title: string;
  label: string;
  description: string;
  image?: string;
  tags: string[];
  categories: string[];
  href?: string;
  visual?: "agents" | "backend";
};
export type Article = {
  title: string;
  type: "Research" | "Article";
  date: string;
  readTime: string;
  summary: string;
  href: string;
  image?: string;
};
export const projects: Project[] = [
  {
    title: "Mortgage AI Advisory Platform",
    label: "AI ADVISORY PLATFORM · 2026",
    description:
      "A multi-agent advisory system combining LangGraph routing, RAG, document processing, observability, and Azure deployment.",
    tags: ["LangGraph", "FastAPI", "RAG", "Azure"],
    categories: ["AI Systems", "Backend"],
    visual: "agents",
  },
  {
    title: "Meridian Electronics AI Backend",
    label: "BACKEND PRODUCT SYSTEM · 2026",
    description:
      "Production REST API with authentication, background tasks, MCP tools, caching, tests, and deployment.",
    tags: ["Python", "PostgreSQL", "Redis", "MCP"],
    categories: ["Backend", "AI Systems"],
    visual: "backend",
  },
  {
    title: "Staid Global CMS",
    label: "OPERATIONS DASHBOARD · 2024",
    description:
      "A responsive operations dashboard for tracking customers, staff, and internal activity with actionable data views.",
    image: "/images/Staid_CMS.png",
    tags: ["React", "Tailwind CSS", "MongoDB"],
    categories: ["Interfaces"],
    href: "https://mercurius-fronted.vercel.app/auth",
  },
  {
    title: "JCI ASO Website",
    label: "PUBLIC-FACING WEBSITE · 2023",
    description:
      "A chapter website focused on clean content structure, responsive layouts, and a smooth public experience.",
    image: "/images/JCI_Aso.png",
    tags: ["React", "Node.js", "MongoDB"],
    categories: ["Interfaces"],
    href: "https://jciaso.com/",
  },
  {
    title: "IMS Electrical Website",
    label: "ELECTRICAL SERVICES WEBSITE · 2024",
    description:
      "A service-led website that gives an electrical engineering company a clearer digital presence and a direct path to enquiries.",
    image: "/images/ims.png",
    tags: ["React", "Responsive UI", "Service UX"],
    categories: ["Interfaces"],
  },
];
export const filters = ["All", "AI Systems", "Backend", "Interfaces"];
export const articles: Article[] = syncedArticles.map((article) => ({
  ...article,
  type: article.type === "Research" ? "Research" : "Article",
}));
export const contactOptions = [
  "Full-stack product",
  "AI engineering",
  "Backend system",
  "Interface design",
  "Something else",
];
