"use client"

// This page needs to be a client component to access the state
// from its parent `page.tsx`. This is a limitation of Next.js Parallel Routes.
// We'll use a simple (but effective) hack: React Context.

// We will define the Context in the main page and consume it here.
// For now, let's just create the component. We'll update this
// in a later step once all components are created.

import { PreviewPanel } from "@/components/preview-panel"; // We will create this next
import React from "react";

// We'll create this context in the main page.tsx file soon
import { ChatContext } from "../chat-context";

export default function PreviewPage() {
  const context = React.useContext(ChatContext);

  // If context is not available, it means the page is not wrapped correctly.
  // This is a safety check.
  if (!context) {
    return (
      <div className="hidden w-1/2 flex-col items-center justify-center bg-secondary/30 md:flex">
        <p className="text-sm text-muted-foreground">Error: Context not found.</p>
      </div>
    )
  }

  const { presentation } = context;
  
  // This panel will now magically update when the state changes in the main page.
  return <PreviewPanel presentation={presentation} />;
}   