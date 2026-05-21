import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, StatusBadge } from "@/components/manager/PageHeader";
import { useStore } from "@/lib/mock-store";
import { Card } from "@/components/ui/card";
import { Users, MapPin, Bell, Clock } from "lucide-react";

export const Route = createFileRoute("/user/manager/")({
  component: Dashboard,
});

function Dashboard() {
  const { customers, tours, notifications } = useStore();
  const pending = tours.filter((t) => t.status === "pending").length;

  const stats = [
    { label: "Khách hàng", value: customers.length, icon: Users, to: "/user/manager/customers" as const },
    { label: "Tua du lịch", value: tours.length, icon: MapPin, to: "/user/manager/tours" as const },
    { label: "Chờ duyệt", value: pending, icon: Clock, to: "/user/manager/tours" as const },
    { label: "Thông báo", value: notifications.length, icon: Bell, to: "/user/manager/notifications" as const },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <PageHeader title="Tổng quan" description="Tóm tắt hoạt động hệ thống quản lý tua du lịch." />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="block group">
            <Card className="p-5 transition-all group-hover:border-primary group-hover:shadow-md group-hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{s.label}</p>
                  <p className="text-3xl font-semibold mt-2">{s.value}</p>
                </div>
                <s.icon className="size-8 text-muted-foreground/40 group-hover:text-primary transition-colors" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
      <Card className="p-6">
        <h2 className="font-semibold mb-4">Tua gần đây</h2>
        <div className="space-y-3">
          {tours.slice(0, 5).map((t) => (
            <div key={t.id} className="flex items-center justify-between py-2 border-b last:border-0">
              <div>
                <p className="font-medium text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.destination} · {t.duration}</p>
              </div>
              <StatusBadge status={t.status} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}