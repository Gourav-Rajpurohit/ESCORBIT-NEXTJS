import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * useResponsiveCollapse
 *
 * Two-trigger collapse system — switches layout to "mobile" when EITHER:
 *
 *   1. OVERFLOW DETECTED  — container.scrollWidth > container.clientWidth
 *      Content is actually spilling outside its box right now.
 *
 *   2. PREDICTIVE CHECK   — sum of children's natural widths + margin > container width
 *      Content would overlap if rendered in the expanded (side-by-side) layout.
 *
 * Restores the expanded layout when the container is wide enough again.
 *
 * KEY DETAIL — hysteresis via cached natural widths:
 *   When collapsed, children are set to width:100%, so their scrollWidth always
 *   equals the container width and the "should I expand?" check never fires.
 *   Fix: cache children's natural widths at collapse-time and use those for
 *   the expand check.
 *
 * @param {React.RefObject} containerRef   — ref on the outer container element
 * @param {object}          options
 * @param {number}          options.margin     — breathing room in px (default 40)
 * @param {React.RefObject[]} options.childRefs — specific child refs to measure;
 *                                               falls back to all direct children
 * @returns {boolean} collapsed
 */
export const useResponsiveCollapse = (
  containerRef,
  { margin = 40, childRefs = [] } = {}
) => {
  const [collapsed, setCollapsed] = useState(false);

  // Cache natural (un-inflated) child widths so the expand check stays accurate
  // even when children are forced to 100% in the collapsed state.
  const naturalWidthRef = useRef(null);
  // Shadow of current collapsed state (avoids stale closure issues)
  const collapsedRef    = useRef(false);

  const measureChildren = useCallback((container) => {
    let total = 0;
    if (childRefs.length > 0) {
      for (const ref of childRefs) {
        const el = ref?.current;
        if (!el) continue;
        const prev = el.style.display;
        if (prev === 'none') el.style.display = 'block';
        total += el.scrollWidth;
        if (prev === 'none') el.style.display = prev;
      }
    } else {
      for (const child of container.children) {
        total += child.scrollWidth;
      }
    }
    return total;
  }, [childRefs]);

  const check = useCallback(() => {
    const container = containerRef?.current;
    if (!container) return;

    const containerW = container.clientWidth;

    // ── Trigger 1: actual overflow right now ────────────────────────────────
    // If content has already spilled outside its box, collapse immediately.
    // Use a 2px tolerance to ignore sub-pixel rounding differences.
    const hasOverflow = container.scrollWidth > containerW + 2;

    if (hasOverflow && !collapsedRef.current) {
      // Cache natural widths before switching — used for expand check later
      const measured = measureChildren(container);
      if (measured > 0) naturalWidthRef.current = measured;
      collapsedRef.current = true;
      setCollapsed(true);
      return;
    }

    // ── Trigger 2: predictive check ─────────────────────────────────────────
    // Are children's natural widths + breathing room wider than the container?
    let childrenW;
    if (!collapsedRef.current) {
      // Expanded — measure fresh natural widths and cache them
      childrenW = measureChildren(container);
      if (childrenW > 0) naturalWidthRef.current = childrenW;
    } else {
      // Collapsed — children may be 100% wide; use cached natural widths
      childrenW = naturalWidthRef.current ?? measureChildren(container);
    }

    const shouldCollapse = childrenW + margin > containerW;
    collapsedRef.current = shouldCollapse;
    setCollapsed(shouldCollapse);
  }, [containerRef, measureChildren, margin]);

  useEffect(() => {
    // Small delay on mount so the DOM is fully painted before first measurement
    const timer = setTimeout(check, 0);

    // Debounce resize — fires 60+/sec during drag; 16ms cap = 1 animation frame
    let rafId;
    const onResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(check);
    };

    window.addEventListener('resize', onResize, { passive: true });

    let ro;
    if (typeof ResizeObserver !== 'undefined' && containerRef?.current) {
      ro = new ResizeObserver(onResize);
      ro.observe(containerRef.current);
    }

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  }, [check, containerRef]);

  return collapsed;
};
