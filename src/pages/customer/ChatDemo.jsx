import { useEffect, useState } from "react";
import { Instagram, MessageCircle, Sparkles } from "lucide-react";
import ChatWindow from "../../components/chat/ChatWindow.jsx";
import { getConversations, getMessages, sendMessage } from "../../api/conversations.js";

export default function ChatDemo() {
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [channel, setChannel] = useState("Instagram");

  useEffect(() => {
    getConversations().then((data) => {
      setConversations(data);
      if (data.length) setActiveId(data[0].id);
    });
  }, []);

  useEffect(() => {
    if (activeId) getMessages(activeId).then(setMessages);
  }, [activeId]);

  const handleSend = async (text) => {
    setMessages((prev) => [...prev, { from: "customer", text, time: "now" }]);
    const updated = await sendMessage(activeId, text);
    if (updated) setMessages(updated);
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-5">
          <Sparkles size={16} className="text-gold" />
          <p className="text-cream/70 text-xs font-medium tracking-wide uppercase">
            Customer-facing demo
          </p>
        </div>

        <div className="bg-cream rounded-xl2 shadow-soft overflow-hidden">
          {/* Fake phone header */}
          <div className="bg-berry text-cream px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center text-ink font-display font-semibold">
                F
              </div>
              <div>
                <p className="font-display font-medium leading-none">FashionHub</p>
                <p className="text-cream/70 text-[11px] mt-0.5">Typically replies instantly</p>
              </div>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => setChannel("Instagram")}
                className={`p-1.5 rounded-full ${channel === "Instagram" ? "bg-white/20" : ""}`}
              >
                <Instagram size={16} />
              </button>
              <button
                onClick={() => setChannel("WhatsApp")}
                className={`p-1.5 rounded-full ${channel === "WhatsApp" ? "bg-white/20" : ""}`}
              >
                <MessageCircle size={16} />
              </button>
            </div>
          </div>

          <div className="h-[520px]">
            <ChatWindow messages={messages} onSend={handleSend} disabled={!activeId} />
          </div>
        </div>

        <p className="text-center text-cream/40 text-xs mt-4">
          Try: "I need a black dress for Eid" or "What sizes do you have?"
        </p>
      </div>
    </div>
  );
}
