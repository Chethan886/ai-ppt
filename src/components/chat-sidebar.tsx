"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs"
import { History, Lock, PanelLeft } from "lucide-react"

export function ChatSidebar() {
  return (
    <div className="flex h-full flex-col border-r bg-muted/20 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="h-5 w-5" />
          <h2 className="text-lg font-semibold">Chat History</h2>
        </div>
        {/* Mobile menu trigger - only shown on small screens */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <PanelLeft className="h-5 w-5" />
              <span className="sr-only">Toggle History</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-4">
            {/* Content for mobile sheet */}
            <div className="flex items-center gap-2">
              <History className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Chat History</h2>
            </div>
            <Separator className="my-4" />
            <HistoryContent />
          </SheetContent>
        </Sheet>
      </div>
      <Separator className="my-4" />
      
      {/* Desktop history content - hidden on small screens */}
      <div className="hidden flex-1 flex-col md:flex">
        <HistoryContent />
      </div>
    </div>
  )
}

// A helper component to avoid duplicating the content for mobile/desktop
function HistoryContent() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <SignedIn>
        {/* TODO: Add logic to fetch and display saved chats */}
        <p className="text-sm text-muted-foreground">
          Your saved chat sessions will appear here.
        </p>
      </SignedIn>
      <SignedOut>
        <Lock className="h-8 w-8 text-muted-foreground" />
        <p className="mt-4 text-sm text-muted-foreground">
          Sign in to save your chat history and access it from any device.
        </p>
        <SignInButton mode="modal">
          <Button variant="outline" className="mt-4">
            Sign In
          </Button>
        </SignInButton>
      </SignedOut>
    </div>
  )
}