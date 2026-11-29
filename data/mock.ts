/**
 * Hand-written mock data for the Capnation demo.
 *
 * - All IDs are made up. Nothing here comes from TMDB or any other service.
 * - Titles are public-domain films. Verify each one before adding frames,
 *   and record every frame's source in the README's "Sample frames" table.
 * - Tag identity is (type, id), so a film and a person that happen to share
 *   a number can never collide.
 */

export type TagType = "film" | "tv" | "person" | "character";

export interface Title {
  id: number;
  type: "film" | "tv";
  name: string;
  year: number;
}

export interface Person {
  id: number;
  name: string;
}

/** A character is keyed by the credit (title + person), as in the real design. */
export interface Character {
  id: number;
  name: string;
  titleId: number;
  personId: number;
}

export interface User {
  handle: string;
  displayName: string;
  bio: string;
}

export interface Post {
  id: number;
  handle: string;
  caption: string; // free text, about 140 characters at most
  image: string; // path under /public
  tags: string[]; // tag keys, see tagKey()
  likes: number;
  createdAt: string; // ISO date
  rating: "general" | "mature";
}

export const titles: Title[] = [
  { id: 9001, type: "film", name: "Nosferatu", year: 1922 },
  { id: 9002, type: "film", name: "Metropolis", year: 1927 },
  { id: 9003, type: "film", name: "Night of the Living Dead", year: 1968 },
];

export const people: Person[] = [
  { id: 1001, name: "Max Schreck" },
  { id: 1002, name: "Gustav von Wangenheim" },
  { id: 1003, name: "Greta Schröder" },
  { id: 1004, name: "Brigitte Helm" },
  { id: 1005, name: "Gustav Fröhlich" },
  { id: 1006, name: "Alfred Abel" },
  { id: 1007, name: "Rudolf Klein-Rogge" },
  { id: 1008, name: "Duane Jones" },
  { id: 1009, name: "Judith O'Dea" },
  { id: 1010, name: "Karl Hardman" },
];

export const characters: Character[] = [
  { id: 3001, name: "Count Orlok", titleId: 9001, personId: 1001 },
  { id: 3002, name: "Hutter", titleId: 9001, personId: 1002 },
  { id: 3003, name: "Ellen", titleId: 9001, personId: 1003 },
  { id: 3004, name: "Maria", titleId: 9002, personId: 1004 },
  { id: 3005, name: "Freder", titleId: 9002, personId: 1005 },
  { id: 3006, name: "Joh Fredersen", titleId: 9002, personId: 1006 },
  { id: 3007, name: "Rotwang", titleId: 9002, personId: 1007 },
  { id: 3008, name: "Ben", titleId: 9003, personId: 1008 },
  { id: 3009, name: "Barbra", titleId: 9003, personId: 1009 },
  { id: 3010, name: "Harry Cooper", titleId: 9003, personId: 1010 },
];

export const users: User[] = [
  {
    handle: "nightshift",
    displayName: "Night Shift",
    bio: "Collects frames that look like my Mondays.",
  },
  {
    handle: "reelmoth",
    displayName: "Reel Moth",
    bio: "Silent films, loud captions.",
  },
  {
    handle: "grainyfan",
    displayName: "Grainy Fan",
    bio: "If it's black and white, I'm in.",
  },
];

/** Posts are listed newest first, like the real feed. */
export const posts: Post[] = [
  {
    id: 6,
    handle: "grainyfan",
    caption: "Me being pulled into one more meeting that could have been an email.",
    image: "/frames/notld-barbra.jpg",
    tags: ["film:9003", "person:1009", "character:3009"],
    likes: 41,
    createdAt: "2026-11-28T20:15:00Z",
    rating: "general",
  },
  {
    id: 5,
    handle: "nightshift",
    caption: "Ben, who just wanted a quiet weekend at the farmhouse.",
    image: "/frames/notld-ben.jpg",
    tags: ["film:9003", "person:1008", "character:3008"],
    likes: 87,
    createdAt: "2026-11-27T18:40:00Z",
    rating: "general",
  },
  {
    id: 4,
    handle: "reelmoth",
    caption: "Monday morning, 8:59, and the clock hands are not on my side.",
    image: "/frames/metropolis-freder.jpg",
    tags: ["film:9002", "person:1005", "character:3005"],
    likes: 63,
    createdAt: "2026-11-26T08:59:00Z",
    rating: "general",
  },
  {
    id: 3,
    handle: "nightshift",
    caption: "Software update available. Please do not turn me off.",
    image: "/frames/metropolis-maria.jpg",
    tags: ["film:9002", "person:1004", "character:3004"],
    likes: 120,
    createdAt: "2026-11-25T22:05:00Z",
    rating: "general",
  },
  {
    id: 2,
    handle: "reelmoth",
    caption: "Hutter finding out the contract has no cancellation clause.",
    image: "/frames/nosferatu-hutter.jpg",
    tags: ["film:9001", "person:1002", "character:3002"],
    likes: 54,
    createdAt: "2026-11-24T19:30:00Z",
    rating: "general",
  },
  {
    id: 1,
    handle: "grainyfan",
    caption: "Me checking if the group chat is still going at 3 a.m.",
    image: "/frames/nosferatu-stairs.jpg",
    tags: ["film:9001", "person:1001", "character:3001"],
    likes: 212,
    createdAt: "2026-11-23T03:00:00Z",
    rating: "general",
  },
];

/* ------------------------------ helpers ------------------------------ */

export function tagKey(type: TagType, id: number): string {
  return `${type}:${id}`;
}

export interface ResolvedTag {
  key: string;
  type: TagType;
  id: number;
  name: string;
  badge?: string;
}

/** Turn a tag key like "person:1001" into a displayable tag. */
export function resolveTag(key: string): ResolvedTag | undefined {
  const [type, rawId] = key.split(":");
  const id = Number(rawId);

  if (type === "film" || type === "tv") {
    const t = titles.find((x) => x.id === id && x.type === type);
    return t
      ? { key, type, id, name: `${t.name} (${t.year})`, badge: type === "tv" ? "TV" : "Film" }
      : undefined;
  }
  if (type === "person") {
    const p = people.find((x) => x.id === id);
    return p ? { key, type, id, name: p.name } : undefined;
  }
  if (type === "character") {
    const c = characters.find((x) => x.id === id);
    return c ? { key, type, id, name: c.name } : undefined;
  }
  return undefined;
}

/** Cast of one title: the only people and characters allowed as its tags. */
export function castOf(titleId: number): {
  people: Person[];
  characters: Character[];
} {
  const chars = characters.filter((c) => c.titleId === titleId);
  const personIds = new Set(chars.map((c) => c.personId));
  return {
    people: people.filter((p) => personIds.has(p.id)),
    characters: chars,
  };
}

export function postsByHandle(handle: string): Post[] {
  return posts.filter((p) => p.handle === handle);
}