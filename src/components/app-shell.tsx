import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

import { AuthControls } from "./auth-controls";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
