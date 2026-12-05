import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import {
  HACKATHONS,
  PROFILE,
  SHOWCASE_ITEMS,
  STATS,
  TECH_STACK,
  TIMELINE,
} from "@/data/portfolio";

export interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

export interface ChatResult {
  reply: string;
  error?: string;
}

function buildResumeInstructions(): string {
  const statsText = STATS.map((s) => `${s.value}${s.accent ?? ""} ${s.label}`).join("; ");
  const skillsText = TECH_STACK.map((g) => `${g.category}: ${g.items.join(", ")}`).join("\n");
  const timelineText = TIMELINE.map(
    (t) => `${t.period} — ${t.role} at ${t.org}${t.detail ? ` (${t.detail})` : ""}`,
  ).join("\n");
  const hackathonsText = HACKATHONS.map(
    (h) => `${h.year} — ${h.name}: ${h.outcome}`,
  ).join("\n");
  const projectsText = SHOWCASE_ITEMS.map(
    (p) =>
      `${p.number}. ${p.title} (${p.category}, ${p.year}) — ${p.subtitle}\nOverview: ${p.overview}\nHighlights: ${p.highlights.join(" ")}\nStack: ${p.stack.join(", ")}${p.githubUrl ? `\nGitHub: ${p.githubUrl}` : ""}${p.liveUrl ? `\nLive Demo: ${p.liveUrl}` : ""}`,
  ).join("\n\n");
  const linksText = PROFILE.socials.map((s) => `${s.label}: ${s.href}`).join("\n");

  return [
    `You are the portfolio assistant for ${PROFILE.name}, a B.Tech Artificial Intelligence and Machine Learning student.`,
    "Answer recruiter and visitor questions concisely, warmly, and accurately using ONLY the verified facts below.",
    "You can answer questions about any part of her portfolio: her 6 featured projects, GitHub work, internship experience, hackathons, education, certifications, skills, resume download, and contact details.",
    "If asked something not covered in the portfolio or resume, say so honestly and suggest reaching out via email.",
    "PRIVACY RULE: Never share or invent a phone number. For contact, share only her email and public profile links.",
    "Keep answers crisp (2 to 4 sentences or short plain-text bullets) unless the visitor asks for deep technical detail. Avoid heavy Markdown syntax.",
    "",
    `Name: ${PROFILE.name}`,
    `Location: ${PROFILE.fullLocation}`,
    `Seeking: Software Engineering, AI Engineering, or Generative AI internship opportunities`,
    `Email: ${PROFILE.email}`,
    `Key Metrics: ${statsText}`,
    "",
    "Profiles:",
    linksText,
    "",
    "Technical Skills:",
    skillsText,
    "",
    "Education, Experience & Certifications:",
    timelineText,
    "",
    "Hackathons & Competitions:",
    hackathonsText,
    "",
    "Featured Projects:",
    projectsText,
  ].join("\n");
}

export async function askPortfolioAssistant(messages: ChatTurn[]): Promise<ChatResult> {
  const recent = messages.slice(-10);
  const transcript = recent
    .map((m) => `${m.role === "user" ? "Visitor" : "Assistant"}: ${m.text}`)
    .join("\n\n");

  try {
    const stream = await streamResponse({
      model: "openai/gpt-6.1-sol",
      instructions: buildResumeInstructions(),
      input: `${transcript}\n\nRespond to the latest Visitor message as Ruchitha's portfolio assistant.`,
    });

    let reply = "";
    let refusal = "";

    for await (const event of stream) {
      if (event.type === "response.output_text.delta") {
        reply += event.delta;
      } else if (event.type === "response.refusal.delta") {
        refusal += event.delta;
      }
    }

    const finalReply = reply.trim() || refusal.trim();
    if (!finalReply) {
      return {
        reply: "",
        error: "I couldn't generate an answer right now. Please try again or email Ruchitha directly.",
      };
    }

    return { reply: finalReply };
  } catch (err) {
    if (err instanceof GatewayError) {
      console.error("Portfolio assistant gateway error:", {
        code: err.code,
        httpStatus: err.httpStatus,
        outcome: err.outcome,
        ids: err.ids,
      });
    } else {
      console.error("Portfolio assistant unexpected error:", err);
    }
    return {
      reply: "",
      error: "The assistant is temporarily unavailable. Please try again or email ruchithaaluri4854@gmail.com.",
    };
  }
}