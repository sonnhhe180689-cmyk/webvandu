import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-10 py-20 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2 max-w-sm">
          <p className="font-display text-3xl">Vân Du</p>
          <p className="text-xs uppercase tracking-[0.35em] text-gold mt-1">Northern Local Experience</p>
          <p className="mt-6 text-sm text-primary-foreground/70 leading-relaxed italic">
            "Travel Real — Live Real — Touch the Essence."
          </p>
          <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed">
            Du lịch trải nghiệm nhóm nhỏ 4–10 khách, đưa bạn về với văn hoá bản địa và thiên nhiên nguyên sơ của vùng núi phía Bắc Việt Nam.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Khám phá</p>
          <ul className="space-y-3 text-sm">
            <li><Link to="/user/hanh-trinh" className="hover:text-gold transition-colors">Tất cả hành trình</Link></li>
            <li><Link to="/user/cau-chuyen" className="hover:text-gold transition-colors">Câu chuyện Vân Du</Link></li>
            <li><Link to="/user/lien-he" className="hover:text-gold transition-colors">Tư vấn riêng</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Liên hệ</p>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-gold" /> 0888 168 168</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-gold" /> hello@vandu.travel</li>
            <li className="flex items-center gap-3 pt-3">
              <a href="#" aria-label="Facebook"><Facebook className="w-4 h-4 hover:text-gold transition-colors" /></a>
              <a href="#" aria-label="Instagram"><Instagram className="w-4 h-4 hover:text-gold transition-colors" /></a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
