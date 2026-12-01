"use client";

import { ArrowLeft, ArrowRight, BookOpen, Layers } from "lucide-react";
import { prospectusPages } from "@/lib/prospectus";
import styles from "./prospectus.module.css";

export function ReaderToolbar({ page, label, reading, busy, first, last, unavailable, onPrevious, onNext, onJump, onMode }: {
  page: number; label: string; reading: boolean; busy: boolean; first: boolean; last: boolean;
  unavailable: boolean; onPrevious: () => void; onNext: () => void;
  onJump: (page: number) => void; onMode: () => void;
}) {
  return (
    <footer className={styles.toolbar}>
      <div className={styles.sectionPicker}>
        <label htmlFor="prospectus-section">Explore the prospectus</label>
        <select id="prospectus-section" value={page} disabled={busy}
          onChange={(event) => onJump(Number(event.target.value))}>
          {prospectusPages.map((title, index) => (
            <option key={title} value={index}>{String(index + 1).padStart(2, "0")} — {title}</option>
          ))}
        </select>
      </div>
      <nav className={styles.pagination} aria-label="Prospectus pages">
        <button className={styles.roundButton} onClick={onPrevious} disabled={first || busy} aria-label="Previous page">
          <ArrowLeft size={19} aria-hidden="true" />
        </button>
        <span className={styles.pageCount} aria-live="polite" aria-atomic="true">{label}</span>
        <button className={styles.roundButton} onClick={onNext} disabled={last || busy} aria-label="Next page">
          <ArrowRight size={19} aria-hidden="true" />
        </button>
      </nav>
      <button className={styles.modeButton} onClick={onMode} disabled={busy} aria-pressed={reading}>
        {reading ? <Layers size={17} aria-hidden="true" /> : <BookOpen size={17} aria-hidden="true" />}
        {reading ? unavailable ? "Try 3D again" : "3D flipbook" : "Read pages"}
      </button>
    </footer>
  );
}
