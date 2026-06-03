import { type NextRequest, NextResponse } from "next/server";

/* ── Types ──────────────────────────────────────────────── */

interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

/* ── Validation ─────────────────────────────────────────── */

interface ValidationError {
  field: string;
  message: string;
}

function validateContact(data: ContactPayload): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.name || data.name.trim().length === 0) {
    errors.push({ field: "name", message: "El nombre es requerido" });
  }

  if (!data.email || data.email.trim().length === 0) {
    errors.push({ field: "email", message: "El email es requerido" });
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push({ field: "email", message: "Email inválido" });
  }

  if (!data.message || data.message.trim().length === 0) {
    errors.push({ field: "message", message: "El mensaje es requerido" });
  } else if (data.message.trim().length < 10) {
    errors.push({
      field: "message",
      message: "El mensaje debe tener al menos 10 caracteres",
    });
  }

  return errors;
}

/* ── Rate limiting (simple in-memory) ───────────────────── */

const rateLimitMap = new Map<string, number>();

function isRateLimited(ip: string): boolean {
  const last = rateLimitMap.get(ip);
  if (last && Date.now() - last < 60000) {
    return true;
  }
  rateLimitMap.set(ip, Date.now());
  return false;
}

/* ── Route handler ──────────────────────────────────────── */

export async function POST(request: NextRequest) {
  try {
    // Rate limit check
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Esperá un momento antes de enviar otro mensaje" },
        { status: 429 },
      );
    }

    // Parse body
    const body: ContactPayload = await request.json();

    // Validate
    const errors = validateContact(body);
    if (errors.length > 0) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    // In a real app, send email via Resend/SendGrid/etc.
    // For now, just log and return success
    console.log("[Contact]", {
      name: body.name,
      email: body.email,
      subject: body.subject ?? "(sin asunto)",
      message: body.message,
    });

    return NextResponse.json(
      { message: "¡Mensaje enviado!" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: "Hubo un error, intentá de nuevo" },
      { status: 500 },
    );
  }
}
