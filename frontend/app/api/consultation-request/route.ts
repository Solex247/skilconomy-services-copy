import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { fullName, email, phone, needs, serviceInterest, businessName, contactMethod, preferredDate, preferredWindow } = body;

    // Basic server-side validation
    if (!fullName?.trim() || !email?.trim() || !phone?.trim() || !needs?.trim()) {
      return NextResponse.json(
        { message: "Missing required fields: fullName, email, phone, needs" },
        { status: 400 }
      );
    }

    // Email format validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ message: "Invalid email address." }, { status: 400 });
    }

    // TODO: Forward to CRM / email service when backend is ready
    console.log("[Consultation Request]", {
      fullName,
      email,
      phone,
      needs,
      serviceInterest: serviceInterest || "General",
      businessName,
      contactMethod,
      preferredDate,
      preferredWindow,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        message: "Consultation request received. An advisor will contact you within 1–2 business days.",
        status: 201,
        timestamp: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
