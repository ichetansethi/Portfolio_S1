"use client";
import { motion, useInView, animate, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  if (useReducedMotion()) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Spot({ children, className = "", href }: { children: React.ReactNode; className?: string; href?: string }) {
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" onMouseMove={onMove} className={`spot block ${className}`}>
        {children}
      </a>
    );
  return (
    <div onMouseMove={onMove} className={`spot ${className}`}>
      {children}
    </div>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) return setN(to);
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function SectionHead({ k, title }: { k: string; title: string }) {
  return (
    <Reveal className="mb-10">
      <p className="font-mono text-xs tracking-widest text-ember uppercase mb-3">{k}</p>
      <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight">{title}</h2>
    </Reveal>
  );
}
