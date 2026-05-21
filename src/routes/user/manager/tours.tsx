import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader, StatusBadge } from "@/components/manager/PageHeader";
import { useStore, statusLabel, type Tour, type TourStatus } from "@/lib/mock-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Send, Pencil, AlertCircle, Search } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/user/manager/tours")({
  component: Tours,
});

type FormState = Omit<Tour, "id" | "status" | "updatedBy">;
const empty: FormState = { name: "", destination: "", price: 0, duration: "", startDate: "", description: "" };

function Tours() {
  const { tours, addTour, updateTour, submitForReview } = useStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(empty);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TourStatus | "all">("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "price-asc" | "price-desc" | "name">("newest");

  const visibleTours = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = tours.filter((t) => {
      const matchQ = !q || t.name.toLowerCase().includes(q) || t.destination.toLowerCase().includes(q);
      const matchS = statusFilter === "all" || t.status === statusFilter;
      return matchQ && matchS;
    });
    list = [...list].sort((a, b) => {
      switch (sortBy) {
        case "newest": return b.startDate.localeCompare(a.startDate);
        case "oldest": return a.startDate.localeCompare(b.startDate);
        case "price-asc": return a.price - b.price;
        case "price-desc": return b.price - a.price;
        case "name": return a.name.localeCompare(b.name, "vi");
      }
    });
    return list;
  }, [tours, query, statusFilter, sortBy]);

  const openNew = () => { setEditing(null); setForm(empty); setOpen(true); };
  const openEdit = (t: Tour) => {
    setEditing(t.id);
    setForm({ name: t.name, destination: t.destination, price: t.price, duration: t.duration, startDate: t.startDate, description: t.description });
    setOpen(true);
  };

  const submit = () => {
    if (!form.name || !form.destination) return toast.error("Vui lòng nhập tên và điểm đến");
    if (editing) {
      updateTour(editing, { ...form, status: "draft" });
      toast.success("Đã cập nhật. Hãy gửi duyệt để Admin xét duyệt.");
    } else {
      addTour(form);
      toast.success("Đã tạo tua mới ở trạng thái nháp.");
    }
    setOpen(false);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <PageHeader
        title="Quản lý tua du lịch"
        description="Tạo và cập nhật tua. Mọi thay đổi cần Admin duyệt trước khi công bố."
        action={<Button onClick={openNew}><Plus /> Thêm tua mới</Button>}
      />

      <Card className="p-3 mb-5 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên tua hoặc điểm đến…"
            className="pl-9 h-10 rounded-full bg-muted/40 border-transparent focus-visible:bg-background"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as TourStatus | "all")}>
          <SelectTrigger className="md:w-48 h-10 rounded-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả trạng thái</SelectItem>
            {(Object.keys(statusLabel) as TourStatus[]).map((s) => (
              <SelectItem key={s} value={s}>{statusLabel[s]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
          <SelectTrigger className="md:w-44 h-10 rounded-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Mới nhất</SelectItem>
            <SelectItem value="oldest">Cũ nhất</SelectItem>
            <SelectItem value="price-asc">Giá tăng dần</SelectItem>
            <SelectItem value="price-desc">Giá giảm dần</SelectItem>
            <SelectItem value="name">Tên A→Z</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {visibleTours.length === 0 && (
          <Card className="p-8 text-center text-sm text-muted-foreground md:col-span-2">
            Không tìm thấy tua phù hợp.
          </Card>
        )}
        {visibleTours.map((t) => (
          <Card key={t.id} className="p-5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h3 className="font-semibold">{t.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{t.destination} · {t.duration}</p>
              </div>
              <StatusBadge status={t.status} />
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{t.description}</p>
            <div className="flex items-center justify-between text-sm mb-3">
              <span className="font-semibold text-primary">{t.price.toLocaleString("vi-VN")}₫</span>
              <span className="text-muted-foreground">Khởi hành: {t.startDate}</span>
            </div>
            {t.status === "rejected" && t.rejectionReason && (
              <div className="flex gap-2 p-2 rounded-md bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-300 mb-3">
                <AlertCircle className="size-4 shrink-0 mt-0.5" />
                <span><strong>Admin từ chối:</strong> {t.rejectionReason}</span>
              </div>
            )}
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => openEdit(t)}><Pencil /> Sửa</Button>
              {(t.status === "draft" || t.status === "rejected") && (
                <Button size="sm" onClick={() => { submitForReview(t.id); toast.success("Đã gửi cho Admin duyệt"); }}>
                  <Send /> Gửi duyệt
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{editing ? "Cập nhật tua" : "Tua mới"}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Tên tua</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Điểm đến</Label><Input value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} /></div>
              <div><Label>Thời lượng</Label><Input value={form.duration} placeholder="3 ngày 2 đêm" onChange={(e) => setForm({ ...form, duration: e.target.value })} /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Giá (₫)</Label><Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} /></div>
              <div><Label>Ngày khởi hành</Label><Input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></div>
            </div>
            <div><Label>Mô tả</Label><Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <p className="text-xs text-muted-foreground">Lưu ý: Sau khi lưu, tua sẽ ở trạng thái <strong>Nháp</strong>. Bấm "Gửi duyệt" để Admin xét duyệt.</p>
          </div>
          <DialogFooter><Button onClick={submit}>{editing ? "Lưu thay đổi" : "Tạo tua"}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}