"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectImage } from "@/lib/data";
import { ZoomableImage } from "./ZoomableImage";

/** Mouse travel (px) beyond which a press slides the row instead of opening an image. */
const DRAG_THRESHOLD = 5;

/**
 * Horizontal row of images. Touch and trackpad use native scrolling; a mouse
 * can drag the row or use the arrows.
 */
export function ImageSlider({
  images,
  label,
  note,
  slideClassName = "w-[82%] sm:w-[46%]",
  controlsBelow = false,
}: {
  images: ProjectImage[];
  label: string;
  note?: string;
  /** Slide width; keep it under 100% so the next image peeks in. */
  slideClassName?: string;
  /** Puts the note and arrows under the images instead of above them. */
  controlsBelow?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0 });
  const [edges, setEdges] = useState({ start: true, end: true });

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const start = track.scrollLeft <= 2;
    const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    setEdges((prev) =>
      prev.start === start && prev.end === end ? prev : { start, end },
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    return () => observer.disconnect();
  }, [updateEdges]);

  /** Distance between the left edges of two neighbouring slides. */
  const slideStep = () => {
    const [first, second] = trackRef.current?.children ?? [];
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return 0;
    return second.offsetLeft - first.offsetLeft;
  };

  const goTo = (index: number) => {
    trackRef.current?.scrollTo({
      left: index * slideStep(),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const step = slideStep();
    if (track && step) goTo(Math.round(track.scrollLeft / step) + direction);
  };

  const onPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    drag.current.moved = false;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    // The open image viewer lives inside a slide; its drags are not ours.
    if (e.target instanceof Element && e.target.closest("dialog")) return;
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startLeft: e.currentTarget.scrollLeft,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d.active) return;
    const delta = e.clientX - d.startX;
    if (!d.moved) {
      if (Math.abs(delta) <= DRAG_THRESHOLD) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      // Snapping would fight the pointer; it is restored once the row settles.
      e.currentTarget.style.scrollSnapType = "none";
    }
    e.currentTarget.scrollLeft = d.startLeft - delta;
  };

  const onPointerEnd = () => {
    const d = drag.current;
    const track = trackRef.current;
    if (!d.active) return;
    d.active = false;
    if (!d.moved || !track) return;

    const step = slideStep();
    if (step) {
      const travelled = track.scrollLeft - d.startLeft;
      const position = track.scrollLeft / step;
      // A short flick is enough to reach the next slide.
      const biased = Math.abs(travelled) > step * 0.15 ? Math.sign(travelled) * 0.35 : 0;
      goTo(Math.max(0, Math.round(position + biased)));
    }
    window.setTimeout(() => {
      if (!drag.current.active) track.style.scrollSnapType = "";
    }, 600);
    // The click that ends a drag fires before this and is swallowed below.
    window.setTimeout(() => {
      d.moved = false;
    }, 0);
  };

  const onClickCapture = (e: MouseEvent<HTMLUListElement>) => {
    if (!drag.current.moved) return;
    e.preventDefault();
    e.stopPropagation();
  };

  const hasOverflow = !(edges.start && edges.end);
  const arrow =
    "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-surface text-fg-muted transition-colors duration-200 hover:border-accent-600 hover:text-accent disabled:pointer-events-none disabled:opacity-40";

  return (
    <div role="group" aria-label={label} className="flex flex-col">
      {note || hasOverflow ? (
        <div
          className={`flex min-h-9 items-center justify-between gap-4 ${
            controlsBelow ? "order-last mt-4" : "mb-4"
          }`}
        >
          <p className="text-xs leading-relaxed text-fg-subtle">{note}</p>
          {hasOverflow ? (
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                disabled={edges.start}
                aria-label="Previous image"
                className={arrow}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                disabled={edges.end}
                aria-label="Next image"
                className={arrow}
              >
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      <ul
        ref={trackRef}
        onScroll={updateEdges}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image) => (
          <li key={image.src} className={`shrink-0 snap-start ${slideClassName}`}>
            <figure>
              <div className="overflow-hidden rounded-lg border border-line bg-surface-muted">
                <ZoomableImage
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 46vw, 82vw"
                  className="aspect-[2/1] w-full select-none object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs leading-relaxed text-fg-subtle">
                {image.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
