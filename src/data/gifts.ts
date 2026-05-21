import gift1 from "@/assets/gift-1.jpg";
import gift2 from "@/assets/gift-2.jpg";
import gift3 from "@/assets/gift-3.jpg";
import gift4 from "@/assets/gift-4.jpg";

export interface GiftItem {
  id: number;
  name: string;
  nameVi: string;
  price: number;
  priceDisplay: string;
  image: string;
  description: string;
}

export const gifts: GiftItem[] = [
  {
    id: 101,
    name: "Silver Gift Set",
    nameVi: "Bộ Quà Vòng Bạc",
    price: 0,
    priceDisplay: "0 ₫",
    image: gift1,
    description: "Hộp quà cao cấp kèm vòng bạc lấp lánh",
  },
  {
    id: 102,
    name: "Charm Gift Box",
    nameVi: "Hộp Quà Charm Bạc",
    price: 0,
    priceDisplay: "0 ₫",
    image: gift2,
    description: "Charm bạc sang trọng trong hộp quà thiết kế riêng",
  },
  {
    id: 103,
    name: "Pearl Bracelet Gift",
    nameVi: "Bộ Quà Vòng Bạc Ngọc Trai",
    price: 0,
    priceDisplay: "0 ₫",
    image: gift3,
    description: "Vòng bạc ngọc trai hoàn hảo cho người thân yêu",
  },
  {
    id: 104,
    name: "Silver Luxury Gift",
    nameVi: "Quà Tặng Bạc Sang Trọng",
    price: 0,
    priceDisplay: "0 ₫",
    image: gift4,
    description: "Quà tặng vòng bạc cao cấp với gói quà sang trọng",
  },
];
