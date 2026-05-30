"use server";

import { revalidatePath } from "next/cache";
import { Feedback, ActionResult } from "@/lib/types";

// In-memory store (resets on server restart; swap for a DB in production)
const feedbackStore: Feedback[] = [];

export async function getFeedback(): Promise<Feedback[]> {
  return [...feedbackStore].reverse();
}

export async function submitFeedback(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const message = formData.get("message");

  if (typeof message !== "string" || !message.trim()) {
    return { error: "Feedback cannot be empty." };
  }

  // Simulate network latency
  await new Promise((r) => setTimeout(r, 600));

  feedbackStore.push({
    id: crypto.randomUUID(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
  });

  revalidatePath("/");
  return { success: true };
}
