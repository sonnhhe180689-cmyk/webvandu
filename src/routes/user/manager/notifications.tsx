import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/manager/PageHeader";
import { useStore } from "@/lib/mock-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send, Bell } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/user/manager/notifications")({
  component: Notifications,
});

function Notifications() {
  const { notifications, tours, customers, addNotification } = useStore();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState<"all" | "tour">("all");
  const [tourId, setTourId] = useState("");

  const send = () => {
    if (!title || !message) return toast.error("Vui lòng nhập tiêu đề và nội dung");
    if (audience === "tour" && !tourId) return toast.error("Chọn tua để gửi");
    addNotification({ title, message, audience, tourId: audience === "tour" ? tourId : undefined });
    const count = audience === "all" ? customers.length : customers.filter((c) => c.tourId === tourId).length;
    toast.success(`Đã gửi đến ${count} khách hàng`);
    setTitle(""); setMessage(""); setTourId("");
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <PageHeader title="Thông báo khách hàng" description="Gửi thông báo về tua, lịch trình hoặc khuyến mãi." />
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2"><Send className="size-4" /> Soạn thông báo</h2>
          <div className="space-y-3">
            <div><Label>Tiêu đề</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} /></div>
            <div><Label>Nội dung</Label><Textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} /></div>
            <div>
              <Label>Đối tượng nhận</Label>
              <Select value={audience} onValueChange={(v) => setAudience(v as "all" | "tour")}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả khách hàng</SelectItem>
                  <SelectItem value="tour">Theo tua cụ thể</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {audience === "tour" && (
              <div>
                <Label>Tua</Label>
                <Select value={tourId} onValueChange={setTourId}>
                  <SelectTrigger><SelectValue placeholder="Chọn tua" /></SelectTrigger>
                  <SelectContent>
                    {tours.map((t) => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            )}
            <Button onClick={send} className="w-full"><Send /> Gửi thông báo</Button>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2"><Bell className="size-4" /> Lịch sử</h2>
          <div className="space-y-3">
            {notifications.length === 0 && <p className="text-sm text-muted-foreground">Chưa có thông báo.</p>}
            {notifications.map((n) => {
              const tour = tours.find((t) => t.id === n.tourId);
              return (
                <div key={n.id} className="p-3 rounded-md border bg-muted/30">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium text-sm">{n.title}</p>
                    <span className="text-xs text-muted-foreground shrink-0">{n.sentAt}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Gửi đến: {n.audience === "all" ? "Tất cả khách hàng" : `Khách của ${tour?.name ?? "—"}`}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}