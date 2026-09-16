"use client";

import { useEffect, useState } from "react";

export function useMousePosition() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isTouchDevice] = useState(() => {
    if (typeof window === "undefined") {
      return true;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsTouch = window.matchMedia("(hover: none)").matches;

    return prefersReducedMotion || supportsTouch;
  });

  useEffect(() => {
    if (isTouchDevice) {
      return;
    }

    const handleMove = (event: MouseEvent) => {
      setMouse({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [isTouchDevice]);

  return isTouchDevice ? { x: 0, y: 0 } : mouse;
}
