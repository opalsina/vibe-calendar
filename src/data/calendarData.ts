export type EntryType = "character" | "event";
export type Category = "fiction" | "nonfiction" | "both";
export type Genre = "fantasy" | "scifi" | "history";

export interface CalendarEntry {
  id: string;
  name: string;
  type: EntryType;
  category: Category;
  genre: Genre;
  month: number; // 1-12
  day: number;
  description: string;
  stats: { label: string; value: number }[];
  image?: string;
  gif?: string;
  funFacts?: string[];
}

export const calendarEntries: CalendarEntry[] = [
  // Fiction characters
  {
    id: "f1",
    name: "Aragorn",
    type: "character",
    category: "fiction",
    genre: "fantasy",
    month: 3,
    day: 1,
    description: "Heir of Isildur, King of Gondor and Arnor. Raised in Rivendell under the name Estel, he led the Fellowship and reclaimed his birthright.",
    stats: [
      { label: "Strength", value: 88 },
      { label: "Wisdom", value: 75 },
      { label: "Charisma", value: 82 },
    ],
    funFacts: [
      "His true name, Elessar, means 'Elfstone' in Quenya.",
      "He wandered Middle-earth for decades under the alias 'Strider' before claiming his throne.",
    ],
  },
  {
    id: "f2",
    name: "Sherlock Holmes",
    type: "character",
    category: "fiction",
    genre: "fantasy",
    month: 1,
    day: 6,
    description: "The world's only consulting detective. Residing at 221B Baker Street, his powers of deduction are unmatched in all of London.",
    stats: [
      { label: "Intellect", value: 97 },
      { label: "Combat", value: 62 },
      { label: "Social", value: 35 },
    ],
    funFacts: [
      "Conan Doyle killed off Holmes in 1893 but public outcry forced him to bring the detective back.",
      "Holmes is the most portrayed literary character in film and TV history.",
    ],
  },
  {
    id: "f3",
    name: "Battle of Helm's Deep",
    type: "event",
    category: "fiction",
    genre: "fantasy",
    month: 3,
    day: 3,
    description: "The desperate defense of the Hornburg against Saruman's army of Uruk-hai. A turning point in the War of the Ring.",
    stats: [
      { label: "Scale", value: 95 },
      { label: "Impact", value: 88 },
      { label: "Drama", value: 99 },
    ],
    funFacts: [
      "In the books, the battle lasted an entire night from dusk until dawn.",
      "Peter Jackson's film version took four months of night shoots to complete.",
    ],
  },
  {
    id: "f4",
    name: "Gandalf",
    type: "character",
    category: "fiction",
    genre: "fantasy",
    month: 1,
    day: 15,
    description: "Wizard of the Istari order, bearer of Narya. Known as Mithrandir to the Elves and the Grey Pilgrim to Men.",
    stats: [
      { label: "Power", value: 95 },
      { label: "Wisdom", value: 98 },
      { label: "Charisma", value: 80 },
    ],
    funFacts: [
      "Gandalf is over 2,000 years old in Middle-earth, but his true spirit is timeless as a Maia.",
      "He is one of only three beings to have wielded an Elven Ring of Power.",
    ],
  },
  {
    id: "f5",
    name: "The Red Wedding",
    type: "event",
    category: "fiction",
    genre: "fantasy",
    month: 6,
    day: 12,
    description: "A massacre orchestrated by Walder Frey during the wedding feast of Edmure Tully. One of the most shocking betrayals in Westeros.",
    stats: [
      { label: "Scale", value: 70 },
      { label: "Impact", value: 99 },
      { label: "Drama", value: 100 },
    ],
    funFacts: [
      "George R.R. Martin planned the Red Wedding from the very beginning of the series.",
      "The phrase 'The Lannisters send their regards' became one of the most iconic lines in fantasy fiction.",
    ],
  },
  {
    id: "f6",
    name: "Luke Skywalker",
    type: "character",
    category: "fiction",
    genre: "scifi",
    month: 5,
    day: 4,
    description: "A Jedi Knight from Tatooine who played a pivotal role in the fall of the Galactic Empire. Son of Anakin Skywalker, trained by Obi-Wan Kenobi and Yoda.",
    stats: [
      { label: "Force", value: 92 },
      { label: "Combat", value: 85 },
      { label: "Charisma", value: 78 },
    ],
    image: "/assets/luke-skywalker.png",
    funFacts: [
      "Mark Hamill originally auditioned for the role of Han Solo, not Luke.",
      "Luke's original surname in early drafts was 'Starkiller'.",
    ],
  },
  {
    id: "f7",
    name: "Harry Potter",
    type: "character",
    category: "fiction",
    genre: "fantasy",
    month: 7,
    day: 31,
    description: "The Boy Who Lived. A wizard who defeated Lord Voldemort and a key member of Dumbledore's Army.",
    stats: [
      { label: "Magic", value: 88 },
      { label: "Bravery", value: 95 },
      { label: "Luck", value: 99 },
    ],
    image: "/assets/harry-potter.png",
    funFacts: [
      "J.K. Rowling and Harry Potter share the same birthday.",
      "The lightning bolt scar was originally placed on the side of his forehead in the books.",
    ],
  },
  {
    id: "f8",
    name: "Tony Stark (Iron Man)",
    type: "character",
    category: "fiction",
    genre: "scifi",
    month: 5,
    day: 29,
    description: "Genius, billionaire, playboy, philanthropist. Creator of the Iron Man armor and founding member of the Avengers.",
    stats: [
      { label: "Intellect", value: 98 },
      { label: "Tech", value: 100 },
      { label: "Ego", value: 95 },
    ],
    image: "/assets/iron-man.png",
    funFacts: [
      "Tony Stark was based on the real-life eccentric Howard Hughes.",
      "In the comics, Tony Stark actually becomes the Secretary of Defense at one point.",
    ],
  },
  {
    id: "f9",
    name: "The Battle of Hogwarts",
    type: "event",
    category: "fiction",
    genre: "fantasy",
    month: 5,
    day: 2,
    description: "The final conflict of the Second Wizarding War, resulting in the permanent defeat of Lord Voldemort.",
    stats: [
      { label: "Intensity", value: 100 },
      { label: "Magic", value: 95 },
      { label: "Casualties", value: 80 },
    ],
    image: "/assets/battle-hogwarts.png",
    funFacts: [
      "The battle actually took place in 1998, according to the series' timeline.",
      "Voldemort was 71 years old when he died during this battle.",
    ],
  },
  {
    id: "f10",
    name: "Order 66 Issued",
    type: "event",
    category: "fiction",
    genre: "scifi",
    month: 5,
    day: 19,
    description: "The execution of the Jedi Order by Clone Troopers, marking the rise of the Galactic Empire.",
    stats: [
      { label: "Tragedy", value: 100 },
      { label: "Deception", value: 98 },
      { label: "Impact", value: 100 },
    ],
    image: "/assets/order-66.png",
    funFacts: [
      "Order 66 was one of 150 contingency orders programmed into the clones.",
      "The day chosen (May 19) is a nod to the release date of Revenge of the Sith.",
    ],
  },
  {
    id: "f11",
    name: "Bilbo Baggins",
    type: "character",
    category: "fiction",
    genre: "fantasy",
    month: 9,
    day: 22,
    description: "The hobbit who found the One Ring and went on a grand adventure to the Lonely Mountain.",
    stats: [
      { label: "Stealth", value: 90 },
      { label: "Wisdom", value: 85 },
      { label: "Resistance", value: 95 },
    ],
    image: "/assets/bilbo.png",
    funFacts: [
      "Bilbo and Frodo share the exact same birthday.",
      "In the books, Bilbo was 50 years old when he started his journey in The Hobbit.",
    ],
  },
  {
    id: "f12",
    name: "Master Chief (John-117)",
    type: "character",
    category: "fiction",
    genre: "scifi",
    month: 3,
    day: 7,
    description: "A Spartan-II supersoldier and the savior of humanity during the Human-Covenant War.",
    stats: [
      { label: "Combat", value: 99 },
      { label: "Luck", value: 100 },
      { label: "Armor", value: 90 },
    ],
    image: "/assets/master-chief.png",
    funFacts: [
      "His face is never fully revealed in the main Halo game series.",
      "The voice actor, Steve Downes, was a Chicago radio DJ when he got the role.",
    ],
  },
  {
    id: "f13",
    name: "The Snap (Thanos)",
    type: "event",
    category: "fiction",
    genre: "scifi",
    month: 4,
    day: 27,
    description: "The moment Thanos wiped out half of all life in the universe using the Infinity Stones.",
    stats: [
      { label: "Impact", value: 100 },
      { label: "Power", value: 100 },
      { label: "Chaos", value: 90 },
    ],
    image: "/assets/snap.png",
    funFacts: [
      "The Snap is officially referred to as 'The Decimation' in the MCU lore.",
      "The sound of the snap was a layer of multiple sounds, including a crackling fireplace.",
    ],
  },
  {
    id: "f14",
    name: "Batman (Bruce Wayne)",
    type: "character",
    category: "fiction",
    genre: "scifi",
    month: 2,
    day: 19,
    description: "The Dark Knight of Gotham City. A billionaire who fights crime using his intellect and high-tech gadgets.",
    stats: [
      { label: "Fear", value: 95 },
      { label: "Strategy", value: 100 },
      { label: "Gadgets", value: 92 },
    ],
    image: "/assets/batman.png",
    funFacts: [
      "Batman's birthday is often celebrated on February 19th in modern DC continuity.",
      "In early comics, Batman actually used guns and killed criminals.",
    ],
  },
  {
    id: "f15",
    name: "Spider-Man (Peter Parker)",
    type: "character",
    category: "fiction",
    genre: "scifi",
    month: 8,
    day: 10,
    description: "Your friendly neighborhood Spider-Man. A high schooler bit by a radioactive spider.",
    stats: [
      { label: "Agility", value: 98 },
      { label: "Humor", value: 95 },
      { label: "Responsibility", value: 100 },
    ],
    image: "/assets/spiderman.png",
    funFacts: [
      "August 10th marks the anniversary of Spider-Man's first appearance in Amazing Fantasy #15.",
      "Peter Parker's middle name is Benjamin, named after his Uncle Ben.",
    ],
  },
  {
    id: "f16",
    name: "The Great War (Fallout)",
    type: "event",
    category: "fiction",
    genre: "scifi",
    month: 10,
    day: 23,
    description: "The nuclear exchange between the US and China that lasted only two hours but ended the world.",
    stats: [
      { label: "Radiation", value: 100 },
      { label: "Destruction", value: 100 },
      { label: "Legacy", value: 95 },
    ],
    image: "/assets/fallout-war.png",
    funFacts: [
      "Every Fallout game starts or references the exact time the bombs fell: 9:47 AM.",
      "The bombs were dropped on October 23, 2077.",
    ],
  },

  // Non-fiction
  {
    id: "nf1",
    name: "Leonardo da Vinci",
    type: "character",
    category: "nonfiction",
    genre: "history",
    month: 4,
    day: 15,
    description: "Renaissance polymath — painter, sculptor, architect, inventor, and scientist. Creator of the Mona Lisa and The Last Supper.",
    stats: [
      { label: "Genius", value: 99 },
      { label: "Artistry", value: 98 },
      { label: "Legacy", value: 95 },
    ],
    funFacts: [
      "Da Vinci wrote his notes in mirror script — right to left — possibly to keep them secret.",
      "He designed a rudimentary helicopter and tank over 400 years before they were built.",
    ],
  },
  {
    id: "nf2",
    name: "Moon Landing",
    type: "event",
    category: "nonfiction",
    genre: "history",
    month: 7,
    day: 20,
    description: "Apollo 11 landed on the Moon on July 20, 1969. Neil Armstrong became the first human to walk on the lunar surface.",
    stats: [
      { label: "Scale", value: 100 },
      { label: "Impact", value: 99 },
      { label: "Legacy", value: 97 },
    ],
    funFacts: [
      "Armstrong's first step was with his left foot.",
      "The Apollo 11 computer had less processing power than a modern calculator.",
    ],
  },
  {
    id: "nf3",
    name: "Nikola Tesla",
    type: "character",
    category: "nonfiction",
    genre: "history",
    month: 7,
    day: 10,
    description: "Serbian-American inventor and electrical engineer. Pioneer of alternating current and visionary of wireless energy transmission.",
    stats: [
      { label: "Genius", value: 97 },
      { label: "Influence", value: 85 },
      { label: "Legacy", value: 90 },
    ],
    funFacts: [
      "Tesla could visualize entire inventions in his mind before building them.",
      "He once lit 200 lamps wirelessly from 25 miles away to demonstrate AC power.",
    ],
  },
  {
    id: "nf4",
    name: "Cleopatra",
    type: "character",
    category: "nonfiction",
    genre: "history",
    month: 1,
    day: 1,
    description: "Last active ruler of the Ptolemaic Kingdom of Egypt. A diplomat, naval commander, linguist, and one of history's most iconic leaders.",
    stats: [
      { label: "Influence", value: 92 },
      { label: "Intellect", value: 88 },
      { label: "Legacy", value: 95 },
    ],
    funFacts: [
      "Cleopatra spoke at least nine languages and was the first Ptolemaic ruler to learn Egyptian.",
      "She was closer in time to the Moon landing than to the building of the Great Pyramid.",
    ],
  },
  {
    id: "nf5",
    name: "Fall of Constantinople",
    type: "event",
    category: "nonfiction",
    genre: "history",
    month: 5,
    day: 29,
    description: "The capture of the Byzantine capital by the Ottoman Empire in 1453, marking the end of the Roman Empire and reshaping the world.",
    stats: [
      { label: "Scale", value: 95 },
      { label: "Impact", value: 100 },
      { label: "Legacy", value: 98 },
    ],
    funFacts: [
      "The Ottoman cannons were so massive they could only fire seven times a day.",
      "The fall ended 1,100 years of Roman imperial rule in the East.",
    ],
  },
];
