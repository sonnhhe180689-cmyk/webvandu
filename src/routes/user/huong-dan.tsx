import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, BookOpen, MapPin, Backpack, Sparkles, ShieldCheck } from "lucide-react";
import bgGuide from "@/assets/bg-guide.jpg";

export const Route = createFileRoute("/user/huong-dan")({
  head: () => ({
    meta: [
      { title: "Hướng dẫn du lịch — Vân Du" },
      { name: "description", content: "Cẩm nang hướng dẫn đặt hành trình, chuẩn bị hành lý và trải nghiệm văn hoá bản địa cùng Vân Du." },
    ],
  }),
  component: GuidePage,
});

const steps = [
  {
    icon: Compass,
    title: "Chọn hành trình phù hợp",
    desc: "Khám phá danh mục các hành trình theo vùng miền, mùa và phong cách trải nghiệm. Mỗi tour đều có mô tả chi tiết về điểm đến, độ khó và đối tượng phù hợp.",
    action: { to: "/user/hanh-trinh", label: "Xem hành trình" },
  },
  {
    icon: BookOpen,
    title: "Đọc kỹ lịch trình & ghi chú bản địa",
    desc: "Vân Du chia sẻ ghi chú văn hoá, ẩm thực, lễ tục để bạn hiểu vùng đất trước khi đặt chân tới. Một hành trình đẹp bắt đầu từ sự tôn trọng.",
  },
  {
    icon: MapPin,
    title: "Đặt chỗ và xác nhận",
    desc: "Liên hệ qua trang Liên hệ hoặc số hotline. Đội ngũ Vân Du sẽ tư vấn ngày khởi hành, số lượng khách, homestay đối tác và xác nhận trong 24 giờ.",
    action: { to: "/user/lien-he", label: "Đặt hành trình" },
  },
  {
    icon: Backpack,
    title: "Chuẩn bị hành lý gọn nhẹ",
    desc: "Ưu tiên giày trekking, áo khoác mỏng, đèn pin, thuốc cá nhân và một cuốn sổ tay. Tối giản đồ điện tử để cảm nhận trọn vẹn nhịp sống bản địa.",
  },
  {
    icon: Sparkles,
    title: "Sống cùng người bản địa",
    desc: "Ăn cơm chung mâm, học vài câu tiếng dân tộc, tham gia phiên chợ sớm. Đây là phần 'Local Experience' mà không gói tour đại trà nào có được.",
  },
  {
    icon: ShieldCheck,
    title: "An toàn & bảo hiểm",
    desc: "Mọi hành trình đều bao gồm bảo hiểm du lịch cơ bản. Vân Du luôn có điều phối viên đi cùng, hỗ trợ y tế và liên lạc 24/7 trong suốt chuyến đi.",
  },
];

const faqs = [
  {
    q: "Tôi nên đặt trước bao lâu?",
    a: "Tối thiểu 7 ngày cho hành trình ngắn (2–3 ngày), 14 ngày cho hành trình dài ngày hoặc mùa cao điểm (tháng 9–12, Tết).",
  },
  {
    q: "Có phù hợp cho khách quốc tế không?",
    a: "Có. Vân Du có điều phối viên nói tiếng Anh, tài liệu song ngữ và hỗ trợ riêng cho backpackers quốc tế.",
  },
  {
    q: "Chính sách hoàn / đổi lịch?",
    a: "Hoàn 100% nếu huỷ trước 7 ngày, 50% trước 3 ngày. Đổi lịch miễn phí 1 lần khi báo trước 48 giờ.",
  },
  {
    q: "Tôi đi một mình được không?",
    a: "Hoàn toàn được. Phần lớn hành trình của Vân Du theo nhóm nhỏ 6–10 người, rất phù hợp cho khách đi solo muốn kết bạn.",
  },
];

function GuidePage() {
  return (
    <main>
      <section className="relative pt-40 pb-20 overflow-hidden text-primary-foreground">
        <img src={bgGuide} alt="Con đường rừng trúc" width={1920} height={800} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-tr from-gold/15 via-transparent to-primary/20 mix-blend-overlay" />
        <div className="relative container mx-auto px-6 lg:px-10 max-w-4xl">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Hướng dẫn</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.02] text-balance">
            Cẩm nang bắt đầu hành trình <em className="text-gold not-italic">Vân Du</em>.
          </h1>
          <p className="mt-8 text-lg text-primary-foreground/85 leading-relaxed max-w-2xl">
            Sáu bước đơn giản giúp bạn chuẩn bị, đặt chỗ và sống trọn vẹn một chuyến đi Northern Local Experience — từ lúc mở trang web đến khi trở về.
          </p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <article key={s.title} className="bg-card border border-border rounded-2xl p-8 flex flex-col">
                <div className="flex items-center gap-4 mb-5">
                  <span className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Bước {i + 1}</span>
                </div>
                <h3 className="font-display text-2xl text-foreground mb-3">{s.title}</h3>
                <p className="text-foreground/75 leading-relaxed flex-1">{s.desc}</p>
                {s.action && (
                  <Link
                    to={s.action.to as any}
                    className="mt-6 inline-flex items-center gap-2 text-sm text-primary font-medium hover:text-gold transition-colors"
                  >
                    {s.action.label} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6 lg:px-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Câu hỏi thường gặp</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-12">Những điều bạn nên biết trước khi đi.</h2>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="font-display text-lg text-foreground">{f.q}</span>
                  <span className="text-gold transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
                </summary>
                <p className="mt-4 text-foreground/75 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/user/hanh-trinh"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
            >
              Xem các hành trình <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/user/lien-he"
              className="inline-flex items-center gap-2 px-6 py-3 border border-foreground/20 text-foreground rounded-full hover:bg-foreground/5 transition-colors"
            >
              Cần tư vấn riêng
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
