import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import bgAbout from "@/assets/bg-about.jpg";

export const Route = createFileRoute("/user/cau-chuyen")({
  head: () => ({
    meta: [
      { title: "Câu chuyện Vân Du — Northern Local Experience" },
      { name: "description", content: "Vân Du được sáng lập bởi sinh viên FPT University với khát vọng định nghĩa lại văn hoá du lịch trải nghiệm tại Việt Nam." },
    ],
  }),
  component: AboutPage,
});

const team = [
  { name: "Trần Thuỳ Trang", role: "CEO", note: "Chiến lược & quan hệ đối tác homestay/vận chuyển." },
  { name: "Phan Văn Quỳnh", role: "CFO & Partnership", note: "Dòng tiền hoa hồng, chính sách giá, ngân sách vận hành." },
  { name: "Nguyễn Hồng Ngọc", role: "CMO", note: "Định vị thương hiệu 'Local Experience Experts'." },
  { name: "Hàn Lê Duy", role: "CPO", note: "Thiết kế combo trải nghiệm & quy trình bản địa." },
  { name: "Nguyễn Anh Quân", role: "COO", note: "Hệ thống booking nội bộ, phân bổ phòng đối tác." },
  { name: "Nguyễn Văn Lộc", role: "Global Communications", note: "Khách quốc tế (backpackers) & nội dung đa ngôn ngữ." },
];

function AboutPage() {
  return (
    <>
      <section className="relative pt-40 pb-20 overflow-hidden text-primary-foreground">
        <img src={bgAbout} alt="Dệt thổ cẩm bản địa" width={1920} height={800} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-tr from-gold/15 via-transparent to-primary/20 mix-blend-overlay" />
        <div className="relative container mx-auto px-6 lg:px-10 max-w-4xl">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Câu chuyện của chúng tôi</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.02] text-balance">
            Vân Du, một <em className="text-gold not-italic">cách đi</em> khác cho người trẻ Việt.
          </h1>
          <p className="mt-8 text-lg text-primary-foreground/85 leading-relaxed max-w-2xl">
            Vân Du được sáng lập bởi sáu sinh viên FPT University với khát vọng định nghĩa lại văn hoá du lịch trải nghiệm tại Việt Nam.
          </p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Vấn đề thị trường</p>
          <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6">Khoảng trống giữa tour công nghiệp và resort cao cấp.</h2>
          <p className="text-muted-foreground leading-relaxed">
            Thị trường đang quá tải các tour 30–40 khách lịch trình cứng, dày check-in. Cùng lúc, nhóm khách 20–45 tuổi mong muốn sự riêng tư, yên tĩnh và chiều sâu văn hoá lại loay hoay tự tổ chức những chuyến đi chất lượng và an toàn.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Giải pháp Vân Du</p>
          <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6">Du lịch trải nghiệm chất lượng cao, nhóm nhỏ, có hồn.</h2>
          <p className="text-muted-foreground leading-relaxed">
            Vân Du lấp khoảng trống đó bằng mô hình tour 4–10 khách, kết hợp trải nghiệm văn hoá bản địa nguyên bản với tiêu chuẩn lưu trú thoải mái.
          </p>
        </div>
      </section>

      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Giá trị cốt lõi</p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">Ba điều Vân Du không thoả hiệp.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { t: "Tính xác thực", d: "Không sân khấu hoá văn hoá. Khách ăn cùng, ngủ cùng, làm cùng người bản địa — đúng cách họ vẫn sống." },
              { t: "Quy mô nhỏ", d: "Tối đa 10 khách mỗi đoàn để đảm bảo riêng tư, kết nối và một trải nghiệm thật sự được cá nhân hoá." },
              { t: "Tử tế hai chiều", d: "Ưu tiên lao động địa phương, thực phẩm địa phương; minh bạch giá; không hoa hồng mua sắm." },
            ].map((v) => (
              <div key={v.t} className="bg-card border border-border/60 p-8 rounded-sm">
                <h3 className="font-display text-2xl mb-3">{v.t}</h3>
                <p className="text-muted-foreground leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 container mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Đội ngũ Vân Du</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((m) => (
            <div key={m.name} className="border border-border p-7 rounded-sm bg-card">
              <p className="text-xs uppercase tracking-[0.3em] text-gold mb-2">{m.role}</p>
              <h3 className="font-display text-2xl mb-2">{m.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{m.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-28 container mx-auto px-6 lg:px-10">
        <div className="bg-primary text-primary-foreground rounded-sm p-12 md:p-16 flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Sẵn sàng lên đường?</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight">Bắt đầu hành trình Vân Du của bạn.</h2>
          </div>
          <Link to="/user/hanh-trinh" className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-gold-foreground rounded-full text-sm">
            Xem hành trình <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
