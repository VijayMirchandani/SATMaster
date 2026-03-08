"use client";

import Link from "next/link";
import { ArrowRight, GraduationCap, Loader2, Lock } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { AuthControls } from "./auth-controls";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getSupabaseBrowserClient } from "@/services/supabaseClient";

const navItems = [
  { href: "/", label: "Landing" },
  { href: "/onboarding", label: "Onboarding" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/practice", label: "Practice" },
  { href: "/review", label: "Review" },
  { href: "/benchmark", label: "Benchmark" },
];

export function AppShell({
  children,
  currentPath,
}: {
  children: React.ReactNode;
  currentPath?: string;
}) {
  const requireAuth = Boolean(currentPath && currentPath !== "/");
  const supabase = useMemo(() => {
    try {
      return getSupabaseBrowserClient();
    } catch {
      return null;
    }
  }, []);

  const [isAuthLoading, setIsAuthLoading] = useState(requireAuth);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (!requireAuth || !supabase) {
      setIsAuthLoading(false);
      setIsAuthenticated(!requireAuth);
      return;
    }

    let isMounted = true;

    void supabase.auth.getSession().then(({ data }) => {
      if (!isMounted) {
        return;
      }

      setIsAuthenticated(Boolean(data.session));
      setIsAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(Boolean(session));
      setIsAuthLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [requireAuth, supabase]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[color:var(--background)] text-[color:var(--foreground)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(64,164,255,0.22),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(45,212,191,0.16),transparent_24%),linear-gradient(180deg,#050b18_0%,#071223_35%,#030712_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(96,165,250,0.7),transparent)]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 sm:px-8 lg:px-10">
        <header className="mb-10 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center gap-3 text-white">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--primary),var(--accent))] shadow-[0_12px_32px_rgba(43,127,255,0.4)]">
              <GraduationCap className="size-5" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-cyan-200/80">SATMaster</div>
              <div className="text-sm text-slate-300">Deep Blue prep platform</div>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-4 py-2 text-sm font-medium transition",
                  currentPath === item.href ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/8 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
            <Link href="/practice" className="hidden sm:block">
              <Button className="group" variant="outline">
                Start improving
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <AuthControls />
          </div>
        </header>

        <main className="flex-1">
          {requireAuth ? (
            isAuthLoading ? (
              <div className="flex min-h-[320px] items-center justify-center">
                <div className="flex items-center gap-3 text-slate-300">
                  <Loader2 className="size-5 animate-spin" />
                  Checking your session...
                </div>
              </div>
            ) : isAuthenticated ? (
              children
            ) : (
              <section className="mx-auto grid max-w-xl gap-4 rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-white/10 text-cyan-200">
                  <Lock className="size-5" />
                </div>
                <h1 className="text-2xl font-semibold text-white">Sign in required</h1>
                <p className="text-slate-300">Please continue with Google to access this page.</p>
                <div className="mx-auto">
                  <AuthControls />
                </div>
              </section>
            )
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}
