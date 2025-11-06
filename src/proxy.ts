import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Define routes that are public (accessible without logging in)
const isPublicRoute = createRouteMatcher([
  '/', // Landing page
  '/chat', // Guest-accessible chat page
  '/api/chat', // Public API for guest chat
  '/api/generate-ppt', // Public API for guest PPT download
  '/sign-in(.*)', // Clerk sign-in routes
  '/sign-up(.*)', // Clerk sign-up routes
]);

export default clerkMiddleware((auth, req) => {
  // Protect all routes that are not in the public list
  if (!isPublicRoute(req)) {
    auth().protect();
  }
});

export const config = {
  // Match all routes except static files and _next
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};