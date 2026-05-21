import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Package, ShoppingCart, Users, DollarSign } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0, revenue: 0 });

  useEffect(() => {
    (async () => {
      const [p, o, u, rev] = await Promise.all([
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("orders").select("*", { count: "exact", head: true }),
        supabase.from("profiles").select("*", { count: "exact", head: true }),
        supabase.from("orders").select("total").eq("status", "completed"),
      ]);
      const revenue = (rev.data ?? []).reduce((s: number, r: any) => s + Number(r.total || 0), 0);
      setStats({
        products: p.count ?? 0,
        orders: o.count ?? 0,
        users: u.count ?? 0,
        revenue,
      });
    })();
  }, []);

  const cards = [
    { label: "Sản phẩm", value: stats.products, icon: Package, color: "text-blue-600" },
    { label: "Đơn hàng", value: stats.orders, icon: ShoppingCart, color: "text-amber-600" },
    { label: "Người dùng", value: stats.users, icon: Users, color: "text-purple-600" },
    {
      label: "Doanh thu",
      value: stats.revenue.toLocaleString("vi-VN") + " ₫",
      icon: DollarSign,
      color: "text-green-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Tổng quan</h1>
        <p className="text-muted-foreground">Bảng điều khiển quản trị</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <Card key={c.label} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{c.label}</p>
                <p className="text-2xl font-bold mt-1">{c.value}</p>
              </div>
              <c.icon className={`h-8 w-8 ${c.color}`} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
