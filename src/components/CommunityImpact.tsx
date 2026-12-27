"use client";

import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, active: boolean, duration = 1800) {
  const [count, setCount] = useState(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!active) {
      if (hasAnimatedRef.current) {
        setCount(0);
      }
      return;
    }

    hasAnimatedRef.current = true;
    let startTime: number | null = null;
    let rafId: number;

    const tick = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, active, duration]);

  return count;
}

export function CommunityImpact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const membersCount = useCountUp(3000, inView, 2000);
  const countriesCount = useCountUp(104, inView, 1800);
  const sessionsCount = useCountUp(30, inView, 1600);

  return (
    <section
      ref={sectionRef}
      id="impact"
      aria-label="Community impact"
      className="stats"
    >
      <dl className="wrap">
        {[
          [membersCount.toLocaleString("en-US") + "+", "Community members"],
          [countriesCount, "Countries represented"],
          [sessionsCount + "+", "Bootcamps & sessions"],
          ["100", "AI startups targeted"],
        ].map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
