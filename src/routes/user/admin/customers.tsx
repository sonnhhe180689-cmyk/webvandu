import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { useStore, type Customer } from "@/lib/mock-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, Trash2, Power } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/user/admin/customers")({
  component: Customers,
});

type Form = Omit<Customer, "id" | "joinedAt" | "status">;
const empty: Form = { name: "", email: "", phone: "", tourId: undefined };

function Customers() {
  const { customers, tours, addCustomer, removeCustomer, toggleCustomer } = useStore();
  const [q, setQ] = useState("");
  const [statusF, setStatusF] = useState<"all" | "active" | "inactive">("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Form>(empty);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return customers.filter((c) => {
      const mq = !s || c.name.toLowerCase().includes(s) || c.email.toLowerCase().includes(s) || c.phone.includes(s);
      const ms = statusF === "all" || c.status === statusF;
      return mq && ms;
    });
  }, [q, customers, statusF]);

  const submit = () => {
    if (!form.name || !form.email) return toast.error("Vui lòng nhập tên và email");
    addCustomer(form);
    setForm(empty);
    setOpen(false);
    toast.success("Đã thêm khách hàng");
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <PageHeader
        title="Khách hàng"
        description="Xem và quản lý toàn bộ khách hàng đăng ký trên hệ thống."
        action={<Button onClick={() => { setForm(empty); setOpen(true); }}><Plus /> Thêm khách</Button>}
      />

      <Card className="p-3 mb-5 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input className="pl-9 h-10 rounded-full bg-muted/40 border-transparent" placeholder="Tìm tên, email, SĐT…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <Select value={statusF} onValueChange={(v) => setStatusF(v as typeof statusF)}>
          <SelectTrigger className="md:w-44 h-10 rounded-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả trạng thái</SelectItem>
            <SelectItem value="active">Đang hoạt động</SelectItem>
            <SelectItem value="inactive">Không hoạt động</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Họ tên</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>SĐT</TableHead>
              <TableHead>Tua đăng ký</TableHead>
              <TableHead>Tham gia</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead className="text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((c) => {
              const tour = tours.find((t) => t.id === c.tourId);
              return (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell>{c.email}</TableCell>
                  <TableCell>{c.phone}</TableCell>
                  <TableCell className="text-muted-foreground">{tour?.name ?? "—"}</TableCell>
                  <TableCell className="text-muted-foreground">{c.joinedAt}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${c.status === "active" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : "bg-muted text-muted-foreground"}`}>
                      {c.status === "active" ? "Hoạt động" : "Đã khóa"}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => toggleCustomer(c.id)}>
                      <Power className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => { removeCustomer(c.id); toast.success("Đã xóa"); }}>
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
            {filtered.length === 0 && (
              <TableRow><TableCell colSpan={7} className="text-center text-sm text-muted-foreground py-8">Không có khách hàng phù hợp.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Thêm khách hàng</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Họ tên</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div><Label>SĐT</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div>
              <Label>Tua đăng ký</Label>
              <Select value={form.tourId ?? "none"} onValueChange={(v) => setForm({ ...form, tourId: v === "none" ? undefined : v })}>
                <SelectTrigger><SelectValue placeholder="Chưa chọn" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Chưa chọn</SelectItem>
                  {tours.map((t) => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter><Button onClick={submit}>Thêm</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
