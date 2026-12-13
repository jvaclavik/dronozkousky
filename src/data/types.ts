export type TopicId =
  | 'predpisy'
  | 'technika'
  | 'prostor'
  | 'bezpecnost'
  | 'postupy'
  | 'clovek'
  | 'soukromi'
  | 'pojisteni'
  | 'ochrana';

/** Obsahový blok studijní lekce. Texty podporují **tučné** zvýraznění. */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'steps'; items: string[] }
  | { type: 'key'; title?: string; items: string[] }
  | { type: 'tip'; text: string }
  | { type: 'warn'; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'classmap' };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface Topic {
  id: TopicId;
  title: string;
  /** Oficiální název oblasti z osnovy EASA (pro orientaci v testu). */
  syllabus: string;
  short: string;
  icon: string;
  color: string;
  sections: Section[];
}

export interface Question {
  id: string;
  topic: TopicId;
  q: string;
  /** 4 možnosti jako v ostrém testu. První je vždy správná – při zobrazení se míchají. */
  a: [string, string, string, string];
  explain: string;
}

export interface Flashcard {
  id: string;
  topic: TopicId;
  front: string;
  back: string;
}
