import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const chatInputSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        text: z.string().trim().min(1).max(1200),
      }),
    )
    .min(1)
    .max(20),
});

export const sendPortfolioQuestion = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => chatInputSchema.parse(input))
  .handler(async ({ data }) => {
    const { askPortfolioAssistant } = await import("./portfolio-chat.server");
    return askPortfolioAssistant(data.messages);
  });