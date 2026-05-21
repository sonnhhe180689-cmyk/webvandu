import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Heart, Leaf, Users } from "lucide-react";
import hero from "@/assets/hero-vandu.jpg";
import meal from "@/assets/experience-meal.jpg";
import { tours } from "@/lib/tours";
import { TourCard } from "@/components/site/TourCard";

export const Route = createFileRoute("/user/")({
  head: () => ({
    meta: [
      { title: "Vân Du — Northern Local Experience | Du lịch trải nghiệm nhóm nhỏ" },
      { name: "description", content: "Travel Real — Live Real — Touch the Essence. Vân Du thiết kế những hành trình nhóm nhỏ 4–10 khách đến vùng núi phía Bắc Việt Nam." },
      { property: "og:title", content: "Vân Du — Northern Local Experience" },
      { property: "og:description", content: "Du lịch trải nghiệm chậm rãi, sâu sắc và rất con người." },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = tours.slice(0, 3);
  return (
    <>
      {/* HERO */}
      <section className="relative h-screen min-h-[680px] w-full overflow-hidden">
        <img src={hero} alt="Ruộng bậc thang vùng núi phía Bắc" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/75" />
        <div className="relative h-full container mx-auto px-6 lg:px-10 flex flex-col justify-end pb-24 text-primary-foreground">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-6 flex items-center gap-3">
            <span className="gold-divider" /> Northern Local Experience
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light leading-[1.05] max-w-4xl text-balance">
            Đi thật chậm, để chạm vào <em className="text-gold not-italic">cốt lõi</em> của vùng cao phía Bắc.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-primary-foreground/85 leading-relaxed">
            Vân Du thiết kế những hành trình nhóm nhỏ 4–10 khách, ngủ trong nhà sàn của người bản địa, ăn cá suối, leo núi cùng người dẫn đường địa phương — không lịch trình ép check-in, không ép mua sắm.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/user/hanh-trinh" className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-gold-foreground hover:bg-gold/90 transition-colors rounded-full text-sm tracking-wide">
              Khám phá hành trình <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/user/lien-he" className="inline-flex items-center gap-3 px-8 py-4 border border-primary-foreground/40 hover:bg-primary-foreground/10 transition-colors rounded-full text-sm tracking-wide">
              Thiết kế tour riêng
            </Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-28 container mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-6 flex items-center gap-3">
              <span className="gold-divider" /> Travel Real · Live Real
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light leading-tight mb-8 text-balance">
              Không phải một chuyến đi. <em className="text-gold">Một khoảng lặng</em> mà bạn mang về.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Trong khi thị trường tràn ngập tour 30–40 khách với lịch trình chặt và những điểm check-in công nghiệp, Vân Du chọn nhịp đi chậm. Mỗi đoàn chỉ 4–10 người, có thời gian thật để ngồi xuống bên bếp lửa, nghe một bà cụ người Dao kể chuyện thuốc nam, hay tự tay nhuộm một mảnh chàm.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Đội ngũ điều hành đồng hành 24/7, từ tư vấn outfit trước chuyến đi đến gửi recap ảnh sau khi bạn về nhà.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {[
              { icon: Users, title: "Nhóm 4–10 khách", text: "Riêng tư, kết nối, không vội vã" },
              { icon: Compass, title: "Người dẫn bản địa", text: "Hiểu văn hoá từ bên trong" },
              { icon: Leaf, title: "Du lịch tử tế", text: "Đồng hành cùng cộng đồng địa phương" },
              { icon: Heart, title: "Tận tâm 24/7", text: "Hotline điều hành suốt hành trình" },
            ].map((f) => (
              <div key={f.title} className="p-7 bg-card border border-border/60 rounded-sm">
                <f.icon className="w-7 h-7 text-gold mb-4" strokeWidth={1.2} />
                <h4 className="font-display text-xl mb-1">{f.title}</h4>
                <p className="text-sm text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO PRODUCT LINES */}
      <section className="py-28 bg-secondary/50">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Hai dòng sản phẩm</p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">Chọn cách bạn muốn chạm vào miền Bắc</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border border-border/60 p-10 rounded-sm">
              <p className="text-xs uppercase tracking-[0.35em] text-gold mb-3">Dòng chủ đạo</p>
              <h3 className="font-display text-3xl mb-5">Local Immersion</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Sống cùng gia đình bản địa trong nhà sàn truyền thống, ăn cơm chung, làm nương cùng chủ nhà, học một nghề thủ công và đi bộ qua những thửa ruộng bậc thang được canh tác bởi chính họ.
              </p>
              <ul className="text-sm space-y-2 text-foreground/80">
                <li>• Homestay gia đình người Tày, Dao, H'mông</li>
                <li>• Bữa ăn nấu tại bếp gia chủ</li>
                <li>• Trekking nhẹ — đốt lửa trại — giao lưu</li>
              </ul>
            </div>
            <div className="bg-card border border-border/60 p-10 rounded-sm">
              <p className="text-xs uppercase tracking-[0.35em] text-gold mb-3">Dòng mở rộng</p>
              <h3 className="font-display text-3xl mb-5">Nature Escape</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Dành cho khách yêu thiên nhiên nhưng cần không gian tiện nghi hơn. Lưu trú bungalow, eco-lodge hoặc khách sạn tiêu chuẩn, kết hợp ngắm cảnh và ẩm thực vùng miền trong bầu không khí thư giãn.
              </p>
              <ul className="text-sm space-y-2 text-foreground/80">
                <li>• Bungalow view thung lũng, suối khoáng nóng</li>
                <li>• Limousine business class đưa đón</li>
                <li>• Set-up riêng cho dịp đặc biệt</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TOURS */}
      <section className="py-28 container mx-auto px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4 flex items-center gap-3">
              <span className="gold-divider" /> Hành trình tiêu biểu
            </p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight max-w-2xl">
              Những vùng đất Vân Du đã chọn cho bạn
            </h2>
          </div>
          <Link to="/user/hanh-trinh" className="text-sm tracking-wide text-primary hover:text-gold transition-colors inline-flex items-center gap-2">
            Xem tất cả <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((t) => <TourCard key={t.slug} tour={t} basePath="/user/hanh-trinh" />)}
        </div>
      </section>

      {/* STORY BAND */}
      <section className="py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[5/4] overflow-hidden rounded-sm">
            <img src={meal} alt="Bữa cơm gia đình tại nhà sàn người Tày" loading="lazy" width={1600} height={1200} className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Triết lý của Vân Du</p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight mb-8">
              Du lịch tử tế cho người đi, cho người ở lại.
            </h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed mb-5">
              Mỗi đồng tiền khách trả cho Vân Du được phân bổ minh bạch về với người dân bản địa — chủ homestay, đầu bếp, người dẫn đường, người chở khách. Chúng tôi không tổ chức các điểm dừng mua sắm bắt buộc, không thưởng hoa hồng cho việc bán hàng.
            </p>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Vân Du tin rằng một chuyến đi đẹp là chuyến đi mà cả khách, người dân và thiên nhiên đều được lợi.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-28 container mx-auto px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Lời từ những vị khách</p>
          <h2 className="font-display text-4xl md:text-5xl">Những chuyến đi đã in dấu</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { quote: "Lần đầu tiên mình đi tour mà không cảm thấy bị 'gò'. Đêm ở Du Già, mình ngồi với gia đình chủ nhà tới khuya, nghe kể chuyện đời họ. Cảm xúc đó không một tour 35 khách nào cho được.", name: "Khánh Linh, 22", trip: "Du Già 3N2Đ" },
            { quote: "Mình đi Tà Xùa cùng nhóm bạn 6 người, cả đoàn được chăm sóc như khách VIP — từ chai nước cá nhân tới hướng dẫn viên hiểu địa hình. Săn mây thành công đúng sáng thứ hai.", name: "Anh Tuấn, 31", trip: "Tà Xùa cloud hunting" },
            { quote: "Hai vợ chồng mình chọn Private Tour Bản Giốc nhân kỷ niệm cưới. Bữa tối BBQ riêng bên sông Quây Sơn với đèn lồng và rượu vang là khoảnh khắc khó quên.", name: "Mr. & Mrs. Trần", trip: "Bản Giốc Private" },
          ].map((t, i) => (
            <figure key={i} className="space-y-6">
              <p className="font-display text-2xl leading-snug italic text-foreground/90">"{t.quote}"</p>
              <figcaption>
                <p className="text-primary tracking-wide">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.trip}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-28 container mx-auto px-6 lg:px-10">
        <div className="bg-card border border-border rounded-sm p-12 md:p-20 text-center luxury-shadow">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Hành trình của riêng bạn</p>
          <h2 className="font-display text-4xl md:text-6xl leading-tight max-w-3xl mx-auto mb-6 text-balance">
            Hãy để chúng tôi thiết kế <em className="text-gold">chuyến đi trong mơ</em> của bạn.
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10">
            Đội điều hành Vân Du sẽ liên hệ trong vòng 24 giờ để lắng nghe và phác thảo một lộ trình riêng cho nhóm của bạn.
          </p>
          <Link to="/user/lien-he" className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded-full text-sm tracking-wide">
            Bắt đầu tư vấn <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
