export const routingQuestions = [
  {
    title: "Кто является заявителем (или может стать заявителем) проекта?",
    options: [
      "Физическое лицо (студент, молодой учёный, гражданин РФ)",
      "Юридическое лицо (ООО) или ИП, действующее менее 2–3 лет",
      "Действующее малое или среднее предприятие (МСП), работающее более 2–3 лет",
      "Молодёжная команда или НКО (возраст участников до 35 лет)",
    ],
  },
  {
    title: "На какой стадии находится ваш проект?",
    options: [
      "Идея: есть концепция, научно-технический задел или прототип, НИОКР не завершён",
      "Посевная (Seed): есть MVP, готовый к тестированию, продаж ещё нет",
      "Ранний рост (Early Growth): продукт готов, есть первые продажи, нужно масштабировать производство",
      "Зрелый бизнес: устойчивая выручка, требуется расширение, модернизация или выход на биржу",
    ],
  },
  {
    title: "Каков основной профиль вашего проекта?",
    options: [
      "Наукоёмкий / инновационный: новые технологии, материалы, приборы, IT, медицина, биотехнологии",
      "Социальный / молодёжный: культура, спорт, туризм, образование, экология, волонтёрство",
      "Традиционный МСП: торговля, услуги, производство, сельское хозяйство",
      "IT / цифровая экономика: ПО, интернет-сервисы, решения с использованием ИИ",
    ],
  },
  {
    title: "Какая сумма финансирования вам необходима на текущем этапе?",
    options: ["До 1 млн рублей", "От 1 до 5 млн рублей", "От 5 до 20 млн рублей", "Более 20 млн рублей или привлечение инвестиций / выход на IPO"],
  },
  {
    title: "Есть ли у вас статус малой технологической компании (МТК) или резидента «Сколково»?",
    options: [
      "Да, статус МТК есть или мы планируем его получить",
      "Да, мы резидент «Сколково»",
      "Нет, но мы хотим подать заявку на получение статуса",
      "Нет, он не требуется или мы не подходим под критерии",
    ],
  },
  {
    title: "Готовы ли вы к софинансированию?",
    options: [
      "Да, готовы вложить не менее 30% от суммы гранта",
      "Готовы, но не более 10–20%",
      "Нет, софинансирование невозможно",
      "Затрудняюсь ответить",
    ],
  },
  {
    title: "Есть ли у вас подтверждённая интеллектуальная собственность или научные публикации?",
    options: [
      "Да, есть патенты и/или публикации в Scopus/ВАК",
      "Есть заявки на регистрацию или ноу-хау",
      "Нет, но мы готовы оформить их в рамках проекта",
      "Для нашей сферы ИС не является критичной",
    ],
  },
  {
    title: "Планируете ли вы привлекать внешних инвесторов или выходить на биржу в ближайшие 1–2 года?",
    options: [
      "Да, нам интересен выпуск акций или облигаций",
      "Нам интересны частные инвестиции (бизнес-ангелы, фонды)",
      "Нет, рассчитываем на гранты и собственную выручку",
      "Пока не задумывались об этом",
    ],
  },
];

export const diagnosticQuestions = [
  { title: "ОКВЭД и организационно-правовая форма", question: "Деятельность и организационно-правовая форма заявителя соответствуют условиям выбранной программы.", formal: true, critical: true },
  { title: "Отсутствие задолженностей", question: "У заявителя нет просроченной задолженности по налогам, сборам и страховым взносам. При необходимости это можно подтвердить справкой ФНС.", formal: true, critical: true },
  { title: "Отсутствие ограничений", question: "Заявитель соответствует ограничениям конкурса, включая требования к статусу иностранного агента и офшорному участию, если они применимы. Компания не находится в процессе ликвидации или банкротства и соответствует ограничениям на участие в госзакупках, если они установлены.", formal: true, critical: true },
  { title: "Возраст заявителя", question: "Срок работы компании или возраст заявителя-физлица соответствует условиям выбранного конкурса.", formal: true, critical: false },
  { title: "Готовность к софинансированию", question: "Если конкурс требует софинансирования, вы располагаете средствами или можете законно их привлечь.", formal: true, critical: false },
  { title: "Целевое расходование средств", question: "Вы сверили бюджет проекта с перечнем допустимых расходов выбранного конкурса и знаете, на что можно потратить средства.", formal: true, critical: false },
  { title: "Новизна или социальная значимость", question: "Вы можете объяснить, чем ваше решение превосходит аналоги, или в чём состоит уникальная социальная значимость проекта.", formal: false, critical: false },
  { title: "Проработанность бизнес-плана", question: "У вас есть финансовая модель с расчётом самоокупаемости и, где это требуется, бюджетного эффекта.", formal: false, critical: false },
  { title: "Квалификация команды", question: "В команде есть люди с подтверждённым опытом реализации аналогичных проектов.", formal: false, critical: false },
  { title: "Наличие задела", question: "У вас есть результаты, которые можно показать в заявке: прототип, испытания, пилотные продажи или другой задел.", formal: false, critical: false },
  { title: "Маркетинговая стратегия", question: "Вы понимаете, кто ваш потребитель, какие каналы сбыта и ценовую политику вы будете использовать.", formal: false, critical: false },
  { title: "Готовность к отчётности", question: "Вы готовы вести раздельный учёт и отчитываться о целевом расходовании средств с периодичностью, установленной программой.", formal: false, critical: false },
];

const programs = {
  start: { name: "«Старт-1» Фонда содействия инновациям", description: "Проверьте конкурс для технологических проектов на ранней стадии.", href: "https://fasie.ru/" },
  business: { name: "«Бизнес-Старт» Фонда содействия инновациям", description: "Проверьте требования к заявителю, стадии коммерциализации и софинансированию.", href: "https://fasie.ru/" },
  youth: { name: "Росмолодёжь.Гранты", description: "Изучите конкурсы для молодёжных и социальных проектов, включая требования к возрасту и типу заявителя.", href: "https://fadm.gov.ru/" },
  msp: { name: "Меры поддержки на МСП.РФ", description: "Подберите доступные меры по региону, виду деятельности и типу заявителя.", href: "https://мсп.рф/" },
  skolkovo: { name: "Меры поддержки «Сколково»", description: "Проверьте программы и сервисы для действующих резидентов.", href: "https://sk.ru/" },
  regional: { name: "Региональный центр «Мой бизнес»", description: "Уточните региональные программы, консультации и требования к заявителям.", href: "https://мойбизнес.рф/" },
  capital: { name: "Инвестиции и инструменты рынка капитала", description: "Изучите требования к привлечению инвестиций, выпуску акций или облигаций в зависимости от стадии бизнеса.", href: null },
};

export function getRoutes(answers: number[]) {
  const [applicant, stage, profile, amount, status, funding, ip, investors] = answers;
  const technological = profile === 0 || profile === 3;
  const early = stage <= 1;
  const growth = stage === 2;
  const youngCompany = applicant === 1;
  const wantsCapital = investors === 0 || investors === 1;
  const routes = new Set<keyof typeof programs>();

  if (profile === 1 && (applicant === 0 || applicant === 3)) routes.add("youth");
  if (technological && early && (applicant === 0 || youngCompany)) routes.add("start");
  if (technological && growth && (youngCompany || applicant === 2) && funding !== 2) routes.add("business");
  if (technological && status === 1) routes.add("skolkovo");
  if (wantsCapital && (growth || stage === 3) && (amount >= 2 || investors === 0)) routes.add("capital");

  routes.add("msp");
  if (wantsCapital) routes.add("capital");
  routes.add("regional");
  const notes = [
    amount === 3 ? "Сверьте лимиты финансирования и оцените, нужно ли сочетать несколько источников." : null,
    status === 0 || status === 2 ? "Для мер с требованием к статусу МТК проверьте наличие статуса на дату подачи." : null,
    funding !== 0 ? "Уточните долю софинансирования и допустимые источники средств." : null,
    technological && (ip === 1 || ip === 2) ? "Подготовьте документы на интеллектуальную собственность и проверьте, требуются ли они в конкурсе." : null,
  ];

  return { programs: [...routes].slice(0, 2).map((route) => programs[route]), notes: notes.filter((note): note is string => note !== null) };
}

export function getReadiness(answers: boolean[]) {
  const risks = diagnosticQuestions.filter((_, index) => answers[index] === false);
  if (risks.some((risk) => risk.critical)) return { status: "stop", risks } as const;
  if (risks.some((risk) => risk.formal) || risks.length >= 3) return { status: "revise", risks } as const;
  return { status: "ready", risks } as const;
}

export type DiagnosticResult = {
  routes: ReturnType<typeof getRoutes>;
  readiness: ReturnType<typeof getReadiness>;
};

export function evaluateDiagnostic(routing: unknown, diagnosis: unknown): DiagnosticResult | null {
  if (!Array.isArray(routing) || routing.length !== routingQuestions.length ||
      !routing.every((answer, index) => Number.isInteger(answer) && answer >= 0 && answer < routingQuestions[index].options.length) ||
      !Array.isArray(diagnosis) || diagnosis.length !== diagnosticQuestions.length ||
      !diagnosis.every((answer) => typeof answer === "boolean")) return null;

  return { routes: getRoutes(routing), readiness: getReadiness(diagnosis) };
}
