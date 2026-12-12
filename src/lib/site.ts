export const identity = {
  name: 'Sasha Kunitsyn',
  location: 'Bavaria, Germany',
  email: 'mailto:hello@sasha-kunitsyn.com',
  x: 'https://x.com/sasha_kunitsyn',
  github: 'https://github.com/sasha-kunitsyn',
};

export const locales = ['en', 'uk'] as const;
export type Lang = (typeof locales)[number];
export const languagePaths = () => locales.map(lang => ({
  params: { lang: lang === 'uk' ? lang : undefined },
  props: { lang },
}));
export const pathFor = (lang: Lang, path = '') => (lang === 'uk' ? '/uk/' : '/') + path;

export const copy = {
  en: {
    home: 'Home', notes: 'Field Notes', now: 'Now', skip: 'Skip to content',
    role: 'A Quiet Builder', location: identity.location,
    bio: 'Building small products & practical AI systems after my day job. Real setups, quiet growth tests & honest field notes. No hype.',
    storyTitle: 'My Story',
    story: [
      'I have a silent mouse. And I often talk to AI in a whisper. Because my family is already asleep.',
      "I'm 46. I live in Germany. By day, I install windows and facades. I have a good job and a solid income.",
      "But I don't want to spend my whole life earning a living only through physical labor. And it feels like we're in the middle of a technological revolution I don't want to miss.",
      'So in the evenings, I build my own digital products. With AI. Sometimes literally in a whisper.',
    ],
    closing: "I'm Sasha. A Quiet Builder.",
    latest: 'Latest Field Notes', all: 'All field notes', label: 'Field Note',
    intro: 'Notes from my evening projects in Bavaria, Germany. I write about the tools I build, how I use them and what I learn.',
    projects: 'Now / Projects',
    status: 'I’m building small digital products of my own and testing AI agents and tools in my daily work. Right now, that includes getting long conversations into my personal knowledge base.',
    top: 'Back to top', back: 'All field notes',
  },
  uk: {
    home: 'Головна', notes: 'Польові нотатки', now: 'Зараз', skip: 'До вмісту',
    role: 'A Quiet Builder', location: 'Баварія, Німеччина',
    bio: 'Після роботи створюю невеликі продукти й практичні ШІ-системи. Ділюся реальними налаштуваннями, тихими тестами зростання й чесними польовими нотатками. Без хайпу.',
    storyTitle: 'Моя історія',
    story: [
      'У мене беззвучна мишка. І з ШІ я часто розмовляю пошепки. Бо моя родина вже спить.',
      'Мені 46. Я живу в Німеччині. Вдень монтую вікна й фасади. У мене хороша робота й стабільний дохід.',
      'Але я не хочу все життя заробляти на хліб лише фізичною працею. І маю відчуття, що ми зараз у самому розпалі технологічної революції, яку я не можу пропустити.',
      'Тому вечорами я створюю власні цифрові продукти. Разом із ШІ. Інколи буквально пошепки.',
    ],
    closing: 'Я Саша. Тихий будівельник.',
    latest: 'Останні польові нотатки', all: 'Усі нотатки', label: 'Польова нотатка',
    intro: 'Нотатки про мої вечірні проєкти в Баварії, Німеччина. Пишу про інструменти, які створюю, про те, як ними користуюся і чого вчуся.',
    projects: 'Зараз / Проєкти',
    status: 'Створюю власні невеликі цифрові продукти й випробовую ШІ-агентів та інструменти в щоденній роботі. Зокрема, працюю над збереженням довгих діалогів в особистій базі знань.',
    top: 'Нагору', back: 'Усі польові нотатки',
  },
};
