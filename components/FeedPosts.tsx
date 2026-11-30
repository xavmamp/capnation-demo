"use client";

import { useState } from "react";
import PostCard from "@/components/PostCard";
import type { Post } from "@/data/mock";

export default function FeedPosts({
  posts,
  initialPage,
  pageSize,
}: {
  posts: Post[];
  initialPage: number;
  pageSize: number;
}) {
  const [showAll, setShowAll] = useState(false);
  const visibleCount = showAll ? posts.length : initialPage * pageSize;

  if (posts.length === 0) {
    return (
      <section className="module">
        <div className="module-body muted">No frames match those filters.</div>
      </section>
    );
  }

  return (
    <>
      {posts.slice(0, visibleCount).map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
      {visibleCount < posts.length ? (
        <button
          className="load-more"
          type="button"
          onClick={() => setShowAll(true)}
        >
          Load more posts
        </button>
      ) : null}
    </>
  );
}
