import { Heart, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import bgShowroom from "@/assets/bg-showroom.png";
// Xóa useReadState import (theo yêu cầu gỡ bỏ làm mờ trước đó của bạn)
import useEmblaCarousel from "embla-carousel-react";

interface Bracelet {
  id: number;
  name: string;
  nameVi: string;
  price: number;
  priceDisplay: string;
  image: string;
  category: string;
}
interface Props {
  bracelets: Bracelet[];
  selectedBracelet: number;
  favorites: Set<number>;
  onSelect: (i: number) => void;
  onToggleFavorite: (id: number) => void;
  colorFilter?: string;
}

const colorCategoryMap: Record<string, string[]> = {
  gold: ["gold", "luxury"],
  silver: ["silver", "diamond"],
  rosegold: ["rosegold", "pearl"],
};

const TryOnSuggestions = ({
  bracelets,
  selectedBracelet,
  favorites,
  onSelect,
  onToggleFavorite,
  colorFilter,
}: Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  // 1. Đưa logic lọc lên trên cùng để đếm số lượng sản phẩm trước
  const filters = [
    { key: "all", label: "Tất Cả" },
    { key: "pearl", label: "Cổ Điển" },
    { key: "luxury", label: "Cao Cấp" },
    { key: "rosegold", label: "Hiện Đại" },
    { key: "diamond", label: "Đá Quý" },
  ];

  const filtered = bracelets.filter((n) => {
    const matchSearch =
      !searchQuery ||
      n.nameVi.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchFilter = activeFilter === "all" || n.category === activeFilter;
    
    return matchSearch && matchFilter;
  });

  // 2. Chỉ cho phép cuộn và lặp vô hạn khi có TỪ 3 SẢN PHẨM TRỞ LÊN
  const canLoop = filtered.length > 2;

  // 3. Khởi tạo Carousel với tham số loop động
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: "start", 
    loop: canLoop, 
    slidesToScroll: 1 
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // Tự động reset thanh cuộn về đầu khi người dùng đổi bộ lọc
  useEffect(() => {
    if (emblaApi) {
      emblaApi.reInit();
      emblaApi.scrollTo(0);
    }
  }, [activeFilter, searchQuery, emblaApi]);

  return (
    <div
      className="rounded-2xl p-5 h-full flex flex-col relative overflow-hidden shadow-lg border border-border"
      style={{
        backgroundImage: `url(${bgShowroom})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-card/80 backdrop-blur-sm" />
      
      <div className="flex gap-2 mb-5 flex-nowrap overflow-x-auto relative z-10 scrollbar-hide">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all whitespace-nowrap ${
              activeFilter === f.key
                ? "gradient-tiffany text-primary-foreground shadow-sm"
                : "bg-secondary text-foreground hover:bg-accent"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      
      <div className="flex items-center justify-center gap-2 mb-6 relative z-10">
        <Sparkles className="w-4 h-4 text-primary" />
        <h3 className="font-display text-xl font-bold text-foreground">Gợi Ý Cho Bạn</h3>
        <Sparkles className="w-4 h-4 text-primary" />
      </div>

      <div className="relative flex-1 z-10 flex flex-col justify-center min-w-0 w-full">
        {/* Nút sang trái - Chỉ hiện khi đủ điều kiện lặp (lớn hơn 2) */}
        {canLoop && (
          <button
            onClick={scrollPrev}
            className="absolute -left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-card rounded-full shadow-lg flex items-center justify-center hover:bg-accent transition-colors border border-border/50 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
        )}

        <div className="overflow-hidden w-full min-w-0 py-2" ref={emblaRef}>
          <div className="flex -ml-4">
            {/* Đã xóa thủ thuật nhân bản (displayList). Chỉ map trực tiếp filtered */}
            {filtered.map((n) => {
              const realIdx = bracelets.indexOf(n);
              
              return (
                <div key={n.id} className="min-w-0 shrink-0 grow-0 basis-1/2 pl-4">
                  <div
                    onClick={() => onSelect(realIdx)}
                    className={`cursor-pointer group relative rounded-xl overflow-hidden transition-all hover:shadow-lg shrink-0 w-full bg-card ${
                      selectedBracelet === realIdx ? "ring-2 ring-primary shadow-md" : ""
                    }`}
                  >
                    {realIdx === 0 && (
                      <span className="absolute top-2 left-2 z-10 bg-red-500 text-primary-foreground font-body text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Hot
                      </span>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(n.id);
                      }}
                      className="absolute top-2 right-2 z-10"
                    >
                      <Heart
                        className={`w-5 h-5 transition-colors ${
                          favorites.has(n.id)
                            ? "text-red-500 fill-red-500"
                            : "text-muted-foreground/50 group-hover:text-red-400"
                        }`}
                      />
                    </button>
                    <div className="bg-cream aspect-[3/4]">
                      <img
                        src={n.image}
                        alt={n.nameVi}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-2.5 bg-card font-mono text-xs px-[10px] py-[5px]">
                      <p className="font-body text-xs font-medium text-foreground truncate">{n.name}</p>
                      <p className="font-body text-xs font-bold text-primary mt-0.5">
                        {n.priceDisplay}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Nút sang phải - Chỉ hiện khi đủ điều kiện lặp (lớn hơn 2) */}
        {canLoop && (
          <button
            onClick={scrollNext}
            className="absolute -right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-card rounded-full shadow-lg flex items-center justify-center hover:bg-accent transition-colors border border-border/50 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
        )}
      </div>
    </div>
  );
};

export default TryOnSuggestions;