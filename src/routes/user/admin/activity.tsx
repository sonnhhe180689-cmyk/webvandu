import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/admin/PageHeader";
import { useStore } from "@/lib/mock-store";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, ShieldCheck, UserCog } from "lucide-react";

export const Route = createFileRoute("/user/admin/activity")({
  component: Activity,
});

function Activity() {
  const { logs } = useStore();
  const [q, setQ] = useState("");
  const [role, setRole] = useState<"all" | "admin" | "manager">("all");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return logs.filter((l) => {
      const mq = !s || l.actor.toLowerCase().includes(s) || l.action.toLowerCase().includes(s) || l.target.toLowerCase().includes(s);
      const mr = role === "all" || l.role === role;
      return mq && mr;
    });
  }, [logs, q, role]);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <PageHeader title="Nhật ký hoạt động" description="Theo dõi mọi thao tác của Admin và Manager trên hệ thống." />

      <Card className="p-3 mb-5 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input className="pl-9 h-10 rounded-full bg-muted/40 border-transparent" placeholder="Tìm theo người, hành động, đối tượng…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <Select value={role} onValueChange={(v) => setRole(v as typeof role)}>
          <SelectTrigger className="md:w-44 h-10 rounded-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả vai trò</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="manager">Manager</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      <Card className="p-2">
        <div className="divide-y">
          {filtered.length === 0 && <p className="text-sm text-muted-foreground p-6 text-center">Không có hoạt động phù hợp.</p>}
          {filtered.map((l) => (
            <div key={l.id} className="flex items-center gap-3 p-3">
              <div className={`size-9 rounded-full grid place-items-center ${l.role === "admin" ? "bg-primary/10 text-primary" : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"}`}>
                {l.role === "admin" ? <ShieldCheck className="size-4" /> : <UserCog className="size-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm"><span className="font-medium">{l.actor}</span> · {l.action}</p>
                <p className="text-xs text-muted-foreground truncate">{l.target}</p>
              </div>
              <span className="text-xs text-muted-foreground shrink-0">{l.at}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
