import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/user")({
  component: UserLayout,
});

function UserLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.scrollTo(0, 0);
  }, [pathname]);

  const hideChrome =
    pathname.startsWith("/user/admin") ||
    pathname.startsWith("/user/auth") ||
    pathname.startsWith("/user/manager");

  return (
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <div className="min-h-screen bg-background">
        {!hideChrome && <Header />}
        <Outlet />
        {!hideChrome && <Footer />}
      </div>
    </TooltipProvider>
  );
}
