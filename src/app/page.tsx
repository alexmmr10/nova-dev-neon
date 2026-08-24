import Link from "next/link";
import { ContactForm } from "@/components/sections/ContactForm";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <main>
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <TechStackSection />
        <FaqSection />

        {/* Contact Section */}
        <section id="contacto" className="relative px-6 py-28 overflow-hidden">
          <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[130px]" />
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-purple-200">
              Hablemos
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              ¿Tienes un proyecto en mente?
            </h2>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              Cuéntanos tu visión y te enviaremos una propuesta técnica y estimación en menos de 24 horas hábiles.
            </p>
          </div>
          <ContactForm />
        </section>
      </main>

      {/* Enhanced Footer */}
      <footer className="border-t border-purple-500/20 bg-void/90 py-16 text-slate-400">
        <div className="mx-auto max-w-7xl px-6 grid gap-10 md:grid-cols-4">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/10 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                <span className="font-mono text-lg font-black text-transparent bg-clip-text bg-gradient-to-tr from-fuchsia-400 to-cyan-300">
                  N
                </span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">{siteConfig.name}</span>
            </div>
            <p className="max-w-sm text-sm text-slate-400 leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Sistemas 100% Operativos
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Navegación</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="#servicios" className="hover:text-fuchsia-300 transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="#proyectos" className="hover:text-fuchsia-300 transition-colors">
                  Casos de éxito
                </Link>
              </li>
              <li>
                <Link href="#stack" className="hover:text-fuchsia-300 transition-colors">
                  Stack Tecnológico
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-fuchsia-300 transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link href="#contacto" className="hover:text-fuchsia-300 transition-colors">
                  Contacto Directo
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Conexión</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-cyan-300 transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href="https://github.com/novadev" target="_blank" rel="noreferrer" className="hover:text-cyan-300 transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="hover:text-cyan-300 transition-colors">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl px-6 border-t border-purple-500/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Todos los derechos reservados.</p>
          <p className="text-slate-400">Hecho con Next.js 15, TypeScript y Estética Neón.</p>
        </div>
      </footer>
    </>
  );
}
