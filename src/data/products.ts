import necklaceDiamond from "@/assets/necklace-diamond.png";
import necklacePearl from "@/assets/necklace-pearl.png";
import necklaceGold from "@/assets/necklace-gold.png";
import necklaceLuxury from "@/assets/necklace-luxury.png";
import necklaceRosegold from "@/assets/necklace-rosegold.png";
import necklaceSilver from "@/assets/necklace-silver.png";

export interface Product {
  id: number;
  name: string;
  nameVi: string;
  price: number;
  priceDisplay: string;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Dây Chuyền Kim Cương Giọt Lệ",
    nameVi: "Dây Chuyền Kim Cương Giọt Lệ",
    price: 1500000,
    priceDisplay: "1.500.000 ₫",
    image: necklaceDiamond,
    category: "diamond",
  },
  {
    id: 2,
    name: "Dây Chuyền Ngôi Sao Bốn Cánh",
    nameVi: "Dây Chuyền Ngôi Sao Bốn Cánh",
    price: 800000,
    priceDisplay: "800.000 ₫",
    image: necklacePearl,
    category: "pearl",
  },
  {
    id: 3,
    name: "Dây Chuyền Ngôi Sao Năm Cánh",
    nameVi: "Dây Chuyền Ngôi Sao Năm Cánh",
    price: 1200000,
    priceDisplay: "1.200.000 ₫",
    image: necklaceGold,
    category: "gold",
  },
  {
    id: 4,
    name: "Dây Chuyền Hoa Bạc",
    nameVi: "Dây Chuyền Hoa Bạc",
    price: 2000000,
    priceDisplay: "2.000.000 ₫",
    image: necklaceLuxury,
    category: "luxury",
  },
  {
    id: 5,
    name: "Dây Chuyền Trăng Khuyết",
    nameVi: "Dây Chuyền Trăng Khuyết",
    price: 1800000,
    priceDisplay: "1.800.000 ₫",
    image: necklaceRosegold,
    category: "rosegold",
  },
  {
    id: 6,
    name: "Dây Chuyền Giọt Sương",
    nameVi: "Dây Chuyền Giọt Sương",
    price: 500000,
    priceDisplay: "500.000 ₫",
    image: necklaceSilver,
    category: "silver",
  },
];
