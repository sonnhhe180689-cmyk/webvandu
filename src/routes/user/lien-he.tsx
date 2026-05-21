import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import bgContact from "@/assets/bg-contact.jpg";

export const Route = createFileRoute("/user/lien-he")({
  head: () => ({
    meta: [
      { title: "Liên hệ & Tư vấn riêng — Vân Du" },
      { name: "description", content: "Đội điều hành Vân Du sẽ liên hệ trong vòng 24 giờ để thiết kế hành trình riêng cho nhóm của bạn." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="relative pt-40 pb-16 overflow-hidden text-primary-foreground">
        <img src={bgContact} alt="Lập kế hoạch du lịch" width={1920} height={800} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-tr from-gold/15 via-transparent to-primary/20 mix-blend-overlay" />
        <div className="relative container mx-auto px-6 lg:px-10 max-w-4xl">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Tư vấn riêng</p>
          <h1 className="font-display text-5xl md:text-6xl leading-[1.05] text-balance">
            Kể cho Vân Du nghe về <em className="text-gold not-italic">chuyến đi</em> bạn mơ.
          </h1>
          <p className="mt-6 text-primary-foreground/85 text-lg max-w-2xl">
            Đội điều hành sẽ phản hồi trong vòng 24 giờ và gửi cho bạn một bản phác lộ trình miễn phí, không cam kết.
          </p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-6 lg:px-10 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <Info icon={Phone} label="Hotline điều hành" value="0888 168 168" />
          <Info icon={Mail} label="Email" value="hello@vandu.travel" />
          <Info icon={MapPin} label="Văn phòng" value="FPT University, Hoà Lạc, Hà Nội" />
          <div className="bg-secondary/60 border border-border p-7 rounded-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Ưu đãi đang chạy</p>
            <ul className="space-y-2 text-sm text-foreground/85">
              <li>• Early Bird: giảm 5% khi đặt trước 30 ngày</li>
              <li>• Loyalty: giảm 5–7% cho khách quay lại / giới thiệu bạn</li>
              <li>• Group: ưu đãi đặc biệt cho nhóm 4–5 khách</li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-3 bg-card border border-border p-8 md:p-10 rounded-sm space-y-5">
          {sent ? (
            <div className="text-center py-16">
              <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Cảm ơn bạn!</p>
              <h2 className="font-display text-3xl mb-3">Vân Du đã nhận được yêu cầu.</h2>
              <p className="text-muted-foreground">Đội điều hành sẽ liên hệ lại trong 24 giờ.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
              <Field label="Họ và tên" name="name" required />
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Email" name="email" type="email" required />
                <Field label="Số điện thoại" name="phone" type="tel" />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Điểm đến mong muốn" name="dest" placeholder="VD: Hà Giang, Mai Châu…" />
                <Field label="Số khách" name="size" placeholder="VD: 6 khách" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-2 block">Bạn mong đợi điều gì ở chuyến đi?</label>
                <textarea
                  name="note"
                  rows={5}
                  className="w-full bg-background border border-input rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                  placeholder="Phong cách trải nghiệm, ngày dự kiến, dịp đặc biệt…"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full text-sm hover:bg-primary/90 transition-colors"
              >
                Gửi yêu cầu <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-2 block">{label}{required && " *"}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-background border border-input rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
      />
    </div>
  );
}

function Info({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 rounded-sm bg-primary text-primary-foreground flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-gold">{label}</p>
        <p className="mt-1 text-foreground">{value}</p>
      </div>
    </div>
  );
}
