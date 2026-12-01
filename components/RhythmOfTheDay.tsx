"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

export type RhythmMoment = { time: string; label: string };

export type RhythmProgram = {
  /** Stable id used for the tab's element id and as the panel's remount key. */
  key: string;
  label: string;
  /** Optional age range shown under the tab label, e.g. "1–3 years". */
  caption?: string;
  items: RhythmMoment[];
};

type RhythmOfTheDayProps = {
  programs: RhythmProgram[];
  /** Accessible name for the group of program tabs. */
  label: string;
};

export function RhythmOfTheDay({ programs, label }: RhythmOfTheDayProps) {
  const [activeKey, setActiveKey] = useState(() => programs[0]?.key);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const idPrefix = useId();

  if (programs.length === 0) return null;

  const tabId = (key: string) => `${idPrefix}-tab-${key}`;
  const panelId = `${idPrefix}-panel`;

  // Fall back to the first program if a key ever goes stale.
  const foundIndex = programs.findIndex((program) => program.key === activeKey);
  const activeIndex = foundIndex === -1 ? 0 : foundIndex;
  const active = programs[activeIndex];

  function moveTo(index: number) {
    setActiveKey(programs[index].key);
    tabRefs.current[index]?.focus();
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = programs.length - 1;
    let next: number;

    switch (event.key) {
      case "ArrowLeft":
        next = activeIndex === 0 ? last : activeIndex - 1;
        break;
      case "ArrowRight":
        next = activeIndex === last ? 0 : activeIndex + 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    moveTo(next);
  }

  return (
    <>
      {programs.length > 1 && (
        <div className="rhythm-tabs" role="tablist" aria-label={label}>
          {programs.map((program, index) => {
            const isActive = program.key === active.key;
            return (
              <button
                key={program.key}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                className="rhythm-tab"
                type="button"
                role="tab"
                id={tabId(program.key)}
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveKey(program.key)}
                onKeyDown={onTabKeyDown}
              >
                <span className="rhythm-tab-label">{program.label}</span>
                {program.caption && (
                  <span className="rhythm-tab-caption">{program.caption}</span>
                )}
              </button>
            );
          })}
        </div>
      )}
      {/*
       * Keyed on the program so switching swaps the whole track rather than
       * reconciling one schedule into another — which also returns the
       * horizontal scroll to the start of the new day.
       */}
      <div
        key={active.key}
        className="rhythm-track"
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(active.key)}
        tabIndex={0}
      >
        {active.items.map((moment) => (
          <div className="rhythm-item" key={`${active.key}-${moment.time}`}>
            <time>{moment.time}</time>
            <p>{moment.label}</p>
          </div>
        ))}
      </div>
    </>
  );
}
