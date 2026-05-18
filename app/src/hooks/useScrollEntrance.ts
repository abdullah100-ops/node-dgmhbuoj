import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollEntrance(stagger = 0.1, start = 'top 75%') {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const children = container.querySelectorAll('[data-animate]');
    if (children.length === 0) return;

    gsap.set(children, { y: 30, opacity: 0 });

    const tl = gsap.to(children, {
      y: 0,
      opacity: 1,
      duration: 0.7,
      stagger,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: container,
        start,
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [stagger, start]);

  return containerRef;
}
