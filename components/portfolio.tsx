"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { profile, now, stats, experience, projects, skills, certs, education } from "@/lib/data";
import { Reveal, Spot, Counter } from "@/components/ui";
import { Icon } from "@/components/icons";

type Post = { slug: string; title: string; date: string; summary: string; cover: string };
type Props = { photo?: string; posts: Post[] };

const TABS = [
  { id: "about", n: "01", title: "about", hint: "who i am" },
  { id: "experience", n: "02", title: "experience", hint: "where i've built" },
  { id: "projects", n: "03", title: "projects", hint: "things i've made" },
  { id: "stack", n: "04", title: "stack", hint: "what i use" },
  { id: "credentials", n: "05", title: "credentials", hint: "certs & edu" },
  { id: "writing", n: "06", title: "writing", hint: "blog" },
  { id: "contact", n: "07", title: "contact", hint: "say hi" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const label = "font-mono text-xs uppercase tracking-widest text-ember mb-4";

export default function Portfolio({ photo, posts }: Props) {
  const [tab, setTab] = useState<TabId>("about");
  const bar = useRef<HTMLDivElement>(null);

  // hash <-> tab sync (lets the navbar and shared links open a tab directly)
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1) as TabId;
      if (TABS.some((t) => t.id === h)) {
        setTab(h);
        bar.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const go = (id: TabId) => {
    setTab(id);
    history.replaceState(null, "", `#${id}`);
    bar.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const i = TABS.findIndex((t) => t.id === tab);
  const next = TABS[(i + 1) % TABS.length];

  const socials = [
    { l: "GitHub", h: profile.github, i: Icon.github },
    { l: "LinkedIn", h: profile.linkedin, i: Icon.linkedin },
    { l: "Email", h: `mailto:${profile.email}`, i: Icon.mail },
    { l: "Phone", h: profile.phoneHref, i: Icon.phone },
  ];

  return (
    <div ref={bar} className="scroll-mt-24 pb-24">
      {/* TILES */}
      <div role="tablist" aria-label="Portfolio sections" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {TABS.map((t) => {
          const on = t.id === tab;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={on}
              onClick={() => go(t.id)}
              className={`group relative text-left rounded-2xl border p-4 transition-all duration-300 overflow-hidden ${
                on ? "border-ember/60 bg-ember/10 -translate-y-0.5 shadow-[0_8px_30px_-10px_rgba(255,106,26,.55)]" : "border-white/10 bg-surface hover:border-white/25 hover:-translate-y-0.5"
              }`}
            >
              <span className={`font-mono text-xs ${on ? "text-ember" : "text-muted group-hover:text-ember"} transition`}>{t.n}</span>
              <span className="block font-display text-lg font-semibold mt-3">{t.title}</span>
              <span className="block text-xs text-muted mt-0.5">{t.hint}</span>
              {on && <motion.span layoutId="tile-bar" className="absolute bottom-0 inset-x-0 h-[3px] flame-bg" />}
            </button>
          );
        })}
      </div>

      {/* PANEL */}
      <div className="mt-10 min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {tab === "about" && (
              <div className="space-y-10">
                <div className="grid gap-5 md:grid-cols-2 text-muted text-lg leading-relaxed">
                  {profile.bio.map((b) => <p key={b}>{b}</p>)}
                </div>
                <div className="grid gap-4 md:grid-cols-4">
                  <Spot className="md:col-span-2 md:row-span-2 p-7">
                    <p className={label}>currently</p>
                    <p className="font-display text-2xl leading-snug">{now.status}</p>
                    <p className="mt-8 font-mono text-xs uppercase tracking-widest text-muted mb-3">learning</p>
                    <ul className="space-y-2 text-muted">
                      {now.learning.map((l) => <li key={l} className="flex gap-2"><span className="text-ember">→</span>{l}</li>)}
                    </ul>
                  </Spot>
                  {stats.map((s) => (
                    <Spot key={s.label} className="p-6">
                      <div className="font-display text-5xl font-semibold flame"><Counter to={s.value} suffix={s.suffix} /></div>
                      <p className="mt-2 text-sm">{s.label}</p>
                      <p className="text-xs text-muted font-mono mt-1">{s.sub}</p>
                    </Spot>
                  ))}
                </div>
              </div>
            )}

            {tab === "experience" && (
              <div className="relative border-l border-white/10 ml-2 space-y-10">
                {experience.map((e) => (
                  <div key={e.company} className="pl-8 relative">
                    <span className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${e.current ? "flame-bg live-dot" : "bg-white/30"}`} />
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <h3 className="font-display text-2xl font-semibold">{e.role}</h3>
                      <span className="text-ember">@ {e.company}</span>
                    </div>
                    <p className="font-mono text-xs text-muted mt-1">{e.period} · {e.place}</p>
                    <ul className="mt-4 space-y-2 text-muted">
                      {e.points.map((p) => <li key={p} className="flex gap-2"><span className="text-ember/70 mt-[2px]">▹</span><span>{p}</span></li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {tab === "projects" && (
              <div className="grid gap-4 md:grid-cols-3">
                {projects.map((p) => (
                  <Spot key={p.name} href={p.href} className="p-6 h-full group">
                    <div className="flex items-start justify-between">
                      <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                      <span className="text-muted group-hover:text-ember transition"><Icon.arrow /></span>
                    </div>
                    <p className="mt-3 text-muted">{p.blurb}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.tags.map((t) => <span key={t} className="font-mono text-[11px] rounded-full border border-white/10 px-2.5 py-1 text-muted">{t}</span>)}
                    </div>
                  </Spot>
                ))}
              </div>
            )}

            {tab === "stack" && (
              <div className="grid gap-4 md:grid-cols-3">
                {skills.map((s) => (
                  <Spot key={s.group} className="p-6">
                    <p className={label.replace("mb-4", "mb-3")}>{s.group}</p>
                    <div className="flex flex-wrap gap-2">
                      {s.items.map((it) => <span key={it} className="font-mono text-sm rounded-full border border-white/10 bg-white/[.03] px-3 py-1.5">{it}</span>)}
                    </div>
                  </Spot>
                ))}
              </div>
            )}

            {tab === "credentials" && (
              <div className="grid gap-4 md:grid-cols-2">
                <Spot className="p-7">
                  <p className={label}>certifications</p>
                  <ul className="space-y-3 text-muted">{certs.map((c) => <li key={c} className="flex gap-2"><span className="text-ember">✓</span>{c}</li>)}</ul>
                </Spot>
                <Spot className="p-7">
                  <p className={label}>education</p>
                  <ul className="space-y-5">{education.map((e) => <li key={e.degree}><p>{e.degree}</p><p className="text-sm text-muted font-mono">{e.school} · {e.years}</p></li>)}</ul>
                </Spot>
              </div>
            )}

            {tab === "writing" && (
              <div>
                {posts.length === 0 ? (
                  <p className="text-muted">Posts coming soon.</p>
                ) : (
                  <div className="grid gap-4 md:grid-cols-3">
                    {posts.map((p) => (
                      <Link key={p.slug} href={`/blog/${p.slug}`}>
                        <Spot className="h-full">
                          {p.cover && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.cover} alt="" className="w-full aspect-[1200/630] object-cover border-b border-white/10" />
                          )}
                          <div className="p-6">
                          <p className="font-mono text-xs text-muted">{p.date}</p>
                          <h3 className="font-display text-xl font-semibold mt-2">{p.title}</h3>
                          <p className="text-muted mt-2 text-sm">{p.summary}</p>
                          </div>
                        </Spot>
                      </Link>
                    ))}
                  </div>
                )}
                <Link href="/blog" className="inline-block mt-5 text-sm text-ember hover:underline">all posts →</Link>
              </div>
            )}

            {tab === "contact" && (
              <Spot className="p-8 md:p-12">
                <div className="grid gap-10 md:grid-cols-[1fr_auto] items-center">
                  <div>
                    <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight">let&apos;s build <span className="flame">something.</span></h2>
                    <p className="mt-4 text-muted max-w-md">Got a hard problem, a role, or just want to talk systems? My inbox is open.</p>
                    <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg">
                      {socials.map((s) => (
                        <a key={s.l} href={s.h} target={s.h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 py-4 text-muted hover:text-ember hover:border-ember/40 hover:bg-white/[.03] transition">
                          <s.i /><span className="text-xs">{s.l}</span>
                        </a>
                      ))}
                    </div>
                    <p className="mt-6 font-mono text-sm text-muted">{profile.email} · {profile.phone}</p>
                  </div>
                  <div className="mx-auto md:mx-0">
                    <div className="p-[3px] rounded-[2rem] flame-bg rotate-3 hover:rotate-0 transition-transform duration-500">
                      <div className="h-64 w-56 rounded-[1.85rem] overflow-hidden bg-surface flex items-center justify-center">
                        {photo
                          // eslint-disable-next-line @next/next/no-img-element
                          ? <img src={`/${photo}`} alt={profile.name} className="h-full w-full object-cover object-[50%_30%]" />
                          : <span className="font-display text-7xl flame">cs</span>}
                      </div>
                    </div>
                  </div>
                </div>
              </Spot>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* NEXT */}
      <div className="mt-10 flex items-center justify-between">
        <span className="font-mono text-xs text-muted">{TABS[i].n} / {String(TABS.length).padStart(2, "0")}</span>
        <button onClick={() => go(next.id)} className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm hover:border-ember/50 hover:bg-white/[.03] transition">
          next: {next.title} <span className="text-ember group-hover:translate-x-0.5 transition">→</span>
        </button>
      </div>
    </div>
  );
}
