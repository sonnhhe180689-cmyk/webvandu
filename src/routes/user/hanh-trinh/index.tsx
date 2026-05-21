import { createFileRoute } from "@tanstack/react-router";
import { tours } from "@/lib/tours";
import { TourCard } from "@/components/site/TourCard";
import bgTours from "@/assets/bg-tours.jpg";

export const Route = createFileRoute("/user/hanh-trinh/")({
  head: () => ({
    meta: [
      { title: "Hành trình — Vân Du Northern Local Experience" },
      { name: "description", content: "Bộ sưu tập các hành trình nhóm nhỏ của Vân Du tại vùng núi phía Bắc Việt Nam." },
    ],
  }),
  component: ToursPage,
});

function ToursPage() {
  return (
    <>
      <section className="relative pt-40 pb-16 overflow-hidden text-primary-foreground">
        <img src={bgTours} alt="Ruộng bậc thang vùng cao" width={1920} height={800} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-tr from-gold/15 via-transparent to-primary/20 mix-blend-overlay" />
        <div className="relative container mx-auto px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Bộ sưu tập hành trình</p>
          <h1 className="font-display text-5xl md:text-6xl max-w-3xl leading-[1.05] text-balance">
            Chọn cho mình một <em className="text-gold not-italic">vùng đất</em> để chạm vào.
          </h1>
          <p className="mt-6 max-w-2xl text-primary-foreground/80 text-lg leading-relaxed">
            Tất cả tour Vân Du đều giới hạn 4–10 khách, kèm hướng dẫn viên bản địa, xe limousine business và chính sách không ép mua sắm.
          </p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((t) => <TourCard key={t.slug} tour={t} basePath="/user/hanh-trinh" />)}
        </div>
      </section>
    </>
  );
}
