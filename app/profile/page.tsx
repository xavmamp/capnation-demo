import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import { postsByHandle, resolveTag, users } from "@/data/mock";

export default function ProfilePage() {
  const user = users.find((candidate) => candidate.handle === "nightshift");
  if (!user) notFound();

  const wall = postsByHandle(user.handle).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  const favorites = user.favorites
    .map(resolveTag)
    .filter((tag) => tag !== undefined);

  return (
    <div className="page profile-page">
      <aside className="sidebar">
        <section className="module">
          <div className="module-title">Favorites</div>
          <div className="module-body">
            {favorites.length > 0 ? (
              <ul>
                {favorites.map((favorite) => (
                  <li key={favorite.key}>{favorite.name}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">No favorites yet.</p>
            )}
          </div>
        </section>
      </aside>
      <main className="main">
        <section className="module">
          <div className="module-title">Profile</div>
          <div className="module-body profile-card">
            <div className="profile-avatar" aria-hidden="true">
              {user.displayName.slice(0, 1)}
            </div>
            <div>
              <h1>{user.displayName}</h1>
              <p className="muted">@{user.handle}</p>
              <p>{user.bio}</p>
            </div>
          </div>
        </section>
        <section className="profile-wall">
          <h2 className="section-heading">Post wall</h2>
          {wall.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          <Link href="/" className="back-to-feed">
            &larr; Back to the feed
          </Link>
        </section>
      </main>
    </div>
  );
}
