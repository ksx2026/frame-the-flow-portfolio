import { useCallback, useEffect, useRef, type RefObject } from "react";
import { settings } from "@/lib/portfolio";
import { burstCount, isNearCover, shouldTrail } from "@/lib/portfolio-interactions";

// Imperative, short-lived particles avoid rerendering the video or moving gallery.
export function usePortfolioInteractions(root: RefObject<HTMLElement | null>, paused: boolean) {
  const particles = useRef<HTMLDivElement>(null);
  const reduced = useRef(false);
  const { interactions } = settings;

  const emit = useCallback((x: number, y: number, burst: boolean) => {
    const layer = particles.current;
    if (!layer || reduced.current || document.hidden) return;
    const count = burst ? burstCount(Math.random()) : 1;
    for (let i = 0; i < count; i++) {
      if (layer.childElementCount >= interactions.maxParticles) layer.firstElementChild?.remove();
      const square = document.createElement("span");
      square.className = "cursor-square";
      const size = burst ? 4 + Math.random() * 4 : 3 + Math.random() * 4;
      square.style.width = `${size}px`;
      square.style.height = `${size}px`;
      square.style.left = `${x}px`;
      square.style.top = `${y}px`;
      const angle = burst ? (i / count) * Math.PI * 2 + Math.random() * 0.3 : Math.random() * Math.PI * 2;
      const distance = burst ? 22 + Math.random() * 28 : 8 + Math.random() * 10;
      const rotation = Math.random() * 90;
      layer.append(square);
      const animation = square.animate([
        { transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(1)`, opacity: 0.75 },
        { transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance}px)) rotate(${rotation + 75}deg) scale(0.1)`, opacity: 0 },
      ], { duration: burst ? interactions.burstDurationMs : interactions.trailDurationMs, easing: "ease-out" });
      animation.onfinish = () => square.remove();
    }
  }, [interactions]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reduced.current = mq.matches;
      if (mq.matches) {
        particles.current?.replaceChildren();
        root.current?.querySelectorAll(".is-shy, .is-label-playful").forEach((item) => item.classList.remove("is-shy", "is-label-playful"));
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [root]);

  useEffect(() => {
    let lastX = -1;
    let lastY = -1;
    let lastTrail = 0;
    let frame = 0;
    const clearShy = () => root.current?.querySelectorAll(".is-shy").forEach((item) => item.classList.remove("is-shy"));
    const move = (event: PointerEvent) => {
      const moving = event.clientX !== lastX || event.clientY !== lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      if (shouldTrail(event.pointerType, moving, reduced.current) && performance.now() - lastTrail >= interactions.trailIntervalMs) {
        lastTrail = performance.now();
        emit(lastX, lastY, false);
      }
      if (paused || reduced.current || event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.current?.querySelectorAll<HTMLElement>(".gallery-item").forEach((item) => {
          item.classList.toggle("is-shy", isNearCover(lastX, lastY, item.getBoundingClientRect(), interactions.proximityPx));
        });
      });
    };
    const touch = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || paused || reduced.current) return;
      const item = event.target instanceof Element ? event.target.closest(".gallery-item") : null;
      item?.classList.add("is-shy");
    };
    const leave = () => { cancelAnimationFrame(frame); clearShy(); };
    if (paused) clearShy();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", touch, { passive: true });
    window.addEventListener("pointerup", clearShy, { passive: true });
    window.addEventListener("pointercancel", leave, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      cancelAnimationFrame(frame);
      clearShy();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", touch);
      window.removeEventListener("pointerup", clearShy);
      window.removeEventListener("pointercancel", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, [root, paused, emit, interactions]);

  useEffect(() => {
    let reset: ReturnType<typeof setTimeout> | undefined;
    let active: Element | undefined;
    const timer = setInterval(() => {
      if (paused || reduced.current || document.hidden) return;
      const visible = Array.from(root.current?.querySelectorAll(".gallery-item") ?? []).filter((item) => {
        const rect = item.getBoundingClientRect();
        return rect.left >= 0 && rect.right <= window.innerWidth && !item.matches(":hover, :focus-visible, .is-shy");
      });
      active = visible[Math.floor(Math.random() * visible.length)];
      active?.classList.add("is-label-playful");
      reset = setTimeout(() => active?.classList.remove("is-label-playful"), 700);
    }, interactions.idleLabelIntervalMs);
    return () => { clearInterval(timer); clearTimeout(reset); active?.classList.remove("is-label-playful"); };
  }, [root, paused, interactions]);

  return { particles, burst: (x: number, y: number) => emit(x, y, true) };
}