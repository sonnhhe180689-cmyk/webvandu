import { create } from "zustand";
import type { StateCreator } from "zustand";

export type TourStatus = "draft" | "pending" | "approved" | "rejected";
export type Role = "admin" | "manager";

export interface Tour {
  id: string;
  name: string;
  destination: string;
  price: number;
  duration: string;
  startDate: string;
  description: string;
  status: TourStatus;
  updatedBy: string;
  rejectionReason?: string;
  bookings?: number;
  revenue?: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  tourId?: string;
  joinedAt: string;
  status: "active" | "inactive";
}

export interface Manager {
  id: string;
  name: string;
  email: string;
  phone: string;
  region: string;
  status: "active" | "suspended";
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  audience: "all" | "tour" | "managers";
  tourId?: string;
  sentAt: string;
  sentBy: string;
}

export interface ActivityLog {
  id: string;
  actor: string;
  role: Role;
  action: string;
  target: string;
  at: string;
}

interface State {
  tours: Tour[];
  customers: Customer[];
  managers: Manager[];
  notifications: Notification[];
  logs: ActivityLog[];
  settings: { siteName: string; supportEmail: string; autoApprove: boolean; maintenance: boolean };

  addTour: (t: Omit<Tour, "id" | "status" | "updatedBy">) => void;
  updateTour: (id: string, patch: Partial<Tour>) => void;
  submitForReview: (id: string) => void;
  approveTour: (id: string) => void;
  rejectTour: (id: string, reason: string) => void;
  deleteTour: (id: string) => void;

  addCustomer: (c: Omit<Customer, "id" | "joinedAt" | "status">) => void;
  removeCustomer: (id: string) => void;
  toggleCustomer: (id: string) => void;

  addManager: (m: Omit<Manager, "id" | "createdAt" | "status">) => void;
  updateManager: (id: string, patch: Partial<Manager>) => void;
  removeManager: (id: string) => void;

  addNotification: (n: Omit<Notification, "id" | "sentAt" | "sentBy">) => void;
  updateSettings: (patch: Partial<State["settings"]>) => void;
}

const uid = () => Math.random().toString(36).slice(2, 9);
const today = () => new Date().toISOString().slice(0, 10);
const now = () => new Date().toISOString().slice(0, 16).replace("T", " ");

const log = (actor: string, action: string, target: string): ActivityLog => ({
  id: uid(),
  actor,
  role: "admin",
  action,
  target,
  at: now(),
});

const creator: StateCreator<State> = (set) => ({
  tours: [
    { id: "t1", name: "Hạ Long 3N2Đ", destination: "Quảng Ninh", price: 3500000, duration: "3 ngày 2 đêm", startDate: "2026-06-10", description: "Du thuyền 5 sao, khám phá hang Sửng Sốt, đảo Ti Tốp.", status: "approved", updatedBy: "Manager A", bookings: 48, revenue: 168000000 },
    { id: "t2", name: "Đà Lạt mùa hoa", destination: "Lâm Đồng", price: 2800000, duration: "4 ngày 3 đêm", startDate: "2026-07-01", description: "Săn mây Cầu Đất, vườn dâu, làng Cù Lần.", status: "pending", updatedBy: "Manager A", bookings: 12, revenue: 33600000 },
    { id: "t3", name: "Phú Quốc nghỉ dưỡng", destination: "Kiên Giang", price: 6200000, duration: "5 ngày 4 đêm", startDate: "2026-08-15", description: "Resort 5 sao, cáp treo Hòn Thơm.", status: "draft", updatedBy: "Manager B", bookings: 0, revenue: 0 },
    { id: "t4", name: "Sapa săn mây", destination: "Lào Cai", price: 2200000, duration: "2 ngày 1 đêm", startDate: "2026-05-25", description: "Fansipan, bản Cát Cát, chợ phiên.", status: "pending", updatedBy: "Manager B", bookings: 5, revenue: 11000000 },
    { id: "t5", name: "Đà Nẵng – Hội An", destination: "Đà Nẵng", price: 4100000, duration: "4 ngày 3 đêm", startDate: "2026-06-20", description: "Bà Nà Hills, phố cổ Hội An.", status: "approved", updatedBy: "Manager C", bookings: 73, revenue: 299300000 },
    { id: "t6", name: "Côn Đảo tâm linh", destination: "Bà Rịa-Vũng Tàu", price: 5400000, duration: "3 ngày 2 đêm", startDate: "2026-09-02", description: "Viếng nghĩa trang Hàng Dương, biển đẹp.", status: "rejected", updatedBy: "Manager A", rejectionReason: "Thiếu lịch trình chi tiết theo ngày.", bookings: 0, revenue: 0 },
  ],
  customers: [
    { id: "c1", name: "Nguyễn Văn An", email: "an@example.com", phone: "0901234567", tourId: "t1", joinedAt: "2026-04-12", status: "active" },
    { id: "c2", name: "Trần Thị Bình", email: "binh@example.com", phone: "0907654321", tourId: "t2", joinedAt: "2026-05-02", status: "active" },
    { id: "c3", name: "Lê Hoàng Cường", email: "cuong@example.com", phone: "0912223344", joinedAt: "2026-05-10", status: "inactive" },
    { id: "c4", name: "Phạm Mai Dung", email: "dung@example.com", phone: "0938881122", tourId: "t5", joinedAt: "2026-05-12", status: "active" },
    { id: "c5", name: "Vũ Quang Huy", email: "huy@example.com", phone: "0945556677", tourId: "t1", joinedAt: "2026-05-14", status: "active" },
    { id: "c6", name: "Đặng Thu Hà", email: "ha@example.com", phone: "0978889900", tourId: "t5", joinedAt: "2026-05-16", status: "active" },
  ],
  managers: [
    { id: "m1", name: "Manager A", email: "manager.a@vandu.vn", phone: "0911000001", region: "Miền Bắc", status: "active", createdAt: "2026-01-05" },
    { id: "m2", name: "Manager B", email: "manager.b@vandu.vn", phone: "0911000002", region: "Miền Trung", status: "active", createdAt: "2026-02-10" },
    { id: "m3", name: "Manager C", email: "manager.c@vandu.vn", phone: "0911000003", region: "Miền Nam", status: "active", createdAt: "2026-03-18" },
    { id: "m4", name: "Manager D", email: "manager.d@vandu.vn", phone: "0911000004", region: "Tây Nguyên", status: "suspended", createdAt: "2026-04-22" },
  ],
  notifications: [
    { id: "n1", title: "Lịch khởi hành mới", message: "Tua Hạ Long khởi hành 10/06.", audience: "tour", tourId: "t1", sentAt: "2026-05-15", sentBy: "Admin" },
    { id: "n2", title: "Cập nhật quy trình duyệt tua", message: "Tất cả manager vui lòng đính kèm lịch trình từng ngày.", audience: "managers", sentAt: "2026-05-17", sentBy: "Admin" },
  ],
  logs: [
    { id: "l1", actor: "Admin", role: "admin", action: "Duyệt tua", target: "Hạ Long 3N2Đ", at: "2026-05-15 09:12" },
    { id: "l2", actor: "Manager A", role: "manager", action: "Gửi duyệt", target: "Đà Lạt mùa hoa", at: "2026-05-16 14:30" },
    { id: "l3", actor: "Admin", role: "admin", action: "Từ chối tua", target: "Côn Đảo tâm linh", at: "2026-05-17 10:05" },
  ],
  settings: { siteName: "Vân Du", supportEmail: "support@vandu.vn", autoApprove: false, maintenance: false },

  addTour: (t) =>
    set((s) => ({
      tours: [...s.tours, { ...t, id: uid(), status: "draft", updatedBy: "Admin", bookings: 0, revenue: 0 }],
      logs: [log("Admin", "Tạo tua", t.name), ...s.logs],
    })),
  updateTour: (id, patch) => set((s) => ({ tours: s.tours.map((t) => (t.id === id ? { ...t, ...patch } : t)) })),
  submitForReview: (id) =>
    set((s) => ({ tours: s.tours.map((t) => (t.id === id ? { ...t, status: "pending", rejectionReason: undefined } : t)) })),
  approveTour: (id) =>
    set((s) => {
      const t = s.tours.find((x) => x.id === id);
      return {
        tours: s.tours.map((x) => (x.id === id ? { ...x, status: "approved" as TourStatus, rejectionReason: undefined } : x)),
        logs: t ? [log("Admin", "Duyệt tua", t.name), ...s.logs] : s.logs,
      };
    }),
  rejectTour: (id, reason) =>
    set((s) => {
      const t = s.tours.find((x) => x.id === id);
      return {
        tours: s.tours.map((x) => (x.id === id ? { ...x, status: "rejected" as TourStatus, rejectionReason: reason } : x)),
        logs: t ? [log("Admin", "Từ chối tua", `${t.name} — ${reason}`), ...s.logs] : s.logs,
      };
    }),
  deleteTour: (id) =>
    set((s) => {
      const t = s.tours.find((x) => x.id === id);
      return {
        tours: s.tours.filter((x) => x.id !== id),
        logs: t ? [log("Admin", "Xóa tua", t.name), ...s.logs] : s.logs,
      };
    }),

  addCustomer: (c) =>
    set((s) => ({ customers: [...s.customers, { ...c, id: uid(), joinedAt: today(), status: "active" }] })),
  removeCustomer: (id) => set((s) => ({ customers: s.customers.filter((c) => c.id !== id) })),
  toggleCustomer: (id) =>
    set((s) => ({
      customers: s.customers.map((c) =>
        c.id === id ? { ...c, status: c.status === "active" ? "inactive" : "active" } : c,
      ),
    })),

  addManager: (m) =>
    set((s) => ({
      managers: [...s.managers, { ...m, id: uid(), createdAt: today(), status: "active" }],
      logs: [log("Admin", "Thêm manager", m.name), ...s.logs],
    })),
  updateManager: (id, patch) =>
    set((s) => ({ managers: s.managers.map((m) => (m.id === id ? { ...m, ...patch } : m)) })),
  removeManager: (id) =>
    set((s) => {
      const m = s.managers.find((x) => x.id === id);
      return {
        managers: s.managers.filter((x) => x.id !== id),
        logs: m ? [log("Admin", "Xóa manager", m.name), ...s.logs] : s.logs,
      };
    }),

  addNotification: (n) =>
    set((s) => ({
      notifications: [{ ...n, id: uid(), sentAt: today(), sentBy: "Admin" }, ...s.notifications],
      logs: [log("Admin", "Gửi thông báo", n.title), ...s.logs],
    })),
  updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
});

export const useStore = create<State>()(creator);

export const statusLabel: Record<TourStatus, string> = {
  draft: "Nháp",
  pending: "Chờ duyệt",
  approved: "Đã duyệt",
  rejected: "Bị từ chối",
};
