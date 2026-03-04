import { useEffect, useRef } from "react";

export function useScrollReveal<T extends HTMLElement>(
  className = "visible",
  threshold = 0.15,
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(className);
          observer.unobserve(el);
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [className, threshold]);

  return ref;
}

export function useScrollRevealGroup<T extends HTMLElement>(
  itemSelector: string,
  className = "visible",
  threshold = 0.1,
  staggerMs = 100,
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const items = container.querySelectorAll<HTMLElement>(itemSelector);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          items.forEach((item, i) => {
            setTimeout(() => {
              item.classList.add(className);
            }, i * staggerMs);
          });
          observer.unobserve(container);
        }
      },
      { threshold },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [itemSelector, className, threshold, staggerMs]);

  return ref;
}
