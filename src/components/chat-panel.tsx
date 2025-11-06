"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Sparkles, User as UserIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Message } from "@/lib/types"

// No more ChatHeader import

const noop = () => {}

// Props are now simpler
interface ChatPanelProps {
  messages: Message[]
  onSendMessage: (content: string) => void
  isGenerating: boolean
}

export function ChatPanel({
  messages = [],
  onSendMessage = noop,
  isGenerating = false,
}: ChatPanelProps) {
  const [input, setInput] = React.useState("")
  const messagesEndRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isGenerating])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isGenerating) {
      onSendMessage(input.trim())
      setInput("")
    }
  }

  return (
    // This div is now simpler
    <div className="flex h-full w-full flex-col">
      {/* ChatHeader is removed */}
      
      {/* Message Area */}
      <ScrollArea className="flex-1 overflow-y-auto">
        {/*
          We wrap the content in a div to ensure the WelcomeMessage
          can be centered vertically in the available space.
        */}
        <div className="p-4 md:p-6">
          {messages.length === 0 ? (
            <WelcomeMessage setInput={setInput} />
          ) : (
            <div className="space-y-6">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isGenerating && <LoadingMessage />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </ScrollArea>
      
      {/* Input Area */}
      <div className="border-t bg-card p-4 md:p-6">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your presentation or ask for changes..."
            className="min-h-[60px] resize-none"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !isGenerating) {
                e.preventDefault()
                handleSubmit(e)
              }
            }}
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim() || isGenerating}
            className="h-[60px] w-[60px] shrink-0"
          >
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </div>
    </div>
  )
}

// --- Sub-components for ChatPanel ---

function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === "user"
  return (
    <div className={cn("flex items-start gap-3", isUser && "justify-end")}>
      {!isUser && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-primary/10 text-primary">
            <Sparkles className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "max-w-[80%] rounded-lg px-4 py-3",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-card border"
        )}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
      </div>
      {isUser && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-muted">
            <UserIcon className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  )
}

function LoadingMessage() {
  return (
    <div className="flex items-start gap-3">
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarFallback className="bg-primary/10 text-primary">
          <Sparkles className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>
      <div className="max-w-[80%] rounded-lg border bg-card px-4 py-3">
        <div className="flex items-center justify-center gap-1.5 py-1.5">
          <div className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
          <div className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
          <div className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground" />
        </div>
      </div>
    </div>
  )
}

function WelcomeMessage({ setInput }: { setInput: (val: string) => void }) {
  return (
    // We set a min-height to roughly fill the viewport, pushing the input to the bottom
    <div className="flex min-h-[calc(100vh-220px)] flex-col items-center justify-center gap-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <Sparkles className="h-8 w-8 text-primary" />
      </div>
      <div className="max-w-md space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">
          Create Your Presentation
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Describe your presentation topic and I'll generate professional slides for you.
          You can then refine and edit them with follow-up prompts.
        </p>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <Button
          variant="outline"
          className="justify-start text-left"
          onClick={() => setInput("Create a 5-slide presentation about climate change")}
        >
          <span className="text-sm">Climate change overview</span>
        </Button>
        <Button
          variant="outline"
          className="justify-start text-left"
          onClick={() => setInput("A pitch deck for a new AI-powered SaaS startup")}
        >
          <span className="text-sm">Tech startup pitch</span>
        </Button>
      </div>
    </div>
  )
}