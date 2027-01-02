/*
  AVENIR: all site text and lists live in this file.
  Edit it, save, reload the page. No other file needs to change.

  - Every text has two versions: { ru: "...", en: "..." }.
  - Ecosystem cards on the home page: `products.items`. `status: "soon"` shows "In development",
    `status: "live"` shows "Open now". `href` is the page the card opens.
  - The three steps in the first card on the home page: `framework.items`.
  - What a member can do (About page): `gains.items`. `status` says honestly what already works.
  - `icon` is always a name from js/icons.js.
  - Opportunities (page Discover): copy a block in `catalog.items`. `id` must be unique and must
    not change later: people's saved items and notes are tied to it.
    `deadline` is written as "2027-01-31": the list sorts itself by it and hides the item the
    day after. Any other text, such as { ru: "Круглый год", en: "All year" }, is shown as is.
    `format` is "online", "onsite" or "mixed". `age` is [youngest, oldest]; leave it out when
    there is no age limit. `checked` is the day you last looked at the official page.
  - Projects: copy a block in `projects.items`.
  - Cities on the globe: `lat` and `lon` place the light. A city is shown only after
    `active: true` is added to it, once a chapter really works there.
  - Social links: put the full address in `social`, `url`. A network without an address is not shown;
    while none has one, the "Follow" places offer "Write to the team" instead.
  - Pages About, Pulse, Vision, Chapters, Partnerships and Contact: `about`, `pulse`, `vision`,
    `chaptersPage`, `partnersPage`, `write`. Community Guidelines: `guidelines`.
  - Clubs and Chapters: `chaptersPage.items`. The application questions: `write.apply.asks`.
  - Team: add people to `about.people` as { name, role, photo: "assets/..." }, only with their permission.
    While the list is empty, the page shows the roles without names.
  - `accounts`: the address and the public key of the Supabase project, and `open`. While `open` is
    false, the site says "Accounts open soon"; the team can still try accounts at account.html?try
    (account.html?try=off leaves the test). Never put a secret key here: this file is public.
  - `contact.email`: shown in the footer and in the legal pages; the contact form writes to it.
  - A line break in a title is written as \n. In a title, *stars* mark the soft pink words.
*/
window.AVENIR = {
  accounts: { url: "https://ekxisxkjttxirluyfodo.supabase.co", key: "sb_publishable_HETTIxIV3dOnzdfN91ZTBw_vxVOeChN", open: false },

  meta: {
    home: {
      title: { ru: "AVENIR: место, где возможности становятся ближе", en: "AVENIR: the place where opportunities get closer" },
      description: {
        ru: "Единая цифровая экосистема для нового поколения: возможности, люди и проекты в одном месте.",
        en: "A connected digital ecosystem for the next generation: opportunities, people and projects in one place.",
      },
    },
    space: {
      title: { ru: "AVENIR Space: сохранённое и мои заявки", en: "AVENIR Space: saved items and my applications" },
      description: { ru: "Личное пространство AVENIR: сохранённые возможности и статусы заявок.", en: "Your personal AVENIR workspace: saved opportunities and application statuses." },
    },
    discover: {
      title: { ru: "Возможности и дедлайны — AVENIR", en: "Opportunities and deadlines — AVENIR" },
      description: {
        ru: "Стипендии, конкурсы, олимпиады и летние программы: поиск, фильтры, сохранённое и личный трекер заявок.",
        en: "Scholarships, competitions, olympiads and summer programs: search, filters, saved items and a personal application tracker.",
      },
    },
    about: {
      title: { ru: "О нас — AVENIR", en: "About — AVENIR" },
      description: { ru: "История, миссия, видение, ценности и команда AVENIR.", en: "The story, mission, vision, values and team of AVENIR." },
    },
    pulse: {
      title: { ru: "AVENIR Pulse: идеи, люди и разговоры", en: "AVENIR Pulse: ideas, people and conversations" },
      description: { ru: "Pulse — сообщество AVENIR, которое сейчас в разработке: лента, обсуждения и группы по интересам.", en: "Pulse is the AVENIR community space, now in development: a feed, discussions and groups by interest." },
    },
    vision: {
      title: { ru: "AVENIR Vision: идеи, которые видно", en: "AVENIR Vision: turn ideas into visible impact" },
      description: { ru: "Vision — витрина проектов AVENIR, которая сейчас в разработке: проекты, истории основателей и портфолио.", en: "Vision is the AVENIR project showcase, now in development: projects, founder stories and portfolios." },
    },
    chapters: {
      title: { ru: "Clubs и Chapters — AVENIR", en: "Clubs and Chapters — AVENIR" },
      description: { ru: "Чем AVENIR Club отличается от Chapter, чем можно заниматься внутри и как создать своё сообщество.", en: "How an AVENIR Club differs from a Chapter, what you can do inside and how to start your own community." },
    },
    partners: {
      title: { ru: "Партнёрам — AVENIR", en: "Partnerships — AVENIR" },
      description: { ru: "Как организации, школы и инициативы могут работать с AVENIR.", en: "How organisations, schools and initiatives can work with AVENIR." },
    },
    contact: {
      title: { ru: "Написать команде — AVENIR", en: "Contact — AVENIR" },
      description: { ru: "Напишите команде AVENIR о партнёрстве, клубе, Chapter, возможности или проекте.", en: "Write to the AVENIR team about a partnership, a club, a chapter, an opportunity or a project." },
    },
    guidelines: {
      title: { ru: "Правила сообщества — AVENIR", en: "Community Guidelines — AVENIR" },
      description: { ru: "Правила общения и безопасности в сообществе AVENIR.", en: "How we treat each other and stay safe in the AVENIR community." },
    },
    account: {
      title: { ru: "Аккаунт — AVENIR", en: "Account — AVENIR" },
      description: { ru: "Вход, регистрация и профиль AVENIR.", en: "Log in, sign up and your AVENIR profile." },
    },
    profile: {
      title: { ru: "Профиль — AVENIR", en: "Profile — AVENIR" },
      description: { ru: "Профиль участника AVENIR.", en: "An AVENIR member's profile." },
    },
    privacy: {
      title: { ru: "Приватность — AVENIR", en: "Privacy Policy — AVENIR" },
      description: { ru: "Какие данные использует сайт AVENIR.", en: "What data the AVENIR website uses." },
    },
    terms: {
      title: { ru: "Условия использования — AVENIR", en: "Terms of Use — AVENIR" },
      description: { ru: "Правила использования сайта AVENIR.", en: "The rules for using the AVENIR website." },
    },
  },

  ui: {
    skip: { ru: "К содержанию", en: "Skip to content" },
    join: { ru: "Вступить", en: "Join AVENIR" },
    signin: { ru: "Войти", en: "Log in" },
    both: { ru: "Войти или создать аккаунт", en: "Log in / Sign up" },
    me: { ru: "Мой профиль", en: "My profile" },
    accountSoon: { ru: "Аккаунты скоро откроются. Каталог уже работает без входа.", en: "Accounts open soon. The catalogue already works without one." },
    menu: { ru: "Меню", en: "Menu" },
    mailCopied: { ru: "Адрес почты скопирован", en: "Email address copied" },
    write: { ru: "Написать команде", en: "Write to the team" },
    openSpace: { ru: "Открыть Space", en: "Open Space" },
    more: { ru: "Подробнее", en: "Details" },
    soon: { ru: "В разработке", en: "In development" },
    live: { ru: "Уже работает", en: "Open now" },
    apply: { ru: "Можно подать заявку", en: "Applications open" },
  },

  // `more: true` = only in the phone menu and in the footer
  nav: [
    { id: "home", href: "index.html", more: true, label: { ru: "Главная", en: "Home" } },
    { id: "discover", href: "discover.html", label: { ru: "Возможности", en: "Discover" } },
    { id: "space", href: "space.html", label: "Space" },
    { id: "pulse", href: "pulse.html", label: "Pulse" },
    { id: "vision", href: "vision.html", label: "Vision" },
    { id: "chapters", href: "chapters.html", label: { ru: "Clubs и Chapters", en: "Clubs & Chapters" } },
    { id: "about", href: "about.html", label: { ru: "О нас", en: "About" } },
    { id: "partners", href: "partners.html", more: true, label: { ru: "Партнёрам", en: "Partnerships" } },
  ],

  // *Words between stars* are soft pink, \n starts a new line
  hero: {
    eyebrow: { ru: "Следующее поколение начинается здесь", en: "The next generation starts here" },
    title: { ru: "Создавайте то, что будет *дальше*.", en: "Build what comes *next*." },
    text: {
      ru: "Глобальная экосистема для амбициозных молодых людей: находите возможности, развивайте идеи, создавайте проекты и приносите реальную пользу.",
      en: "A global ecosystem for ambitious young people to discover opportunities, develop ideas, build projects and create meaningful impact.",
    },
    cta: { ru: "Открыть AVENIR", en: "Explore AVENIR" },
    about: { ru: "Об экосистеме", en: "Discover the ecosystem" },
    line: { ru: "Для тех, кто думает. Создаёт. Меняет.", en: "For the thinkers. The creators. The changemakers." },
    under: { ru: "Инфраструктура для нового поколения.", en: "Infrastructure for the next generation of impact." },
    scroll: { ru: "Листайте дальше", en: "Scroll to explore" },
    words: [
      { ru: "Возможности", en: "Opportunity" }, { ru: "Связи", en: "Connection" },
      { ru: "Идеи", en: "Creation" }, { ru: "Реальный результат", en: "Meaningful impact" },
    ],
  },

  framework: {
    title: { ru: "Путь AVENIR", en: "The AVENIR framework" },
    items: [
      { icon: "compass", href: "discover.html", title: { ru: "Находить", en: "Discover" } },
      { icon: "space", href: "space.html", title: { ru: "Развивать", en: "Develop" } },
      { icon: "vision", href: "chapters.html", title: { ru: "Создавать", en: "Create" } },
    ],
    end: { ru: "Потенциал — это начало.\nДальше будет то, что вы создадите.", en: "Potential is a beginning.\nWhat you build is what comes next." },
  },

  products: {
    eyebrow: { ru: "Одна экосистема. Много возможностей.", en: "One ecosystem. Many possibilities." },
    title: { ru: "Больше, чем возможности.\nЭкосистема.", en: "More than opportunities.\nAn ecosystem." },
    text: {
      ru: "Четыре связанных пространства и одна цель: помогать вам двигаться вперёд.",
      en: "Four connected spaces. One shared ambition: helping you move forward.",
    },
    cta: { ru: "Познакомиться с AVENIR", en: "Meet AVENIR" },
    explore: { ru: "Открыть", en: "Explore" },
    items: [
      {
        name: "Space", icon: "space", status: "live", href: "space.html",
        label: { ru: "Ваше личное пространство", en: "Your personal workspace" },
        text: { ru: "Сохраняйте возможности, ведите заявки и заполняйте профиль.", en: "Save opportunities, track applications and build your profile." },
        closed: { text: { ru: "Сохраняйте возможности и ведите заявки.", en: "Save opportunities and track applications." } },
      },
      {
        name: "Pulse", icon: "pulse", status: "soon", href: "pulse.html",
        label: { ru: "Идеи в движении", en: "Ideas in motion" },
        text: { ru: "Место, где делятся взглядами, находят своих и продолжают разговор.", en: "A place to share perspectives, find your people and keep the conversation moving." },
      },
      {
        name: "Vision", icon: "vision", status: "soon", href: "vision.html",
        label: { ru: "Сцена для ваших проектов", en: "A stage for what you build" },
        text: { ru: "Проекты, исследования и творческие работы, которым есть что сказать.", en: "Projects, research and creative work with something to say." },
      },
    ],
  },

  /* What a member can do. `where` says honestly what already works: status "live" or "soon". */
  gains: {
    title: { ru: "Что здесь можно делать", en: "What you can do here" },
    items: [
      { icon: "compass", where: { ru: "Возможности", en: "Discover" }, status: "live", href: "discover.html", title: { ru: "Находите", en: "Discover" }, text: { ru: "Международные программы, стипендии и конкурсы.", en: "Find international programs, scholarships and opportunities." } },
      { icon: "book", where: "Space", status: "soon", title: { ru: "Учитесь", en: "Learn" }, text: { ru: "Учебные материалы и новые навыки.", en: "Access educational resources and develop new skills." } },
      { icon: "users", where: "Pulse", status: "soon", href: "pulse.html", title: { ru: "Знакомьтесь", en: "Connect" }, text: { ru: "Амбициозные люди из разных стран.", en: "Meet ambitious people from different countries." } },
      { icon: "rocket", where: "AVENIR Clubs", status: "live", state: { ru: "можно подать заявку", en: "applications open" }, href: "chapters.html", title: { ru: "Создавайте", en: "Create" }, text: { ru: "Свои проекты и инициативы.", en: "Develop your own projects and initiatives." } },
      { icon: "image", where: "Vision", status: "soon", href: "vision.html", title: { ru: "Показывайте", en: "Showcase" }, text: { ru: "Портфолио и ваши достижения.", en: "Build your portfolio and share your achievements." } },
      { icon: "trending", where: "Space", status: "live", href: "space.html", title: { ru: "Растите", en: "Grow" }, text: { ru: "В учёбе и в профессии.", en: "Develop academically and professionally." } },
    ],
  },

  discover: {
    eyebrow: { ru: "Возможности", en: "Discover" },
    title: { ru: "Ваша следующая возможность начинается здесь.", en: "Your next opportunity starts here." },
    text: { ru: "Стипендии, конкурсы, олимпиады и летние программы. Начните с того, что вам интересно.", en: "Scholarships, competitions, olympiads and summer programs. Start with what makes you curious." },
    home: { ru: "Ближайшие дедлайны", en: "The nearest deadlines" },
  },

  space: {
    eyebrow: "AVENIR Space",
    title: { ru: "Ваше пространство. Ваши возможности.", en: "Your space. Your possibilities." },
    text: {
      ru: "Личная основа для всего, что вы хотите найти, развить и создать.",
      en: "A personal foundation for the things you want to discover, develop and create.",
    },
    out: {
      title: { ru: "Место для вашей следующей главы.", en: "Make room for your next chapter." },
      text: { ru: "Создайте аккаунт, чтобы сохранённое, заявки и профиль были с вами на любом устройстве.", en: "Create an account to keep saved opportunities, applications and your profile with you on every device." },
      go: { ru: "Создать аккаунт", en: "Create your account" },
      have: { ru: "Уже с нами? Войти", en: "Already a member? Log in" },
    },
    saved: { ru: "Сохранённое", en: "Saved" },
    mine: { ru: "Мои заявки", en: "My applications" },
    none: { ru: "Здесь пока пусто.", en: "Nothing here yet." },
    savedText: { ru: "Нажмите на закладку рядом с возможностью, и она появится здесь.", en: "Tap the bookmark on an opportunity and it will appear here." },
    mineText: { ru: "Откройте возможность и отметьте свой статус: она появится здесь.", en: "Open an opportunity and mark your status, and it will appear here." },
    find: { ru: "Найти возможность", en: "Find an opportunity" },
  },

  catalog: {
    text: {
      ru: "Даты взяты с официальных сайтов в декабре 2026. Перед подачей проверьте их ещё раз.",
      en: "Dates come from the official websites and were checked in December 2026. Check them again before you apply.",
    },
    search: { ru: "Поиск возможностей…", en: "Search opportunities…" },
    type: { ru: "Тип", en: "Type" },
    allTypes: { ru: "Все возможности", en: "All opportunities" },
    country: { ru: "Страна", en: "Country" },
    allCountries: { ru: "Все страны", en: "All countries" },
    format: { ru: "Формат", en: "Format" },
    allFormats: { ru: "Любой", en: "Any format" },
    formats: {
      online: { ru: "Онлайн", en: "Online" },
      onsite: { ru: "Очно", en: "In person" },
      mixed: { ru: "Онлайн и очно", en: "Online and in person" },
    },
    age: { ru: "Ваш возраст", en: "Your age" },
    allAges: { ru: "Любой", en: "Any age" },
    ages: [
      { id: "13", from: 0, to: 13, name: { ru: "До 13 лет", en: "13 or younger" } },
      { id: "14", from: 14, to: 15, name: { ru: "14–15 лет", en: "14–15" } },
      { id: "16", from: 16, to: 17, name: { ru: "16–17 лет", en: "16–17" } },
      { id: "18", from: 18, to: 99, name: { ru: "18 и старше", en: "18 or older" } },
    ],
    due: { ru: "Дедлайн", en: "Deadline" },
    allDues: { ru: "Любая дата", en: "Any date" },
    dues: [
      { id: "14", days: 14, name: { ru: "В ближайшие 2 недели", en: "In the next 2 weeks" } },
      { id: "30", days: 30, name: { ru: "В ближайшие 30 дней", en: "In the next 30 days" } },
      { id: "60", days: 60, name: { ru: "В ближайшие 60 дней", en: "In the next 60 days" } },
    ],
    filters: { ru: "Фильтры", en: "Filters" },
    sort: { ru: "Сначала ближайшие", en: "Nearest first" },
    learn: { ru: "Подробнее", en: "Learn more" },
    close: { ru: "Закрыть", en: "Close" },
    // the picture on a card for each type
    icons: { "Summer program": "sun", Competition: "trophy", Scholarship: "cap", Olympiad: "award" },
    organizer: { ru: "Организатор", en: "Organiser" },
    who: { ru: "Кому подходит", en: "Who can apply" },
    checked: { ru: "Проверено", en: "Checked" },
    source: { ru: "Официальная страница", en: "Official page" },
    status: { ru: "Мой статус", en: "My status" },
    statuses: {
      interested: { ru: "Интересно", en: "Interested" },
      planning: { ru: "Готовлюсь", en: "Planning" },
      applied: { ru: "Подано", en: "Applied" },
      completed: { ru: "Завершено", en: "Completed" },
      dropped: { ru: "Не участвую", en: "Not pursuing" },
    },
    note: { ru: "Заметка для себя", en: "Note to yourself" },
    privacy: {
      ru: "Сохранённое, статусы и заметки хранятся только в этом браузере. Статус — ваша личная отметка: AVENIR не подаёт заявки за вас.",
      en: "Saved items, statuses and notes stay only in this browser. A status is your own mark: AVENIR does not apply for you.",
    },
    save: { ru: "Сохранить в Space", en: "Save to my Space" },
    saved: { ru: "Сохранено в Space", en: "Saved to my Space" },
    reset: { ru: "Сбросить", en: "Reset" },
    shown: { ru: ["возможность", "возможности", "возможностей"], en: ["opportunity", "opportunities"] },
    allItems: { ru: "Все возможности", en: "All opportunities" },
    until: { ru: "Подать до", en: "Apply by" },
    by: { ru: "До", en: "By" }, // the short form on a card
    closed: { ru: "Приём закрыт", en: "Closed on" },
    empty: { ru: "Ничего не нашлось. Попробуйте изменить фильтры.", en: "Nothing found. Try changing the filters." },
    over: { ru: "Сейчас открытых возможностей нет.", en: "There are no open opportunities right now." },
    items: [
      {
        id: "yale-young-global-scholars-2027",
        title: "Yale Young Global Scholars 2027",
        type: { ru: "Летняя программа", en: "Summer program" },
        country: { ru: "США", en: "USA" },
        organizer: "Yale University",
        format: "onsite",
        age: [16, 18],
        who: { ru: "Два года до выпуска или год до выпуска из школы, 16–18 лет на 18 июля 2027", en: "High school sophomores and juniors, aged 16–18 on July 18, 2027" },
        checked: "2026-12-25",
        deadline: "2027-01-06",
        info: {
          ru: "16–18 лет на 18 июля 2027. Заявка стоит $100, взнос могут отменить. Финансовая помощь покрывает до 100% обучения.",
          en: "Ages 16–18 on July 18, 2027. The application costs $100, and the fee can be waived. Financial aid covers up to 100% of tuition.",
        },
        url: "https://globalscholars.yale.edu/application-deadlines",
      },
      {
        id: "earth-prize-2027",
        title: "The Earth Prize 2027",
        type: { ru: "Конкурс", en: "Competition" },
        country: { ru: "Онлайн", en: "Online" },
        organizer: "The Earth Foundation",
        format: "online",
        age: [13, 19],
        who: { ru: "Школьники 13–19 лет из любой страны", en: "Secondary school students aged 13–19 from any country" },
        checked: "2026-12-25",
        deadline: "2027-01-10",
        info: {
          ru: "Экологические проекты школьников 13–19 лет, команда до 5 человек. Бесплатно. До 10 января нужно зарегистрироваться, до 31 января сдать проект.",
          en: "Environmental projects by school students aged 13–19, in teams of up to 5. Free. Register by January 10, submit the project by January 31.",
        },
        url: "https://www.theearthprize.org/competition",
      },
      {
        id: "diamond-challenge-2027",
        title: "Diamond Challenge 2027",
        type: { ru: "Конкурс", en: "Competition" },
        country: { ru: "США", en: "USA" },
        organizer: "University of Delaware, Horn Entrepreneurship",
        format: "mixed",
        age: [14, 18],
        who: { ru: "Школьники 14–18 лет; питч вживую или онлайн на выбор", en: "High school students aged 14–18; pitch live or online, your choice" },
        checked: "2026-12-25",
        deadline: "2027-01-14",
        info: {
          ru: "Идеи стартапов и социальных проектов. 14–18 лет, команда от 2 до 4 человек и взрослый наставник от 21 года.",
          en: "Ideas for startups and social ventures. Ages 14–18, a team of 2 to 4 and an adult advisor aged 21 or older.",
        },
        url: "https://diamondchallenge.org/competition/",
      },
      {
        id: "stipendium-hungaricum-2027",
        title: "Stipendium Hungaricum 2027/28",
        type: { ru: "Стипендия", en: "Scholarship" },
        country: { ru: "Венгрия", en: "Hungary" },
        organizer: "Tempus Public Foundation",
        format: "onsite",
        age: [18, 99],
        who: { ru: "Граждане стран-партнёров, которым к 31 августа 2027 исполнится 18", en: "Citizens of partner countries who are 18 by August 31, 2027" },
        checked: "2026-12-25",
        deadline: "2027-02-01",
        info: {
          ru: "Учёба в вузах Венгрии для граждан стран-партнёров, включая Казахстан, Кыргызстан и Узбекистан. Срок продлили с 15 января, но на части страниц стоит старая дата: лучше успеть до неё.",
          en: "Study at Hungarian universities for citizens of partner countries, including Kazakhstan, Kyrgyzstan and Uzbekistan. The deadline was moved from January 15, but some pages still show the old date, so it is safer to apply by then.",
        },
        url: "https://apply.stipendiumhungaricum.hu/",
      },
      {
        id: "space-settlement-contest-2027",
        title: "Space Settlement Contest 2027",
        type: { ru: "Конкурс", en: "Competition" },
        country: { ru: "Онлайн", en: "Online" },
        organizer: "National Space Society",
        format: "online",
        age: [11, 18],
        who: { ru: "Школьники 11–18 лет из любой страны, до 12 класса", en: "Students aged 11–18 from any country, up to grade 12" },
        checked: "2026-12-25",
        deadline: "2027-02-15",
        info: {
          ru: "Проект космического поселения, для школьников до 12 класса. Взнос $15, его могут отменить. Приём закрывается в 10:00 UTC.",
          en: "Design a space settlement. For school students up to grade 12. The $15 fee can be waived. Entries close at 10:00 UTC.",
        },
        url: "https://nss.org/nss-space-settlement-contest/about-the-contest/",
      },
      {
        id: "brunei-scholarship-2027",
        title: "Brunei Government Scholarship 2027/28",
        type: { ru: "Стипендия", en: "Scholarship" },
        country: { ru: "Бруней", en: "Brunei" },
        organizer: "Government of Brunei Darussalam",
        format: "onsite",
        age: [17, 35],
        who: { ru: "На 1 июля 2027: до 25 лет на бакалавриат и диплом, до 35 лет на магистратуру", en: "On July 1, 2027: up to 25 for bachelor's and diploma, up to 35 for master's" },
        checked: "2026-12-25",
        deadline: "2027-02-15",
        info: {
          ru: "Учёба в вузах Брунея без платы за обучение. Нужен английский: IELTS от 6.0 или другой тест из списка.",
          en: "Tuition-free study at universities in Brunei. English is required: IELTS 6.0 or higher, or another test from the list.",
        },
        url: "https://www.mfa.gov.bn/scholarships/applications",
      },
      {
        id: "summer-science-program-2027",
        title: "Summer Science Program 2027",
        type: { ru: "Летняя программа", en: "Summer program" },
        country: { ru: "США", en: "USA" },
        organizer: "SSP International",
        format: "onsite",
        age: [16, 18],
        who: { ru: "Предпоследний класс школы, от 16 и до 19 лет во время программы", en: "Students in their second-to-last year of school, 16 to 18 during the program" },
        checked: "2026-12-25",
        deadline: "2027-02-17",
        info: {
          ru: "Пять недель научных исследований, для предпоследнего класса школы. Нужен тест по английскому. Стоит $12 200, есть финансовая помощь. Заявки с 4 января.",
          en: "Five weeks of scientific research for students in their second-to-last year of school. An English test is required. Costs $12,200, financial aid is available. Applications open January 4.",
        },
        url: "https://ssp.org/application/",
      },
      {
        id: "mathcamp-2027",
        title: "Canada/USA Mathcamp 2027",
        type: { ru: "Летняя программа", en: "Summer program" },
        country: { ru: "США", en: "USA" },
        organizer: "Mathematics Foundation of America",
        format: "onsite",
        age: [13, 18],
        who: { ru: "Школьники 13–18 лет из любой страны", en: "Students aged 13–18 from any country" },
        checked: "2026-12-25",
        deadline: "2027-02-17",
        info: {
          ru: "Математика для школьников 13–18 лет, 27 июня – 1 августа 2027. От $0 до $8000 в зависимости от финансовой помощи. Заявки с 11 января.",
          en: "Maths for school students aged 13–18, June 27 – August 1, 2027. From $0 to $8,000 depending on financial aid. Applications open January 11.",
        },
        url: "https://www.mathcamp.org/admission/deadlines/",
      },
      {
        id: "genius-olympiad-2027",
        title: "GENIUS Olympiad 2027",
        type: { ru: "Олимпиада", en: "Olympiad" },
        country: { ru: "США", en: "USA" },
        organizer: "Terra Science and Education",
        format: "mixed",
        age: [13, 18],
        who: { ru: "Школьники 13–18 лет, которые ещё не поступили в вуз", en: "Students aged 13–18 who have not started university" },
        checked: "2026-12-25",
        deadline: "2027-03-01",
        info: {
          ru: "Проекты школьников 8–12 классов, финал 7–12 июня 2027. Заявка $75 за проект, участие в финале $695.",
          en: "Projects by students in grades 8–12, final June 7–12, 2027. $75 per project to apply, $695 to take part in the final.",
        },
        url: "https://geniusolympiad.org/",
      },
      {
        id: "technovation-2027",
        title: "Technovation Challenge 2027",
        type: { ru: "Конкурс", en: "Competition" },
        country: { ru: "Онлайн", en: "Online" },
        organizer: "Technovation",
        format: "online",
        age: [8, 18],
        who: { ru: "8–18 лет; есть трек для девушек и смешанный трек", en: "Ages 8–18; there is a girls' track and a mixed track" },
        checked: "2026-12-25",
        deadline: "2027-03-11",
        info: {
          ru: "Технологические проекты, 8–18 лет, команда до 5 человек. Бесплатно. До 11 марта нужно зарегистрироваться, до 5 мая сдать проект.",
          en: "Technology projects, ages 8–18, teams of up to 5. Free. Register by March 11, submit the project by May 5.",
        },
        url: "https://technovationchallenge.org/competition/",
      },
      {
        id: "beamline-for-schools-2027",
        title: "CERN Beamline for Schools 2027",
        type: { ru: "Конкурс", en: "Competition" },
        country: { ru: "Швейцария", en: "Switzerland" },
        organizer: "CERN",
        format: "mixed",
        age: [16, 19],
        who: { ru: "Старшеклассники от 16 лет, команда от 5 человек и взрослый куратор", en: "High school students aged 16 or older, a team of 5 or more and an adult coach" },
        checked: "2026-12-25",
        deadline: "2027-03-12",
        info: {
          ru: "Идея физического эксперимента, 16–19 лет, команда от 5 человек. Бесплатно. Победителям оплачивают поездку в CERN или в лабораторию в Германии.",
          en: "An idea for a physics experiment, ages 16–19, a team of 5 or more. Free. Winners get a paid trip to CERN or a laboratory in Germany.",
        },
        url: "https://beamlineforschools.cern/how-to-take-part/",
      },
      {
        id: "iaac-2027",
        title: "IAAC 2027",
        type: { ru: "Олимпиада", en: "Olympiad" },
        country: { ru: "Онлайн", en: "Online" },
        organizer: "IAAC",
        format: "online",
        who: { ru: "Старшеклассники и студенты вузов из любой страны", en: "High school and university students from any country" },
        checked: "2026-12-25",
        deadline: "2027-03-14",
        info: {
          ru: "Международное соревнование по астрономии и астрофизике для школьников и студентов из любой страны. Первый тур бесплатный, второй стоит 13 €, есть финансовая помощь.",
          en: "International astronomy and astrophysics competition for school and university students from any country. The first round is free, the second costs €13, financial aid is available.",
        },
        url: "https://iaac.space/en/",
      },
    ],
  },

  chapters: {
    title: { ru: "Глобальное сообщество. Локальный результат.", en: "A global community. Local impact." },
    text: {
      ru: "Создайте своё сообщество AVENIR в школе, университете, городе или стране.",
      en: "Start your own AVENIR community at a school or university, in a city or a country.",
    },
    active: { ru: "Chapter уже работает.", en: "the Chapter is already active." },
    globe: { ru: "Вращаемый глобус с огнями городов", en: "Rotatable globe with city lights" },
    // The globe and the lists show a city only after `active: true` is added to it, when its chapter really works.
    cities: [
      { id: "london", lat: 51.5, lon: -0.1, name: { ru: "Лондон", en: "London" } },
      { id: "berlin", lat: 52.5, lon: 13.4, name: { ru: "Берлин", en: "Berlin" } },
      { id: "lisbon", lat: 38.7, lon: -9.1, name: { ru: "Лиссабон", en: "Lisbon" } },
      { id: "istanbul", lat: 41.0, lon: 29.0, name: { ru: "Стамбул", en: "Istanbul" } },
      { id: "almaty", lat: 43.2, lon: 76.9, name: { ru: "Алматы", en: "Almaty" } },
      { id: "dubai", lat: 25.2, lon: 55.3, name: { ru: "Дубай", en: "Dubai" } },
      { id: "cairo", lat: 30.0, lon: 31.2, name: { ru: "Каир", en: "Cairo" } },
      { id: "lagos", lat: 6.5, lon: 3.4, name: { ru: "Лагос", en: "Lagos" } },
      { id: "nairobi", lat: -1.3, lon: 36.8, name: { ru: "Найроби", en: "Nairobi" } },
      { id: "capetown", lat: -33.9, lon: 18.4, name: { ru: "Кейптаун", en: "Cape Town" } },
    ],
  },

  start: {
    eyebrow: { ru: "Начните свою следующую главу", en: "Create your next chapter" },
    title: { ru: "Откройте AVENIR\nу себя.", en: "Build AVENIR\nwhere you are." },
    text: {
      ru: "Club — для школы или университета, Chapter — для города или страны. Отмечайте шаги по мере готовности.",
      en: "A Club is for a school or university, a Chapter is for a city or a country. Tick off the steps as you go.",
    },
    done: { ru: "Готово", en: "Done" },
    of: { ru: "из", en: "of" },
    write: { ru: "Заполнить заявку", en: "Fill in the application" },
    plans: [
      {
        id: "club",
        name: "Club",
        steps: [
          { ru: "Соберите 3–5 человек в школе или вузе", en: "Gather 3–5 people at your school or university" },
          { ru: "Выберите направление и куратора", en: "Choose a focus and a mentor" },
          { ru: "Отправьте заявку: о себе, мотивация и идея", en: "Send the application: about you, motivation and idea" },
          { ru: "Проведите первую встречу", en: "Hold your first meeting" },
        ],
      },
      {
        id: "chapter",
        name: "Chapter",
        steps: [
          { ru: "Соберите инициативную команду в своём городе или стране", en: "Gather a core team in your city or country" },
          { ru: "Опишите, что нужно молодым людям рядом с вами", en: "Describe what young people around you need" },
          { ru: "Отправьте заявку: о себе, мотивация и идея", en: "Send the application: about you, motivation and idea" },
          { ru: "Проведите первую открытую встречу", en: "Hold your first open meeting" },
        ],
      },
    ],
  },

  mission: {
    title: { ru: "Новая инфраструктура для следующего поколения.", en: "A new infrastructure for the next generation." },
    lead: {
      ru: "Маленькие шаги сегодня создают *глобальные возможности* завтра.",
      en: "Small steps today create *global opportunities* tomorrow.",
    },
    paragraphs: [
      {
        ru: "Мы верим, что потенциал не должен зависеть от географии, происхождения или доступа к ресурсам.",
        en: "We believe that potential should not be limited by geography, background or access to resources.",
      },
      {
        ru: "Как построить успешное будущее, учиться за рубежом и расти глобально уже сейчас, будучи подростком или студентом? Ответ прост: через опыт, правильное окружение и постоянный рост.",
        en: "How do you build a successful future, study abroad and grow globally right now, as a teenager or a student? The answer is simple: through experience, the right community and constant growth.",
      },
      {
        ru: "AVENIR — больше, чем медиаплатформа с подборками. Это международное пространство для амбициозных людей, которые хотят выйти за рамки школьной или университетской программы, изменить мышление и построить сильное будущее своими руками.",
        en: "AVENIR is more than just a media platform with roundups. It is an international space for ambitious people who want to grow beyond their school or university program, change their mindset and build a strong future with their own hands.",
      },
      {
        ru: "Мы знаем, как трудно самостоятельно искать информацию, разбираться в дедлайнах и верить в себя. Мы создали AVENIR, чтобы доказать: большие международные возможности открыты каждому.",
        en: "We know how hard it can be to look for information on your own, figure out deadlines and believe in yourself. We created AVENIR to prove that big international opportunities are open to everyone.",
      },
    ],
  },

  impact: {
    title: { ru: "Маленькие шаги. Глобальный результат.", en: "Small steps. Global impact." },
    open: { ru: "возможностей с открытым приёмом сегодня", en: "opportunities open today" },
    stats: [
      { value: { ru: "1 275", en: "1,275" }, label: { ru: "подписчиков в Telegram, декабрь 2026", en: "Telegram followers, December 2026" } },
      { value: { ru: "7 дней", en: "7 days" }, label: { ru: "длился осенний фестиваль, октябрь 2026", en: "of the autumn festival, October 2026" } },
    ],
  },

  projects: {
    title: { ru: "Проекты и инициативы", en: "Projects and initiatives" },
    text: { ru: "Что AVENIR уже запускал и куда можно присоединиться.", en: "What AVENIR has launched and what you can join." },
    items: [
      {
        title: "AVENIR Autumn Festival",
        kind: { ru: "Фестиваль, онлайн", en: "Festival, online" },
        text: {
          ru: "Бесплатный онлайн-фестиваль: стипендии, гранты, международные программы, вебинары и конкурсы.",
          en: "A free online festival: scholarships, grants, international programs, webinars and competitions.",
        },
        details: {
          ru: "19–25 октября 2026, прошёл. Информационные партнёры: Mentoria, Verba Club, Launchzone, Econ for Teens, AILA, Venture KZ и другие.",
          en: "October 19–25, 2026, finished. Media partners: Mentoria, Verba Club, Launchzone, Econ for Teens, AILA, Venture KZ and others.",
        },
      },
      {
        title: "Project Showcase",
        kind: { ru: "Конкурс, онлайн", en: "Competition, online" },
        text: {
          ru: "Конкурс проектов фестиваля: проблема, идея, решение, проект, питч перед жюри.",
          en: "The festival's project competition: problem, idea, solution, project, pitch to a jury.",
        },
      },
      {
        title: "A Message to You",
        kind: { ru: "Медиа, онлайн", en: "Media, online" },
        text: {
          ru: "Видеосоветы блогеров и ребят, уже добившихся результатов.",
          en: "Video advice from bloggers and young people who have already achieved results.",
        },
      },
      {
        title: { ru: "Команда AVENIR", en: "AVENIR team" },
        kind: { ru: "Набор, онлайн", en: "Open call, online" },
        text: {
          ru: "Ищем Content Creators: идеи, съёмка и монтаж Reels и TikTok.",
          en: "Looking for Content Creators: ideas, filming and editing for Reels and TikTok.",
        },
        url: "contact.html?topic=team",
        action: { ru: "Написать команде", en: "Write to the team" },
      },
    ],
  },

  partners: {
    title: { ru: "Давайте создавать возможности вместе", en: "Let's create opportunities together" },
    text: {
      ru: "Мы работаем с организациями, учебными заведениями и инициативами, которые верят в новое поколение.",
      en: "We collaborate with organizations, educational institutions and initiatives that believe in empowering the next generation.",
    },
    cta: { ru: "Стать партнёром", en: "Become a Partner" },
    items: [
      {
        title: { ru: "Расскажите о возможности", en: "Share an opportunity" },
        text: {
          ru: "Стипендия, конкурс, программа или стажировка: пришлите официальную страницу, и мы рассмотрим её для каталога.",
          en: "A scholarship, competition, program or internship: send the official page, and we will consider it for the catalogue.",
        },
      },
      {
        title: { ru: "Проведите событие с нами", en: "Run an event with us" },
        text: {
          ru: "Вебинар, конкурс или фестиваль. Осенний фестиваль 2026 уже прошёл с информационными партнёрами.",
          en: "A webinar, a competition or a festival. The 2026 Autumn Festival already had media partners.",
        },
      },
      {
        title: { ru: "Откройте клуб у себя", en: "Open a club" },
        href: "chapters.html",
        text: {
          ru: "AVENIR Club в школе или вузе начинается с четырёх шагов.",
          en: "An AVENIR Club at your school or university starts with four steps.",
        },
      },
    ],
  },

  join: {
    eyebrow: { ru: "Ваш AVENIR начинается здесь", en: "Your AVENIR starts here" },
    title: { ru: "Начните свою следующую главу.", en: "Build your next chapter." },
    lead: {
      ru: "Один аккаунт для всей экосистемы: сохраняйте возможности, ведите заявки и расскажите о себе в профиле.",
      en: "One account for the whole ecosystem: save opportunities, track applications and tell your story in a profile.",
    },
    go: { ru: "Создать аккаунт", en: "Create account" },
    platform: { ru: "Смотреть возможности", en: "See opportunities" },
    club: { ru: "Открыть Club или Chapter", en: "Start a Club or a Chapter" },
    closed: {
      lead: {
        ru: "Аккаунты скоро откроются. Уже сейчас можно искать возможности, сохранять их в Space и подать заявку на свой Club или Chapter.",
        en: "Accounts open soon. Today you can already explore opportunities, save them in Space and apply to start your own Club or Chapter.",
      },
    },
  },

  about: {
    eyebrow: { ru: "Об AVENIR", en: "About AVENIR" },
    title: { ru: "Потенциал не знает границ.", en: "Potential has no borders." },
    text: { ru: "Инфраструктура для нового поколения.", en: "Infrastructure for the next generation of impact." },
    end: {
      title: { ru: "Связаны амбициями.\nСтроим надолго.", en: "Connected by ambition.\nBuilt for the long term." },
      text: {
        ru: "Space — ваша личная основа. Pulse соединит ваши идеи с другими людьми, Vision даст проектам сцену, а Clubs и Chapters приведут экосистему в вашу школу и ваш город.",
        en: "Space gives you a personal foundation. Pulse will connect your ideas with others, Vision will give your work a stage, and Clubs and Chapters bring the ecosystem to your school and your city.",
      },
      go: { ru: "Найти своё начало", en: "Find your beginning" },
    },
    story: {
      title: { ru: "Зачем мы это делаем", en: "Our reason for being" },
      lead: { ru: "Маленькие шаги сегодня создают глобальные возможности завтра.", en: "Small steps today create global opportunities tomorrow." },
      paragraphs: [
        {
          ru: "Мы знаем, как трудно самостоятельно искать информацию, разбираться в дедлайнах и верить в себя. Мы создали AVENIR, чтобы доказать: большие международные возможности открыты каждому.",
          en: "We know how hard it can be to look for information on your own, figure out deadlines and believe in yourself. We created AVENIR to prove that big international opportunities are open to everyone.",
        },
        {
          ru: "AVENIR делает возможности доступнее, соединяет целеустремлённых людей и помогает молодым создавать то, что для них важно.",
          en: "AVENIR exists to make opportunities more accessible, connect ambitious minds and empower young people to build something meaningful.",
        },
      ],
    },
    goals: {
      title: { ru: "Миссия и видение", en: "Mission and vision" },
      items: [
        {
          title: { ru: "Наша миссия", en: "Our mission" },
          text: {
            ru: "Делать возможности доступнее, соединять целеустремлённых молодых людей и помогать новому поколению менять мир к лучшему.",
            en: "To make opportunities more accessible, connect ambitious young people and empower the next generation to create meaningful impact.",
          },
        },
        {
          title: { ru: "Наше видение", en: "Our vision" },
          text: {
            ru: "Мир, в котором у каждого молодого человека есть ресурсы, связи и возможности, чтобы раскрыть свой потенциал.",
            en: "A world where every young person has the resources, connections and opportunities to realize their potential.",
          },
        },
        {
          title: { ru: "Наша философия", en: "Our philosophy" },
          text: {
            ru: "Мы верим, что потенциал не должен зависеть от географии, происхождения или доступа к ресурсам.",
            en: "We believe that potential should not be limited by geography, background or access to resources.",
          },
        },
      ],
    },
    values: {
      title: { ru: "Наши ценности", en: "Our values" },
      items: [
        { title: { ru: "Доступность", en: "Access" }, text: { ru: "Делаем возможности доступнее.", en: "Making opportunities more accessible." } },
        { title: { ru: "Связи", en: "Connection" }, text: { ru: "Объединяем целеустремлённых людей.", en: "Bringing ambitious people together." } },
        { title: { ru: "Результат", en: "Impact" }, text: { ru: "Помогаем идеям становиться настоящими проектами.", en: "Helping ideas become real projects." } },
      ],
    },
    approach: {
      title: { ru: "Как мы строим экосистему", en: "How we build the ecosystem" },
      text: { ru: "Шаг за шагом. Здесь видно, что уже работает, а что ещё в разработке.", en: "Step by step. Here you can see what already works and what is still being built." },
      more: [
        {
          title: { ru: "Один аккаунт", en: "One account" }, status: "live", href: "account.html",
          text: { ru: "Сейчас он открывает Space и профиль, а позже подойдёт для Pulse и Vision.", en: "Today it opens Space and your profile, and later it will work in Pulse and Vision." },
          closed: { status: "soon", href: "", text: { ru: "Один аккаунт для Space, Pulse и Vision.", en: "One account for Space, Pulse and Vision." } },
        },
        {
          title: "AVENIR Clubs & Chapters", href: "chapters.html",
          text: { ru: "Их запускают сами участники: в своей школе, университете, городе или стране.", en: "Members start them where they are: at their school or university, in their city or country." },
        },
        {
          title: { ru: "Наши принципы", en: "Our principles" }, href: "privacy.html",
          text: { ru: "Только реальные данные, ссылка на первоисточник и минимум личной информации.", en: "Only real data, a link to the original source and as little personal information as possible." },
        },
        {
          title: { ru: "Куда мы идём", en: "Where we are going" },
          text: { ru: "От сайта к экосистеме, где можно рассказать о себе, найти возможность, общаться и продвигать свои проекты.", en: "From a website to an ecosystem where you can introduce yourself, find opportunities, talk to others and promote your projects." },
        },
      ],
    },
    team: {
      title: { ru: "Команда", en: "Team" },
      text: { ru: "Имена и фотографии мы публикуем только с разрешения каждого человека.", en: "We publish names and photos only with each person's permission." },
      cta: { ru: "Присоединиться к команде", en: "Join the team" },
      roles: [
        { title: { ru: "Основатель", en: "Founder" }, text: { ru: "Задаёт направление AVENIR.", en: "Sets the direction of AVENIR." } },
        { title: { ru: "Основная команда", en: "Core team" }, text: { ru: "Платформа, контент, события и партнёрства.", en: "The platform, content, events and partnerships." } },
        { title: { ru: "Локальные лидеры", en: "Local leaders" }, text: { ru: "Запускают Clubs и Chapters и ведут их.", en: "Start Clubs and Chapters and run them." } },
        { title: { ru: "Участники проектов", en: "Contributors" }, text: { ru: "Помогают с отдельными задачами: идеи, съёмка, монтаж, тексты.", en: "Help with single tasks: ideas, filming, editing, writing." } },
      ],
    },
    people: [],
  },

  pulse: {
    eyebrow: "AVENIR Pulse",
    title: { ru: "Идеи в движении.", en: "Ideas in motion." },
    text: { ru: "Пространство сообщества, где целеустремлённые люди находят друг друга.", en: "A community-driven space connecting ambitious individuals." },
    room: { ru: "Место для новых разговоров.", en: "Make room for new conversations." },
    roomText: { ru: "Сообщество ещё не открыто: мы его строим. Ниже то, что мы планируем, и план может измениться.", en: "The community space is not open yet: we are building it. Below is the plan, and it may change." },
    plan: { ru: "Что мы строим", en: "What we are building" },
    items: [
      { title: { ru: "Лента сообщества", en: "Community feed" }, text: { ru: "Посты людей и проектов, на которые вы подписаны.", en: "Posts from the people and projects you follow." } },
      { title: { ru: "Посты и обсуждения", en: "Posts and discussions" }, text: { ru: "Текст, фото и разговор в комментариях.", en: "Text, photos and a conversation in the comments." } },
      { title: { ru: "Сообщества по интересам", en: "Communities by interest" }, text: { ru: "Группы вокруг предмета, страны или цели.", en: "Groups around a subject, a country or a goal." } },
      { title: { ru: "Знакомства", en: "Networking" }, text: { ru: "Найти тех, кто готовится к той же программе или делает похожий проект.", en: "Find people who are applying to the same program or building something similar." } },
      { title: { ru: "Подписки", en: "Following" }, text: { ru: "Следить за авторами и проектами, которые вам нравятся.", en: "Keep up with the creators and projects you like." } },
      { title: { ru: "Обмен идеями", en: "Sharing ideas" }, text: { ru: "Показать идею на раннем этапе и спросить мнение.", en: "Show an early idea and ask what others think." } },
    ],
    now: { ru: "Что можно сделать сейчас", en: "What you can do now" },
    tiles: [
      { icon: "compass", href: "discover.html", title: { ru: "Посмотреть возможности", en: "See opportunities" }, text: { ru: "Стипендии, конкурсы и программы с дедлайнами. Без регистрации.", en: "Scholarships, competitions and programs with deadlines. No account needed." } },
      { icon: "send", href: "contact.html?topic=other", title: { ru: "Рассказать, что вам нужно", en: "Tell us what you need" }, text: { ru: "Для чего вам пригодился бы Pulse? Напишите команде.", en: "What would you use Pulse for? Write to the team." } },
    ],
  },

  vision: {
    eyebrow: "AVENIR Vision",
    title: { ru: "Сцена для того, что вы создаёте.", en: "A stage for what you build." },
    text: { ru: "Проекты, исследования, творческие работы и инициативы, которым есть что сказать.", en: "Projects, research, creative work and initiatives with something to say." },
    room: { ru: "Место для важной работы.", en: "Make room for meaningful work." },
    roomText: { ru: "Витрина проектов и приём заявок ещё не открыты: мы их строим. Ниже то, что мы планируем, и план может измениться.", en: "The project showcase and submissions are not open yet: we are building them. Below is the plan, and it may change." },
    plan: { ru: "Что мы строим", en: "What we are building" },
    items: [
      { title: { ru: "Витрина проектов", en: "Project showcases" }, text: { ru: "Страница проекта: команда, идея и её история.", en: "A page for a project: the team, the idea and its story." } },
      { title: { ru: "Истории основателей", en: "Founder stories" }, text: { ru: "Как всё начиналось, от первого лица.", en: "How it all started, told by the people behind it." } },
      { title: { ru: "Продвижение инициатив", en: "Initiative promotion" }, text: { ru: "Показать инициативу за пределами своей школы или города.", en: "Show an initiative to people outside your school or city." } },
      { title: { ru: "Творческие портфолио", en: "Creative portfolios" }, text: { ru: "Дизайн, видео, музыка и другие работы в одном месте.", en: "Design, video, music and other work in one place." } },
      { title: { ru: "Поиск проектов", en: "Project discovery" }, text: { ru: "Находить проекты по теме и те, к которым хочется присоединиться.", en: "Find projects by topic, and ones you would like to join." } },
      { title: { ru: "Внимание сообщества", en: "Community visibility" }, text: { ru: "Каждую заявку перед публикацией смотрит команда AVENIR.", en: "The AVENIR team reviews every project before it goes live." } },
    ],
    now: { ru: "Что можно сделать сейчас", en: "What you can do now" },
    tiles: [
      { icon: "send", href: "contact.html?topic=project", title: { ru: "Рассказать о проекте", en: "Tell us about your project" }, text: { ru: "Напишите команде, что вы делаете, пока Vision строится.", en: "Write to the team about what you are making while Vision is being built." } },
      { icon: "trophy", href: "discover.html", title: { ru: "Найти конкурс", en: "Find a competition" }, text: { ru: "В каталоге есть конкурсы, куда можно подать проект уже сейчас.", en: "The catalogue lists competitions you can enter with a project today." } },
    ],
  },

  chaptersPage: {
    eyebrow: "AVENIR Clubs & Chapters",
    title: { ru: "Локальное начало. Глобальные возможности.", en: "Local beginnings. Global possibilities." },
    // shown while no city has `active: true`
    quiet: {
      ru: "Сеть только создаётся. Мы приглашаем тех, кто откроет первые Clubs и Chapters, поэтому списка городов пока нет.",
      en: "A network in the making. We are inviting people to start the first Clubs and Chapters, so no locations are listed yet.",
    },
    label: { ru: "Локальные корни. Глобальный охват.", en: "Local roots. Global reach." },
    card: { ru: "Сообщества AVENIR в школе, университете, городе или стране.", en: "AVENIR communities at a school or university, in a city or a country." },
    text: {
      ru: "AVENIR — не только платформа с возможностями и полезными материалами, но и сообщество, где участники сами создают новое. Начните своё.",
      en: "AVENIR is more than a platform with opportunities and useful materials. It is a community where members create new things themselves. Start your own.",
    },
    what: { ru: "В чём разница", en: "What is the difference" },
    can: { ru: "Чем можно заниматься", en: "What you can do" },
    // `text` is the short version for the home page
    items: [
      {
        id: "club", icon: "cap", title: "Clubs",
        text: { ru: "Сообщества внутри школы, университета или другой образовательной организации.", en: "Communities inside a school, a university or another educational organisation." },
        where: { ru: "Внутри одной школы, университета или другой образовательной организации", en: "Inside one school, university or other educational organisation" },
        goal: {
          ru: "Club объединяет заинтересованных участников. Здесь обмениваются идеями, работают над проектами и вместе изучают новые направления.",
          en: "A Club brings interested people together to exchange ideas, work on projects and explore new fields.",
        },
        list: [
          { ru: "Встречи и образовательные воркшопы", en: "Meetings and educational workshops" },
          { ru: "Собственные бизнес- и социальные проекты", en: "Your own business and social projects" },
          { ru: "Обсуждение исследований и актуальных тем", en: "Discussions of research and current topics" },
          { ru: "Обмен международными возможностями и помощь друг другу с заявками", en: "Sharing international opportunities and helping each other apply" },
          { ru: "Мероприятия для других учеников", en: "Events for other students" },
          { ru: "Статьи, подборки и образовательные материалы", en: "Articles, roundups and educational materials" },
        ],
        note: {
          ru: "Направления каждый клуб выбирает сам: один — предпринимательство, другой — исследования, технологии или международное образование.",
          en: "Every club chooses its own focus: one may prefer entrepreneurship, another research, technology or international education.",
        },
      },
      {
        id: "chapter", icon: "earth", title: "Chapters",
        text: { ru: "Представительства AVENIR в городе или стране для участников из разных школ и университетов.", en: "AVENIR in a city or a country, for members from different schools and universities." },
        where: { ru: "В городе или стране, для участников из разных школ и университетов", en: "In a city or a country, for members from different schools and universities" },
        goal: {
          ru: "Chapter — это представительство AVENIR. Он развивает локальное сообщество и не ограничивается одной школой или университетом.",
          en: "A Chapter represents AVENIR locally. It grows the local community and is not limited to one school or university.",
        },
        list: [
          { ru: "Локальные встречи участников AVENIR", en: "Local meetings of AVENIR members" },
          { ru: "Образовательные мероприятия и воркшопы", en: "Educational events and workshops" },
          { ru: "Встречи с представителями университетов и разных индустрий", en: "Meetings with people from universities and different industries" },
          { ru: "Совместные социальные и образовательные инициативы", en: "Joint social and educational initiatives" },
          { ru: "Сотрудничество с другими молодёжными организациями", en: "Work with other youth organisations" },
          { ru: "Локальные подборки возможностей и программ", en: "Local roundups of opportunities and programs" },
        ],
        note: {
          ru: "Например, Chapter в Берлине сможет объединять школьников и студентов из разных учебных заведений города, проводить встречи и развивать свои инициативы.",
          en: "For example, a Chapter in Berlin could bring together school and university students from across the city, hold meetings and develop its own initiatives.",
        },
      },
    ],
    active: { ru: "Где уже есть Chapters", en: "Where Chapters already work" },
    gain: {
      title: { ru: "Что получают участники", en: "What members get" },
      items: [
        { title: { ru: "Международное сообщество", en: "An international community" }, text: { ru: "Вы становитесь его частью вместе с участниками из других школ, городов и стран.", en: "You become part of it, together with members from other schools, cities and countries." } },
        { title: { ru: "Реальный опыт", en: "Real experience" }, text: { ru: "Организация мероприятий, управление командой, собственные проекты и работа с другими организациями.", en: "Organising events, leading a team, running your own projects and working with other organisations." } },
        { title: { ru: "Материалы и поддержка", en: "Materials and support" }, text: { ru: "AVENIR будет предоставлять методические материалы и поддержку центральной команды.", en: "AVENIR will provide guides and support from the central team." } },
        { title: { ru: "Видимость", en: "Visibility" }, text: { ru: "О том, что делают локальные сообщества, можно будет рассказывать на платформах AVENIR.", en: "Local communities will be able to share what they do on AVENIR's platforms." } },
      ],
    },
    lead: { ru: "Кто может запустить Club или Chapter", en: "Who can start a Club or a Chapter" },
    leadText: {
      ru: "Инициативные участники, которые хотят развивать AVENIR в своей школе, университете, городе или стране. Для этого нужно заполнить заявку.",
      en: "Proactive members who want to grow AVENIR at their school or university, in their city or country. To start, fill in an application.",
    },
    why: {
      ru: "Нам важно не только желание получить новую позицию, но и понимание того, что вы хотите создать.",
      en: "We look for more than the wish to get a new position. We want to see that you know what you want to create.",
    },
    tell: { ru: "В заявке расскажите", en: "In the application, tell us" },
    leader: { ru: "Стать локальным лидером", en: "Become a Local Leader" },
    club: { ru: "Открыть AVENIR Club", en: "Start an AVENIR Club" },
  },

  partnersPage: {
    eyebrow: { ru: "Партнёрам", en: "Partnerships" },
    title: { ru: "Давайте создавать возможности вместе", en: "Let's create opportunities together" },
    text: {
      ru: "Мы работаем с организациями, учебными заведениями и инициативами, которые верят в новое поколение.",
      en: "We collaborate with organizations, educational institutions and initiatives that believe in empowering the next generation.",
    },
    ways: { ru: "Форматы партнёрства", en: "Ways to work together" },
    cta: { ru: "Стать партнёром", en: "Become a Partner" },
    items: [
      { title: { ru: "Образовательные партнёрства", en: "Educational partnerships" }, text: { ru: "Школы, вузы и курсы: материалы, выступления и программы для учащихся.", en: "Schools, universities and courses: materials, talks and programs for students." } },
      { title: { ru: "Совместные события", en: "Event collaborations" }, text: { ru: "Вебинар, конкурс или фестиваль, который мы проводим вместе.", en: "A webinar, a competition or a festival we hold together." } },
      { title: { ru: "Продвижение программ", en: "Program promotion" }, text: { ru: "Пришлите официальную страницу программы, стипендии или стажировки, и мы рассмотрим её для каталога.", en: "Send the official page of a program, scholarship or internship, and we will consider it for the catalogue." } },
      { title: { ru: "Инициативы сообщества", en: "Community initiatives" }, text: { ru: "Поддержка проектов, Clubs и Chapters.", en: "Support for projects, Clubs and Chapters." } },
      { title: { ru: "Вовлечение молодёжи", en: "Youth engagement" }, text: { ru: "Разговор с подростками и студентами, которые ищут свой следующий шаг.", en: "A conversation with teenagers and students who are looking for their next step." } },
      { title: { ru: "Спонсорство", en: "Sponsorships" }, text: { ru: "Помощь событию, призовому фонду или проекту.", en: "Support for an event, a prize or a project." } },
    ],
    past: { ru: "Уже сделали вместе", en: "Already done together" },
  },

  /* Contact form. It prepares an email; the visitor sends it. A link such as contact.html?topic=club opens it on that topic. */
  write: {
    eyebrow: { ru: "Связь", en: "Contact" },
    title: { ru: "Написать команде", en: "Write to the team" },
    text: { ru: "Выберите тему, напишите сообщение и отправьте его из своей почты.", en: "Choose a topic, write your message and send it from your own email." },
    topic: { ru: "Тема", en: "Topic" },
    topics: [
      { id: "partner", name: { ru: "Партнёрство", en: "Partnership" }, hint: { ru: "Расскажите, кто вы, что хотите сделать вместе и когда.", en: "Say who you are, what you would like to do together and when." } },
      { id: "club", apply: true, name: "AVENIR Club", place: { ru: "Школа, университет или организация", en: "School, university or organisation" } },
      { id: "chapter", apply: true, name: "AVENIR Chapter", place: { ru: "Город или страна", en: "City or country" } },
      { id: "opportunity", name: { ru: "Возможность в каталог", en: "Opportunity for the catalogue" }, hint: { ru: "Название, дедлайн и ссылка на официальную страницу.", en: "The name, the deadline and a link to the official page." } },
      { id: "team", name: { ru: "Хочу в команду", en: "Join the team" }, hint: { ru: "Что вы умеете и сколько времени готовы уделять. Можно приложить ссылку на работы.", en: "What you can do and how much time you have. A link to your work helps." } },
      { id: "project", name: { ru: "Мой проект", en: "My project" }, hint: { ru: "Что вы делаете, для кого и на каком вы этапе.", en: "What you are making, who it is for and how far you are." } },
      { id: "other", name: { ru: "Другое", en: "Something else" }, hint: { ru: "Вопрос, идея или ошибка на сайте.", en: "A question, an idea or a mistake on the site." } },
    ],
    // Topics with `apply: true` are an application: these questions replace the message field.
    apply: {
      title: { ru: "Заявка", en: "Application" },
      open: { ru: "Подать заявку", en: "Apply to start your own" },
      role: { ru: "Что вы хотите открыть", en: "What would you like to start" },
      note: { ru: "Хватит 2–4 предложений на каждый вопрос.", en: "Two to four sentences for each question are enough." },
      empty: { ru: "Ответьте на все вопросы, чтобы продолжить.", en: "Answer every question to continue." },
      asks: [
        { id: "about", name: { ru: "О себе", en: "About you" }, hint: { ru: "Кто вы, чем увлекаетесь и какой у вас опыт.", en: "Who you are, what you are into and what you have done before." } },
        { id: "motive", name: { ru: "Мотивация", en: "Motivation" }, hint: { ru: "Почему вы хотите развивать AVENIR у себя.", en: "Why you want to grow AVENIR where you are." } },
        { id: "idea", name: { ru: "Идея сообщества", en: "Your idea" }, hint: { ru: "Что вы хотите создать, для кого и с чего начнёте.", en: "What you want to create, who it is for and where you will start." } },
      ],
    },
    name: { ru: "Как к вам обращаться", en: "Your name" },
    place: { ru: "Город, школа или организация", en: "City, school or organisation" },
    message: { ru: "Сообщение", en: "Message" },
    safe: { ru: "Не указывайте домашний адрес, телефон и документы.", en: "Leave out your home address, phone number and documents." },
    empty: { ru: "Напишите сообщение, чтобы продолжить.", en: "Write a message to continue." },
    go: { ru: "Открыть письмо", en: "Open the email" },
    gmail: { ru: "Открыть в Gmail", en: "Open in Gmail" },
    copy: { ru: "Скопировать текст", en: "Copy the text" },
    opened: { ru: "Текст скопирован: если письмо не открылось, вставьте его в свою почту.", en: "Text copied: if the email did not open, paste it into your mailbox." },
    copied: { ru: "Текст скопирован", en: "Text copied" },
    failed: { ru: "Не удалось скопировать. Выделите текст и скопируйте его вручную.", en: "Copying did not work. Select the text and copy it by hand." },
    note: { ru: "Сайт не сохраняет и не отправляет то, что вы написали. Письмо отправляете вы сами.", en: "The site does not store or send what you write. You send the email yourself." },
    direct: { ru: "Или напишите напрямую", en: "Or write directly" },
  },


  /* Sign-up, sign-in and profile pages */
  account: {
    eyebrow: { ru: "Ваш AVENIR начинается здесь", en: "Your AVENIR starts here" },
    join: {
      title: { ru: "Начните свою следующую главу.", en: "Build your next chapter." },
      text: { ru: "Один аккаунт для всей экосистемы AVENIR: сохранённое, заявки и профиль в одном месте.", en: "One account for the whole AVENIR ecosystem: saved opportunities, applications and your profile in one place." },
      go: { ru: "Создать аккаунт", en: "Create account" },
      have: { ru: "Уже с нами? Войти", en: "Already a member? Log in" },
    },
    in: {
      title: { ru: "С возвращением.", en: "Welcome back." },
      text: { ru: "Войдите, чтобы увидеть профиль и сохранённые возможности.", en: "Log in to see your profile and saved opportunities." },
      go: { ru: "Войти", en: "Log in" },
      forgot: { ru: "Забыли пароль?", en: "Forgot your password?" },
      none: { ru: "Нет аккаунта? Создать", en: "No account yet? Create one" },
    },
    sent: {
      title: { ru: "Проверьте почту", en: "Check your email" },
      text: { ru: "Мы отправили письмо со ссылкой. Откройте её, чтобы завершить регистрацию.", en: "We sent you a link. Open it to finish signing up." },
      hint: { ru: "Письма нет? Посмотрите в папке «Спам». Если аккаунт с этой почтой уже есть, просто войдите.", en: "No email? Look in the spam folder. If this email already has an account, just log in." },
      again: { ru: "Отправить ещё раз", en: "Send it again" },
      done: { ru: "Письмо отправлено ещё раз", en: "Sent again" },
    },
    forgot: {
      title: { ru: "Новый пароль", en: "Reset your password" },
      text: { ru: "Введите почту, и мы пришлём ссылку для нового пароля.", en: "Enter your email and we will send a link to set a new password." },
      go: { ru: "Прислать ссылку", en: "Send the link" },
      done: { ru: "Если аккаунт с этой почтой есть, ссылка уже в пути.", en: "If this email has an account, the link is on its way." },
    },
    fresh: {
      title: { ru: "Придумайте новый пароль", en: "Choose a new password" },
      text: { ru: "После этого вы сразу окажетесь в своём аккаунте.", en: "After that you go straight to your account." },
      go: { ru: "Сохранить пароль", en: "Save password" },
      done: { ru: "Пароль изменён", en: "Password changed" },
    },
    start: {
      title: { ru: "Расскажите о себе", en: "Set up your profile" },
      text: { ru: "Обязательны только имя и username. Профиль видите только вы, пока сами его не откроете.", en: "Only your name and username are required. Nobody else sees your profile until you open it." },
      go: { ru: "Готово", en: "Finish" },
    },
    home: {
      title: { ru: "Привет", en: "Hello" },
      text: { ru: "Ваш профиль и всё, что вы сохранили.", en: "Your profile and everything you saved." },
      edit: { ru: "Изменить профиль", en: "Edit profile" },
      preview: { ru: "Как видят другие", en: "Preview" },
      settings: { ru: "Настройки", en: "Settings" },
      out: { ru: "Выйти", en: "Sign out" },
      saved: { ru: "Сохранённые возможности", en: "Saved opportunities" },
      mine: { ru: "Мои заявки", en: "My applications" },
      following: { ru: "Подписки", en: "Following" },
      system: { ru: "Вы подписаны на AVENIR", en: "Following AVENIR" },
      systemText: { ru: "Обновления платформы. Эта подписка есть у каждого аккаунта.", en: "Platform updates. Every account has this follow." },
    },
    edit: {
      title: { ru: "Мой профиль", en: "Edit profile" },
      text: { ru: "Заполняйте только то, чем хотите поделиться. Не указывайте домашний адрес, телефон и документы.", en: "Fill in only what you want to share. Leave out your home address, phone number and documents." },
      go: { ru: "Сохранить", en: "Save profile" },
      done: { ru: "Профиль сохранён", en: "Profile saved" },
      back: { ru: "Назад", en: "Back" },
      only: { ru: "Вижу только я", en: "Only me" },
      comma: { ru: "Через запятую", en: "Separate with commas" },
    },
    settings: {
      title: { ru: "Настройки", en: "Settings" },
      text: { ru: "Пароль, ваши данные и удаление аккаунта.", en: "Your password, your data and deleting the account." },
      password: { ru: "Изменить пароль", en: "Change password" },
      data: { ru: "Мои данные", en: "My data" },
      dataText: { ru: "Файл со всем, что AVENIR хранит о вас: профиль, подписки, сохранённое и заметки.", en: "A file with everything AVENIR stores about you: profile, follows, saved items and notes." },
      download: { ru: "Скачать", en: "Download" },
      remove: { ru: "Удалить аккаунт", en: "Delete account" },
      removeText: { ru: "Профиль, сохранённое и заметки удалятся сразу и навсегда.", en: "Your profile, saved items and notes are deleted at once and for good." },
    },
    gone: {
      title: { ru: "Аккаунт удалён", en: "Account deleted" },
      text: { ru: "Все данные аккаунта удалены. Каталог по-прежнему работает без входа.", en: "All account data is gone. The catalogue still works without an account." },
    },
    closed: {
      title: { ru: "Аккаунты скоро откроются", en: "Accounts open soon" },
      text: { ru: "Каталог уже работает без входа: сохраняйте возможности и отмечайте заявки.", en: "The catalogue already works without one: save opportunities and track your applications." },
    },
    space: { ru: "Смотреть возможности", en: "See opportunities" },
    fields: {
      full_name: { ru: "Имя", en: "Name" },
      nameHolder: { ru: "Как к вам обращаться", en: "What should we call you?" },
      email: { ru: "Почта", en: "Email" },
      password: { ru: "Пароль", en: "Password" },
      passwordHint: { ru: "Не короче 8 символов", en: "At least 8 characters" },
      current: { ru: "Текущий пароль", en: "Current password" },
      fresh: { ru: "Новый пароль", en: "New password" },
      show: { ru: "Показать", en: "Show" },
      hide: { ru: "Скрыть", en: "Hide" },
      age: { ru: "Мне 13 лет или больше", en: "I am 13 or older" },
      agree: { ru: "Я принимаю *условия использования* и прочитал(а), *какие данные* собирает AVENIR", en: "I accept the *Terms of Use* and have read the *Privacy Policy*" },
      follow: { ru: "Аккаунт автоматически подписывается на AVENIR Official, чтобы получать обновления платформы.", en: "Your account automatically follows AVENIR Official for platform updates." },
      display_name: { ru: "Имя", en: "Name" },
      nameHint: { ru: "Настоящее имя не обязательно", en: "It does not have to be your real name" },
      username: { ru: "Username", en: "Username" },
      usernameHint: { ru: "Латинские буквы, цифры и _, от 3 до 20 символов", en: "Letters a–z, digits and _, 3 to 20 characters" },
      bio: { ru: "Коротко о себе", en: "Short bio" },
      country: { ru: "Страна", en: "Country" },
      city: { ru: "Город", en: "City" },
      place: { ru: "Страна и город", en: "Country and city" },
      about: { ru: "О себе", en: "About me" },
      interests: { ru: "Интересы", en: "Interests" },
      education: { ru: "Образование", en: "Education" },
      skills: { ru: "Навыки", en: "Skills" },
      languages: { ru: "Языки и уровень", en: "Languages and level" },
      experience: { ru: "Опыт и волонтёрство", en: "Experience and volunteering" },
      projects: { ru: "Проекты", en: "Projects" },
      achievements: { ru: "Достижения", en: "Achievements" },
      visibility: { ru: "Кто видит профиль", en: "Who can see my profile" },
      optional: { ru: "необязательно", en: "optional" },
    },
    visibility: {
      private: { ru: "Только я", en: "Only me" },
      members: { ru: "Участники AVENIR", en: "AVENIR members" },
      public: { ru: "Все, у кого есть ссылка", en: "Anyone with the link" },
    },
    interests: {
      science: { ru: "Наука", en: "Science" },
      technology: { ru: "Технологии", en: "Technology" },
      maths: { ru: "Математика", en: "Maths" },
      medicine: { ru: "Медицина", en: "Medicine" },
      business: { ru: "Бизнес", en: "Business" },
      design: { ru: "Дизайн", en: "Design" },
      art: { ru: "Искусство", en: "Art" },
      media: { ru: "Медиа", en: "Media" },
      languages: { ru: "Языки", en: "Languages" },
      ecology: { ru: "Экология", en: "Environment" },
      sport: { ru: "Спорт", en: "Sport" },
      social: { ru: "Социальные проекты", en: "Social projects" },
      world: { ru: "Международные отношения", en: "International relations" },
    },
    profile: {
      none: { ru: "Профиль не найден", en: "Profile not found" },
      noneText: { ru: "Такого профиля нет, или владелец его не открыл.", en: "There is no such profile, or its owner keeps it private." },
      own: { ru: "Так профиль увидят другие. Сейчас его видите только вы.", en: "This is what others would see. Right now only you can see it." },
      ownOpen: { ru: "Так ваш профиль видят другие.", en: "This is how others see your profile." },
      empty: { ru: "Здесь пока ничего нет.", en: "Nothing here yet." },
      official: { ru: "Официальный аккаунт", en: "Official account" },
    },
    synced: {
      ru: "Сохранённое, статусы и заметки хранятся в вашем аккаунте, их видите только вы. Статус — ваша личная отметка: AVENIR не подаёт заявки за вас.",
      en: "Saved items, statuses and notes are kept in your account, and only you see them. A status is your own mark: AVENIR does not apply for you.",
    },
    errors: {
      other: { ru: "Не получилось. Попробуйте ещё раз.", en: "That did not work. Please try again." },
      offline: { ru: "Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.", en: "The server cannot be reached. Check your connection and try again." },
      sync: { ru: "Пока не сохранено в аккаунте. Отправим при следующем открытии каталога.", en: "Not saved to your account yet. It will be sent next time you open the catalogue." },
      invalid_credentials: { ru: "Почта или пароль не подходят.", en: "The email or password is wrong." },
      weak_password: { ru: "Слишком простой пароль: нужно не меньше 8 символов.", en: "This password is too weak: use at least 8 characters." },
      same_password: { ru: "Это ваш текущий пароль. Придумайте другой.", en: "This is your current password. Choose a different one." },
      email_address_not_authorized: { ru: "Регистрация для этого адреса пока не открыта.", en: "Sign-up is not open for this address yet." },
      email_address_invalid: { ru: "Проверьте адрес почты.", en: "Check the email address." },
      over_email_send_rate_limit: { ru: "Слишком много писем. Подождите немного и попробуйте снова.", en: "Too many emails. Wait a little and try again." },
      over_request_rate_limit: { ru: "Слишком много попыток. Подождите немного и попробуйте снова.", en: "Too many attempts. Wait a little and try again." },
      link: { ru: "Ссылка устарела или уже использована. Запросите новую.", en: "This link has expired or was already used. Ask for a new one." },
      taken: { ru: "Этот username уже занят.", en: "This username is taken." },
      reserved: { ru: "Это имя зарезервировано для команды AVENIR.", en: "This name is reserved for the AVENIR team." },
      username: { ru: "Username: латинские буквы, цифры и _, от 3 до 20 символов.", en: "Username: letters a–z, digits and _, 3 to 20 characters." },
      long: { ru: "Слишком длинный текст или список.", en: "A text or a list is too long." },
      name: { ru: "Напишите, как к вам обращаться.", en: "Tell us what to call you." },
      agree: { ru: "Отметьте оба пункта, чтобы продолжить.", en: "Tick both boxes to continue." },
    },
  },

  privacy: {
    title: { ru: "Приватность", en: "Privacy Policy" },
    updated: { ru: "Обновлено 30 декабря 2026", en: "Updated December 30, 2026" },
    // `when: "closed"` is shown while accounts are closed, `when: "open"` once they are open
    parts: [
      {
        when: "open",
        title: { ru: "Коротко", en: "In short" },
        text: {
          ru: "Каталогом можно пользоваться без аккаунта. Для аккаунта нужны только почта и пароль. Профиль закрыт, пока вы сами его не откроете. Мы не продаём данные, не ставим рекламные cookie и не ведём аналитику посещений.",
          en: "You can use the catalogue without an account. An account needs only an email and a password. Your profile stays private until you open it. We do not sell data, set advertising cookies or run visitor analytics.",
        },
      },
      {
        when: "open",
        title: { ru: "Что хранится в аккаунте", en: "What an account stores" },
        text: {
          ru: "Почта, пароль в виде хеша (прочитать его мы не можем), время регистрации и входа, время согласия с условиями, имя и username. Если вы добавите: поля профиля, сохранённые возможности, статусы и заметки. Дату рождения мы не спрашиваем: вы только подтверждаете, что вам 13 лет или больше.",
          en: "Your email, a hashed password that we cannot read, when you signed up and signed in, when you accepted the terms, your name and username. If you add them: profile fields, saved opportunities, statuses and notes. We do not ask for a date of birth: you only confirm that you are 13 or older.",
        },
      },
      {
        when: "open",
        title: { ru: "Кто это видит", en: "Who can see it" },
        text: {
          ru: "Почту, сохранённые возможности, статусы и заметки другие пользователи не видят. В профиле вы сами выбираете: только вы, участники AVENIR или все, у кого есть ссылка. Отдельные поля можно скрыть. Доступ к базе данных есть у администраторов AVENIR.",
          en: "Other users never see your email, saved opportunities, statuses or notes. For your profile you choose: only you, AVENIR members, or anyone with the link. Single fields can be hidden. AVENIR administrators have access to the database.",
        },
      },
      {
        when: "open",
        title: { ru: "Где хранятся данные", en: "Where the data is kept" },
        text: {
          ru: "Аккаунты и база данных работают на Supabase, на серверах в Европейском союзе. Сервис обрабатывает данные по нашему поручению и видит IP-адрес при входе. Письма для подтверждения почты и смены пароля доставляет почтовый сервис: он видит ваш адрес почты.",
          en: "Accounts and the database run on Supabase, on servers in the European Union. The service processes the data on our behalf and sees your IP address when you sign in. Emails that confirm your address or reset your password are delivered by an email service, which sees your email address.",
        },
      },
      {
        when: "open",
        title: { ru: "Как получить или удалить данные", en: "How to get or delete your data" },
        text: {
          ru: "В настройках аккаунта можно скачать все свои данные или удалить аккаунт. Удаление сразу стирает профиль, сохранённое и заметки. В резервных копиях они могут оставаться ещё некоторое время.",
          en: "In the account settings you can download all your data or delete the account. Deleting removes your profile, saved items and notes at once. They may stay in backups for a limited time.",
        },
      },
      {
        when: "closed",
        title: { ru: "Коротко", en: "In short" },
        text: {
          ru: "На сайте пока нет аккаунтов. Мы не просим имя, почту, возраст или школу, не ставим рекламные cookie и не ведём аналитику посещений.",
          en: "The site has no accounts yet. We do not ask for your name, email, age or school, we set no advertising cookies and we run no visitor analytics.",
        },
      },
      {
        title: { ru: "Что хранится в вашем браузере", en: "What stays in your browser" },
        text: {
          ru: "Язык сайта, сохранённые возможности, статусы заявок, ваши заметки и отмеченные шаги для клуба. Эти данные остаются на вашем устройстве, и AVENIR их не видит. Чтобы удалить их, очистите данные сайта в настройках браузера.",
          en: "The site language, saved opportunities, application statuses, your notes and the club steps you ticked. This data stays on your device, and AVENIR cannot see it. To delete it, clear the site data in your browser settings.",
        },
      },
      {
        title: { ru: "Кто ещё получает технические данные", en: "Who else receives technical data" },
        text: {
          ru: "Сайт размещён на GitHub Pages. Как и при открытии любого сайта, этот сервис видит ваш IP-адрес и тип браузера и обрабатывает их по своим правилам.",
          en: "The site is hosted on GitHub Pages. As with any website, this service sees your IP address and browser type and handles them under its own policies.",
        },
      },
      {
        title: { ru: "Когда вы пишете команде", en: "When you write to the team" },
        text: {
          ru: "Форма на странице «Написать команде» только готовит письмо: сайт не сохраняет и не отправляет то, что вы ввели. Письмо отправляете вы сами из своей почты, и тогда мы получаем ваш адрес и текст. Наш почтовый ящик находится в Gmail.",
          en: "The form on the contact page only prepares an email: the site does not store or send what you type. You send the email yourself from your own mailbox, and then we receive your address and the text. Our mailbox is on Gmail.",
        },
      },
      {
        title: { ru: "Ссылки на другие сайты", en: "Links to other sites" },
        text: {
          ru: "Страницы программ и социальные сети принадлежат другим организациям. Когда вы переходите по ссылке, действуют их правила.",
          en: "Program pages and social networks belong to other organisations. Once you follow a link, their rules apply.",
        },
      },
      {
        when: "closed",
        title: { ru: "Что изменится с аккаунтами", en: "What will change with accounts" },
        text: {
          ru: "До открытия регистрации мы обновим эту страницу: какие данные нужны, кто их видит и как удалить аккаунт.",
          en: "Before sign-up opens, we will update this page: what data is needed, who can see it and how to delete an account.",
        },
      },
      {
        title: { ru: "Вопросы", en: "Questions" },
        text: {
          ru: "Напишите нам, если хотите узнать, какие данные о вас есть, исправить или удалить их.",
          en: "Write to us if you want to know what data we have about you, correct it or delete it.",
        },
        mail: true,
      },
    ],
  },

  terms: {
    title: { ru: "Условия использования", en: "Terms of Use" },
    updated: { ru: "Обновлено 25 декабря 2026", en: "Updated December 25, 2026" },
    parts: [
      {
        when: "open",
        title: { ru: "Аккаунт", en: "Your account" },
        text: {
          ru: "Аккаунт бесплатный, для людей от 13 лет. Если по законам вашей страны нужно согласие родителей, сначала получите его. Не передавайте пароль другим и не выдавайте себя за другого человека или команду AVENIR. Аккаунт автоматически подписан на AVENIR Official. Удалить аккаунт можно в любой момент в настройках.",
          en: "An account is free and for people aged 13 or older. If the law in your country requires a parent's consent, get it first. Keep your password to yourself, and do not pose as another person or the AVENIR team. Every account automatically follows AVENIR Official. You can delete your account at any time in the settings.",
        },
      },
      {
        when: "open",
        title: { ru: "Что вы пишете в профиле", en: "What you write in your profile" },
        text: {
          ru: "Текст принадлежит вам, и вы отвечаете за него. Нельзя публиковать оскорбления, угрозы, рекламу и чужие личные данные. Команда может скрыть профиль, который нарушает эти правила.",
          en: "Your text belongs to you, and you are responsible for it. No insults, threats, advertising or other people's personal data. The team can hide a profile that breaks these rules.",
        },
      },
      {
        title: { ru: "Что это за сайт", en: "What this site is" },
        text: {
          ru: "AVENIR рассказывает о своей экосистеме и собирает возможности для подростков и студентов. Пользоваться сайтом можно бесплатно и без регистрации.",
          en: "AVENIR presents its ecosystem and collects opportunities for teenagers and students. The site is free to use, with no sign-up.",
        },
      },
      {
        title: { ru: "Возможности в каталоге", en: "Opportunities in the catalogue" },
        text: {
          ru: "Программы, стипендии и конкурсы проводят другие организации. Даты, взносы и условия могут измениться, поэтому перед подачей проверяйте официальную страницу. Решения о приёме принимают организаторы.",
          en: "The programs, scholarships and competitions are run by other organisations. Dates, fees and rules can change, so check the official page before you apply. The organisers decide who is accepted.",
        },
      },
      {
        title: { ru: "Трекер заявок", en: "Application tracker" },
        text: {
          ru: "Статусы и заметки — ваши личные отметки. AVENIR не отправляет заявки от вашего имени.",
          en: "Statuses and notes are your own marks. AVENIR does not send applications on your behalf.",
        },
      },
      {
        title: { ru: "Названия и материалы", en: "Names and content" },
        text: {
          ru: "Названия программ и организаций принадлежат их владельцам. Упоминание в каталоге не означает партнёрства с AVENIR.",
          en: "Names of programs and organisations belong to their owners. Being listed in the catalogue does not mean a partnership with AVENIR.",
        },
      },
      {
        title: { ru: "Изменения", en: "Changes" },
        text: {
          ru: "Когда откроются Pulse и Vision, мы дополним эти условия и укажем новую дату вверху страницы.",
          en: "When Pulse and Vision open, we will extend these terms and change the date at the top of the page.",
        },
      },
      {
        title: { ru: "Вопросы", en: "Questions" },
        text: {
          ru: "Вопросы об условиях, ошибка на сайте или жалоба: напишите команде.",
          en: "A question about these terms, a mistake on the site or a complaint: write to the team.",
        },
        mail: true,
      },
    ],
  },

  guidelines: {
    title: { ru: "Правила сообщества", en: "Community Guidelines" },
    updated: { ru: "Обновлено 30 декабря 2026", en: "Updated December 30, 2026" },
    parts: [
      {
        title: { ru: "Где действуют правила", en: "Where these rules apply" },
        text: {
          ru: "Во всём, что проводит AVENIR: на событиях, в Clubs, Chapters и каналах, а после открытия — в Pulse и Vision.",
          en: "In everything AVENIR runs: events, clubs, chapters and channels, and in Pulse and Vision once they open.",
        },
      },
      {
        title: { ru: "Уважайте друг друга", en: "Respect each other" },
        text: {
          ru: "Без оскорблений, угроз и травли. Никакой дискриминации по национальности, религии, полу, внешности, здоровью или взглядам. Спорьте с идеями, а не с людьми.",
          en: "No insults, threats or bullying. No discrimination based on nationality, religion, gender, appearance, health or views. Argue with ideas, not with people.",
        },
      },
      {
        title: { ru: "Берегите себя и других", en: "Keep yourself and others safe" },
        text: {
          ru: "Многим из нас нет 18 лет. Не публикуйте и не просите домашние адреса, телефоны, документы и личные фото. Не встречайтесь наедине с теми, кого знаете только по интернету. Если вам нет 18, скажите взрослому, которому доверяете, куда и с кем вы идёте.",
          en: "Many of us are under 18. Do not publish or ask for home addresses, phone numbers, documents or private photos. Do not meet alone with someone you know only online. If you are under 18, tell an adult you trust where you are going and with whom.",
        },
      },
      {
        title: { ru: "Будьте честны", en: "Be honest" },
        text: {
          ru: "Не придумывайте результаты, не выдавайте себя за другого человека или команду AVENIR. Указывайте авторов чужих работ и давайте ссылку на первоисточник.",
          en: "Do not invent results, and do not pose as another person or the AVENIR team. Credit other people's work and link to the original source.",
        },
      },
      {
        title: { ru: "Без спама и обмана", en: "No spam or scams" },
        text: {
          ru: "Нельзя размещать рекламу без согласия команды, продавать «гарантированные» места в программах и просить деньги у участников.",
          en: "No advertising without the team's agreement, no selling of \"guaranteed\" places in programs and no asking members for money.",
        },
      },
      {
        title: { ru: "Что запрещено", en: "What is not allowed" },
        text: {
          ru: "Материалы сексуального характера, призывы к насилию, ненависти или причинению вреда себе, а также всё, что нарушает закон.",
          en: "Sexual content, calls for violence, hatred or self-harm, and anything that breaks the law.",
        },
      },
      {
        title: { ru: "Если правила нарушены", en: "If someone breaks the rules" },
        text: {
          ru: "Команда может удалить публикацию или прекратить участие человека в событии, Club или Chapter. Решение зависит от того, насколько серьёзно нарушение.",
          en: "The team can remove a post or end a person's part in an event, a club or a chapter. The decision depends on how serious it is.",
        },
      },
      {
        title: { ru: "Как сообщить", en: "How to report" },
        text: {
          ru: "Если кому-то угрожает опасность, сначала обратитесь в местную экстренную службу. Потом напишите нам, что произошло и где.",
          en: "If someone is in danger, contact the local emergency services first. Then write to us about what happened and where.",
        },
        mail: true,
      },
    ],
  },

  footer: {
    tagline: { ru: "Маленькие шаги сегодня создают глобальные возможности завтра.", en: "Small steps today create global opportunities tomorrow." },
    pages: { ru: "Страницы сайта", en: "Site pages" },
    rights: { ru: "Создаём то, что будет дальше.", en: "Building what comes next." },
    world: { ru: "Глобальный взгляд. Общее будущее.", en: "A global vision. A shared future." },
    follow: { ru: "Соцсети", en: "Follow" },
    contact: { ru: "Связь", en: "Contact" },
    legal: { ru: "Документы", en: "Legal" },
    top: { ru: "Наверх", en: "Back to top" },
  },

  contact: { email: "aveniropportunity@gmail.com" },

  social: [
    { id: "telegram", name: "Telegram", url: "" },
    { id: "instagram", name: "Instagram", url: "" },
    { id: "tiktok", name: "TikTok", url: "" },
  ],
};
