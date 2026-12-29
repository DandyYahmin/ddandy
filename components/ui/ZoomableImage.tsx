"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { Maximize2, Minus, Plus, X } from "lucide-react";

type ImageInfo = { src: string; alt: string; width: number; height: number };
type Point = { x: number; y: number };
type View = Point & { scale: number };

const MIN_SCALE = 1;
const MAX_SCALE = 5;
const CLICK_SCALE = 2.5;
const STEP = 1.4;
const PAN_STEP = 80;
/** Pointer travel (px) beyond which a press counts as a drag, not a click. */
const DRAG_THRESHOLD = 5;

const FITTED: View = { scale: 1, x: 0, y: 0 };
const CENTER: Point = { x: 0, y: 0 };

/** Thumbnail that opens the full-resolution image in a zoomable viewer. */
export function ZoomableImage({
  sizes,
  className = "",
  ...image
}: ImageInfo & { sizes: string; className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="group/zoom relative block w-full cursor-zoom-in focus-visible:-outline-offset-2"
      >
        <span className="sr-only">Open larger image: </span>
        <Image {...image} sizes={sizes} className={className} />
        <span
          aria-hidden
          className="absolute bottom-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-md bg-black/60 text-white transition-colors duration-200 group-hover/zoom:bg-accent-600"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </button>
      {open ? <Viewer image={image} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function Viewer({ image, onClose }: { image: ImageInfo; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const pointers = useRef(new Map<number, Point>());
  const press = useRef({ start: CENTER, onImage: false, dragged: false });

  const [view, setView] = useState<View>(FITTED);
  /** Off while following a finger, mouse or wheel so the image tracks 1:1. */
  const [animate, setAnimate] = useState(false);

  // Native modal dialog: focus trap, Escape and focus return come for free.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // The dialog's own "close" event can lag, so unmount without waiting for it.
  const close = () => {
    dialogRef.current?.close();
    onClose();
  };

  /** Keeps the image from being dragged past its own edges. */
  const clamp = useCallback((next: View): View => {
    const stage = stageRef.current;
    const img = imageRef.current;
    if (!stage || !img) return next;
    const maxX = Math.max(0, (img.offsetWidth * next.scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, (img.offsetHeight * next.scale - stage.clientHeight) / 2);
    return {
      scale: next.scale,
      x: Math.min(maxX, Math.max(-maxX, next.x)),
      y: Math.min(maxY, Math.max(-maxY, next.y)),
    };
  }, []);

  /** Scales by `factor` while the image point under `at` stays put. */
  const zoomBy = useCallback(
    (factor: number, at: Point = CENTER) => {
      setView((v) => {
        const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, v.scale * factor));
        const ratio = scale / v.scale;
        return clamp({
          scale,
          x: at.x - (at.x - v.x) * ratio,
          y: at.y - (at.y - v.y) * ratio,
        });
      });
    },
    [clamp],
  );

  const panBy = useCallback(
    (dx: number, dy: number) =>
      setView((v) => clamp({ scale: v.scale, x: v.x + dx, y: v.y + dy })),
    [clamp],
  );

  /** Viewport coordinates -> coordinates relative to the stage centre. */
  const fromCenter = useCallback((clientX: number, clientY: number): Point => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return CENTER;
    return {
      x: clientX - rect.left - rect.width / 2,
      y: clientY - rect.top - rect.height / 2,
    };
  }, []);

  // React attaches wheel listeners as passive, which cannot block page zoom.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setAnimate(false);
      const delta = Math.max(-100, Math.min(100, e.deltaY));
      const speed = e.ctrlKey ? 0.01 : 0.002;
      zoomBy(Math.exp(-delta * speed), fromCenter(e.clientX, e.clientY));
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [zoomBy, fromCenter]);

  useEffect(() => {
    const onResize = () => setView((v) => clamp(v));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [clamp]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const point = { x: e.clientX, y: e.clientY };
    if (pointers.current.size === 0) {
      press.current = {
        start: point,
        onImage: e.target === imageRef.current,
        dragged: false,
      };
    } else {
      press.current.dragged = true;
    }
    pointers.current.set(e.pointerId, point);
    e.currentTarget.setPointerCapture(e.pointerId);
    setAnimate(false);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const active = pointers.current;
    const prev = active.get(e.pointerId);
    if (!prev) return;
    const next = { x: e.clientX, y: e.clientY };

    if (active.size === 1) {
      const { start } = press.current;
      if (Math.hypot(next.x - start.x, next.y - start.y) > DRAG_THRESHOLD) {
        press.current.dragged = true;
      }
      if (press.current.dragged) panBy(next.x - prev.x, next.y - prev.y);
    } else if (active.size === 2) {
      const other = [...active].find(([id]) => id !== e.pointerId)?.[1];
      if (other) {
        const before = Math.hypot(prev.x - other.x, prev.y - other.y);
        const after = Math.hypot(next.x - other.x, next.y - other.y);
        const mid = fromCenter((next.x + other.x) / 2, (next.y + other.y) / 2);
        panBy((next.x - prev.x) / 2, (next.y - prev.y) / 2);
        if (before > 0) zoomBy(after / before, mid);
      }
    }
    active.set(e.pointerId, next);
  };

  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
  };

  const onStageClick = (e: MouseEvent<HTMLDivElement>) => {
    if (press.current.dragged) return;
    if (!press.current.onImage) {
      close();
      return;
    }
    setAnimate(true);
    if (view.scale > 1) setView(FITTED);
    else zoomBy(CLICK_SCALE, fromCenter(e.clientX, e.clientY));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const actions: Record<string, () => void> = {
      "+": () => zoomBy(STEP),
      "=": () => zoomBy(STEP),
      "-": () => zoomBy(1 / STEP),
      "0": () => setView(FITTED),
      ArrowLeft: () => panBy(PAN_STEP, 0),
      ArrowRight: () => panBy(-PAN_STEP, 0),
      ArrowUp: () => panBy(0, PAN_STEP),
      ArrowDown: () => panBy(0, -PAN_STEP),
    };
    const action = actions[e.key];
    if (!action) return;
    e.preventDefault();
    setAnimate(true);
    action();
  };

  const zoomed = view.scale > 1;
  const control =
    "inline-flex h-10 min-w-10 items-center justify-center rounded-lg text-white transition-colors duration-200 hover:bg-white/15 disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    <dialog
      ref={dialogRef}
      aria-label={image.alt}
      onClose={onClose}
      onKeyDown={onKeyDown}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-black/90 p-0 text-white backdrop:bg-transparent"
    >
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClick={onStageClick}
        className="absolute inset-0 flex touch-none select-none items-center justify-center px-4 py-20 sm:px-10"
      >
        <Image
          ref={imageRef}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          unoptimized
          draggable={false}
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
          }}
          className={`h-auto max-h-full w-auto max-w-full rounded-lg bg-white ${
            zoomed ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
          } ${animate ? "transition-transform duration-200 motion-reduce:transition-none" : ""}`}
        />
      </div>

      <button
        type="button"
        onClick={close}
        aria-label="Close image"
        className={`${control} absolute right-4 top-4 bg-black/70`}
      >
        <X className="h-5 w-5" aria-hidden />
      </button>

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-xl border border-white/15 bg-black/70 p-1">
        <button
          type="button"
          onClick={() => {
            setAnimate(true);
            zoomBy(1 / STEP);
          }}
          disabled={view.scale <= MIN_SCALE}
          aria-label="Zoom out"
          className={control}
        >
          <Minus className="h-4 w-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => {
            setAnimate(true);
            setView(FITTED);
          }}
          aria-label="Reset zoom"
          className={`${control} w-16 text-xs font-medium tabular-nums`}
        >
          {Math.round(view.scale * 100)}%
        </button>
        <button
          type="button"
          onClick={() => {
            setAnimate(true);
            zoomBy(STEP);
          }}
          disabled={view.scale >= MAX_SCALE}
          aria-label="Zoom in"
          className={control}
        >
          <Plus className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </dialog>
  );
}
