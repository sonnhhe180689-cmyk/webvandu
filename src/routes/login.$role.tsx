import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Compass, Heart, Briefcase, Shield, Mail, Lock, User } from "lucide-react";

export const Route = createFileRoute("/login/$role")({
  component: LoginPage,
});

const ROLES: Record<string, { title: string; desc: string; icon: any; from: string; to: string }> = {
  user: {
    title: "Khách hàng",
    desc: "Đăng nhập để khám phá bộ sưu tập độc bản.",
    icon: Heart,
    from: "from-[oklch(0.92_0.13_95)]",
    to: "to-[oklch(0.78_0.16_85)]",
  },
  manager: {
    title: "Quản lý",
    desc: "Đăng nhập để theo dõi đơn hàng và kho.",
    icon: Briefcase,
    from: "from-[oklch(0.85_0.16_90)]",
    to: "to-[oklch(0.7_0.17_75)]",
  },
  admin: {
    title: "Quản trị viên",
    desc: "Đăng nhập để quản lý toàn hệ thống.",
    icon: Shield,
    from: "from-[oklch(0.78_0.17_85)]",
    to: "to-[oklch(0.6_0.15_65)]",
  },
};

function LoginPage() {
  const { role } = useParams({ from: "/login/$role" });
  const navigate = useNavigate();
  const cfg = ROLES[role] ?? ROLES.user;
  const Icon = cfg.icon;
  const [tab, setTab] = useState<"login" | "register">("login");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.localStorage.setItem("isLoggedIn", "true");
      window.localStorage.setItem("loginRole", role ?? "user");
    }
    const target = role === "admin" ? "/user/admin" : role === "manager" ? "/user/manager" : "/user";
    navigate({ to: target });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="max-w-7xl w-full mx-auto px-6 pt-8">
        <Link to="/" className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-500 transition text-sm font-medium">
          <ArrowLeft className="h-4 w-4" /> Về trang chủ
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div
          className="w-full max-w-md rounded-3xl bg-white p-10 border border-amber-200/60"
          style={{ boxShadow: "0 30px 60px -25px oklch(0.7 0.17 75 / 0.35)" }}
        >
          <div className="flex flex-col items-center text-center">
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${cfg.from} ${cfg.to} flex items-center justify-center text-white shadow-[0_12px_30px_-10px_oklch(0.7_0.17_75_/_0.55)]`}>
              <Icon className="h-9 w-9" />
            </div>
            <div className="mt-5 inline-flex items-center gap-2 text-amber-600 text-sm font-medium">
              <Compass className="h-4 w-4" /> Vân Du
            </div>
            <h1 className="mt-2 text-3xl font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>
              {cfg.title}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">{cfg.desc}</p>
          </div>

          <div className="mt-8 relative grid grid-cols-2 rounded-full bg-white border border-amber-200/60 p-1 text-sm font-semibold tracking-wider">
            <button
              onClick={() => setTab("login")}
              className={`relative z-10 py-3 rounded-full transition ${tab === "login" ? "bg-white text-amber-600 shadow" : "text-amber-600/70"}`}
            >
              ĐĂNG NHẬP
            </button>
            <button
              onClick={() => setTab("register")}
              className={`relative z-10 py-3 rounded-full transition ${tab === "register" ? "bg-white text-amber-600 shadow" : "text-amber-600/70"}`}
            >
              ĐĂNG KÝ
            </button>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            {tab === "register" && <Field icon={User} type="text" placeholder="Họ và tên" />}
            <Field icon={Mail} type="email" placeholder="Email" />
            <Field icon={Lock} type="password" placeholder="Mật khẩu" />
            {tab === "register" && <Field icon={Lock} type="password" placeholder="Xác nhận mật khẩu" />}

            {tab === "login" && (
              <div className="text-right">
                <a href="#" className="text-sm text-amber-500 hover:text-amber-600 transition">
                  Quên mật khẩu?
                </a>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-full py-4 text-white font-semibold tracking-wider text-sm bg-gradient-to-r from-amber-400 to-amber-600 hover:opacity-95 transition shadow-[0_15px_35px_-12px_oklch(0.7_0.17_75_/_0.5)]"
            >
              {tab === "login" ? "ĐĂNG NHẬP" : "ĐĂNG KÝ"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {tab === "login" ? (
              <>
                Chưa có tài khoản?{" "}
                <button onClick={() => setTab("register")} className="text-amber-500 font-medium hover:text-amber-600">
                  Đăng ký ngay
                </button>
              </>
            ) : (
              <>
                Đã có tài khoản?{" "}
                <button onClick={() => setTab("login")} className="text-amber-500 font-medium hover:text-amber-600">
                  Đăng nhập
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, type, placeholder }: { icon: any; type: string; placeholder: string }) {
  return (
    <div className="relative">
      <Icon className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-500" />
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-full border border-amber-200 bg-white pl-12 pr-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-300/30 transition"
      />
    </div>
  );
}
