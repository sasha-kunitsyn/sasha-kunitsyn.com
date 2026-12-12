import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './site';

export type Note = CollectionEntry<'notes'>;
export const slugOf = (note: Note) => note.id.split('/')[1];

export async function listNotes(lang: Lang) {
  const notes = await getCollection('notes', note => note.id.startsWith(lang + '/'));
  return notes.sort((a, b) => b.data.published.localeCompare(a.data.published)
    || b.data.number - a.data.number);
}
