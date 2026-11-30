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
  const title = tags.find((tag) => tag.type === "film" || tag.type === "tv");
  const character = tags.find((tag) => tag.type === "character");

  return (
    <article className="module post">
      <div className="module-title">
        @{post.handle} &middot; {formatDate(post.createdAt)}
      </div>
      <div className="module-body">
        <div
          className="post-frame"
          role="img"
          aria-label={`Frame preview for ${title?.name ?? "untitled post"}${character ? `, ${character.name}` : ""}`}
        >
          <span>FRAME PREVIEW</span>
          <strong>{title?.name ?? "Untitled post"}</strong>
          {character ? (
            <span className="post-frame-character">{character.name}</span>
          ) : null}
        </div>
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
