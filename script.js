const translations = {
  en: {
    nav_about: "About", nav_skills: "Skills", nav_projects: "Projects", nav_certificates: "Achievements", nav_contact: "Contact",
    hero_eyebrow: "STUDENT · DEVELOPER · BUILDER",
    home_title: "Hi, I'm <span>Zufarjon</span>.",
    home_desc: "I build practical software and I'm focused on becoming a Java backend developer.",
    hero_projects: "Explore my work", hero_contact: "Get in touch", hero_location: "Based in Uzbekistan",
    terminal_caption: "Always learning. Always building.",
    about_eyebrow: "A LITTLE ABOUT ME", about_title: "Curious by nature. <span>Builder by choice.</span>",
    about_text: "I'm a student from Uzbekistan interested in software engineering, backend systems and technology-driven businesses. I enjoy turning ideas into working projects, learning how things work behind the scenes, and improving through practice.",
    fact_ielts: "IELTS overall", fact_focus: "Main programming focus", fact_languages: "Languages on this website",
    skills_eyebrow: "WHAT I'M WORKING WITH", skills_title: "Skills & learning", skills_subtitle: "A realistic snapshot of my current toolkit and learning path.",
    skill_java: "My primary language. Practising OOP, collections, file handling and application logic.",
    skill_python: "Used for Telegram bots, scripting and learning programming fundamentals.",
    skill_sql: "Learning relational databases, queries, joins and data modelling.",
    skill_spring: "Next step in my Java backend development path.",
    skill_web: "Building and styling responsive web pages.", skill_git: "Version control and publishing personal projects.",
    tag_focus: "Main focus", tag_skill: "Working knowledge", tag_learning: "Learning",
    projects_eyebrow: "SELECTED WORK", projects_title: "Projects", projects_subtitle: "Small steps, real projects, continuous improvement.",
    project_bank: "A console-based banking project with registration, login, deposits, withdrawals, transfers and transaction history.",
    project_vibrant: "A Telegram bot for an educational centre to manage student profiles, groups, teachers and payment status.",
    project_gaming: "A Telegram bot project featuring browser-based games and interactive experiences.",
    project_prep: "A Telegram bot created to support students preparing for academic lyceum entrance exams.",
    project_github: "Find it on GitHub ↗", project_open: "Open bot ↗",
    achievements_eyebrow: "MILESTONES", certificates_title: "Certificates & achievements",
    cert_ielts: "IELTS — Overall 7.0", cert_ielts_desc: "English language proficiency.",
    cert_cefr: "CEFR Multilevel — B2", cert_cefr_desc: "59 out of 75 points.",
    cert_office: "MS Office 2019", cert_office_desc: "Certificate from Micros Edu-Center.",
    cert_olympiad: "English Olympiad — 3rd place", cert_olympiad_desc: "Team competition; reported prize: 2,500,000 UZS.",
    cert_pep: "PEP-8 Python certificate", cert_pep_desc: "Certificate stated as Senior level.",
    contact_eyebrow: "LET'S CONNECT", contact_title: "Have a project or an idea?",
    contact_text: "I'm open to learning, collaboration and interesting conversations.",
    contact_telegram: "Message me on Telegram ↗",
    footer_text: "© 2026 Zufarjon Xojiakbarov. Built with curiosity and code."
  },
  uz: {
    nav_about: "Men haqimda", nav_skills: "Ko‘nikmalar", nav_projects: "Loyihalar", nav_certificates: "Yutuqlar", nav_contact: "Aloqa",
    hero_eyebrow: "O‘QUVCHI · DASTURCHI · YARATUVCHI",
    home_title: "Salom, men <span>Zufarjon</span>.",
    home_desc: "Amaliy dasturlar yarataman va Java backend dasturchisi bo‘lishga intilaman.",
    hero_projects: "Loyihalarim", hero_contact: "Bog‘lanish", hero_location: "O‘zbekiston",
    terminal_caption: "Doim o‘rganaman. Doim yarataman.",
    about_eyebrow: "MEN HAQIMDA", about_title: "Qiziquvchanman. <span>Yaratishni yoqtiraman.</span>",
    about_text: "Men O‘zbekistondan bo‘lgan o‘quvchiman. Dasturiy injiniring, backend tizimlari va texnologik biznesga qiziqaman. G‘oyalarni ishlaydigan loyihalarga aylantirishni va amaliyot orqali rivojlanishni yoqtiraman.",
    fact_ielts: "IELTS umumiy balli", fact_focus: "Asosiy dasturlash yo‘nalishi", fact_languages: "Sayt tillari",
    skills_eyebrow: "TEXNOLOGIYALAR", skills_title: "Ko‘nikmalar va o‘rganish", skills_subtitle: "Hozirgi bilimlarim va o‘rganish yo‘nalishim.",
    skill_java: "Asosiy dasturlash tilim. OOP, kolleksiyalar, fayllar bilan ishlash va dastur mantiqini o‘rganyapman.",
    skill_python: "Telegram botlar, skriptlar va dasturlash asoslari uchun ishlataman.",
    skill_sql: "Relatsion ma’lumotlar bazalari, so‘rovlar, JOIN va ma’lumotlar modelini o‘rganyapman.",
    skill_spring: "Java backend yo‘nalishidagi keyingi bosqichim.",
    skill_web: "Moslashuvchan veb-sahifalar yaratish va bezash.", skill_git: "Versiyalarni boshqarish va loyihalarni GitHub’ga joylash.",
    tag_focus: "Asosiy yo‘nalish", tag_skill: "Amaliy bilim", tag_learning: "O‘rganyapman",
    projects_eyebrow: "TANLANGAN ISHLAR", projects_title: "Loyihalar", projects_subtitle: "Kichik qadamlar, haqiqiy loyihalar va doimiy rivojlanish.",
    project_bank: "Ro‘yxatdan o‘tish, tizimga kirish, pul kiritish, yechish, o‘tkazmalar va tranzaksiyalar tarixiga ega konsol bank loyihasi.",
    project_vibrant: "O‘quv markazi uchun o‘quvchilar profili, guruhlar, o‘qituvchilar va to‘lov holatini boshqaruvchi Telegram bot.",
    project_gaming: "Brauzer o‘yinlari va interaktiv imkoniyatlarga ega Telegram bot loyihasi.",
    project_prep: "Akademik litsey imtihonlariga tayyorlanayotgan o‘quvchilar uchun Telegram bot.",
    project_github: "GitHub’da ko‘rish ↗", project_open: "Botni ochish ↗",
    achievements_eyebrow: "NATIJALAR", certificates_title: "Sertifikatlar va yutuqlar",
    cert_ielts: "IELTS — umumiy 7.0", cert_ielts_desc: "Ingliz tili darajasi.",
    cert_cefr: "CEFR Multilevel — B2", cert_cefr_desc: "75 balldan 59 ball.",
    cert_office: "MS Office 2019", cert_office_desc: "Micros Edu-Center sertifikati.",
    cert_olympiad: "Ingliz tili olimpiadasi — 3-o‘rin", cert_olympiad_desc: "Jamoaviy musobaqa; ko‘rsatilgan mukofot: 2 500 000 so‘m.",
    cert_pep: "PEP-8 Python sertifikati", cert_pep_desc: "Sertifikatda Senior darajasi ko‘rsatilgan.",
    contact_eyebrow: "BOG‘LANAMIZ", contact_title: "Loyiha yoki g‘oyangiz bormi?",
    contact_text: "O‘rganish, hamkorlik va qiziqarli suhbatlarga ochiqman.",
    contact_telegram: "Telegram orqali yozish ↗",
    footer_text: "© 2026 Zufarjon Xojiakbarov. Qiziqish va kod bilan yaratildi."
  },
  ru: {
    nav_about: "Обо мне", nav_skills: "Навыки", nav_projects: "Проекты", nav_certificates: "Достижения", nav_contact: "Контакты",
    hero_eyebrow: "УЧЕНИК · РАЗРАБОТЧИК · СОЗДАТЕЛЬ",
    home_title: "Привет, я <span>Zufarjon</span>.",
    home_desc: "Я создаю практичные программы и развиваюсь в направлении Java backend-разработки.",
    hero_projects: "Мои проекты", hero_contact: "Связаться", hero_location: "Узбекистан",
    terminal_caption: "Постоянно учусь. Постоянно создаю.",
    about_eyebrow: "НЕМНОГО ОБО МНЕ", about_title: "Любознательность. <span>Стремление создавать.</span>",
    about_text: "Я ученик из Узбекистана, интересуюсь разработкой ПО, backend-системами и технологическим бизнесом. Мне нравится превращать идеи в работающие проекты и развиваться на практике.",
    fact_ielts: "Общий балл IELTS", fact_focus: "Основное направление", fact_languages: "Языка сайта",
    skills_eyebrow: "МОЙ ИНСТРУМЕНТАРИЙ", skills_title: "Навыки и обучение", skills_subtitle: "Честный обзор текущих навыков и направления развития.",
    skill_java: "Основной язык программирования. Практикую ООП, коллекции, работу с файлами и логику приложений.",
    skill_python: "Использую для Telegram-ботов, скриптов и изучения основ программирования.",
    skill_sql: "Изучаю реляционные базы данных, запросы, JOIN и моделирование данных.",
    skill_spring: "Следующий этап моего пути в Java backend-разработке.",
    skill_web: "Создание и оформление адаптивных веб-страниц.", skill_git: "Контроль версий и публикация личных проектов.",
    tag_focus: "Основной фокус", tag_skill: "Практические знания", tag_learning: "Изучаю",
    projects_eyebrow: "ИЗБРАННЫЕ РАБОТЫ", projects_title: "Проекты", projects_subtitle: "Небольшие шаги, реальные проекты и постоянное развитие.",
    project_bank: "Банковский консольный проект с регистрацией, входом, пополнением, снятием, переводами и историей операций.",
    project_vibrant: "Telegram-бот для учебного центра: профили учеников, группы, преподаватели и статус оплаты.",
    project_gaming: "Проект Telegram-бота с браузерными играми и интерактивными возможностями.",
    project_prep: "Telegram-бот для учеников, готовящихся к вступительным экзаменам в академические лицеи.",
    project_github: "Найти на GitHub ↗", project_open: "Открыть бота ↗",
    achievements_eyebrow: "РЕЗУЛЬТАТЫ", certificates_title: "Сертификаты и достижения",
    cert_ielts: "IELTS — общий балл 7.0", cert_ielts_desc: "Подтверждение уровня английского языка.",
    cert_cefr: "CEFR Multilevel — B2", cert_cefr_desc: "59 баллов из 75.",
    cert_office: "MS Office 2019", cert_office_desc: "Сертификат Micros Edu-Center.",
    cert_olympiad: "Олимпиада по английскому — 3-е место", cert_olympiad_desc: "Командное соревнование; указанный приз: 2 500 000 сум.",
    cert_pep: "Сертификат PEP-8 Python", cert_pep_desc: "В сертификате указан уровень Senior.",
    contact_eyebrow: "БУДЕМ НА СВЯЗИ", contact_title: "Есть проект или идея?",
    contact_text: "Открыт к обучению, сотрудничеству и интересному общению.",
    contact_telegram: "Написать в Telegram ↗",
    footer_text: "© 2026 Zufarjon Xojiakbarov. Создано с любознательностью и кодом."
  }
};

function applyLanguage(lang) {
  const dictionary = translations[lang] || translations.en;
  document.querySelectorAll("[data-lang]").forEach((element) => {
    const key = element.dataset.lang;
    if (dictionary[key] !== undefined) element.innerHTML = dictionary[key];
  });
  document.documentElement.lang = lang;
  localStorage.setItem("site_lang", lang);
}

const languageSelect = document.getElementById("lang-select");
const savedLanguage = localStorage.getItem("site_lang") || "en";
if (languageSelect) {
  languageSelect.value = savedLanguage;
  applyLanguage(savedLanguage);
  languageSelect.addEventListener("change", (event) => applyLanguage(event.target.value));
}

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
