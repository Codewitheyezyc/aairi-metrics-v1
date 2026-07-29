import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not defined in environment variables.");
      return NextResponse.json(
        { error: "Server configuration error: RESEND_API_KEY is missing." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const emailSubject = subject?.trim()
      ? `Contact Form: ${subject}`
      : `New Contact Form Submission from ${name}`;

    const { data, error } = await resend.emails.send({
      from: "Contact Form <noreply@aairimetrics.com>",
      to: ["hello@aairimetrics.com"],
      replyTo: email,
      subject: emailSubject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded: 12px; background-color: #ffffff;">
          <h2 style="color: #0a2540; margin-top: 0; border-bottom: 2px solid #38bdf8; padding-bottom: 10px;">
            New Contact Form Inquiry
          </h2>
          <p style="font-size: 14px; color: #475569;">
            You have received a new message from the website contact form on <strong>aairimetrics.com</strong>.
          </p>
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 8px; font-weight: bold; color: #0a2540; width: 120px;">Full Name:</td>
              <td style="padding: 8px; color: #334155;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; color: #0a2540;">Email Address:</td>
              <td style="padding: 8px; color: #334155;"><a href="mailto:${email}" style="color: #0284c7;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; color: #0a2540;">Subject:</td>
              <td style="padding: 8px; color: #334155;">${subject || "General Inquiry"}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; padding: 16px; background-color: #f8fafc; border-left: 4px solid #38bdf8; border-radius: 4px;">
            <h4 style="margin: 0 0 10px 0; color: #0a2540;">Message Details:</h4>
            <p style="margin: 0; color: #334155; white-space: pre-wrap; font-size: 14px; line-height: 1.6;">${message}</p>
          </div>
          <hr style="margin-top: 30px; border: none; border-top: 1px solid #e2e8f0;" />
          <p style="font-size: 12px; color: #94a3b8; text-align: center;">
            This email was sent from the contact form on <a href="https://aairimetrics.com" style="color: #38bdf8;">aairimetrics.com</a>. Reply directly to this email to respond to ${name}.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to send email via Resend." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Email sent successfully!", data },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error("Contact API route error:", err);
    const errorMessage =
      err instanceof Error ? err.message : "An unexpected error occurred.";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
