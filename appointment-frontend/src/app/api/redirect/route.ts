import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);

  // Check if this is a Gmail redirect
  const searchParams = url.searchParams;
  const redirectUrl = searchParams.get("q");

  if (
    redirectUrl &&
    redirectUrl.includes("appointment-frontend-nu.vercel.app")
  ) {
    // Extract the actual URL from Gmail's redirect
    try {
      const actualUrl = new URL(decodeURIComponent(redirectUrl));
      const token = actualUrl.searchParams.get("token");

      if (token) {
        // Redirect to our confirmation page with the token
        return NextResponse.redirect(
          new URL(`/appointment/confirm?token=${token}`, request.url)
        );
      }
    } catch (error) {
      console.error("Error parsing redirected URL:", error);
    }
  }

  // If no valid redirect found, go to home
  return NextResponse.redirect(new URL("/", request.url));
}
