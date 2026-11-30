import Link from "next/link";
import { characters, people, titles } from "@/data/mock";

interface FeedFiltersProps {
  selectedTitles: string[];
  selectedActors: string[];
  selectedCharacters: string[];
}

export default function FeedFilters({
  selectedTitles,
  selectedActors,
  selectedCharacters,
}: FeedFiltersProps) {
  const hasFilters =
    selectedTitles.length + selectedActors.length + selectedCharacters.length >
    0;

  return (
    <section className="module">
      <div className="module-title">Narrow the frame</div>
      <form className="module-body filters" action="/" method="get">
        <details open={selectedTitles.length > 0}>
          <summary>Titles</summary>
          <fieldset>
            {titles.map((title) => {
              const value = `${title.type}:${title.id}`;
              return (
                <label key={value}>
                  <input
                    type="checkbox"
                    name="title"
                    value={value}
                    defaultChecked={selectedTitles.includes(value)}
                  />
                  {title.name}
                </label>
              );
            })}
          </fieldset>
        </details>
        <details open={selectedActors.length > 0}>
          <summary>Actors</summary>
          <fieldset>
            {people.map((person) => {
              const value = `person:${person.id}`;
              return (
                <label key={value}>
                  <input
                    type="checkbox"
                    name="actor"
                    value={value}
                    defaultChecked={selectedActors.includes(value)}
                  />
                  {person.name}
                </label>
              );
            })}
          </fieldset>
        </details>
        <details open={selectedCharacters.length > 0}>
          <summary>Characters</summary>
          <fieldset>
            {characters.map((character) => {
              const value = `character:${character.id}`;
              return (
                <label key={value}>
                  <input
                    type="checkbox"
                    name="character"
                    value={value}
                    defaultChecked={selectedCharacters.includes(value)}
                  />
                  {character.name}
                </label>
              );
            })}
          </fieldset>
        </details>
        <button type="submit">Apply filters</button>
        {hasFilters ? (
          <Link className="clear-filters" href="/">
            Clear filters
          </Link>
        ) : null}
      </form>
    </section>
  );
}
