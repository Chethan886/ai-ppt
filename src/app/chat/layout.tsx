"use client"

import * as React from "react"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { Separator } from "@/components/ui/separator"
import { TooltipProvider } from "@/components/ui/tooltip"
import { useUser } from "@clerk/nextjs"
import { toast } from "sonner"
import type { Message, Presentation } from "@/lib/types"

// Import the Context and Header
import { ChatContext, ChatContextType } from "./chat-context"
import { ChatHeader } from "@/components/chat-header"

// This layout component will now hold all the state and logic
export default function ChatLayout({
  children, // This will be src/app/chat/page.tsx
  history,  // This will be src/app/chat/@history/page.tsx
  preview,  // This will be src/app/chat/@preview/page.tsx
}: {
  children: React.ReactNode
  history: React.ReactNode
  preview: React.ReactNode
}) {
  const [isCollapsed, setIsCollapsed] = React.useState(false)

  // --- Start of State and Logic ---
  const { user } = useUser()
  const [messages, setMessages] = React.useState<Message[]>([])
  const [presentation, setPresentation] = React.useState<Presentation | null>(null)
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [isDownloading, setIsDownloading] = React.useState(false)

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    }

    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setIsGenerating(true)
    const loadingToast = toast.loading("Generating response...")

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
          currentPresentation: presentation,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to get response from AI")
      }

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])

      if (data.presentation) {
        setPresentation(data.presentation)
      }
      
      toast.success("Presentation updated!", { id: loadingToast })
      
    } catch (error) {
      console.error("Error sending message:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
      toast.error(error instanceof Error ? error.message : "An unknown error occurred", { 
        id: loadingToast 
      })
    } finally {
      setIsGenerating(false)
    }
  }
  
  const handleDownload = async () => {
    if (!presentation) {
      toast.error("There's no presentation to download.");
      return;
    }

    setIsDownloading(true);
    const downloadToast = toast.loading("Generating PPTX file...");

    try {
      const response = await fetch("/api/generate-ppt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ presentation }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate PPTX file.");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${presentation.title || "presentation"}.pptx`;
      document.body.appendChild(a);
      a.click()
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast.success("Download complete!", { id: downloadToast });

    } catch (error) {
      console.error("Error downloading presentation:", error);
      toast.error(error instanceof Error ? error.message : "Download failed.", {
        id: downloadToast,
      });
    } finally {
      setIsDownloading(false);
    }
  }
  // --- End of State and Logic ---

  // Create the value object to pass to the context
  const contextValue: ChatContextType = {
    messages,
    presentation,
    isGenerating,
    isDownloading,
    hasPresentation: !!presentation,
    onSendMessage: handleSendMessage,
    onDownload: handleDownload,
  }

  return (
    // Wrap the entire layout in the Context Provider
    <ChatContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div className="flex h-screen flex-col">
          {/* The header is here, at the top of the layout */}
          <ChatHeader
            onDownload={handleDownload}
            isDownloading={isDownloading}
            hasPresentation={!!presentation}
          />
          <Separator />
          <ResizablePanelGroup
            direction="horizontal"
            onLayout={(sizes: number[]) => {
              document.cookie = `react-resizable-panels:layout=${JSON.stringify(sizes)}`
            }}
            className="flex-1 overflow-hidden"
          >
            {/* Panel 1: History Sidebar */}
            <ResizablePanel
              defaultSize={20}
              minSize={15}
              maxSize={25}
              collapsible
              collapsedSize={0}
              onCollapse={() => setIsCollapsed(true)}
              onExpand={() => setIsCollapsed(false)}
              className={`hidden md:flex ${isCollapsed ? "min-w-0" : "min-w-[200px]"}`}
            >
              {history}
            </ResizablePanel>

            <ResizableHandle withHandle className="hidden md:flex" />

            {/* Panel 2: Chat Panel */}
            <ResizablePanel defaultSize={40} minSize={30}>
              {/* Render the chat page, which will consume the context */}
              {children}
            </ResizablePanel>
            
            <ResizableHandle withHandle className="hidden md:flex" />
            
            {/* Panel 3: Preview Panel */}
            <ResizablePanel defaultSize={40} minSize={30} className="hidden lg:flex">
              {preview}
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </TooltipProvider>
    </ChatContext.Provider>
  )
}