

"use client";

import { SyntheticEvent, useEffect, useRef, useState } from "react";
import { Bot, Loader2, Send, Sparkles, UserRound } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { sendChatMessage } from "@/lib/actions/chats";
import { cn } from "@/lib/utils";

type ChatMessage = {
    id: string;
    role: "user" | "assistant";
    text: string;
};

const suggestions = [
    "How do I pre-order a harvest?",
    "Where can I see my orders and payments?",
    "How can I sell my harvest as an operator?",
];

export function ChatBox() {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const messagesRef = useRef<HTMLDivElement>(null);
    const idRef = useRef(0);

    const nextId = () => {
        idRef.current += 1;
        return String(idRef.current);
    };

    useEffect(() => {
        const container = messagesRef.current;
        if (!container || messages.length === 0) return;

        // Scroll only inside the chat panel, never the page itself.
        container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    }, [messages, isLoading]);

    const sendMessage = async (text: string) => {
        const message = text.trim();
        if (!message || isLoading) return;

        const userMessage: ChatMessage = { id: nextId(), role: "user", text: message };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setError("");
        setIsLoading(true);

        try {
            const data: { reply?: string } = await sendChatMessage(message);

            const assistantMessage: ChatMessage = {
                id: nextId(),
                role: "assistant",
                text: data?.reply?.trim() || "Sorry, I couldn't generate a response. Please try again.",
            };

            setMessages((prev) => [...prev, assistantMessage]);
        } catch {
            setError("Could not reach the assistant right now. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        void sendMessage(input);
    };

    return (
        <>
            <div className="flex h-[calc(100dvh-13.5rem)] max-h-180 min-h-95 flex-col overflow-hidden rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5">
                {/* Chat header */}
                <div className="flex items-center gap-2.5 border-b border-emerald-100 bg-linear-to-r from-emerald-50/80 to-teal-50/60 px-3.5 py-2.5 sm:gap-3 sm:px-5 sm:py-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-linear-to-br from-emerald-600 to-teal-500 text-white shadow-sm shadow-emerald-500/25 sm:size-10">
                        <Bot className="size-4.5 sm:size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-bold text-stone-900 sm:text-sm">Harvestly Assistant</p>
                        <p className="flex items-center gap-1.5 text-[10px] text-stone-500 sm:text-[11px]">
                            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                            Harvestly guide · AI assistant
                        </p>
                    </div>
                </div>

                {/* Messages */}
                <div
                    ref={messagesRef}
                    className="flex-1 space-y-3.5 overflow-y-auto overscroll-contain bg-stone-50/40 p-3 sm:space-y-4 sm:p-5"
                >
                    {messages.length === 0 ? (
                        <div className="flex min-h-full flex-col items-center justify-center py-3 text-center">
                            <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600 sm:size-14">
                                <Sparkles className="size-6 sm:size-7" aria-hidden="true" />
                            </span>
                            <h2 className="mt-3 text-sm font-bold text-stone-900 sm:mt-4 sm:text-base">
                                How can I help you today?
                            </h2>
                            <p className="mt-1 max-w-sm text-xs leading-relaxed text-stone-500 sm:text-sm">
                                Ask about Harvestly, crops, harvests, or orders. Pick a suggestion to get started.
                            </p>
                            <div className="mt-4 grid w-full max-w-sm gap-2 sm:mt-5 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center">
                                {suggestions.map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        type="button"
                                        onClick={() => void sendMessage(suggestion)}
                                        disabled={isLoading}
                                        className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-left text-xs font-semibold text-emerald-700 shadow-2xs transition-colors hover:border-emerald-300 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-60 sm:text-center"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <>
                            {messages.map((message) => {
                                const isUser = message.role === "user";

                                return (
                                    <div
                                        key={message.id}
                                        className={cn("flex items-end gap-2", isUser && "flex-row-reverse")}
                                    >
                                        <span
                                            className={cn(
                                                "grid size-7 shrink-0 place-items-center rounded-lg sm:size-8",
                                                isUser
                                                    ? "bg-stone-200 text-stone-600"
                                                    : "bg-linear-to-br from-emerald-600 to-teal-500 text-white"
                                            )}
                                        >
                                            {isUser ? (
                                                <UserRound className="size-3.5 sm:size-4" aria-hidden="true" />
                                            ) : (
                                                <Bot className="size-3.5 sm:size-4" aria-hidden="true" />
                                            )}
                                        </span>

                                        {isUser ? (
                                            <p className="max-w-[85%] rounded-2xl rounded-br-md bg-linear-to-br from-emerald-600 to-teal-600 px-3 py-2 text-[13px] leading-relaxed wrap-break-word whitespace-pre-wrap text-white shadow-sm shadow-emerald-600/20 sm:max-w-[80%] sm:px-3.5 sm:py-2.5 sm:text-sm">
                                                {message.text}
                                            </p>
                                        ) : (
                                            <div className="chat-markdown max-w-[88%] min-w-0 rounded-2xl rounded-bl-md border border-emerald-100 bg-emerald-50/70 px-3 py-2 text-stone-700 sm:max-w-[85%] sm:px-3.5 sm:py-2.5">
                                                <ReactMarkdown
                                                    remarkPlugins={[remarkGfm]}
                                                    components={{
                                                        a: ({ href, children }) => (
                                                            <a href={href} target="_blank" rel="noreferrer">
                                                                {children}
                                                            </a>
                                                        ),
                                                    }}
                                                >
                                                    {message.text}
                                                </ReactMarkdown>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            {isLoading && (
                                <div className="flex items-end gap-2">
                                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-linear-to-br from-emerald-600 to-teal-500 text-white sm:size-8">
                                        <Bot className="size-3.5 sm:size-4" aria-hidden="true" />
                                    </span>
                                    <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-emerald-100 bg-emerald-50/70 px-4 py-3">
                                        <span className="size-1.5 animate-bounce rounded-full bg-emerald-500 animation-delay-[-0.3s]" />
                                        <span className="size-1.5 animate-bounce rounded-full bg-emerald-500 animation-delay-[-0.15s]" />
                                        <span className="size-1.5 animate-bounce rounded-full bg-emerald-500" />
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>

                {/* Input */}
                <div className="border-t border-emerald-100 bg-white p-2.5 sm:p-4">
                    {error && (
                        <p className="mb-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                            {error}
                        </p>
                    )}

                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask Harvestly Assistant..."
                            aria-label="Chat message"
                            maxLength={2000}
                            enterKeyHint="send"
                            autoComplete="off"
                            disabled={isLoading}
                            className="h-10 min-w-0 flex-1 rounded-xl border border-stone-200 bg-stone-50/60 px-3 text-sm text-stone-900 transition-colors outline-none placeholder:text-stone-400 focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-100 disabled:opacity-60 sm:h-11 sm:px-3.5"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            aria-label="Send message"
                            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-600 to-teal-500 px-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:from-emerald-500 hover:to-teal-400 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none sm:h-11 sm:px-4"
                        >
                            {isLoading ? (
                                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                            ) : (
                                <Send className="size-4" aria-hidden="true" />
                            )}
                            <span className="hidden sm:inline">Send</span>
                        </button>
                    </form>
                </div>
            </div>

            <p className="mt-6 mb-16 px-2 text-center text-[11px] leading-relaxed text-stone-400">
                Harvestly Assistant can make mistakes. For account or order details, please check your dashboard.
            </p>
        </>
    );
}

