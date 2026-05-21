import { Link, useNavigate } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { Menu, X, User, LogOut, ChevronDown, Mail } from "lucide-react";

const nav = [
  { to: "/user/", label: "Trang chủ" },
  { to: "/user/hanh-trinh", label: "Hành trình" },
  { to: "/user/huong-dan", label: "Hướng dẫn" },
  { to: "/user/cau-chuyen", label: "Câu chuyện Vân Du" },
  { to: "/user/lien-he", label: "Liên hệ" },
] as const;

function ProfileModal({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("isLoggedIn");
      window.localStorage.removeItem("loginRole");
    }
    onClose();
    navigate({ to: "/" });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-[340px] mx-4 p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
          <X className="w-5 h-5" />
        </button>
        <h2 className="font-display text-2xl text-gray-900 mb-6">Hồ Sơ Khách Hàng</h2>
        <div className="flex flex-col items-center mb-6">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
            style={{
              background: "radial-gradient(circle at 35% 35%, #ffe066, #c8960c)",
              boxShadow: "0 0 0 6px rgba(200,150,12,0.15), 0 0 24px 8px rgba(200,150,12,0.35)",
            }}
          >
            <User className="w-10 h-10" style={{ color: "#7a5500" }} />
          </div>
          <p className="font-display text-xl text-gray-900">Khách Hàng Vân Du</p>
          <p className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
            <Mail className="w-3.5 h-3.5" />
            khachhang@vandu.vn
          </p>
        </div>
        <div className="border border-gray-200 rounded-lg px-4 py-3 mb-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-1">Thành viên</p>
          <p className="text-sm text-gray-800">Khách hàng thân thiết Vân Du</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 border border-gray-200 rounded-lg py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Đăng xuất
        </button>
      </div>
    </div>
  );
}

export function Header() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLogoutFromHeader = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("isLoggedIn");
      window.localStorage.removeItem("loginRole");
    }
    navigate({ to: "/" });
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-primary/95 backdrop-blur-md shadow-lg" : ""}`}>
        <div className="container mx-auto px-6 lg:px-10 h-20 flex items-center justify-between text-primary-foreground">
          <Link to="/user/" className="font-display text-2xl tracking-wide">
            Vân Du
            <span className="block text-[10px] uppercase tracking-[0.35em] text-gold mt-0.5">Northern Local Experience</span>
          </Link>
          <nav className="hidden md:flex items-center gap-10 text-sm">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="hover:text-gold transition-colors"
                activeProps={{ className: "text-gold" }}
                activeOptions={{ exact: n.to === "/user/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-primary-foreground/40 rounded-full text-sm hover:bg-primary-foreground/10 transition-colors"
            >
              <User className="w-4 h-4" />
              Tài khoản
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-primary/95 backdrop-blur-sm border border-primary-foreground/20 rounded-xl shadow-xl overflow-hidden">
                <button
                  onClick={() => { setDropdownOpen(false); setProfileOpen(true); }}
                  className="w-full flex items-center gap-3 px-5 py-3.5 text-sm text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
                >
                  <User className="w-4 h-4 text-gold" />
                  Hồ sơ khách hàng
                </button>
                <div className="border-t border-primary-foreground/10" />
                <button
                  onClick={() => { setDropdownOpen(false); handleLogoutFromHeader(); }}
                  className="w-full flex items-center gap-3 px-5 py-3.5 text-sm text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
                >
                  <LogOut className="w-4 h-4 text-gold" />
                  Đăng xuất
                </button>
              </div>
            )}
          </div>

          <button onClick={() => setOpen((v) => !v)} className="md:hidden">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="md:hidden bg-primary text-primary-foreground px-6 py-6 space-y-4">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block">
                {n.label}
              </Link>
            ))}
            <div className="border-t border-primary-foreground/20 pt-4 space-y-4">
              <button onClick={() => { setOpen(false); setProfileOpen(true); }} className="flex items-center gap-3 text-sm">
                <User className="w-4 h-4 text-gold" /> Hồ sơ khách hàng
              </button>
              <button onClick={() => { setOpen(false); handleLogoutFromHeader(); }} className="flex items-center gap-3 text-sm">
                <LogOut className="w-4 h-4 text-gold" /> Đăng xuất
              </button>
            </div>
          </div>
        )}
      </header>

      {profileOpen && <ProfileModal onClose={() => setProfileOpen(false)} />}
    </>
  );
}
