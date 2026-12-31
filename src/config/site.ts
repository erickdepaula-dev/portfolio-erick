/**
 * ─────────────────────────────────────────────────────────────
 *  Configuração central do portfólio.
 *  Troque dados aqui — o site inteiro se atualiza.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "Erick de Paula",
  shortName: "EP",
  role: "Software Developer",
  url: "https://www.erickdepaula.com.br",

  /** Foto quadrada (recortada em círculo no hero) dentro de /public.
   *  Deixe `null` para usar o monograma "EP". */
  avatar: "/erick-avatar.jpg" as string | null,

  /** Currículo em PDF dentro de /public. Deixe `null` até enviar o arquivo.
   *  Ex.: "/curriculo-erick-de-paula.pdf" */
  resume: "/curriculo-erick-de-paula.pdf" as string | null,

  contact: {
    email: "erickricardowork@gmail.com",
    /** Somente números, com DDI 55 + DDD */
    whatsapp: "5511980585077",
    whatsappDisplay: "+55 (11) 98058-5077",
    linkedin: "https://www.linkedin.com/in/erick-ricardo/",
    github: "https://github.com/erickdepaula-dev",
    githubUser: "erickdepaula-dev",
  },
} as const;

export type TechKey =
  | "html"
  | "css"
  | "ts"
  | "react"
  | "nextjs"
  | "nodejs"
  | "prisma"
  | "postgres"
  | "supabase";

export const techStack: { key: TechKey; label: string }[] = [
  { key: "html", label: "HTML" },
  { key: "css", label: "CSS" },
  { key: "ts", label: "TypeScript" },
  { key: "react", label: "React" },
  { key: "nextjs", label: "Next.js" },
  { key: "nodejs", label: "Node.js" },
  { key: "prisma", label: "Prisma" },
  { key: "postgres", label: "PostgreSQL" },
  { key: "supabase", label: "Supabase" },
];

export type Project = {
  id: string;
  name: string;
  /** Real screenshot in /public/projects. Without one, the preview lists highlights. */
  shot?: string;
  stack: string[];
  live?: string;
  repo?: string;
  status: "production" | "live" | "daily" | "weekly" | "custom" | "opensource";
};

export const projects: Project[] = [
  {
    id: "barber",
    name: "ConnectBarber",
    shot: "/projects/connectbarber.jpg",
    status: "production",
    stack: ["TanStack Start", "React", "TypeScript", "Supabase", "Tailwind CSS", "OpenAI API", "Mercado Pago", "Vercel"],
    live: "https://connectbarber.connectcode.site/",
  },
  {
    id: "finance",
    name: "Finance Connect",
    shot: "/projects/finance.jpg",
    status: "production",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Clerk", "IA (Gemini/OpenAI)"],
    live: "https://www.financeconnect.com.br/",
  },
  {
    id: "church",
    name: "Igreja Vidas Sul",
    status: "custom",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Better Auth", "Vitest"],
    repo: "https://github.com/erickdepaula-dev/igreja-vidas-sul",
  },
  {
    id: "pelada",
    name: "Pelada SUL",
    shot: "/projects/pelada.jpg",
    status: "weekly",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    repo: "https://github.com/erickdepaula-dev/pelada-sul",
  },
  {
    id: "remote",
    name: "Acesso Remoto",
    shot: "/projects/acesso-remoto.jpg",
    status: "opensource",
    stack: ["Python", "aiohttp", "WebSocket", "JavaScript", "Tailscale", "Win32 API"],
    repo: "https://github.com/erickdepaula-dev/acesso-remoto",
  },
  {
    id: "despesas",
    name: "Connect Despesas",
    shot: "/projects/despesas.jpg",
    status: "live",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "IA"],
    live: "https://despesas.connectcode.site/",
  },
  {
    id: "board",
    name: "Connect Board",
    status: "daily",
    stack: ["Next.js", "TypeScript", "Drizzle", "PostgreSQL", "Better Auth", "Vitest"],
    live: "https://trello.connectcode.site/",
  },
];

export const whatsappLink = (text?: string) =>
  `https://wa.me/${siteConfig.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
