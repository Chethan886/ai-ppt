"use client"

import * as React from "react"
import { ChatPanel } from "@/components/chat-panel"
import { ChatContext } from "./chat-context"
import { Skeleton } from "@/components/ui/skeleton"
import { Message } from "@/lib/types"

// Props are simpler now
interface ChatPageProps {
  messages: Message[]
  onSendMessage: (content: string) => void
  isGenerating: boolean
}

export default function ChatPage() {
  const context = React.useContext(ChatContext)

  if (!context) {
    return <ChatPageSkeleton />
  }
  
  // Destructure only what ChatPanel needs
  const {
    messages,
    onSendMessage,
    isGenerating,
  } = context

  return (
    <ChatPanel
      messages={messages}
      onSendMessage={onSendMessage}
      isGenerating={isGenerating}
    />
  )
}

// A simple skeleton component to show while the page loads
function ChatPageSkeleton() {
  return (
    <div className="flex h-full w-full flex-col">
      {/* Skeleton Header */}
      <div className="flex h-16 items-center justify-between border-b px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-lg" />
          <div>
            <Skeleton className="h-5 w-24" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>
      
      {/* Skeleton Message List (empty) */}
      <div className="flex-1"></div>

      {/* Skeleton Input */}
      <div className="mt-auto border-t bg-card p-4 md:p-6">
        <div className="flex gap-2">
          <Skeleton className="h-[60px] flex-1 rounded-md" />
          <Skeleton className="h-[60px] w-[60px] rounded-md" />
        </div>
      </div>
    </div>
  )
}