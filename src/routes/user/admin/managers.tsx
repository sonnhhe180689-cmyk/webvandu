import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { useStore, type Manager } from "@/lib/mock-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus, Search, Pencil, Trash2, ShieldOff, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/user/admin/managers")({
  component: Managers,
});

type Form = Omit<Manager, "id" | "createdAt" | "status">;
const empty: Form = { name: "", email: "", phone: "", region: "" };

function Managers() {
  const { managers, tours, addManager, updateManager, removeManager } = useStore();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<Form>(empty);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return !s ? managers : managers.filter((m) =>
      m.name.toLowerCase().includes(s) || m.email.toLowerCase().includes(s) || m.region.toLowerCase().includes(s),
    );
  }, [q, managers]);

  const toursOf = (name: string) => tours.filter((t) => t.updatedBy === name).length;

  const openNew = () => { setEditing(null); setForm(empty); setOpen(true); };
  const openEdit = (m: Manager) => {
    setEditing(m.id);
    setForm({ name: m.name, email: m.email, phone: m.phone, region: m.region });
    setOpen(true);
  };

  const submit = () => {
    if (!form.name || !form.email) return toast.error("Vui lòng nhập tên và email");
    if (editing) {
      updateManager(editing, form);
      toast.success("Đã cập nhật manager");
    } else {
      addManager(form);
      toast.success("Đã thêm manager mới");
    }
    setOpen(false);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <PageHeader
        title="Quản lý nhân viên (Managers)"
        description="Thêm, chỉnh sửa, khóa hoặc xóa tài khoản manager phụ trách tua."
        action={<Button onClick={openNew}><Plus /> Thêm manager</Button>}
      />

      <Card className="p-3 mb-5">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input className="pl-9 h-10 rounded-full bg-muted/40 border-transparent" placeholder="Tìm tên, email, khu vực…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Manager</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>SĐT</TableHead>
              <TableHead>Khu vực</TableHead>
              <TableHead>Tua phụ trách</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead className="text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((m) => (
              <TableRow key={m.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="size-9"><AvatarFallback className="bg-primary/10 text-primary text-xs">{m.name.split(" ").map((p) => p[0]).slice(-2).join("")}</AvatarFallback></Avatar>
                    <div>
                      <p className="font-medium text-sm">{m.name}</p>
                      <p className="text-xs text-muted-foreground">từ {m.createdAt}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{m.email}</TableCell>
                <TableCell>{m.phone}</TableCell>
                <TableCell className="text-muted-foreground">{m.region}</TableCell>
                <TableCell>{toursOf(m.name)}</TableCell>
                <TableCell>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${m.status === "active" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300"}`}>
                    {m.status === "active" ? "Đang hoạt động" : "Đã khóa"}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(m)}><Pencil className="size-4" /></Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        updateManager(m.id, { status: m.status === "active" ? "suspended" : "active" });
                        toast.success(m.status === "active" ? "Đã khóa manager" : "Đã mở khóa");
                      }}
                    >
                      {m.status === "active" ? <ShieldOff className="size-4 text-amber-600" /> : <ShieldCheck className="size-4 text-emerald-600" />}
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => { removeManager(m.id); toast.success("Đã xóa manager"); }}>
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow><TableCell colSpan={7} className="text-center text-sm text-muted-foreground py-8">Không tìm thấy manager.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? "Cập nhật manager" : "Thêm manager mới"}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Họ tên</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>SĐT</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
              <div><Label>Khu vực</Label><Input value={form.region} placeholder="Miền Bắc" onChange={(e) => setForm({ ...form, region: e.target.value })} /></div>
            </div>
          </div>
          <DialogFooter><Button onClick={submit}>{editing ? "Lưu" : "Thêm"}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
