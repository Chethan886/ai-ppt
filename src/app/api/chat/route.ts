import { generateObject } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { NextResponse } from "next/server";
import { z } from "zod";

// Check for API key
if (!process.env.GOOGLE_API_KEY) {
  throw new Error("Missing GOOGLE_API_KEY environment variable");
}

// Initialize the Google client
const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

// Define the Zod schema for the presentation
const presentationSchema = z.object({
  message: z.string().describe("A brief, friendly message explaining what you created or changed (e.g., 'Sure, here is a 5-slide presentation about...')"),
  presentation: z.object({
    title: z.string().describe("The main title of the presentation"),
    slides: z.array(
      z.object({
        title: z.string().describe("The title for this individual slide"),
        content: z
          .array(z.string())
          .describe("An array of bullet points for the slide's content"),
        notes: z
          .string()
          .optional()
          .describe("Optional speaker notes for the slide"),
        imageUrl: z
          .string()
          .url()
          .optional()
          .describe("An optional, relevant image URL. Use high-quality, professional URLs from sites like unsplash.com, pexels.com, or a placeholder from 'https://via.placeholder.com/800x600?text=IMAGE_DESCRIPTION'"),
      })
    ),
  }),
});

export async function POST(req: Request) {
  try {
    const { messages, currentPresentation } = await req.json();

    const lastUserMessage = messages[messages.length - 1]?.content;
    if (!lastUserMessage) {
      return NextResponse.json({ error: "No user message found" }, { status: 400 });
    }

    const systemPrompt = `You are a PowerPoint presentation assistant. Create or edit presentations based on the user's request.
${
  currentPresentation
    ? `The user already has a presentation. Here is the JSON for it:\n${JSON.stringify(currentPresentation, null, 2)}\n\nNow, modify this presentation based on the user's latest request: "${lastUserMessage}"`
    : `The user does not have a presentation yet. Create a new presentation based on their request: "${lastUserMessage}"`
}
- Always generate a \`message\` field explaining what you did.
- Always return the *full, complete* presentation object, even if you only changed one slide.
- For \`imageUrl\`, generate relevant, high-quality image URLs. You can use Unsplash (e.g., "https://images.unsplash.com/photo-123...") or Pexels, or if you can't find one, use a placeholder like 'https://via.placeholder.com/800x600?text=A+Cat' (URL-encode the text).
- Be creative and professional. Create slides with useful titles and several content bullet points.`;

    // Use the latest stable "flash" model for speed and availability
    const model = google("models/gemini-2.5-flash"); // <-- THIS IS THE FIX

    const { object: parsedResponse } = await generateObject({
      model: model,
      schema: presentationSchema,
      system: systemPrompt,
      prompt: lastUserMessage,
      temperature: 0.7,
      maxTokens: 4000,
    });

    return NextResponse.json(parsedResponse);

  } catch (error) {
    console.error("[AI CHAT API ERROR]", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      {
        error: `Sorry, I encountered an error: ${errorMessage}`,
      },
      { status: 500 }
    );
  }
}