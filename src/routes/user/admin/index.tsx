import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, StatusBadge } from "@/components/admin/PageHeader";
import { useStore } from "@/lib/mock-store";
import { Card } from "@/components/ui/card";
import { Users, MapPin, Bell, Clock, TrendingUp, DollarSign, ShieldCheck, UserCog } from "lucide-react";
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export const Route = createFileRoute("/user/admin/")({
  component: Dashboard,
});

function Dashboard() {
  const { customers, tours, notifications, managers, logs } = useStore();
  const pending = tours.filter((t) => t.status === "pending").length;
  const approved = tours.filter((t) => t.status === "approved").length;
  const rejected = tours.filter((t) => t.status === "rejected").length;
  const draft = tours.filter((t) => t.status === "draft").length;
  const totalRevenue = tours.reduce((s, t) => s + (t.revenue ?? 0), 0);
  const totalBookings = tours.reduce((s, t) => s + (t.bookings ?? 0), 0);

  const stats = [
    { label: "Doanh thu", value: `${(totalRevenue / 1_000_000).toFixed(1)}M₫`, icon: DollarSign, trend: "+12.4%", color: "text-emerald-600", to: "/user/admin/tours" as const },
    { label: "Booking", value: totalBookings, icon: TrendingUp, trend: "+8.1%", color: "text-blue-600", to: "/user/admin/tours" as const },
    { label: "Khách hàng", value: customers.length, icon: Users, trend: "+3", color: "text-violet-600", to: "/user/admin/customers" as const },
    { label: "Chờ duyệt", value: pending, icon: Clock, trend: pending > 0 ? "cần xử lý" : "ổn", color: "text-amber-600", to: "/user/admin/tours" as const },
  ];

  const quick = [
    { label: "Tổng tua", value: tours.length, icon: MapPin, to: "/user/admin/tours" as const },
    { label: "Manager", value: managers.length, icon: UserCog, to: "/user/admin/managers" as const },
    { label: "Thông báo", value: notifications.length, icon: Bell, to: "/user/admin/notifications" as const },
    { label: "Đã duyệt", value: approved, icon: ShieldCheck, to: "/user/admin/tours" as const },
  ];

  const revenueData = tours
    .filter((t) => (t.bookings ?? 0) > 0)
    .map((t) => ({ name: t.name.split(" ").slice(0, 2).join(" "), revenue: Math.round((t.revenue ?? 0) / 1_000_000) }));

  const statusData = [
    { name: "Đã duyệt", value: approved, color: "#10b981" },
    { name: "Chờ duyệt", value: pending, color: "#f59e0b" },
    { name: "Nháp", value: draft, color: "#94a3b8" },
    { name: "Từ chối", value: rejected, color: "#ef4444" },
  ].filter((s) => s.value > 0);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <PageHeader title="Bảng điều khiển Admin" description="Tổng quan toàn hệ thống Vân Du: doanh thu, tua, manager và khách hàng." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="block group">
            <Card className="p-5 transition-all group-hover:border-primary group-hover:shadow-md group-hover:-translate-y-0.5 cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{s.label}</p>
                  <p className="text-2xl font-semibold mt-2">{s.value}</p>
                  <p className={`text-xs mt-1 ${s.color}`}>{s.trend}</p>
                </div>
                <s.icon className={`size-8 ${s.color} opacity-70`} />
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Doanh thu theo tua (triệu ₫)</h2>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip
                  contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }}
                />
                <Bar dataKey="revenue" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold mb-4">Trạng thái tua</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {statusData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {statusData.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: s.color }} /> {s.name}</span>
                <span className="font-medium">{s.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {quick.map((q) => (
          <Link key={q.label} to={q.to} className="block group">
            <Card className="p-5 transition-all group-hover:border-primary group-hover:shadow-md group-hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{q.label}</p>
                  <p className="text-2xl font-semibold mt-2">{q.value}</p>
                </div>
                <q.icon className="size-7 text-muted-foreground/40 group-hover:text-primary transition-colors" />
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Tua cần duyệt</h2>
            <Link to="/admin/tours" className="text-xs text-primary hover:underline">Xem tất cả →</Link>
          </div>
          <div className="space-y-3">
            {tours.filter((t) => t.status === "pending").slice(0, 5).map((t) => (
              <div key={t.id} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="font-medium text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.destination} · bởi {t.updatedBy}</p>
                </div>
                <StatusBadge status={t.status} />
              </div>
            ))}
            {pending === 0 && <p className="text-sm text-muted-foreground">Không có tua chờ duyệt.</p>}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Hoạt động gần đây</h2>
            <Link to="/admin/activity" className="text-xs text-primary hover:underline">Xem tất cả →</Link>
          </div>
          <div className="space-y-3">
            {logs.slice(0, 5).map((l) => (
              <div key={l.id} className="flex items-start justify-between py-2 border-b last:border-0 text-sm">
                <div>
                  <p className="font-medium">{l.action}</p>
                  <p className="text-xs text-muted-foreground">{l.actor} · {l.target}</p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">{l.at.split(" ")[1]}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
