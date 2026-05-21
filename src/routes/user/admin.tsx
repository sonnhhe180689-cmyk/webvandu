import { createFileRoute } from "@tanstack/react-router";
import { AdminLayout } from "@/components/admin/Layout";

export const Route = createFileRoute("/user/admin")({
  head: () => ({
    meta: [{ title: "Vân Du Admin Console" }, { name: "robots", content: "noindex,nofollow" }],
  }),
  component: AdminLayout,
});
