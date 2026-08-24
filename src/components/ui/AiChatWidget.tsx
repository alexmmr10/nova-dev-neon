"use client";

import { useState, useRef, useEffect } from "react";
import { siteConfig } from "@/lib/site";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "init-1",
    sender: "bot",
    text: `¡Hola! Soy el asistente virtual de ${siteConfig.name}. ¿En qué puedo ayudarte hoy? Puedes preguntarme sobre nuestros servicios, estimación de tiempos, stack tecnológico o cotizaciones.`,
    timestamp: "Ahora",
  },
];

const SUGGESTIONS = [
  "¿Cuánto tarda un proyecto?",
  "¿Qué servicios ofrecen?",
  "¿Qué tecnologías usan?",
  "Quiero cotizar una aplicación",
];

export function AiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      inputRef.current?.focus();
    }
  }, [isOpen, messages]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isLoading) return;

    const userMessage: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: query }),
      });

      const data = (await response.json()) as { ok?: boolean; reply?: string; message?: string };

      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.ok && data.reply ? data.reply : (data.message || "Lo siento, hubo un problema al procesar tu consulta."),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: "Hubo un error de conexión al consultar el asistente. Por favor, intenta de nuevo.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Asistente de IA Nova Dev"
          className="mb-4 flex h-[520px] w-[350px] sm:w-[400px] flex-col overflow-hidden rounded-3xl border border-purple-500/30 bg-void/95 backdrop-blur-2xl shadow-[0_10px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(168,85,247,0.25)] animate-in fade-in zoom-in-95 duration-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-purple-500/20 bg-abyss/80 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-fuchsia-400/40 bg-purple-500/20">
                <span className="text-sm font-bold text-fuchsia-300">✦</span>
                <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Nova AI Assistant</h3>
                <p className="text-[10px] text-purple-300/80">En línea • Respuestas al instante</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Cerrar chat"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white rounded-br-none shadow-[0_0_15px_rgba(232,121,249,0.3)]"
                      : "border border-purple-500/20 bg-abyss/90 text-slate-200 rounded-bl-none shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-1 px-1 text-[10px] text-slate-400">{msg.timestamp}</span>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-1.5 rounded-2xl border border-purple-500/20 bg-abyss/90 px-4 py-3 text-slate-300 w-fit">
                <span className="h-2 w-2 rounded-full bg-fuchsia-400 animate-bounce" />
                <span className="h-2 w-2 rounded-full bg-purple-400 animate-bounce [animation-delay:0.2s]" />
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
                <span className="ml-2 text-xs text-slate-400">Pensando…</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2">
              <p className="text-[11px] font-medium text-slate-400 mb-2">Sugerencias rápidas:</p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => handleSend(sug)}
                    className="rounded-full border border-purple-500/25 bg-purple-500/10 px-2.5 py-1 text-[11px] text-purple-200 hover:border-fuchsia-400/50 hover:bg-purple-500/20 transition-all text-left"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="border-t border-purple-500/20 bg-abyss/90 p-3 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta lo que quieras…"
              className="flex-1 rounded-xl border border-purple-500/25 bg-black/40 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-fuchsia-400/60 focus:ring-1 focus:ring-fuchsia-500"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white transition-opacity disabled:opacity-40 shadow-[0_0_12px_rgba(232,121,249,0.4)]"
              aria-label="Enviar mensaje"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-500 via-purple-600 to-violet-600 text-white shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(232,121,249,0.8)] active:scale-95"
        aria-label={isOpen ? "Cerrar asistente virtual" : "Abrir asistente de IA"}
      >
        <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 opacity-40 blur-md group-hover:opacity-75 transition-opacity" />
        <span className="relative flex items-center justify-center">
          {isOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <path d="M12 7v4" strokeLinecap="round" />
              <circle cx="12" cy="14" r="0.5" fill="currentColor" />
            </svg>
          )}
        </span>
      </button>
    </div>
  );
}
