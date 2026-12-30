import { Sparkles } from "lucide-react";
import { ChatBox } from "./_components/chat-box";

const ChatPage = () => {
    return (
        <section className="mx-auto w-full max-w-4xl px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
            {/* Eyebrow */}
            <div className="mb-2 sm:mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-emerald-700 uppercase sm:text-[11px]">
                    <Sparkles className="size-3 sm:size-3.5" aria-hidden="true" />
                    Harvestly AI
                </span>
            </div>

            {/* Header */}
            <div className="pb-4 sm:pb-6">
                <h1 className="text-lg font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                    Chat Assistant
                </h1>
                <p className="mt-0.5 text-xs text-stone-500 sm:mt-1 sm:text-sm">
                    Ask anything about Harvestly, crops, harvests, or orders.
                </p>
            </div>

            <ChatBox />
        </section>
    );
};

export default ChatPage;
