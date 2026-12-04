"use client";

import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";

export default function ChapterNav({ chapters, children }: {
  chapters: { id: string; label: string }[];
  children: ReactNode[];
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sync = () => {
      const index = chapters.findIndex(({ id }) => "#" + id === window.location.hash);
      setActive(index < 0 ? 0 : index);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [chapters]);

  function select(index: number, focus = false) {
    setActive(index);
    window.history.replaceState(null, "", "#" + chapters[index].id);
    if (focus) document.getElementById("tab-" + chapters[index].id)?.focus();
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const delta = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (delta === undefined && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const last = chapters.length - 1;
    const next = event.key === "Home" ? 0 : event.key === "End" ? last : (index + delta! + chapters.length) % chapters.length;
    select(next, true);
  }

  return (
    <div id="deck">
      <div className="tabs" role="tablist" aria-label="Walkthrough chapters">
        {chapters.map(({ id, label }, index) => (
          <button key={id} id={"tab-" + id} role="tab" type="button" aria-selected={index === active}
            aria-controls={id} tabIndex={index === active ? 0 : -1} onClick={() => select(index)}
            onKeyDown={(event) => navigate(event, index)}>
            <span className="chapter-number">{String(index + 1).padStart(2, "0")}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>
      {chapters.map(({ id }, index) => (
        <section key={id} id={id} role="tabpanel" aria-labelledby={"tab-" + id} hidden={index !== active} tabIndex={0} className="chapter">
          {children[index]}
        </section>
      ))}
      <div className="pager flex items-center justify-between gap-4">
        <button className="button secondary" disabled={active === 0} onClick={() => select(active - 1, true)}>Previous</button>
        <span aria-live="polite">Chapter {active + 1} of {chapters.length}</span>
        <button className="button secondary" disabled={active === chapters.length - 1} onClick={() => select(active + 1, true)}>Next chapter</button>
      </div>
    </div>
  );
}
