import { NextResponse } from "next/server";
import { getAzureOpenAI, getDeploymentName } from "@/lib/azure-openai";
import { getClientIp, rateLimit } from "@/lib/security";
import { aiQuerySchema } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SYSTEM_PROMPT =
  "Eres el asistente de IA oficial de Nova Dev (estudio de desarrollo web de alto impacto). Responde en español de forma concisa, profesional, cercana y entusiasta sobre nuestros servicios de desarrollo Next.js, aplicaciones SaaS, arquitecturas cloud, integración de IA y optimización de rendimiento.";

function generateFallbackReply(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes("precio") || lower.includes("costo") || lower.includes("cotiz") || lower.includes("cuanto")) {
    return "En Nova Dev adaptamos cada presupuesto a las necesidades del proyecto: desde landing pages de alto impacto (a partir de 1-2 semanas) hasta arquitecturas SaaS completas e integraciones de IA a medida. ¡Cuéntanos tu proyecto en el formulario de contacto para enviarte una cotización detallada en menos de 24 horas!";
  }
  if (lower.includes("servicio") || lower.includes("que hacen") || lower.includes("ofrecen") || lower.includes("haces")) {
    return "Nos especializamos en 4 pilares: 1) Desarrollo web moderno con Next.js 15 y React 19, 2) Integración de IA y agentes inteligentes (Azure OpenAI / Gemini), 3) Arquitecturas Cloud y APIs seguras, y 4) Optimización de Core Web Vitals para lograr 99+ en Lighthouse.";
  }
  if (lower.includes("tiempo") || lower.includes("demora") || lower.includes("plazo") || lower.includes("cuanto tarda")) {
    return "Una landing page o prototipo suele tardar entre 1 y 2 semanas. Para plataformas SaaS complejas, sistemas con autenticación o pipelines de IA, el tiempo de entrega suele ser de 3 a 6 semanas con despliegues continuos.";
  }
  if (lower.includes("stack") || lower.includes("tecnolog") || lower.includes("framework")) {
    return "Trabajamos con el stack más moderno y eficiente: Next.js 15, React 19, TypeScript, Tailwind CSS v4, Node.js, PostgreSQL, Redis y modelos avanzados de IA vía Azure OpenAI.";
  }
  return `¡Hola! Como asistente de Nova Dev, estoy aquí para ayudarte con tu próximo proyecto digital. Desarrollamos aplicaciones Next.js ultrarrápidas, seguras y con estética neón de alto impacto. ¿Tienes una idea o requerimiento específico en mente?`;
}

export async function POST(request: Request) {
  const limiter = rateLimit(`ai:${getClientIp(request)}`, 15, 60_000);

  if (!limiter.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Has alcanzado el límite de consultas por minuto. Por favor, espera unos segundos.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limiter.retryAfterSeconds) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Petición inválida." }, { status: 400 });
  }

  const parsed = aiQuerySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Consulta inválida.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const isDemoKey =
    !process.env.AZURE_OPENAI_API_KEY ||
    process.env.AZURE_OPENAI_API_KEY === "tu-api-key" ||
    process.env.AZURE_OPENAI_API_KEY === "demo-api-key" ||
    !process.env.AZURE_OPENAI_ENDPOINT ||
    process.env.AZURE_OPENAI_ENDPOINT.includes("tu-recurso");

  if (isDemoKey) {
    // Modo demostración inteligente
    return NextResponse.json({
      ok: true,
      reply: generateFallbackReply(parsed.data.prompt),
      mode: "demo",
    });
  }

  try {
    const completion = await getAzureOpenAI().chat.completions.create(
      {
        model: getDeploymentName(),
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: parsed.data.prompt },
        ],
        temperature: 0.7,
        max_tokens: 500,
      },
      { timeout: 20_000 },
    );

    const reply = completion.choices[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json({
        ok: true,
        reply: generateFallbackReply(parsed.data.prompt),
      });
    }

    return NextResponse.json({ ok: true, reply });
  } catch (error) {
    console.error(
      "[ai] Fallback activo tras error con Azure OpenAI:",
      error instanceof Error ? error.message : "desconocido",
    );
    // Fallback inteligente para no bloquear la experiencia de usuario
    return NextResponse.json({
      ok: true,
      reply: generateFallbackReply(parsed.data.prompt),
      mode: "fallback",
    });
  }
}
