import { useCallback, useEffect, useRef } from "react";

/**
 * Smooth pointer-event dragging hook.
 * Golden rule: pointermove & pointerup listeners attach to `window`
 * (never the titlebar) so rapid cursor movements never lose focus or stick.
 */
export function useDraggable({
  x,
  y,
  disabled = false,
  topBound = 32,
  bottomBound = 62,
  onMove,
  onFocus,
}) {
  const dragRef = useRef(null);
  const cleanupRef = useRef(null);

  const stopDrag = useCallback(() => {
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }
    dragRef.current = null;
    document.body.classList.remove("is-dragging-window");
  }, []);

  useEffect(() => stopDrag, [stopDrag]);

  const handlePointerDown = useCallback(
    (e) => {
      if (e.button !== 0) return;
      onFocus?.();
      if (disabled) return;

      e.preventDefault();
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        originX: x,
        originY: y,
      };
      document.body.classList.add("is-dragging-window");

      const onPointerMove = (moveEvent) => {
        if (!dragRef.current) return;
        const dx = moveEvent.clientX - dragRef.current.startX;
        const dy = moveEvent.clientY - dragRef.current.startY;
        const maxX = Math.max(40, window.innerWidth - 110);
        const maxY = Math.max(topBound + 20, window.innerHeight - bottomBound - 40);
        const nextX = Math.min(Math.max(dragRef.current.originX + dx, -180), maxX);
        const nextY = Math.min(Math.max(dragRef.current.originY + dy, topBound), maxY);
        onMove(Math.round(nextX), Math.round(nextY));
      };

      const onPointerUp = () => {
        stopDrag();
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);

      cleanupRef.current = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
      };
    },
    [bottomBound, disabled, onFocus, onMove, stopDrag, topBound, x, y]
  );

  return { onPointerDown: handlePointerDown };
}
