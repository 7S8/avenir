/*
  AVENIR: all site text and lists live in this file.
  Edit it, save, reload the page. No other file needs to change.

  - Every text has two versions: { ru: "...", en: "..." }.
  - Products (the steps on the home page): `status: "soon"` shows a "Soon" label,
    `status: "live"` shows "Open now". `href` is the page it opens. `art` is the moving
    picture: "planet", "pulse", "eye", "signal" or "crowd".
  - Cards under the mission: copy a block in `values.items`. `art` is the picture:
    "world", "people", "pins", "ripple" or "peak".
  - Opportunities in SPACE: copy a block in `catalog.items`. `id` must be unique and must
    not change later: people's saved items and notes are tied to it.
    `deadline` is written as "2027-01-31": the list sorts itself by it and hides the item the
    day after. Any other text, such as { ru: "Круглый год", en: "All year" }, is shown as is.
    `format` is "online", "onsite" or "mixed". `age` is [youngest, oldest]; leave it out when
    there is no age limit. `checked` is the day you last looked at the official page.
  - Projects: copy a block in `projects.items`.
  - Cities on the globe: `lat` and `lon` place the light. Set `active: true`
    once a chapter really works there.
  - Links: put the full address in `url`. While it is empty, a click says "Link coming soon".
  - `contact.email`: once it is filled in, it appears in the footer and under Partnerships.
  - A line break in a big title is written as \n. In `mission.lead` and
    `footer.tagline`, *stars* mark the pink words.
*/
window.AVENIR = {
  meta: {
    home: {
      title: { ru: "AVENIR: место, где возможности становятся ближе", en: "AVENIR: the place where opportunities get closer" },
      description: {
        ru: "Единая цифровая экосистема для нового поколения: возможности, люди и проекты в одном месте.",
        en: "A connected digital ecosystem for the next generation: opportunities, people and projects in one place.",
      },
    },
    space: {
      title: { ru: "AVENIR SPACE: возможности и дедлайны", en: "AVENIR SPACE: opportunities and deadlines" },
      description: {
        ru: "Стипендии, конкурсы, олимпиады и летние программы: поиск, фильтры, сохранённое и личный трекер заявок.",
        en: "Scholarships, competitions, olympiads and summer programs: search, filters, saved items and a personal application tracker.",
      },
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
    join: { ru: "Присоединиться", en: "Join AVENIR" },
    signin: { ru: "Войти", en: "Sign in" },
    accountSoon: { ru: "Аккаунты скоро откроются. SPACE уже работает без входа.", en: "Accounts open soon. SPACE already works without one." },
    menu: { ru: "Меню", en: "Menu" },
    linkSoon: { ru: "Ссылка скоро появится", en: "Link coming soon" },
    more: { ru: "Подробнее", en: "Details" },
    soon: { ru: "Скоро", en: "Soon" },
    live: { ru: "Уже открыт", en: "Open now" },
  },

  nav: [
    { href: "#products", label: { ru: "Продукты", en: "Products" } },
    { href: "#about", label: { ru: "О нас", en: "About" } },
    { href: "#projects", label: { ru: "Проекты", en: "Projects" } },
    { href: "#partnerships", label: { ru: "Партнёрам", en: "Partnerships" } },
  ],

  hero: {
    title: { ru: "Возможности\nвсё ближе", en: "Opportunities\nget closer" },
    text: {
      ru: "AVENIR — единая цифровая экосистема для нового поколения: возможности, люди и проекты в одном месте.",
      en: "AVENIR is a connected digital ecosystem for the next generation: opportunities, people and projects in one place.",
    },
    cta: { ru: "Открыть платформу", en: "Explore the platform" },
  },

  products: {
    title: { ru: "Три продукта, один AVENIR", en: "Three products, one AVENIR" },
    text: {
      ru: "SPACE уже открыт, PULSE и VISION мы строим. Для всех трёх будет один профиль.",
      en: "SPACE is open now, PULSE and VISION are being built. One profile will work in all three.",
    },
    items: [
      {
        name: "SPACE", art: "planet", status: "live", href: "space.html",
        text: {
          ru: "Возможности и ресурсы. Стипендии, конкурсы и программы с дедлайнами, фильтрами и вашим личным трекером заявок.",
          en: "Opportunities and resources. Scholarships, competitions and programs with deadlines, filters and your own application tracker.",
        },
      },
      {
        name: "PULSE", art: "pulse", status: "soon",
        text: {
          ru: "Социальная сеть. Лента, посты с фото, комментарии, подписки и сообщества по интересам.",
          en: "A social network. A feed, posts with photos, comments, follows and communities built around interests.",
        },
      },
      {
        name: "VISION", art: "eye", status: "soon",
        text: {
          ru: "Видеовитрина проектов. Команда, идея и её история; каждую заявку перед публикацией смотрит команда AVENIR.",
          en: "A video showcase for projects. The team, the idea and its story; the AVENIR team reviews every project before it goes live.",
        },
      },
    ],
  },

  values: {
    title: { ru: "Как устроен AVENIR", en: "How AVENIR works" },
    items: [
      {
        art: "people",
        href: "space.html",
        title: { ru: "Для кого", en: "Who it is for" },
        text: {
          ru: "Для подростков и студентов, которые хотят учиться за рубежом, участвовать в программах и запускать свои проекты.",
          en: "Teenagers and students who want to study abroad, take part in programs and start their own projects.",
        },
      },
      {
        art: "ripple",
        href: "#products",
        title: { ru: "Один профиль", en: "One profile" },
        text: {
          ru: "Один аккаунт для SPACE, PULSE и VISION: отдельно регистрироваться в каждом не придётся.",
          en: "One account for SPACE, PULSE and VISION: no need to sign up for each of them.",
        },
      },
      {
        art: "peak",
        href: "privacy.html",
        title: { ru: "Наши принципы", en: "Our principles" },
        text: {
          ru: "Только реальные данные, ссылка на первоисточник и минимум личной информации.",
          en: "Only real data, a link to the original source and as little personal information as possible.",
        },
      },
      {
        art: "world",
        href: "#partnerships",
        title: { ru: "Куда мы идём", en: "Where we are going" },
        text: {
          ru: "От сайта к экосистеме, где можно рассказать о себе, найти возможность, общаться и продвигать свои проекты.",
          en: "From a website to an ecosystem where you can introduce yourself, find opportunities, talk to others and promote your projects.",
        },
      },
    ],
  },

  space: {
    title: "SPACE",
    text: {
      ru: "Стипендии, конкурсы, олимпиады и летние программы. Находите, сохраняйте и отмечайте, на каком вы шаге.",
      en: "Scholarships, competitions, olympiads and summer programs. Find them, save them and mark how far you are.",
    },
  },

  catalog: {
    text: {
      ru: "Сначала те, где срок ближе. Даты взяты с сайтов организаторов в декабре 2026: перед подачей проверьте их ещё раз.",
      en: "The nearest deadlines come first. Dates were taken from the organisers' websites in December 2026, so check them again before you apply.",
    },
    search: { ru: "Поиск по названию и словам", en: "Search by name or keyword" },
    type: { ru: "Тип", en: "Type" },
    allTypes: { ru: "Все типы", en: "All types" },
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
    mine: { ru: "Мои заявки", en: "My applications" },
    details: { ru: "Подробнее и мой статус", en: "Details and my status" },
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
    savedOnly: { ru: "Сохранённые", en: "Saved only" },
    save: { ru: "Сохранить", en: "Save" },
    saved: { ru: "Сохранено", en: "Saved" },
    reset: { ru: "Сбросить", en: "Reset" },
    shown: { ru: "Показано", en: "Showing" },
    until: { ru: "Подать до", en: "Apply by" },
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

  partners: {
    title: { ru: "Сделаем вместе", en: "Partner with AVENIR" },
    text: {
      ru: "Для организаций, школ, медиа и инициатив, которые работают с молодёжью.",
      en: "For organisations, schools, media and initiatives that work with young people.",
    },
    cta: { ru: "Написать команде", en: "Write to the team" },
    items: [
      {
        title: { ru: "Расскажите о возможности", en: "Share an opportunity" },
        text: {
          ru: "Стипендия, конкурс, программа или стажировка: пришлите официальную страницу, и мы рассмотрим её для SPACE.",
          en: "A scholarship, competition, program or internship: send the official page, and we will consider it for SPACE.",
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
        href: "#clubs",
        text: {
          ru: "AVENIR Club в школе или вузе начинается с четырёх шагов.",
          en: "An AVENIR Club at your school or university starts with four steps.",
        },
      },
    ],
  },

  join: {
    title: { ru: "Присоединяйтесь\nк AVENIR", en: "Join\nAVENIR" },
    text: {
      ru: "Мы готовим аккаунты: один профиль для SPACE, PULSE и VISION. Подписывайтесь, чтобы не пропустить запуск и новые возможности.",
      en: "We are building accounts: one profile for SPACE, PULSE and VISION. Follow us so you don't miss the launch and new opportunities.",
    },
  },

  privacy: {
    title: { ru: "Приватность", en: "Privacy Policy" },
    updated: { ru: "Обновлено 25 декабря 2026", en: "Updated December 25, 2026" },
    parts: [
      {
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
          ru: "Сайт размещён на GitHub Pages, а шрифты загружаются с Google Fonts. Как и при открытии любого сайта, эти сервисы видят ваш IP-адрес и тип браузера и обрабатывают их по своим правилам.",
          en: "The site is hosted on GitHub Pages, and its fonts load from Google Fonts. As with any website, these services see your IP address and browser type and handle them under their own policies.",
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
        title: { ru: "Что изменится с аккаунтами", en: "What will change with accounts" },
        text: {
          ru: "До открытия регистрации мы обновим эту страницу: какие данные нужны, кто их видит и как удалить аккаунт.",
          en: "Before sign-up opens, we will update this page: what data is needed, who can see it and how to delete an account.",
        },
      },
    ],
  },

  terms: {
    title: { ru: "Условия использования", en: "Terms of Use" },
    updated: { ru: "Обновлено 25 декабря 2026", en: "Updated December 25, 2026" },
    parts: [
      {
        title: { ru: "Что это за сайт", en: "What this site is" },
        text: {
          ru: "AVENIR рассказывает о своей экосистеме и собирает возможности для подростков и студентов. Пользоваться сайтом можно бесплатно и без регистрации.",
          en: "AVENIR presents its ecosystem and collects opportunities for teenagers and students. The site is free to use, with no sign-up.",
        },
      },
      {
        title: { ru: "Возможности в SPACE", en: "Opportunities in SPACE" },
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
          ru: "Названия программ и организаций принадлежат их владельцам. Упоминание в SPACE не означает партнёрства с AVENIR.",
          en: "Names of programs and organisations belong to their owners. Being listed in SPACE does not mean a partnership with AVENIR.",
        },
      },
      {
        title: { ru: "Изменения", en: "Changes" },
        text: {
          ru: "Когда появятся аккаунты, PULSE и VISION, мы дополним эти условия и укажем новую дату вверху страницы.",
          en: "When accounts, PULSE and VISION open, we will extend these terms and change the date at the top of the page.",
        },
      },
    ],
  },

  footer: {
    tagline: { ru: "AVENIR: место, где *возможности становятся ближе.*", en: "AVENIR: the place where *opportunities get closer.*" },
    sections: { ru: "Разделы", en: "Explore" },
    products: { ru: "Продукты", en: "Products" },
    follow: { ru: "Соцсети", en: "Follow" },
    legal: { ru: "Документы", en: "Legal" },
    top: { ru: "Наверх", en: "Back to top" },
  },

  contact: { email: "" },

  social: [
    { id: "telegram", name: "Telegram", url: "" },
    { id: "instagram", name: "Instagram", url: "" },
    { id: "tiktok", name: "TikTok", url: "" },
  ],
};
