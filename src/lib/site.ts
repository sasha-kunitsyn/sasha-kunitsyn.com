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

/** Release ZIP linked from the Download button. */
export const exporter = {
  name: 'AI MD Exporter',
  version: '2.3.0',
  path: 'tools/ai-md-exporter/',
  downloadUrl: 'https://github.com/sasha-kunitsyn/ai-md-exporter/releases/download/v2.3.0/ai-md-exporter-v2.3.0.zip',
  repoUrl: 'https://github.com/sasha-kunitsyn/ai-md-exporter',
  image: '/images/ai-md-exporter-markdown-export.webp',
  imageWidth: 1672,
  imageHeight: 941,
} as const;

export const copy = {
  en: {
    home: 'Home', notes: 'Field Notes', now: 'Now', skip: 'Skip to content',
    role: 'A Quiet Builder', location: identity.location,
    bio: 'Building small products & practical AI systems after my day job. Real setups, quiet growth tests & honest field notes. No hype.',
    storyTitle: 'My Story',
    story: [
      'I have a silent mouse. And I often talk to AI in a whisper. Because my family is already asleep.',
      "I'm 46. I'm originally from Ukraine, and now I live in Germany. By day, I install windows and facades. I have a good job and a solid income.",
      "But I don't want to spend my whole life earning a living only through physical labor. And it feels like we're in the middle of a technological revolution I can't miss.",
      'So in the evenings, I build my own digital products with AI.',
    ],
    closing: [
      "I'm Sasha. A Quiet Builder.",
      "Follow along if you're building on the side too.",
    ],
    follow: 'Follow on X',
    latest: 'Latest Field Notes', all: 'All field notes', label: 'Field Note',
    intro: 'Notes from my evening projects in Bavaria, Germany. I write about the tools I build, how I use them and what I learn.',
    projects: 'Now / Projects',
    status: 'I’m building small digital products of my own and testing AI agents and tools in my daily work. Right now, that includes getting long conversations into my personal knowledge base.',
    top: 'Back to top', back: 'All field notes',
    privacy: 'Privacy',
    privacyDescription: 'A personal, non-commercial site with no cookies, analytics, ads, or third-party trackers.',
    privacyBody: [
      'This is a personal, non-commercial site run by Sasha Kunitsyn.',
      "I don't use cookies, analytics scripts, ads, or third-party trackers here. There are no user accounts, forms, or tracking pixels on these pages.",
      "The site is static HTML hosted on Cloudflare Pages. Like any web host, Cloudflare processes basic technical request data (such as IP address and browser headers) to deliver the pages and keep the service secure. I don't store or collect that data myself.",
      'If you email me at hello@sasha-kunitsyn.com, I only see what you send and use it to reply.',
      'Questions? Write to hello@sasha-kunitsyn.com.',
    ],
    tool: {
      title: `AI MD Exporter v${exporter.version} — Sasha Kunitsyn`,
      description: 'A free Chrome extension. One button saves ChatGPT, Claude, Gemini, and Grok chats as clean Markdown. It runs in your browser. MIT license.',
      lead: 'One button. Save a chat as a clean file.',
      download: 'Download',
      install: 'Install in 3 simple steps',
      steps: [
        [{ text: 'Unzip the downloaded file.' }],
        [
          { text: 'Open ' },
          { text: 'chrome://extensions', mark: 'code' as const },
          { text: ' and turn on ' },
          { text: 'Developer mode', mark: 'strong' as const },
          { text: ' (top right).' },
        ],
        [
          { text: 'Click "' },
          { text: 'Load unpacked', mark: 'strong' as const },
          { text: '" and choose the folder ' },
          { text: 'ai-md-exporter-v2.3.0', mark: 'code' as const },
          { text: '. ' },
          { text: 'manifest.json', mark: 'code' as const },
          { text: ' is in that folder.' },
        ],
      ],
      after: 'After this, an Export button appears on ChatGPT, Claude, Gemini, and Grok chats.',
      video: 'Short screencast coming soon',
      does: 'What it does',
      summary: 'It exports ChatGPT, Claude, Gemini, and Grok chats, including Grok Bots (grok.com/bot/...), to clean Markdown. It runs locally in your browser, and it is free under the MIT license.',
      source: 'Source on GitHub',
      imageAlt: 'Illustration of AI MD Exporter: ChatGPT, Claude, Gemini, and Grok chats become Markdown files through one Export button. A badge says 100% local.',
      homeTail: 'saves a chat as a clean file, with one button.',
    },
  },
  uk: {
    home: 'Головна', notes: 'Польові нотатки', now: 'Зараз', skip: 'До вмісту',
    role: 'A Quiet Builder', location: 'Баварія, Німеччина',
    bio: 'Після роботи створюю невеликі продукти й практичні ШІ-системи. Ділюся реальними налаштуваннями, тихими тестами зростання й чесними польовими нотатками. Без хайпу.',
    homeDescription: 'Олександр (Саша) Куніцин — Quiet Builder родом з України в Баварії. Вечорами після роботи створюю цифрові продукти й ШІ-системи. Без хайпу.',
    storyTitle: 'Моя історія',
    story: [
      "У мене тиха мишка. І я часто розмовляю зі ШІ пошепки. Бо моя сім'я вже спить.",
      'Мене звати Олександр Куніцин, але всі кличуть Саша. Мені 46. Я родом з України, зараз живу в Німеччині. Вдень я встановлюю вікна й фасади. У мене хороша робота й гідний дохід.',
      'Але я не хочу все життя заробляти лише фізичною працею. І є відчуття, що ми в самому розпалі технологічної революції, яку я не можу пропустити.',
      'Тому вечорами я створюю власні цифрові продукти за допомогою ШІ.',
    ],
    closing: [
      'Я Саша. Тихий будівничий.',
      'Приєднуйся, якщо теж будуєш щось паралельно з основною роботою.',
    ],
    follow: 'Читати в X',
    latest: 'Останні польові нотатки', all: 'Усі нотатки', label: 'Польова нотатка',
    intro: 'Нотатки про мої вечірні проєкти в Баварії, Німеччина. Пишу про інструменти, які створюю, про те, як ними користуюся і чого вчуся.',
    projects: 'Зараз / Проєкти',
    status: 'Створюю власні невеликі цифрові продукти й випробовую ШІ-агентів та інструменти в щоденній роботі. Зокрема, працюю над збереженням довгих діалогів в особистій базі знань.',
    top: 'Нагору', back: 'Усі польові нотатки',
    privacy: 'Конфіденційність',
    privacyDescription: 'Особистий некомерційний сайт без cookies, аналітики, реклами чи сторонніх трекерів.',
    privacyBody: [
      'Це особистий некомерційний сайт Олександра (Саші) Куніцина.',
      'Тут немає cookies, скриптів аналітики, реклами чи сторонніх трекерів. На сторінках немає акаунтів, форм збору даних і пікселів відстеження.',
      'Сайт працює як статичні HTML-сторінки на хостингу Cloudflare Pages. Як і будь-який хостинг, Cloudflare обробляє базові технічні дані запитів (зокрема IP-адресу та заголовки браузера), щоб віддавати сторінки й захищати сервіс. Я сам ці дані не збираю і не зберігаю.',
      'Якщо ви напишете на hello@sasha-kunitsyn.com, я бачу лише ваш лист і використовую його тільки для відповіді.',
      'Є запитання? Пишіть на hello@sasha-kunitsyn.com.',
    ],
    tool: {
      title: `AI MD Exporter v${exporter.version} — Sasha Kunitsyn`,
      description: 'Безкоштовне розширення для Chrome. Одна кнопка зберігає чати ChatGPT, Claude, Gemini та Grok як чистий Markdown. Працює у браузері. Ліцензія MIT.',
      lead: 'Одна кнопка. Збережіть чат у чистий файл.',
      download: 'Завантажити',
      install: 'Встановіть за 3 прості кроки',
      steps: [
        [{ text: 'Розпакуйте завантажений файл.' }],
        [
          { text: 'Відкрийте ' },
          { text: 'chrome://extensions', mark: 'code' as const },
          { text: ' і увімкніть ' },
          { text: 'режим розробника', mark: 'strong' as const },
          { text: ' (праворуч угорі).' },
        ],
        [
          { text: 'Натисніть «' },
          { text: 'Завантажити розпаковане', mark: 'strong' as const },
          { text: '» і виберіть папку ' },
          { text: 'ai-md-exporter-v2.3.0', mark: 'code' as const },
          { text: '. Файл ' },
          { text: 'manifest.json', mark: 'code' as const },
          { text: ' лежить у цій папці.' },
        ],
      ],
      after: 'Після цього на чатах ChatGPT, Claude, Gemini та Grok з’явиться кнопка Export.',
      video: 'Коротке відео з’явиться незабаром',
      does: 'Що це робить',
      summary: 'Зберігає чати ChatGPT, Claude, Gemini та Grok, зокрема Grok Bots (grok.com/bot/...), як чистий Markdown. Працює локально у вашому браузері, безкоштовно, ліцензія MIT.',
      source: 'Вихідний код на GitHub',
      imageAlt: 'Ілюстрація AI MD Exporter: чати ChatGPT, Claude, Gemini та Grok стають Markdown-файлами через одну кнопку Export. Позначка «100% локально».',
      homeTail: 'зберігає чат у чистий файл однією кнопкою.',
    },
  },
};
