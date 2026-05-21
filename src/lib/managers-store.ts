import { useSyncExternalStore } from "react";

export type ManagerRole = "owner" | "manager" | "editor" | "viewer";
export type ManagerStatus = "active" | "invited" | "suspended";

export interface Manager {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: ManagerRole;
  status: ManagerStatus;
  permissions: string[]; // e.g. ["products.read", "products.write", "settings"]
  lastActiveAt?: string;
  createdAt: string;
  note?: string;
}

export interface ActivityEntry {
  id: string;
  managerId: string;
  managerName: string;
  action: string;
  target?: string;
  at: string;
}

export const ALL_PERMISSIONS: { key: string; label: string; group: string }[] = [
  { key: "products.read", label: "Xem sản phẩm", group: "Sản phẩm" },
  { key: "products.write", label: "Sửa sản phẩm", group: "Sản phẩm" },
  { key: "products.delete", label: "Xóa sản phẩm", group: "Sản phẩm" },
  { key: "orders.read", label: "Xem đơn hàng", group: "Đơn hàng" },
  { key: "orders.write", label: "Xử lý đơn hàng", group: "Đơn hàng" },
  { key: "settings", label: "Cài đặt cửa hàng", group: "Hệ thống" },
  { key: "managers.read", label: "Xem nhân sự", group: "Hệ thống" },
];

export const ROLE_LABEL: Record<ManagerRole, string> = {
  owner: "Chủ cửa hàng",
  manager: "Quản lý",
  editor: "Biên tập",
  viewer: "Xem",
};

const ROLE_DEFAULT_PERMS: Record<ManagerRole, string[]> = {
  owner: ALL_PERMISSIONS.map((p) => p.key),
  manager: ["products.read", "products.write", "orders.read", "orders.write", "settings"],
  editor: ["products.read", "products.write"],
  viewer: ["products.read", "orders.read"],
};

export function defaultPermsFor(role: ManagerRole) {
  return [...ROLE_DEFAULT_PERMS[role]];
}

const KEY = "collar.managers.v1";
const ALOG = "collar.activity.v1";

const seed: Manager[] = [
  {
    id: "m_001",
    name: "Nguyễn Thị Lan",
    email: "lan.nguyen@vongco.shop",
    phone: "0901 234 567",
    role: "owner",
    status: "active",
    permissions: ROLE_DEFAULT_PERMS.owner,
    lastActiveAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    createdAt: "2024-08-04T09:00:00.000Z",
  },
  {
    id: "m_002",
    name: "Trần Minh Đức",
    email: "duc.tran@vongco.shop",
    phone: "0912 345 678",
    role: "manager",
    status: "active",
    permissions: ROLE_DEFAULT_PERMS.manager,
    lastActiveAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    createdAt: "2024-10-21T08:00:00.000Z",
  },
  {
    id: "m_003",
    name: "Phạm Hồng Hạnh",
    email: "hanh.pham@vongco.shop",
    role: "editor",
    status: "active",
    permissions: ROLE_DEFAULT_PERMS.editor,
    lastActiveAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    createdAt: "2025-01-15T10:00:00.000Z",
  },
  {
    id: "m_004",
    name: "Lê Quốc Anh",
    email: "anh.le@vongco.shop",
    role: "viewer",
    status: "invited",
    permissions: ROLE_DEFAULT_PERMS.viewer,
    createdAt: "2025-04-02T14:00:00.000Z",
  },
  {
    id: "m_005",
    name: "Vũ Thu Trang",
    email: "trang.vu@vongco.shop",
    role: "manager",
    status: "suspended",
    permissions: ROLE_DEFAULT_PERMS.manager,
    lastActiveAt: "2025-02-11T09:30:00.000Z",
    createdAt: "2024-12-01T11:00:00.000Z",
    note: "Tạm khóa do nghỉ phép dài hạn.",
  },
];

const seedActivity: ActivityEntry[] = [
  {
    id: "a1",
    managerId: "m_002",
    managerName: "Trần Minh Đức",
    action: "Cập nhật sản phẩm",
    target: "Vòng cổ ngọc trai Pearl Bloom",
    at: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
  },
  {
    id: "a2",
    managerId: "m_001",
    managerName: "Nguyễn Thị Lan",
    action: "Thêm quản lý",
    target: "Lê Quốc Anh",
    at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: "a3",
    managerId: "m_003",
    managerName: "Phạm Hồng Hạnh",
    action: "Đăng sản phẩm mới",
    target: "Choker Velvet Rose",
    at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: "a4",
    managerId: "m_002",
    managerName: "Trần Minh Đức",
    action: "Xử lý đơn hàng",
    target: "#VC-1029",
    at: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
  },
  {
    id: "a5",
    managerId: "m_001",
    managerName: "Nguyễn Thị Lan",
    action: "Khóa tài khoản",
    target: "Vũ Thu Trang",
    at: "2025-02-11T10:00:00.000Z",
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

let managers: Manager[] = read(KEY, seed);
let activity: ActivityEntry[] = read(ALOG, seedActivity);
if (typeof window !== "undefined") {
  if (!window.localStorage.getItem(KEY)) write(KEY, managers);
  if (!window.localStorage.getItem(ALOG)) write(ALOG, activity);
}

const subs = new Set<() => void>();
function emit() {
  write(KEY, managers);
  write(ALOG, activity);
  subs.forEach((fn) => fn());
}
function subscribe(fn: () => void) {
  subs.add(fn);
  return () => {
    subs.delete(fn);
  };
}

export function useManagers() {
  return useSyncExternalStore(
    subscribe,
    () => managers,
    () => managers,
  );
}
export function useActivity() {
  return useSyncExternalStore(
    subscribe,
    () => activity,
    () => activity,
  );
}

function logActivity(m: Manager | undefined, action: string, target?: string) {
  if (!m) return;
  activity = [
    {
      id: `a_${Date.now()}`,
      managerId: m.id,
      managerName: m.name,
      action,
      target,
      at: new Date().toISOString(),
    },
    ...activity,
  ].slice(0, 200);
}

export function createManager(
  input: Omit<Manager, "id" | "createdAt" | "permissions" | "status"> & {
    permissions?: string[];
    status?: ManagerStatus;
  },
) {
  const m: Manager = {
    id: `m_${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
    status: input.status ?? "invited",
    permissions: input.permissions ?? defaultPermsFor(input.role),
    ...input,
  };
  managers = [m, ...managers];
  logActivity(m, "Tạo tài khoản quản lý");
  emit();
  return m;
}

export function updateManager(id: string, patch: Partial<Manager>) {
  managers = managers.map((m) => (m.id === id ? { ...m, ...patch } : m));
  const m = managers.find((x) => x.id === id);
  logActivity(m, "Cập nhật tài khoản");
  emit();
}

export function deleteManager(id: string) {
  const m = managers.find((x) => x.id === id);
  managers = managers.filter((x) => x.id !== id);
  if (m) logActivity(m, "Xóa tài khoản");
  emit();
}

export function setManagerStatus(id: string, status: ManagerStatus) {
  const m = managers.find((x) => x.id === id);
  if (!m) return;
  updateManager(id, { status });
  logActivity(
    { ...m, status },
    status === "suspended"
      ? "Khóa tài khoản"
      : status === "active"
        ? "Mở khóa tài khoản"
        : "Gửi lời mời",
  );
  emit();
}

export function formatRelative(iso?: string) {
  if (!iso) return "Chưa đăng nhập";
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
