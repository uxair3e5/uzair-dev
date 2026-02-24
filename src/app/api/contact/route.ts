import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  email: z.string().email("Invalid email address"),
  message: z.string().min(1, "Message is required").max(5000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstMessage =
        parsed.error.issues[0]?.message ?? "Validation failed";
      return NextResponse.json(
        { error: firstMessage },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;

    // Optional: log for development; replace with email sending (e.g. Resend, SendGrid) in production
    if (process.env.NODE_ENV === "development") {
      console.log("[Contact]", { name, email, message: message.slice(0, 50) + "..." });
    }

    return NextResponse.json(
      { message: "Thank you for your message. I'll get back to you soon." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
