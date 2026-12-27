import { NextResponse } from "next/server";
import { newChallenge } from "@/lib/captcha";

export const dynamic = "force-dynamic";

/** A fresh puzzle for the robot check on the forms. */
export function GET() {
  return NextResponse.json(newChallenge(), { headers: { "Cache-Control": "no-store" } });
}
