import Image from "next/image";
import Link from "next/link";
import { neonButtonStyles } from "@/components/ui/NeonButton";

const PROJECTS = [
  {
    id: "neurodyn-analytics",
    title: "NeuroDyn Analytics",
    category: "SaaS & Cyber-Security",
    description:
      "Plataforma de visualización en tiempo real para detección proactiva de amenazas cibernéticas con inteligencia artificial y telemetría distribuida.",
    image: "/images/project-1.png",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "WebSockets", "Azure OpenAI"],
    metrics: {
      label: "Rendimiento",
      value: "99 Lighthouse",
    },
  },
  {
    id: "neon-crypto-fintech",
    title: "Neon Crypto Trading Terminal",
    category: "Fintech & Web3",
    description:
      "Terminal de negociación de criptoactivos de baja latencia con libro de órdenes en tiempo real, gráficos vectoriales interactivos y microservicios de alta disponibilidad.",
    image: "/images/project-2.png",
    tags: ["React 19", "TradingView API", "Tailwind v4", "Node.js", "Redis"],
    metrics: {
      label: "Latencia de red",
      value: "14ms",
    },
  },
  {
    id: "neuralops-ai-builder",
    title: "NeuralOps AI Workflow Engine",
    category: "Inteligencia Artificial",
    description:
      "Constructor visual de flujos de trabajo multi-agente con orquestación de modelos LLM, RAG híbrido y ejecución de acciones autónomas en la nube.",
    image: "/images/project-3.png",
    tags: ["Next.js", "LangChain", "Vector DB", "Docker", "FastAPI"],
    metrics: {
      label: "Eficiencia de Flujo",
      value: "+340% Velocidad",
    },
  },
];

export function ProjectsSection() {
  return (
    <section id="proyectos" className="relative px-6 py-28 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-fuchsia-600/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-fuchsia-300">
            Casos de Éxito
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Proyectos que redefinen la{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
              experiencia digital
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Cada solución está concebida con una arquitectura de código impecable y un diseño que cautiva desde el primer segundo.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-purple-500/20 bg-white/[0.02] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-purple-400/50 hover:shadow-[0_0_40px_rgba(168,85,247,0.25)]"
            >
              {/* Project Image */}
              <div className="relative aspect-video w-full overflow-hidden bg-black/50">
                <Image
                  src={project.image}
                  alt={`Captura de interfaz de ${project.title}`}
                  width={640}
                  height={360}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
                <div className="absolute top-4 right-4 rounded-full border border-cyan-400/40 bg-void/80 px-3 py-1 text-xs font-mono font-medium text-cyan-300 backdrop-blur-md shadow-[0_0_12px_rgba(34,211,238,0.3)]">
                  {project.metrics.value}
                </div>
              </div>

              {/* Project Content */}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                  {project.category}
                </span>
                <h3 className="mt-2 text-xl font-bold text-white group-hover:text-fuchsia-300 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-purple-500/20 bg-purple-500/5 px-2.5 py-1 text-xs text-purple-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer action */}
                <div className="mt-8 border-t border-purple-500/15 pt-5 flex items-center justify-between">
                  <Link
                    href="#contacto"
                    className="text-sm font-semibold text-cyan-300 group-hover:text-cyan-200 transition-colors flex items-center gap-1"
                  >
                    Ver detalles del caso →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="#contacto" className={neonButtonStyles("secondary")}>
            ¿Quieres un proyecto como estos? Hablemos hoy
          </Link>
        </div>
      </div>
    </section>
  );
}
