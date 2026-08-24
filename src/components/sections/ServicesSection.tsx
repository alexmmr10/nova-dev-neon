import Link from "next/link";

const SERVICES = [
  {
    id: "web-dev",
    title: "Desarrollo Next.js 15 & React 19",
    description:
      "Construimos aplicaciones web de última generación con Server Components, streaming de datos, tipado estricto con TypeScript y máxima velocidad de renderizado.",
    tag: "Frontend & Full-Stack",
    icon: (
      <svg className="h-6 w-6 text-fuchsia-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
    accentColor: "from-fuchsia-500/20 to-purple-600/10",
    borderColor: "hover:border-fuchsia-400/50 hover:shadow-[0_0_35px_rgba(232,121,249,0.25)]",
    metrics: "Renderizado instantáneo < 0.8s",
  },
  {
    id: "ai-solutions",
    title: "Integración de IA & Agentes",
    description:
      "Potenciamos tu producto con modelos avanzados de Azure OpenAI, flujos RAG con embeddings, asistentes inteligentes personalizados y pipelines de automatización.",
    tag: "Inteligencia Artificial",
    icon: (
      <svg className="h-6 w-6 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z" />
        <path d="M18 10a6 6 0 0 1-12 0" />
        <line x1="12" y1="16" x2="12" y2="22" />
        <line x1="8" y1="22" x2="16" y2="22" />
      </svg>
    ),
    accentColor: "from-cyan-500/20 to-blue-600/10",
    borderColor: "hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)]",
    metrics: "Respuestas con streaming en tiempo real",
  },
  {
    id: "cloud-apis",
    title: "Arquitectura Cloud & APIs Seguras",
    description:
      "Diseño de microservicios, bases de datos optimizadas (PostgreSQL, Redis), rate limiting distribuido, autenticación multifactor y estricta seguridad OWASP.",
    tag: "Backend & Seguridad",
    icon: (
      <svg className="h-6 w-6 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
    accentColor: "from-purple-500/20 to-violet-600/10",
    borderColor: "hover:border-purple-400/50 hover:shadow-[0_0_35px_rgba(168,85,247,0.25)]",
    metrics: "99.99% Uptime & CSP Estricta",
  },
  {
    id: "performance-seo",
    title: "Optimización & Core Web Vitals",
    description:
      "Auditorías a fondo y refactorización para lograr puntuaciones 99+ en Lighthouse, arquitectura SEO semántica con JSON-LD estructurado y tiempos de carga récord.",
    tag: "Rendimiento Extremo",
    icon: (
      <svg className="h-6 w-6 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    accentColor: "from-emerald-500/20 to-teal-600/10",
    borderColor: "hover:border-emerald-400/50 hover:shadow-[0_0_35px_rgba(52,211,153,0.25)]",
    metrics: "Lighthouse 100 en Performance y SEO",
  },
];

export function ServicesSection() {
  return (
    <section id="servicios" className="relative px-6 py-28 overflow-hidden">
      {/* Background neon ambient blur */}
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-purple-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute left-10 bottom-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
            Nuestros Servicios
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Soluciones de ingeniería diseñadas para{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
              escalar sin límites
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Combinamos diseño vanguardista, arquitectura robusta y la última tecnología para crear productos digitales que destacan en el mercado.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className={`group relative rounded-3xl border border-purple-500/20 bg-white/[0.02] p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 ${service.borderColor}`}
            >
              {/* Internal glow */}
              <div
                className={`pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br ${service.accentColor} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-500/30 bg-abyss/80 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                    {service.icon}
                  </div>
                  <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1 text-xs font-medium text-purple-200">
                    {service.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-fuchsia-200 transition-colors">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-purple-500/15 pt-5 text-xs">
                  <span className="font-mono text-cyan-300 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
                    {service.metrics}
                  </span>
                  <Link
                    href="#contacto"
                    className="text-purple-300 group-hover:text-fuchsia-300 font-medium flex items-center gap-1 hover:underline"
                  >
                    Saber más →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
