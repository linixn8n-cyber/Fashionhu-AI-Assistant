import { useEffect, useState } from "react";
import { Instagram, MessageCircle } from "lucide-react";
import AdminLayout from "../../components/layout/AdminLayout.jsx";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import ChatBubble from "../../components/chat/ChatBubble.jsx";
import { getConversations } from "../../api/conversations.js";

export default function Conversations() {
  const [conversations, setConversations] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    getConversations().then((data) => {
      setConversations(data);
      if (data.length) setSelectedId(data[0].id);
    });
  }, []);

  const selected = conversations.find((c) => c.id === selectedId);

  return (
    <AdminLayout title="Conversations" subtitle="Instagram DM & WhatsApp threads the AI is handling">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* List */}
        <Card className="lg:col-span-1 p-2 h-[640px] overflow-y-auto">
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedId(c.id)}
              className={`w-full text-left p-3 rounded-xl mb-1 transition-colors ${
                selectedId === c.id ? "bg-blush" : "hover:bg-blush/50"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  {c.channel === "Instagram" ? (
                    <Instagram size={13} className="text-berry" />
                  ) : (
                    <MessageCircle size={13} className="text-success" />
                  )}
                  <p className="font-medium text-sm">{c.customerName}</p>
                </div>
                <span className="text-[11px] text-ink-soft">{c.updatedAt.split(" ")[1] || ""}</span>
              </div>
              <p className="text-xs text-ink-soft truncate">{c.lastMessage}</p>
              <div className="flex gap-1.5 mt-2">
                <Badge tone="berry">{c.intent}</Badge>
                <Badge>{c.sentiment}</Badge>
              </div>
            </button>
          ))}
        </Card>

        {/* Thread */}
        <Card className="lg:col-span-2 h-[640px] flex flex-col overflow-hidden">
          {selected ? (
            <>
              <div className="px-5 py-4 border-b border-blush flex items-center justify-between">
                <div>
                  <p className="font-display font-medium text-ink">{selected.customerName}</p>
                  <p className="text-xs text-ink-soft">
                    {selected.channel} · {selected.handle}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <Badge tone="berry">{selected.intent}</Badge>
                  <Badge>{selected.sentiment}</Badge>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 bg-cream/60">
                {selected.messages.map((m, i) => (
                  <ChatBubble key={i} {...m} />
                ))}
              </div>
            </>
          ) : (
            <p className="text-ink-soft text-sm p-6">Select a conversation to view the thread.</p>
          )}
        </Card>
      </div>
    </AdminLayout>
  );
}
