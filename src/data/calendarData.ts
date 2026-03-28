export type EntryType = "character" | "event";
export type Category = "fiction" | "nonfiction" | "both";

export interface CalendarEntry {
  id: string;
  name: string;
  type: EntryType;
  category: Category;
  month: number; // 1-12
  day: number;
  description: string;
  stats: { label: string; value: number }[];
  image?: string;
}

export const calendarEntries: CalendarEntry[] = [
  // Fiction characters
  {
    id: "f1",
    name: "Aragorn",
    type: "character",
    category: "fiction",
    month: 3,
    day: 1,
    description: "Heir of Isildur, King of Gondor and Arnor. Raised in Rivendell under the name Estel, he led the Fellowship and reclaimed his birthright.",
    stats: [
      { label: "Strength", value: 88 },
      { label: "Wisdom", value: 75 },
      { label: "Charisma", value: 82 },
    ],
  },
  {
    id: "f2",
    name: "Sherlock Holmes",
    type: "character",
    category: "fiction",
    month: 1,
    day: 6,
    description: "The world's only consulting detective. Residing at 221B Baker Street, his powers of deduction are unmatched in all of London.",
    stats: [
      { label: "Intellect", value: 97 },
      { label: "Combat", value: 62 },
      { label: "Social", value: 35 },
    ],
  },
  {
    id: "f3",
    name: "Battle of Helm's Deep",
    type: "event",
    category: "fiction",
    month: 3,
    day: 3,
    description: "The desperate defense of the Hornburg against Saruman's army of Uruk-hai. A turning point in the War of the Ring.",
    stats: [
      { label: "Scale", value: 95 },
      { label: "Impact", value: 88 },
      { label: "Drama", value: 99 },
    ],
  },
  {
    id: "f4",
    name: "Gandalf",
    type: "character",
    category: "fiction",
    month: 1,
    day: 15,
    description: "Wizard of the Istari order, bearer of Narya. Known as Mithrandir to the Elves and the Grey Pilgrim to Men.",
    stats: [
      { label: "Power", value: 95 },
      { label: "Wisdom", value: 98 },
      { label: "Charisma", value: 80 },
    ],
  },
  {
    id: "f5",
    name: "The Red Wedding",
    type: "event",
    category: "fiction",
    month: 6,
    day: 12,
    description: "A massacre orchestrated by Walder Frey during the wedding feast of Edmure Tully. One of the most shocking betrayals in Westeros.",
    stats: [
      { label: "Scale", value: 70 },
      { label: "Impact", value: 99 },
      { label: "Drama", value: 100 },
    ],
  },
  {
    id: "f6",
    name: "Luke Skywalker",
    type: "character",
    category: "fiction",
    month: 5,
    day: 4,
    description: "A Jedi Knight from Tatooine who played a pivotal role in the fall of the Galactic Empire. Son of Anakin Skywalker, trained by Obi-Wan Kenobi and Yoda.",
    stats: [
      { label: "Force", value: 92 },
      { label: "Combat", value: 85 },
      { label: "Charisma", value: 78 },
    ],
    image: "/assets/luke-skywalker.png",
  },
  // Non-fiction
  {
    id: "nf1",
    name: "Leonardo da Vinci",
    type: "character",
    category: "nonfiction",
    month: 4,
    day: 15,
    description: "Renaissance polymath — painter, sculptor, architect, inventor, and scientist. Creator of the Mona Lisa and The Last Supper.",
    stats: [
      { label: "Genius", value: 99 },
      { label: "Artistry", value: 98 },
      { label: "Legacy", value: 95 },
    ],
  },
  {
    id: "nf2",
    name: "Moon Landing",
    type: "event",
    category: "nonfiction",
    month: 7,
    day: 20,
    description: "Apollo 11 landed on the Moon on July 20, 1969. Neil Armstrong became the first human to walk on the lunar surface.",
    stats: [
      { label: "Scale", value: 100 },
      { label: "Impact", value: 99 },
      { label: "Legacy", value: 97 },
    ],
  },
  {
    id: "nf3",
    name: "Nikola Tesla",
    type: "character",
    category: "nonfiction",
    month: 7,
    day: 10,
    description: "Serbian-American inventor and electrical engineer. Pioneer of alternating current and visionary of wireless energy transmission.",
    stats: [
      { label: "Genius", value: 97 },
      { label: "Influence", value: 85 },
      { label: "Legacy", value: 90 },
    ],
  },
  {
    id: "nf4",
    name: "Cleopatra",
    type: "character",
    category: "nonfiction",
    month: 1,
    day: 1,
    description: "Last active ruler of the Ptolemaic Kingdom of Egypt. A diplomat, naval commander, linguist, and one of history's most iconic leaders.",
    stats: [
      { label: "Influence", value: 92 },
      { label: "Intellect", value: 88 },
      { label: "Legacy", value: 95 },
    ],
  },
  {
    id: "nf5",
    name: "Fall of Constantinople",
    type: "event",
    category: "nonfiction",
    month: 5,
    day: 29,
    description: "The capture of the Byzantine capital by the Ottoman Empire in 1453, marking the end of the Roman Empire and reshaping the world.",
    stats: [
      { label: "Scale", value: 95 },
      { label: "Impact", value: 100 },
      { label: "Legacy", value: 98 },
    ],
  },
];
