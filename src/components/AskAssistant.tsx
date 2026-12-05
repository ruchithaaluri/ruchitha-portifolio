import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, MessageSquare, Send, X } from "lucide-react";
import { sendPortfolioQuestion } from "@/lib/portfolio-chat.functions";

interface Message {
  role: "user" | "assistant";
  text: string;
}

function renderFormattedText(text: string): ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\/[^\s)]+)/g;
  return text.split(pattern).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const mdLink = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(part);
    if (mdLink) {
      return (
        <a
          key={i}
          href={mdLink[2]}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-primary underline-offset-2 hover:text-primary"
        >
          {mdLink[1]}
        </a>
      );
    }
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noreferrer"
          className="break-all underline decoration-primary underline-offset-2 hover:text-primary"
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

const SUGGESTED_QUESTIONS = [
  "What projects are in this portfolio?",
  "What is Ruchitha's AI & ML stack?",
  "Tell me about LifeOS & LocalOps",
  "Experience, hackathons & CGPA",
];

export function AskAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! Ask me anything about Ruchitha Aluri's AI projects, tech stack, Google Cloud GenAI internship, or background.",
    },
  ]);

  const askFn = useServerFn(sendPortfolioQuestion);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
    if (open) {
      inputRef.current?.focus();
    }
  }, [messages, open, loading]);

  const submitQuestion = async (rawText: string) => {
    const question = rawText.trim();
    if (!question || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", text: question }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const res = await askFn({ data: { messages: nextMessages } });
      if (res.error) {
        setError(res.error);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", text: res.reply }]);
      }
    } catch {
      setError("Could not reach the assistant right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitQuestion(input);
  };

  return (
    <div className="pointer-events-none fixed right-5 bottom-5 z-[60] flex flex-col items-end gap-3 sm:right-7 sm:bottom-7">
      {open && (
        <div
          role="dialog"
          aria-label="Ask me anything about Ruchitha Aluri"
          className="pointer-events-auto flex max-h-[min(480px,calc(100vh-8rem))] w-[min(390px,calc(100vw-2.5rem))] flex-col border border-border bg-surface shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-foreground">Ask about Ruchitha</p>
                <p className="text-[11px] text-muted-foreground">Resume &amp; project Q&amp;A</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="flex h-8 w-8 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3.5 overflow-y-auto px-5 py-4">
            {messages.map((msg, idx) => (
              <div
                key={`${msg.role}-${idx}`}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-background text-foreground"
                  }`}
                >
                  {msg.role === "assistant" ? renderFormattedText(msg.text) : msg.text}
                </div>
              </div>
            ))}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void submitQuestion(q)}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                Thinking...
              </div>
            )}

            {error && <p className="text-xs text-primary">{error}</p>}
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-2 border-t border-border bg-background px-4 py-3"
          >
            <label htmlFor="assistant-question" className="sr-only">
              Ask a question
            </label>
            <input
              ref={inputRef}
              id="assistant-question"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, CGPA..."
              maxLength={600}
              disabled={loading}
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send question"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {!open && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(true);
          }}
          className="pointer-events-auto cursor-pointer border border-border bg-elevated px-3.5 py-1.5 text-xs font-medium text-foreground shadow-md transition-colors hover:border-foreground/50"
        >
          Ask me anything
        </button>
      )}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        aria-label={open ? "Close Ask me anything assistant" : "Open Ask me anything assistant"}
        aria-expanded={open}
        className="pointer-events-auto flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105 hover:bg-primary-hover"
      >
        {open ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
      </button>
    </div>
  );
}