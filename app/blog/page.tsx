import Link from "next/link";
import { getPosts } from "@/lib/blog";

export const metadata = { title: "Blog — Chetan Sethi" };

export default function Blog() {
  const posts = getPosts();
  return (
    <div className="mx-auto max-w-3xl px-5 pt-36 pb-24">
      <p className="font-mono text-xs tracking-widest text-ember uppercase mb-3">blog</p>
      <h1 className="font-display text-5xl md:text-6xl font-semibold tracking-tight">notes & write-ups</h1>
      <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col sm:flex-row gap-5 py-7">
            {p.cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.cover} alt="" className="w-full sm:w-56 shrink-0 self-start rounded-xl border border-white/10 aspect-[1200/630] group-hover:border-ember/40 transition" />
            )}
            <div>
              <p className="font-mono text-xs text-muted">{p.date}{p.tags.length ? " · " + p.tags.join(", ") : ""}</p>
              <h2 className="font-display text-2xl font-semibold mt-2 group-hover:text-ember transition">{p.title}</h2>
              <p className="text-muted mt-2">{p.summary}</p>
            </div>
          </Link>
        ))}
        {posts.length === 0 && <p className="py-10 text-muted">No posts yet.</p>}
      </div>
    </div>
  );
}
