"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type StackCard = { title: string; content: ReactNode };

/** Pointer travel (px) beyond which a press slides the stack instead of clicking. */
const DRAG_THRESHOLD = 5;
/** Share of a card's width that must be dragged to move on to the next one. */
const SWIPE_RATIO = 0.18;
/** Sideways scroll (px) needed to move on to the next card. */
const WHEEL_THRESHOLD = 40;
/** A pause this long (ms) between wheel events ends a scroll gesture. */
const WHEEL_IDLE = 120;
/** Shortest time (ms) between two cards while one gesture keeps going. */
const WHEEL_COOLDOWN = 320;
/** Cards further from the centre than this are fully faded out. */
const VISIBLE_RANGE = 2.6;
const EASE = "500ms cubic-bezier(0.22, 1, 0.36, 1)";

/** Placement of a card `offset` steps from the centre; fractions occur mid-drag. */
function placement(offset: number): { card: CSSProperties; veil: number } {
  const distance = Math.abs(offset);
  // The first neighbour peeks out clearly, further ones tuck in behind it.
  const shift = distance <= 1 ? distance * 56 : 56 + (distance - 1) * 28;
  return {
    card: {
      transform: `translateX(${Math.sign(offset) * shift}%) scale(${1 - Math.min(distance, 3) * 0.1})`,
      zIndex: 10 - Math.round(distance * 2),
      opacity: Math.min(1, Math.max(0, VISIBLE_RANGE - distance)),
      visibility: distance > VISIBLE_RANGE ? "hidden" : "visible",
    },
    veil: Math.min(distance, 1.5) * 0.45,
  };
}

/**
 * Cards that wrap round the back of the loop fade in place rather than sweep
 * across the whole stack: leaving ones move once invisible, entering ones
 * start from their new side.
 */
function transitionFor(offset: number, previous: number): string {
  const hidden = Math.abs(offset) > VISIBLE_RANGE;
  const wrapped = Math.abs(offset - previous) > VISIBLE_RANGE;
  const transform = hidden ? "0s linear 500ms" : wrapped ? "0s" : EASE;
  return `transform ${transform}, opacity ${EASE}, visibility 500ms, z-index 500ms`;
}

/**
 * Looping stack of cards with the active one centred in front. Move with a
 * swipe, sideways scroll or mouse drag, the arrows, the dots, or by clicking a card behind.
 */
export function CardStack({ cards, label }: { cards: StackCard[]; label: string }) {
  const count = cards.length;
  const [{ active, previous }, setPosition] = useState({ active: 0, previous: 0 });
  /** Live drag distance, in cards. */
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const press = useRef({ down: false, moved: false, startX: 0, width: 1 });

  const go = (to: number) =>
    setPosition({ active: ((to % count) + count) % count, previous: active });

  const step = useCallback(
    (direction: number) =>
      setPosition((p) => ({
        active: (p.active + direction + count) % count,
        previous: p.active,
      })),
    [count],
  );

  // Two-finger trackpad swipes and Shift + wheel arrive as sideways wheel
  // events. React's wheel listeners are passive, so they could not stop the
  // browser from treating the same swipe as "back".
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let travelled = 0;
    let lastTime = 0;
    let lastSize = 0;
    let steppedAt = 0;
    let waiting = false;

    const onWheel = (e: WheelEvent) => {
      const raw = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      // Mostly vertical scrolling belongs to the page.
      if (!raw || (!e.shiftKey && Math.abs(raw) <= Math.abs(e.deltaY))) return;
      e.preventDefault();

      const delta = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? raw * 16 : raw;
      const size = Math.abs(delta);
      if (e.timeStamp - lastTime > WHEEL_IDLE) {
        travelled = 0;
        waiting = false;
      } else if (
        // Trackpad momentum only slows down; a steady or faster scroll is the user.
        waiting &&
        e.timeStamp - steppedAt > WHEEL_COOLDOWN &&
        size >= 30 &&
        size >= lastSize
      ) {
        travelled = 0;
        waiting = false;
      }
      lastTime = e.timeStamp;
      lastSize = size;
      if (waiting) return;

      travelled += delta;
      if (Math.abs(travelled) < WHEEL_THRESHOLD) return;
      step(Math.sign(travelled));
      waiting = true;
      steppedAt = e.timeStamp;
    };

    list.addEventListener("wheel", onWheel, { passive: false });
    return () => list.removeEventListener("wheel", onWheel);
  }, [step]);

  /** Shortest signed distance from the centre, wrapping around the loop. */
  const offsetOf = (index: number, centre: number) => {
    const raw = (((index - centre) % count) + count) % count;
    return raw > count / 2 ? raw - count : raw;
  };

  const onPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.button !== 0 || !e.isPrimary) return;
    press.current = {
      down: true,
      moved: false,
      startX: e.clientX,
      width: e.currentTarget.firstElementChild?.clientWidth || 1,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    const p = press.current;
    if (!p.down || !e.isPrimary) return;
    const delta = e.clientX - p.startX;
    if (!p.moved) {
      if (Math.abs(delta) <= DRAG_THRESHOLD) return;
      p.moved = true;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setPull(Math.max(-1, Math.min(1, delta / p.width)));
  };

  const endDrag = (commit: boolean) => {
    const p = press.current;
    if (!p.down) return;
    p.down = false;
    if (!p.moved) return;
    if (commit && Math.abs(pull) > SWIPE_RATIO) go(active - Math.sign(pull));
    setPull(0);
    setDragging(false);
    // The click that ends a drag fires before this and is ignored below.
    window.setTimeout(() => {
      p.moved = false;
    }, 0);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  };

  const arrow =
    "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong bg-surface text-fg-muted transition-colors duration-200 hover:border-accent-600 hover:text-accent";

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      {/* Bleeds to the screen edge on phones so neighbouring cards can peek. */}
      <div className="-mx-6 overflow-x-clip px-6 lg:mx-0 lg:px-0">
        <ul
          ref={listRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={() => endDrag(true)}
          onPointerCancel={() => endDrag(false)}
          className={`grid touch-pan-y select-none justify-items-center ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {cards.map((card, index) => {
            const offset = offsetOf(index, active - pull);
            const { card: style, veil } = placement(offset);
            const transition = dragging
              ? "none"
              : transitionFor(offset, offsetOf(index, previous));
            return (
              <li
                key={card.title}
                aria-current={index === active ? "true" : undefined}
                onClick={() => {
                  if (!press.current.moved && index !== active) go(index);
                }}
                style={{ ...style, transition }}
                className={`relative col-start-1 row-start-1 w-[84%] max-w-[440px] rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.05),0_18px_40px_-24px_rgba(0,0,0,0.35)] motion-reduce:transition-none! ${
                  index === active ? "" : "cursor-pointer"
                }`}
              >
                {card.content}
                {/* Fades cards behind the front one towards the page colour. */}
                <div
                  aria-hidden
                  style={{ opacity: veil, transition: dragging ? "none" : `opacity ${EASE}` }}
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-bg motion-reduce:transition-none!"
                />
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous card"
          className={arrow}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
        </button>
        <div className="flex items-center">
          {cards.map((card, index) => (
            <button
              key={card.title}
              type="button"
              onClick={() => go(index)}
              aria-label={`Show ${card.title}`}
              aria-current={index === active ? "true" : undefined}
              className="group/dot inline-flex h-8 items-center px-1"
            >
              <span
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === active
                    ? "w-6 bg-accent-600"
                    : "w-2 bg-line-strong group-hover/dot:bg-fg-faint"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next card"
          className={arrow}
        >
          <ChevronRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
