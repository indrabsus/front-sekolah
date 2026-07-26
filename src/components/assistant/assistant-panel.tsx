"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Loader2, Send } from "lucide-react";
import { answerFor } from "@/lib/faq-engine";
import { greetingAnswer, quickReplies } from "@/data/faq";

const VrmAvatar = dynamic(() => import("./vrm-avatar").then((m) => m.VrmAvatar), { ssr: false });

type ChatMessage = { role: "user" | "assistant"; text: string };

function speak(text: string, onStart: () => void, onEnd: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "id-ID";
  utter.rate = 1.02;
  utter.pitch = 1.05;
  utter.onstart = onStart;
  utter.onend = onEnd;
  utter.onerror = onEnd;
  window.speechSynthesis.speak(utter);
}

export function AssistantPanel({ className = "" }: { className?: string }) {
  const [progress, setProgress] = useState(0);
  const [vrmReady, setVrmReady] = useState(false);
  const [vrmFailed, setVrmFailed] = useState(false);
  const [talking, setTalking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: "assistant", text: greetingAnswer }]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { role: "user", text: trimmed }]);
    setInput("");
    const answer = answerFor(trimmed);
    window.setTimeout(() => {
      setMessages((m) => [...m, { role: "assistant", text: answer }]);
      speak(
        answer,
        () => setTalking(true),
        () => setTalking(false),
      );
    }, 500);
  }

  const showQuickReplies = messages.length <= 1;

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      {/* Character stage: no card, floats directly over the scene like the orbit map */}
      <div className="assistant-stage-pane relative h-[20rem] w-full shrink-0 sm:h-[22rem]">
        {!vrmFailed ? (
          <VrmAvatar
            talking={talking}
            className="relative z-0 h-full w-full"
            onLoadProgress={setProgress}
            onLoaded={() => setVrmReady(true)}
            onError={() => setVrmFailed(true)}
          />
        ) : null}

        {!vrmReady && !vrmFailed ? (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2">
            <Loader2 className="h-6 w-6 animate-spin text-accent" />
            <span className="text-xs font-semibold text-muted drop-shadow">Memuat karakter... {progress}%</span>
          </div>
        ) : null}

        {vrmFailed ? (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 text-center">
            <span className="text-xs font-semibold text-muted drop-shadow">Karakter gagal dimuat</span>
          </div>
        ) : null}

        <div className="pointer-events-none absolute bottom-1 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-black/40 px-3 py-1 backdrop-blur">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.7)]" />
          <p className="font-display text-xs font-bold text-white">Dayang Sumbi</p>
          <p className="text-[11px] text-white/70">{talking ? "Sedang berbicara..." : "Asisten virtual sekolah"}</p>
        </div>
      </div>

      {/* Chatbox: its own separate card, not merged with the character */}
      <div className="glass flex h-56 w-full shrink-0 flex-col overflow-hidden rounded-3xl border sm:h-64">
        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "grad-brand rounded-br-sm text-white"
                    : "rounded-bl-sm border border-border bg-surface text-foreground"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {showQuickReplies ? (
            <div className="flex flex-wrap gap-2 pt-1">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {q}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 border-t border-border p-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tulis pertanyaan..."
            className="min-w-0 flex-1 rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted focus:border-accent/50 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="grad-brand flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition-transform hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
            aria-label="Kirim"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
