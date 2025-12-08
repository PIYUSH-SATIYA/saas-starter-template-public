import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicRoutes = createRouteMatcher([
    "/",
    "/api/webhook/register",
    "/sign-up",
    "/sign-in",
]);

export default clerkMiddleware(async (auth, req) => {
    const user = await auth();

    // if unauthenticated users try to acess private routes
    if (!user.userId && !isPublicRoutes(req)) {
        return NextResponse.redirect(new URL("/sign-in", req.url));
    }

    try {
        if (user.userId) {
            const role = user.sessionClaims?.metadata.role as
                | string
                | undefined;

            // admin redirection: if it is admin who is trying to get /dashboard , he should be redirected to /admin/dashboard
            if (role === "admin" && req.nextUrl.pathname === "/dashboard") {
                return NextResponse.redirect(
                    new URL("/admin/dashboard", req.url)
                );
            }

            // restrict non admin from accessing admin routes
            if (role !== "admin" && req.nextUrl.pathname.startsWith("/admin")) {
                return NextResponse.redirect(new URL("/dashboard", req.url));
            }

            // redirecting the authenticated users from accessing public routes
            if (isPublicRoutes(req)) {
                return NextResponse.redirect(
                    new URL(
                        role === "admin" ? "/admin/dashboard" : "/dashboard",
                        req.url
                    )
                );
            }
        }
    } catch (error) {
        console.log(error);
        return NextResponse.redirect(new URL("/error", req.url));
    }
});

export const config = {
    matcher: [
        // Skip Next.js internals and all static files, unless found in search params
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
        // Always run for API routes
        "/(api|trpc)(.*)",
    ],
};
