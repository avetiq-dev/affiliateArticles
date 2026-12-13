import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/apiAuth";
import { getSettings, updateSettings } from "@/lib/settings";

export async function GET() {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;

  const data = await getSettings();
  return NextResponse.json(data);
}

export async function PUT(request: NextRequest) {
  const unauthorized = await requireAuth();
  if (unauthorized) return unauthorized;

  const body = await request.json();
  const { rewardedDelaySeconds, rewardedScrollPercent } = body;

  if (
    typeof rewardedDelaySeconds !== "number" ||
    rewardedDelaySeconds < 0 ||
    typeof rewardedScrollPercent !== "number" ||
    rewardedScrollPercent < 0 ||
    rewardedScrollPercent > 100
  ) {
    return NextResponse.json({ error: "Invalid values" }, { status: 400 });
  }

  const data = await updateSettings({ rewardedDelaySeconds, rewardedScrollPercent });
  return NextResponse.json(data);
}
