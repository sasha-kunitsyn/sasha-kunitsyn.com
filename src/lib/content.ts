import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './site';

export type DiaryEntry = CollectionEntry<'diary'>;
export type CaseEntry = CollectionEntry<'cases'>;
export type ProjectEntry = CollectionEntry<'projects'>;
export type GoalEntry = CollectionEntry<'goals'>;
export type Note = DiaryEntry;

export const slugOf = (entry: { id: string }) => entry.id.split('/')[1];

const inLang = (lang: Lang) => (entry: { id: string }) => entry.id.startsWith(lang + '/');
const published = (entry: { data: { draft?: boolean } }) => !entry.data.draft;

export async function listDiary(lang: Lang, includeDrafts = false) {
  const entries = await getCollection('diary', entry => inLang(lang)(entry) && (includeDrafts || published(entry)));
  return entries.sort((a, b) => b.data.published.localeCompare(a.data.published) || b.data.number - a.data.number);
}

export async function listCases(lang: Lang, includeDrafts = false) {
  const entries = await getCollection('cases', entry => inLang(lang)(entry) && (includeDrafts || published(entry)));
  return entries.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || b.data.published.localeCompare(a.data.published));
}

export async function listProjects(lang: Lang, includeDrafts = false) {
  const entries = await getCollection('projects', entry => inLang(lang)(entry) && (includeDrafts || published(entry)));
  return entries.sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99) || Number(b.data.featured) - Number(a.data.featured) || a.data.title.localeCompare(b.data.title));
}

export async function listGoals(lang: Lang, includeDrafts = false) {
  const entries = await getCollection('goals', entry => inLang(lang)(entry) && (includeDrafts || published(entry)));
  return entries.sort((a, b) => b.data.published.localeCompare(a.data.published) || a.data.title.localeCompare(b.data.title));
}

export const listNotes = listDiary;

export async function relatedBySlug<T extends { id: string; data: { draft?: boolean } }>(
  entries: T[],
  slugs: string[] | undefined,
) {
  if (!slugs?.length) return [];
  return slugs
    .map(slug => entries.find(entry => slugOf(entry) === slug && !entry.data.draft))
    .filter((entry): entry is T => Boolean(entry));
}

export async function allTags(lang: Lang, includeDrafts = false) {
  const groups = await Promise.all([
    listDiary(lang, includeDrafts),
    listCases(lang, includeDrafts),
    listProjects(lang, includeDrafts),
    listGoals(lang, includeDrafts),
  ]);
  return [...new Set(groups.flat().flatMap(entry => entry.data.tags))].sort();
}
