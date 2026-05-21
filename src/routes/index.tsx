import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Heart, Briefcase, Shield, MapPin, Phone, Mail, Clock, Facebook, Instagram, Music2, Star, Users, ArrowUpRight, Compass } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const HERO = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80";
const T1 = "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=80";
const T2 = "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=900&q=80";
const T3 = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80";
const INTERIOR = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80";

function Nav() {
  return (
    <header className="absolute top-0 inset-x-0 z-20">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#" className="flex flex-col leading-none text-white">
          <span className="font-semibold text-2xl" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>Vân Du</span>
          <span className="mt-1 text-[10px] tracking-[0.3em] uppercase text-amber-400">Northern Local Experience</span>
        </a>
        <a href="#roles" className="inline-flex items-center gap-2 rounded-full bg-white text-foreground px-5 py-2 text-sm font-medium hover:bg-white/90 transition" style={{ boxShadow: "var(--shadow-card)" }}>
          Đặt tour <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function Tour({ img, name, location, price, duration, category }: { img: string; name: string; location: string; price: string; duration: string; category: string }) {
  return (
    <div className="group flex flex-col">
      <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-neutral-200">
        <img src={img} alt={name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <span className="absolute top-5 left-5 inline-flex items-center rounded-full bg-black/40 backdrop-blur-sm text-white text-[11px] tracking-[0.25em] uppercase px-4 py-1.5 border border-white/20">
          {category}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/75 via-black/25 to-transparent">
          <div className="text-[11px] tracking-[0.3em] uppercase text-amber-300/95 font-medium">
            {location} · {duration}
          </div>
          <h3 className="mt-3 text-2xl text-white font-medium" style={{ fontFamily: '"Playfair Display", "DM Serif Display", Georgia, serif', lineHeight: 1.15 }}>
            {name}
          </h3>
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between px-1">
        <div>
          <div className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground">Từ</div>
          <div className="mt-1 text-xl text-foreground font-light tracking-tight">{price}</div>
        </div>
        <a href="#roles" className="inline-flex items-center gap-1.5 text-sm text-amber-600 hover:text-amber-700 transition-colors group/link">
          Khám phá <ArrowUpRight className="h-4 w-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}

function RoleCard({ href, icon, title, desc, from, to }: any) {
  const Icon = icon;
  return (
    <Link to={href} style={{ boxShadow: "0 10px 40px -15px oklch(0.55 0.12 195 / 0.25)" }} className="group relative rounded-2xl bg-white p-8 hover:-translate-y-2 transition-all duration-500 border border-[var(--tiffany-light)]/40">
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${from} ${to} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-[0_8px_20px_-8px_oklch(0.55_0.12_195_/_0.5)]`}>
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="text-2xl text-amber-500 font-semibold">{title}</h3>
      <p className="mt-3 text-muted-foreground leading-relaxed">{desc}</p>
      <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-amber-500 group-hover:gap-3 transition-all">
        Đăng nhập <ArrowRight className="h-4 w-4" />
      </div>
    </Link>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />

      {/* HERO */}
      <section className="relative h-[92vh] min-h-[640px] overflow-hidden">
        <img src={HERO} alt="Hành trình khám phá Vân Du" width={1600} height={1200} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase mb-6 text-white/90">
              <Compass className="h-4 w-4" /> Khám phá · Trải nghiệm · Kết nối
            </span>
            <h1
              className="text-6xl md:text-8xl font-bold mb-6 text-white tracking-tight font-sans"
              style={{
                lineHeight: 1.1,
                textShadow: "0 2px 18px oklch(0 0 0 / 0.45), 0 1px 2px oklch(0 0 0 / 0.5)",
              }}
            >
              Thế giới đang<br />chờ bạn
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-xl mb-10 font-light" style={{ textShadow: "0 1px 8px oklch(0 0 0 / 0.4)" }}>
              Vân Du mang đến những hành trình được thiết kế riêng — nơi mỗi điểm đến là một câu chuyện, mỗi khoảnh khắc là một kỷ niệm khó quên.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#tours" className="inline-flex items-center gap-2 rounded-full bg-white text-foreground px-7 py-3 text-sm tracking-wider uppercase font-medium hover:bg-white/90 transition" style={{ boxShadow: "var(--shadow-luxury)" }}>
                Khám phá tour
              </a>
              <a href="#roles" className="inline-flex items-center gap-2 rounded-full bg-white text-foreground px-7 py-3 text-sm tracking-wider uppercase font-medium hover:bg-white/90 transition" style={{ boxShadow: "var(--shadow-luxury)" }}>
                Đăng nhập
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="py-24 bg-[oklch(0.99_0.012_95)]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Mỗi chuyến đi — một câu chuyện</h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed font-light">
            Tại Vân Du, mỗi hành trình là sự kết tinh giữa khám phá và cảm xúc. Từ những bản làng yên bình ẩn mình trong núi rừng Tây Bắc, đến những bãi biển ngọc bích trải dài miền Trung, tất cả được đội ngũ Quản Lí giàu kinh nghiệm chăm chút tỉ mỉ, để chuyến đi của bạn không chỉ là một kỳ nghỉ, mà là một ký ức đáng nhớ trọn đời.

          </p>
        </div>
      </section>

      {/* TOURS */}
      <section id="tours" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-[var(--tiffany-dark)]">Bộ sưu tập</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold">Tour nổi bật</h2>
            </div>
            <a href="#roles" className="hidden md:inline-flex items-center gap-2 text-sm text-[var(--tiffany-dark)] hover:gap-3 transition-all">
              Xem tất cả <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Tour img={T1} category="Local Immersion" name="Du Già — Hà Giang" location="Hà Giang" duration="3N2Đ" price="5.390.000₫" />
            <Tour img={T2} category="Trekking" name="Hoàng Su Phì — Mùa lúa chín" location="Hà Giang" duration="3N2Đ" price="5.290.000₫" />
            <Tour img={T3} category="Trekking" name="Tà Xùa — Săn mây" location="Sơn La" duration="2N1Đ" price="2.390.000₫" />
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section id="roles" className="py-24 relative overflow-hidden">
        <img src={INTERIOR} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-white/55 backdrop-blur-[2px]"></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs tracking-[0.3em] uppercase text-white/90">Truy cập hệ thống</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white drop-shadow-sm">
              Chọn Vai Trò <span className="text-amber-400">Của Bạn</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-foreground/80 font-light tracking-widest uppercase text-xs">
              Trải nghiệm Vân Du được thiết kế riêng cho từng người dùng
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <RoleCard href="/login/user" icon={Heart} title="Du khách" desc="Khám phá tour, lưu yêu thích và đặt chỗ cho hành trình mơ ước của bạn." from="from-[oklch(0.92_0.13_95)]" to="to-[oklch(0.78_0.16_85)]" />
            <RoleCard href="/login/manager" icon={Users} title="Quản Lí" desc="Quản lý lịch trình, đoàn khách và đánh giá sau mỗi chuyến đi." from="from-[oklch(0.85_0.16_90)]" to="to-[oklch(0.7_0.17_75)]" />
            <RoleCard href="/login/admin" icon={Shield} title="Quản trị viên" desc="Quản lý hệ thống tour, đối tác, người dùng và phân quyền." from="from-[oklch(0.78_0.17_85)]" to="to-[oklch(0.6_0.15_65)]" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[oklch(0.25_0.05_155)] text-white/80">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-[1.5fr_1fr_1fr] md:gap-x-8">
        <div className="max-w-sm">
          <a href="#" className="flex flex-col leading-none text-white">
            <span className="font-semibold text-3xl">Vân Du</span>
            <span className="mt-2 text-[10px] tracking-[0.3em] uppercase text-amber-400">Northern Local Experience</span>
          </a>
          <p className="mt-6 text-sm italic text-white/70">
            “Travel Real — Live Real — Touch the Essence.”
          </p>
          <p className="mt-5 text-sm leading-relaxed text-white/70">
            Du lịch trải nghiệm nhóm nhỏ 4–10 khách, đưa bạn về với văn hoá bản địa và thiên nhiên nguyên sơ của vùng núi phía Bắc Việt Nam.
          </p>
        </div>

        <div className="md:pl-16">

          <h4 className="text-amber-400 font-semibold mb-6 tracking-[0.3em] uppercase text-[10px]">Khám Phá</h4>
          <ul className="space-y-5 text-sm">
            <li><a href="#tours" className="hover:text-amber-400 transition">Tất cả hành trình</a></li>
            <li><a href="#" className="hover:text-amber-400 transition">Câu chuyện Vân Du</a></li>
            <li><a href="#" className="hover:text-amber-400 transition">Tư vấn riêng</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-amber-400 font-semibold mb-6 tracking-[0.3em] uppercase text-[10px]">Liên Hệ</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-amber-400 shrink-0" /><span>0888 168 168</span></li>
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-amber-400 shrink-0" /><span>hello@vandu.travel</span></li>
          </ul>
          <div className="mt-6 flex gap-4 text-white/70">
            <a href="#" aria-label="Facebook" className="hover:text-amber-400 transition"><Facebook className="h-5 w-5" /></a>
            <a href="#" aria-label="Instagram" className="hover:text-amber-400 transition"><Instagram className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
