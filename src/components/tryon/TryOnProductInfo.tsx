import { Star, SlidersHorizontal } from "lucide-react";
import bgShowroom from "@/assets/bg-showroom.png";

interface FavBracelet {
  id: number;
  nameVi: string;
  image: string;
}
interface Props {
  bracelet: { nameVi: string; priceDisplay: string; image: string; category: string };
  selectedColor: string;
  onSelectColor: (c: string) => void;
  onAddToCart: () => void;
  onSelectBracelet: () => void;
  braceletScale: number;
  braceletRotation: number;
  braceletOpacity: number;
  onScaleChange: (s: number) => void;
  onRotationChange: (r: number) => void;
  onOpacityChange: (o: number) => void;
  activeTab: "photo" | "select" | "adjust";
  onSelectTab: (tab: "photo" | "select" | "adjust") => void;
  favList: FavBracelet[];
  onSelectFavorite: (id: number) => void;
}

const colors = [
  { key: "gold", label: "Vàng", color: "hsl(45 80% 55%)" },
  { key: "silver", label: "Bạc", color: "hsl(0 0% 78%)" },
  { key: "rosegold", label: "Vàng Hồng", color: "hsl(15 60% 70%)" },
];

const TryOnProductInfo = ({
  bracelet,
  selectedColor,
  onSelectColor,
  onAddToCart,
  onSelectBracelet,
  braceletScale,
  braceletRotation,
  braceletOpacity,
  onScaleChange,
  onRotationChange,
  onOpacityChange,
  activeTab,
  onSelectTab,
  favList,
  onSelectFavorite,
}: Props) => {
  return (
    <div
      // Đã sửa: Thêm h-fit, w-full, flex-col và viền bo góc chuẩn xác
      className="rounded-2xl p-6 relative overflow-hidden flex flex-col h-fit w-full shadow-lg border border-border"
      style={{
        backgroundImage: `url(${bgShowroom})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-card/80 backdrop-blur-sm" />
      
      {/* Đã sửa: Dùng flex flex-col gap-5 thay cho space-y-5 để tránh lỗi sập chiều cao */}
      <div className="relative z-10 flex flex-col gap-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-foreground">{bracelet.nameVi}</h2>
            <span className="shrink-0 bg-primary/10 text-primary font-body text-xs font-semibold px-3 py-1 rounded-full">
              Bạc 925
            </span>
          </div>
          <p className="font-body text-3xl font-bold text-foreground mt-2 font-mono">
            {bracelet.priceDisplay}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`w-4 h-4 ${s <= 4 ? "text-yellow-500 fill-yellow-500" : "text-yellow-500 fill-yellow-500 opacity-60"}`}
              />
            ))}
          </div>
          <span className="font-body text-sm font-semibold text-foreground font-mono">4.8</span>
          <span className="font-body text-sm text-muted-foreground font-mono">(125 đánh giá)</span>
        </div>

        <div className="flex gap-3">
          <button onClick={onSelectBracelet} className="flex-1 btn-gold rounded-full py-3 text-sm">
            Chọn Vòng
          </button>
          <button
            onClick={() => onSelectTab("adjust")}
            className="flex-1 btn-outline-gold rounded-full py-3 text-sm flex items-center justify-center gap-2"
          >
            Điều Chỉnh <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {activeTab === "adjust" && (
          <div className="bg-primary/5 rounded-xl p-4 space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-body text-sm font-medium text-foreground">Kích thước</span>
                <span className="font-body text-xs text-muted-foreground">
                  {Math.round(braceletScale * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.3"
                max="2"
                step="0.05"
                value={braceletScale}
                onChange={(e) => onScaleChange(parseFloat(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-body text-sm font-medium text-foreground">Xoay</span>
                <span className="font-body text-xs text-muted-foreground">{braceletRotation}°</span>
              </div>
              <input
                type="range"
                min="-180"
                max="180"
                step="1"
                value={braceletRotation}
                onChange={(e) => onRotationChange(parseInt(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-body text-sm font-medium text-foreground">Độ trong suốt</span>
                <span className="font-body text-xs text-muted-foreground">
                  {Math.round(braceletOpacity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.05"
                value={braceletOpacity}
                onChange={(e) => onOpacityChange(parseFloat(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
            <p className="font-body text-xs text-muted-foreground text-center">
              💡 Kéo vòng bạc trên ảnh để thay đổi vị trí
            </p>
          </div>
        )}

        <button
          onClick={onAddToCart}
          className="w-full gradient-tiffany text-primary-foreground font-body font-semibold py-3 rounded-full text-sm hover:brightness-110 transition-all shadow-md mt-auto"
        >
          🛒 Thêm Vào Giỏ Hàng — {bracelet.priceDisplay}
        </button>
      </div>
    </div>
  );
};

export default TryOnProductInfo;