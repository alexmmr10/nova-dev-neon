"use client";

import Image from "next/image";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { NeonButton } from "@/components/ui/NeonButton";
import { siteConfig } from "@/lib/site";
import { contactSchema, type ContactFormValues } from "@/lib/validators";

type FormStatus = "idle" | "success" | "error";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: siteConfig.email,
    availableLanguage: ["es", "en"],
  },
};

const inputClasses =
  "w-full rounded-xl border border-purple-500/25 bg-black/40 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-fuchsia-400/60 focus:ring-2 focus:ring-fuchsia-500/25 disabled:opacity-60";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", honeypot: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json()) as { ok?: boolean };
      if (!response.ok || !payload.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  });

  const handleRegret = () => {
    reset();
    setStatus("idle");
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_3fr]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      <figure className="relative overflow-hidden rounded-3xl border border-purple-500/25 bg-abyss/60 shadow-[0_0_60px_rgba(168,85,247,0.15)]">
        <Image
          src="/images/equipo.png"
          alt={`Equipo de ${siteConfig.name}`}
          width={520}
          height={640}
          loading="lazy"
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="h-full w-full object-cover opacity-90"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/70 to-transparent p-6">
          <blockquote className="text-sm italic text-slate-200">
            “Diseñamos con obsesión, programamos con precisión.”
          </blockquote>
          <cite className="mt-2 block text-xs not-italic text-fuchsia-300">
            {siteConfig.author.name} — {siteConfig.author.jobTitle}
          </cite>
        </figcaption>
      </figure>

      <form
        onSubmit={onSubmit}
        noValidate
        className="relative rounded-3xl border border-purple-500/25 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-10"
      >
        <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
          <label htmlFor="honeypot">No completes este campo si eres humano</label>
          <input id="honeypot" type="text" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-purple-100">
              Nombre
            </label>
            <input
              id="name"
              type="text"
              placeholder="Tu nombre"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              className={inputClasses}
              {...register("name")}
            />
            {errors.name && <p className="mt-2 text-xs text-red-400">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-purple-100">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="tu@email.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              className={inputClasses}
              {...register("email")}
            />
            {errors.email && <p className="mt-2 text-xs text-red-400">{errors.email.message}</p>}
          </div>
        </div>

        <div className="mt-6">
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-purple-100">
            Mensaje
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Cuéntanos sobre tu proyecto…"
            aria-invalid={Boolean(errors.message)}
            className={`${inputClasses} resize-y`}
            {...register("message")}
          />
          {errors.message && <p className="mt-2 text-xs text-red-400">{errors.message.message}</p>}
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <NeonButton type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? "Enviando…" : "Enviar mensaje"}
          </NeonButton>
          <button
            type="button"
            onClick={handleRegret}
            className="text-xs text-purple-300/70 underline underline-offset-4 transition-colors hover:text-fuchsia-300"
          >
            Me arrepentí, vaciar formulario
          </button>
        </div>

        <div aria-live="polite" className="mt-6 min-h-6 text-sm">
          {status === "success" && (
            <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-emerald-300">
              ¡Gracias! Tu mensaje fue enviado correctamente.
            </p>
          )}
          {status === "error" && (
            <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-red-300">
              Ocurrió un error al enviar tu mensaje. Inténtalo de nuevo.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
