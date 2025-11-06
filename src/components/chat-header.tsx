"use client"

import { Button } from "@/components/ui/button"
import { Download, Presentation } from "lucide-react"
import { SignedIn, UserButton } from "@clerk/nextjs"
import Link from "next/link"

interface ChatHeaderProps {
  onDownload: () => void
  isDownloading: boolean
  hasPresentation: boolean
}

export function ChatHeader({ 
  onDownload, 
  isDownloading, 
  hasPresentation 
}: ChatHeaderProps) {
  return (
    <header className="border-b border-border bg-card">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Presentation className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold">AI Slides</span>
          </Link>
        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            onClick={onDownload} 
            disabled={!hasPresentation || isDownloading} 
            className="gap-2"
            size="sm"
          >
            <Download className="h-4 w-4" />
            {isDownloading ? "Downloading..." : "Download PPTX"}
          </Button>
          
          {/* This button only shows if the user is signed in */}
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>
    </header>
  )
}