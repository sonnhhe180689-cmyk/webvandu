import necklaceDiamond from "@/assets/necklace-diamond.png";
import necklacePearl from "@/assets/necklace-pearl.png";
import necklaceGold from "@/assets/necklace-gold.png";
import necklaceLuxury from "@/assets/necklace-luxury.png";
import necklaceRosegold from "@/assets/necklace-rosegold.png";
import necklaceSilver from "@/assets/necklace-silver.png";

export interface GalaxyProduct {
  id: number;
  name: string;
  nameVi: string;
  meaning: string;
  price: number;
  priceDisplay: string;
  image: string;
}

export const galaxyProducts: GalaxyProduct[] = [
  {
    id: 1,
    name: "Dây Chuyền Kim Cương Giọt Lệ",
    nameVi: "Dây Chuyền Kim Cương Giọt Lệ",
    meaning: "Mềm mại, giàu cảm xúc",
    price: 1500000,
    priceDisplay: "1.500.000 ₫",
    image: necklaceDiamond,
  },
  {
    id: 2,
    name: "Dây Chuyền Ngôi Sao Bốn Cánh",
    nameVi: "Dây Chuyền Ngôi Sao Bốn Cánh",
    meaning: "Tinh tế, thanh lịch",
    price: 800000,
    priceDisplay: "800.000 ₫",
    image: necklacePearl,
  },
  {
    id: 3,
    name: "Dây Chuyền Ngôi Sao Năm Cánh",
    nameVi: "Dây Chuyền Ngôi Sao Năm Cánh",
    meaning: "Nhẹ nhàng, cuốn hút",
    price: 1200000,
    priceDisplay: "1.200.000 ₫",
    image: necklaceGold,
  },
  {
    id: 4,
    name: "Dây Chuyền Hoa Bạc",
    nameVi: "Dây Chuyền Hoa Bạc",
    meaning: "Tinh tế, thanh lịch",
    price: 2000000,
    priceDisplay: "2.000.000 ₫",
    image: necklaceLuxury,
  },
  {
    id: 5,
    name: "Dây Chuyền Trăng Khuyết",
    nameVi: "Dây Chuyền Trăng Khuyết",
    meaning: "Rạng rỡ, toả sáng tự nhiên",
    price: 1800000,
    priceDisplay: "1.800.000 ₫",
    image: necklaceRosegold,
  },
  {
    id: 6,
    name: "Dây Chuyền Giọt Sương",
    nameVi: "Dây Chuyền Giọt Sương",
    meaning: "Rạng rỡ, toả sáng tự nhiên",
    price: 500000,
    priceDisplay: "500.000 ₫",
    image: necklaceSilver,
  },
];

export interface ZodiacGroup {
  element: string;
  emoji: string;
  signs: string;
  products: string[];
  description: string;
  color: string;
}

export const zodiacGroups: ZodiacGroup[] = [
  {
    element: "Nhóm Lửa",
    emoji: "🔥",
    signs: "Bạch Dương – Sư Tử – Nhân Mã",
    products: ["Dây Chuyền Trăng Khuyết", "Dây Chuyền Giọt Sương"],
    description: "Rạng rỡ, toả sáng tự nhiên",
    color: "from-red-500/20 to-orange-500/20",
  },
  {
    element: "Nhóm Đất",
    emoji: "🌍",
    signs: "Kim Ngưu – Xử Nữ – Ma Kết",
    products: ["Dây Chuyền Ngôi Sao Bốn Cánh", "Dây Chuyền Hoa Bạc"],
    description: "Tinh tế, thanh lịch",
    color: "from-amber-600/20 to-yellow-700/20",
  },
  {
    element: "Nhóm Khí",
    emoji: "💨",
    signs: "Song Tử – Thiên Bình – Bảo Bình",
    products: ["Dây Chuyền Ngôi Sao Năm Cánh"],
    description: "Nhẹ nhàng, cuốn hút",
    color: "from-sky-400/20 to-cyan-400/20",
  },
  {
    element: "Nhóm Nước",
    emoji: "🌊",
    signs: "Cự Giải – Bọ Cạp – Song Ngư",
    products: ["Dây Chuyền Kim Cương Giọt Lệ"],
    description: "Mềm mại, giàu cảm xúc",
    color: "from-blue-500/20 to-indigo-500/20",
  },
];
