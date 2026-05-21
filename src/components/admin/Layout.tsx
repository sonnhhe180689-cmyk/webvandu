import { Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Users,
  MapPin,
  Bell,
  ShieldCheck,
  Settings,
  Activity,
  Search,
  LogOut,
  X,
  Mail,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/mock-store";
import { useState } from "react";

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const adminNav: NavItem[] = [
  { to: "/user/admin", label: "Tổng quan", icon: LayoutDashboard },
  { to: "/user/admin/tours", label: "Duyệt tua", icon: ShieldCheck },
  { to: "/user/admin/managers", label: "Quản lý nhân viên", icon: Users },
  { to: "/user/admin/customers", label: "Khách hàng", icon: Users },
  { to: "/user/admin/notifications", label: "Thông báo", icon: Bell },
  { to: "/user/admin/activity", label: "Nhật ký hoạt động", icon: Activity },
  { to: "/user/admin/settings", label: "Cài đặt hệ thống", icon: Settings },
];

export function AdminLayout() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const pending = useStore((s) => s.tours.filter((t) => t.status === "pending").length);
  const [logoMenuOpen, setLogoMenuOpen] = useState(false);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("isLoggedIn");
      window.localStorage.removeItem("loginRole");
    }
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen flex bg-muted/30">
      <aside className="w-64 border-r bg-background flex flex-col sticky top-0 h-screen">
        <div className="h-16 flex items-center gap-2 px-5 border-b relative">
          <button
            onClick={() => setLogoMenuOpen((v) => !v)}
            className="flex items-center gap-2 w-full hover:opacity-80 transition-opacity"
          >
            <div className="size-9 rounded-lg grid place-items-center text-primary-foreground bg-gradient-to-br from-primary to-primary/70">
              <ShieldCheck className="size-5" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold leading-none">Vân Du</p>
              <p className="text-xs text-muted-foreground mt-0.5">Admin Console</p>
            </div>
            <ChevronDown className={`size-4 text-muted-foreground transition-transform duration-200 ${logoMenuOpen ? "rotate-180" : ""}`} />
          </button>
          {logoMenuOpen && (
            <div className="absolute left-3 right-3 top-[calc(100%+4px)] bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold text-sm">AD</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Quản trị viên</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1"><Mail className="size-3" /> admin@vandu.vn</p>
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
        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          {adminNav.map((it) => {
            const active = pathname === it.to || (it.to !== "/user/admin" && pathname.startsWith(it.to));
            const Icon = it.icon;
            const badge = it.to === "/admin/tours" && pending > 0 ? pending : null;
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
                <span className="flex-1">{it.label}</span>
                {badge && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-500 text-white">
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t text-xs text-muted-foreground">
          v1.0 · © Vân Du
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b bg-background/80 backdrop-blur sticky top-0 z-10 flex items-center gap-3 px-6">
          <div className="relative flex-1 max-w-md">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Tìm tua, khách hàng, manager…" className="pl-9 h-9 rounded-full bg-muted/50 border-transparent" />
          </div>
          <Button variant="ghost" size="icon" asChild>
            <Link to="/user/admin/notifications">
              <Bell className="size-5" />
            </Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-muted">
                <Avatar className="size-8">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">AD</AvatarFallback>
                </Avatar>
                <div className="text-left hidden md:block">
                  <p className="text-sm font-medium leading-none">Admin</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">admin@vandu.vn</p>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Tài khoản Admin</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/user/admin/settings">
                  <Settings className="size-4 mr-2" /> Cài đặt
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive" onClick={handleLogout}>
                <LogOut className="size-4 mr-2" /> Đăng xuất
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
