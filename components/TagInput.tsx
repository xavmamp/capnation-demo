"use client";

import { useState } from "react";
import {
  castOf,
  resolveTag,
  tagKey,
  titles,
  type ResolvedTag,
} from "@/data/mock";
import "./TagInput.css";

type Category = "title" | "actor" | "character";

const categoryLabels: Record<Category, string> = {
  title: "Title",
  actor: "Actor",
  character: "Character",
};

export default function TagInput() {
  const [category, setCategory] = useState<Category>("title");
  const [query, setQuery] = useState("");
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  const selectedTags = selectedKeys
    .map(resolveTag)
    .filter((tag): tag is ResolvedTag => tag !== undefined);
  const selectedTitle = selectedTags.find(
    (tag) => tag.type === "film" || tag.type === "tv",
  );
  const search = query.trim().toLocaleLowerCase();

  const suggestions = (() => {
    if (category === "title" && !search) return [];

    let options: ResolvedTag[];

    if (category === "title") {
      options = titles.map((title) => ({
        key: tagKey(title.type, title.id),
        type: title.type,
        id: title.id,
        name: `${title.name} (${title.year})`,
        badge: title.type === "tv" ? "TV" : "Film",
      }));
    } else if (selectedTitle) {
      const cast = castOf(selectedTitle.id);
      options =
        category === "actor"
          ? cast.people.map((person) => ({
              key: tagKey("person", person.id),
              type: "person",
              id: person.id,
              name: person.name,
            }))
          : cast.characters.map((character) => ({
              key: tagKey("character", character.id),
              type: "character",
              id: character.id,
              name: character.name,
            }));
    } else {
      options = [];
    }

    return options
      .filter(
        (option) =>
          !selectedKeys.includes(option.key) &&
          (!search || option.name.toLocaleLowerCase().includes(search)),
      )
      .slice(0, 6);
  })();

  function addTag(tag: ResolvedTag) {
    setSelectedKeys((current) => {
      if (tag.type === "film" || tag.type === "tv") {
        return [tag.key];
      }
      return current.includes(tag.key) ? current : [...current, tag.key];
    });
    setQuery("");
    if (tag.type === "film" || tag.type === "tv") {
      setCategory("actor");
    }
  }

  function removeTag(key: string) {
    const tag = resolveTag(key);
    setSelectedKeys((current) =>
      current.filter((selectedKey) => {
        if (selectedKey === key) return false;
        if (tag?.type === "film" || tag?.type === "tv") {
          const selected = resolveTag(selectedKey);
          return selected?.type !== "person" && selected?.type !== "character";
        }
        return true;
      }),
    );
  }

  return (
    <section className="module tag-input">
      <div className="module-title">Try the tag input</div>
      <div className="module-body">
        <p className="tag-input-help">
          Choose a title first to narrow actor and character suggestions.
        </p>
        <label className="tag-input-label" htmlFor="tag-category">
          Category
        </label>
        <select
          id="tag-category"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value as Category);
            setQuery("");
          }}
        >
          {Object.entries(categoryLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <label className="tag-input-label" htmlFor="tag-search">
          Search {categoryLabels[category].toLocaleLowerCase()}
        </label>
        <input
          id="tag-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={
            (category === "title" || selectedTitle)
              ? `Type a ${categoryLabels[category].toLocaleLowerCase()}...`
              : "Choose a title first"
          }
          disabled={category !== "title" && !selectedTitle}
          autoComplete="off"
        />
        {suggestions.length > 0 ? (
          <ul className="tag-suggestions" aria-label="Tag suggestions">
            {suggestions.map((suggestion) => (
              <li key={suggestion.key}>
                <button type="button" onClick={() => addTag(suggestion)}>
                  {suggestion.name}
                  {suggestion.badge ? (
                    <span className="tag-badge">{suggestion.badge}</span>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        ) : category === "title" && !search ? null : (
          <p className="tag-input-status" aria-live="polite">
            {category !== "title" && !selectedTitle
              ? "Choose a title to see its cast."
              : "No matching suggestions."}
          </p>
        )}
        {selectedTags.length > 0 ? (
          <div className="selected-tags">
            <strong>Selected tags</strong>
            <ul className="post-tags">
              {selectedTags.map((tag) => (
                <li key={tag.key} className={`tag tag-${tag.type}`}>
                  {tag.name}
                  <button
                    type="button"
                    aria-label={`Remove ${tag.name}`}
                    onClick={() => removeTag(tag.key)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
