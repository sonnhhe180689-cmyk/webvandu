import { useSyncExternalStore } from "react";

export type ProductStatus = "pending" | "approved" | "rejected";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock?: number;
  image?: string;
  submittedBy: string;
  submittedAt: string;
  status: ProductStatus;
  reviewNote?: string;
  description?: string;
}

const KEY = "collar.products.v1";

const seed: Product[] = [
  {
    id: "p_001",
    name: "Vòng cổ ngọc trai Pearl Bloom",
    category: "Ngọc trai",
    price: 2_490_000,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400",
    submittedBy: "Phạm Hồng Hạnh",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    status: "pending",
    description: "Vòng cổ ngọc trai tự nhiên, dây bạc 925.",
  },
  {
    id: "p_002",
    name: "Choker Velvet Rose",
    category: "Choker",
    price: 890_000,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400",
    submittedBy: "Trần Minh Đức",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    status: "pending",
    description: "Choker nhung đỏ phối hoa hồng kim loại.",
  },
  {
    id: "p_003",
    name: "Dây chuyền vàng Aurora",
    category: "Vàng 18K",
    price: 8_900_000,
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400",
    submittedBy: "Phạm Hồng Hạnh",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    status: "approved",
  },
  {
    id: "p_004",
    name: "Mặt đá thạch anh tím",
    category: "Đá phong thuỷ",
    price: 1_290_000,
    image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=400",
    submittedBy: "Trần Minh Đức",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    status: "approved",
  },
  {
    id: "p_005",
    name: "Vòng cổ bạc xoắn Helix",
    category: "Bạc",
    price: 1_590_000,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
    submittedBy: "Vũ Thu Trang",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    status: "rejected",
    reviewNote: "Hình ảnh chưa đạt chất lượng, vui lòng chụp lại.",
  },
  {
    id: "p_006",
    name: "Dây chuyền pha lê Crystal Drop",
    category: "Pha lê",
    price: 690_000,
    image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400",
    submittedBy: "Phạm Hồng Hạnh",
    submittedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    status: "pending",
  },
];

function read(): Product[] {
  if (typeof window === "undefined") return seed;
  try {
    const v = window.localStorage.getItem(KEY);
    return v ? (JSON.parse(v) as Product[]) : seed;
  } catch {
    return seed;
  }
}
function persist(v: Product[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(v));
}

let products: Product[] = read();
if (typeof window !== "undefined" && !window.localStorage.getItem(KEY)) persist(products);

const subs = new Set<() => void>();
function emit() {
  persist(products);
  subs.forEach((fn) => fn());
}

export function useProducts() {
  return useSyncExternalStore(
    (fn) => {
      subs.add(fn);
      return () => subs.delete(fn);
    },
    () => products,
    () => products,
  );
}

export function setProductStatus(id: string, status: ProductStatus, note?: string) {
  products = products.map((p) =>
    p.id === id ? { ...p, status, reviewNote: note ?? p.reviewNote } : p,
  );
  emit();
}

export function deleteProduct(id: string) {
  products = products.filter((p) => p.id !== id);
  emit();
}

export function addProduct(
  input: Omit<Product, "id" | "submittedAt" | "status"> & { status?: ProductStatus },
) {
  const p: Product = {
    ...input,
    id: `p_${Math.random().toString(36).slice(2, 8)}`,
    submittedAt: new Date().toISOString(),
    status: input.status ?? "pending",
  };
  products = [p, ...products];
  emit();
  return p;
}

// Manager store interface
export const productsStore = {
  getAll: () => products,
  add: (p: Omit<Product, "id" | "submittedAt" | "submittedBy">) => {
    const product: Product = {
      ...p,
      id: `p_${Math.random().toString(36).slice(2, 8)}`,
      submittedAt: new Date().toISOString(),
      submittedBy: "Manager",
    };
    products = [product, ...products];
    emit();
  },
  update: (id: string, p: Partial<Omit<Product, "id" | "submittedAt" | "submittedBy">>) => {
    products = products.map((x) => (x.id === id ? { ...x, ...p } : x));
    emit();
  },
  remove: (id: string) => {
    products = products.filter((x) => x.id !== id);
    emit();
  },
  removeMany: (ids: string[]) => {
    const s = new Set(ids);
    products = products.filter((x) => !s.has(x.id));
    emit();
  },
  setStatus: (ids: string[], status: ProductStatus) => {
    const s = new Set(ids);
    products = products.map((x) => (s.has(x.id) ? { ...x, status } : x));
    emit();
  },
  subscribe: (l: () => void) => {
    subs.add(l);
    return () => subs.delete(l);
  },
};

export function formatVND(n: number) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(n);
}
