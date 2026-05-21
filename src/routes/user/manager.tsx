import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout, managerNav } from "@/components/manager/Layout";

export const Route = createFileRoute("/user/manager")({
  head: () => ({
    meta: [{ title: "Vân Du Manager" }, { name: "robots", content: "noindex,nofollow" }],
  }),
  component: () => <DashboardLayout role="manager" items={managerNav} />,
});
