import lukeCardviewGif from "@/assets/luke-cardview.gif";
import titanicGif from "@/assets/titanic.gif";
import titanicIcon from "@/assets/titanic-icon.png";
import aragornGif from "@/assets/aragorn.gif";
import davinciGif from "@/assets/davinci.gif";
import gokuGif from "@/assets/goku.gif";
import batmanGif from "@/assets/batman.gif";
import chernobylGif from "@/assets/chernobyl.gif";
import simoHayhaGif from "@/assets/simo-hayha.gif";
import johnCenaGif from "@/assets/john-cena.gif";
import vangoghGif from "@/assets/vangogh.gif";
import einsteinGif from "@/assets/einstein.gif";
import gagarinGif from "@/assets/gagarin.gif";
import dobbyGif from "@/assets/dobby.gif";
import katnissGif from "@/assets/katniss.gif";
import elizabethGif from "@/assets/elizabeth.gif";
import mehrunesDagonGif from "@/assets/mehrunes-dagon.gif";
import stalinGif from "@/assets/stalin.gif";
import johnWickGif from "@/assets/john-wick.gif";
import juliusCaesarGif from "@/assets/julius-caesar.gif";
import juliusCaesarThumb from "@/assets/julius-caesar-thumb.jpg";
import kratosGif from "@/assets/kratos.gif";
import steveJobsGif from "@/assets/steve-jobs.gif";
import darthVaderGif from "@/assets/darth-vader.gif";
import darthVaderThumb from "@/assets/darth-vader-thumb.jpg";
import vainamoinenGif from "@/assets/vainamoinen.gif";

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
  year: number;
  description: string;
  stats: { label: string; value: number }[];
  image?: string;
  gif?: string;
  pixelArtType?: string;
  funFacts?: string[];
  legendary?: boolean;
  cardBg?: string;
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
    year: 2931,
    description:
      "Heir of Isildur, King of Gondor and Arnor. Raised in Rivendell under the name Estel, he led the Fellowship and reclaimed his birthright.",
    stats: [
      { label: "Strength", value: 88 },
      { label: "Wisdom", value: 75 },
      { label: "Charisma", value: 82 },
    ],
    image: "/assets/aragorn-icon.jpg",
    gif: aragornGif,
    legendary: true,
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
    year: 1854,
    description:
      "The world's only consulting detective. Residing at 221B Baker Street, his powers of deduction are unmatched in all of London.",
    stats: [
      { label: "Intellect", value: 97 },
      { label: "Combat", value: 62 },
      { label: "Social", value: 35 },
    ],
    pixelArtType: "sherlock",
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
    year: 3019,
    description:
      "The desperate defense of the Hornburg against Saruman's army of Uruk-hai. A turning point in the War of the Ring.",
    stats: [
      { label: "Scale", value: 95 },
      { label: "Impact", value: 88 },
      { label: "Drama", value: 99 },
    ],
    pixelArtType: "helmsdeep",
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
    year: 1000,
    description:
      "Wizard of the Istari order, bearer of Narya. Known as Mithrandir to the Elves and the Grey Pilgrim to Men.",
    stats: [
      { label: "Power", value: 95 },
      { label: "Wisdom", value: 98 },
      { label: "Charisma", value: 80 },
    ],
    pixelArtType: "gandalf",
    legendary: true,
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
    year: 299,
    description:
      "A massacre orchestrated by Walder Frey during the wedding feast of Edmure Tully. One of the most shocking betrayals in Westeros.",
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
    year: 19,
    description:
      "A Jedi Knight from Tatooine who played a pivotal role in the fall of the Galactic Empire. Son of Anakin Skywalker, trained by Obi-Wan Kenobi and Yoda.",
    stats: [
      { label: "Force", value: 92 },
      { label: "Combat", value: 85 },
      { label: "Charisma", value: 78 },
    ],
    image: "/assets/luke-skywalker-icon.jpg",
    gif: lukeCardviewGif,
    legendary: true,
    funFacts: [
      "Mark Hamill originally auditioned for the role of Han Solo, not Luke.",
      "Luke's original surname in early drafts was 'Starkiller'.",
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
    year: 1452,
    description:
      "Renaissance polymath — painter, sculptor, architect, inventor, and scientist. Creator of the Mona Lisa and The Last Supper.",
    stats: [
      { label: "Genius", value: 99 },
      { label: "Artistry", value: 98 },
      { label: "Legacy", value: 95 },
    ],
    funFacts: [
      "Da Vinci wrote his notes in mirror script — right to left — possibly to keep them secret.",
      "He designed a rudimentary helicopter and tank over 400 years before they were built.",
    ],
    image: "/assets/davinci-icon.jpg",
    gif: davinciGif,
  },
  {
    id: "nf2",
    name: "Moon Landing",
    type: "event",
    category: "nonfiction",
    genre: "history",
    month: 7,
    day: 20,
    year: 1969,
    description:
      "Apollo 11 landed on the Moon on July 20, 1969. Neil Armstrong became the first human to walk on the lunar surface.",
    stats: [
      { label: "Scale", value: 100 },
      { label: "Impact", value: 99 },
      { label: "Legacy", value: 97 },
    ],
    pixelArtType: "astronaut",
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
    year: 1856,
    description:
      "Serbian-American inventor and electrical engineer. Pioneer of alternating current and visionary of wireless energy transmission.",
    stats: [
      { label: "Genius", value: 97 },
      { label: "Influence", value: 85 },
      { label: "Legacy", value: 90 },
    ],
    pixelArtType: "tesla",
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
    year: -69,
    description:
      "Last active ruler of the Ptolemaic Kingdom of Egypt. A diplomat, naval commander, linguist, and one of history's most iconic leaders.",
    stats: [
      { label: "Influence", value: 92 },
      { label: "Intellect", value: 88 },
      { label: "Legacy", value: 95 },
    ],
    pixelArtType: "cleopatra",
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
    year: 1453,
    description:
      "The capture of the Byzantine capital by the Ottoman Empire in 1453, marking the end of the Roman Empire and reshaping the world.",
    stats: [
      { label: "Scale", value: 95 },
      { label: "Impact", value: 100 },
      { label: "Legacy", value: 98 },
    ],
    pixelArtType: "constantinople",
    funFacts: [
      "The Ottoman cannons were so massive they could only fire seven times a day.",
      "The fall ended 1,100 years of Roman imperial rule in the East.",
    ],
  },
  {
    id: "nf6",
    name: "Sinking of the Titanic",
    type: "event",
    category: "nonfiction",
    genre: "history",
    month: 4,
    day: 15,
    year: 1912,
    description:
      "RMS Titanic struck an iceberg on April 14, 1912 and sank in the early hours of April 15. Over 1,500 of the 2,224 passengers and crew perished, making it one of the deadliest maritime disasters in history.",
    stats: [
      { label: "Scale", value: 92 },
      { label: "Impact", value: 98 },
      { label: "Legacy", value: 100 },
    ],
    image: titanicIcon,
    gif: titanicGif,
    funFacts: [
      "The Titanic's band famously continued playing music as the ship sank to calm passengers.",
      "The wreck was not discovered until 1985, over 73 years after it sank, at a depth of 3,800 meters.",
    ],
  },
  {
    id: "f7",
    name: "Goku",
    type: "character",
    category: "fiction",
    genre: "fantasy",
    month: 4,
    day: 16,
    year: 737,
    description:
      "Saiyan warrior raised on Earth, protector of the universe. Known for his insatiable appetite for fighting and food, Goku has saved Earth and beyond countless times.",
    stats: [
      { label: "Power", value: 100 },
      { label: "Speed", value: 95 },
      { label: "Spirit", value: 90 },
    ],
    image: "/assets/goku-icon.jpg",
    gif: gokuGif,
    funFacts: [
      "Goku's Saiyan name is Kakarot, given to him before he was sent to Earth as a baby.",
      "Akira Toriyama based Goku on Sun Wukong, the Monkey King from the Chinese novel Journey to the West.",
    ],
  },
  {
    id: "f8",
    name: "Bruce Wayne (Batman)",
    type: "character",
    category: "fiction",
    genre: "scifi",
    month: 4,
    day: 7,
    year: 1939,
    description:
      "The Dark Knight of Gotham City. Billionaire philanthropist by day, masked vigilante by night. Armed with intellect, martial arts mastery, and an arsenal of gadgets.",
    stats: [
      { label: "Intellect", value: 96 },
      { label: "Combat", value: 94 },
      { label: "Stealth", value: 92 },
    ],
    image: "/assets/batman-icon.jpg",
    gif: batmanGif,
    funFacts: [
      "Batman first appeared in Detective Comics #27 in May 1939, created by Bob Kane and Bill Finger.",
      "Bruce Wayne's fortune is estimated at over $9 billion, making him one of the richest fictional characters.",
    ],
  },
  {
    id: "nf7",
    name: "Chernobyl Disaster",
    type: "event",
    category: "nonfiction",
    genre: "history",
    month: 4,
    day: 26,
    year: 1986,
    description:
      "The worst nuclear power plant disaster in history occurred at the Chernobyl Nuclear Power Plant in the Ukrainian SSR. Reactor No. 4 exploded during a safety test, releasing massive amounts of radioactive contamination across Europe.",
    stats: [
      { label: "Scale", value: 98 },
      { label: "Impact", value: 100 },
      { label: "Legacy", value: 97 },
    ],
    image: "/assets/chernobyl-icon.jpg",
    gif: chernobylGif,
    funFacts: [
      "The Chernobyl Exclusion Zone has become an unexpected wildlife sanctuary, with wolves, wild horses, and other animals thriving in the absence of humans.",
      "The 'Elephant's Foot' — a mass of molten radioactive material — was so lethal that 30 seconds of exposure would be fatal.",
    ],
  },
  {
    id: "nf8",
    name: "Simo Häyhä",
    type: "character",
    category: "nonfiction",
    genre: "history",
    month: 4,
    day: 1,
    year: 2002,
    description:
      "Finnish sniper known as 'White Death', credited with over 500 kills during the Winter War (1939–1940). The deadliest sniper in recorded history, he operated in temperatures as low as -40°C.",
    stats: [
      { label: "Accuracy", value: 100 },
      { label: "Stealth", value: 98 },
      { label: "Legacy", value: 95 },
    ],
    image: "/assets/simo-hayha-icon.jpg",
    gif: simoHayhaGif,
    funFacts: [
      "Häyhä used iron sights instead of a telescopic sight to present a smaller target and avoid lens glare.",
      "He survived being shot in the jaw by an explosive bullet and lived to the age of 96.",
    ],
  },
  {
    id: "nf9",
    name: "John Cena",
    type: "character",
    category: "nonfiction",
    genre: "history",
    month: 4,
    day: 23,
    year: 1977,
    description:
      "American professional wrestler, actor, and television presenter. A 16-time world champion in WWE, he is widely regarded as one of the greatest professional wrestlers of all time.",
    stats: [
      { label: "Strength", value: 95 },
      { label: "Charisma", value: 98 },
      { label: "Legacy", value: 92 },
    ],
    image: "/assets/john-cena-icon.jpg",
    gif: johnCenaGif,
    funFacts: [
      "John Cena holds the record for granting the most wishes for the Make-A-Wish Foundation — over 650.",
      "His catchphrase 'You can't see me' became one of the most iconic memes in internet history.",
    ],
  },
  {
    id: "nf10",
    name: "Vincent van Gogh",
    type: "character",
    category: "nonfiction",
    genre: "history",
    month: 3,
    day: 30,
    year: 1853,
    description:
      "Dutch Post-Impressionist painter whose work had a far-reaching influence on 20th-century art. Despite struggling with mental illness and poverty, he created over 2,100 artworks in just over a decade.",
    stats: [
      { label: "Artistry", value: 99 },
      { label: "Influence", value: 96 },
      { label: "Legacy", value: 100 },
    ],
    image: "/assets/vangogh-icon.jpg",
    gif: vangoghGif,
    funFacts: [
      "Van Gogh sold only one painting during his lifetime — 'The Red Vineyard' — for 400 francs.",
      "He created his most famous work, 'The Starry Night', while staying at a psychiatric asylum in Saint-Rémy-de-Provence.",
    ],
  },
  {
    id: "nf11",
    name: "Albert Einstein",
    type: "character",
    category: "nonfiction",
    genre: "history",
    month: 3,
    day: 14,
    year: 1879,
    description:
      "German-born theoretical physicist, widely regarded as one of the greatest scientists of all time. Developer of the theory of relativity and contributor to quantum mechanics. His birthday, March 14, is also celebrated as Pi Day (3.14).",
    stats: [
      { label: "Genius", value: 100 },
      { label: "Influence", value: 99 },
      { label: "Legacy", value: 100 },
    ],
    image: "/assets/einstein-icon.jpg",
    gif: einsteinGif,
    funFacts: [
      "Einstein's brain was removed during his autopsy and studied for decades — it had an unusually large parietal lobe.",
      "He renounced his German citizenship at age 17 to avoid military service and was stateless for five years.",
    ],
  },
  {
    id: "nf12",
    name: "Yuri Gagarin — First Human in Space",
    type: "event",
    category: "nonfiction",
    genre: "history",
    month: 4,
    day: 12,
    year: 1961,
    description:
      "Soviet cosmonaut Yuri Gagarin became the first human to journey into outer space on April 12, 1961, completing one orbit of Earth aboard the Vostok 1 spacecraft in 108 minutes.",
    stats: [
      { label: "Scale", value: 100 },
      { label: "Impact", value: 99 },
      { label: "Legacy", value: 98 },
    ],
    image: "/assets/gagarin-icon.jpg",
    gif: gagarinGif,
    funFacts: [
      "Gagarin ejected from the capsule at 7 km altitude and parachuted to the ground separately — a fact the Soviets concealed for years.",
      "His famous words 'Poyekhali!' ('Let's go!') became one of the most iconic phrases in space exploration history.",
    ],
  },
  {
    id: "f9",
    name: "Escape from Malfoy Manor",
    type: "event",
    category: "fiction",
    genre: "fantasy",
    month: 4,
    day: 28,
    year: 1998,
    description:
      "Harry Potter, Ron, and Hermione escape from Malfoy Manor with the help of Dobby the house-elf. Dobby sacrifices his life in the rescue, but the trio gains crucial clues about the remaining Horcruxes.",
    stats: [
      { label: "Drama", value: 98 },
      { label: "Impact", value: 95 },
      { label: "Scale", value: 75 },
    ],
    image: "/assets/dobby-icon.jpg",
    gif: dobbyGif,
    funFacts: [
      "Dobby's last words — 'Such a beautiful place, to be with friends' — became one of the most emotional moments in the entire series.",
      "J.K. Rowling has said she cried while writing Dobby's death scene.",
    ],
  },
  {
    id: "f10",
    name: "The Reaping — Katniss Everdeen",
    type: "event",
    category: "fiction",
    genre: "scifi",
    month: 3,
    day: 15,
    year: 74,
    description:
      "In the dystopian nation of Panem, the annual Reaping selects tributes for the Hunger Games. Katniss Everdeen volunteers in place of her sister Prim, setting in motion a revolution that will change the world forever.",
    stats: [
      { label: "Drama", value: 96 },
      { label: "Impact", value: 94 },
      { label: "Scale", value: 88 },
    ],
    image: "/assets/katniss-icon.jpg",
    gif: katnissGif,
    funFacts: [
      "Suzanne Collins was inspired by channel-surfing between reality TV and Iraq War coverage.",
      "Katniss is named after an edible aquatic plant, also known as arrowhead — fitting for an archer.",
    ],
  },
  {
    id: "nf13",
    name: "Queen Elizabeth II",
    type: "character",
    category: "nonfiction",
    genre: "history",
    month: 4,
    day: 21,
    year: 1926,
    description:
      "Queen Elizabeth II was the longest-reigning female monarch in British history, serving as Queen of the United Kingdom and other Commonwealth realms for over 70 years, from 1952 until her death in 2022.",
    stats: [
      { label: "Influence", value: 97 },
      { label: "Legacy", value: 99 },
      { label: "Charisma", value: 88 },
    ],
    image: "/assets/elizabeth-icon.jpg",
    gif: elizabethGif,
    funFacts: [
      "Elizabeth II was a trained mechanic and military truck driver during World War II.",
      "She owned over 30 corgis during her lifetime and helped create the 'dorgi' breed by crossing a corgi with a dachshund.",
    ],
  },
  {
    id: "f11",
    name: "Destruction of Senchal",
    type: "event",
    category: "fiction",
    genre: "fantasy",
    month: 3,
    day: 25,
    year: 2920,
    description:
      "On the 25th of First Seed, 1E 2920, the Sea Lord unleashed devastation upon the city of Senchal in Elsweyr — one of the greatest tragedies in Tamrielic history before the dawn of the Second Era. In Tamriel, March is known as First Seed, a month of growth shadowed by dark memories.",
    stats: [
      { label: "Scale", value: 94 },
      { label: "Impact", value: 92 },
      { label: "Drama", value: 90 },
    ],
    image: "/assets/mehrunes-dagon-icon.jpg",
    gif: mehrunesDagonGif,
    funFacts: [
      "First Seed is the third month of the Tamrielic calendar and marks the beginning of spring across most provinces.",
      "The events of 1E 2920 are chronicled in the in-game book series '2920, The Last Year of the First Era'.",
    ],
  },
  {
    id: "nf14",
    name: "Death of Joseph Stalin",
    type: "event",
    category: "nonfiction",
    genre: "history",
    month: 3,
    day: 5,
    year: 1953,
    description:
      "Joseph Stalin, the long-reigning leader of the Soviet Union, died on March 5, 1953. His rule saw rapid industrialization but also mass repression, the Gulag system, and millions of deaths through famine and political purges.",
    stats: [
      { label: "Scale", value: 98 },
      { label: "Impact", value: 100 },
      { label: "Legacy", value: 95 },
    ],
    image: "/assets/stalin-icon.jpg",
    gif: stalinGif,
    funFacts: [
      "Stalin's inner circle was reportedly too afraid to call a doctor when he suffered his fatal stroke, delaying medical aid for hours.",
      "His real surname was Jughashvili — 'Stalin' means 'Man of Steel' in Russian, a name he adopted as a revolutionary.",
    ],
  },
  {
    id: "f12",
    name: "John Wick's Return",
    type: "event",
    category: "fiction",
    genre: "scifi",
    month: 3,
    day: 16,
    year: 2014,
    description:
      "After the murder of his puppy — a final gift from his late wife — retired hitman John Wick returns to the criminal underworld. His path of vengeance takes him from New York to Rome, breaking the sacred rules of the Continental and igniting a war with the High Table.",
    stats: [
      { label: "Combat", value: 100 },
      { label: "Drama", value: 92 },
      { label: "Impact", value: 90 },
    ],
    image: "/assets/john-wick-icon.jpg",
    gif: johnWickGif,
    funFacts: [
      "Keanu Reeves performed approximately 90% of his own stunts in the John Wick films.",
      "The Continental Hotel was inspired by real-world members-only clubs and the concept of criminal safe havens in fiction.",
    ],
  },
  // Historical events
  {
    id: "h8",
    name: "Assassination of Julius Caesar",
    type: "event",
    category: "nonfiction",
    genre: "history",
    month: 3,
    day: 15,
    year: -44,
    description:
      "On the Ides of March, Roman dictator Julius Caesar was assassinated by a group of senators led by Brutus and Cassius in the Theatre of Pompey. The murder plunged Rome into a series of civil wars that ultimately ended the Roman Republic and gave rise to the Roman Empire.",
    stats: [
      { label: "Impact", value: 100 },
      { label: "Drama", value: 98 },
      { label: "Intrigue", value: 95 },
    ],
    gif: juliusCaesarGif,
    image: juliusCaesarThumb,
    legendary: true,
    funFacts: [
      "Caesar was stabbed 23 times, but a physician later determined only one wound was fatal.",
      "Shakespeare's famous line 'Et tu, Brute?' was likely never actually spoken — the historical account suggests Caesar said nothing, or possibly spoke in Greek.",
      "The assassination backfired politically: rather than restoring the Republic, it triggered civil wars that led to Augustus becoming the first Roman Emperor.",
    ],
  },
  {
    id: "f13",
    name: "Kratos — God of War",
    type: "character",
    category: "fiction",
    genre: "fantasy",
    month: 3,
    day: 22,
    year: 2005,
    description:
      "On this day the original God of War was released, introducing Kratos — a Spartan warrior bound by a blood oath to Ares. His brutal quest for vengeance against the Greek gods became one of gaming's most iconic stories, later evolving into a tale of fatherhood and redemption in Norse mythology.",
    stats: [
      { label: "Combat", value: 100 },
      { label: "Drama", value: 88 },
      { label: "Impact", value: 95 },
    ],
    image: "/assets/kratos-icon.jpg",
    gif: kratosGif,
    legendary: true,
    funFacts: [
      "Kratos' signature Blades of Chaos were inspired by the concept of weapons that could never be discarded — they are literally chained to his arms as a reminder of his servitude.",
      "The 2018 soft reboot shifted the setting from Greek to Norse mythology and introduced Kratos' son Atreus, transforming the series from pure action to an emotional father-son journey.",
      "Kratos has killed more gods than any other video game character in history, including Zeus, Poseidon, Hades, Baldur, and Thor.",
    ],
  },
  {
    id: "h9",
    name: "Founding of Apple",
    type: "event",
    category: "nonfiction",
    genre: "history",
    month: 4,
    day: 1,
    year: 1976,
    description:
      "Steve Jobs, Steve Wozniak, and Ronald Wayne founded Apple Computer Company in the Jobs family garage in Los Altos, California. What began as a small venture selling hand-built circuit boards would grow into the world's most valuable company, revolutionizing personal computing, music, phones, and tablets.",
    stats: [
      { label: "Impact", value: 100 },
      { label: "Innovation", value: 100 },
      { label: "Drama", value: 85 },
    ],
    image: "/assets/steve-jobs-icon.jpg",
    gif: steveJobsGif,
    funFacts: [
      "Ronald Wayne, the third co-founder, sold his 10% stake just 12 days later for $800. That share would be worth over $300 billion today.",
      "The Apple I was priced at $666.66 because Wozniak liked repeating digits — not for any sinister reason.",
      "Jobs and Wozniak funded their first batch of Apple I computers by selling Jobs' VW van and Wozniak's HP scientific calculator.",
    ],
  },
  {
    id: "f-vainamoinen",
    name: "Väinämöisen laulukisa",
    type: "event",
    category: "fiction",
    genre: "fantasy",
    month: 3,
    day: 18,
    year: 0,
    description:
      "Kalevalan tunnetuin kohtaus: vanha tietäjä Väinämöinen haastaa nuoren ja ylimielisen Joukahaisen laulukisaan. Väinämöinen laulaa niin mahtavasti, että Joukahainen vajoaa suohon ja joutuu lunnaaksi lupaamaan sisarensa Ainon.",
    stats: [
      { label: "Power", value: 95 },
      { label: "Wisdom", value: 99 },
      { label: "Drama", value: 90 },
    ],
    gif: vainamoinenGif,
    funFacts: [
      "Väinämöinen on ikivanha tietäjä, joka syntyi merestä ja kellui aalloilla 30 vuotta ennen rantautumistaan.",
      "Kalevala koostuu 22 795 säkeestä, jotka Elias Lönnrot kokosi suomalaisesta kansanrunoudesta.",
    ],
  },
  {
    id: "f-darthvader",
    name: "Darth Vader",
    type: "character",
    category: "fiction",
    genre: "scifi",
    month: 4,
    day: 25,
    year: -19,
    description:
      "Born as Anakin Skywalker on the desert planet of Tatooine, he was believed to be the Chosen One destined to bring balance to the Force. Seduced by the dark side and manipulated by Emperor Palpatine, he became Darth Vader — the most feared Sith Lord in the galaxy. His fall and eventual redemption remain one of the greatest sagas in fiction.",
    stats: [
      { label: "Power", value: 100 },
      { label: "Fear", value: 100 },
      { label: "Redemption", value: 100 },
    ],
    gif: darthVaderGif,
    image: darthVaderThumb,
    legendary: true,
    cardBg: "/assets/darth-vader-bg.jpg",
    funFacts: [
      "Darth Vader's iconic breathing sound was created by recording a scuba regulator.",
      "David Prowse, who wore the Vader suit, didn't know his lines would be dubbed over by James Earl Jones until the film premiered.",
      "The famous 'I am your father' line was kept secret — even Mark Hamill was only told moments before filming the scene.",
    ],
  },
];
