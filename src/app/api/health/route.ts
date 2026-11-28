import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "online",
    service: "Creative Hub API",
    timestamp: new Date().toISOString()
  });
}
