import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/blog";

export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));
export const generateMetadata = ({ params }: { params: { slug: string } }) => {
  const p = getPost(params.slug);
  return { title: p ? `${p.title} — Chetan Sethi` : "Not found", description: p?.summary };
};

export default function Post({ params }: { params: { slug: string } }) {
  const p = getPost(params.slug);
  if (!p) notFound();
  return (
    <article className="mx-auto max-w-2xl px-5 pt-36 pb-24">
      <Link href="/blog" className="text-sm text-muted hover:text-ember">← all posts</Link>
      <p className="font-mono text-xs text-muted mt-8">{p.date}{p.tags.length ? " · " + p.tags.join(", ") : ""}</p>
      <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mt-2">{p.title}</h1>
      {p.cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.cover} alt="" className="mt-8 w-full rounded-2xl border border-white/10" />
      )}
      <div className="prose-post mt-10" dangerouslySetInnerHTML={{ __html: p.html }} />
    </article>
  );
}
