"use client";

import type { SyntheticEvent } from "react";

function preventPhotoSave(event: SyntheticEvent) {
  if (event.target instanceof Element &&
      event.target.matches(".photo-overlay, [data-prospectus-scene] canvas, .hero-video")) {
    event.preventDefault();
  }
}

export function PhotoInteractions({ children }: { children: React.ReactNode }) {
  return (
    <div className="contents" onContextMenu={preventPhotoSave} onDragStart={preventPhotoSave}>
      {children}
    </div>
  );
}
