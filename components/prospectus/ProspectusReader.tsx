"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Maximize, Minimize, ZoomIn, ZoomOut } from "lucide-react";
import { LAST_SPREAD, pageImage, pagesForSpread, prospectusPages, prospectusSource, spreadForPage } from "@/lib/prospectus";
import type { PageTurn } from "./BookScene";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import { ReaderToolbar } from "./ReaderToolbar";
import styles from "./prospectus.module.css";

const BookScene = dynamic(() => import("./BookScene"), { ssr: false });

export default function ProspectusReader() {
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<PageTurn | null>(null);
  const [reading, setReading] = useState(false);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [notice, setNotice] = useState("");
  const root = useRef<HTMLElement>(null);
  const readingPanel = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const reducedMotion = useRef(false);
  const spread = spreadForPage(page);
  const visible = pagesForSpread(spread).filter((n): n is number => n !== null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { reducedMotion.current = preference.matches; };
    update(); preference.addEventListener("change", update);
    const updateFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => {
      preference.removeEventListener("change", update);
      document.removeEventListener("fullscreenchange", updateFullscreen);
    };
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 4500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const jump = useCallback((next: number) => {
    setPage(Math.max(0, Math.min(prospectusPages.length - 1, next)));
    setZoomed(false);
    readingPanel.current?.scrollTo({ top: 0, left: 0 });
  }, []);

  const navigate = useCallback((direction: 1 | -1) => {
    if (turn) return;
    if (reading) { jump(page + direction); return; }
    const to = spread + direction;
    if (to < 0 || to > LAST_SPREAD) return;
    if (reducedMotion.current) jump(to === 0 ? 0 : to * 2 - 1);
    else setTurn({ from: spread, to, direction });
  }, [jump, page, reading, spread, turn]);

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && event.target.closest("input, select, textarea, [contenteditable]")) return;
      if (event.altKey || event.ctrlKey || event.metaKey || turn) return;
      if (event.key === "ArrowRight") { event.preventDefault(); navigate(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); navigate(-1); }
      if (event.key === "Home") { event.preventDefault(); jump(0); }
      if (event.key === "End") { event.preventDefault(); jump(prospectusPages.length - 1); }
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [navigate, jump, turn]);

  const onReady = useCallback(() => setReady(true), []);
  const onUnavailable = useCallback(() => {
    setUnavailable(true); setReading(true); setTurn(null);
    setNotice("The prospectus is open in reading view. 3D is unavailable on this device.");
  }, []);
  const finish = useCallback(() => {
    if (turn) { jump(turn.to === 0 ? 0 : turn.to * 2 - 1); setTurn(null); }
  }, [jump, turn]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/prospectus`);
      setNotice("Link copied. Ready to share.");
    } catch { setNotice("Copy the prospectus link from your browser’s address bar to share it."); }
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (root.current?.requestFullscreen) await root.current.requestFullscreen();
      else setNotice("For a larger view, use Read pages and zoom in.");
    } catch { setNotice("For a larger view, use Read pages and zoom in."); }
  }

  const label = reading ? `Page ${page + 1} / ${prospectusPages.length}`
    : spread === 0 ? "Front cover" : spread === LAST_SPREAD ? "Back cover"
      : `Pages ${visible.map((n) => n + 1).join("–")} / ${prospectusPages.length}`;

  return (
    <main ref={root} className={styles.reader}>
      <header className={styles.header}>
        <a href="/" className={styles.brand} aria-label="Annabel’s Early Years home">
          <span>Annabel’s</span><small>EARLY YEARS</small>
        </a>
        <span className={styles.edition}>THE SCHOOL PROSPECTUS</span>
        <div className={styles.headerActions}>
          <button className={styles.shareButton} onClick={copyLink}>
            {notice.startsWith("Link copied") ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span>Share prospectus</span>
          </button>
          <button className={styles.roundButton} onClick={toggleFullscreen} aria-label={fullscreen ? "Exit full screen" : "Enter full screen"}>
            {fullscreen ? <Minimize size={18} aria-hidden="true" /> : <Maximize size={18} aria-hidden="true" />}
          </button>
        </div>
      </header>
      <div className={styles.intro}>
        <p>ANNABEL’S EARLY YEARS · BANGKOK</p>
        <h1>A closer look at Annabel’s.</h1>
      </div>
      <div className={styles.stage} role="region" aria-label={reading ? "Prospectus reading view" : "Interactive 3D prospectus"}
        onPointerDown={(event) => { if (!reading && event.pointerType !== "mouse") pointer.current = { x: event.clientX, y: event.clientY }; }}
        onPointerCancel={() => { pointer.current = null; }}
        onPointerUp={(event) => {
          if (!pointer.current) return;
          const dx = event.clientX - pointer.current.x;
          const dy = event.clientY - pointer.current.y;
          pointer.current = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) navigate(dx < 0 ? 1 : -1);
        }}>
        {reading ? (
          <div ref={readingPanel} className={`${styles.readingPanel} ${zoomed ? styles.zoomed : ""}`}>
            <ProtectedPhoto src={pageImage(page)} alt={`Page ${page + 1}: ${prospectusPages[page]}`} width={1131} height={1600} />
            <details className={styles.pageText} key={page}>
              <summary>Read page text</summary>
              <p>{prospectusSource[page].text}</p>
            </details>
          </div>
        ) : (
          <>
            {!ready && <div className={styles.loading} role="status">
              <ProtectedPhoto src={pageImage(0)} alt="Annabel’s prospectus front cover" width={1131} height={1600} />
              <span>Opening your prospectus…</span>
            </div>}
            <div className={styles.canvas} data-prospectus-scene aria-hidden="true">
              <BookScene spread={spread} turn={turn} onFinish={finish} onReady={onReady} onUnavailable={onUnavailable} onTurn={navigate} />
            </div>
          </>
        )}
        {reading && <button className={`${styles.roundButton} ${styles.zoomButton}`} aria-label={zoomed ? "Zoom out" : "Zoom in"}
          aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
          {zoomed ? <ZoomOut size={20} aria-hidden="true" /> : <ZoomIn size={20} aria-hidden="true" />}
        </button>}
      </div>
      <p className={styles.hint}>{reading ? "Use the arrows to browse. Zoom in for a closer look." : "Click a page, swipe, or use your arrow keys to turn."}</p>
      <ReaderToolbar page={page} label={label} reading={reading} busy={Boolean(turn)}
        first={reading ? page === 0 : spread === 0} last={reading ? page === prospectusPages.length - 1 : spread === LAST_SPREAD}
        unavailable={unavailable} onPrevious={() => navigate(-1)} onNext={() => navigate(1)}
        onJump={jump} onMode={() => {
          if (reading) { setUnavailable(false); setReady(false); }
          setReading(!reading); setZoomed(false);
        }} />
      <p className={styles.notice} role="status">{notice}</p>
      <noscript><p className={styles.noScript}>Enable JavaScript to turn the pages or open the reading view.</p></noscript>
    </main>
  );
}
