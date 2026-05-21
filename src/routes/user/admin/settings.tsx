import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/admin/PageHeader";
import { useStore } from "@/lib/mock-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export const Route = createFileRoute("/user/admin/settings")({
  component: Settings,
});

function Settings() {
  const { settings, updateSettings } = useStore();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <PageHeader title="Cài đặt hệ thống" description="Cấu hình chung cho nền tảng Vân Du." />

      <Card className="p-6 mb-6">
        <h2 className="font-semibold mb-4">Thông tin chung</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label>Tên hệ thống</Label>
            <Input value={settings.siteName} onChange={(e) => updateSettings({ siteName: e.target.value })} />
          </div>
          <div>
            <Label>Email hỗ trợ</Label>
            <Input type="email" value={settings.supportEmail} onChange={(e) => updateSettings({ supportEmail: e.target.value })} />
          </div>
        </div>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="font-semibold mb-4">Tùy chọn vận hành</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Tự động duyệt tua mới</p>
              <p className="text-xs text-muted-foreground">Nếu bật, tua do manager gửi sẽ tự động được duyệt mà không cần Admin xem xét.</p>
            </div>
            <Switch checked={settings.autoApprove} onCheckedChange={(v) => updateSettings({ autoApprove: v })} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Chế độ bảo trì</p>
              <p className="text-xs text-muted-foreground">Tạm khóa truy cập của khách hàng để bảo trì hệ thống.</p>
            </div>
            <Switch checked={settings.maintenance} onCheckedChange={(v) => updateSettings({ maintenance: v })} />
          </div>
        </div>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="font-semibold mb-1">Tài khoản Admin</h2>
        <p className="text-xs text-muted-foreground mb-4">Cập nhật mật khẩu Admin (demo, không thay đổi thực).</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div><Label>Mật khẩu hiện tại</Label><Input type="password" /></div>
          <div><Label>Mật khẩu mới</Label><Input type="password" /></div>
        </div>
      </Card>

      <div className="flex justify-end gap-2">
        <Button variant="outline">Hủy</Button>
        <Button onClick={() => toast.success("Đã lưu cài đặt")}>Lưu thay đổi</Button>
      </div>
    </div>
  );
}
