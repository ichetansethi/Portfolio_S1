"use client";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";

const links = [
  ["about", "/#about"],
  ["experience", "/#experience"],
  ["projects", "/#projects"],
  ["blog", "/blog"],
  ["contact", "/#contact"],
];

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <>
      <motion.div style={{ scaleX: w }} className="fixed top-0 left-0 right-0 h-[2px] flame-bg origin-left z-50" />
      <header className="fixed top-4 inset-x-0 z-40 flex justify-center px-4">
        <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-bg/70 backdrop-blur-xl px-2 py-1.5 shadow-2xl shadow-black/40">
          <Link href="/" className="font-display font-semibold px-3 text-sm">
            c<span className="flame">.</span>s
          </Link>
          {links.map(([l, h]) => (
            <a key={l} href={h} className="hidden sm:block px-3 py-1.5 rounded-full text-sm text-muted hover:text-ink hover:bg-white/5 transition">
              {l}
            </a>
          ))}
          <a href="/#contact" className="sm:hidden px-3 py-1.5 text-sm text-muted">contact</a>
        </nav>
      </header>
    </>
  );
}
