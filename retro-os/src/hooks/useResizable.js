import { useCallback, useEffect, useRef } from "react";

/**
 * Clean single-corner (bottom-right) resize hook using pointer events on `window`.
 */
export function useResizable({
  width,
  height,
  minWidth = 300,
  minHeight = 220,
  disabled = false,
  onResize,
  onFocus,
}) {
  const resizeRef = useRef(null);
  const cleanupRef = useRef(null);

  const stopResize = useCallback(() => {
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }
    resizeRef.current = null;
    document.body.classList.remove("is-resizing-window");
  }, []);

  useEffect(() => stopResize, [stopResize]);

  const handlePointerDown = useCallback(
    (e) => {
      if (e.button !== 0 || disabled) return;
      e.stopPropagation();
      e.preventDefault();
      onFocus?.();

      resizeRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        originW: width,
        originH: height,
      };
      document.body.classList.add("is-resizing-window");

      const onPointerMove = (moveEvent) => {
        if (!resizeRef.current) return;
        const dw = moveEvent.clientX - resizeRef.current.startX;
        const dh = moveEvent.clientY - resizeRef.current.startY;
        const maxW = Math.max(minWidth, window.innerWidth - 24);
        const maxH = Math.max(minHeight, window.innerHeight - 96);
        const nextW = Math.min(Math.max(resizeRef.current.originW + dw, minWidth), maxW);
        const nextH = Math.min(Math.max(resizeRef.current.originH + dh, minHeight), maxH);
        onResize(Math.round(nextW), Math.round(nextH));
      };

      const onPointerUp = () => {
        stopResize();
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
    [disabled, height, minHeight, minWidth, onFocus, onResize, stopResize, width]
  );

  return { onPointerDown: handlePointerDown };
}
