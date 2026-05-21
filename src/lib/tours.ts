import duGia from "@/assets/tour-dugia.jpg";
import taXua from "@/assets/tour-taxua.jpg";
import maiChau from "@/assets/tour-maichau.jpg";
import banGioc from "@/assets/tour-bangioc.jpg";
import muCangChai from "@/assets/tour-mucangchai.jpg";
import ninhBinh from "@/assets/tour-ninhbinh.jpg";

export type TourCategory = "Local Immersion" | "Trekking" | "Chill & Relax" | "Culture & Nature";

export interface Tour {
  slug: string;
  name: string;
  region: string;
  category: TourCategory;
  duration: string;
  groupSize: string;
  experience: string;
  image: string;
  priceStandard: number;
  pricePremium: number;
  pricePrivate: number;
  description: string;
  highlights: string[];
}

const vnd = (n: number) => n;

export const tours: Tour[] = [
  {
    slug: "du-gia-ha-giang",
    name: "Du Già — Hà Giang",
    region: "Hà Giang",
    category: "Local Immersion",
    duration: "3N2Đ",
    groupSize: "4–10 khách",
    experience: "Ăn — ở — sống cùng gia đình người Tày",
    image: duGia,
    priceStandard: vnd(5_390_000),
    pricePremium: vnd(6_390_000),
    pricePrivate: vnd(14_500_000),
    description:
      "Một hành trình chậm rãi vào thung lũng Du Già, nơi bạn ngủ trong nhà sàn của gia đình người Tày, ăn cá suối nướng, uống rượu ngô bên bếp lửa và đi bộ qua những thửa ruộng bậc thang được canh tác bởi chính chủ nhà.",
    highlights: [
      "Lưu trú trong nhà sàn truyền thống của người Tày",
      "Bữa cơm gia đình với đặc sản núi rừng",
      "Trekking nhẹ qua ruộng bậc thang và suối khoáng",
      "Giao lưu văn hoá, đốt lửa trại buổi tối",
    ],
  },
  {
    slug: "hoang-su-phi",
    name: "Hoàng Su Phì — Mùa lúa chín",
    region: "Hà Giang",
    category: "Trekking",
    duration: "3N2Đ",
    groupSize: "4–8 khách",
    experience: "Nhà sàn người Dao & ruộng bậc thang vàng rực",
    image: muCangChai,
    priceStandard: vnd(5_290_000),
    pricePremium: vnd(6_090_000),
    pricePrivate: vnd(13_000_000),
    description:
      "Hành trình dành cho người mê đi bộ và yêu mùa vàng. Vân Du đưa bạn xuyên qua những thửa ruộng bậc thang đẹp nhất Việt Nam, dừng chân tại bản người Dao đỏ, học cách hái chè Shan tuyết cổ thụ và tự nấu một bữa cơm của người bản địa.",
    highlights: [
      "Trekking 2 ngày qua thửa ruộng bậc thang Bản Phùng — Bản Luốc",
      "Lưu trú homestay cộng đồng người Dao đỏ",
      "Trải nghiệm hái và sao chè Shan tuyết",
      "Đón bình minh trên đỉnh Tây Côn Lĩnh",
    ],
  },
  {
    slug: "ta-xua-cloud-hunting",
    name: "Tà Xùa — Săn mây",
    region: "Sơn La",
    category: "Trekking",
    duration: "2N1Đ",
    groupSize: "6–10 khách",
    experience: "Săn biển mây trên sống lưng khủng long",
    image: taXua,
    priceStandard: vnd(2_390_000),
    pricePremium: vnd(2_890_000),
    pricePrivate: vnd(8_200_000),
    description:
      "Hai ngày một đêm leo lên đỉnh Tà Xùa để chạm vào biển mây huyền thoại. Xe limousine business đưa đón tận nơi, homestay view thung lũng, hướng dẫn viên bản địa dẫn đoàn đi săn mây từ 4 giờ sáng.",
    highlights: [
      "Đón bình minh trên 'sống lưng khủng long'",
      "Lưu trú bungalow gỗ view thung lũng mây",
      "Bữa tối BBQ bên bếp than hồng",
      "Cây cô đơn — điểm chụp ảnh huyền thoại",
    ],
  },
  {
    slug: "ban-gioc-cao-bang",
    name: "Bản Giốc — Cao Bằng",
    region: "Cao Bằng",
    category: "Local Immersion",
    duration: "3N2Đ",
    groupSize: "4–10 khách",
    experience: "Thác Bản Giốc & nhà sàn người Tày",
    image: banGioc,
    priceStandard: vnd(5_590_000),
    pricePremium: vnd(6_590_000),
    pricePrivate: vnd(15_500_000),
    description:
      "Vân Du dẫn bạn đến với thác Bản Giốc hùng vĩ, động Ngườm Ngao bí ẩn và những bản làng người Tày yên bình ven sông Quây Sơn. Bạn sẽ chèo bè tre đến chân thác, ngủ trong nhà sàn cổ và thưởng thức vịt quay 7 vị danh tiếng.",
    highlights: [
      "Chèo bè tre đến chân thác Bản Giốc",
      "Khám phá động Ngườm Ngao kỳ vĩ",
      "Lưu trú nhà sàn người Tày bên sông Quây Sơn",
      "Thưởng thức vịt quay 7 vị Cao Bằng",
    ],
  },
  {
    slug: "mai-chau-chill",
    name: "Mai Châu — Bản Lác",
    region: "Hoà Bình",
    category: "Chill & Relax",
    duration: "2N1Đ",
    groupSize: "4–10 khách",
    experience: "Đạp xe qua bản người Thái, tắm suối nước nóng",
    image: maiChau,
    priceStandard: vnd(2_890_000),
    pricePremium: vnd(3_690_000),
    pricePrivate: vnd(7_500_000),
    description:
      "Một cuối tuần thư giãn cho người yêu nhịp sống chậm. Vân Du chuẩn bị xe limousine đưa đón Hà Nội — Mai Châu, homestay nhà sàn người Thái với view ruộng lúa, đạp xe vòng quanh Bản Lác và buổi tối thưởng thức xôi nếp nương cùng rượu Mai Hạ.",
    highlights: [
      "Đạp xe qua Bản Lác — Bản Pom Coọng",
      "Homestay nhà sàn người Thái",
      "Bữa tối với xôi nếp nương & rượu cần",
      "Show múa sạp giao lưu cùng người dân",
    ],
  },
  {
    slug: "ninh-binh-trang-an",
    name: "Ninh Bình — Tràng An",
    region: "Ninh Bình",
    category: "Culture & Nature",
    duration: "2N1Đ",
    groupSize: "4–10 khách",
    experience: "Sông nước Tràng An & cố đô Hoa Lư",
    image: ninhBinh,
    priceStandard: vnd(2_990_000),
    pricePremium: vnd(3_490_000),
    pricePrivate: vnd(8_500_000),
    description:
      "Lướt thuyền nan qua những hang động kỳ vĩ của Tràng An, đạp xe qua Tam Cốc — Bích Động vào mùa lúa chín, ngắm hoàng hôn trên đỉnh Hang Múa. Vân Du chọn homestay nhà cổ giữa cánh đồng, xa hẳn những điểm check-in đông đúc.",
    highlights: [
      "Thuyền nan qua 9 hang động Tràng An",
      "Đạp xe Tam Cốc mùa lúa vàng",
      "Ngắm hoàng hôn từ đỉnh Hang Múa",
      "Lưu trú nhà cổ Bắc Bộ giữa cánh đồng",
    ],
  },
];

export const formatVnd = (n: number) =>
  new Intl.NumberFormat("vi-VN").format(n) + "₫";