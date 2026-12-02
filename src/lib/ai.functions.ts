import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { buildLocalItinerary } from "./itinerary-data";

const TripContext = z.object({
  source: z.string().max(120).default(""),
  destination: z.string().min(1).max(120),
  startDate: z.string().max(40).default(""),
  endDate: z.string().max(40).default(""),
  budget: z.number().nonnegative().max(100000000).default(0),
  travelers: z.number().int().min(1).max(50).default(1),
  travelType: z.string().max(40).default("solo"),
  transport: z.string().max(40).default("flight"),
  hotelPreference: z.string().max(40).default("standard"),
  notes: z.string().max(1000).default(""),
});

const SuggestInput = z.object({ trip: TripContext });

const ChatInput = z.object({
  message: z.string().trim().min(1).max(2000),
  history: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(4000) }))
    .max(20)
    .default([]),
  trip: TripContext.nullable().default(null),
});

const ItineraryInput = z.object({ trip: TripContext, days: z.number().int().min(1).max(21) });

function tripLine(t: z.infer<typeof TripContext>) {
  return `From: ${t.source || "unspecified"}; To: ${t.destination}; Dates: ${t.startDate || "flexible"} to ${
    t.endDate || "flexible"
  }; Budget: INR ${t.budget}; Travellers: ${t.travelers}; Trip type: ${t.travelType}; Transport: ${
    t.transport
  }; Hotel preference: ${t.hotelPreference}${t.notes ? `; Traveller notes: ${t.notes}` : ""}.`;
}

// Unchanged — still calls the external AI gateway. Only used by the Plan
// page's "Get AI suggestions" panel, not by the Itinerary page anymore.
export const getAiSuggestions = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => SuggestInput.parse(input))
  .handler(async ({ data }) => {
    const { runAI } = await import("./ai.server");
    const text = await runAI(
      "You are a concise, practical Indian travel expert. Reply in GitHub-flavoured markdown. Keep the whole answer under 400 words. Use INR for money.",
      `Give travel advice for this trip.\n${tripLine(data.trip)}\n\nUse these exact sections as level-3 markdown headings: Best places to visit, Budget breakdown, Packing list, Best travel dates, Nearby attractions, Food to try, Safety tips. Use short bullet points.`,
    );
    return { text };
  });

// Unchanged — still calls the external AI gateway. Only used by the
// Assistant chat page, not by the Itinerary page anymore.
export const chatWithAssistant = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ChatInput.parse(input))
  .handler(async ({ data }) => {
    const { runAI } = await import("./ai.server");
    const context = data.trip ? `Current trip context: ${tripLine(data.trip)}` : "No trip saved yet.";
    const transcript = data.history
      .map((m) => `${m.role === "user" ? "Traveller" : "Assistant"}: ${m.content}`)
      .join("\n");
    const text = await runAI(
      "You are Voyagr, a friendly AI travel assistant. Answer in plain markdown, under 250 words, with concrete, actionable advice. Money in INR.",
      `${context}\n\nConversation so far:\n${transcript}\n\nTraveller: ${data.message}`,
    );
    return { text };
  });

// Itinerary generation — now fully local/offline. No API key, no network
// call. Runs a curated real-attraction dataset (src/lib/itinerary-data.ts)
// keyed by destination, so "Generate with AI" always works for a demo.
export const generateItinerary = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ItineraryInput.parse(input))
  .handler(async ({ data }) => {
    return buildLocalItinerary(
      {
        destination: data.trip.destination,
        budget: data.trip.budget,
        hotelPreference: data.trip.hotelPreference,
      },
      data.days,
    );
  });