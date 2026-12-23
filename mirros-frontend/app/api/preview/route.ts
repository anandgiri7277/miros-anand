import { draftMode } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const url = searchParams.get("url") || "/";
  const status = searchParams.get("status");

  // Only allow safe internal paths
  const safePath = url.startsWith("/") && !url.startsWith("//") ? url : "/";

  const draft = await draftMode();
  if (status === "published") {
    draft.disable();
  } else {
    draft.enable();
  }

  return NextResponse.redirect(new URL(safePath, request.url));
}

