"use client";

import { useState } from "react";
import Link from "next/link";
import { neonButtonStyles } from "@/components/ui/NeonButton";

const FAQS = [
  {
    question: "¿Cuánto tiempo toma desarrollar un proyecto web o plataforma SaaS?",
    answer:
      "Dependiendo de la complejidad: una landing page de alto impacto suele completarse en 1 a 2 semanas. Para aplicaciones web completas, SaaS o integraciones avanzadas de IA, el tiempo estimado oscila entre 3 y 6 semanas mediante entregas iterativas continuas.",
  },
  {
    question: "¿Qué incluye la entrega de un proyecto con Nova Dev?",
    answer:
      "Incluye el 100% del código fuente (TypeScript limpio y modular), configuración de despliegue CI/CD en la nube (Vercel/AWS/Azure), optimización para Lighthouse 95+, auditoría de seguridad OWASP, configuración de variables de entorno y documentación técnica completa.",
  },
  {
    question: "¿Pueden integrar modelos de Inteligencia Artificial en una web o sistema existente?",
    answer:
      "Sí, podemos desarrollar endpoints seguros, agentes autónomos y asistentes conversacionales con Azure OpenAI, Anthropic o Gemini conectados directamente a tus bases de datos actuales o sistemas legados.",
  },
  {
    question: "¿Cómo garantizan la seguridad y el rendimiento de las aplicaciones?",
    answer:
      "Aplicamos Content Security Policy (CSP) estricta, protección contra ataques CSRF/XSS, Rate Limiting distribuido contra bots, validación de esquemas con Zod en todas las entradas y optimización de assets e imágenes en formatos AVIF/WebP.",
  },
  {
    question: "¿Ofrecen soporte y mantenimiento continuo tras el lanzamiento?",
    answer:
      "Ofrecemos planes mensuales de mantenimiento, monitoreo de errores en tiempo real, actualizaciones de dependencias y optimización continua de conversión y SEO.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative px-6 py-28 overflow-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 bottom-0 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
            Preguntas Frecuentes
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Todo lo que necesitas saber antes de{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
              empezar
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Transparencia total en procesos, tiempos y metodologías de trabajo.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-purple-500/20 bg-white/[0.02] backdrop-blur-xl transition-all duration-200 hover:border-purple-400/40"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="flex w-full items-center justify-between p-6 text-left text-base font-semibold text-white transition-colors hover:text-fuchsia-200 sm:text-lg"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span
                    className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-200 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-purple-500/20 text-fuchsia-300 border-fuchsia-400/50" : ""
                    }`}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm leading-relaxed text-slate-300 border-t border-purple-500/10">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center rounded-3xl border border-purple-500/25 bg-gradient-to-r from-purple-950/40 via-abyss to-purple-950/40 p-8">
          <h3 className="text-xl font-bold text-white">¿Tienes alguna pregunta específica?</h3>
          <p className="mt-2 text-sm text-slate-300">
            Escríbenos directamente o usa nuestro asistente de IA en la esquina inferior.
          </p>
          <div className="mt-6 flex justify-center">
            <Link href="#contacto" className={neonButtonStyles("primary")}>
              Contactar al equipo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
