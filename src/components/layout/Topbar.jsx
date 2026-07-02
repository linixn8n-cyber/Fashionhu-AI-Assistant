import { Search, Bell } from "lucide-react";
import { Link } from "react-router-dom";

export default function Topbar({ title, subtitle }) {
  return (
    <header className="flex items-center justify-between px-8 py-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">{title}</h1>
        {subtitle && <p className="text-ink-soft text-sm mt-1">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 bg-white border border-blush rounded-full px-4 py-2 w-64">
          <Search size={16} className="text-ink-soft" />
          <input
            placeholder="Search orders, products..."
            className="bg-transparent text-sm outline-none w-full placeholder:text-ink-soft/60"
          />
        </div>
        <button className="p-2.5 rounded-full bg-white border border-blush text-ink-soft hover:bg-blush">
          <Bell size={18} />
        </button>
        <Link
          to="/chat"
          className="hidden sm:inline-flex text-xs font-medium text-berry border border-berry rounded-full px-3 py-2 hover:bg-blush"
        >
          View customer chat demo
        </Link>
        <div className="w-9 h-9 rounded-full bg-berry text-cream flex items-center justify-center font-display text-sm font-semibold">
          A
        </div>
      </div>
    </header>
  );
}
