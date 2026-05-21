import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { useStore, type Notification } from "@/lib/mock-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send, Megaphone, Users, MapPin, UserCog } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/user/admin/notifications")({
  component: Notifications,
});

function Notifications() {
  const { notifications, tours, addNotification } = useStore();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState<Notification["audience"]>("all");
  const [tourId, setTourId] = useState<string>("");

  const send = () => {
    if (!title.trim() || !message.trim()) return toast.error("Nhập tiêu đề và nội dung");
    if (audience === "tour" && !tourId) return toast.error("Chọn tua áp dụng");
    addNotification({ title, message, audience, tourId: audience === "tour" ? tourId : undefined });
    setTitle(""); setMessage("");
    toast.success("Đã gửi thông báo");
  };

  const audienceIcon = (a: Notification["audience"]) =>
    a === "all" ? <Users className="size-3.5" /> : a === "tour" ? <MapPin className="size-3.5" /> : <UserCog className="size-3.5" />;
  const audienceLabel = (n: Notification) =>
    n.audience === "all" ? "Tất cả khách hàng"
    : n.audience === "managers" ? "Tất cả manager"
    : `Khách của ${tours.find((t) => t.id === n.tourId)?.name ?? "—"}`;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <PageHeader title="Trung tâm thông báo" description="Gửi thông báo đến khách hàng hoặc đội ngũ manager." />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Megaphone className="size-5 text-primary" />
            <h2 className="font-semibold">Soạn thông báo mới</h2>
          </div>
          <div className="space-y-3">
            <div><Label>Tiêu đề</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ví dụ: Khuyến mãi mùa hè" /></div>
            <div><Label>Nội dung</Label><Textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Nội dung thông báo..." /></div>
            <div>
              <Label>Người nhận</Label>
              <Select value={audience} onValueChange={(v) => setAudience(v as Notification["audience"])}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả khách hàng</SelectItem>
                  <SelectItem value="tour">Khách của một tua cụ thể</SelectItem>
                  <SelectItem value="managers">Tất cả manager</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {audience === "tour" && (
              <div>
                <Label>Tua áp dụng</Label>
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
          <h2 className="font-semibold mb-4">Lịch sử thông báo ({notifications.length})</h2>
          <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
            {notifications.length === 0 && <p className="text-sm text-muted-foreground">Chưa có thông báo.</p>}
            {notifications.map((n) => (
              <div key={n.id} className="p-3 rounded-md border bg-muted/30">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium text-sm">{n.title}</p>
                  <span className="text-xs text-muted-foreground shrink-0">{n.sentAt}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{n.message}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                  {audienceIcon(n.audience)}
                  <span>{audienceLabel(n)}</span>
                  <span>·</span>
                  <span>bởi {n.sentBy}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
