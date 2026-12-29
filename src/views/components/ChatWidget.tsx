"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CHAT_LIMITS, QUICK_REPLIES, type ChatAction, type ChatMessage, type ChatReply } from "@/models/chat.model";
import { guideReply } from "@/services/guide-bot";
import { openContact } from "./ContactModal";
import LiveAvatar from "./LiveAvatar";

const OPEN_EVENT = "open-chat";
export const openChat = () => window.dispatchEvent(new Event(OPEN_EVENT));

type Bubble = ChatMessage & { actions?: ChatAction[]; source?: ChatReply["source"] };

const STORAGE_KEY = "athul-chat-usage";
const today = () => new Date().toISOString().slice(0, 10);

// Per-visitor daily message count, kept in the browser (best effort).
function readUsage(): number {
  try {
    const u = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return u.day === today() ? u.count : 0;
  } catch {
    return 0;
  }
}
function writeUsage(count: number) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ day: today(), count }));
  } catch {}
}

function ChatPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Bubble[]>([
    {
      role: "bot",
      text: "Hi, I'm Athul 👋 Ask me about my work, my code, or getting a website built. I also do jokes, free of charge.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [used, setUsed] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Read after mount: localStorage only exists in the browser.
    const t = setTimeout(() => setUsed(readUsage()), 0);
    inputRef.current?.focus();
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  const remaining = Math.max(CHAT_LIMITS.perVisitorPerDay - used, 0);

  async function send(text: string) {
    const clean = text.trim().slice(0, CHAT_LIMITS.maxInputChars);
    if (!clean || busy) return;
    const next: Bubble[] = [...messages, { role: "user", text: clean }];
    setMessages(next);
    setInput("");
    setBusy(true);

    let reply: ChatReply;
    if (remaining <= 0) {
      // Out of AI messages for today: the built-in guide answers instead.
      reply = guideReply(clean);
    } else {
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: next.map(({ role, text }) => ({ role, text })) }),
        });
        if (!res.ok) throw new Error(String(res.status));
        reply = (await res.json()) as ChatReply;
      } catch {
        reply = guideReply(clean);
      }
      if (reply.source === "ai") {
        writeUsage(used + 1);
        setUsed(used + 1);
      }
    }

    await new Promise((r) => setTimeout(r, reply.source === "ai" ? 150 : 600));
    setMessages((m) => [...m, { role: "bot", text: reply.reply, actions: reply.actions, source: reply.source }]);
    setBusy(false);
  }

  return (
    <motion.div
      role="dialog"
      aria-label="Chat with Athul"
      className="tone-paper fixed right-3 bottom-3 z-[65] flex h-[min(36rem,calc(100svh-6rem))] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[14px] shadow-[0_24px_70px_-12px_rgb(0_0_0/0.55)] sm:right-6 sm:bottom-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="flex items-stretch gap-3 bg-kerala-green-dark p-2.5 text-white">
        <LiveAvatar className="h-20 w-20 rounded-[2px]" />
        <div className="flex flex-1 flex-col justify-between py-0.5">
          <span className="text-white">Let’s chat</span>
          <span><b className="block text-lg leading-tight font-semibold">Athul</b><span>Full Stack Developer</span></span>
        </div>
        <button onClick={onClose} aria-label="Close chat" className="grid h-10 w-10 cursor-pointer place-items-center text-xl">✕</button>
      </div>

      <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
          >
            <p className={`max-w-[88%] rounded-[10px] px-3.5 pt-3 pb-2 leading-snug break-words whitespace-pre-wrap ${m.role === "user" ? "bg-kerala-green-dark text-white" : "bg-[#e9f1f3]"}`}>
              {m.text}
            </p>
            {m.actions?.map((a) => (
              <button key={a.contact} onClick={() => openContact(a.contact)} className="btn btn-ink mt-2">{a.label}</button>
            ))}
          </motion.div>
        ))}
        {busy && (
          <div role="status" aria-label="Athul is typing" className="flex w-fit gap-1.5 rounded-[10px] bg-[#e9f1f3] px-4 py-4">
            {[0, 1, 2].map((d) => (
              <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-ink" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.15 }} />
            ))}
          </div>
        )}
      </div>

      <div className="flex shrink-0 gap-2 overflow-x-auto px-3 pb-3 [scrollbar-width:none]">
        {QUICK_REPLIES.map((q) => (
          <button key={q} onClick={() => send(q)} disabled={busy} className="shrink-0 cursor-pointer rounded-[4px] border border-[var(--line)] px-3 py-1.5 text-sm transition-colors hover:border-ink disabled:opacity-50">{q}</button>
        ))}
      </div>

      <form
        className="rule flex items-center gap-2 border-t p-3"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={CHAT_LIMITS.maxInputChars}
          placeholder="Ask me anything"
          aria-label="Message"
          className="min-w-0 flex-1 rounded-[4px] border border-ink/25 bg-white px-3 py-2.5 text-base outline-none placeholder:text-ink/60 focus:border-ink"
        />
        <button type="submit" disabled={busy || !input.trim()} className="btn btn-ink disabled:opacity-40">Send</button>
      </form>
    </motion.div>
  );
}

/** Chat launcher (hidden on the hero, which has its own card) plus the chat panel. */
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    const hero = document.getElementById("home");
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { rootMargin: "-40% 0px 0px 0px" });
    if (hero) io.observe(hero);
    return () => {
      window.removeEventListener(OPEN_EVENT, show);
      io.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {open ? (
        <ChatPanel key="panel" onClose={() => setOpen(false)} />
      ) : (
        pastHero && (
          <motion.button
            key="launcher"
            onClick={() => setOpen(true)}
            aria-label="Chat with Athul"
            className="fixed right-3 bottom-3 z-[60] cursor-pointer overflow-hidden rounded-full border-[3px] border-white bg-ink sm:right-6 sm:bottom-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
            <LiveAvatar className="h-14 w-14 rounded-full sm:h-[4.5rem] sm:w-[4.5rem]" />
          </motion.button>
        )
      )}
    </AnimatePresence>
  );
}
