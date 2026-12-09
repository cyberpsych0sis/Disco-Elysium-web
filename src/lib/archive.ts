import charactersData from '../data/characters.json';
import skillsData from '../data/skills.json';
import thoughtsData from '../data/thoughts.json';
import type { Character, CharacterCategory, Skill, Thought, Attribute } from '../types/disco';

export const characters = charactersData as Character[];
export const skills = skillsData as Skill[];
export const thoughts = thoughtsData as Thought[];

export const characterById = new Map(characters.map((c) => [c.id, c]));
export const skillById = new Map(skills.map((s) => [s.id, s]));
export const thoughtById = new Map(thoughts.map((t) => [t.id, t]));

/** Map each character category to its most resonant governing skills. */
const categorySkillMap: Record<CharacterCategory, string[]> = {
  'Investigating Detectives': ['volition', 'esprit-de-corps', 'visual-calculus', 'empathy'],
  'Internal Psyche & Shadows': ['inland-empire', 'shivers', 'drama', 'electrochemistry'],
  'RCM Precinct 41 & 57': ['esprit-de-corps', 'authority', 'logic', 'reaction-speed'],
  'Pétanque & Old Veterans': ['encyclopedia', 'empathy', 'hand-eye-coordination', 'endurance'],
  'The Victim & Mercenaries': ['half-light', 'physical-instrument', 'pain-threshold', 'visual-calculus'],
  'Whirling-in-Rags & Witnesses': ['drama', 'suggestion', 'perception', 'composure'],
  'The Hardie Boys': ['authority', 'physical-instrument', 'rhetoric', 'half-light'],
  'Union & Dockworkers': ['rhetoric', 'physical-instrument', 'logic', 'endurance'],
  'Lorry Drivers & Plaza Vendors': ['perception', 'interfacing', 'savoir-faire', 'empathy'],
  'Corporate & Wild Pines': ['rhetoric', 'logic', 'composure', 'suggestion'],
  'Street Folk & Youths': ['half-light', 'savoir-faire', 'conceptualization', 'empathy'],
  'Coastal Folk & Fishing Village': ['shivers', 'empathy', 'endurance', 'perception'],
  'The Church & Ravers': ['conceptualization', 'interfacing', 'shivers', 'electrochemistry'],
  'Cryptids & Researchers': ['encyclopedia', 'inland-empire', 'perception', 'conceptualization'],
  'Doomed Commercial Area': ['inland-empire', 'interfacing', 'logic', 'perception'],
  'Political Reading Group': ['rhetoric', 'encyclopedia', 'conceptualization', 'logic'],
  'Fugitives & The Deserter': ['shivers', 'volition', 'empathy', 'hand-eye-coordination'],
};

/** Map each attribute to related Thought Cabinet entries. */
const attributeThoughtMap: Record<Attribute, string[]> = {
  Intellect: ['indirect-modes-of-taxation', 'the-precinct-de-reverser', 'jamais-vu'],
  Psyche: ['the-fifteenth-indotribe', 'the-kindness-of-the-untouchables', 'the-deserter'],
  Physique: ['cop-of-the-apocalypse', 'volumetric-shit-compressor', 'hobocop'],
  Motorics: ['the-hall-of-illegal-music', 'the-limits-of-segregated-ambition', 'manana-manana'],
};

export function getRelatedSkillsForCharacter(character: Character): Skill[] {
  const ids = categorySkillMap[character.category] ?? [];
  return ids.map((id) => skillById.get(id)).filter((s): s is Skill => Boolean(s));
}

export function getRelatedThoughtsForCharacter(character: Character): Thought[] {
  const relatedSkills = getRelatedSkillsForCharacter(character);
  const thoughtIds = new Set<string>();
  for (const skill of relatedSkills) {
    for (const tid of attributeThoughtMap[skill.attribute] ?? []) {
      thoughtIds.add(tid);
    }
  }
  return [...thoughtIds]
    .slice(0, 3)
    .map((id) => thoughtById.get(id))
    .filter((t): t is Thought => Boolean(t));
}

export function getRelatedCharactersForSkill(skill: Skill): Character[] {
  const matchingCategories = Object.entries(categorySkillMap)
    .filter(([, skillIds]) => skillIds.includes(skill.id))
    .map(([category]) => category as CharacterCategory);

  return characters.filter((c) => matchingCategories.includes(c.category)).slice(0, 6);
}

export function getRelatedThoughtsForSkill(skill: Skill): Thought[] {
  const ids = attributeThoughtMap[skill.attribute] ?? [];
  return ids.map((id) => thoughtById.get(id)).filter((t): t is Thought => Boolean(t));
}

export function getRelatedSkillsForThought(thought: Thought): Skill[] {
  const matchingAttributes = Object.entries(attributeThoughtMap)
    .filter(([, thoughtIds]) => thoughtIds.includes(thought.id))
    .map(([attr]) => attr as Attribute);

  return skills.filter((s) => matchingAttributes.includes(s.attribute)).slice(0, 6);
}
