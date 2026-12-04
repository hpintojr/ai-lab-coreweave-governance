"use client";

import { useState, type ReactNode } from "react";

export default function Reader({ children }: { children: ReactNode }) {
  const [size, setSize] = useState(22);
  const [showCues, setShowCues] = useState(true);

  return (
    <div className={showCues ? "reader" : "reader hide-cues"}>
      <div className="toolbar flex flex-wrap items-center gap-3" aria-label="Reading controls">
        <button className="button secondary" aria-label="Decrease script font size" disabled={size <= 16} onClick={() => setSize(size - 2)}>A−</button>
        <button className="button secondary" aria-label="Increase script font size" disabled={size >= 36} onClick={() => setSize(size + 2)}>A+</button>
        <button className="button secondary" aria-pressed={!showCues} onClick={() => setShowCues(!showCues)}>{showCues ? "Hide screen cues" : "Show screen cues"}</button>
      </div>
      <div className="script-copy" style={{ fontSize: size }}>{children}</div>
    </div>
  );
}
