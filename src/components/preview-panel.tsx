"use client"

import { LucidePresentation, ImageOff } from "lucide-react" // <-- FIX 1
import type { Presentation } from "@/lib/types"
import { ScrollArea } from "@/components/ui/scroll-area"

interface PreviewPanelProps {
  presentation: Presentation | null
}

export function PreviewPanel({ presentation }: PreviewPanelProps) {
  if (!presentation) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-muted/20 p-6">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted">
          <LucidePresentation className="h-12 w-12 text-muted-foreground" /> {/* <-- FIX 2 */}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Your presentation preview will appear here
        </p>
      </div>
    )
  }

  return (
    <ScrollArea className="flex h-full w-full flex-col bg-muted/20">
      <div className="p-6">
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-foreground">
            {presentation.title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {presentation.slides.length}{" "}
            {presentation.slides.length === 1 ? "slide" : "slides"}
          </p>
        </div>
        <div className="space-y-4">
          {presentation.slides.map((slide, index) => (
            <div
              key={index}
              className="rounded-lg border border-border bg-card p-6 shadow-sm"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-primary/10 text-xs font-medium text-primary">
                  {index + 1}
                </span>
                <h3 className="font-semibold text-card-foreground">
                  {slide.title}
                </h3>
              </div>
              
              {/* Optional Image */}
              {slide.imageUrl && (
                <div className="my-4 overflow-hidden rounded-md border">
                  <img
                    src={slide.imageUrl}
                    alt={`Visual for ${slide.title}`}
                    className="aspect-video w-full object-cover"
                    onError={(e) => e.currentTarget.style.display = 'none'} // Hide if image fails
                  />
                </div>
              )}
              
              <div className="space-y-2">
                {slide.content.map((item, itemIndex) => (
                  <p
                    key={itemIndex}
                    className="text-sm text-muted-foreground leading-relaxed"
                  >
                    • {item}
                  </p>
                ))}
              </div>
              {slide.notes && (
                <div className="mt-4 rounded bg-muted/50 p-3">
                  <p className="text-xs text-muted-foreground italic">
                    {slide.notes}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </ScrollArea>
  )
}