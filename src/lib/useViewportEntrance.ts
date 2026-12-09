import { useEffect, type RefObject } from "react";

export function useViewportEntrance(
  sectionRef: RefObject<HTMLElement | null>,
  containerSelector: string,
  targetSelector: string,
  rootMargin: string,
) {
  useEffect(() => {
    const container = sectionRef.current?.querySelector<HTMLElement>(containerSelector);
    const target = container?.querySelector<HTMLElement>(targetSelector);
    if (!container || !target || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const onMotionChange = () => {
      if (!motion.matches && container.dataset.entrance === "entered") {
        container.dataset.entrance = "shown";
      }
    };

    container.dataset.entrance = "pending";
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        container.dataset.entrance = motion.matches ? "entered" : "shown";
        observer.disconnect();
      }
    }, { rootMargin });
    observer.observe(target);
    motion.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotionChange);
      delete container.dataset.entrance;
    };
  }, [sectionRef, containerSelector, targetSelector, rootMargin]);
}
