export const siteConfig = {
  name: "Nova Dev",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Estudio de desarrollo web especializado en aplicaciones Next.js ultrarrápidas y seguras, con estética neón de alto impacto.",
  email: "hola@novadev.io",
  author: {
    name: "Equipo Nova Dev",
    jobTitle: "Full-Stack Developers",
  },
  socials: ["https://github.com/novadev", "https://www.linkedin.com/company/novadev"],
} as const;
