'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';

type PageState = 'before' | 'active' | 'after';

/**
 * One full-screen "page". Its content animates in when the page reaches the
 * middle of the viewport and animates out (up or down) when it leaves.
 */
export default function Page({
  id,
  first = false,
  className = '',
  children,
}: {
  id: string;
  first?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<PageState>(first ? 'active' : 'after');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setState('active');
        else setState(entry.boundingClientRect.top > 0 ? 'after' : 'before');
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      data-page
      data-state={state}
      className={`page ${className}`}
    >
      <div className="page-inner">{children}</div>
    </section>
  );
}
