import { NextResponse } from "next/server";
import { getClientIp, rateLimit } from "@/lib/security";
import { contactSchema } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const limiter = rateLimit(`contact:${getClientIp(request)}`);

  if (!limiter.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Demasiados intentos. Por favor, espera un momento antes de volver a enviar.",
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

  const candidate = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};

  if (typeof candidate.honeypot === "string" && candidate.honeypot.trim().length > 0) {
    return NextResponse.json({ ok: true, message: "Mensaje enviado." });
  }

  const parsed = contactSchema.safeParse(candidate);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Datos inválidos.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  console.log("[contact] Mensaje recibido", { longitud: parsed.data.message.length });

  return NextResponse.json({
    ok: true,
    message: "¡Gracias! Tu mensaje ha sido enviado correctamente.",
  });
}
