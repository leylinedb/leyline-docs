'use client';

import { useEffect, useState } from 'react';
import { useSidebar } from './ui/sidebar';

const KEY = 'leyline.docs.explorer.width';
const DEFAULT = 288;
const MIN = 240;
const MAX = 480;

/** A split-pane handle: drag, use arrow keys, or double-click to reset. */
export function ExplorerResize() {
  const { state, isMobile } = useSidebar();
  const [width, setWidth] = useState(DEFAULT);
  const [maximum, setMaximum] = useState(MAX);
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    const initial = Number(document.documentElement.style.getPropertyValue('--docs-sidebar-width').replace('px', ''));
    if (initial >= MIN && initial <= MAX) setWidth(initial);
    const updateMaximum = () => setMaximum(Math.max(MIN, Math.min(MAX, innerWidth * 0.42)));
    updateMaximum();
    window.addEventListener('resize', updateMaximum);
    return () => {
      window.removeEventListener('resize', updateMaximum);
      delete document.documentElement.dataset.docsResizing;
    };
  }, []);
  const resize = (value: number) => {
    const next = Math.max(MIN, Math.min(MAX, innerWidth * 0.42, Math.round(value)));
    document.documentElement.style.setProperty('--docs-sidebar-width', `${next}px`);
    setWidth(next);
    return next;
  };
  const save = () => {
    try { localStorage.setItem(KEY, document.documentElement.style.getPropertyValue('--docs-sidebar-width').replace('px', '')); } catch { /* Resizing still works for this visit. */ }
  };
  if (isMobile || state !== 'expanded') return null;
  return <div
    role="separator" aria-label="Resize navigation" aria-orientation="vertical" aria-controls="docs-explorer"
    aria-valuemin={MIN} aria-valuemax={maximum} aria-valuenow={Math.min(width, maximum)} tabIndex={0}
    title="Drag to resize. Arrow keys adjust width; double-click resets."
    data-docs-resize data-dragging={dragging || undefined}
    className="absolute inset-y-2 -right-1 z-30 w-2 cursor-col-resize touch-none rounded outline-none before:absolute before:inset-y-4 before:left-1/2 before:w-px hover:before:bg-foreground/60 focus-visible:before:bg-hot data-dragging:before:bg-hot"
    onPointerDown={(event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.focus();
      event.currentTarget.setPointerCapture(event.pointerId);
      document.documentElement.dataset.docsResizing = 'true';
      setDragging(true);
    }}
    onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) resize(event.clientX); }}
    onPointerUp={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); }}
    onLostPointerCapture={() => { delete document.documentElement.dataset.docsResizing; setDragging(false); save(); }}
    onDoubleClick={() => { resize(DEFAULT); save(); }}
    onKeyDown={(event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      resize(event.key === 'Home' ? MIN : event.key === 'End' ? maximum : Math.min(width, maximum) + (event.key === 'ArrowRight' ? 16 : -16));
      save();
    }}
  />;
}
