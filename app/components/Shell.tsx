"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { usePins } from "./shared";

interface UCLite {
  id: string;
  title: string;
  updatedAt: number;
}

/** Collapsible left sidebar for the Use-Case Tracker. */
export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mode, setMode] = useState<"live" | "demo">("demo");
  const [recent, setRecent] = useState<UCLite[]>([]);
  const [moreOpen, setMoreOpen] = useState(false);
  const { pins, toggle } = usePins();

  useEffect(() => {
    setCollapsed(localStorage.getItem("uct_sidebar_collapsed") === "1");
  }, []);
  useEffect(() => {
    fetch("/api/meta").then((r) => r.json()).then((d) => setMode(d.mode)).catch(() => {});
  }, []);
  useEffect(() => {
    fetch("/api/intake")
      .then((r) => r.json())
      .then((d) => setRecent(Array.isArray(d.items) ? d.items.slice(0, 12) : []))
      .catch(() => {});
    setMobileOpen(false);
  }, [pathname]);

  function toggleCollapsed() {
    const next = !collapsed;
    setCollapsed(next);
    localStorage.setItem("uct_sidebar_collapsed", next ? "1" : "0");
  }

  return (
    <div className={`shell ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
      <div className="mtop">
        <button className="icon-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu">☰</button>
        <Link href="/intake" className="mbrand"><span className="logo-mark sm">◷</span> Use-Case Tracker</Link>
      </div>
      <div className="scrim" onClick={() => setMobileOpen(false)} />

      <aside className="sidebar">
        <div className="sb-top">
          <button className="icon-btn" onClick={toggleCollapsed} aria-label="Toggle sidebar">☰</button>
          {!collapsed && (
            <Link href="/intake" className="sb-brand">
              <span className="logo-mark sm">◷</span>
              <span>Use-Case Tracker</span>
            </Link>
          )}
        </div>

        <button className="sb-new" onClick={() => router.push("/intake/new")} title="New use case">
          <span className="plus">＋</span>
          {!collapsed && <span>New use case</span>}
        </button>

        <nav className="sb-nav">
          <Link href="/intake" className={`sb-navlink ${pathname === "/intake" ? "on" : ""}`} title="Tracker">
            <span className="sb-ico">◷</span>{!collapsed && <span>Tracker</span>}
          </Link>
        </nav>

        {pins.length > 0 && (
          <div className="sb-section">
            {!collapsed && <div className="sb-heading">Pinned</div>}
            {pins.map((p) => (
              <div key={p.id} className={`sb-item ${pathname === p.href ? "on" : ""}`}>
                <Link href={p.href} className="sb-item-link" title={p.label}>
                  <span className="sb-ico">◷</span>
                  {!collapsed && <span className="sb-item-label">{p.label}</span>}
                </Link>
                {!collapsed && <button className="sb-x" title="Unpin" onClick={() => toggle(p)}>★</button>}
              </div>
            ))}
          </div>
        )}

        {!collapsed && (
          <div className="sb-section sb-recent">
            <div className="sb-heading">Recent use cases</div>
            {recent.length === 0 ? (
              <div className="sb-empty">None yet</div>
            ) : (
              recent.map((uc) => (
                <Link key={uc.id} href={`/intake/${uc.id}`} className={`sb-item-link recent ${pathname === `/intake/${uc.id}` ? "on" : ""}`} title={uc.title}>
                  <span className="sb-ico">◷</span>
                  <span className="sb-item-label">{uc.title}</span>
                </Link>
              ))
            )}
          </div>
        )}

        <div className="sb-footer">
          <span className={`badge ${mode}`} title={mode === "live" ? "Powered by Claude" : "Deterministic demo analysis"}>
            <span className="dot" />{!collapsed && (mode === "live" ? "Live · Claude" : "Demo mode")}
          </span>
          <div className="more-wrap">
            <button className="icon-btn" onClick={() => setMoreOpen((v) => !v)} aria-label="More">⋯</button>
            {moreOpen && (
              <>
                <div className="more-scrim" onClick={() => setMoreOpen(false)} />
                <div className="more-menu">
                  <Link href="/studio" className="more-item" onClick={() => setMoreOpen(false)}>⚙ Studio — edit the analyst prompt</Link>
                </div>
              </>
            )}
          </div>
        </div>
      </aside>

      <div className="app-main">{children}</div>
    </div>
  );
}
