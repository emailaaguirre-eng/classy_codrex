import { draftMode } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  (await draftMode()).disable();
  const url = request.nextUrl.searchParams.get("slug") || "/";
  return NextResponse.redirect(new URL(url, request.url));
}
