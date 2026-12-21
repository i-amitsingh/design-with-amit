import { useEffect, useRef, useState } from "react";
import type { Project } from "../data/projects";

export function StudyIndex({ sections }: Pick<Project, "sections">) {
  const menu = useRef<HTMLDetailsElement>(null);
  const [current, setCurrent] = useState(-1);
  useEffect(() => {
    function outside(event: Event) {
      if (menu.current && !menu.current.contains(event.target as Node)) menu.current.open = false;
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  return (
    <nav className="study-index" aria-label="Case study contents">
      <details ref={menu} onKeyDown={(event) => {
        const root = event.currentTarget;
        if (event.key === "Escape") {
          root.open = false;
          root.querySelector("summary")?.focus();
        }
        if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        root.open = true;
        const buttons = Array.from(root.querySelectorAll("button"));
        const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
        const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 :
          event.key === "ArrowDown" ? (index + 1) % buttons.length : index <= 0 ? buttons.length - 1 : index - 1;
        buttons[next].focus();
      }}>
        <summary id="study-jump">
          <span>{sections[current]?.title ?? "Jump to section"}</span>
          <small>{sections.length} sections</small>
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
            <path d="m5 8 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          </svg>
        </summary>
        <div className="study-options">
          {sections.map(({ title }, index) => (
            <button type="button" key={title} aria-current={index === current ? "true" : undefined}
              onClick={() => {
                setCurrent(index);
                if (menu.current) menu.current.open = false;
                const target = document.getElementById(`part-${index}`);
                target?.focus({ preventScroll: true });
                target?.scrollIntoView();
              }}>
              <span>{String(index + 1).padStart(2, "0")}</span>{title}
            </button>
          ))}
        </div>
      </details>
    </nav>
  );
}
