const TONE_MAP = {
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  error: "bg-error/10 text-error",
  berry: "bg-berry/10 text-berry",
  gold: "bg-gold/20 text-ink",
  neutral: "bg-ink/5 text-ink-soft",
};

// Maps common domain values to a visual tone automatically.
const AUTO_TONE = {
  Delivered: "success",
  Shipped: "berry",
  Processing: "warning",
  Pending: "neutral",
  Paid: "success",
  "Happy Customer": "success",
  "Interested Buyer": "berry",
  "Frustrated Customer": "warning",
  "Angry Customer": "error",
  Complaint: "error",
};

export default function Badge({ children, tone }) {
  const resolvedTone = tone || AUTO_TONE[children] || "neutral";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium font-body whitespace-nowrap ${TONE_MAP[resolvedTone]}`}
    >
      {children}
    </span>
  );
}
