const TECH_CATEGORIES = [
  {
    category: "Frontend Core",
    items: [
      { name: "Next.js 15", desc: "App Router & SSR", badge: "Core" },
      { name: "React 19", desc: "Server Components & Actions", badge: "Latest" },
      { name: "TypeScript 5", desc: "Tipado estricto de punto a punto", badge: "Typesafe" },
      { name: "Tailwind CSS v4", desc: "Motor JIT ultra liviano", badge: "Styling" },
    ],
  },
  {
    category: "Backend & Datos",
    items: [
      { name: "Node.js & Bun", desc: "Entorno de ejecución de alto rendimiento", badge: "Runtime" },
      { name: "PostgreSQL", desc: "Base de datos relacional robusta", badge: "Database" },
      { name: "Redis", desc: "Caché en memoria y colas rápidas", badge: "In-Memory" },
      { name: "Zod", desc: "Validación de esquemas en runtime", badge: "Validation" },
    ],
  },
  {
    category: "Inteligencia Artificial",
    items: [
      { name: "Azure OpenAI", desc: "GPT-4o, GPT-4 Turbo con SLA Enterprise", badge: "LLM" },
      { name: "Vector Databases", desc: "Búsqueda semántica y RAG", badge: "Search" },
      { name: "LangChain / Agents", desc: "Orquestación multi-herramienta", badge: "Automation" },
      { name: "Embeddings", desc: "Indexación de conocimiento corporativo", badge: "Vectors" },
    ],
  },
  {
    category: "Cloud & Seguridad",
    items: [
      { name: "Vercel / AWS", desc: "Despliegue Edge global sin latencia", badge: "Cloud" },
      { name: "Docker", desc: "Contenedores reproducibles", badge: "DevOps" },
      { name: "OWASP CSP", desc: "Políticas de seguridad nivel bancario", badge: "Security" },
      { name: "Rate Limiter", desc: "Defensa contra abusos y DDoS", badge: "Protection" },
    ],
  },
];

export function TechStackSection() {
  return (
    <section id="stack" className="relative px-6 py-28 overflow-hidden">
      {/* Glow */}
      <div className="pointer-events-none absolute right-10 top-1/3 h-80 w-80 rounded-full bg-cyan-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute left-1/4 bottom-10 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-purple-200">
            Stack Tecnológico
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Construido con las herramientas más{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
              avanzadas del mercado
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            No usamos plantillas lentas. Diseñamos con código limpio, arquitectura moderna y frameworks que garantizan longevidad.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {TECH_CATEGORIES.map((group) => (
            <div
              key={group.category}
              className="rounded-3xl border border-purple-500/20 bg-white/[0.02] p-6 backdrop-blur-xl transition-all duration-300 hover:border-purple-400/40 hover:bg-white/[0.04]"
            >
              <h3 className="text-base font-bold text-white mb-6 border-b border-purple-500/15 pb-3 flex items-center justify-between">
                <span>{group.category}</span>
                <span className="h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_8px_#e879f9]" />
              </h3>

              <div className="space-y-4">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="group flex flex-col rounded-2xl border border-purple-500/10 bg-black/20 p-3.5 transition-all duration-200 hover:border-purple-400/40 hover:bg-purple-500/10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-slate-100 group-hover:text-fuchsia-200 transition-colors">
                        {tech.name}
                      </span>
                      <span className="rounded-md border border-purple-400/20 bg-purple-500/10 px-2 py-0.5 text-[10px] font-mono text-purple-300">
                        {tech.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{tech.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
