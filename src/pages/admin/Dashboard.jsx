import { useEffect, useState } from "react";
import { ShoppingBag, Wallet, MessagesSquare, TrendingUp, MessageCircle, Brain, Package, CheckCircle2 } from "lucide-react";
import AdminLayout from "../../components/layout/AdminLayout.jsx";
import Card from "../../components/ui/Card.jsx";
import StatCard from "../../components/ui/StatCard.jsx";
import SalesTrendChart from "../../components/charts/SalesTrendChart.jsx";
import IntentBreakdownChart from "../../components/charts/IntentBreakdownChart.jsx";
import OrderStatusChart from "../../components/charts/OrderStatusChart.jsx";
import {
  getDashboardStats,
  getSalesTrend,
  getIntentBreakdown,
  getOrderStatusBreakdown,
} from "../../api/analytics.js";

const FUNNEL_STEPS = [
  { label: "Message received", icon: MessageCircle },
  { label: "Intent detected", icon: Brain },
  { label: "Product recommended", icon: Package },
  { label: "Order placed", icon: CheckCircle2 },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [salesTrend, setSalesTrend] = useState([]);
  const [intents, setIntents] = useState([]);
  const [orderStatus, setOrderStatus] = useState([]);

  useEffect(() => {
    getDashboardStats().then(setStats);
    getSalesTrend().then(setSalesTrend);
    getIntentBreakdown().then(setIntents);
    getOrderStatusBreakdown().then(setOrderStatus);
  }, []);

  return (
    <AdminLayout title="Dashboard" subtitle="Live snapshot of your AI sales assistant">
      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Orders"
          value={stats?.totalOrders ?? "—"}
          icon={ShoppingBag}
          trend="+12% this week"
          accent="berry"
        />
        <StatCard
          label="Total Revenue"
          value={stats ? `Rs ${stats.totalRevenue.toLocaleString()}` : "—"}
          icon={Wallet}
          trend="+8.4% this week"
          accent="gold"
        />
        <StatCard
          label="Active Conversations"
          value={stats?.activeConversations ?? "—"}
          icon={MessagesSquare}
          accent="berry"
        />
        <StatCard
          label="Conversion Rate"
          value={stats ? `${(stats.conversionRate * 100).toFixed(1)}%` : "—"}
          icon={TrendingUp}
          trend="+2.1pt this week"
          accent="success"
        />
      </div>

      {/* Signature element: AI conversation-to-order funnel */}
      <Card className="p-6 mb-6">
        <h3 className="font-display text-base font-semibold text-ink mb-5">
          AI conversation funnel
        </h3>
        <div className="flex items-center">
          {FUNNEL_STEPS.map((step, i) => (
            <div key={step.label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center text-center gap-2 w-28">
                <div className="w-11 h-11 rounded-full bg-berry/10 text-berry flex items-center justify-center">
                  <step.icon size={19} />
                </div>
                <p className="text-xs font-medium text-ink-soft leading-tight">{step.label}</p>
              </div>
              {i < FUNNEL_STEPS.length - 1 && (
                <div className="flex-1 h-px bg-gradient-to-r from-berry/40 to-blush mx-2" />
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <h3 className="font-display text-base font-semibold text-ink mb-4">
            Revenue this week
          </h3>
          <SalesTrendChart data={salesTrend} />
        </Card>
        <Card className="p-6">
          <h3 className="font-display text-base font-semibold text-ink mb-4">
            Detected intents
          </h3>
          <IntentBreakdownChart data={intents} />
        </Card>
        <Card className="p-6 lg:col-span-3">
          <h3 className="font-display text-base font-semibold text-ink mb-4">
            Orders by status
          </h3>
          <OrderStatusChart data={orderStatus} />
        </Card>
      </div>
    </AdminLayout>
  );
}
