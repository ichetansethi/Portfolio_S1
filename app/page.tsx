import fs from "fs";
import path from "path";
import { profile } from "@/lib/data";
import { Reveal } from "@/components/ui";
import { Icon } from "@/components/icons";
import Portfolio from "@/components/portfolio";
import { getPosts } from "@/lib/blog";

const has = (f: string) => fs.existsSync(path.join(process.cwd(), "public", f));

export default function Home() {
  const photo = ["chetan.jpeg", "chetan.jpg", "chetan.png", "chetan.webp"].find(has);
  const resume = has("resume.pdf");
  const posts = getPosts().slice(0, 3).map(({ slug, title, date, summary, cover }) => ({ slug, title, date, summary, cover }));

  return (
    <div className="overflow-x-clip">
      <div className="mx-auto max-w-5xl px-5">
        <section className="relative pt-32 pb-14">
          <div className="hero-glow absolute inset-x-[-50vw] top-0 h-[700px] -z-10" />
          <div className="grid-bg absolute inset-x-[-50vw] top-0 h-[600px] -z-10" />
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.03] px-3 py-1 text-xs font-mono text-muted">
              <span className="live-dot h-2 w-2 rounded-full bg-ember" /> forward deployed engineer @ greylabs ai
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="font-display mt-6 text-6xl md:text-8xl font-semibold tracking-tight leading-[0.95]">
              hi, i&apos;m <span className="flame">{profile.first}.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg text-muted">
              {profile.tagline}. I take messy real-world problems and ship them as reliable systems, from physics student to production engineer.
            </p>
          </Reveal>
          <Reveal delay={0.24} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="flame-bg text-black font-medium rounded-full px-6 py-3 text-sm hover:brightness-110 transition">see my work</a>
            <a href={`mailto:${profile.email}`} className="rounded-full border border-white/15 px-6 py-3 text-sm hover:bg-white/5 transition">email me</a>
            {resume && <a href="/resume.pdf" target="_blank" className="rounded-full border border-white/15 px-6 py-3 text-sm hover:bg-white/5 transition">resume</a>}
            <span className="mx-2 hidden sm:block h-6 w-px bg-white/10" />
            {[{ l: "GitHub", h: profile.github, i: Icon.github }, { l: "LinkedIn", h: profile.linkedin, i: Icon.linkedin }].map((s) => (
              <a key={s.l} href={s.h} target="_blank" rel="noreferrer" aria-label={s.l} className="p-3 rounded-full border border-white/10 text-muted hover:text-ember hover:border-ember/40 transition">
                <s.i />
              </a>
            ))}
          </Reveal>
        </section>
        <Portfolio photo={photo} posts={posts} />
      </div>
    </div>
  );
}
