"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { SessionProvider, useSession } from "next-auth/react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { trackPage } from "@/lib/tracking";

function AdminShellInner({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  const isPublicRoute =
    pathname === "/admin/login" ||
    pathname === "/admin/forgot-password" ||
    pathname === "/admin/reset-password";

  // auth redirect
  useEffect(() => {
    if (status === "unauthenticated" && !isPublicRoute) {
      router.replace("/admin/login");
    }
  }, [status, isPublicRoute, router]);

  // analytics tracking (safe separation)
  useEffect(() => {
    if (session && !isPublicRoute) {
      trackPage();
    }
  }, [pathname, session, isPublicRoute]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (isPublicRoute) return <>{children}</>;
  if (!session) return null;

  return (
    <div className="min-h-screen flex bg-background">
      <AdminSidebar />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}

// Sessions are only needed in the admin area, so public pages never call /api/auth/session.
export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AdminShellInner>{children}</AdminShellInner>
    </SessionProvider>
  );
}
