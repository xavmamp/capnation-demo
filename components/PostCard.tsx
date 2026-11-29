import { resolveTag, type Post, type ResolvedTag } from "@/data/mock";
import "./PostCard.css";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function PostCard({ post }: { post: Post }) {
  const tags = post.tags
    .map(resolveTag)
    .filter((t): t is ResolvedTag => t !== undefined);

  return (
    <article className="module post">
      <div className="module-title">
        @{post.handle} &middot; {formatDate(post.createdAt)}
      </div>
      <div className="module-body">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="post-frame" src={post.image} alt={post.caption} />
        <p className="post-caption">{post.caption}</p>
        <ul className="post-tags">
          {tags.map((tag) => (
            <li key={tag.key} className={`tag tag-${tag.type}`}>
              {tag.name}
              {tag.badge ? <span className="tag-badge">{tag.badge}</span> : null}
            </li>
          ))}
        </ul>
        <div className="post-meta muted">{post.likes} likes</div>
      </div>
    </article>
  );
}
