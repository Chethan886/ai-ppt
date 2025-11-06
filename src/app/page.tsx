import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Presentation, Sparkles, LogIn } from "lucide-react";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
  <div className="flex h-16 w-full max-w-7xl mx-auto items-center px-4">
    <Link href="/" className="flex items-center gap-2">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
        <Presentation className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="text-lg font-semibold">AI Slides</span>
    </Link>
    <div className="ml-auto flex items-center gap-3">
            <SignedOut>
              <SignInButton mode="modal">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button size="sm">Sign Up</Button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/chat">
                <Button variant="outline" size="sm">
                  Go to App
                </Button>
              </Link>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
<div className="w-full flex justify-center py-20 md:py-32">
  <div className="relative z-10 flex flex-col items-center justify-center gap-6 max-w-2xl text-center px-4">
           <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
            Create Stunning Presentations
            <span className="block bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              in Seconds
            </span>
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
            Describe your topic, and our AI will instantly generate a complete,
            professional slide deck for you. No sign-up required to try it out.
          </p>
<div className="flex flex-col items-center justify-center gap-4 sm:flex-row">            <Link href="/chat">
              <Button size="lg" className="gap-2">
                <Sparkles className="h-5 w-5" />
                Try as a Guest
              </Button>
            </Link>
            <SignedOut>
              <SignUpButton mode="modal">
                <Button size="lg" variant="outline" className="gap-2">
                  <LogIn className="h-5 w-5" />
                  Sign Up to Save
                </Button>
              </SignUpButton>
            </SignedOut>
          </div>
        </div>
        </div>
      </main>
    </div>
  );
}