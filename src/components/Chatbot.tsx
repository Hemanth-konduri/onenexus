"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { startPixelAnimationLoop } from "@/lib/pixelAnimationLoop";
import ChatFormattedReply from "./ChatFormattedReply";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  suggestedActions?: string[];
}

let chatMessageCounter = 1;
function nextChatMessageId(): string {
  chatMessageCounter += 1;
  return `msg-${chatMessageCounter}`;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "welcome-1",
    role: "assistant",
    content:
      "Hello! I am **Nexus AI** — your digital growth advisor at OneNexus.\n\nAsk me about our **Websites, AI Workflows, Branding, Legal Foundations, Monthly Social Reels**, or how our **Dedicated Monthly Growth Retainers** work.",
    timestamp: "Now",
    suggestedActions: [
      "What services do you offer?",
      "How do monthly retainers work?",
      "How much does a website cost?",
      "Chat with a founder on WhatsApp",
    ],
  },
];

function PixelBotSprite({
  size = 24,
  inverted = false,
}: {
  size?: number;
  inverted?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    return startPixelAnimationLoop(canvas, {
      period: 6,
      reducedTime: 1,
      draw: (ctx, t) => {
        const R = (x: number, y: number, w: number, h: number, c: string) => {
          ctx.fillStyle = c;
          ctx.fillRect(x, y, w, h);
        };

        ctx.clearRect(0, 0, 16, 16);

        const ink = inverted ? "#EFECE6" : "#151412";
        const body = inverted ? "#151412" : "#F4F0EA";
        const blue = "#2554E8";
        const gold = "#F2B134";
        const blink = Math.floor(t * 2) % 6 === 0;

        // Antenna
        R(7, 1, 2, 1, gold);
        R(7, 2, 2, 2, blue);

        // Head border & screen
        R(2, 4, 12, 10, ink);
        R(3, 5, 10, 8, body);

        // Pixel Eyes (occasional blink)
        if (blink) {
          R(4, 8, 3, 1, blue);
          R(9, 8, 3, 1, blue);
        } else {
          R(4, 7, 3, 2, blue);
          R(9, 7, 3, 2, blue);
          R(5, 7, 1, 1, "#9DB4F5");
          R(10, 7, 1, 1, "#9DB4F5");
        }

        // Mouth terminal bar
        const talk = Math.floor(t * 3) % 2 === 0;
        R(5, 11, talk ? 6 : 4, 1, ink);
      },
    });
  }, [inverted]);

  return (
    <canvas
      ref={canvasRef}
      width={16}
      height={16}
      aria-hidden="true"
      style={{ imageRendering: "pixelated", width: size, height: size }}
      className="block shrink-0"
    />
  );
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCopyMessage = (text: string, id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  useEffect(() => {
    if (isOpen && messagesContainerRef.current) {
      const container = messagesContainerRef.current;
      requestAnimationFrame(() => {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: "smooth",
        });
      });
      inputRef.current?.focus();
    }
  }, [messages, isOpen]);

  // Isolate chat scrolling cleanly from parent window & Lenis
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container || !isOpen) return;

    const handleWheel = (e: WheelEvent) => {
      e.stopPropagation();

      const { scrollTop, scrollHeight, clientHeight } = container;
      if (scrollHeight <= clientHeight) return;

      const isAtTop = scrollTop <= 0 && e.deltaY < 0;
      const isAtBottom =
        scrollTop + clientHeight >= scrollHeight - 1 && e.deltaY > 0;

      if (isAtTop || isAtBottom) {
        e.preventDefault();
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.stopPropagation();
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchmove", handleTouchMove);
    };
  }, [isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    setHasUnread(false);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setInput("");
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isLoading) return;

    if (text.toLowerCase().includes("whatsapp")) {
      window.open(getWhatsAppUrl(), "_blank", "noopener,noreferrer");
    }

    const userMsg: Message = {
      id: nextChatMessageId(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const historyPayload = messages.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: historyPayload }),
      });

      const data = await res.json();

      const assistantMsg: Message = {
        id: nextChatMessageId(),
        role: "assistant",
        content:
          data.reply ||
          "I am here to help. You can also connect directly with our team on WhatsApp for an immediate scope review.",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        suggestedActions: data.suggestedActions,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("Chatbot request failed:", err);
      const errorMsg: Message = {
        id: nextChatMessageId(),
        role: "assistant",
        content:
          "I experienced a temporary connection delay. Connect directly with our leadership desk on WhatsApp for an immediate response.",
        timestamp: "Now",
        suggestedActions: ["Chat on WhatsApp", "View Services"],
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Crisp Pixel AI Trigger Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Open Nexus AI Advisor"
          className="group relative w-13 h-13 sm:w-14 sm:h-14 bg-[#151412] hover:bg-[#2554E8] text-[#EFECE6] border border-[#151412] shadow-[4px_4px_0px_rgba(37,84,232,0.28)] hover:shadow-[4px_4px_0px_#151412] rounded-none flex items-center justify-center transition-all duration-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer"
        >
          {/* Crisp Unread Pixel Square */}
          {hasUnread && (
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#2554E8] border border-[#EFECE6] group-hover:bg-[#F2B134] transition-colors"
            />
          )}

          <PixelBotSprite size={28} inverted />

          {/* Editorial Hover Tooltip */}
          <span className="hidden sm:flex items-center gap-2 absolute right-full mr-3.5 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#151412] text-[#EFECE6] px-3.5 py-2 border border-[#151412] shadow-[4px_4px_0px_rgba(37,84,232,0.28)] font-mono text-[10px] font-bold uppercase tracking-widest opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
            <span className="w-1.5 h-1.5 bg-[#2554E8]" aria-hidden="true" />
            <span>ASK NEXUS AI</span>
          </span>
        </button>
      )}

      {/* Floating Nexus AI Terminal Window */}
      {isOpen && (
        <div
          id="nexus-chatbot-window"
          data-lenis-prevent="true"
          data-lenis-prevent-wheel="true"
          data-lenis-prevent-touch="true"
          className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2.5rem)] sm:w-[440px] max-w-[460px] h-[590px] max-h-[82vh] bg-[#EFECE6] border border-[#151412] shadow-[8px_8px_0px_rgba(21,20,18,0.18)] rounded-none flex flex-col overflow-hidden overscroll-contain select-text"
          style={{ overscrollBehavior: "contain" }}
        >
          {/* Crisp Top Header */}
          <div className="shrink-0 px-4 py-3.5 bg-[#151412] text-[#EFECE6] border-b border-[#151412] flex items-center justify-between relative">
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 w-2 h-2 bg-[#2554E8]"
            />

            <div className="flex items-center gap-3 pl-1">
              <div className="w-8 h-8 bg-[#EFECE6] border border-[#2554E8] flex items-center justify-center shrink-0">
                <PixelBotSprite size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black uppercase tracking-widest text-white">
                    NEXUS AI
                  </span>
                  <span className="px-1.5 py-0.5 bg-[#2554E8] text-white font-mono text-[9px] font-bold uppercase tracking-wider">
                    DESK
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#EFECE6]/65">
                  <span className="w-1.5 h-1.5 bg-[#2554E8]" aria-hidden="true" />
                  <span>GROWTH ADVISORY TERMINAL</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset Conversation"
                aria-label="Reset conversation"
                className="w-8 h-8 border border-white/10 text-white/65 hover:text-white hover:border-[#2554E8] flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCcw size={13} />
              </button>
              <button
                type="button"
                onClick={handleClose}
                title="Close Chat"
                aria-label="Close Nexus AI"
                className="w-8 h-8 border border-white/10 text-white/65 hover:text-white hover:bg-[#2554E8] hover:border-[#2554E8] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Direct WhatsApp Channel Strip */}
          <div className="shrink-0 px-4 py-2 bg-[#E4DFD5] border-b border-[#151412]/15 flex items-center justify-between font-mono text-[10px]">
            <span className="text-[#151412] font-bold uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#2554E8]" aria-hidden="true" />
              <span>HUMAN ESCALATION</span>
            </span>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2554E8] hover:text-[#151412] font-extrabold uppercase tracking-wider inline-flex items-center gap-1 transition-colors"
            >
              <span>WHATSAPP DESK</span>
              <ArrowUpRight size={12} />
            </a>
          </div>

          {/* Messages Feed */}
          <div
            ref={messagesContainerRef}
            data-lenis-prevent="true"
            data-lenis-prevent-wheel="true"
            data-lenis-prevent-touch="true"
            className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 bg-[#EFECE6] overscroll-contain chat-messages-scroll select-text pointer-events-auto"
            style={{
              overscrollBehavior: "contain",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center gap-1.5 mb-1 font-mono text-[9px] uppercase tracking-wider text-[#282D3B]/65">
                    {!isUser && (
                      <span className="w-1.5 h-1.5 bg-[#2554E8]" aria-hidden="true" />
                    )}
                    <span className={!isUser ? "text-[#151412] font-bold" : ""}>
                      {isUser ? "YOU" : "NEXUS AI"}
                    </span>
                    <span>· {msg.timestamp}</span>
                  </div>

                  {isUser ? (
                    <div className="relative p-3.5 text-xs font-sans max-w-[85%] bg-[#151412] text-[#EFECE6] border border-[#151412]">
                      <span
                        aria-hidden="true"
                        className="absolute top-0 right-0 w-1.5 h-1.5 bg-[#2554E8]"
                      />
                      {msg.content}
                    </div>
                  ) : (
                    <div className="w-full max-w-[96%] bg-[#F4F0EA] border border-[#151412]/25 overflow-hidden">
                      <div className="px-3.5 py-1.5 bg-[#E4DFD5] border-b border-[#151412]/12 flex items-center justify-between font-mono text-[9px]">
                        <span className="font-extrabold tracking-widest text-[#151412]">
                          ADVISORY BRIEF
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(msg.content, msg.id)}
                          className="flex items-center gap-1 text-[#282D3B] hover:text-[#2554E8] transition-colors cursor-pointer font-bold"
                          title="Copy reply text"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check size={10} className="text-[#2554E8]" />
                              <span className="text-[#2554E8]">COPIED</span>
                            </>
                          ) : (
                            <>
                              <Copy size={10} />
                              <span>COPY</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="p-3.5 sm:p-4 bg-[#F4F0EA]">
                        <ChatFormattedReply content={msg.content} />
                      </div>
                    </div>
                  )}

                  {!isUser &&
                    msg.suggestedActions &&
                    msg.suggestedActions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2.5 max-w-[96%]">
                        {msg.suggestedActions.map((action, aIdx) => (
                          <button
                            key={aIdx}
                            type="button"
                            onClick={() => handleSendMessage(action)}
                            className="px-2.5 py-1.5 bg-[#F4F0EA] hover:bg-[#151412] hover:text-[#EFECE6] border border-[#151412]/20 font-mono text-[10px] font-bold text-[#151412] transition-colors text-left cursor-pointer"
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex flex-col items-start space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#2554E8] font-bold">
                  NEXUS AI COMPOSING...
                </span>
                <div className="p-3 bg-[#F4F0EA] border border-[#151412]/20 flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#2554E8] animate-pulse" />
                  <span className="w-2 h-2 bg-[#151412] animate-pulse [animation-delay:0.15s]" />
                  <span className="w-2 h-2 bg-[#2554E8] animate-pulse [animation-delay:0.3s]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="shrink-0 p-3 bg-[#F4F0EA] border-t border-[#151412] flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about services, retainers, websites, AI..."
              disabled={isLoading}
              className="flex-1 px-3.5 py-2.5 bg-[#EFECE6] border border-[#151412]/25 focus:border-[#2554E8] text-xs font-sans font-medium text-[#151412] placeholder:text-[#282D3B]/45 focus:outline-none transition-colors rounded-none"
            />

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 bg-[#151412] hover:bg-[#2554E8] disabled:opacity-35 disabled:hover:bg-[#151412] text-white flex items-center justify-center transition-colors rounded-none shrink-0 cursor-pointer"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
