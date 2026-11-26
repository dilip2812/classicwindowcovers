import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { fullName, email, phone, company, subject, message } = data;

    if (!fullName || !email || !message) {
      return NextResponse.json(
        { error: "Please provide your full name, email, and message." },
        { status: 400 }
      );
    }

    const ticketId = `CW-${Date.now().toString().slice(-5)}`;
    console.log("=== NEW CONTACT INQUIRY RECEIVED ===");
    console.log(`Ticket: ${ticketId}`);
    console.log(`From: ${fullName} (${email} / ${phone || "N/A"})`);
    console.log(`Company: ${company || "Trade Individual"}`);
    console.log(`Subject: ${subject || "General Inquiry"}`);
    console.log(`Message: ${message}`);

    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "Classic Window Coverings <inquiries@classicwindowcoverings.com>",
            to: ["info@ClassicWindowCoverings.com"],
            subject: `[Website Inquiry] ${subject || "General"} from ${fullName} - ${ticketId}`,
            html: `
              <h2>New Website Inquiry</h2>
              <p><strong>Ticket ID:</strong> ${ticketId}</p>
              <p><strong>Name:</strong> ${fullName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || "N/A"}</p>
              <p><strong>Company:</strong> ${company || "N/A"}</p>
              <p><strong>Subject:</strong> ${subject}</p>
              <p><strong>Message:</strong></p>
              <blockquote style="background:#f4f4f4;padding:12px;border-left:4px solid #C5A059;">
                ${message}
              </blockquote>
            `,
          }),
        });
      } catch (err) {
        console.error("Resend delivery notice:", err);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been routed to our Buford customer service team.",
      ticketId,
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please call 1-800-808-1294 directly." },
      { status: 500 }
    );
  }
}
