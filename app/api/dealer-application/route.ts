import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const {
      companyName,
      dba,
      businessType,
      yearsInBusiness,
      resaleTaxId,
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      state,
      zip,
      estimatedVolume,
      currentSupplier,
      notes,
    } = data;

    // Validate required fields
    if (!companyName || !firstName || !lastName || !email || !phone) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Company, Name, Email, Phone)." },
        { status: 400 }
      );
    }

    const applicationRef = `DLR-${Date.now().toString().slice(-6)}`;
    const submissionDate = new Date().toISOString();

    // Log the application for backend/admin record
    console.log("=== NEW DEALER APPLICATION RECEIVED ===");
    console.log(`Ref: ${applicationRef}`);
    console.log(`Company: ${companyName} (${dba || "N/A"}) - Type: ${businessType}`);
    console.log(`Contact: ${firstName} ${lastName} | ${email} | ${phone}`);
    console.log(`Address: ${address}, ${city}, ${state} ${zip}`);
    console.log(`Tax ID: ${resaleTaxId || "Provided upon approval"}`);
    console.log(`Volume: ${estimatedVolume} | Current Supplier: ${currentSupplier || "None"}`);
    console.log(`Notes: ${notes || "None"}`);

    // If RESEND_API_KEY or SMTP credentials are configured in environment variables,
    // dispatch live email notification to info@ClassicWindowCoverings.com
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
            from: "Classic Window Coverings <dealer-portal@classicwindowcoverings.com>",
            to: ["info@ClassicWindowCoverings.com"],
            subject: `[New Dealer Application] ${companyName} (${state}) - Ref ${applicationRef}`,
            html: `
              <h2>New Dealer Application Received</h2>
              <p><strong>Reference ID:</strong> ${applicationRef}</p>
              <p><strong>Company:</strong> ${companyName} (DBA: ${dba || "N/A"})</p>
              <p><strong>Business Type:</strong> ${businessType}</p>
              <p><strong>Years in Business:</strong> ${yearsInBusiness}</p>
              <p><strong>Resale/Tax ID:</strong> ${resaleTaxId}</p>
              <hr/>
              <h3>Primary Contact:</h3>
              <p><strong>Name:</strong> ${firstName} ${lastName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Showroom Address:</strong> ${address}, ${city}, ${state} ${zip}</p>
              <hr/>
              <h3>Trade Profile:</h3>
              <p><strong>Estimated Monthly Volume:</strong> ${estimatedVolume}</p>
              <p><strong>Current Supplier:</strong> ${currentSupplier}</p>
              <p><strong>Notes / Special Requests:</strong> ${notes}</p>
            `,
          }),
        });
      } catch (err) {
        console.error("Resend delivery notice:", err);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully.",
      referenceId: applicationRef,
      receivedAt: submissionDate,
    });
  } catch (error) {
    console.error("Dealer application error:", error);
    return NextResponse.json(
      { error: "Failed to process application. Please contact customer service at 1-800-808-1294." },
      { status: 500 }
    );
  }
}
