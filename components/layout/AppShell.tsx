"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ClipboardCheck,
  Code2,
  Compass,
  ExternalLink,
  FlaskConical,
  FolderGit2,
  GraduationCap,
  Home,
  LayoutDashboard,
  Layers,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Rocket,
  Sparkles,
  Terminal,
  Trophy,
  X,
} from "lucide-react";
import {
  COURSE_CODE,
  LAB_COURSE_CODE,
  TOTAL_EXPERIMENTS,
  TOTAL_TOPICS,
  TOTAL_TOPICS_BY_UNIT,
} from "@/lib/constants";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { Footer } from "./Footer";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const MAIN_NAV: { group: string; items: NavItem[] }[] = [
  {
    group: "Core",
    items: [
      { label: "Home", href: "/", icon: Home },
      { label: "Dashboard", href: "/dashboard/", icon: LayoutDashboard },
      { label: "Course Overview", href: "/course/overview/", icon: GraduationCap },
      { label: "Learning Roadmap", href: "/roadmap/", icon: Compass },
    ],
  },
  {
    group: "Theory (B24EA0602)",
    items: [
      { label: "Unit 1: Language & Raw Text", href: "/course/unit-1/", icon: BookOpen, badge: String(TOTAL_TOPICS_BY_UNIT["unit-1"]) },
      { label: "Unit 2: Tagging & Classifying", href: "/course/unit-2/", icon: Layers, badge: String(TOTAL_TOPICS_BY_UNIT["unit-2"]) },
      { label: "Unit 3: Summarization & Clustering", href: "/course/unit-3/", icon: Code2, badge: String(TOTAL_TOPICS_BY_UNIT["unit-3"]) },
      { label: "Unit 4: Semantics & Sentiment", href: "/course/unit-4/", icon: Sparkles, badge: String(TOTAL_TOPICS_BY_UNIT["unit-4"]) },
    ],
  },
  {
    group: "Lab (B24EA0604) & Mastery",
    items: [
      { label: "Practical Laboratory", href: "/laboratory/", icon: FlaskConical, badge: String(TOTAL_EXPERIMENTS) },
      { label: "Self-Learning Exercises", href: "/self-learning/", icon: GraduationCap, badge: "3" },
      { label: "NLP Playground", href: "/playground/", icon: Terminal },
      { label: "Assessments", href: "/assessments/", icon: ClipboardCheck },
      { label: "Projects", href: "/projects/", icon: Rocket, badge: "60" },
      { label: "Challenges", href: "/challenges/", icon: Trophy },
      { label: "Resources", href: "/resources/", icon: FolderGit2 },
    ],
  },
];

function isActivePath(pathname: string, href: string): boolean {
  const normPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const normHref = href.endsWith("/") ? href : `${href}/`;
  if (normHref === "/") return normPath === "/";
  return normPath === normHref || normPath.startsWith(normHref);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const { progress, hydrated, setLastVisitedRoute } = useLearningProgress();

  useEffect(() => {
    setMobileOpen(false);
    if (hydrated && pathname !== "/") {
      setLastVisitedRoute(pathname);
    }
  }, [pathname, hydrated, setLastVisitedRoute]);

  const completedCount = hydrated ? progress.completedTopics.length : 0;
  const pct = Math.min(100, Math.round((completedCount / TOTAL_TOPICS) * 100));

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Header */}
      <header className="sticky top-0 z-40 h-16 bg-navy-950 text-white border-b border-navy-800 no-print">
        <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-navy-800 transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setDesktopSidebarOpen((v) => !v)}
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-slate-200 hover:bg-navy-800 border border-navy-800 hover:border-navy-700 transition-colors text-xs font-medium"
              aria-label={desktopSidebarOpen ? "Hide course sidebar" : "Show course sidebar"}
              title={desktopSidebarOpen ? "Hide course sidebar for wider reading" : "Show course sidebar"}
            >
              {desktopSidebarOpen ? (
                <PanelLeftClose className="w-4 h-4 text-teal-300" />
              ) : (
                <PanelLeftOpen className="w-4 h-4 text-teal-300" />
              )}
              <span className="hidden xl:inline">
                {desktopSidebarOpen ? "Hide Menu" : "Show Menu"}
              </span>
            </button>
            <Link href="/" className="flex items-center gap-2.5 min-w-0 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-500 to-sky-600 flex items-center justify-center shrink-0 shadow-sm">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="font-semibold text-sm sm:text-base tracking-tight truncate group-hover:text-teal-300 transition-colors">
                  NLP Experiential Lab
                </div>
                <div className="text-[11px] text-sky-200/80 font-mono truncate">
                  {COURSE_CODE} • {LAB_COURSE_CODE} • VI Sem
                </div>
              </div>
            </Link>
          </div>

          <nav className="hidden xl:flex items-center gap-1 text-xs font-medium">
            <a
              href="https://scholar-sparkle-web.lovable.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-100 font-semibold transition-colors whitespace-nowrap"
            >
              <GraduationCap className="w-3.5 h-3.5 text-sky-300" />
              Course Lead
              <ExternalLink className="w-3 h-3 text-sky-200/80" />
            </a>
            {[
              { label: "Dashboard", href: "/dashboard/" },
              { label: "Overview", href: "/course/overview/" },
              { label: "Playground", href: "/playground/" },
              { label: "Lab (12)", href: "/laboratory/" },
              { label: "Self-Learning", href: "/self-learning/" },
              { label: "Assessments", href: "/assessments/" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                  isActivePath(pathname, item.href)
                    ? "bg-navy-800 text-teal-300"
                    : "text-slate-200 hover:bg-navy-800/70 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/dashboard/"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-900 border border-navy-700 hover:border-teal-400 transition-colors text-xs"
              title="Local browser progress — no account required"
            >
              <span className="w-2 h-2 rounded-full bg-teal-400" />
              <span className="text-slate-200 font-medium">
                {completedCount}/{TOTAL_TOPICS} topics
              </span>
              <span className="text-teal-300 font-mono">({pct}%)</span>
            </Link>
            <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-md bg-teal-600/20 text-teal-200 border border-teal-500/30 text-[11px] font-medium">
              Open • No Login
            </span>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white h-full flex flex-col shadow-2xl">
            <div className="h-16 px-4 flex items-center justify-between bg-navy-950 text-white border-b border-navy-800">
              <span className="font-semibold text-sm">Course Navigation</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-md hover:bg-navy-800 text-slate-200"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 clean-scroll">
              <SidebarNavContent pathname={pathname} onNavigate={() => setMobileOpen(false)} />
            </div>
            <div className="p-4 border-t border-slate-200 bg-slate-50 text-xs text-slate-600">
              Progress is saved locally in this browser only ({pct}% complete).
            </div>
          </aside>
        </div>
      )}

      {/* Body Layout with Toggleable Left Rail on Desktop */}
      <div className="flex-1 flex min-w-0">
        {desktopSidebarOpen && (
          <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-slate-200 sticky top-16 h-[calc(100vh-4rem)] no-print">
            <div className="flex-1 overflow-y-auto p-3 clean-scroll">
              <SidebarNavContent pathname={pathname} />
            </div>
            <div className="p-3.5 border-t border-slate-200 bg-soft-blue-50/70">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold text-navy-900">Local Progress</span>
                <span className="font-mono text-teal-700 font-semibold">{pct}%</span>
              </div>
              <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-navy-800 to-teal-500 transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500 leading-snug">
                Stored in this browser only. No login or server sync.
              </p>
            </div>
          </aside>
        )}

        <div className="flex-1 min-w-0 flex flex-col">
          <main className="flex-1 min-w-0">{children}</main>
          <Footer />
        </div>
      </div>
    </div>
  );
}

function SidebarNavContent({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="space-y-5">
      {MAIN_NAV.map((section) => (
        <div key={section.group}>
          <div className="px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {section.group}
          </div>
          <ul className="space-y-0.5">
            {section.items.map((item) => {
              const Icon = item.icon;
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                      active
                        ? "bg-soft-blue-100 text-navy-900 border border-soft-blue-200"
                        : "text-slate-600 hover:bg-slate-100 hover:text-navy-900 border border-transparent"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? "text-teal-700" : "text-slate-400"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full shrink-0 ${
                          active
                            ? "bg-white text-navy-800 border border-soft-blue-200"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
