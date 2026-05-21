import { useSyncExternalStore } from "react";

export type UserStatus = "active" | "inactive" | "banned";

export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  status: UserStatus;
  orders: number;
  spent: number;
  createdAt: string;
};

const now = () => new Date().toISOString();

const initial: User[] = [
  { id: "u1", name: "Nguyễn Thu Hà", email: "ha.nguyen@example.com", phone: "0901 234 567", status: "active", orders: 12, spent: 18500000, createdAt: now() },
  { id: "u2", name: "Trần Minh Quân", email: "quan.tran@example.com", phone: "0902 345 678", status: "active", orders: 5, spent: 6200000, createdAt: now() },
  { id: "u3", name: "Lê Thảo Vy", email: "vy.le@example.com", phone: "0903 456 789", status: "active", orders: 3, spent: 2400000, createdAt: now() },
  { id: "u4", name: "Phạm Hoàng Nam", email: "nam.pham@example.com", phone: "0904 567 890", status: "inactive", orders: 2, spent: 1800000, createdAt: now() },
  { id: "u5", name: "Trịnh Mai Anh", email: "maianh@example.com", phone: "0905 678 901", status: "active", orders: 7, spent: 9100000, createdAt: now() },
  { id: "u6", name: "Đỗ Khánh Linh", email: "linh.do@example.com", phone: "0906 789 012", status: "banned", orders: 1, spent: 650000, createdAt: now() },
];

let users: User[] = [...initial];
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const usersStore = {
  getAll: () => users,
  add: (u: Omit<User, "id" | "createdAt" | "orders" | "spent">) => {
    users = [...users, { ...u, id: crypto.randomUUID(), orders: 0, spent: 0, createdAt: now() }];
    emit();
  },
  update: (id: string, u: Omit<User, "id" | "createdAt" | "orders" | "spent">) => {
    users = users.map((x) => (x.id === id ? { ...x, ...u } : x));
    emit();
  },
  remove: (id: string) => {
    users = users.filter((x) => x.id !== id);
    emit();
  },
  removeMany: (ids: string[]) => {
    const s = new Set(ids);
    users = users.filter((x) => !s.has(x.id));
    emit();
  },
  setStatus: (ids: string[], status: UserStatus) => {
    const s = new Set(ids);
    users = users.map((x) => (s.has(x.id) ? { ...x, status } : x));
    emit();
  },
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

export function useUsers() {
  return useSyncExternalStore(usersStore.subscribe, usersStore.getAll, usersStore.getAll);
}
