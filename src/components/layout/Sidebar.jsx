import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  PackageCheck,
  MessagesSquare,
  Sparkles,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: ShoppingBag },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/orders", label: "Orders", icon: PackageCheck },
  { to: "/admin/conversations", label: "Conversations", icon: MessagesSquare },
];

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 bg-ink text-cream flex flex-col h-screen sticky top-0">
      <div className="flex items-center gap-2 px-6 py-6">
        <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center">
          <Sparkles size={18} className="text-ink" />
        </div>
        <div>
          <p className="font-display font-semibold text-lg leading-none">FashionHub</p>
          <p className="text-cream/50 text-[11px] mt-0.5">AI Sales Assistant</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-full text-sm font-medium transition-colors ${
                isActive ? "bg-berry text-cream" : "text-cream/70 hover:bg-white/5 hover:text-cream"
              }`
            }
          >
            <Icon size={18} strokeWidth={2} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-6 py-5 border-t border-white/10">
        <p className="text-cream/40 text-[11px] leading-relaxed">
          Connected to backend:{" "}
          <span className="text-gold font-medium">mock mode</span>
        </p>
      </div>
    </aside>
  );
}
