import { Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { LayoutDashboard, Users, MapPin, Bell, LogOut, Mail, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface Props {
  role: "manager";
  items: NavItem[];
}

export function DashboardLayout({ role, items }: Props) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [logoMenuOpen, setLogoMenuOpen] = useState(false);
  void role;

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("isLoggedIn");
      window.localStorage.removeItem("loginRole");
    }
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen flex bg-muted/30">
      <aside className="w-64 border-r bg-background flex flex-col">
        <div className="h-16 flex items-center gap-2 px-5 border-b relative">
          <button
            onClick={() => setLogoMenuOpen((v) => !v)}
            className="flex items-center gap-2 w-full hover:opacity-80 transition-opacity"
          >
            <div className="size-8 rounded-md grid place-items-center text-primary-foreground bg-primary">
              <LayoutDashboard className="size-4" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold leading-none">Vân Du</p>
              <p className="text-xs text-muted-foreground mt-0.5">Manager Panel</p>
            </div>
            <ChevronDown className={`size-4 text-muted-foreground transition-transform duration-200 ${logoMenuOpen ? "rotate-180" : ""}`} />
          </button>
          {logoMenuOpen && (
            <div className="absolute left-3 right-3 top-[calc(100%+4px)] bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">MG</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Quản lý</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1"><Mail className="size-3" /> manager@vandu.vn</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => { setLogoMenuOpen(false); handleLogout(); }}
                className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut className="size-4" /> Đăng xuất
              </button>
            </div>
          )}
        </div>
        <nav className="p-3 space-y-1 flex-1">
          {items.map((it) => {
            const active = it.to === "/user/manager" ? pathname === it.to : pathname.startsWith(it.to);
            const Icon = it.icon;
            return (
              <Link
                key={it.to}
                to={it.to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                  active
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-4" />
                {it.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

export const managerNav: NavItem[] = [
  { to: "/user/manager", label: "Tổng quan", icon: LayoutDashboard },
  { to: "/user/manager/customers", label: "Khách hàng", icon: Users },
  { to: "/user/manager/tours", label: "Tua du lịch", icon: MapPin },
  { to: "/user/manager/notifications", label: "Thông báo", icon: Bell },
];