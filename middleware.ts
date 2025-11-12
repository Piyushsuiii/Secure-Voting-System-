import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
}

export const config = {
  matcher: ["/admin/dashboard", "/admin/create-election", "/admin/eligibility", "/admin/elections", "/admin/results", "/admin/settings", "/voter/dashboard", "/voter/vote", "/voter/receipt", "/voter/verify"],
};