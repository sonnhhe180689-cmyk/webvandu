import { useSyncExternalStore } from "react";

export type CustomerTier = "vip" | "regular" | "new";
export type CustomerStatus = "active" | "blocked";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  tier: CustomerTier;
  status: CustomerStatus;
  totalOrders: number;
  totalSpent: number; // VND
  lastOrderAt?: string;
  createdAt: string;
  note?: string;
}

export const TIER_LABEL: Record<CustomerTier, string> = {
  vip: "VIP",
  regular: "Thân thiết",
  new: "Mới",
};

const KEY = "collar.customers.v1";

const seed: Customer[] = [
  {
    id: "c_001",
    name: "Đỗ Thị Mai Anh",
    email: "maianh.do@gmail.com",
    phone: "0903 111 222",
    tier: "vip",
    status: "active",
    totalOrders: 24,
    totalSpent: 48_500_000,
    lastOrderAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    createdAt: "2023-06-12T09:00:00.000Z",
  },
  {
    id: "c_002",
    name: "Hoàng Bảo Châu",
    email: "chau.hoang@gmail.com",
    phone: "0987 654 321",
    tier: "regular",
    status: "active",
    totalOrders: 9,
    totalSpent: 12_300_000,
    lastOrderAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    createdAt: "2024-02-20T09:00:00.000Z",
  },
  {
    id: "c_003",
    name: "Nguyễn Khánh Linh",
    email: "linh.nk@gmail.com",
    tier: "new",
    status: "active",
    totalOrders: 1,
    totalSpent: 890_000,
    lastOrderAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
  },
  {
    id: "c_004",
    name: "Trịnh Minh Phương",
    email: "phuong.tm@gmail.com",
    phone: "0911 223 344",
    tier: "regular",
    status: "active",
    totalOrders: 6,
    totalSpent: 7_450_000,
    lastOrderAt: "2025-03-18T10:00:00.000Z",
    createdAt: "2024-08-01T09:00:00.000Z",
  },
  {
    id: "c_005",
    name: "Bùi Quang Huy",
    email: "huy.bq@gmail.com",
    tier: "new",
    status: "blocked",
    totalOrders: 2,
    totalSpent: 1_200_000,
    lastOrderAt: "2025-01-04T09:00:00.000Z",
    createdAt: "2024-12-15T09:00:00.000Z",
    note: "Khóa do liên tục hoàn trả không lý do.",
  },
];

export interface PurchaseEntry {
  id: string;
  customerId: string;
  customerName: string;
  orderCode: string;
  product: string;
  amount: number;
  at: string;
}

const PKEY = "collar.purchases.v1";

const seedPurchases: PurchaseEntry[] = [
  {
    id: "p1",
    customerId: "c_001",
    customerName: "Đỗ Thị Mai Anh",
    orderCode: "#VC-1042",
    product: "Vòng cổ ngọc trai Pearl Bloom",
    amount: 2_450_000,
    at: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
  },
  {
    id: "p2",
    customerId: "c_003",
    customerName: "Nguyễn Khánh Linh",
    orderCode: "#VC-1041",
    product: "Choker Velvet Rose",
    amount: 890_000,
    at: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
  },
  {
    id: "p3",
    customerId: "c_002",
    customerName: "Hoàng Bảo Châu",
    orderCode: "#VC-1039",
    product: "Lắc tay Moonlight",
    amount: 1_350_000,
    at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
  {
    id: "p4",
    customerId: "c_001",
    customerName: "Đỗ Thị Mai Anh",
    orderCode: "#VC-1035",
    product: "Bộ trang sức Aurora",
    amount: 5_200_000,
    at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
  },
  {
    id: "p5",
    customerId: "c_004",
    customerName: "Trịnh Minh Phương",
    orderCode: "#VC-1028",
    product: "Khuyên tai Lily",
    amount: 720_000,
    at: "2025-03-18T10:00:00.000Z",
  },
];

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const v = window.localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, val: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(val));
}

let customers: Customer[] = read(KEY, seed);
const purchases: PurchaseEntry[] = read(PKEY, seedPurchases);
if (typeof window !== "undefined") {
  if (!window.localStorage.getItem(KEY)) write(KEY, customers);
  if (!window.localStorage.getItem(PKEY)) write(PKEY, purchases);
}

const subs = new Set<() => void>();
function emit() {
  write(KEY, customers);
  write(PKEY, purchases);
  subs.forEach((fn) => fn());
}
function subscribe(fn: () => void) {
  subs.add(fn);
  return () => {
    subs.delete(fn);
  };
}

export function useCustomers() {
  return useSyncExternalStore(
    subscribe,
    () => customers,
    () => customers,
  );
}

export function usePurchases() {
  return useSyncExternalStore(
    subscribe,
    () => purchases,
    () => purchases,
  );
}

export function createCustomer(
  input: Omit<Customer, "id" | "createdAt" | "totalOrders" | "totalSpent" | "status" | "tier"> & {
    tier?: CustomerTier;
    status?: CustomerStatus;
  },
) {
  const c: Customer = {
    id: `c_${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
    totalOrders: 0,
    totalSpent: 0,
    tier: input.tier ?? "new",
    status: input.status ?? "active",
    ...input,
  };
  customers = [c, ...customers];
  emit();
  return c;
}

export function updateCustomer(id: string, patch: Partial<Customer>) {
  customers = customers.map((c) => (c.id === id ? { ...c, ...patch } : c));
  emit();
}

export function deleteCustomer(id: string) {
  customers = customers.filter((c) => c.id !== id);
  emit();
}

export function setCustomerStatus(id: string, status: CustomerStatus) {
  updateCustomer(id, { status });
}

export function formatVND(n: number) {
  return n.toLocaleString("vi-VN") + "₫";
}

export function formatRelative(iso?: string) {
  if (!iso) return "Chưa có";
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "Vừa xong";
  if (m < 60) return `${m} phút trước`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} giờ trước`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} ngày trước`;
  return new Date(iso).toLocaleDateString("vi-VN");
}
