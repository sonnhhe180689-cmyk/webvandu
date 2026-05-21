import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/manager/PageHeader";
import { useStore } from "@/lib/mock-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, Search, Lock, Unlock } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/user/manager/customers")({
  component: Customers,
});

type TabKey = "all" | "active" | "ordered" | "locked";

function Customers() {
  const { customers, tours, addCustomer, removeCustomer, toggleCustomerLock } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<TabKey>("all");
  const [form, setForm] = useState({ name: "", email: "", phone: "", tourId: "" });

  const stats = useMemo(() => ({
    all: customers.length,
    active: customers.filter((c) => c.status === "active").length,
    ordered: customers.filter((c) => !!c.tourId).length,
    locked: customers.filter((c) => c.status === "locked").length,
  }), [customers]);

  const filtered = customers
    .filter((c) => {
      if (tab === "active") return c.status === "active";
      if (tab === "locked") return c.status === "locked";
      if (tab === "ordered") return !!c.tourId;
      return true;
    })
    .filter((c) => [c.name, c.email, c.phone].some((v) => v.toLowerCase().includes(q.toLowerCase())));

  const submit = () => {
    if (!form.name || !form.email) return toast.error("Vui lòng nhập đầy đủ tên và email");
    addCustomer({ ...form, tourId: form.tourId || undefined });
    toast.success("Đã thêm khách hàng");
    setForm({ name: "", email: "", phone: "", tourId: "" });
    setOpen(false);
  };

  const statCards: { key: TabKey; label: string; value: number; accent: string }[] = [
    { key: "all", label: "TỔNG KHÁCH HÀNG", value: stats.all, accent: "text-foreground" },
    { key: "active", label: "ĐANG HOẠT ĐỘNG", value: stats.active, accent: "text-emerald-500" },
    { key: "ordered", label: "ĐÃ CÓ ĐƠN HÀNG", value: stats.ordered, accent: "text-blue-500" },
    { key: "locked", label: "ĐÃ KHÓA", value: stats.locked, accent: "text-red-500" },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <PageHeader
        title="Quản lý khách hàng"
        description="Danh sách và thông tin khách hàng đặt tua."
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button><Plus /> Thêm khách hàng</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Khách hàng mới</DialogTitle></DialogHeader>
              <div className="space-y-3">
                <div><Label>Họ tên</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
                <div><Label>Số điện thoại</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
                <div>
                  <Label>Tua đăng ký</Label>
                  <Select value={form.tourId} onValueChange={(v) => setForm({ ...form, tourId: v })}>
                    <SelectTrigger><SelectValue placeholder="Chọn tua" /></SelectTrigger>
                    <SelectContent>
                      {tours.map((t) => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter><Button onClick={submit}>Lưu</Button></DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setTab(s.key)}
            className={cn(
              "text-left rounded-xl border bg-card p-5 transition-all hover:shadow-sm",
              tab === s.key ? "border-teal-500 ring-1 ring-teal-500/30" : "border-border",
            )}
          >
            <div className="text-xs font-semibold tracking-wider text-muted-foreground">{s.label}</div>
            <div className={cn("mt-2 text-3xl font-semibold", s.accent)}>{s.value}</div>
          </button>
        ))}
      </div>

      <Card className="p-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
          <Tabs value={tab} onValueChange={(v) => setTab(v as TabKey)}>
            <TabsList>
              <TabsTrigger value="all">Tất cả</TabsTrigger>
              <TabsTrigger value="active">Đang hoạt động</TabsTrigger>
              <TabsTrigger value="ordered">Đã có đơn hàng</TabsTrigger>
              <TabsTrigger value="locked">Đã khóa</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Tìm theo tên, email, SĐT…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Họ tên</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>SĐT</TableHead>
              <TableHead>Tua</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Tham gia</TableHead>
              <TableHead className="w-24"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((c) => {
              const tour = tours.find((t) => t.id === c.tourId);
              const locked = c.status === "locked";
              return (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell>{c.email}</TableCell>
                  <TableCell>{c.phone}</TableCell>
                  <TableCell className="text-muted-foreground">{tour?.name ?? "—"}</TableCell>
                  <TableCell>
                    <Badge variant={locked ? "destructive" : "secondary"} className={locked ? "" : "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"}>
                      {locked ? "Đã khóa" : "Hoạt động"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{c.joinedAt}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" title={locked ? "Mở khóa" : "Khóa"} onClick={() => { toggleCustomerLock(c.id); toast.success(locked ? "Đã mở khóa" : "Đã khóa"); }}>
                        {locked ? <Unlock /> : <Lock />}
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => { removeCustomer(c.id); toast.success("Đã xóa"); }}>
                        <Trash2 className="text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-muted-foreground py-8">Không có khách hàng nào.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
