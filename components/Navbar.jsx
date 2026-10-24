'use client';
import { useEffect, useState } from 'react';
import { nav, profile } from '@/lib/data';

export default function Navbar() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    nav.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-6">
        <a className="brand" href="#home">
          <i>BP</i>
          <span> &nbsp;{profile.name}</span>
        </a>
        <nav className="links" aria-label="Sections">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
