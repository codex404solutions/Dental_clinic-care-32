import { NextRequest, NextResponse } from "next/server";
import { CLINICIANS, SERVICES } from "@/data/clinic";

export interface AppointmentRecord {
  referenceId: string;
  branch: "chingrighata";
  serviceSlug: string;
  doctorId: string;
  date: string; // YYYY-MM-DD
  slot: string;
  visitType: "first-visit" | "follow-up";
  createdAt: string;
}

export const EVENING_SLOTS = [
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
  "08:00 PM",
  "08:30 PM",
] as const;

// In-memory store per server instance (demo/local booking state)
const appointmentsStore: AppointmentRecord[] = [];
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 10;

const VALID_SERVICES = new Set(SERVICES.map((s) => s.slug));
const VALID_DOCTORS = new Set(["any", ...CLINICIANS.map((c) => c.id)]);
const VALID_SLOTS = new Set<string>(EVENING_SLOTS);

function isValidFutureOrTodayDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  // Allow today up to 60 days ahead
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 60);
  return parsed >= today && parsed <= maxDate;
}

function isSunday(dateStr: string): boolean {
  const parsed = new Date(`${dateStr}T00:00:00`);
  return parsed.getDay() === 0;
}

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date") || "";
  const doctorId = req.nextUrl.searchParams.get("doctorId") || "any";

  if (!isValidFutureOrTodayDate(date)) {
    return NextResponse.json(
      { error: "Please provide a valid upcoming date (YYYY-MM-DD)." },
      { status: 400 }
    );
  }

  if (isSunday(date)) {
    return NextResponse.json({
      date,
      closed: true,
      bookedSlots: [],
      availableSlots: [],
    });
  }

  const bookedSlots = appointmentsStore
    .filter(
      (apt) =>
        apt.date === date &&
        (doctorId === "any" || apt.doctorId === "any" || apt.doctorId === doctorId)
    )
    .map((apt) => apt.slot);

  const availableSlots = EVENING_SLOTS.filter((slot) => !bookedSlots.includes(slot));

  return NextResponse.json({
    date,
    closed: false,
    bookedSlots,
    availableSlots,
  });
}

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
              "Too many booking requests. Please call +91 90513 99960 directly or try again shortly.",
          },
          { status: 429 }
        );
      }
      record.count += 1;
    } else {
      rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    }

    const body = await req.json();
    const {
      name,
      phone,
      serviceSlug,
      doctorId,
      date,
      slot,
      visitType,
      consent,
      companyWebsite,
    } = body ?? {};

    // Honeypot
    if (typeof companyWebsite === "string" && companyWebsite.trim().length > 0) {
      return NextResponse.json({
        referenceId: "C32-APT-IGNORED",
        message: "Appointment request received.",
      });
    }

    if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid patient name (2–100 characters)." },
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

    if (!VALID_SERVICES.has(serviceSlug)) {
      return NextResponse.json(
        { error: "Please select a valid dental service." },
        { status: 400 }
      );
    }

    if (!VALID_DOCTORS.has(doctorId)) {
      return NextResponse.json(
        { error: "Please select a valid practitioner option." },
        { status: 400 }
      );
    }

    if (typeof date !== "string" || !isValidFutureOrTodayDate(date)) {
      return NextResponse.json(
        { error: "Please choose a valid upcoming appointment date." },
        { status: 400 }
      );
    }

    if (isSunday(date)) {
      return NextResponse.json(
        { error: "The clinic is closed on Sundays. Please select Monday to Saturday." },
        { status: 400 }
      );
    }

    if (!VALID_SLOTS.has(slot)) {
      return NextResponse.json(
        { error: "Please select a valid evening time slot." },
        { status: 400 }
      );
    }

    const safeVisitType = visitType === "follow-up" ? "follow-up" : "first-visit";

    if (consent !== true) {
      return NextResponse.json(
        { error: "Please confirm privacy consent before booking." },
        { status: 400 }
      );
    }

    const conflict = appointmentsStore.some(
      (apt) =>
        apt.date === date &&
        apt.slot === slot &&
        (doctorId === "any" || apt.doctorId === "any" || apt.doctorId === doctorId)
    );

    if (conflict) {
      return NextResponse.json(
        {
          error:
            "This time slot was just reserved. Please select another available slot.",
        },
        { status: 409 }
      );
    }

    const referenceId = `C32-APT-${Date.now().toString(36).toUpperCase()}`;
    const appointment: AppointmentRecord = {
      referenceId,
      branch: "chingrighata",
      serviceSlug,
      doctorId,
      date,
      slot,
      visitType: safeVisitType,
      createdAt: new Date().toISOString(),
    };

    appointmentsStore.push(appointment);

    return NextResponse.json(
      {
        appointment,
        message:
          "Your appointment slot is reserved. Our Chingrighata reception will confirm via call/WhatsApp shortly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid booking request payload." },
      { status: 400 }
    );
  }
}
