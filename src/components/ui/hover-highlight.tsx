"use client"

import { useEffect, useRef, type RefObject } from "react";

/**
 * One moving highlight shared by code tabs, editable query tabs and the
 * workbench explorer.
 *
 * The container must be positioned. `itemSelector` may be a selector list.
 */
export function HoverHighlight({ containerRef, itemSelector, activeSelector, restSelector, transient = false, slot = "hover-highlight" }: {
  containerRef: RefObject<HTMLElement | null>; itemSelector: string; activeSelector: string;
  /** Where the plate rests when nothing matches `activeSelector` (a select's chosen value). */
  restSelector?: string;
  /**
   * `activeSelector` is a passing highlight (a search result under the
   * arrow keys, a crumb whose menu is open), not the item that is on. A
   * plate resting on the item that is on is marked `data-on`, which is where
   * the light theme paints the yellow; a transient plate never is.
   */
  transient?: boolean;
  slot?: string;
}) {
  const indicatorRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const list = containerRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;
    let hovered: HTMLElement | null = null;
    // Whether `hovered` came from keyboard focus rather than the pointer.
    let byFocus = false;
    let active: HTMLElement | null = null;
    const update = () => {
      const selected = list.querySelector<HTMLElement>(`:is(${itemSelector})${activeSelector}`)
        ?? (restSelector ? list.querySelector<HTMLElement>(`:is(${itemSelector})${restSelector}`) : null);
      if (selected !== active) { active = selected; hovered = null; }
      if (hovered && (!list.contains(hovered) || hovered.matches(":disabled,[data-disabled]"))) hovered = null;
      const target = hovered ?? selected;
      const appearing = indicator.hidden && Boolean(target);
      indicator.hidden = !target;
      indicator.toggleAttribute("data-on", !transient && Boolean(selected) && target === selected);
      if (!target) return;
      // Appear in place rather than gliding in from wherever it last was.
      if (appearing) indicator.style.transition = "none";
      // Preserve fractional positions in fluid columns. offsetLeft rounds
      // each ancestor separately, which can put the plate beside its item.
      const bounds = target.getBoundingClientRect();
      const container = list.getBoundingClientRect();
      const x = bounds.left - container.left + list.scrollLeft - list.clientLeft;
      const y = bounds.top - container.top + list.scrollTop - list.clientTop;
      indicator.style.width = `${bounds.width}px`;
      indicator.style.height = `${bounds.height}px`;
      indicator.style.transform = `translate(${x}px, ${y}px)`;
      if (appearing) {
        void indicator.offsetWidth;
        indicator.style.transition = "";
      }
    };
    const hover = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const tab = event.target instanceof Element ? event.target.closest<HTMLElement>(itemSelector) : null;
      if (!tab || !list.contains(tab)) return;
      if (tab.matches(":disabled,[data-disabled]")) { hovered = null; update(); return; }
      hovered = tab;
      byFocus = false;
      update();
    };
    const reset = () => { hovered = null; update(); };
    // Keyboard focus moves the plate the way a pointer does. A click also
    // focuses, but only a visible focus counts, so clicks do not double up.
    const focus = (event: FocusEvent) => {
      // The focused element may sit inside the item (a radio in a label).
      if (!(event.target instanceof Element) || !event.target.matches(":focus-visible")) return;
      const item = event.target.closest<HTMLElement>(itemSelector);
      if (!item || !list.contains(item)) return;
      hovered = item;
      byFocus = true;
      update();
    };
    // When keyboard focus leaves the list, the plate returns to rest; a
    // pointer still over an item keeps it there.
    const blur = (event: FocusEvent) => {
      if (!byFocus || list.contains(event.relatedTarget as Node | null)) return;
      hovered = null;
      byFocus = false;
      update();
    };
    // Observe individual tabs too: translated labels and font loading can
    // move the active tab even when the list's own width stays unchanged.
    const resize = new ResizeObserver(update);
    const observeTabs = () => {
      resize.disconnect();
      resize.observe(list);
      list.querySelectorAll(itemSelector).forEach(tab => resize.observe(tab));
      update();
    };
    const mutations = new MutationObserver(records => {
      if (records.some(record => record.type === "childList")) observeTabs();
      else update();
    });
    mutations.observe(list, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["data-state", "data-active", "data-disabled", "disabled", "data-popup-open", "data-current", "aria-pressed", "aria-selected", "aria-current", "data-highlighted", "data-selected", "data-checked"] });
    list.addEventListener("pointerover", hover);
    list.addEventListener("pointerleave", reset);
    list.addEventListener("keydown", reset);
    list.addEventListener("focusin", focus);
    list.addEventListener("focusout", blur);
    observeTabs();
    const frame = requestAnimationFrame(() => { indicator.dataset.ready = ""; });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      mutations.disconnect();
      list.removeEventListener("pointerover", hover);
      list.removeEventListener("pointerleave", reset);
      list.removeEventListener("keydown", reset);
      list.removeEventListener("focusin", focus);
      list.removeEventListener("focusout", blur);
    };
  }, [containerRef, itemSelector, activeSelector, restSelector, transient]);

  return <span ref={indicatorRef} hidden aria-hidden data-slot={slot} className="pointer-events-none absolute top-0 left-0 -z-10 rounded-md border bg-plate data-on:border-(--on-edge) data-on:bg-on-fill data-ready:transition-[transform,width,height] data-ready:duration-[260ms] data-ready:ease-[cubic-bezier(.22,1,.36,1)] data-ready:motion-reduce:transition-none" />;
}
