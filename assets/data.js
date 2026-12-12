/* =====================================================================
   CV DATA — Taras Olenchyn
   Усі тексти сайту в трьох мовах: uk (українська), en (English), de (Deutsch).
   Щоб змінити дані на сайті — редагуйте цей файл.
   ===================================================================== */
window.CV = {
  person: {
    name: { uk: "Тарас Оленчин", en: "Taras Olenchyn", de: "Taras Olenchyn" },
    headline: {
      uk: "Адміністрування · ІТ-підтримка · Управління даними · Цифровізація",
      en: "Public Administration · IT Support · Data Management · Digitalisation",
      de: "Verwaltung · IT-Support · Datenmanagement · Digitalisierung"
    },
    location: { uk: "Гюрт (Hürth), Німеччина", en: "Hürth, Germany", de: "Hürth, Deutschland" },
    email: "olenchyntaras@gmail.com",
    phone: "0152 09043003",
    phoneIntl: "+4915209043003",
    linkedin: "https://www.linkedin.com/in/tarasolenchyn/",
    address: "Katharinenstraße 3, 50354 Hürth",
    birthdate: "04.06.1990",
    nationality: { uk: "Україна", en: "Ukrainian", de: "Ukrainisch" },
    license: {
      uk: "B, B1, C, C1 (видане в Україні)",
      en: "B, B1, C, C1 (issued in Ukraine)",
      de: "B, B1, C, C1 (ukrainische Fahrerlaubnis)"
    },
    photo: "assets/photo.jpg",
    cvPdf: "assets/Lebenslauf_Taras_Olenchyn.pdf"
  },

  summary: {
    uk: "Фахівець з адміністрування та ІТ з понад 12-річним досвідом у державному управлінні, ІТ-підтримці та управлінні даними. Впровадив систему електронного документообігу в усій районній державній адміністрації, вів державний реєстр із персональними даними та відповідав за інформаційну безпеку й електронні підписи. Магістр менеджменту (менеджмент організацій і адміністрування) — диплом оцінено німецьким Центральним бюро з питань іноземної освіти (ZAB). З 2026 року працюю в Stadtwerke Hürth AöR. Мета — долучитися до цифровізації муніципальних і державних процесів.",
    en: "Administration and IT professional with more than 12 years of experience in public administration, IT support and data management. Rolled out an electronic document management system across an entire district administration, maintained a state register containing personal data and was responsible for information security and digital signatures. Master’s degree in Management (Organisational Management and Administration), evaluated by Germany’s Central Office for Foreign Education (ZAB). Working at Stadtwerke Hürth AöR since 2026. Goal: contributing to the digital transformation of municipal and public-sector processes.",
    de: "Verwaltungs- und IT-Fachkraft mit über 12 Jahren Berufserfahrung in öffentlicher Verwaltung, IT-Support und Datenmanagement. Einführung eines elektronischen Dokumentenmanagementsystems in einer Kreisverwaltung, Führung eines staatlichen Registers mit personenbezogenen Daten sowie Verantwortung für Informationssicherheit und digitale Signaturen. Master in Management (Organisationsmanagement und Verwaltung), von der ZAB bewertet. Seit 2026 bei der Stadtwerke Hürth AöR tätig. Ziel: Mitarbeit an der Digitalisierung kommunaler und öffentlicher Prozesse."
  },

  stats: [
    { value: "12+", label: { uk: "років професійного досвіду", en: "years of professional experience", de: "Jahre Berufserfahrung" } },
    { value: "5", label: { uk: "років ведення державного реєстру", en: "years maintaining a state register", de: "Jahre staatliche Registerführung" } },
    { value: "4", label: { uk: "мови", en: "languages", de: "Sprachen" } },
    { value: "ZAB", label: { uk: "оцінений диплом магістра", en: "evaluated Master’s degree", de: "bewerteter Masterabschluss" } }
  ],

  highlights: [
    {
      icon: "doc",
      title: { uk: "Цифровий документообіг", en: "Digital document management", de: "Digitale Aktenführung" },
      text: {
        uk: "Впровадження системи електронного документообігу Megapolis.DocNet в усій районній адміністрації.",
        en: "Rolled out the Megapolis.DocNet document management system across the entire district administration.",
        de: "Einführung des DMS Megapolis.DocNet in der gesamten Kreisverwaltung."
      }
    },
    {
      icon: "shield",
      title: { uk: "Інформаційна безпека", en: "Information security", de: "Informationssicherheit" },
      text: {
        uk: "Адміністратор безпеки державної інформаційної системи «Державний реєстр виборців», керування електронними підписами.",
        en: "Security administrator of the state information system “State Voter Register”; management of electronic signatures.",
        de: "Sicherheitsadministrator des staatlichen Informationssystems „Wählerregister“; Verwaltung elektronischer Signaturen."
      }
    },
    {
      icon: "chart",
      title: { uk: "Дані та звітність", en: "Data & reporting", de: "Daten & Reporting" },
      text: {
        uk: "Аналіз і валідація даних, фінансова звітність — Excel, Google Sheets, Looker, SQL.",
        en: "Data analysis and validation, financial reporting — Excel, Google Sheets, Looker, SQL.",
        de: "Datenanalyse und -validierung, Finanzberichte — Excel, Google Sheets, Looker, SQL."
      }
    },
    {
      icon: "support",
      title: { uk: "ІТ-підтримка", en: "IT support", de: "IT-Support" },
      text: {
        uk: "Підтримка 1-го та 2-го рівня, встановлення й обслуговування обладнання та програмного забезпечення.",
        en: "1st/2nd-level support, installation and maintenance of hardware and software, user assistance.",
        de: "1st/2nd-Level-Support, Installation und Wartung von Hard- und Software, Anwenderbetreuung."
      }
    }
  ],

  /* Навички. id використовується для зв'язку з досвідом роботи (клік по навичці фільтрує досвід). */
  skillGroups: [
    {
      title: { uk: "Цифровізація та адміністрування", en: "Digitalisation & administration", de: "Digitalisierung & Verwaltung" },
      skills: [
        { id: "dms", label: { uk: "СЕД / е-справа (Megapolis.DocNet)", en: "DMS / e-files (Megapolis.DocNet)", de: "DMS / E-Akte (Megapolis.DocNet)" } },
        { id: "register", label: { uk: "Ведення реєстрів згідно із законом", en: "Statutory register management", de: "Registerführung nach gesetzlichen Vorgaben" } },
        { id: "deadlines", label: { uk: "Контроль строків і вхідної кореспонденції", en: "Deadline & incoming-mail control", de: "Fristen- und Posteingangskontrolle" } },
        { id: "admin", label: { uk: "Організаційна підтримка", en: "Administrative support", de: "Unterstützung administrativer Abläufe" } }
      ]
    },
    {
      title: { uk: "Інформаційна безпека", en: "Information security", de: "Informationssicherheit" },
      skills: [
        { id: "infosec", label: { uk: "Адміністрування безпеки ІС", en: "Information system security administration", de: "Sicherheitsadministration von IT-Systemen" } },
        { id: "esign", label: { uk: "Електронні підписи (КЕП)", en: "Electronic signatures", de: "Elektronische Signaturen" } },
        { id: "privacy", label: { uk: "Захист персональних даних", en: "Personal data protection", de: "Datenschutz" } }
      ]
    },
    {
      title: { uk: "ІТ-підтримка", en: "IT support", de: "IT-Support" },
      skills: [
        { id: "support", label: { uk: "Підтримка 1-го/2-го рівня", en: "1st/2nd-level support", de: "1st/2nd-Level-Support" } },
        { id: "hardware", label: { uk: "Обладнання та ПЗ: встановлення, обслуговування", en: "Hardware & software maintenance", de: "Wartung von Hard- und Software" } },
        { id: "helsi", label: { uk: "eHealth (HELSI)", en: "eHealth (HELSI)", de: "eHealth (HELSI)" } }
      ]
    },
    {
      title: { uk: "Дані та звітність", en: "Data & reporting", de: "Daten & Reporting" },
      skills: [
        { id: "excel", label: { uk: "Excel (формули, фінансові звіти)", en: "Excel (formulas, financial reports)", de: "Excel (Formeln, Finanzberichte)" } },
        { id: "gsheets", label: { uk: "Google Sheets", en: "Google Sheets", de: "Google Sheets" } },
        { id: "looker", label: { uk: "Looker", en: "Looker", de: "Looker" } },
        { id: "sql", label: { uk: "SQL (базовий рівень)", en: "SQL (basic)", de: "SQL (Grundkenntnisse)" } },
        { id: "validation", label: { uk: "Валідація та аналіз даних", en: "Data validation & analysis", de: "Datenvalidierung & -analyse" } }
      ]
    },
    {
      title: { uk: "Програмне забезпечення", en: "Software", de: "Software" },
      skills: [
        { id: "office", label: { uk: "Microsoft Office", en: "Microsoft Office", de: "Microsoft Office" } },
        { id: "gworkspace", label: { uk: "Google Workspace", en: "Google Workspace", de: "Google Workspace" } },
        { id: "libre", label: { uk: "LibreOffice", en: "LibreOffice", de: "LibreOffice" } },
        { id: "jira", label: { uk: "Jira", en: "Jira", de: "Jira" } },
        { id: "notion", label: { uk: "Notion", en: "Notion", de: "Notion" } },
        { id: "web", label: { uk: "HTML, CSS, JavaScript (базовий рівень)", en: "HTML, CSS, JavaScript (basic)", de: "HTML, CSS, JavaScript (Grundkenntnisse)" } },
        { id: "design", label: { uk: "SketchUp, CorelDRAW", en: "SketchUp, CorelDRAW", de: "SketchUp, CorelDRAW" } },
        { id: "ai", label: { uk: "ШІ-асистенти (Claude) для текстів, перекладів і таблиць", en: "AI assistants (Claude) for texts, translation & spreadsheets", de: "KI-Assistenten (Claude) für Texte, Übersetzungen & Tabellen" } }
      ]
    },
    {
      title: { uk: "Особисті якості", en: "Personal strengths", de: "Persönliche Stärken" },
      skills: [
        { id: "service", label: { uk: "Клієнтоорієнтованість", en: "Service & customer orientation", de: "Service- und Kundenorientierung" } },
        { id: "discretion", label: { uk: "Конфіденційність", en: "Discretion", de: "Diskretion" } },
        { id: "resilience", label: { uk: "Стресостійкість", en: "Resilience under pressure", de: "Belastbarkeit" } },
        { id: "teamwork", label: { uk: "Командна робота", en: "Teamwork", de: "Teamarbeit" } },
        { id: "learning", label: { uk: "Готовність навчатися", en: "Eagerness to learn", de: "Lernbereitschaft" } }
      ]
    }
  ],

  languages: [
    { name: { uk: "Українська", en: "Ukrainian", de: "Ukrainisch" }, level: { uk: "рідна", en: "native", de: "Muttersprache" }, value: 100 },
    { name: { uk: "Російська", en: "Russian", de: "Russisch" }, level: { uk: "вільно, усно й письмово", en: "fluent, spoken and written", de: "fließend in Wort und Schrift" }, value: 90 },
    { name: { uk: "Англійська", en: "English", de: "Englisch" }, level: { uk: "добре володіння", en: "good command", de: "gute Kenntnisse" }, value: 65 },
    { name: { uk: "Німецька", en: "German", de: "Deutsch" }, level: { uk: "B1 — сертифікат «Deutsch-Test für Zuwanderer»", en: "B1 — “Deutsch-Test für Zuwanderer” certificate", de: "B1 — Zertifikat „Deutsch-Test für Zuwanderer“" }, value: 55 }
  ],

  /* Досвід роботи. group: "core" — адміністрування, ІТ, дані; "other" — інший досвід.
     periods: [["РРРР-ММ", "РРРР-ММ" | null(дотепер)], ...] */
  experience: [
    {
      id: "stadtwerke", group: "other", periods: [["2026-07", null]],
      role: { uk: "Співробітник сервісної служби (неповний день)", en: "Service Assistant (part-time)", de: "Servicekraft (Teilzeit)" },
      org: { uk: "Stadtwerke Hürth AöR — міське комунальне підприємство", en: "Stadtwerke Hürth AöR — municipal utility", de: "Stadtwerke Hürth AöR" },
      place: { uk: "Гюрт, Німеччина", en: "Hürth, Germany", de: "Hürth" },
      skills: ["admin", "discretion", "service", "teamwork"],
      bullets: {
        uk: [
          "Підготовка та супровід нарад і заходів",
          "Підтримка адміністративних процесів і доручень",
          "Конфіденційне поводження з внутрішньою інформацією та документами",
          "Організаційні та сервісні завдання, забезпечення робочих зон витратними матеріалами"
        ],
        en: [
          "Preparing and supporting meetings and events",
          "Supporting administrative processes and errands",
          "Handling internal information and documents with discretion",
          "General service and organisational tasks; keeping shared areas supplied"
        ],
        de: [
          "Vorbereitung und Betreuung von Besprechungen und Veranstaltungen",
          "Unterstützung administrativer Abläufe und Botengänge",
          "Diskreter Umgang mit internen Informationen und Unterlagen",
          "Allgemeine Service- und Organisationstätigkeiten; Versorgung der Gemeinschaftsbereiche"
        ]
      }
    },
    {
      id: "newyorker", group: "other", periods: [["2026-05", "2026-06"]],
      role: { uk: "Помічник продавця", en: "Sales Assistant", de: "Verkaufshilfe" },
      org: { uk: "New Yorker SHK Jeans GmbH & Co. KG", en: "New Yorker SHK Jeans GmbH & Co. KG", de: "New Yorker SHK Jeans GmbH & Co. KG" },
      place: { uk: "Гюрт, Німеччина", en: "Hürth, Germany", de: "Hürth" },
      skills: ["service", "teamwork"],
      bullets: {
        uk: ["Консультування клієнтів, робота на касі", "Викладка товару, переоцінка та інвентаризація", "Приймання товару та організація складу"],
        en: ["Customer advice and checkout", "Merchandising, price changes and stocktaking", "Goods receipt and stockroom organisation"],
        de: ["Kundenberatung und Kasse", "Warenpräsentation, Preisänderungen und Inventur", "Warenannahme und Lagerorganisation"]
      }
    },
    {
      id: "family", group: "other", periods: [["2024-06", "2025-06"]], compact: true,
      role: { uk: "Сімейна пауза", en: "Family care period", de: "Familienzeit" },
      org: {
        uk: "Догляд і турбота про близьких; з 03/2025 — курс німецької мови",
        en: "Caring for a family member; German language course from 03/2025",
        de: "Betreuung und Pflege im familiären Umfeld; ab 03/2025 Deutschkurs"
      },
      place: { uk: "", en: "", de: "" },
      skills: [], bullets: { uk: [], en: [], de: [] }
    },
    {
      id: "iqos", group: "other", periods: [["2022-09", "2024-06"]],
      role: { uk: "Sales Expert (експерт з продажу)", en: "Sales Expert", de: "Sales Expert" },
      org: {
        uk: "Фірмовий магазин IQOS (Philip Morris Ukraine), LSP LLC / Technoline Trade LLC",
        en: "IQOS Flagship Store (Philip Morris Ukraine), LSP LLC / Technoline Trade LLC",
        de: "IQOS Flagship Store (Philip Morris Ukraine), LSP LLC / Technoline Trade LLC"
      },
      place: { uk: "Львів, Україна", en: "Lviv, Ukraine", de: "Lwiw, Ukraine" },
      skills: ["service", "teamwork", "resilience"],
      bullets: {
        uk: [
          "Консультування та обслуговування клієнтів преміум-сегмента",
          "Побудова довготривалих відносин із клієнтами",
          "Робота з внутрішніми цифровими системами та мобільними застосунками компанії",
          "Злагоджена командна робота за високого потоку відвідувачів"
        ],
        en: [
          "Advising and serving customers in the premium segment",
          "Building long-term customer relationships",
          "Working with internal digital tools and smartphone applications",
          "Reliable teamwork during high customer traffic and under time pressure"
        ],
        de: [
          "Beratung und Betreuung von Kunden im Premium-Segment",
          "Aufbau langfristiger Kundenbeziehungen",
          "Nutzung interner digitaler Systeme und Smartphone-Anwendungen",
          "Teamarbeit bei hohem Kundenaufkommen und unter Zeitdruck"
        ]
      }
    },
    {
      id: "hospital", group: "core", periods: [["2021-12", "2022-08"], ["2008-12", "2015-08"]],
      role: { uk: "Фахівець з ІТ-підтримки та звітності", en: "IT Systems Support & Reporting Specialist", de: "IT-Systembetreuer und Reporting" },
      org: { uk: "Перемишлянська центральна районна лікарня", en: "Peremyshliany Central District Hospital", de: "Zentrales Kreiskrankenhaus Peremyschljany" },
      place: { uk: "Перемишляни, Україна", en: "Peremyshliany, Ukraine", de: "Peremyschljany, Ukraine" },
      skills: ["excel", "support", "hardware", "helsi", "validation", "office"],
      bullets: {
        uk: [
          "Підготовка та аналіз звітів для бухгалтерії; щоденна робота з фінансовими даними в Excel (формули)",
          "ІТ-підтримка працівників і оперативне вирішення технічних проблем",
          "Налаштування, обслуговування та контроль апаратного й програмного забезпечення",
          "2021–2022: робота з електронною системою охорони здоров’я HELSI (eHealth)"
        ],
        en: [
          "Preparing and analysing reports for the accounting department; daily work with financial data in Excel (formulas)",
          "IT support for staff and prompt resolution of technical issues",
          "Configuration, maintenance and monitoring of hardware and software",
          "2021–2022: working with the national eHealth system HELSI"
        ],
        de: [
          "Erstellung und Analyse von Berichten für die Buchhaltung; tägliche Arbeit mit Finanzdaten in Excel (Formeln)",
          "IT-Support für Mitarbeitende und schnelle Lösung von IT-Problemen",
          "Konfiguration, Wartung und Kontrolle der Hard- und Software",
          "2021–2022: Arbeit mit dem elektronischen Gesundheitssystem HELSI (eHealth)"
        ]
      }
    },
    {
      id: "aspen", group: "core", periods: [["2021-06", "2021-11"]],
      role: { uk: "Спеціаліст з управління даними (віддалено)", en: "Data Management Specialist (remote)", de: "Spezialist für Datenmanagement (remote)" },
      org: { uk: "Aspen Technology Labs, Inc.", en: "Aspen Technology Labs, Inc.", de: "Aspen Technology Labs, Inc." },
      place: { uk: "Аспен, США (віддалено)", en: "Aspen, CO, USA (remote)", de: "Aspen, USA (remote)" },
      skills: ["validation", "gsheets", "sql"],
      bullets: {
        uk: [
          "Аналіз масивів даних для виявлення невідповідностей і можливостей для покращення",
          "Створення та перевірка звітів (Google Sheets, формули, бази даних)",
          "Збір даних із різних джерел; командна перевірка відсутніх або спотворених даних",
          "Узгодження збору даних із клієнтами в США (англійською мовою)"
        ],
        en: [
          "Analysing datasets to detect inconsistencies and opportunities for improvement",
          "Creating and validating reports (Google Sheets, formulas, databases)",
          "Collecting data from multiple sources; team reviews of missing or corrupted data",
          "Coordinating data collection with clients in the USA (in English)"
        ],
        de: [
          "Analyse von Datenbeständen zur Erkennung von Unregelmäßigkeiten und Verbesserungspotenzialen",
          "Erstellung und Validierung von Berichten (Google Sheets, Formeln, Datenbanken)",
          "Datenerhebung aus verschiedenen Quellen; Prüfung fehlender oder verfälschter Daten im Team",
          "Abstimmung der Datenerfassung mit Kunden in den USA (auf Englisch)"
        ]
      }
    },
    {
      id: "register", group: "core", periods: [["2016-04", "2021-02"]],
      role: {
        uk: "Головний спеціаліст відділу ведення Державного реєстру виборців",
        en: "IT & Register Administration Officer (Chief Specialist)",
        de: "Sachbearbeiter IT und Registerverwaltung"
      },
      org: {
        uk: "Перемишлянська районна державна адміністрація",
        en: "Peremyshliany District State Administration — State Voter Register Department",
        de: "Kreisverwaltung Peremyschljany — Abteilung Staatliches Wählerregister"
      },
      place: { uk: "Перемишляни, Україна", en: "Peremyshliany, Ukraine", de: "Peremyschljany, Ukraine" },
      skills: ["register", "infosec", "esign", "privacy", "dms", "hardware", "support"],
      bullets: {
        uk: [
          "Ведення Державного реєстру виборців: внесення, оновлення та вилучення даних відповідно до законодавства",
          "Оператор і адміністратор безпеки автоматизованої інформаційно-телекомунікаційної системи «Державний реєстр виборців»",
          "Впровадження системи електронного документообігу Megapolis.DocNet в усій районній адміністрації",
          "Керування електронними цифровими підписами працівників адміністрації",
          "Дотримання вимог комплексної системи захисту інформації (КСЗІ) під час роботи з персональними даними; обслуговування техніки та ПЗ реєстру"
        ],
        en: [
          "Maintaining the State Voter Register: entering, updating and deleting records in line with statutory requirements",
          "Operator and security administrator of the automated information system “State Voter Register”",
          "Rolled out the Megapolis.DocNet electronic document management system across the entire district administration",
          "Managing electronic digital signatures for administration staff",
          "Ensuring compliance with the information security management system when handling personal data; maintaining the register’s hardware and software"
        ],
        de: [
          "Führung des Staatlichen Wählerregisters: Erfassung, Aktualisierung und Löschung von Daten gemäß gesetzlichen Vorgaben",
          "Operator und Sicherheitsadministrator des automatisierten Informationssystems „Staatliches Wählerregister“",
          "Einführung des elektronischen Dokumentenmanagementsystems Megapolis.DocNet in der gesamten Kreisverwaltung",
          "Verwaltung elektronischer Signaturen für die Mitarbeitenden der Verwaltung",
          "Einhaltung der Informationssicherheitsvorgaben beim Umgang mit personenbezogenen Daten; Betreuung der Hard- und Software des Registers"
        ]
      }
    },
    {
      id: "control", group: "core", periods: [["2015-09", "2016-03"]],
      role: { uk: "Провідний спеціаліст сектору контролю", en: "Control & IT Support Officer (Lead Specialist)", de: "Sachbearbeiter Kontrolle und IT-Betreuung" },
      org: { uk: "Перемишлянська районна державна адміністрація", en: "Peremyshliany District State Administration", de: "Kreisverwaltung Peremyschljany" },
      place: { uk: "Перемишляни, Україна", en: "Peremyshliany, Ukraine", de: "Peremyschljany, Ukraine" },
      skills: ["deadlines", "support", "hardware", "excel", "office", "gworkspace"],
      bullets: {
        uk: [
          "Контроль строків виконання розпоряджень і доручень керівництва адміністрації",
          "Контроль вхідної кореспонденції",
          "Забезпечення роботи ІТ-інфраструктури та оргтехніки адміністрації",
          "Щоденна робота з таблицями в Excel, Google Workspace і Microsoft Office"
        ],
        en: [
          "Monitoring deadlines for orders and instructions issued by the administration’s management",
          "Incoming mail control",
          "Ensuring the operation of the administration’s IT and office equipment",
          "Daily work with spreadsheets in Excel, Google Workspace and Microsoft Office"
        ],
        de: [
          "Kontrolle der Ausführungsfristen von Anordnungen und Aufträgen der Verwaltungsleitung",
          "Posteingangskontrolle",
          "Sicherstellung des IT-Betriebs und der Bürotechnik der Verwaltung",
          "Tägliche Arbeit mit Tabellen in Excel, Google Workspace und Microsoft Office"
        ]
      }
    }
  ],

  education: [
    {
      period: ["2026-02", "2026-04"], kind: "training",
      title: { uk: "Коучинг із працевлаштування та цифрові компетенції (сертифікат)", en: "Job Application Coaching & Digital Skills (certificate)", de: "Bewerbercoaching & Digitale Kompetenzen (Zertifikat)" },
      org: { uk: "Deutsche Angestellten-Akademie (DAA), Брюль", en: "Deutsche Angestellten-Akademie (DAA), Brühl", de: "Deutsche Angestellten-Akademie (DAA), Brühl" }
    },
    {
      period: ["2025-09", "2025-11"], kind: "training",
      title: { uk: "Розробка особистої стратегії досягнення професійних цілей (сертифікат)", en: "Developing a Personal Strategy for Achieving Career Goals (certificate)", de: "Entwicklung einer persönlichen Strategie zur Erreichung beruflicher Ziele (Zertifikat)" },
      org: { uk: "International Motivation Training Deutschland GmbH, онлайн", en: "International Motivation Training Deutschland GmbH, online", de: "International Motivation Training Deutschland GmbH, online" }
    },
    {
      period: ["2025-03", "2025-09"], kind: "language",
      title: { uk: "Курс німецької мови — іспит «Deutsch-Test für Zuwanderer», рівень B1", en: "German language course — “Deutsch-Test für Zuwanderer”, level B1", de: "Deutschkurs, Abschluss: Deutsch-Test für Zuwanderer (B1)" },
      org: { uk: "Bénédict International Language & Business School GmbH, Кельн", en: "Bénédict International Language & Business School GmbH, Cologne", de: "Bénédict International Language & Business School GmbH, Köln" }
    },
    {
      period: ["2018-11", "2018-11"], kind: "training",
      title: { uk: "Основи веб-розробки та розробки застосунків (HTML5, CSS3, JavaScript)", en: "Fundamentals of Web & App Development (HTML5, CSS3, JavaScript)", de: "Grundlagen der Web- und App-Entwicklung (HTML5, CSS3, JavaScript)" },
      org: { uk: "SoftServe, Львів", en: "SoftServe, Lviv, Ukraine", de: "SoftServe, Lwiw (Ukraine)" }
    },
    {
      period: ["2012-09", "2013-07"], kind: "degree",
      title: { uk: "Магістр менеджменту — менеджмент організацій і адміністрування", en: "Master’s in Management — Organisational Management and Administration", de: "Master in Management — Organisationsmanagement und Verwaltung" },
      org: { uk: "Львівський державний університет внутрішніх справ", en: "Lviv State University of Internal Affairs, Ukraine", de: "Staatliche Universität für innere Angelegenheiten, Lwiw (Ukraine)" },
      note: {
        uk: "Диплом оцінено Центральним бюро з питань іноземної освіти Німеччини (ZAB), реєстр. № LN2026/18486-1",
        en: "Credential evaluation by Germany’s Central Office for Foreign Education (ZAB), Reg. No. LN2026/18486-1",
        de: "Zeugnisbewertung der Zentralstelle für ausländisches Bildungswesen (ZAB), Reg.-Nr. LN2026/18486-1"
      }
    },
    {
      period: ["2008-09", "2012-05"], kind: "degree",
      title: { uk: "Бакалавр — адміністрування", en: "Bachelor’s in Administration", de: "Bachelor in Verwaltung" },
      org: { uk: "Львівський державний університет внутрішніх справ", en: "Lviv State University of Internal Affairs, Ukraine", de: "Staatliche Universität für innere Angelegenheiten, Lwiw (Ukraine)" }
    },
    {
      period: ["1997-09", "2008-05"], kind: "school",
      title: { uk: "Повна загальна середня освіта", en: "Secondary school leaving certificate (Abitur equivalent)", de: "Abitur (Abschluss Sekundarstufe II)" },
      org: { uk: "Загальноосвітня школа № 2, м. Перемишляни", en: "Secondary School No. 2, Peremyshliany, Ukraine", de: "Sekundarschule Nr. 2, Peremyschljany (Ukraine)" }
    }
  ]
};
