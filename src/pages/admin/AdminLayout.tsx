import { useEffect, useState } from "react";
import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { LayoutDashboard, Package, ShoppingCart, Users, LogOut, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AdminLayout() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const check = async (userId: string | null) => {
      if (!userId) {
        if (mounted) {
          setLoading(false);
          navigate({ to: "/user/auth" });
        }
        return;
      }
      const { data } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .maybeSingle();
      if (!mounted) return;
      setIsAdmin(!!data);
      setLoading(false);
    };

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
      check(session?.user?.id ?? null);
    });

    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user?.email ?? null);
      check(data.session?.user?.id ?? null);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Đã đăng xuất");
    navigate({ to: "/" });
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Đang tải...</div>;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-2xl font-display font-semibold">Không có quyền truy cập</h1>
        <p className="text-muted-foreground max-w-md">
          Tài khoản của bạn ({email}) chưa được cấp quyền admin. Liên hệ quản trị viên hoặc cấp
          quyền trong cơ sở dữ liệu.
        </p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate({ to: "/user" })}>
            Về trang chủ
          </Button>
          <Button onClick={handleLogout}>Đăng xuất</Button>
        </div>
      </div>
    );
  }

  const links = [
    { to: "/user/admin", label: "Tổng quan", icon: LayoutDashboard, end: true },
    { to: "/user/admin/products", label: "Sản phẩm", icon: Package },
    { to: "/user/admin/orders", label: "Đơn hàng", icon: ShoppingCart },
    { to: "/user/admin/users", label: "Người dùng", icon: Users },
  ];

  return (
    <div className="min-h-screen flex w-full bg-muted/30">
      <aside className="w-64 bg-card border-r flex flex-col">
        <div className="p-6 border-b">
          <h2 className="font-display text-xl font-bold text-primary">Admin Panel</h2>
          <p className="text-xs text-muted-foreground mt-1 truncate">{email}</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {links.map((l) => {
            const isActive = l.end ? pathname === l.to : pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"
                }`}
              >
                <l.icon className="h-4 w-4" />
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t space-y-1">
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={() => navigate({ to: "/user" })}
          >
            <Home className="h-4 w-4 mr-2" /> Về trang chủ
          </Button>
          <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" /> Đăng xuất
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
