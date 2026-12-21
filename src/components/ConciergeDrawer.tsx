import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Send, X } from "lucide-react";
import { BRAND_NAME } from "../config/brand";
import type { ConceptId } from "../data/proofs";
import { useDrawerPresence } from "../lib/useDrawerPresence";
import {
  createInitialMessages,
  getConciergeReply,
  STARTER_PROMPTS,
  type ConciergeMessage,
} from "../lib/concierge";

interface ConciergeDrawerProps {
  open: boolean;
  onClose: () => void;
  queuedPrompt: string | null;
  onClearQueuedPrompt: () => void;
  onOpenProofById: (id: ConceptId) => void;
  onPrefillInquiry: (scopeSummary: string) => void;
}

export function ConciergeDrawer({
  open,
  onClose,
  queuedPrompt,
  onClearQueuedPrompt,
  onOpenProofById,
  onPrefillInquiry,
}: ConciergeDrawerProps) {
  const [messages, setMessages] = useState<ConciergeMessage[]>(() =>
    createInitialMessages()
  );
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { mounted, shown } = useDrawerPresence(open);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    const userMsg: ConciergeMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);

    try {
      const reply = await getConciergeReply(trimmed);
      setMessages((prev) => [...prev, reply]);
    } finally {
      setThinking(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && queuedPrompt) {
      const promptToSend = queuedPrompt;
      onClearQueuedPrompt();
      void sendMessage(promptToSend);
    }
  }, [open, queuedPrompt]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking]);

  if (!mounted) return null;

  const handleAction = (
    actionType: "prompt" | "open-proof" | "prefill-inquiry",
    payload: string
  ) => {
    if (actionType === "prompt") {
      void sendMessage(payload);
      return;
    }
    if (actionType === "open-proof") {
      onClose();
      onOpenProofById(payload as ConceptId);
      return;
    }
    onClose();
    onPrefillInquiry(payload);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="concierge-drawer-title"
      className={`fixed inset-0 z-[80] flex justify-end bg-black/72 backdrop-blur-sm transition-opacity duration-200 ${
        shown ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative flex h-full w-full max-w-[500px] flex-col bg-[#0B0D11] border-l border-white/[0.1] shadow-2xl transition-[translate,opacity] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:translate-x-0 motion-reduce:duration-150 ${
          shown ? "translate-x-0 duration-[400ms]" : "translate-x-full duration-[250ms] motion-reduce:opacity-0"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4 bg-[#0B0D11]/95">
          <div>
            <h2
              id="concierge-drawer-title"
              className="font-serif text-[1.5rem] leading-none text-[#F4F2ED]"
            >
              {BRAND_NAME} AI Concierge
            </h2>
            <p className="mt-1 text-[12px] text-[#9A9893]">
              Interactive Studio Adapter · Architecture &amp; Scope Guide
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Concierge"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] text-[#F4F2ED] hover:border-[#D8C39E]/60 hover:bg-white/[0.05] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Clickable Starter Chips */}
        <div className="border-b border-white/[0.07] px-6 py-3.5 bg-[#0E1014]/70">
          <span className="block text-[11px] font-mono text-[#9A9893] mb-2">
            Starter Questions
          </span>
          <div className="flex flex-wrap gap-2">
            {STARTER_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={thinking}
                onClick={() => void sendMessage(chip)}
                className="rounded-full bg-[#14171F] border border-white/[0.1] px-3 py-1.5 text-[12px] text-[#D4D1CA] hover:border-[#D8C39E]/55 hover:text-[#F4F2ED] transition-colors disabled:opacity-50 cursor-pointer text-left"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation Feed */}
        <div
          ref={scrollRef}
          className="atelier-scroll flex-1 overflow-y-auto px-6 py-5 space-y-5"
        >
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-4 py-3.5 text-[13.5px] leading-[1.62] ${
                    isUser
                      ? "bg-[#D8C39E] text-[#07080A] font-medium"
                      : "bg-[#11141B] border border-white/[0.08] text-[#E6E3DC]"
                  }`}
                >
                  <p>{msg.content}</p>

                  {msg.highlights && msg.highlights.length > 0 && (
                    <ul className="mt-3 space-y-2 border-t border-white/[0.08] pt-3 text-[12.5px] text-[#C8C5BE]">
                      {msg.highlights.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="font-mono text-[#D8C39E] text-[11px] mt-0.5">—</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-2 pt-2 border-t border-white/[0.08]">
                      {msg.suggestedActions.map((act) => (
                        <button
                          key={act.label}
                          type="button"
                          onClick={() => handleAction(act.actionType, act.payload)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#191D26] border border-[#D8C39E]/35 px-3 py-1.5 text-[11.5px] font-medium text-[#D8C39E] hover:bg-[#D8C39E] hover:text-[#07080A] transition-colors cursor-pointer"
                        >
                          <span>{act.label}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <span className="mt-1.5 px-1 font-mono text-[10.5px] text-[#7C7B76] tabular-nums">
                  {isUser ? "You" : BRAND_NAME} · {msg.timestamp}
                </span>
              </div>
            );
          })}

          {thinking && (
            <div className="flex items-start">
              <div className="rounded-2xl bg-[#11141B] border border-white/[0.08] px-4 py-3 text-[13px] text-[#9A9893]">
                Reviewing studio architecture…
              </div>
            </div>
          )}
        </div>

        {/* Input Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="border-t border-white/[0.08] p-4 bg-[#0B0D11]"
        >
          <div className="flex items-center gap-2 rounded-full bg-[#12151C] border border-white/[0.1] pl-4 pr-1.5 py-1.5 focus-within:border-[#D8C39E]/60 transition-colors">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about 3D stages, AI agents, or scope..."
              aria-label="Message Krasva AI Concierge"
              className="flex-1 bg-transparent text-[13.5px] text-[#F4F2ED] placeholder:text-[#7C7B76] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              aria-label="Send message"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#D8C39E] text-[#07080A] hover:bg-[#E7D8BC] disabled:opacity-40 transition-colors cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
