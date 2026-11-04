import { NextRequest, NextResponse } from "next/server";

// In-memory registry to track waitlist applications and detect duplicate submissions
const WAITLIST_STORE = new Map<string, { email: string; programmeSlug: string; submittedAt: string }>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, programmeSlug, programmeTitle, cohort, agreedToTerms } = body;

    // Validate required fields
    if (!fullName || typeof fullName !== "string" || !fullName.trim()) {
      return NextResponse.json(
        { success: false, message: "Full name is required." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !email.trim()) {
      return NextResponse.json(
        { success: false, message: "Email address is required." },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!programmeSlug || typeof programmeSlug !== "string") {
      return NextResponse.json(
        { success: false, message: "Target programme is required." },
        { status: 400 }
      );
    }

    if (!agreedToTerms) {
      return NextResponse.json(
        { success: false, message: "You must agree to the privacy policy to join the waitlist." },
        { status: 400 }
      );
    }

    // Check for duplicate submission (same email + same programme)
    const normalizedKey = `${email.trim().toLowerCase()}:${programmeSlug.toLowerCase()}`;
    if (WAITLIST_STORE.has(normalizedKey)) {
      return NextResponse.json(
        {
          success: false,
          isDuplicate: true,
          message: "You are already registered on the waitlist for this programme cohort.",
        },
        { status: 409 }
      );
    }

    // Store entry
    const entry = {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || undefined,
      programmeSlug,
      programmeTitle: programmeTitle || programmeSlug,
      cohort: cohort || "January 2027",
      submittedAt: new Date().toISOString(),
    };
    WAITLIST_STORE.set(normalizedKey, entry);

    console.log("[Training Waitlist Submission]", entry);

    return NextResponse.json(
      {
        success: true,
        message: "You have been successfully added to the priority waitlist.",
        timestamp: entry.submittedAt,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
