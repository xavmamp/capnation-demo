/**
 * Hand-written mock data for the Capnation demo.
 *
 * - All IDs are made up. Nothing here comes from TMDB or any other service.
 * - Posts use previews instead of film stills.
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
  favorites: string[];
}

export interface Post {
  id: number;
  handle: string;
  caption: string; // free text, about 140 characters at most
  tags: string[]; // tag keys, see tagKey()
  likes: number;
  createdAt: string; // ISO date
  rating: "general" | "mature";
}

export const titles: Title[] = [
  { id: 9001, type: "film", name: "Nosferatu", year: 1922 },
  { id: 9002, type: "film", name: "Metropolis", year: 1927 },
  { id: 9003, type: "film", name: "Night of the Living Dead", year: 1968 },
  { id: 9004, type: "film", name: "The Shining", year: 1980 },
  { id: 9005, type: "film", name: "Mad Max: Fury Road", year: 2015 },
  { id: 9006, type: "film", name: "Parasite", year: 2019 },
  { id: 9007, type: "film", name: "Get Out", year: 2017 },
  { id: 9008, type: "film", name: "Everything Everywhere All at Once", year: 2022 },
  { id: 9009, type: "film", name: "Dune", year: 2021 },
  { id: 9010, type: "film", name: "The Batman", year: 2022 },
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
  { id: 1011, name: "Jack Nicholson" },
  { id: 1012, name: "Shelley Duvall" },
  { id: 1013, name: "Danny Lloyd" },
  { id: 1014, name: "Tom Hardy" },
  { id: 1015, name: "Charlize Theron" },
  { id: 1016, name: "Nicholas Hoult" },
  { id: 1017, name: "Song Kang-ho" },
  { id: 1018, name: "Lee Sun-kyun" },
  { id: 1019, name: "Cho Yeo-jeong" },
  { id: 1020, name: "Daniel Kaluuya" },
  { id: 1021, name: "Michelle Yeoh" },
  { id: 1022, name: "Timothée Chalamet" },
  { id: 1023, name: "Robert Pattinson" },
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
  { id: 3011, name: "Jack Torrance", titleId: 9004, personId: 1011 },
  { id: 3012, name: "Wendy Torrance", titleId: 9004, personId: 1012 },
  { id: 3013, name: "Danny Torrance", titleId: 9004, personId: 1013 },
  { id: 3014, name: "Max Rockatansky", titleId: 9005, personId: 1014 },
  { id: 3015, name: "Furiosa", titleId: 9005, personId: 1015 },
  { id: 3016, name: "Nux", titleId: 9005, personId: 1016 },
  { id: 3017, name: "Ki-woo Kim", titleId: 9006, personId: 1017 },
  { id: 3018, name: "Ki-taek Kim", titleId: 9006, personId: 1018 },
  { id: 3019, name: "Yeon-kyo Park", titleId: 9006, personId: 1019 },
  { id: 3020, name: "Chris Washington", titleId: 9007, personId: 1020 },
  { id: 3021, name: "Evelyn Wang", titleId: 9008, personId: 1021 },
  { id: 3022, name: "Paul Atreides", titleId: 9009, personId: 1022 },
  { id: 3023, name: "Bruce Wayne", titleId: 9010, personId: 1023 },
];

export const users: User[] = [
  {
    handle: "nightshift",
    displayName: "Night Shift",
    bio: "Collects frames that look like my Mondays.",
    favorites: ["film:9004", "film:9001"],
  },
  {
    handle: "reelmoth",
    displayName: "Reel Moth",
    bio: "Silent films, loud captions.",
    favorites: ["film:9002", "film:9005"],
  },
  {
    handle: "grainyfan",
    displayName: "Grainy Fan",
    bio: "If it's black and white, I'm in.",
    favorites: ["film:9003", "film:9006"],
  },
];

/** Posts are listed newest first, like the real feed. */
export const posts: Post[] = [
  {
    id: 9,
    handle: "nightshift",
    caption: "Winter's isolation revealing what lurked beneath.",
    tags: ["film:9004", "person:1011", "character:3011"],
    likes: 156,
    createdAt: "2026-11-29T10:30:00Z",
    rating: "mature",
  },
  {
    id: 8,
    handle: "reelmoth",
    caption: "Refusing to give up, even in a wasteland.",
    tags: ["film:9005", "person:1015", "character:3015"],
    likes: 203,
    createdAt: "2026-11-29T05:15:00Z",
    rating: "general",
  },
  {
    id: 7,
    handle: "grainyfan",
    caption: "One line crosses everything. No going back.",
    tags: ["film:9006", "person:1017", "character:3017"],
    likes: 178,
    createdAt: "2026-11-28T22:45:00Z",
    rating: "mature",
  },
  {
    id: 6,
    handle: "grainyfan",
    caption: "Me being pulled into one more meeting that could have been an email.",
    tags: ["film:9003", "person:1009", "character:3009"],
    likes: 41,
    createdAt: "2026-11-28T20:15:00Z",
    rating: "general",
  },
  {
    id: 5,
    handle: "nightshift",
    caption: "Chris realizing this weekend visit is not what it seemed.",
    tags: ["film:9007", "person:1020", "character:3020"],
    likes: 87,
    createdAt: "2026-11-27T18:40:00Z",
    rating: "general",
  },
  {
    id: 4,
    handle: "reelmoth",
    caption: "Monday morning, 8:59, and the clock hands are not on my side.",
    tags: ["film:9002", "person:1005", "character:3005"],
    likes: 63,
    createdAt: "2026-11-26T08:59:00Z",
    rating: "general",
  },
  {
    id: 3,
    handle: "nightshift",
    caption: "Evelyn trying to finish her taxes across the multiverse.",
    tags: ["film:9008", "person:1021", "character:3021"],
    likes: 120,
    createdAt: "2026-11-25T22:05:00Z",
    rating: "general",
  },
  {
    id: 2,
    handle: "reelmoth",
    caption: "Paul finding out the desert has a few surprises.",
    tags: ["film:9009", "person:1022", "character:3022"],
    likes: 54,
    createdAt: "2026-11-24T19:30:00Z",
    rating: "general",
  },
  {
    id: 1,
    handle: "grainyfan",
    caption: "Bruce checking on Gotham after another long night.",
    tags: ["film:9010", "person:1023", "character:3023"],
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