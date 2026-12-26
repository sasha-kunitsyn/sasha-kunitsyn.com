import rss from '@astrojs/rss';
import { listDiary, slugOf } from '../../lib/content';

export async function GET(context: { site: URL }) {
  const notes = await listDiary('en');
  return rss({
    title: 'Oleksandr Kunitsyn — Diary',
    description: 'Research diary of evening projects: the tools I build, how I use them, and what I learn.',
    site: context.site,
    items: notes.map(note => ({
      title: note.data.title,
      description: note.data.description,
      pubDate: new Date(note.data.published + 'T00:00:00Z'),
      link: '/notes/' + slugOf(note) + '/',
    })),
  });
}
