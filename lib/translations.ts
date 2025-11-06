export type Translation = {
  header: {
    about: string;
    services: string;
    whyUs: string;
    partners: string;
    testimonials: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    title1: string;
    title2: string;
    subtitle: string;
    button: string;
  };
  about: {
    title: string;
    p1: string;
    p2: string;
  };
  timeline: {
    title: string;
    milestones: {
      year: string;
      title: string;
      description: string;
    }[];
  };
  services: {
    title: string;
    subtitle: string;
    learnMore: string;
    showLess: string;
    cards: {
      warehousing: { title: string; description: string; details: string };
      logistics: { title: string; description: string; details: string };
      automation: { title: string; description: string; details: string };
    };
  };
  whyUs: {
    tagline: string;
    title: string;
    subtitle: string;
    features: {
      coverage: { title: string; description: string };
      clients: { title: string; description: string };
      efficiency: { title: string; description: string };
      automation: { title: string; description: string };
    };
  };
  partners: {
    title: string;
    subtitle: string;
    brandsTitle: string;
    yourBrand: string;
    retailersTitle: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
    cards: {
      one: { quote: string };
      two: { quote: string };
      three: { quote: string };
    };
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      phone: string;
      message: string;
      button: string;
      status: string;
    };
  };
  footer: {
    rights: string;
    description: string;
    quickLinks: string;
    contactInfo: string;
    addressLabel: string;
    emailLabel: string;
    phoneLabel: string;
    address: string;
    phone: string; // ✅ добавлено
  };
};

export const translations: { [key: string]: Translation } = {
  en: {
    header: {
      about: "About Us",
      services: "Services",
      whyUs: "Why Us",
      partners: "Partners",
      testimonials: "Testimonials",
      contact: "Contact Us",
      openMenu: "Open Menu",
      closeMenu: "Close Menu",
    },
    hero: {
      title1: "Your Reliable Partner",
      title2: "in Distribution",
      subtitle:
        "Powering Your Growth with Precision Logistics and Unmatched Market Access.",
      button: "Explore Our Services",
    },
    about: {
      title:
        'A Decade of <span class="text-red-700">Distribution Mastery.</span>',
      p1: "With over a decade of proven efficiency in the Uzbekistan market, FILIGRAN INC. has built an effective warehousing and logistics infrastructure that ensures uninterrupted product supply across the country. Today, we operate in key regions, guaranteeing the highest standards of storage and delivery.",
      p2: "Our partnerships are forged on a foundation of mutual growth, unwavering trust, and measurable results. We leverage deep market intelligence and consumer insights to architect bespoke strategies that ensure your brand's successful launch and sustained dominance.",
    },
    timeline: {
      title: "Our Journey to Excellence",
      milestones: [
        {
          year: "2012",
          title: "Company Foundation",
          description:
            "FILIGRAN INC. is founded with a clear mission: to redefine distribution standards in Uzbekistan through innovation and reliability.",
        },
        {
          year: "2015",
          title: "First Major Partnership",
          description:
            "Secured a landmark partnership with a leading international brand, validating our model and expanding our portfolio.",
        },
        {
          year: "2018",
          title: "Strategic Warehouse Expansion",
          description:
            "Expanded our main warehouse to 10,000 m² to meet growing demand and enhance our logistical capabilities.",
        },
        {
          year: "2022",
          title: "Market Leadership",
          description:
            "Achieved a landmark milestone, earning the trust of over 11,000 B2B clients and solidifying our position as a market leader.",
        },
      ],
    },
    services: {
      title: "Engineered for Excellence: Our Core Services",
      subtitle:
        "Discover our integrated suite of solutions, designed to optimize every link in your supply chain with precision and care.",
      learnMore: "Learn More",
      showLess: "Show Less",
      cards: {
        warehousing: {
          title: "Warehousing & Infrastructure",
          description:
            "10,000+ m² of modern, temperature-controlled facilities ensuring your inventory is secure, accessible, and perfectly preserved.",
          details:
            "Our state-of-the-art facilities maintain a temperature range of +5°C to +22°C, ensuring product preservation year-round. With expansion capabilities up to 20,000 m², we provide the scalable infrastructure to support your growth at every stage.",
        },
        logistics: {
          title: "Logistics & Distribution",
          description:
            "A proprietary fleet of 50 vehicles guarantees full control, quality, and uninterrupted delivery across the nation.",
          details:
            "Our advanced logistics network guarantees rapid, stable deliveries across all retail channels, conquering even the most challenging regions to connect you with your customers.",
        },
        automation: {
          title: "Supply Chain Automation",
          description:
            "A digital ecosystem providing complete transparency, actionable analytics, and superior efficiency.",
          details:
            "Our modern technological solutions and CRM systems provide process transparency, analytics, and a high level of service for our partners, ensuring reliability and reducing costs.",
        },
      },
    },
    whyUs: {
      tagline: "The FILIGRAN Advantage",
      title: "A Structure Built for Your Success",
      subtitle:
        "We deliver more than products; we deliver strategic growth, operational peace of mind, and a tangible competitive edge.",
      features: {
        coverage: {
          title: "Unrivaled National Coverage",
          description:
            "Our network spans 4 regions and 140+ districts, offering unparalleled market penetration and ensuring your products are precisely where your customers are.",
        },
        clients: {
          title: "Expansive B2B Network",
          description:
            "With a portfolio of over 11,000 B2B clients, we provide immediate access to robust and established sales channels, from retail to HoReCa.",
        },
        efficiency: {
          title: "Proven Operational Excellence",
          description:
            "A team of 170 specialists drives an annual turnover exceeding $12 million, a testament to our efficiency, quality, and service.",
        },
        automation: {
          title: "Intelligent Automation",
          description:
            "Our digital supply chain platform provides the data and transparency you need to make smarter decisions and stay ahead of the curve.",
        },
      },
    },
    partners: {
      title: "In Select Company",
      subtitle:
        "The company we keep reflects our commitment to excellence. We are the trusted distribution partner for market leaders and innovators.",
      brandsTitle: "Our Brand Partners",
      yourBrand: "Your Brand Here",
      retailersTitle: "We Collaborate With Retailers Such As",
    },
    testimonials: {
      title: "What Our Partners Say",
      subtitle:
        "Our success is measured by the success of our clients. We are proud to be a vital part of their growth stories.",
      cards: {
        one: {
          quote:
            "FILIGRAN didn't just optimize our supply chain; they revolutionized it. Their precision and reliability have given us an unprecedented competitive edge in a fast-moving market.",
        },
        two: {
          quote:
            "The proactivity and scalability of the FILIGRAN team are unmatched. They anticipated our needs and grew with us seamlessly during our most critical expansion phase.",
        },
        three: {
          quote:
            "Choosing FILIGRAN was a strategic move that paid dividends. Their deep market expertise and unwavering commitment to our success make them more than a provider—they are a true partner.",
        },
      },
    },
    contact: {
      title: "Let's Grow Your Business Together!",
      subtitle:
        "Have a project in mind or a challenge to solve? We're ready to listen. Let's connect and explore how we can elevate your business.",
      form: {
        name: "Full name",
        email: "Email address",
        phone: "Phone (Optional)",
        message: "How can we help?",
        button: "Send Message",
        status:
          "Thank you for your message! We will get back to you shortly.",
      },
    },
    footer: {
      rights: "All Rights Reserved.",
      description:
        "Pioneering the future of distribution with intelligent logistics, unwavering reliability, and a deep commitment to the success of our partners.",
      quickLinks: "Quick Links",
      contactInfo: "Contact Info",
      addressLabel: "Address",
      emailLabel: "Email",
      phoneLabel: "Phone",
      address:
        "Tashkent region, Tashkent district, Karasaroy MFY, Shoxsada street, house 68",
      phone: "+998 95 500 66 66",
    },
  },

  ru: {
    header: {
      about: "О нас",
      services: "Услуги",
      whyUs: "Почему мы",
      partners: "Партнеры",
      testimonials: "Отзывы",
      contact: "Связаться с нами",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
    },
    hero: {
      title1: "Ваш надежный партнёр",
      title2: "в сфере дистрибуции",
      subtitle:
        "Обеспечиваем ваш рост с помощью точной логистики и непревзойденного доступа к рынку.",
      button: "Наши услуги",
    },
    about: {
      title:
        'Десятилетие <span class="text-red-700">мастерства в дистрибуции.</span>',
      p1: "Обладая более чем десятилетним опытом доказанной эффективности на рынке Узбекистана, FILIGRAN INC. создала эффективную складскую и логистическую инфраструктуру, которая обеспечивает бесперебойные поставки продукции по всей стране. Сегодня мы работаем в ключевых регионах, гарантируя высочайшие стандарты хранения и доставки.",
      p2: "Наши партнерские отношения строятся на основе взаимного роста, непоколебимого доверия и измеримых результатов. Мы используем глубокие знания рынка и поведения потребителей для разработки индивидуальных стратегий, обеспечивающих успешный запуск и устойчивое доминирование вашего бренда.",
    },
    timeline: {
      title: "Наш путь к совершенству",
      milestones: [
        {
          year: "2012",
          title: "Основание компании",
          description:
            "FILIGRAN INC. основана с четкой миссией: переопределить стандарты дистрибуции в Узбекистане через инновации и надежность.",
        },
        {
          year: "2015",
          title: "Первое крупное партнерство",
          description:
            "Заключено знаковое партнерство с ведущим международным брендом, подтвердившее нашу модель и расширившее портфолио.",
        },
        {
          year: "2018",
          title: "Стратегическое расширение склада",
          description:
            "Наш главный склад был расширен до 10 000 м² для удовлетворения растущего спроса и усиления логистических возможностей.",
        },
        {
          year: "2022",
          title: "Лидерство на рынке",
          description:
            "Достигнут важный рубеж: мы заслужили доверие более 11 000 B2B клиентов и укрепили свои позиции в качестве лидера рынка.",
        },
      ],
    },
    services: {
      title: "Создано для совершенства: наши ключевые услуги",
      subtitle:
        "Откройте для себя наш интегрированный комплекс решений, разработанный для точной и бережной оптимизации каждого звена вашей цепи поставок.",
      learnMore: "Узнать больше",
      showLess: "Скрыть",
      cards: {
        warehousing: {
          title: "Складская инфраструктура",
          description:
            "Более 10 000 м² современных складов с контролируемой температурой, обеспечивающих безопасность, доступность и идеальную сохранность ваших запасов.",
          details:
            "Наши современные объекты поддерживают температурный режим от +5°C до +22°C. С возможностью расширения до 20 000 м², мы предоставляем масштабируемую инфраструктуру для поддержки вашего роста на каждом этапе.",
        },
        logistics: {
          title: "Логистика и дистрибуция",
          description:
            "Собственный автопарк из 50 автомобилей гарантирует полный контроль, качество и бесперебойные поставки по всей стране.",
          details:
            "Наша передовая логистическая сеть гарантирует быстрые и стабильные поставки по всем розничным каналам, преодолевая даже самые сложные регионы, чтобы связать вас с вашими клиентами.",
        },
        automation: {
          title: "Автоматизация цепи поставок",
          description:
            "Цифровая экосистема, обеспечивающая полную прозрачность, действенную аналитику и превосходную эффективность.",
          details:
            "Наши современные технологические решения и CRM-системы обеспечивают прозрачность процессов, аналитику и высокий уровень обслуживания для наших партнеров, гарантируя надежность и снижение затрат.",
        },
      },
    },
    whyUs: {
      tagline: "Преимущество FILIGRAN",
      title: "Структура, созданная для вашего успеха",
      subtitle:
        "Мы поставляем больше, чем просто продукты; мы обеспечиваем стратегический рост, операционное спокойствие и ощутимое конкурентное преимущество.",
      features: {
        coverage: {
          title: "Непревзойденный национальный охват",
          description:
            "Наша сеть охватывает 4 региона и более 140 районов, предлагая беспрецедентное проникновение на рынок и гарантируя, что ваши продукты будут именно там, где ваши клиенты.",
        },
        clients: {
          title: "Обширная B2B сеть",
          description:
            "С портфелем из более чем 11 000 B2B клиентов, мы предоставляем немедленный доступ к надежным и устоявшимся каналам продаж, от розницы до HoReCa.",
        },
        efficiency: {
          title: "Доказанное операционное превосходство",
          description:
            "Команда из 170 специалистов обеспечивает годовой оборот свыше 12 миллионов долларов — свидетельство нашей эффективности, качества и сервиса.",
        },
        automation: {
          title: "Интеллектуальная автоматизация",
          description:
            "Наша цифровая платформа управления цепями поставок предоставляет данные и прозрачность, необходимые для принятия более разумных решений и опережения конкурентов.",
        },
      },
    },
    partners: {
      title: "В избранной компании",
      subtitle:
        "Компании, с которыми мы работаем, отражают наше стремление к совершенству. Мы — надежный партнер по дистрибуции для лидеров рынка и новаторов.",
      brandsTitle: "Наши бренды-партнеры",
      yourBrand: "Ваш бренд здесь",
      retailersTitle: "Мы сотрудничаем с такими ритейлерами как",
    },
    testimonials: {
      title: "Что говорят наши партнеры",
      subtitle:
        "Наш успех измеряется успехом наших клиентов. Мы гордимся тем, что являемся важной частью их историй роста.",
      cards: {
        one: {
          quote:
            "FILIGRAN не просто оптимизировал нашу цепь поставок — они ее революционизировали. Их точность и надежность дали нам беспрецедентное конкурентное преимущество на быстро меняющемся рынке.",
        },
        two: {
          quote:
            "Проактивность и масштабируемость команды FILIGRAN не имеют себе равных. Они предвосхищали наши потребности и росли вместе с нами в самый критический этап нашего расширения.",
        },
        three: {
          quote:
            "Выбор FILIGRAN был стратегическим шагом, который принес свои дивиденды. Их глубокая рыночная экспертиза и непоколебимая приверженность нашему успеху делают их больше, чем поставщиком — они настоящий партнер.",
        },
      },
    },
    contact: {
      title: "Давайте развивать ваш бизнес вместе!",
      subtitle:
        "У вас есть проект или задача, которую нужно решить? Мы готовы выслушать. Давайте свяжемся и обсудим, как мы можем поднять ваш бизнес на новый уровень.",
      form: {
        name: "Полное имя",
        email: "Электронный адрес",
        phone: "Телефон (необязательно)",
        message: "Чем мы можем помочь?",
        button: "Отправить сообщение",
        status:
          "Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.",
      },
    },
    footer: {
      rights: "Все права защищены.",
      description:
        "Прокладывая путь в будущее дистрибуции с помощью интеллектуальной логистики, непоколебимой надежности и глубокой приверженности успеху наших партнеров.",
      quickLinks: "Быстрые ссылки",
      contactInfo: "Контактная информация",
      addressLabel: "Адрес",
      emailLabel: "E-mail",
      phoneLabel: "Телефон",
      address:
        "Ташкентская область, Ташкентский район, Карасарай МФЙ, ул. Шохсада, дом 68",
      phone: "+998 95 500 66 66",
    },
  },

  uz: {
    header: {
      about: "Biz haqimizda",
      services: "Xizmatlar",
      whyUs: "Nima uchun biz",
      partners: "Hamkorlar",
      testimonials: "Fikr-mulohazalar",
      contact: "Biz bilan bog'lanish",
      openMenu: "Menyuni ochish",
      closeMenu: "Menyuni yopish",
    },
    hero: {
      title1: "Sizning ishonchli hamkoringiz",
      title2: "distribyutsiya sohasida",
      subtitle:
        "Aniq logistika va misli ko'rilmagan bozorga chiqish imkoniyati bilan o'sishingizni ta'minlaymiz.",
      button: "Xizmatlarimizni o'rganing",
    },
    about: {
      title:
        'Distribyutsiyada o\'n yillik <span class="text-red-700">mahorat.</span>',
      p1: "O'zbekiston bozorida o'n yildan ortiq tasdiqlangan samaradorlik bilan FILIGRAN INC. mamlakat bo'ylab mahsulotlarni uzluksiz yetkazib berishni ta'minlaydigan samarali omborxona va logistika infratuzilmasini yaratdi. Bugungi kunda biz asosiy hududlarda faoliyat yuritamiz va saqlash hamda yetkazib berishning eng yuqori standartlarini kafolatlaymiz.",
      p2: "Bizning hamkorligimiz o'zaro o'sish, mustahkam ishonch va sezilarli natijalar poydevoriga qurilgan. Biz brendingizning muvaffaqiyatli ishga tushirilishi va barqaror hukmronligini ta'minlaydigan individual strategiyalarni yaratish uchun chuqur bozor bilimlari va iste'molchilar tushunchalaridan foydalanamiz.",
    },
    timeline: {
      title: "Mukammallik sari yo'limiz",
      milestones: [
        {
          year: "2012",
          title: "Kompaniya tashkil etilishi",
          description:
            "FILIGRAN INC. O'zbekistonda innovatsiyalar va ishonchlilik orqali distribyutsiya standartlarini qayta belgilashdek aniq maqsad bilan tashkil etilgan.",
        },
        {
          year: "2015",
          title: "Birinchi yirik hamkorlik",
          description:
            "Yetakchi xalqaro brend bilan muhim hamkorlikni yo'lga qo'yib, modelimizni tasdiqladik va portfelimizni kengaytirdik.",
        },
        {
          year: "2018",
          title: "Strategik omborxonani kengaytirish",
          description:
            "O'sib borayotgan talabni qondirish va logistika imkoniyatlarimizni kuchaytirish uchun asosiy omborimizni 10 000 m² gacha kengaytirdik.",
        },
        {
          year: "2022",
          title: "Bozor yetakchiligi",
          description:
            "11 000 dan ortiq B2B mijozlarning ishonchini qozonib, bozor yetakchisi sifatidagi mavqeimizni mustahkamlab, muhim marraga erishdik.",
        },
      ],
    },
    services: {
      title: "Mukammallik uchun yaratilgan: Asosiy xizmatlarimiz",
      subtitle:
        "Ta'minot zanjiringizning har bir bo'g'inini aniqlik va e'tibor bilan optimallashtirish uchun mo'ljallangan integratsiyalashgan yechimlar to'plamimizni kashf eting.",
      learnMore: "Batafsil",
      showLess: "Kamroq",
      cards: {
        warehousing: {
          title: "Omborxona va infratuzilma",
          description:
            "10 000+ m² zamonaviy, harorat nazorati ostidagi omborxonalar inventarizatsiyangiz xavfsiz, qulay va mukammal saqlanishini ta'minlaydi.",
          details:
            "Bizning zamonaviy inshootlarimiz +5°C dan +22°C gacha bo'lgan haroratni saqlab turadi. 20 000 m² gacha kengaytirish imkoniyati bilan, biz har bir bosqichda o'sishingizni qo'llab-quvvatlaydigan miqyosli infratuzilmani taqdim etamiz.",
        },
        logistics: {
          title: "Logistika va distribyutsiya",
          description:
            "50 ta transport vositasidan iborat shaxsiy avtoparkimiz butun mamlakat bo'ylab to'liq nazorat, sifat va uzluksiz yetkazib berishni kafolatlaydi.",
          details:
            "Bizning ilg'or logistika tarmog'imiz sizni mijozlaringiz bilan bog'lash uchun eng qiyin hududlarni ham zabt etib, barcha chakana savdo kanallari bo'ylab tezkor va barqaror yetkazib berishni kafolatlaydi.",
        },
        automation: {
          title: "Ta'minot zanjirini avtomatlashtirish",
          description:
            "To'liq shaffoflik, amaliy tahlillar va yuqori samaradorlikni ta'minlaydigan raqamli ekotizim.",
          details:
            "Bizning zamonaviy texnologik yechimlarimiz va CRM tizimlarimiz jarayonlarning shaffofligini, tahlillarni va hamkorlarimiz uchun yuqori darajadagi xizmatni ta'minlab, ishonchlilikni oshiradi va xarajatlarni kamaytiradi.",
        },
      },
    },
    whyUs: {
      tagline: "FILIGRAN afzalligi",
      title: "Sizning muvaffaqiyatingiz uchun qurilgan tuzilma",
      subtitle:
        "Biz mahsulotlardan ko'prog'ini yetkazib beramiz; biz strategik o'sish, operatsion xotirjamlik va sezilarli raqobat ustunligini ta'minlaymiz.",
      features: {
        coverage: {
          title: "Benuqson milliy qamrov",
          description:
            "Bizning tarmog'imiz 4 ta viloyat va 140 dan ortiq tumanlarni qamrab olib, bozorga misli ko'rilmagan darajada kirib borishni taklif qiladi va mahsulotlaringiz aynan mijozlaringiz bo'lgan joyda bo'lishini ta'minlaydi.",
        },
        clients: {
          title: "Keng B2B tarmog'i",
          description:
            "11 000 dan ortiq B2B mijozlar portfeli bilan biz chakana savdodan HoReCa gacha bo'lgan mustahkam va shakllangan savdo kanallariga zudlik bilan kirishni ta'minlaymiz.",
        },
        efficiency: {
          title: "Tasdiqlangan operatsion mukammallik",
          description:
            "170 nafar mutaxassisdan iborat jamoa yillik 12 million dollardan ortiq aylanmani amalga oshiradi - bu bizning samaradorligimiz, sifatimiz va xizmatimizning isbotidir.",
        },
        automation: {
          title: "Intellektual avtomatlashtirish",
          description:
            "Bizning raqamli ta'minot zanjirini boshqarish platformamiz aqlliroq qarorlar qabul qilish va raqobatchilardan oldinda bo'lish uchun kerakli ma'lumotlar va shaffoflikni ta'minlaydi.",
        },
      },
    },
    partners: {
      title: "Tanlanganlar qatorida",
      subtitle:
        "Biz ishlaydigan kompaniyalar mukammallikka bo'lgan intilishimizni aks ettiradi. Biz bozor yetakchilari va innovatorlar uchun ishonchli distribyutsiya hamkorimiz.",
      brandsTitle: "Bizning brend hamkorlarimiz",
      yourBrand: "Sizning brendingiz",
      retailersTitle: "Biz quyidagi chakana sotuvchilar bilan hamkorlik qilamiz",
    },
    testimonials: {
      title: "Hamkorlarimiz nima deydi",
      subtitle:
        "Bizning muvaffaqiyatimiz mijozlarimizning muvaffaqiyati bilan o'lchanadi. Biz ularning o'sish hikoyalarining muhim bir qismi ekanligimizdan faxrlanamiz.",
      cards: {
        one: {
          quote:
            "FILIGRAN bizning ta'minot zanjirimizni shunchaki optimallashtirmadi; ular uni inqilob qildilar. Ularning aniqligi va ishonchliligi bizga tez o'zgaruvchan bozorda misli ko'rilmagan raqobat ustunligini berdi.",
        },
        two: {
          quote:
            "FILIGRAN jamoasining faolligi va miqyoslanuvchanligi tengsizdir. Ular bizning ehtiyojlarimizni oldindan bilishdi va eng muhim kengayish bosqichimizda biz bilan muammosiz o'sishdi.",
        },
        three: {
          quote:
            "FILIGRAN'ni tanlash o'z samarasini bergan strategik qadam bo'ldi. Ularning chuqur bozor tajribasi va muvaffaqiyatimizga sodiqligi ularni shunchaki yetkazib beruvchidan ko'ra ko'proq qiladi - ular haqiqiy hamkordir.",
        },
      },
    },
    contact: {
      title: "Keling, biznesingizni birga rivojlantiraylik!",
      subtitle:
        "Amalga oshirmoqchi bo'lgan loyihangiz yoki hal qilinishi kerak bo'lgan muammoingiz bormi? Biz tinglashga tayyormiz. Keling, bog'lanamiz va biznesingizni qanday qilib yuqori darajaga ko'tarishimiz mumkinligini o'rganamiz.",
      form: {
        name: "To'liq ism",
        email: "Elektron pochta manzili",
        phone: "Telefon (ixtiyoriy)",
        message: "Qanday yordam bera olamiz?",
        button: "Xabarni yuborish",
        status: "Xabaringiz uchun rahmat! Tez orada siz bilan bog'lanamiz.",
      },
    },
    footer: {
      rights: "Barcha huquqlar himoyalangan.",
      description:
        "Aqlli logistika, mustahkam ishonchlilik va hamkorlarimiz muvaffaqiyatiga chuqur sodiqlik bilan distribyutsiya kelajagini yaratamiz.",
      quickLinks: "Tezkor havolalar",
      contactInfo: "Aloqa ma'lumotlari",
      addressLabel: "Manzil",
      emailLabel: "E-mail",
      phoneLabel: "Telefon",
      address:
        "Toshkent viloyati, Toshkent tumani, Qorasaroy MFY, Shoxsada ko'chasi 68-uy",
      phone: "+998 95 500 66 66",
    },
  },
};
