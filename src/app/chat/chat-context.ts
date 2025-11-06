"use client"

import * as React from 'react'
import type { Message, Presentation } from '@/lib/types'

// Define the shape of our context
export interface ChatContextType {
  messages: Message[]
  presentation: Presentation | null
  isGenerating: boolean
  isDownloading: boolean
  hasPresentation: boolean
  onSendMessage: (content: string) => void
  onDownload: () => void
}

// Create the context with a default value of null
export const ChatContext = React.createContext<ChatContextType | null>(null)