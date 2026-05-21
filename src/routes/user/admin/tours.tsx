import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader, StatusBadge } from "@/components/admin/PageHeader";
import { useStore, statusLabel, type TourStatus } from "@/lib/mock-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X, Search, AlertCircle, Trash2, Eye } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/user/admin/tours")({
  component: AdminTours,
});

function AdminTours() {
  const { tours, approveTour, rejectTour, deleteTour } = useStore();
  const [tab, setTab] = useState<TourStatus | "all">("pending");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc">("newest");
  const [rejectFor, setRejectFor] = useState<string | null>(null);
  const [viewFor, setViewFor] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = tours.filter((t) => {
      const matchQ = !q || t.name.toLowerCase().includes(q) || t.destination.toLowerCase().includes(q) || t.updatedBy.toLowerCase().includes(q);
      const matchT = tab === "all" || t.status === tab;
      return matchQ && matchT;
    });
    list = [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return b.startDate.localeCompare(a.startDate);
    });
    return list;
  }, [tours, query, tab, sortBy]);

  const counts = {
    all: tours.length,
    pending: tours.filter((t) => t.status === "pending").length,
    approved: tours.filter((t) => t.status === "approved").length,
    rejected: tours.filter((t) => t.status === "rejected").length,
    draft: tours.filter((t) => t.status === "draft").length,
  };

  const view = tours.find((t) => t.id === viewFor);

  const doReject = () => {
    if (!rejectFor) return;
    if (!reason.trim()) return toast.error("Vui lòng nhập lý do từ chối");
    rejectTour(rejectFor, reason.trim());
    toast.success("Đã từ chối tua");
    setRejectFor(null);
    setReason("");
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <PageHeader title="Duyệt tua du lịch" description="Xét duyệt, từ chối hoặc gỡ tua do các manager đề xuất." />

      <Tabs value={tab} onValueChange={(v) => setTab(v as TourStatus | "all")} className="mb-4">
        <TabsList>
          <TabsTrigger value="pending">Chờ duyệt ({counts.pending})</TabsTrigger>
          <TabsTrigger value="approved">Đã duyệt ({counts.approved})</TabsTrigger>
          <TabsTrigger value="rejected">Từ chối ({counts.rejected})</TabsTrigger>
          <TabsTrigger value="draft">Nháp ({counts.draft})</TabsTrigger>
          <TabsTrigger value="all">Tất cả ({counts.all})</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card className="p-3 mb-5 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm theo tên tua, điểm đến, manager…" className="pl-9 h-10 rounded-full bg-muted/40 border-transparent focus-visible:bg-background" />
        </div>
        <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
          <SelectTrigger className="md:w-44 h-10 rounded-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Mới nhất</SelectItem>
            <SelectItem value="price-asc">Giá tăng dần</SelectItem>
            <SelectItem value="price-desc">Giá giảm dần</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tên tua</TableHead>
              <TableHead>Điểm đến</TableHead>
              <TableHead>Giá</TableHead>
              <TableHead>Khởi hành</TableHead>
              <TableHead>Manager</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead className="text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow><TableCell colSpan={7} className="text-center text-sm text-muted-foreground py-8">Không có tua phù hợp.</TableCell></TableRow>
            )}
            {filtered.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="font-medium">{t.name}</TableCell>
                <TableCell className="text-muted-foreground">{t.destination}</TableCell>
                <TableCell>{t.price.toLocaleString("vi-VN")}₫</TableCell>
                <TableCell className="text-muted-foreground">{t.startDate}</TableCell>
                <TableCell className="text-muted-foreground">{t.updatedBy}</TableCell>
                <TableCell><StatusBadge status={t.status} /></TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => setViewFor(t.id)}><Eye className="size-4" /></Button>
                    {t.status === "pending" && (
                      <>
                        <Button variant="ghost" size="icon" onClick={() => { approveTour(t.id); toast.success("Đã duyệt"); }}>
                          <Check className="size-4 text-emerald-600" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => { setRejectFor(t.id); setReason(""); }}>
                          <X className="size-4 text-red-600" />
                        </Button>
                      </>
                    )}
                    {t.status === "approved" && (
                      <Button variant="ghost" size="icon" onClick={() => { setRejectFor(t.id); setReason(""); }}>
                        <X className="size-4 text-red-600" />
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" onClick={() => { deleteTour(t.id); toast.success("Đã xóa tua"); }}>
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={!!rejectFor} onOpenChange={(o) => !o && setRejectFor(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Từ chối tua</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Label>Lý do từ chối</Label>
            <Textarea rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Ví dụ: Thiếu lịch trình chi tiết..." />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectFor(null)}>Hủy</Button>
            <Button variant="destructive" onClick={doReject}>Xác nhận từ chối</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!view} onOpenChange={(o) => !o && setViewFor(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{view?.name}</DialogTitle></DialogHeader>
          {view && (
            <div className="space-y-2 text-sm">
              <p><strong>Điểm đến:</strong> {view.destination}</p>
              <p><strong>Thời lượng:</strong> {view.duration}</p>
              <p><strong>Giá:</strong> {view.price.toLocaleString("vi-VN")}₫</p>
              <p><strong>Khởi hành:</strong> {view.startDate}</p>
              <p><strong>Manager:</strong> {view.updatedBy}</p>
              <p><strong>Trạng thái:</strong> {statusLabel[view.status]}</p>
              <p className="text-muted-foreground">{view.description}</p>
              {view.rejectionReason && (
                <div className="flex gap-2 p-2 rounded-md bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-300">
                  <AlertCircle className="size-4 shrink-0 mt-0.5" />
                  <span><strong>Đã từ chối:</strong> {view.rejectionReason}</span>
                </div>
              )}
              <div className="flex gap-4 pt-2 border-t text-xs text-muted-foreground">
                <span>Booking: <strong className="text-foreground">{view.bookings ?? 0}</strong></span>
                <span>Doanh thu: <strong className="text-foreground">{(view.revenue ?? 0).toLocaleString("vi-VN")}₫</strong></span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
