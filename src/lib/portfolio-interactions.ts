export function burstCount(random: number) {
  return 6 + Math.min(4, Math.floor(Math.max(0, random) * 5));
}

export function shouldTrail(pointerType: string, moving: boolean, reducedMotion: boolean) {
  return pointerType === "mouse" && moving && !reducedMotion;
}

export function isNearCover(x: number, y: number, rect: Pick<DOMRect, "left" | "right" | "top" | "bottom">, distance: number) {
  const dx = Math.max(rect.left - x, 0, x - rect.right);
  const dy = Math.max(rect.top - y, 0, y - rect.bottom);
  return Math.hypot(dx, dy) <= distance;
}