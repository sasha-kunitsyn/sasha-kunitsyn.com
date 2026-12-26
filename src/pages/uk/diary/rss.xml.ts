import rss from '@astrojs/rss';
import { listDiary, slugOf } from '../../../lib/content';

export async function GET(context: { site: URL }) {
  const notes = await listDiary('uk');
  return rss({
    title: 'Олександр Куніцин — Щоденник',
    description: 'Дослідницький щоденник вечірніх проєктів: інструменти, які створюю, як ними користуюся і чого вчуся.',
    site: context.site,
    items: notes.map(note => ({
      title: note.data.title,
      description: note.data.description,
      pubDate: new Date(note.data.published + 'T00:00:00Z'),
      link: '/uk/notes/' + slugOf(note) + '/',
    })),
  });
}
