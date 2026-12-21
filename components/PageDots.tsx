'use client';

import { useEffect, useState } from 'react';

export type PageDot = { id: string; label: string };

/** Fixed progress bar on top + vertical dot navigation on the right. */
export default function PageDots({ pages }: { pages: PageDot[] }) {
  const [current, setCurrent] = useState(pages[0]?.id);

  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id));
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    pages.forEach((p) => {
      const el = document.getElementById(p.id);
      if (el) io.observe(el);
    });
    return () => {
      removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, [pages]);

  return (
    <>
      <div id="scroll-progress" className="scroll-progress" style={{ transform: 'scaleX(0)' }} aria-hidden="true" />
      <nav
        aria-label="Pages"
        className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3"
      >
        {pages.map((p) => (
          <button
            key={p.id}
            type="button"
            title={p.label}
            aria-label={p.label}
            aria-current={current === p.id}
            className="page-dot"
            onClick={() => document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          />
        ))}
      </nav>
    </>
  );
}
