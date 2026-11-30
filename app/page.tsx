import Link from "next/link";
import FeedFilters from "@/components/FeedFilters";
import FeedPosts from "@/components/FeedPosts";
import TagInput from "@/components/TagInput";
import { characters, people, posts, titles } from "@/data/mock";

const PAGE_SIZE = 3;

type SearchParams = Promise<{
  page?: string;
  title?: string | string[];
  actor?: string | string[];
  character?: string | string[];
}>;

function values(value?: string | string[]): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function matchesAny(tags: string[], selected: string[]): boolean {
  return selected.length === 0 || selected.some((tag) => tags.includes(tag));
}

export default async function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const allowedTitles = new Set(titles.map((title) => `${title.type}:${title.id}`));
  const allowedActors = new Set(people.map((person) => `person:${person.id}`));
  const allowedCharacters = new Set(
    characters.map((character) => `character:${character.id}`),
  );
  const selectedTitles = values(params.title).filter((tag) =>
    allowedTitles.has(tag),
  );
  const selectedActors = values(params.actor).filter((tag) =>
    allowedActors.has(tag),
  );
  const selectedCharacters = values(params.character).filter((tag) =>
    allowedCharacters.has(tag),
  );

  const filtered = posts
    .filter(
      (post) =>
        matchesAny(post.tags, selectedTitles) &&
        matchesAny(post.tags, selectedActors) &&
        matchesAny(post.tags, selectedCharacters),
    )
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const requestedPage = Number(params.page);
  const current = Number.isSafeInteger(requestedPage)
    ? Math.min(Math.max(1, requestedPage), totalPages)
    : 1;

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
                <Link href="/profile">Profile</Link>
              </li>
            </ul>
          </div>
        </section>
        <FeedFilters
          selectedTitles={selectedTitles}
          selectedActors={selectedActors}
          selectedCharacters={selectedCharacters}
        />
      </aside>

      <main className="main">
        <TagInput />
        <FeedPosts
          key={JSON.stringify([
            selectedTitles,
            selectedActors,
            selectedCharacters,
            current,
          ])}
          posts={filtered}
          initialPage={current}
          pageSize={PAGE_SIZE}
        />
      </main>
    </div>
  );
}
