import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const businessName = String(body.businessName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const serviceNeeded = String(body.serviceNeeded || "").trim() || "Free website and workflow review";
    const currentWebsite = String(body.currentWebsite || "").trim();
    const preferredContactMethod = String(body.preferredContactMethod || "").trim();
    const message = String(body.message || "").trim();

    if (!name || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || message.length > 4000) {
      return NextResponse.json(
        { error: "Enter your name, a valid email address, and a message of up to 4,000 characters." },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("Missing RESEND_API_KEY");

      return NextResponse.json(
        { error: "Contact form email service is not configured." },
        { status: 500 }
      );
    }

    const toEmail =
      process.env.CONTACT_TO ||
      process.env.TO_EMAIL ||
      "otis.duncan@syfernetics.com";

    const fromEmail =
      process.env.RESEND_FROM || "Syfernetics Website <onboarding@resend.dev>";

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `New Syfernetics Inquiry: ${serviceNeeded} from ${name}`,
      replyTo: email,
      text: `
New Syfernetics inquiry

Name: ${name}
Business: ${businessName || "Not provided"}
Email: ${email}
Phone: ${phone || "Not provided"}
Service Needed: ${serviceNeeded}
Current Website: ${currentWebsite || "Not provided"}
Preferred Contact Method: ${preferredContactMethod || "Not provided"}

Message:
${message}
      `.trim(),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>New Syfernetics Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Business:</strong> ${escapeHtml(businessName || "Not provided")}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
          <p><strong>Service Needed:</strong> ${escapeHtml(serviceNeeded)}</p>
          <p><strong>Current Website:</strong> ${escapeHtml(currentWebsite || "Not provided")}</p>
          <p><strong>Preferred Contact Method:</strong> ${escapeHtml(preferredContactMethod || "Not provided")}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
        </div>
      `,
    });

    if (error || !data?.id) {
      console.error("Resend contact form error:", error);

      return NextResponse.json(
        { error: "Message could not be sent." },
        { status: 500 }
      );
    }

    console.info(JSON.stringify({ event: "syfernetics_review_requested" }));
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Contact form error:", {
      message: error?.message,
      code: error?.code,
      response: error?.response,
    });

    return NextResponse.json(
      { error: "Message could not be sent." },
      { status: 500 }
    );
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}