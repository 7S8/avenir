/*
  AVENIR: all site text and lists live in this file.
  Edit it, save, reload the page. No other file needs to change.

  - Every text has two versions: { ru: "...", en: "..." }.
  - "What we offer" cards: copy a block in `offers.items`. Add as many as you like,
    the grid and colours arrange themselves. `art` is the picture:
    "world", "people", "pins", "ripple" or "peak".
  - Opportunities: copy a block in `catalog.items`. `id` must be unique. The Type and
    Country filters fill themselves; each one shows up once it has two or more choices.
    Write `deadline` as "2027-01-31": the list sorts itself by it and hides the item the
    day after. Any other text, such as { ru: "Круглый год", en: "All year" }, is shown as is.
  - Projects: copy a block in `projects.items`.
  - Cities on the globe: `lat` and `lon` place the light. Set `active: true`
    once a chapter really works there.
  - Ecosystem: `status: "soon"` shows a "Soon" label, `status: "live"` removes it.
    `art` is the moving picture: "planet", "pulse", "eye", "signal" or "crowd".
  - Links: put the full address in `url`. While it is empty, a click says "Link coming soon".
  - A line break in a big title is written as \n. In `mission.lead` and
    `footer.tagline`, *stars* mark the pink words.
*/
window.AVENIR = {
  meta: {
    title: { ru: "AVENIR: место, где возможности становятся ближе", en: "AVENIR: the place where opportunities get closer" },
    description: {
      ru: "Международная платформа возможностей для молодёжи: образование, проекты, программы, гранты и сообщество.",
      en: "An international opportunities platform for young people: education, projects, programs, grants and community.",
    },
  },

  ui: {
    skip: { ru: "К содержанию", en: "Skip to content" },
    join: { ru: "Присоединиться", en: "Join us" },
    menu: { ru: "Меню", en: "Menu" },
    linkSoon: { ru: "Ссылка скоро появится", en: "Link coming soon" },
    more: { ru: "Подробнее", en: "Details" },
    soon: { ru: "Скоро", en: "Soon" },
  },

  nav: [
    { href: "#opportunities", label: { ru: "Возможности", en: "Opportunities" } },
    { href: "#chapters", label: { ru: "Отделения", en: "Local Chapters" } },
    { href: "#clubs", label: { ru: "Клубы", en: "Clubs" } },
    { href: "#projects", label: { ru: "Проекты", en: "Projects" } },
    { href: "#about", label: { ru: "О нас", en: "About" } },
  ],

  hero: {
    title: { ru: "Возможности\nвсё ближе", en: "Opportunities\nget closer" },
    text: {
      ru: "AVENIR — международная платформа возможностей для молодёжи. Образование, проекты, программы, гранты и сообщество в одном месте.",
      en: "AVENIR is an international opportunities platform for young people. Education, projects, programs, grants and community in one place.",
    },
    cta: { ru: "Смотреть возможности", en: "Explore opportunities" },
  },

  offers: {
    title: { ru: "Что мы предлагаем", en: "What we offer" },
    items: [
      {
        art: "world",
        href: "#catalog",
        title: { ru: "Глобальные возможности", en: "Global Opportunities" },
        text: {
          ru: "Обучение за рубежом, программы, гранты и проекты для подростков и студентов.",
          en: "Study abroad, programs, grants and projects for teenagers and students.",
        },
      },
      {
        art: "people",
        href: "#join",
        title: { ru: "Сообщество", en: "Community" },
        text: {
          ru: "Единомышленники, с которыми проще начать и не пропустить важное.",
          en: "Like-minded people who make it easier to start and not miss what matters.",
        },
      },
      {
        art: "pins",
        href: "#chapters",
        title: { ru: "Локальные отделения", en: "Local Chapters" },
        text: {
          ru: "Городские сообщества: встречи, инициативы и проекты рядом с вами.",
          en: "City communities: meetups, initiatives and projects close to you.",
        },
      },
      {
        art: "ripple",
        href: "#projects",
        title: { ru: "Реальный результат", en: "Real Impact" },
        text: {
          ru: "Опыт, который остаётся с вами: свои проекты, инициативы и портфолио.",
          en: "Experience that stays with you: your own projects, initiatives and portfolio.",
        },
      },
    ],
  },

  catalog: {
    title: { ru: "Найдите следующий шаг", en: "Find your next step" },
    text: {
      ru: "Сначала те, где срок ближе. Даты взяты с сайтов организаторов в декабре 2026: перед подачей проверьте их ещё раз.",
      en: "The nearest deadlines come first. Dates were taken from the organisers' websites in December 2026, so check them again before you apply.",
    },
    search: { ru: "Поиск по названию, типу, стране", en: "Search by name, type or country" },
    allTypes: { ru: "Все типы", en: "All types" },
    allCountries: { ru: "Все страны", en: "All countries" },
    type: { ru: "Тип", en: "Type" },
    country: { ru: "Страна", en: "Country" },
    savedOnly: { ru: "Только избранные", en: "Saved only" },
    save: { ru: "Сохранить", en: "Save" },
    saved: { ru: "Сохранено", en: "Saved" },
    reset: { ru: "Сбросить", en: "Reset" },
    shown: { ru: "Показано", en: "Showing" },
    until: { ru: "Подать до", en: "Apply by" },
    empty: { ru: "Ничего не нашлось. Попробуйте изменить фильтры.", en: "Nothing found. Try changing the filters." },
    over: { ru: "Сейчас открытых возможностей нет.", en: "There are no open opportunities right now." },
    items: [
      {
        id: "yale-young-global-scholars-2027",
        title: "Yale Young Global Scholars 2027",
        type: { ru: "Летняя программа", en: "Summer program" },
        country: { ru: "США", en: "USA" },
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
        deadline: "2027-02-15",
        info: {
          ru: "Учёба в вузах Брунея без платы за обучение. В прошлом наборе: бакалавриат до 25 лет, магистратура до 35, IELTS от 6.0.",
          en: "Tuition-free study at universities in Brunei. Last year's rules: bachelor's up to age 25, master's up to 35, IELTS 6.0 or higher.",
        },
        url: "https://www.mfa.gov.bn/scholarships/applications",
      },
      {
        id: "summer-science-program-2027",
        title: "Summer Science Program 2027",
        type: { ru: "Летняя программа", en: "Summer program" },
        country: { ru: "США", en: "USA" },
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
        deadline: "2027-03-14",
        info: {
          ru: "Международное соревнование по астрономии и астрофизике для школьников и студентов из любой страны. Первый тур бесплатный, второй стоит 8 €.",
          en: "International astronomy and astrophysics competition for school and university students from any country. The first round is free, the second costs €8.",
        },
        url: "https://iaac.space/en/",
      },
    ],
  },

  ecosystem: {
    title: { ru: "Наша экосистема", en: "Our ecosystem" },
    text: {
      ru: "Пять ступеней, которые мы строим: от первой найденной возможности до собственного клуба.",
      en: "Five steps we are building: from the first opportunity you find to a club of your own.",
    },
    items: [
      { name: "Space", art: "planet", status: "soon", text: { ru: "База возможностей, ваш профиль и портфолио.", en: "A base of opportunities, your profile and portfolio." } },
      { name: "Pulse", art: "pulse", status: "soon", text: { ru: "Лента новостей, обновлений и подходящих вам возможностей.", en: "A feed of news, updates and opportunities that suit you." } },
      { name: "Vision", art: "eye", status: "soon", text: { ru: "Продвижение проектов и инициатив.", en: "Promotion of projects and initiatives." } },
      { name: "Local Chapters", art: "signal", href: "#chapters", status: "soon", text: { ru: "Городские сообщества: встречи, инициативы, проекты.", en: "City communities: meetups, initiatives, projects." } },
      { name: "AVENIR Clubs", art: "crowd", href: "#clubs", status: "soon", text: { ru: "Школьные и университетские клубы.", en: "School and university clubs." } },
    ],
  },

  chapters: {
    title: { ru: "Зажгите свой город", en: "Light up your city" },
    text: {
      ru: "Локальные отделения AVENIR объединяют молодёжь одного города. Крутите Землю и выбирайте, где появится следующее.",
      en: "AVENIR Local Chapters bring together young people in one city. Turn the Earth and choose where the next one appears.",
    },
    idle: { ru: "Города показаны для примера.", en: "The cities shown are examples." },
    open: { ru: "здесь может открыться отделение.", en: "a chapter could open here." },
    active: { ru: "отделение уже работает.", en: "the chapter is already active." },
    count: { ru: "Зажжено городов", en: "Cities lit" },
    of: { ru: "из", en: "of" },
    cta: { ru: "Открыть отделение", en: "Open a chapter" },
    globe: { ru: "Вращаемый глобус с огнями городов", en: "Rotatable globe with city lights" },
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
    title: { ru: "Запустите клуб или отделение", en: "Start a club or a chapter" },
    text: {
      ru: "AVENIR Clubs работают в школах и вузах, отделения — в городах. Отмечайте шаги по мере готовности.",
      en: "AVENIR Clubs live in schools and universities, chapters in cities. Tick off the steps as you go.",
    },
    done: { ru: "Готово", en: "Done" },
    of: { ru: "из", en: "of" },
    write: { ru: "Написать команде", en: "Write to the team" },
    plans: [
      {
        id: "club",
        name: { ru: "Клуб", en: "Club" },
        steps: [
          { ru: "Соберите 3–5 человек в школе или вузе", en: "Gather 3–5 people at your school or university" },
          { ru: "Выберите тему и куратора", en: "Choose a topic and a mentor" },
          { ru: "Напишите команде AVENIR: где вы и что хотите делать", en: "Write to the AVENIR team: where you are and what you want to do" },
          { ru: "Проведите первую встречу", en: "Hold your first meeting" },
        ],
      },
      {
        id: "chapter",
        name: { ru: "Отделение", en: "Chapter" },
        steps: [
          { ru: "Соберите инициативную команду в своём городе", en: "Gather a core team in your city" },
          { ru: "Опишите, что нужно молодым людям рядом с вами", en: "Describe what young people around you need" },
          { ru: "Напишите команде AVENIR: город, команда, план", en: "Write to the AVENIR team: city, team, plan" },
          { ru: "Проведите первую открытую встречу", en: "Hold your first open meeting" },
        ],
      },
    ],
  },

  mission: {
    title: { ru: "Наша миссия", en: "Our mission" },
    lead: {
      ru: "Маленькие шаги сегодня создают *глобальные возможности* завтра.",
      en: "Small steps today create *global opportunities* tomorrow.",
    },
    paragraphs: [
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
    title: { ru: "Сообщество и результаты", en: "Community and Impact" },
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
        url: "#join",
        action: { ru: "Написать команде", en: "Write to the team" },
      },
    ],
  },

  join: {
    title: { ru: "Присоединяйтесь\nк AVENIR", en: "Join\nAVENIR" },
    text: {
      ru: "Станьте частью сообщества единомышленников с самого начала, чтобы не пропустить ни одной возможности. Подписывайтесь на наши платформы, чтобы расти вместе.",
      en: "Join a community of like-minded people from the very start so you don't miss a single opportunity. Follow our platforms to grow together.",
    },
  },

  footer: {
    tagline: { ru: "AVENIR: место, где *возможности становятся ближе.*", en: "AVENIR: the place where *opportunities get closer.*" },
    sections: { ru: "Разделы", en: "Explore" },
    ecosystem: { ru: "Экосистема", en: "Ecosystem" },
    follow: { ru: "Соцсети", en: "Follow" },
    top: { ru: "Наверх", en: "Back to top" },
  },

  social: [
    { id: "telegram", name: "Telegram", url: "" },
    { id: "instagram", name: "Instagram", url: "" },
    { id: "tiktok", name: "TikTok", url: "" },
  ],
};
