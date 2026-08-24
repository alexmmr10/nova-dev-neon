import Link from "next/link";
import { neonButtonStyles } from "@/components/ui/NeonButton";
import { siteConfig } from "@/lib/site";

const stats = [
  { value: "+40", label: "Proyectos entregados" },
  { value: "99", label: "Lighthouse promedio" },
  { value: "<1s", label: "Tiempo de carga" },
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0 bg-grid-neon [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-600/25 blur-[120px] animate-pulse-glow" />
      <div className="pointer-events-none absolute bottom-0 left-[12%] h-72 w-72 rounded-full bg-fuchsia-500/20 blur-[100px] animate-float" />
      <div className="pointer-events-none absolute right-[10%] top-1/3 h-64 w-64 rounded-full bg-cyan-400/15 blur-[90px] animate-float [animation-delay:1.5s]" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-purple-200">
          Disponible para nuevos proyectos
        </span>

        <h1 className="mt-8 text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
          Creamos experiencias web que{" "}
          <span className="bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent text-glow">
            brillan
          </span>{" "}
          en la oscuridad
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Aplicaciones Next.js ultrarrápidas, seguras y con una estética neón imposible de ignorar.
          Diseño de alto impacto, rendimiento de otro planeta.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="#contacto" className={neonButtonStyles("primary")}>
            Iniciar proyecto
          </Link>
          <a href={`mailto:${siteConfig.email}`} className={neonButtonStyles("secondary")}>
            Hablemos por email
          </a>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-purple-500/15 pt-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-purple-300/70"
        aria-hidden="true"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
