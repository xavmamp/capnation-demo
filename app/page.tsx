import Link from "next/link";
import PostCard from "@/components/PostCard";
import { posts } from "@/data/mock";

const PAGE_SIZE = 3;

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;

  const sorted = [...posts].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const visible = sorted.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const newerHref = current - 1 <= 1 ? "/" : `/?page=${current - 1}`;
  const olderHref = `/?page=${current + 1}`;

  return (
    <div className="page">
      <aside className="sidebar">
        <section className="module">
          <div className="module-title">Your corner</div>
          <div className="module-body">
            <ul>
              <li>
                <Link href="/">All frames</Link>
              </li>
              <li>
                <Link href="/">Saved</Link>
              </li>
            </ul>
          </div>
        </section>
        <section className="module">
          <div className="module-title">Narrow the frame</div>
          <div className="module-body muted">Filters coming soon.</div>
        </section>
      </aside>

      <main className="main">
        {visible.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}

        <nav className="pager">
          {current > 1 ? (
            <Link href={newerHref}>&larr; Newer posts</Link>
          ) : (
            <span />
          )}
          {current < totalPages ? (
            <Link href={olderHref}>Older posts &rarr;</Link>
          ) : (
            <span />
          )}
        </nav>
      </main>
    </div>
  );
}
