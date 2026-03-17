"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Route } from "next";
import { AuthProvider, useAuth } from "@/components/AuthProvider";

function Navigation() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const links: Array<{ href: Route; label: string }> = [
    { href: "/", label: "Home" },
    { href: "/emergency", label: "Emergency" },
    { href: "/dashboard", label: "Dashboard" }
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-[var(--brand-dark)]">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand)] text-white">C</span>
          CRHMS
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm ${pathname === item.href ? "font-semibold text-[var(--brand-dark)]" : "text-slate-600"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium">{user.role}</span>
              <button onClick={logout} className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white">
                Login
              </Link>
              <Link href="/register" className="rounded-full border border-slate-300 px-4 py-2 text-sm">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <Navigation />
      <main className="mx-auto max-w-7xl px-6 py-10">{children}</main>
    </AuthProvider>
  );
}
