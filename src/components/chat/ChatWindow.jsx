import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import ChatBubble from "./ChatBubble.jsx";

export default function ChatWindow({ messages, onSend, disabled }) {
  const [draft, setDraft] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSend(draft.trim());
    setDraft("");
  };

  return (
    <div className="flex flex-col h-full">
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((m, i) => (
          <ChatBubble key={i} {...m} />
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex items-center gap-2 p-3 border-t border-blush bg-white">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message…"
          disabled={disabled}
          className="flex-1 bg-blush/40 rounded-full px-4 py-2.5 text-sm outline-none placeholder:text-ink-soft/60"
        />
        <button
          type="submit"
          disabled={disabled}
          className="w-10 h-10 rounded-full bg-berry text-cream flex items-center justify-center shrink-0 disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
