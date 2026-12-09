export type Attribute = 'Intellect' | 'Psyche' | 'Physique' | 'Motorics';

export type CharacterCategory =
  | 'Investigating Detectives'
  | 'Internal Psyche & Shadows'
  | 'RCM Precinct 41 & 57'
  | 'Pétanque & Old Veterans'
  | 'The Victim & Mercenaries'
  | 'Whirling-in-Rags & Witnesses'
  | 'The Hardie Boys'
  | 'Union & Dockworkers'
  | 'Lorry Drivers & Plaza Vendors'
  | 'Corporate & Wild Pines'
  | 'Street Folk & Youths'
  | 'Coastal Folk & Fishing Village'
  | 'The Church & Ravers'
  | 'Cryptids & Researchers'
  | 'Doomed Commercial Area'
  | 'Political Reading Group'
  | 'Fugitives & The Deserter';

export interface Character {
  id: string;
  name: string;
  category: CharacterCategory;
  aliases?: string[];
  role: string;
  faction: string;
  location: string;
  description: string;
  iconicQuote: string;
}

export interface Skill {
  id: string;
  name: string;
  attribute: Attribute;
  color: string;
  tagline: string;
  description: string;
  raisedEffect: string;
  lowEffect: string;
}

export type ThoughtCategory =
  | 'Politics & Economics'
  | 'Cop Culture & Duty'
  | 'Identity & Psyche'
  | 'The City & Its People'
  | 'The Body & The Abyss';

export interface Thought {
  id: string;
  name: string;
  category: ThoughtCategory;
  internalizationTime: string;
  problem: string;
  temporaryBonus: string;
  solution: string;
  permanentBonus: string;
  flavorText: string;
}

export interface Quote {
  id: string;
  speaker: string;
  context: string;
  text: string;
}
