export default function ChatBubble({ from, text, time }) {
  const isAi = from === "ai";
  return (
    <div className={`flex ${isAi ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-line leading-relaxed ${
          isAi
            ? "bg-white border border-blush text-ink rounded-bl-sm"
            : "bg-berry text-cream rounded-br-sm"
        }`}
      >
        {text}
        <div className={`text-[10px] mt-1.5 ${isAi ? "text-ink-soft" : "text-cream/60"}`}>
          {time}
        </div>
      </div>
    </div>
  );
}
