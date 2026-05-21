import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, MapPin, Users, Calendar } from "lucide-react";
import { tours, formatVnd } from "@/lib/tours";

export const Route = createFileRoute("/user/hanh-trinh/$slug")({
  head: ({ params }) => {
    const tour = tours.find((t) => t.slug === params.slug);
    return {
      meta: [
        { title: tour ? `${tour.name} — Vân Du` : "Hành trình — Vân Du" },
        { name: "description", content: tour?.description ?? "Hành trình Vân Du." },
      ],
    };
  },
  loader: ({ params }) => {
    const tour = tours.find((t) => t.slug === params.slug);
    if (!tour) throw notFound();
    return { tour };
  },
  notFoundComponent: () => (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <h2 className="font-display text-3xl">Không tìm thấy hành trình</h2>
      <Link to="/user/hanh-trinh" className="mt-6 text-primary hover:text-gold">← Quay lại bộ sưu tập</Link>
    </div>
  ),
  component: TourDetail,
});

function TourDetail() {
  const { tour } = Route.useLoaderData();
  return (
    <>
      <section className="relative h-[70vh] min-h-[520px] overflow-hidden">
        <img src={tour.image} alt={tour.name} width={1280} height={1600} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/80" />
        <div className="relative h-full container mx-auto px-6 lg:px-10 flex flex-col justify-end pb-16 text-primary-foreground">
          <Link to="/user/hanh-trinh" className="inline-flex items-center gap-2 text-sm text-gold mb-8">
            <ArrowLeft className="w-4 h-4" /> Tất cả hành trình
          </Link>
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">{tour.category}</p>
          <h1 className="font-display text-4xl md:text-6xl max-w-3xl leading-[1.05] text-balance">{tour.name}</h1>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/85">{tour.experience}</p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-6 lg:px-10 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <div className="flex flex-wrap gap-8 text-sm">
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gold" /> {tour.region}</div>
            <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-gold" /> {tour.duration}</div>
            <div className="flex items-center gap-2"><Users className="w-4 h-4 text-gold" /> {tour.groupSize}</div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Về hành trình</p>
            <p className="text-lg leading-relaxed text-foreground/85">{tour.description}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Điểm nhấn</p>
            <ul className="space-y-3">
              {tour.highlights.map((h: string) => (
                <li key={h} className="flex gap-3 text-foreground/85">
                  <Check className="w-5 h-5 text-gold mt-0.5 shrink-0" /> <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Bao gồm trong tour</p>
            <div className="grid sm:grid-cols-2 gap-4 text-sm text-foreground/80">
              {[
                "Xe limousine business class khứ hồi",
                "Lưu trú homestay/eco-lodge theo gói",
                "Hướng dẫn viên bản địa song ngữ",
                "Toàn bộ bữa ăn theo lịch trình",
                "Bảo hiểm du lịch toàn tuyến",
                "Hotline điều hành 24/7",
              ].map((x) => (
                <div key={x} className="flex gap-2"><Check className="w-4 h-4 text-gold mt-1 shrink-0" />{x}</div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 h-fit bg-card border border-border rounded-sm p-8 space-y-6 luxury-shadow">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Gói trải nghiệm</p>
          <Tier label="Standard" desc="Nhóm 6–10 khách, homestay tiêu chuẩn." price={tour.priceStandard} />
          <Tier label="Premium" desc="Nhóm rất nhỏ 4–6 khách, lưu trú cao cấp." price={tour.pricePremium} highlight />
          <Tier label="Private" desc="Lịch trình 100% riêng cho nhóm của bạn." price={tour.pricePrivate} />
          <Link
            to="/user/lien-he"
            className="block text-center bg-primary text-primary-foreground rounded-full py-3.5 text-sm hover:bg-primary/90 transition-colors"
          >
            Đặt hành trình này
          </Link>
          <p className="text-xs text-muted-foreground text-center">
            Giảm 5% Early Bird · Giảm 5–7% cho khách quay lại
          </p>
        </aside>
      </section>
    </>
  );
}

function Tier({ label, desc, price, highlight }: { label: string; desc: string; price: number; highlight?: boolean }) {
  return (
    <div className={`p-5 rounded-sm border ${highlight ? "border-gold bg-gold/5" : "border-border"}`}>
      <div className="flex justify-between items-baseline">
        <p className="font-display text-xl">{label}</p>
        <p className="font-display text-lg text-primary">{formatVnd(price)}</p>
      </div>
      <p className="text-xs text-muted-foreground mt-1">{desc}</p>
      <p className="text-[10px] text-muted-foreground mt-1">/ khách</p>
    </div>
  );
}
