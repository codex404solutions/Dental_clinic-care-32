import { NextRequest, NextResponse } from "next/server";

// Simple in-memory rate limit store (per server instance)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const ALLOWED_WINDOWS = new Set(["evening-early", "evening-late", "any"]);
const ALLOWED_BRANCHES = new Set(["chingrighata"]);

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const now = Date.now();
    const record = rateLimitMap.get(ip);

    if (record && record.resetAt > now) {
      if (record.count >= MAX_REQUESTS) {
        return NextResponse.json(
          {
            error:
              "Too many requests. Please call +91 90513 99960 directly or try again later.",
          },
          { status: 429 }
        );
      }
      record.count += 1;
    } else {
      rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    }

    const body = await req.json();
    const { name, phone, preferredWindow, branch, consent, companyWebsite } =
      body ?? {};

    // Honeypot check
    if (typeof companyWebsite === "string" && companyWebsite.trim().length > 0) {
      return NextResponse.json({
        message: "Callback request received.",
        referenceId: "CB-IGNORED",
      });
    }

    if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid name (2–100 characters)." },
        { status: 400 }
      );
    }

    const normalizedPhone =
      typeof phone === "string" ? phone.replace(/[\s\-()]/g, "") : "";
    if (!/^(\+91)?[6-9]\d{9}$/.test(normalizedPhone)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    if (!ALLOWED_WINDOWS.has(preferredWindow)) {
      return NextResponse.json(
        { error: "Please select a valid callback window." },
        { status: 400 }
      );
    }

    if (!ALLOWED_BRANCHES.has(branch)) {
      return NextResponse.json(
        { error: "Invalid clinic branch selected." },
        { status: 400 }
      );
    }

    if (consent !== true) {
      return NextResponse.json(
        { error: "Please confirm privacy consent before submitting." },
        { status: 400 }
      );
    }

    // Generate non-PII reference ID; never log plaintext phone or name
    const referenceId = `C32-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        referenceId,
        message:
          "Callback request received. This is an enquiry, not a confirmed appointment. Clinic staff will call you to confirm availability.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
