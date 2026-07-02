import Card from "./Card.jsx";

export default function StatCard({ label, value, icon: Icon, trend, accent = "berry" }) {
  const accentClasses = {
    berry: "bg-berry/10 text-berry",
    gold: "bg-gold/20 text-ink",
    success: "bg-success/10 text-success",
  };
  return (
    <Card className="p-5 flex items-start justify-between">
      <div>
        <p className="text-ink-soft text-xs font-medium uppercase tracking-wide">{label}</p>
        <p className="font-display text-2xl font-semibold text-ink mt-1.5">{value}</p>
        {trend && <p className="text-success text-xs font-medium mt-1">{trend}</p>}
      </div>
      {Icon && (
        <div className={`p-2.5 rounded-full ${accentClasses[accent]}`}>
          <Icon size={20} strokeWidth={2} />
        </div>
      )}
    </Card>
  );
}
