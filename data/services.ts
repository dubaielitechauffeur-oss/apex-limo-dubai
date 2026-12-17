import type { Locale } from "@/i18n/routing";
import { resolvePublicSeo, type PublicSeo } from "@/lib/public/seo-fields";
import type { Localized } from "@/lib/i18n-types";
import { routing } from "@/i18n/routing";
import { availableLocalesFor } from "@/lib/public/translation-coverage";
import { AGENCY_SERVICES } from "@/data/services-agency";

export interface ServiceFAQ {
  question: Localized;
  answer: Localized;
}

export interface ServiceImage {
  src: string;
  alt: Localized;
}

export interface Service {
  slug: string;
  name: Localized;
  tagline: Localized;
  heroSubtitle: Localized;
  shortDescription: Localized;
  /**
   * Long-form SEO copy, rendered through RichParagraph. Paragraphs may
   * contain hand-placed `[label](href)` markers (Markdown-lite) for a
   * handful of natural internal links to fleet vehicles, other services,
   * or locations — RichParagraph renders these as real Next.js Links.
   * Translators must preserve the `(href)` targets exactly and translate
   * only the bracketed label text.
   */
  longDescription: Localized<string[]>;
  /** Contextual stat shown next to the ★ 4.9 rating on this service's page. */
  ratingMetric: {
    value: string;
    label: Localized;
  };
  benefits: Localized<string[]>;
  whyChoose: Localized<string[]>;
  faqs: ServiceFAQ[];
  /**
   * Card image for the /services listing page. Reuses existing licensed
   * fleet photography as a placeholder — swap for dedicated service
   * photography later; the field/shape stays the same either way.
   */
  image: ServiceImage;
  /** Short 2-3 word chips shown on the homepage service card (not full sentences). */
  tags: Localized<string[]>;
  /**
   * Optional meta title / description / H1 / section-heading overrides, in
   * the same shape the CMS stores on `Service.seo`. The CMS import writes them
   * to the row, so they show up (and stay editable) in admin → Services → SEO.
   */
  seo?: {
    title: Partial<Localized>;
    description: Partial<Localized>;
    h1?: Partial<Localized>;
    headings?: Record<string, Partial<Localized>>;
  };
}

export const SERVICES: Service[] = [
  {
    slug: "airport-transfers",
    name: {
      en: "Airport Transfers",
      ar: "الاستقبال من المطار",
      ru: "Трансфер из аэропорта",
      zh: "机场接送",
      fr: "Transferts Aéroport",
      de: "Flughafentransfer",
    },
    tags: {
      en: ["Flight Tracking", "Meet & Greet", "Luggage Assistance"],
      ar: ["تتبع الرحلات", "استقبال شخصي", "مساعدة بالأمتعة"],
      ru: ["Отслеживание рейса", "Персональная встреча", "Помощь с багажом"],
      zh: ["航班追踪", "举牌迎接", "行李协助"],
      fr: ["Suivi de vol", "Accueil personnalisé", "Aide aux bagages"],
      de: ["Flugverfolgung", "Persönlicher Empfang", "Gepäckhilfe"],
    },
    image: {
      src: "/images/services/airport-transfer-jet-tarmac.webp",
      alt: {
        en: "Apex Limo Mercedes V-Class parked on the tarmac beside a private jet at dusk, ready for an airport transfer",
        ar: "سيارة مرسيدس V-Class تابعة لـ Apex Limo متوقفة على المدرج بجانب طائرة خاصة عند الغسق، جاهزة لتنفيذ عملية استقبال من المطار",
        ru: "Mercedes V-Class от Apex Limo припаркован на лётном поле рядом с частным самолётом в сумерках, готов к трансферу из аэропорта",
        zh: "Apex Limo奔驰V级商务车在黄昏时分停靠在私人飞机旁的停机坪上,准备执行机场接送任务",
        fr: "Mercedes Classe V d'Apex Limo garé sur le tarmac à côté d'un jet privé au crépuscule, prêt pour un transfert aéroport",
        de: "Apex Limo Mercedes V-Klasse steht bei Dämmerung neben einem Privatjet auf dem Rollfeld, bereit für einen Flughafentransfer",
      },
    },
    tagline: {
      en: "Meet-and-greet, every time",
      ar: "استقبال شخصي في كل مرة",
      ru: "Личная встреча каждый раз",
      zh: "每一次都举牌迎接",
      fr: "Un accueil personnalisé, à chaque fois",
      de: "Persönlicher Empfang, jedes Mal",
    },
    heroSubtitle: {
      en: "Meet-and-greet arrivals and punctual departures at DXB and DWC, with live flight tracking built into every booking.",
      ar: "استقبال شخصي عند الوصول ومغادرة في الموعد المحدد في مطاري DXB وDWC، مع متابعة مباشرة لرحلة الطيران في كل حجز.",
      ru: "Персональная встреча по прибытии и пунктуальные проводы в аэропортах DXB и DWC, с отслеживанием рейса в реальном времени в каждом бронировании.",
      zh: "在迪拜国际机场(DXB)及阿勒马克图姆国际机场(DWC)提供举牌迎接及准时送机服务,每次预订均包含实时航班追踪。",
      fr: "Accueil personnalisé à l'arrivée et départs ponctuels à DXB et DWC, avec suivi de vol en temps réel inclus dans chaque réservation.",
      de: "Persönlicher Empfang bei der Ankunft und pünktliche Abfahrten am DXB und DWC, mit Live-Flugverfolgung in jeder Buchung.",
    },
    shortDescription: {
      en: "Reliable airport pickups and drop-offs across Dubai, with flight tracking and meet-and-greet as standard.",
      ar: "خدمة استقبال وتوصيل موثوقة من وإلى المطار في جميع أنحاء دبي، مع متابعة الرحلات والاستقبال الشخصي كخدمة أساسية.",
      ru: "Надёжная встреча и доставка в аэропорт по всему Дубаю, с отслеживанием рейса и персональной встречей в стандартной комплектации.",
      zh: "覆盖迪拜全境的可靠机场接送服务,航班追踪及举牌迎接均为标配。",
      fr: "Prises en charge et déposes aéroport fiables dans tout Dubaï, avec suivi de vol et accueil personnalisé inclus en standard.",
      de: "Zuverlässige Flughafenabholungen und -transfers in ganz Dubai, mit Flugverfolgung und persönlichem Empfang als Standard.",
    },
    longDescription: {
      en: [
        "[Dubai International Airport (DXB)](/locations/dubai-international-airport-dxb) and Al Maktoum International (DWC) between them handle a volume of arrivals most cities never approach, and Apex's transfer service is built for that scale. We take your flight number, not just a pickup time, and track it in real time — if your flight is delayed, diverted, or arrives early, your chauffeur adjusts automatically. In the arrivals hall, your chauffeur waits with name signage and handles luggage from the carousel to the car, parked as close to the terminal exit as the road allows — typically a two to three-minute walk, rather than the fifteen-plus minutes a shared pickup zone can involve during peak hours.",
        "Departures get the same attention in reverse. We confirm your pickup the evening before travel, factoring in your specific terminal and typical security wait times rather than a blanket estimate — a 6 a.m. departure from one terminal gets a different buffer than a midday flight from another, since traffic and check-in queues genuinely differ — so travel day starts with nothing left to figure out.",
        "This is the service we run more than any other. Business travelers need a fast, discreet transfer; families arriving with several suitcases need real boot space and help loading without being asked twice. Fleet choice matters more here than most expect — a solo executive is usually best served by the [Mercedes S-Class](/fleet/mercedes-s-class), while families with checked luggage do better in the [Cadillac Escalade](/fleet/cadillac-escalade), which handles several passengers and a genuinely large amount of luggage without anyone perching a bag on their lap. For an arrival meant to set the tone for a trip — a honeymoon, a milestone celebration, a VIP welcome — the [Rolls-Royce Phantom](/fleet/rolls-royce-phantom) turns the transfer into part of the occasion.",
        "Every chauffeur assigned to airport work holds a valid UAE commercial license, passes a background check, and is trained specifically in arrivals-hall protocol — which terminal exit is quietest at 2 a.m., which route avoids the morning backup, and how to spot a delay before the airport's own app has updated.",
        "Booking takes a couple of minutes online or via WhatsApp, and you'll receive your chauffeur's details ahead of time. Pricing is fixed once confirmed — a delayed flight or a longer immigration queue is something we plan for, not a cost passed on to you. It's why airport transfers are the service most clients book first, and often the one that brings them back for [Corporate Chauffeur Service](/services/corporate-chauffeur) and everything in between.",
      ],
      ar: [
        "يستقبل [مطار دبي الدولي (DXB)](/locations/dubai-international-airport-dxb) ومطار آل مكتوم الدولي (DWC) مجتمعَين حجمًا من الرحلات لا تقترب منه معظم المدن، وخدمة النقل لدى Apex مصممة لتلائم هذا الحجم. نأخذ رقم رحلتكم، وليس فقط موعد الاستقبال، ونتابعه لحظة بلحظة - فإذا تأخرت الرحلة أو تم تحويلها أو وصلت مبكرًا، يقوم سائقكم بتعديل الموعد تلقائيًا. في صالة الوصول، ينتظركم سائقكم حاملاً لافتة باسمكم ويتولى نقل الأمتعة من سير الحقائب إلى السيارة، المتوقفة بأقرب ما يمكن من مخرج الصالة - عادةً مسيرة دقيقتين إلى ثلاث دقائق، بدلاً من الخمس عشرة دقيقة أو أكثر التي قد تستغرقها منطقة الاستقبال المشتركة في أوقات الذروة.",
        "تحظى رحلات المغادرة بالاهتمام ذاته بالاتجاه المعاكس. نؤكد موعد استقبالكم مساء اليوم السابق للسفر، آخذين بعين الاعتبار الصالة المحددة وأوقات الانتظار المعتادة عند نقاط التفتيش الأمني بدلاً من تقدير عام - فرحلة مغادرة الساعة السادسة صباحًا من صالة معينة تحتاج هامش وقت مختلفًا عن رحلة ظهيرة من صالة أخرى، إذ تختلف حركة المرور وطوابير تسجيل الوصول فعليًا - بحيث يبدأ يوم السفر ولا شيء متروكًا للصدفة.",
        "هذه هي الخدمة التي نقدمها أكثر من أي خدمة أخرى. يحتاج المسافرون التجاريون إلى نقل سريع وغير ملفت؛ بينما تحتاج العائلات الواصلة بعدة حقائب إلى مساحة صندوق فعلية ومساعدة في التحميل دون أن يُطلب منهم ذلك مرتين. اختيار السيارة يهم هنا أكثر مما يتوقع الكثيرون - فالمسؤول التنفيذي المنفرد عادةً ما تخدمه [مرسيدس S-Class](/fleet/mercedes-s-class) على أفضل وجه، بينما تحصل العائلات ذات الأمتعة المسجلة على تجربة أفضل في [كاديلاك إسكاليد](/fleet/cadillac-escalade)، التي تستوعب عدة ركاب وكمية كبيرة فعليًا من الأمتعة دون أن يضطر أحد لوضع حقيبة على حجره. أما بالنسبة لوصول يُراد له أن يحدد طابع الرحلة بأكملها - شهر عسل، احتفال بمناسبة هامة، استقبال لشخصية مهمة - فإن [رولز رويس فانتوم](/fleet/rolls-royce-phantom) يحوّل عملية الاستقبال إلى جزء من المناسبة نفسها.",
        "كل سائق مُكلّف بمهام المطار يحمل رخصة قيادة تجارية سارية المفعول في دولة الإمارات، ويجتاز فحص السجل الجنائي، ويتلقى تدريبًا خاصًا على بروتوكولات صالة الوصول - أي مخرج من الصالة أكثر هدوءًا في الساعة الثانية صباحًا، وأي طريق يتجنب الازدحام الصباحي، وكيفية توقع التأخير قبل أن يُحدَّث تطبيق المطار نفسه.",
        "يستغرق الحجز بضع دقائق عبر الإنترنت أو واتساب، وستصلكم تفاصيل سائقكم مسبقًا. الأسعار ثابتة بمجرد التأكيد - فتأخر رحلة الطيران أو طول طابور الهجرة أمر نخطط له، وليس تكلفة تُنقل إليكم. لهذا السبب يُعد الاستقبال من المطار الخدمة التي يحجزها معظم العملاء أولاً، وغالبًا ما تكون الخدمة التي تعيدهم إلينا لاحقًا لطلب [خدمة سائق الشركات](/services/corporate-chauffeur) وكل ما بينهما.",
      ],
      ru: [
        "[Международный аэропорт Дубая (DXB)](/locations/dubai-international-airport-dxb) и Аль-Мактум Интернешнл (DWC) вместе обслуживают такой объём прибытий, с которым не сравнится большинство городов, и трансферная служба Apex создана именно для такого масштаба. Мы фиксируем номер вашего рейса, а не просто время встречи, и отслеживаем его в реальном времени — если рейс задерживается, перенаправляется или прибывает раньше срока, ваш шофёр автоматически корректирует время. В зале прилёта шофёр ждёт с табличкой с именем и занимается багажом от ленты выдачи до автомобиля, припаркованного максимально близко к выходу из терминала — обычно это две-три минуты пешком, а не пятнадцать с лишним минут, которые может занять зона общего сбора в часы пик.",
        "Вылетам уделяется такое же внимание в обратном направлении. Мы подтверждаем время подачи автомобиля накануне вечером, учитывая конкретный терминал и типичное время ожидания на контроле безопасности, а не общую оценку — вылету в 6 утра из одного терминала нужен другой запас времени, чем полуденному рейсу из другого, поскольку трафик и очереди на регистрацию действительно различаются — так что день поездки начинается без единого невыясненного вопроса.",
        "Это услуга, которую мы оказываем чаще любой другой. Деловым путешественникам нужен быстрый, ненавязчивый трансфер; семьям, прибывающим с несколькими чемоданами, нужно реальное багажное пространство и помощь с погрузкой без повторных просьб. Выбор автомобиля имеет здесь большее значение, чем многие ожидают, — одинокого руководителя обычно лучше всего обслужит [Mercedes S-Class](/fleet/mercedes-s-class), а семьям со сданным багажом больше подойдёт [Cadillac Escalade](/fleet/cadillac-escalade), который вмещает несколько пассажиров и по-настоящему большой объём багажа без необходимости держать сумку на коленях. Для прибытия, которое должно задать тон всей поездке — медового месяца, знаменательного торжества, VIP-приёма — [Rolls-Royce Phantom](/fleet/rolls-royce-phantom) превращает трансфер в часть самого события.",
        "Каждый шофёр, назначенный на работу в аэропорту, имеет действующие коммерческие права ОАЭ, проходит проверку биографии и обучен именно протоколу зала прилёта — какой выход из терминала наиболее спокоен в 2 часа ночи, какой маршрут позволяет избежать утреннего затора и как распознать задержку раньше, чем обновится собственное приложение аэропорта.",
        "Бронирование занимает пару минут онлайн или через WhatsApp, и вы заранее получите данные вашего шофёра. Цена фиксируется после подтверждения — задержанный рейс или более длинная очередь на паспортном контроле — это то, что мы закладываем в план, а не расходы, перекладываемые на вас. Именно поэтому трансфер из аэропорта — услуга, которую большинство клиентов бронируют первой, и часто именно она приводит их к нам снова за [корпоративными услугами шофёра](/services/corporate-chauffeur) и всем остальным.",
      ],
      zh: [
        "[迪拜国际机场(DXB)](/locations/dubai-international-airport-dxb)与阿勒马克图姆国际机场(DWC)两者合计处理的航班到达量,是大多数城市望尘莫及的,而Apex的接送服务正是为这一规模而打造。我们记录的是您的航班号,而不仅仅是接机时间,并对其进行实时追踪——如果您的航班延误、备降或提前抵达,您的司机会自动调整接机时间。在到达大厅,您的司机会举着姓名牌等候,并将行李从行李转盘一路护送至车辆——车辆会尽可能停靠在靠近航站楼出口的位置,通常只需步行两到三分钟,而非高峰时段共享接机区可能需要的十五分钟以上。",
        "送机服务同样细致周到。我们会在出发前一晚确认接送时间,并根据具体航站楼及安检的实际等待时间来安排,而非笼统估算——同一航站楼清晨6点的航班与另一航站楼中午的航班所需的缓冲时间并不相同,因为交通状况与值机排队情况确实存在差异——因此出行当天无需再为任何细节操心。",
        "这是我们提供次数最多的服务。商务出行人士需要快捷、低调的接送;携带多件行李抵达的家庭则需要真正充裕的后备箱空间以及无需多次开口即可获得的装卸行李协助。车型选择在此环节的重要性超出多数人的预期——单独出行的高管通常最适合乘坐[奔驰S级](/fleet/mercedes-s-class),而携带托运行李的家庭则更适合[凯迪拉克凯雷德](/fleet/cadillac-escalade),它能够容纳多位乘客及大量行李,无需任何人将包放在膝盖上。若此次抵达旨在为整趟行程定下基调——蜜月旅行、重要纪念日庆典、贵宾接待——[劳斯莱斯幻影](/fleet/rolls-royce-phantom)则能让接机本身成为庆典的一部分。",
        "每一位负责机场任务的司机均持有有效的阿联酋商业驾驶执照,通过背景审查,并接受专门针对到达大厅礼仪规范的培训——例如凌晨两点哪个航站楼出口最为清静、哪条路线可避开清晨拥堵,以及如何在机场官方应用更新之前提前察觉航班延误。",
        "预订仅需几分钟,可通过线上或WhatsApp完成,您将提前收到司机的详细信息。价格一经确认即为固定价格——航班延误或更长的入境排队时间,是我们提前规划的因素,而非转嫁给您的额外费用。这正是为何机场接送往往是大多数客户最先预订的服务,也常常是促使他们再次预订我们[企业专车服务](/services/corporate-chauffeur)及其他各项服务的契机。",
      ],
      fr: [
        "[L'aéroport international de Dubaï (DXB)](/locations/dubai-international-airport-dxb) et Al Maktoum International (DWC) gèrent ensemble un volume d'arrivées que la plupart des villes n'approchent jamais, et le service de transfert d'Apex est conçu pour cette échelle. Nous relevons votre numéro de vol, pas seulement une heure de prise en charge, et le suivons en temps réel — si votre vol est retardé, dérouté ou arrive en avance, votre chauffeur ajuste automatiquement l'horaire. Dans le hall des arrivées, votre chauffeur vous attend avec une pancarte à votre nom et se charge des bagages depuis le tapis roulant jusqu'à la voiture, garée aussi près que possible de la sortie du terminal — généralement une marche de deux à trois minutes, plutôt que les quinze minutes ou plus qu'une zone de prise en charge partagée peut impliquer aux heures de pointe.",
        "Les départs bénéficient de la même attention, dans l'autre sens. Nous confirmons votre prise en charge la veille au soir, en tenant compte de votre terminal précis et des temps d'attente habituels à la sécurité plutôt que d'une estimation générale — un départ à 6 h d'un terminal nécessite une marge différente d'un vol de midi depuis un autre, car la circulation et les files d'enregistrement diffèrent réellement — de sorte que le jour du voyage commence sans rien à deviner.",
        "C'est le service que nous assurons le plus souvent. Les voyageurs d'affaires ont besoin d'un transfert rapide et discret ; les familles arrivant avec plusieurs valises ont besoin d'un vrai volume de coffre et d'aide au chargement sans avoir à le demander deux fois. Le choix du véhicule compte ici plus qu'on ne l'imagine — un cadre voyageant seul est généralement le mieux servi par la [Mercedes Classe S](/fleet/mercedes-s-class), tandis que les familles avec bagages enregistrés seront mieux installées dans le [Cadillac Escalade](/fleet/cadillac-escalade), qui accueille plusieurs passagers et un volume de bagages réellement important sans que personne n'ait à garder un sac sur les genoux. Pour une arrivée censée donner le ton d'un voyage — une lune de miel, une célébration marquante, un accueil VIP — la [Rolls-Royce Phantom](/fleet/rolls-royce-phantom) fait du transfert une partie de l'événement.",
        "Chaque chauffeur affecté aux missions aéroport détient un permis commercial des Émirats en cours de validité, passe une vérification d'antécédents et reçoit une formation spécifique au protocole du hall des arrivées — quelle sortie de terminal est la plus calme à 2 h du matin, quel itinéraire évite les embouteillages matinaux, et comment repérer un retard avant même que l'application de l'aéroport ne soit mise à jour.",
        "La réservation prend quelques minutes en ligne ou via WhatsApp, et vous recevrez les coordonnées de votre chauffeur à l'avance. Le tarif est fixe une fois confirmé — un vol retardé ou une file d'immigration plus longue est un aléa que nous anticipons, pas un coût répercuté sur vous. C'est pourquoi les transferts aéroport sont le service que la plupart des clients réservent en premier, et souvent celui qui les ramène vers notre [service de chauffeur d'entreprise](/services/corporate-chauffeur) et tout ce qui se trouve entre les deux.",
      ],
      de: [
        "[Dubai International Airport (DXB)](/locations/dubai-international-airport-dxb) und Al Maktoum International (DWC) bewältigen zusammen ein Ankunftsvolumen, an das die meisten Städte nie herankommen, und der Transferservice von Apex ist genau für diese Größenordnung ausgelegt. Wir erfassen Ihre Flugnummer, nicht nur eine Abholzeit, und verfolgen sie in Echtzeit — verspätet sich Ihr Flug, wird er umgeleitet oder landet er früher, passt Ihr Chauffeur die Abholzeit automatisch an. In der Ankunftshalle wartet Ihr Chauffeur mit einem Namensschild und übernimmt das Gepäck vom Gepäckband bis zum Auto, das so nah wie möglich am Terminalausgang parkt — in der Regel ein zwei- bis dreiminütiger Fußweg, statt der fünfzehn Minuten oder mehr, die eine gemeinsam genutzte Abholzone zu Stoßzeiten bedeuten kann.",
        "Abflüge erhalten dieselbe Aufmerksamkeit in umgekehrter Richtung. Wir bestätigen Ihre Abholung am Vorabend der Reise und berücksichtigen dabei Ihr spezifisches Terminal und die üblichen Wartezeiten bei der Sicherheitskontrolle statt einer pauschalen Schätzung — ein Abflug um 6 Uhr von einem Terminal benötigt einen anderen Zeitpuffer als ein Mittagsflug von einem anderen, da Verkehr und Check-in-Schlangen sich tatsächlich unterscheiden — sodass der Reisetag beginnt, ohne dass noch etwas zu klären wäre.",
        "Dies ist der Service, den wir häufiger anbieten als jeden anderen. Geschäftsreisende brauchen einen schnellen, diskreten Transfer; Familien, die mit mehreren Koffern ankommen, brauchen echten Kofferraumplatz und Hilfe beim Einladen, ohne zweimal fragen zu müssen. Die Fahrzeugwahl spielt hier eine größere Rolle, als die meisten erwarten — eine allein reisende Führungskraft ist meist mit der [Mercedes S-Klasse](/fleet/mercedes-s-class) am besten bedient, während Familien mit aufgegebenem Gepäck im [Cadillac Escalade](/fleet/cadillac-escalade) besser aufgehoben sind, der mehrere Passagiere und eine wirklich große Menge Gepäck aufnimmt, ohne dass jemand eine Tasche auf dem Schoß halten muss. Für eine Ankunft, die den Ton für eine ganze Reise setzen soll — Flitterwochen, ein besonderes Jubiläum, ein VIP-Empfang — macht der [Rolls-Royce Phantom](/fleet/rolls-royce-phantom) den Transfer zu einem Teil des Anlasses selbst.",
        "Jeder für Flughafeneinsätze eingeteilte Chauffeur besitzt eine gültige gewerbliche Fahrerlaubnis der VAE, durchläuft eine Hintergrundüberprüfung und wird speziell im Protokoll der Ankunftshalle geschult — welcher Terminalausgang um 2 Uhr morgens am ruhigsten ist, welche Route den morgendlichen Rückstau vermeidet und wie man eine Verspätung erkennt, bevor die eigene App des Flughafens aktualisiert wurde.",
        "Die Buchung dauert online oder per WhatsApp nur wenige Minuten, und Sie erhalten die Daten Ihres Chauffeurs im Voraus. Der Preis steht nach Bestätigung fest — ein verspäteter Flug oder eine längere Einreiseschlange ist etwas, das wir einplanen, keine Kosten, die an Sie weitergegeben werden. Deshalb sind Flughafentransfers der Service, den die meisten Kunden zuerst buchen, und oft auch der, der sie für unseren [Firmenchauffeurservice](/services/corporate-chauffeur) und alles dazwischen zurückbringt.",
      ],
    },
    ratingMetric: {
      value: "500+",
      label: {
        en: "Airport Transfers",
        ar: "عمليات استقبال من المطار",
        ru: "Трансферов из аэропорта",
        zh: "机场接送次数",
        fr: "Transferts Aéroport",
        de: "Flughafentransfers",
      },
    },
    benefits: {
      en: [
        "Live flight tracking adjusts pickup time automatically",
        "Meet-and-greet with name signage in the arrivals hall",
        "Fixed pricing — no surge charges for delays",
        "Available for both DXB and DWC",
        "Help with luggage from the terminal to the car",
        "Vehicle matched to your group size and luggage",
      ],
      ar: [
        "متابعة مباشرة للرحلة تُعدّل موعد الاستقبال تلقائيًا",
        "استقبال شخصي بلافتة تحمل اسمكم في صالة الوصول",
        "أسعار ثابتة - دون رسوم إضافية عند التأخير",
        "متوفرة في مطاري DXB وDWC",
        "مساعدة في نقل الأمتعة من الصالة إلى السيارة",
        "سيارة تُختار وفق حجم مجموعتكم وكمية أمتعتكم",
      ],
      ru: [
        "Отслеживание рейса в реальном времени автоматически корректирует время встречи",
        "Персональная встреча с табличкой с именем в зале прилёта",
        "Фиксированная цена — без надбавок за задержки",
        "Доступно для DXB и DWC",
        "Помощь с багажом от терминала до автомобиля",
        "Автомобиль подбирается под размер группы и объём багажа",
      ],
      zh: [
        "实时航班追踪,自动调整接机时间",
        "在到达大厅提供举牌迎接服务",
        "价格固定——延误不加收任何费用",
        "DXB与DWC两大机场均可提供服务",
        "协助将行李从航站楼运送至车辆",
        "根据团队人数及行李量匹配合适车型",
      ],
      fr: [
        "Le suivi de vol en temps réel ajuste automatiquement l'heure de prise en charge",
        "Accueil personnalisé avec pancarte nominative dans le hall des arrivées",
        "Tarif fixe — aucun supplément en cas de retard",
        "Disponible à DXB comme à DWC",
        "Aide au transport des bagages du terminal jusqu'à la voiture",
        "Véhicule adapté à la taille de votre groupe et à vos bagages",
      ],
      de: [
        "Live-Flugverfolgung passt die Abholzeit automatisch an",
        "Persönlicher Empfang mit Namensschild in der Ankunftshalle",
        "Festpreise — keine Aufpreise bei Verspätungen",
        "Verfügbar für DXB und DWC",
        "Hilfe beim Gepäck vom Terminal zum Fahrzeug",
        "Fahrzeug passend zu Gruppengröße und Gepäckmenge",
      ],
    },
    whyChoose: {
      en: [
        "We track your flight, not just your booking time",
        "Chauffeurs know both terminals and current traffic patterns",
        "A dedicated vehicle for you — no ride-sharing or detours",
        "24/7 availability for early, late, or delayed flights",
        "Fleet options range from executive sedans to a Rolls-Royce arrival",
        "The same fixed price whether traffic is light or heavy",
      ],
      ar: [
        "نتابع رحلتكم، وليس فقط موعد حجزكم",
        "سائقونا يعرفون كلا الصالتين وأنماط الحركة المرورية الحالية",
        "سيارة مخصصة لكم - دون مشاركة الرحلة أو انحرافات عن المسار",
        "متوفرون على مدار الساعة للرحلات المبكرة أو المتأخرة أو المتأخرة عن موعدها",
        "خيارات أسطول تتراوح من سيدان تنفيذية إلى وصول برولز رويس",
        "السعر الثابت ذاته سواء كانت الحركة المرورية خفيفة أو كثيفة",
      ],
      ru: [
        "Мы отслеживаем ваш рейс, а не просто время бронирования",
        "Шофёры знают оба терминала и текущую дорожную обстановку",
        "Отдельный автомобиль только для вас — без попутчиков и объездов",
        "Доступность 24/7 для ранних, поздних или задержанных рейсов",
        "Варианты автопарка от представительских седанов до прибытия на Rolls-Royce",
        "Одна и та же фиксированная цена независимо от загруженности дорог",
      ],
      zh: [
        "我们追踪的是您的航班,而非仅仅是预订时间",
        "司机熟悉两大航站楼及当前路况",
        "为您专属配备车辆——无拼车,无绕行",
        "全天候服务,涵盖早班、晚班及延误航班",
        "车型可选范围从行政轿车到劳斯莱斯尊贵座驾",
        "无论路况轻重,价格始终保持一致固定",
      ],
      fr: [
        "Nous suivons votre vol, pas seulement l'heure de votre réservation",
        "Nos chauffeurs connaissent les deux terminaux et le trafic actuel",
        "Un véhicule qui vous est dédié — sans covoiturage ni détours",
        "Disponibilité 24h/24 pour les vols matinaux, tardifs ou retardés",
        "Une flotte allant de la berline de direction à une arrivée en Rolls-Royce",
        "Le même tarif fixe, que la circulation soit fluide ou dense",
      ],
      de: [
        "Wir verfolgen Ihren Flug, nicht nur Ihre Buchungszeit",
        "Chauffeure kennen beide Terminals und die aktuelle Verkehrslage",
        "Ein Fahrzeug exklusiv für Sie — kein Ride-Sharing, keine Umwege",
        "Rund um die Uhr verfügbar für frühe, späte oder verspätete Flüge",
        "Flottenoptionen von der Business-Limousine bis zur Ankunft im Rolls-Royce",
        "Derselbe Festpreis, ob wenig oder viel Verkehr herrscht",
      ],
    },
    faqs: [
      {
        question: {
          en: "What happens if my flight is delayed?",
          ar: "ماذا يحدث إذا تأخرت رحلتي؟",
          ru: "Что произойдёт, если мой рейс задержится?",
          zh: "如果我的航班延误了怎么办?",
          fr: "Que se passe-t-il si mon vol est retardé?",
          de: "Was passiert, wenn sich mein Flug verspätet?",
        },
        answer: {
          en: "We track your flight automatically and adjust your pickup time at no extra charge — you won't be charged for airline delays.",
          ar: "نتابع رحلتكم تلقائيًا ونعدّل موعد الاستقبال دون أي رسوم إضافية - لن تتحملوا أي تكلفة بسبب تأخير شركة الطيران.",
          ru: "Мы автоматически отслеживаем ваш рейс и корректируем время встречи без дополнительной платы — вы не будете платить за задержки авиакомпании.",
          zh: "我们会自动追踪您的航班并免费调整接机时间——航空公司造成的延误不会产生任何额外费用。",
          fr: "Nous suivons votre vol automatiquement et ajustons l'heure de prise en charge sans frais supplémentaires — les retards de la compagnie aérienne ne vous seront pas facturés.",
          de: "Wir verfolgen Ihren Flug automatisch und passen Ihre Abholzeit ohne Aufpreis an — für Verspätungen der Fluggesellschaft werden Ihnen keine Kosten berechnet.",
        },
      },
      {
        question: {
          en: "Where will my chauffeur meet me?",
          ar: "أين سيقابلني سائقي؟",
          ru: "Где меня встретит шофёр?",
          zh: "我的司机会在哪里接我?",
          fr: "Où mon chauffeur me retrouvera-t-il?",
          de: "Wo wird mich mein Chauffeur treffen?",
        },
        answer: {
          en: "Your chauffeur waits in the arrivals hall with a name sign, ready to help with luggage as soon as you clear customs.",
          ar: "سيكون سائقكم بانتظاركم في صالة الوصول حاملاً لافتة تحمل اسمكم، وجاهزًا للمساعدة في الأمتعة فور اجتيازكم الجمارك.",
          ru: "Ваш шофёр ждёт в зале прилёта с табличкой с именем, готовый помочь с багажом сразу после прохождения таможни.",
          zh: "您的司机将在到达大厅举牌等候,您通过海关后即可立即协助搬运行李。",
          fr: "Votre chauffeur vous attend dans le hall des arrivées avec une pancarte à votre nom, prêt à vous aider avec vos bagages dès que vous passez la douane.",
          de: "Ihr Chauffeur wartet in der Ankunftshalle mit einem Namensschild und hilft Ihnen, sobald Sie den Zoll passiert haben, sofort mit dem Gepäck.",
        },
      },
      {
        question: {
          en: "Do you serve both DXB and DWC?",
          ar: "هل تقدمون الخدمة في كل من DXB وDWC؟",
          ru: "Вы обслуживаете DXB и DWC?",
          zh: "贵公司是否同时提供DXB与DWC两大机场的服务?",
          fr: "Desservez-vous à la fois DXB et DWC?",
          de: "Bedienen Sie sowohl DXB als auch DWC?",
        },
        answer: {
          en: "Yes, we cover Dubai International (DXB) and Al Maktoum International (DWC) equally.",
          ar: "نعم، نغطي مطار دبي الدولي (DXB) ومطار آل مكتوم الدولي (DWC) على حد سواء.",
          ru: "Да, мы одинаково обслуживаем международный аэропорт Дубая (DXB) и международный аэропорт Аль-Мактум (DWC).",
          zh: "是的,我们对迪拜国际机场(DXB)与阿勒马克图姆国际机场(DWC)提供同等服务。",
          fr: "Oui, nous couvrons aussi bien Dubaï International (DXB) qu'Al Maktoum International (DWC).",
          de: "Ja, wir bedienen Dubai International (DXB) und Al Maktoum International (DWC) gleichermaßen.",
        },
      },
      {
        question: {
          en: "How do I book an airport transfer?",
          ar: "كيف يمكنني حجز خدمة استقبال من المطار؟",
          ru: "Как забронировать трансфер из аэропорта?",
          zh: "如何预订机场接送服务?",
          fr: "Comment réserver un transfert aéroport?",
          de: "Wie buche ich einen Flughafentransfer?",
        },
        answer: {
          en: "Book online with your flight details, or WhatsApp us — we'll confirm your chauffeur and vehicle within minutes.",
          ar: "احجزوا عبر الإنترنت مع تفاصيل رحلتكم، أو راسلونا عبر واتساب - سنؤكد سائقكم وسيارتكم خلال دقائق.",
          ru: "Забронируйте онлайн, указав детали рейса, или напишите нам в WhatsApp — мы подтвердим вашего шофёра и автомобиль в течение нескольких минут.",
          zh: "请在线预订并提供航班信息,或通过WhatsApp联系我们——我们将在几分钟内确认您的司机及车辆。",
          fr: "Réservez en ligne avec les détails de votre vol, ou écrivez-nous sur WhatsApp — nous confirmerons votre chauffeur et votre véhicule en quelques minutes.",
          de: "Buchen Sie online mit Ihren Flugdaten oder schreiben Sie uns auf WhatsApp — wir bestätigen Ihren Chauffeur und Ihr Fahrzeug innerhalb weniger Minuten.",
        },
      },
      {
        question: {
          en: "Can I request a specific vehicle for my airport transfer?",
          ar: "هل يمكنني طلب سيارة معينة لعملية الاستقبال من المطار؟",
          ru: "Могу ли я запросить конкретный автомобиль для трансфера из аэропорта?",
          zh: "我可以为机场接送指定特定车型吗?",
          fr: "Puis-je demander un véhicule spécifique pour mon transfert aéroport?",
          de: "Kann ich für meinen Flughafentransfer ein bestimmtes Fahrzeug anfragen?",
        },
        answer: {
          en: "Yes, choose your preferred vehicle at booking — from an executive sedan to a V-Class for luggage, or a Rolls-Royce for a special arrival.",
          ar: "نعم، اختاروا سيارتكم المفضلة عند الحجز - من سيدان تنفيذية إلى V-Class للأمتعة، أو رولز رويس لوصول خاص.",
          ru: "Да, выберите предпочитаемый автомобиль при бронировании — от представительского седана до V-Class для багажа или Rolls-Royce для особого прибытия.",
          zh: "可以,您可在预订时选择心仪车型——从行政轿车到适合大件行李的V级商务车,或为特别抵达选择劳斯莱斯。",
          fr: "Oui, choisissez votre véhicule préféré lors de la réservation — d'une berline de direction à un Classe V pour les bagages, ou une Rolls-Royce pour une arrivée spéciale.",
          de: "Ja, wählen Sie bei der Buchung Ihr bevorzugtes Fahrzeug — von der Business-Limousine über die V-Klasse für Gepäck bis zum Rolls-Royce für eine besondere Ankunft.",
        },
      },
      {
        question: {
          en: "Is there an extra charge for very early or late-night pickups?",
          ar: "هل هناك رسوم إضافية للاستقبال في وقت مبكر جدًا أو في وقت متأخر من الليل؟",
          ru: "Есть ли доплата за очень раннюю или позднюю ночную встречу?",
          zh: "非常早班或深夜接机是否需要额外收费?",
          fr: "Y a-t-il un supplément pour les prises en charge très matinales ou tardives?",
          de: "Gibt es einen Aufpreis für sehr frühe oder späte nächtliche Abholungen?",
        },
        answer: {
          en: "No, our pricing is fixed and covers 24/7 availability — an early departure or a midnight arrival costs the same as any other time.",
          ar: "لا، أسعارنا ثابتة وتشمل التوفر على مدار الساعة - فمغادرة مبكرة أو وصول في منتصف الليل يكلفان المبلغ ذاته كأي وقت آخر.",
          ru: "Нет, наши цены фиксированы и включают доступность 24/7 — ранний вылет или полуночное прибытие стоят так же, как и в любое другое время.",
          zh: "不会,我们的价格固定,涵盖全天候服务——无论是清晨出发还是午夜抵达,收费与其他时段完全相同。",
          fr: "Non, nos tarifs sont fixes et couvrent une disponibilité 24h/24 — un départ matinal ou une arrivée à minuit coûte le même prix qu'à toute autre heure.",
          de: "Nein, unsere Preise sind fest und decken die 24/7-Verfügbarkeit ab — eine frühe Abfahrt oder eine Ankunft um Mitternacht kostet genauso viel wie zu jeder anderen Zeit.",
        },
      },
    ],
  },
  {
    slug: "corporate-chauffeur",
    name: {
      en: "Corporate Chauffeur Service",
      ar: "خدمة سائق الشركات",
      ru: "Корпоративный шофёр",
      zh: "企业专车服务",
      fr: "Chauffeur d'Entreprise",
      de: "Firmenchauffeurservice",
    },
    tags: {
      en: ["Executive Travel", "Business Meetings", "Priority Service"],
      ar: ["سفر تنفيذي", "اجتماعات عمل", "خدمة ذات أولوية"],
      ru: ["Деловые поездки", "Бизнес-встречи", "Приоритетное обслуживание"],
      zh: ["高管出行", "商务会议", "优先服务"],
      fr: ["Voyages d'affaires", "Réunions professionnelles", "Service prioritaire"],
      de: ["Geschäftsreisen", "Geschäftstermine", "Vorrangiger Service"],
    },
    image: {
      src: "/images/services/corporate-chauffeur-working-in-car.webp",
      alt: {
        en: "Businessman working on a laptop and taking a call in the back seat of an Apex Limo chauffeur car",
        ar: "رجل أعمال يعمل على حاسوبه المحمول ويجري مكالمة هاتفية في المقعد الخلفي لسيارة Apex Limo",
        ru: "Бизнесмен работает за ноутбуком и разговаривает по телефону на заднем сиденье автомобиля Apex Limo",
        zh: "一位商务人士在Apex Limo专车后排座位上使用笔记本电脑办公并接听电话",
        fr: "Homme d'affaires travaillant sur un ordinateur portable et prenant un appel à l'arrière d'une voiture Apex Limo",
        de: "Geschäftsmann arbeitet auf dem Laptop und telefoniert auf dem Rücksitz eines Apex Limo Chauffeurfahrzeugs",
      },
    },
    tagline: {
      en: "Consistency your calendar can rely on",
      ar: "انتظام يمكن لجدول أعمالكم الاعتماد عليه",
      ru: "Стабильность, на которую можно положиться",
      zh: "让您的日程始终可靠",
      fr: "Une régularité sur laquelle votre agenda peut compter",
      de: "Verlässlichkeit, auf die sich Ihr Terminkalender verlassen kann",
    },
    heroSubtitle: {
      en: "Reliable, discreet transport for executives and business travel across the UAE.",
      ar: "نقل موثوق وغير ملفت للأنظار للمسؤولين التنفيذيين والسفر التجاري في جميع أنحاء الإمارات.",
      ru: "Надёжный, ненавязчивый транспорт для руководителей и деловых поездок по всем ОАЭ.",
      zh: "为高管及商务出行提供覆盖阿联酋全境的可靠、低调用车服务。",
      fr: "Transport fiable et discret pour cadres et déplacements professionnels dans tous les Émirats.",
      de: "Zuverlässiger, diskreter Transport für Führungskräfte und Geschäftsreisen in den gesamten VAE.",
    },
    shortDescription: {
      en: "Dependable, discreet chauffeur service for executives, teams, and standing corporate accounts.",
      ar: "خدمة سائق موثوقة وغير ملفتة للمسؤولين التنفيذيين والفرق والحسابات الدائمة للشركات.",
      ru: "Надёжные, ненавязчивые услуги шофёра для руководителей, команд и постоянных корпоративных счетов.",
      zh: "为高管、团队及长期企业账户提供可靠、低调的专属司机服务。",
      fr: "Service de chauffeur fiable et discret pour cadres, équipes et comptes entreprise permanents.",
      de: "Zuverlässiger, diskreter Chauffeurservice für Führungskräfte, Teams und dauerhafte Firmenkonten.",
    },
    longDescription: {
      en: [
        "For businesses that move fast, ground transportation shouldn't be something anyone has to think about. Apex's corporate chauffeur service is built around consistency — the same standard of professionalism, punctuality, and discretion whether it's a single meeting or a standing account moving your team daily. It isn't one dramatic feature that keeps corporates and hotels across Dubai coming back — it's the accumulation of small things done reliably, booking after booking.",
        "Corporate clients get dedicated account support rather than a different point of contact every time, transparent itemized invoicing instead of per-trip payment gymnastics, and the same pool of vetted chauffeurs assigned to your account, so drivers become familiar with your usual pickup points, preferred routes, and small preferences that make repeat travel feel effortless.",
        "This service covers executives with three back-to-back meetings who can't afford fifteen minutes lost to a wrong turn, visiting board members needing an airport-to-boardroom handoff, and HR or travel managers coordinating a delegation flying in for a conference. Fleet is matched to the trip: a solo executive typically travels in the [Mercedes S-Class](/fleet/mercedes-s-class) or [BMW 7 Series](/fleet/bmw-7-series), while teams move well in the [Mercedes V-Class](/fleet/mercedes-v-class-v300-v250), which seats up to seven without anyone feeling like an afterthought.",
        "Chauffeurs on corporate accounts go through the same licensing and background checks as every Apex driver, plus specific training in professional discretion — how to work quietly around confidential calls and when simply not to make conversation. Many stay with the same accounts for years, which saves real minutes once a driver already knows your building's loading bay and your usual 7:45 a.m. pickup. Setting up an account takes one conversation — we agree your typical volume, vehicle mix, and billing cycle, then monthly invoicing replaces separate payment each trip, and recurring trips or last-minute additions get priority handling.",
        "Visiting delegations and international teams lean on this service hardest, arriving with the least local knowledge and the tightest itineraries. A typical multi-day visit might combine an [Airport Transfers](/services/airport-transfers) meet-and-greet, transport to back-to-back meetings across DIFC and [Business Bay](/locations/business-bay), an evening dinner booking, and a departure transfer timed around a late-night flight — all under one account, one invoice, and one standard of service, rather than the inconsistency of piecing transportation together city by city.",
      ],
      ar: [
        "بالنسبة للشركات التي تتحرك بسرعة، لا ينبغي أن يكون النقل البري أمرًا يُشغل بال أحد. خدمة سائق الشركات لدى Apex مصممة حول الانتظام - المستوى ذاته من الاحترافية والالتزام بالمواعيد والتكتم، سواء كان اجتماعًا واحدًا أو حسابًا دائمًا ينقل فريقكم يوميًا. ليست ميزة واحدة مثيرة هي ما يجعل الشركات والفنادق في جميع أنحاء دبي تعود إلينا مرارًا - بل تراكم أمور صغيرة تُنجز بموثوقية، حجزًا تلو الآخر.",
        "يحصل عملاء الشركات على دعم مخصص للحساب بدلاً من جهة اتصال مختلفة في كل مرة، وفوترة مفصلة وشفافة بدلاً من تعقيدات الدفع لكل رحلة على حدة، ومجموعة السائقين المعتمدين أنفسهم المُكلَّفين بحسابكم، بحيث يصبح السائقون على دراية بنقاط الانطلاق المعتادة والمسارات المفضلة والتفضيلات الصغيرة التي تجعل السفر المتكرر يبدو بلا أي عناء.",
        "تغطي هذه الخدمة المسؤولين التنفيذيين الذين لديهم ثلاثة اجتماعات متتالية لا يمكنهم تحمل خسارة خمس عشرة دقيقة بسبب منعطف خاطئ، وأعضاء مجلس الإدارة الزائرين المحتاجين لنقل مباشر من المطار إلى قاعة الاجتماعات، ومديري الموارد البشرية أو السفر المنسقين لوفد قادم لحضور مؤتمر. يُختار الأسطول وفق الرحلة: عادةً ما يسافر المسؤول التنفيذي المنفرد في [مرسيدس S-Class](/fleet/mercedes-s-class) أو [BMW الفئة السابعة](/fleet/bmw-7-series)، بينما تتحرك الفرق بشكل جيد في [مرسيدس V-Class](/fleet/mercedes-v-class-v300-v250)، التي تتسع حتى سبعة أشخاص دون أن يشعر أحد بأنه أُضيف كفكرة لاحقة.",
        "يخضع السائقون العاملون على حسابات الشركات لذات إجراءات الترخيص وفحص السجل الجنائي التي يخضع لها كل سائق لدى Apex، بالإضافة إلى تدريب خاص على التكتم المهني - كيفية العمل بهدوء أثناء المكالمات السرية ومتى يجب الامتناع عن الحديث ببساطة. يبقى العديد منهم مع الحسابات ذاتها لسنوات، مما يوفر دقائق فعلية بمجرد أن يصبح السائق على دراية بموقع تحميل مبناكم وموعد استقبالكم المعتاد في السابعة وخمس وأربعين دقيقة صباحًا. يستغرق إنشاء حساب محادثة واحدة فقط - نتفق على حجمكم المعتاد ومزيج السيارات ودورة الفوترة، ثم تحل الفوترة الشهرية محل الدفع المنفصل لكل رحلة، وتحظى الرحلات المتكررة أو الإضافات في اللحظة الأخيرة بمعالجة ذات أولوية.",
        "تعتمد الوفود الزائرة والفرق الدولية على هذه الخدمة أكثر من غيرها، إذ تصل بأقل معرفة محلية وأكثر برامج الرحلات ضيقًا. قد تجمع زيارة نموذجية من عدة أيام بين استقبال شخصي ضمن [خدمة الاستقبال من المطار](/services/airport-transfers)، ونقل إلى اجتماعات متتالية عبر مركز دبي المالي العالمي و[Business Bay](/locations/business-bay)، وحجز عشاء مسائي، ونقل مغادرة مُوقّت حول رحلة طيران ليلية متأخرة - كل ذلك ضمن حساب واحد وفاتورة واحدة ومستوى خدمة واحد، بدلاً من عدم الاتساق الناتج عن تجميع وسائل النقل مدينة تلو الأخرى.",
      ],
      ru: [
        "Для бизнеса, который движется быстро, наземный транспорт не должен быть тем, о чём кому-то приходится задумываться. Корпоративная услуга шофёра Apex построена вокруг постоянства — одного и того же уровня профессионализма, пунктуальности и сдержанности, будь то одна встреча или постоянный счёт, ежедневно перевозящий вашу команду. Компании и отели по всему Дубаю возвращаются к нам не из-за одной эффектной особенности — а благодаря накоплению мелочей, выполняемых надёжно от бронирования к бронированию.",
        "Корпоративные клиенты получают выделенную поддержку по счёту вместо нового контактного лица каждый раз, прозрачное постатейное выставление счетов вместо гимнастики с оплатой за каждую поездку, и тот же пул проверенных шофёров, закреплённых за вашим счётом, поэтому водители знакомятся с вашими обычными точками посадки, предпочитаемыми маршрутами и мелкими предпочтениями, которые делают повторные поездки лёгкими.",
        "Эта услуга охватывает руководителей с тремя встречами подряд, которые не могут позволить себе потерять пятнадцать минут из-за неверного поворота, приезжающих членов совета директоров, которым нужна прямая передача от аэропорта до зала заседаний, а также HR- или travel-менеджеров, координирующих делегацию, прибывающую на конференцию. Автопарк подбирается под поездку: одинокий руководитель обычно передвигается на [Mercedes S-Class](/fleet/mercedes-s-class) или [BMW 7 Series](/fleet/bmw-7-series), а команды хорошо перемещаются на [Mercedes V-Class](/fleet/mercedes-v-class-v300-v250), который вмещает до семи человек так, что никто не чувствует себя лишним.",
        "Шофёры на корпоративных счетах проходят те же лицензирование и проверку биографии, что и любой водитель Apex, плюс специальное обучение профессиональной сдержанности — как тихо работать рядом с конфиденциальными звонками и когда просто не стоит заводить разговор. Многие остаются с одними и теми же счетами годами, что экономит реальные минуты, когда водитель уже знает погрузочную зону вашего здания и ваш привычный подъезд в 7:45 утра. Открытие счёта занимает один разговор — мы согласовываем ваш обычный объём, состав автопарка и цикл выставления счетов, после чего ежемесячное выставление счетов заменяет отдельную оплату за каждую поездку, а повторяющиеся поездки или добавления в последний момент получают приоритетную обработку.",
        "Приезжающие делегации и международные команды больше всего полагаются на эту услугу, прибывая с наименьшим знанием местности и самым плотным графиком. Типичный многодневный визит может сочетать персональную встречу в рамках [трансфера из аэропорта](/services/airport-transfers), транспорт на встречи подряд по DIFC и [Business Bay](/locations/business-bay), бронирование вечернего ужина и трансфер на вылет, приуроченный к позднему ночному рейсу — всё в рамках одного счёта, одного инвойса и одного стандарта сервиса, вместо непоследовательности сборки транспорта город за городом.",
      ],
      zh: [
        "对于快节奏运转的企业而言,地面交通不应成为任何人需要费心考虑的问题。Apex的企业专车服务始终围绕稳定可靠而打造——无论是单次会议还是每日接送整个团队的长期账户,均保持同等水准的专业性、准时性与低调作风。让迪拜各企业与酒店客户不断回头选择我们的,并非某一项引人注目的特色,而是每一次预订中持续可靠地做好每一个细节的累积。",
        "企业客户享有专属客户经理支持,而非每次更换联系人;享有透明、逐项列明的发票,而非按次付款的繁琐流程;并配备固定的经审核司机团队负责您的账户,使司机熟悉您惯常的上车地点、偏好路线以及各项细节偏好,让重复出行变得轻松自如。",
        "此项服务适用于连续三场会议、无法承受因走错路而损失十五分钟的高管;需要从机场直达会议室的来访董事会成员;以及为参会代表团协调行程的人力资源或差旅经理。车型配置根据行程需求而定:单独出行的高管通常乘坐[奔驰S级](/fleet/mercedes-s-class)或[宝马7系](/fleet/bmw-7-series),而团队出行则适合乘坐可容纳七人且不会让任何人感觉被忽视的[奔驰V级](/fleet/mercedes-v-class-v300-v250)。",
        "负责企业账户的司机与所有Apex司机一样,均需通过相同的执照审核与背景调查,并额外接受专业保密方面的培训——包括如何在客户进行机密通话时保持安静,以及何时应主动避免交谈。许多司机会长期服务同一账户,一旦司机已熟悉您所在楼宇的装卸区及惯常的早上7:45接送时间,便能切实节省宝贵时间。开设账户仅需一次沟通——我们将确认您的常规用车量、车型组合及结算周期,此后按月开具发票取代每次单独付款,重复行程或临时增加的用车需求也将获得优先处理。",
        "来访代表团及国际团队最依赖此项服务,因其对当地情况了解最少、行程安排也最为紧凑。典型的多日访问行程可能包括:[机场接送](/services/airport-transfers)的举牌迎接、往返迪拜国际金融中心与[Business Bay](/locations/business-bay)之间连续会议的用车、晚间晚宴用车预订,以及根据深夜航班时间安排的送机服务——所有安排均在同一账户、同一发票及同一服务标准下完成,而非逐城市拼凑交通安排所带来的不一致体验。",
      ],
      fr: [
        "Pour les entreprises qui évoluent rapidement, le transport terrestre ne devrait être une préoccupation pour personne. Le service de chauffeur d'entreprise d'Apex est construit autour de la régularité — le même niveau de professionnalisme, de ponctualité et de discrétion, qu'il s'agisse d'une simple réunion ou d'un compte permanent transportant votre équipe quotidiennement. Ce n'est pas une caractéristique spectaculaire qui fidélise les entreprises et hôtels à travers Dubaï — c'est l'accumulation de petites choses accomplies de manière fiable, réservation après réservation.",
        "Les clients entreprise bénéficient d'un accompagnement de compte dédié plutôt que d'un interlocuteur différent à chaque fois, d'une facturation détaillée et transparente plutôt que d'acrobaties de paiement par trajet, et du même vivier de chauffeurs vérifiés affectés à votre compte, de sorte que les chauffeurs se familiarisent avec vos points de prise en charge habituels, vos itinéraires préférés et les petites préférences qui rendent les déplacements répétés sans effort.",
        "Ce service s'adresse aux cadres enchaînant trois réunions qui ne peuvent se permettre de perdre quinze minutes à cause d'un mauvais virage, aux membres de conseil d'administration en visite ayant besoin d'un transfert direct de l'aéroport à la salle de réunion, ainsi qu'aux responsables RH ou voyages coordonnant une délégation arrivant pour une conférence. La flotte est adaptée au trajet : un cadre voyageant seul se déplace généralement en [Mercedes Classe S](/fleet/mercedes-s-class) ou [BMW Série 7](/fleet/bmw-7-series), tandis que les équipes se déplacent bien en [Mercedes Classe V](/fleet/mercedes-v-class-v300-v250), qui accueille jusqu'à sept personnes sans que personne n'ait l'impression d'être un ajout de dernière minute.",
        "Les chauffeurs affectés aux comptes entreprise suivent les mêmes vérifications de permis et d'antécédents que tout chauffeur Apex, ainsi qu'une formation spécifique à la discrétion professionnelle — comment travailler discrètement autour d'appels confidentiels et quand simplement ne pas engager la conversation. Beaucoup restent avec les mêmes comptes pendant des années, ce qui fait gagner de véritables minutes une fois qu'un chauffeur connaît déjà le quai de chargement de votre immeuble et votre prise en charge habituelle à 7h45. La mise en place d'un compte ne prend qu'une conversation — nous convenons de votre volume habituel, de votre mix de véhicules et de votre cycle de facturation, puis une facturation mensuelle remplace le paiement séparé de chaque trajet, et les trajets récurrents ou ajouts de dernière minute bénéficient d'un traitement prioritaire.",
        "Les délégations en visite et les équipes internationales sollicitent le plus ce service, arrivant avec le moins de connaissance locale et les itinéraires les plus serrés. Une visite type de plusieurs jours peut combiner un accueil personnalisé dans le cadre des [Transferts Aéroport](/services/airport-transfers), un transport vers des réunions consécutives entre le DIFC et [Business Bay](/locations/business-bay), une réservation de dîner en soirée, et un transfert de départ calé sur un vol de nuit tardif — le tout sous un seul compte, une seule facture et un seul standard de service, plutôt que l'incohérence d'un transport assemblé ville par ville.",
      ],
      de: [
        "Für Unternehmen, die sich schnell bewegen, sollte der Bodentransport nichts sein, worüber sich jemand Gedanken machen muss. Der Firmenchauffeurservice von Apex basiert auf Beständigkeit — demselben Standard an Professionalität, Pünktlichkeit und Diskretion, ob bei einem einzelnen Termin oder einem dauerhaften Konto, das Ihr Team täglich befördert. Es ist nicht ein einziges spektakuläres Merkmal, das Unternehmen und Hotels in ganz Dubai immer wieder zurückkehren lässt — es ist die Summe kleiner Dinge, die Buchung für Buchung zuverlässig erledigt werden.",
        "Firmenkunden erhalten dedizierten Kontosupport statt jedes Mal eines neuen Ansprechpartners, transparente, aufgeschlüsselte Rechnungsstellung statt Zahlungsakrobatik pro Fahrt, und denselben Pool geprüfter Chauffeure für Ihr Konto, sodass Fahrer mit Ihren üblichen Abholpunkten, bevorzugten Routen und kleinen Vorlieben vertraut werden, die wiederkehrende Reisen mühelos wirken lassen.",
        "Dieser Service deckt Führungskräfte mit drei aufeinanderfolgenden Terminen ab, die sich keine fünfzehn verlorenen Minuten durch eine falsche Abbiegung leisten können, zu Besuch weilende Vorstandsmitglieder, die eine direkte Übergabe vom Flughafen zum Sitzungssaal benötigen, sowie HR- oder Reisemanager, die eine zur Konferenz einfliegende Delegation koordinieren. Die Flotte wird auf die Fahrt abgestimmt: Eine allein reisende Führungskraft fährt meist in der [Mercedes S-Klasse](/fleet/mercedes-s-class) oder im [BMW 7er](/fleet/bmw-7-series), während Teams gut mit der [Mercedes V-Klasse](/fleet/mercedes-v-class-v300-v250) unterwegs sind, die bis zu sieben Personen fasst, ohne dass sich jemand wie ein Nachgedanke fühlt.",
        "Chauffeure für Firmenkonten durchlaufen dieselbe Lizenzierung und Hintergrundüberprüfung wie jeder Apex-Fahrer, zusätzlich zu einer speziellen Schulung in professioneller Diskretion — wie man sich bei vertraulichen Anrufen ruhig verhält und wann man einfach kein Gespräch beginnt. Viele bleiben jahrelang bei denselben Konten, was echte Minuten spart, sobald ein Fahrer bereits die Ladezone Ihres Gebäudes und Ihre übliche Abholung um 7:45 Uhr kennt. Die Einrichtung eines Kontos erfordert nur ein Gespräch — wir vereinbaren Ihr typisches Volumen, Ihren Fahrzeugmix und Ihren Abrechnungszyklus, danach ersetzt die monatliche Rechnungsstellung die getrennte Zahlung pro Fahrt, und wiederkehrende Fahrten oder kurzfristige Ergänzungen werden bevorzugt behandelt.",
        "Zu Besuch weilende Delegationen und internationale Teams verlassen sich am stärksten auf diesen Service, da sie mit den geringsten Ortskenntnissen und den engsten Zeitplänen ankommen. Ein typischer mehrtägiger Besuch könnte einen persönlichen Empfang im Rahmen der [Flughafentransfers](/services/airport-transfers), Transport zu aufeinanderfolgenden Terminen im DIFC und [Business Bay](/locations/business-bay), eine Abendessen-Buchung und einen auf einen späten Nachtflug abgestimmten Abreisetransfer kombinieren — alles unter einem Konto, einer Rechnung und einem einheitlichen Servicestandard, statt der Uneinheitlichkeit, den Transport Stadt für Stadt zusammenzustellen.",
      ],
    },
    ratingMetric: {
      value: "300+",
      label: {
        en: "Corporate Clients",
        ar: "عملاء من الشركات",
        ru: "Корпоративных клиентов",
        zh: "企业客户数",
        fr: "Clients Entreprise",
        de: "Firmenkunden",
      },
    },
    benefits: {
      en: [
        "Standing corporate accounts with monthly invoicing",
        "Discreet, professionally trained chauffeurs",
        "Priority booking for repeat and recurring trips",
        "Fleet options from executive sedans to group vans",
        "Dedicated account support for HR and travel teams",
        "Same-driver familiarity for regular pickup points and routes",
      ],
      ar: [
        "حسابات دائمة للشركات مع فوترة شهرية",
        "سائقون متكتمون ومدرَّبون باحترافية",
        "أولوية في الحجز للرحلات المتكررة والدورية",
        "خيارات أسطول من سيدان تنفيذية إلى حافلات جماعية",
        "دعم مخصص للحساب لفرق الموارد البشرية والسفر",
        "إلفة السائق ذاته مع نقاط الانطلاق والمسارات المعتادة",
      ],
      ru: [
        "Постоянные корпоративные счета с ежемесячным выставлением счетов",
        "Сдержанные, профессионально обученные шофёры",
        "Приоритетное бронирование для повторяющихся поездок",
        "Варианты автопарка от представительских седанов до групповых вэнов",
        "Выделенная поддержка счёта для HR и travel-команд",
        "Знакомство одного и того же водителя с привычными точками и маршрутами",
      ],
      zh: [
        "长期企业账户,按月开具发票",
        "低调且经专业培训的司机团队",
        "重复及常规行程享有优先预订权",
        "车型可选,从行政轿车到团体商务车一应俱全",
        "为人力资源及差旅团队提供专属客户支持",
        "固定司机熟悉您惯常的接送地点与路线",
      ],
      fr: [
        "Comptes entreprise permanents avec facturation mensuelle",
        "Chauffeurs discrets et formés professionnellement",
        "Réservation prioritaire pour les trajets répétés et récurrents",
        "Flotte allant de la berline de direction au minibus de groupe",
        "Accompagnement de compte dédié pour les équipes RH et voyages",
        "Familiarité d'un même chauffeur avec vos points et itinéraires habituels",
      ],
      de: [
        "Dauerhafte Firmenkonten mit monatlicher Rechnungsstellung",
        "Diskrete, professionell geschulte Chauffeure",
        "Vorrangige Buchung für wiederkehrende Fahrten",
        "Flottenoptionen von der Business-Limousine bis zum Gruppenvan",
        "Dedizierter Kontosupport für HR- und Reiseteams",
        "Vertrautheit desselben Fahrers mit regelmäßigen Abholpunkten und Routen",
      ],
    },
    whyChoose: {
      en: [
        "Trusted by corporates and hotels across Dubai",
        "Consistent chauffeur standards on every booking",
        "Flexible billing for teams and departments",
        "Vehicles matched to the meeting, not just the trip",
        "Dedicated account support instead of a new contact each time",
        "Priority handling for last-minute or same-day additions",
      ],
      ar: [
        "موثوق به لدى الشركات والفنادق في جميع أنحاء دبي",
        "معايير سائق ثابتة في كل حجز",
        "فوترة مرنة للفرق والأقسام",
        "سيارات تُختار وفق الاجتماع، وليس فقط الرحلة",
        "دعم مخصص للحساب بدلاً من جهة اتصال جديدة في كل مرة",
        "معالجة ذات أولوية للإضافات في اللحظة الأخيرة أو في اليوم نفسه",
      ],
      ru: [
        "Пользуется доверием компаний и отелей по всему Дубаю",
        "Неизменные стандарты шофёров при каждом бронировании",
        "Гибкое выставление счетов для команд и отделов",
        "Автомобили подбираются под встречу, а не просто под поездку",
        "Выделенная поддержка счёта вместо нового контакта каждый раз",
        "Приоритетная обработка для добавлений в последний момент или в тот же день",
      ],
      zh: [
        "深受迪拜各大企业及酒店信赖",
        "每次预订均保持一致的司机服务标准",
        "为团队及部门提供灵活的账单结算方式",
        "车辆配置根据会议需求而非仅行程而定",
        "提供专属客户支持,无需每次更换联系人",
        "临时或当日新增用车需求享有优先处理",
      ],
      fr: [
        "La confiance des entreprises et hôtels à travers Dubaï",
        "Des standards de chauffeur constants à chaque réservation",
        "Une facturation flexible pour les équipes et départements",
        "Des véhicules adaptés à la réunion, pas seulement au trajet",
        "Un accompagnement de compte dédié plutôt qu'un nouveau contact à chaque fois",
        "Un traitement prioritaire pour les ajouts de dernière minute ou le jour même",
      ],
      de: [
        "Vertrauen von Unternehmen und Hotels in ganz Dubai",
        "Einheitliche Chauffeurstandards bei jeder Buchung",
        "Flexible Abrechnung für Teams und Abteilungen",
        "Fahrzeuge passend zum Termin, nicht nur zur Fahrt",
        "Dedizierter Kontosupport statt jedes Mal eines neuen Ansprechpartners",
        "Vorrangige Bearbeitung kurzfristiger oder taggleicher Ergänzungen",
      ],
    },
    faqs: [
      {
        question: {
          en: "Do you offer corporate accounts with invoicing?",
          ar: "هل تقدمون حسابات للشركات مع الفوترة؟",
          ru: "Предлагаете ли вы корпоративные счета с выставлением счетов?",
          zh: "贵公司是否提供带发票结算的企业账户?",
          fr: "Proposez-vous des comptes entreprise avec facturation?",
          de: "Bieten Sie Firmenkonten mit Rechnungsstellung an?",
        },
        answer: {
          en: "Yes, we set up standing corporate accounts with monthly invoicing for regular business travel.",
          ar: "نعم، نقوم بإنشاء حسابات دائمة للشركات مع فوترة شهرية للسفر التجاري المنتظم.",
          ru: "Да, мы открываем постоянные корпоративные счета с ежемесячным выставлением счетов для регулярных деловых поездок.",
          zh: "可以,我们为定期商务出行提供按月开具发票的长期企业账户服务。",
          fr: "Oui, nous mettons en place des comptes entreprise permanents avec facturation mensuelle pour les déplacements professionnels réguliers.",
          de: "Ja, wir richten dauerhafte Firmenkonten mit monatlicher Rechnungsstellung für regelmäßige Geschäftsreisen ein.",
        },
      },
      {
        question: {
          en: "Can chauffeurs handle confidential business discussions?",
          ar: "هل يمكن للسائقين التعامل مع مناقشات العمل السرية؟",
          ru: "Могут ли шофёры находиться рядом во время конфиденциальных деловых разговоров?",
          zh: "司机能否妥善应对机密商务讨论场合?",
          fr: "Les chauffeurs peuvent-ils gérer des discussions professionnelles confidentielles?",
          de: "Können Chauffeure mit vertraulichen Geschäftsgesprächen umgehen?",
        },
        answer: {
          en: "Yes, all chauffeurs are trained in professional discretion and confidentiality.",
          ar: "نعم، جميع السائقين مدرَّبون على التكتم المهني والسرية.",
          ru: "Да, все шофёры обучены профессиональной сдержанности и конфиденциальности.",
          zh: "可以,所有司机均接受过专业保密与谨慎行事方面的培训。",
          fr: "Oui, tous les chauffeurs sont formés à la discrétion professionnelle et à la confidentialité.",
          de: "Ja, alle Chauffeure sind in professioneller Diskretion und Vertraulichkeit geschult.",
        },
      },
      {
        question: {
          en: "Can we book recurring weekly transport for staff?",
          ar: "هل يمكننا حجز نقل أسبوعي متكرر للموظفين؟",
          ru: "Можем ли мы забронировать регулярный еженедельный транспорт для сотрудников?",
          zh: "我们可以为员工预订每周固定用车服务吗?",
          fr: "Pouvons-nous réserver un transport hebdomadaire récurrent pour le personnel?",
          de: "Können wir wiederkehrenden wöchentlichen Transport für Mitarbeiter buchen?",
        },
        answer: {
          en: "Yes, recurring bookings are common — talk to us about setting up a standing schedule.",
          ar: "نعم، الحجوزات المتكررة شائعة - تحدثوا معنا حول إنشاء جدول ثابت.",
          ru: "Да, повторяющиеся бронирования — обычная практика, свяжитесь с нами, чтобы настроить постоянный график.",
          zh: "可以,重复预订十分常见——欢迎与我们联系,协助您设定固定用车安排。",
          fr: "Oui, les réservations récurrentes sont courantes — contactez-nous pour mettre en place un planning permanent.",
          de: "Ja, wiederkehrende Buchungen sind üblich — sprechen Sie mit uns über einen festen Zeitplan.",
        },
      },
      {
        question: {
          en: "What vehicles are available for corporate travel?",
          ar: "ما هي السيارات المتاحة للسفر التجاري؟",
          ru: "Какие автомобили доступны для деловых поездок?",
          zh: "商务出行可选用哪些车型?",
          fr: "Quels véhicules sont disponibles pour les déplacements professionnels?",
          de: "Welche Fahrzeuge stehen für Geschäftsreisen zur Verfügung?",
        },
        answer: {
          en: "Executive sedans such as the S-Class and 7 Series for individuals, and the V-Class or Escalade for small groups.",
          ar: "سيدان تنفيذية مثل S-Class والفئة السابعة للأفراد، وV-Class أو إسكاليد للمجموعات الصغيرة.",
          ru: "Представительские седаны, такие как S-Class и 7 Series, для индивидуальных поездок, и V-Class или Escalade для небольших групп.",
          zh: "个人出行可选择S级或7系等行政轿车,小团体出行则可选择V级商务车或凯雷德。",
          fr: "Berlines de direction telles que la Classe S et la Série 7 pour les individus, et le Classe V ou l'Escalade pour les petits groupes.",
          de: "Business-Limousinen wie die S-Klasse und der 7er für Einzelpersonen sowie die V-Klasse oder der Escalade für kleine Gruppen.",
        },
      },
      {
        question: {
          en: "Can we request the same chauffeur for repeat bookings?",
          ar: "هل يمكننا طلب السائق ذاته للحجوزات المتكررة؟",
          ru: "Можем ли мы запросить одного и того же шофёра для повторных бронирований?",
          zh: "我们可以为重复预订指定同一位司机吗?",
          fr: "Pouvons-nous demander le même chauffeur pour des réservations répétées?",
          de: "Können wir denselben Chauffeur für wiederholte Buchungen anfragen?",
        },
        answer: {
          en: "Yes, corporate accounts are usually assigned a small pool of familiar chauffeurs so drivers learn your routine and preferences.",
          ar: "نعم، تُخصَّص لحسابات الشركات عادةً مجموعة صغيرة من السائقين المألوفين بحيث يتعلم السائقون روتينكم وتفضيلاتكم.",
          ru: "Да, за корпоративными счетами обычно закрепляется небольшой пул знакомых шофёров, чтобы водители изучили ваш распорядок и предпочтения.",
          zh: "可以,企业账户通常会配备一支固定的熟悉司机团队,便于司机了解您的日常习惯与偏好。",
          fr: "Oui, les comptes entreprise se voient généralement attribuer un petit groupe de chauffeurs habitués, afin qu'ils apprennent votre routine et vos préférences.",
          de: "Ja, Firmenkonten wird üblicherweise ein kleiner Pool vertrauter Chauffeure zugewiesen, sodass die Fahrer Ihre Routine und Vorlieben kennenlernen.",
        },
      },
      {
        question: {
          en: "How quickly can you add a same-day trip to our account?",
          ar: "ما مدى سرعة إضافة رحلة في اليوم نفسه إلى حسابنا؟",
          ru: "Как быстро вы можете добавить поездку в тот же день на наш счёт?",
          zh: "您能多快为我们的账户添加当日临时行程?",
          fr: "À quelle vitesse pouvez-vous ajouter un trajet le jour même à notre compte?",
          de: "Wie schnell können Sie eine taggleiche Fahrt zu unserem Konto hinzufügen?",
        },
        answer: {
          en: "Corporate accounts get priority handling, so same-day additions — an extra pickup or a delayed flight — are usually confirmed within minutes.",
          ar: "تحظى حسابات الشركات بمعالجة ذات أولوية، لذا فإن الإضافات في اليوم نفسه - استقبال إضافي أو رحلة طيران متأخرة - تُؤكَّد عادةً خلال دقائق.",
          ru: "Корпоративные счета получают приоритетную обработку, поэтому добавления в тот же день — дополнительная подача автомобиля или задержанный рейс — обычно подтверждаются в течение нескольких минут.",
          zh: "企业账户享有优先处理权限,因此当日新增需求——例如额外接送或航班延误——通常可在数分钟内确认。",
          fr: "Les comptes entreprise bénéficient d'un traitement prioritaire, de sorte que les ajouts le jour même — une prise en charge supplémentaire ou un vol retardé — sont généralement confirmés en quelques minutes.",
          de: "Firmenkonten erhalten eine vorrangige Bearbeitung, sodass taggleiche Ergänzungen — eine zusätzliche Abholung oder ein verspäteter Flug — meist innerhalb weniger Minuten bestätigt werden.",
        },
      },
      {
        question: {
          en: "Can you manage transport for an entire visiting delegation's itinerary?",
          ar: "هل يمكنكم إدارة النقل لبرنامج رحلة وفد زائر بأكمله؟",
          ru: "Можете ли вы организовать транспорт для всего маршрута приезжающей делегации?",
          zh: "贵公司能否统筹管理整个来访代表团行程的用车安排?",
          fr: "Pouvez-vous gérer le transport pour l'itinéraire complet d'une délégation en visite?",
          de: "Können Sie den Transport für den gesamten Reiseplan einer zu Besuch weilenden Delegation organisieren?",
        },
        answer: {
          en: "Yes, we regularly plan multi-day itineraries for visiting teams — airport pickup, meetings, dinners, and departure — under one account and one invoice.",
          ar: "نعم، نخطط بانتظام لبرامج رحلات متعددة الأيام للفرق الزائرة - الاستقبال من المطار والاجتماعات والعشاء والمغادرة - ضمن حساب واحد وفاتورة واحدة.",
          ru: "Да, мы регулярно планируем многодневные маршруты для приезжающих команд — встреча в аэропорту, встречи, ужины и отъезд — в рамках одного счёта и одного инвойса.",
          zh: "可以,我们经常为来访团队统筹规划多日行程——包括接机、会议、晚宴及送机安排——均在同一账户及同一发票下完成。",
          fr: "Oui, nous planifions régulièrement des itinéraires de plusieurs jours pour les équipes en visite — prise en charge à l'aéroport, réunions, dîners et départ — sous un seul compte et une seule facture.",
          de: "Ja, wir planen regelmäßig mehrtägige Reisepläne für zu Besuch weilende Teams — Flughafenabholung, Termine, Abendessen und Abreise — unter einem Konto und einer Rechnung.",
        },
      },
    ],
  },
  {
    slug: "luxury-chauffeur",
    name: {
      en: "Luxury Chauffeur Service",
      ar: "خدمة السائق الفاخر",
      ru: "Роскошный шофёр",
      zh: "豪华专属司机服务",
      fr: "Chauffeur de Luxe",
      de: "Luxus-Chauffeurservice",
    },
    tags: {
      en: ["Mercedes S-Class", "VIP Experience", "Professional Chauffeurs"],
      ar: ["مرسيدس S-Class", "تجربة كبار الشخصيات", "سائقون محترفون"],
      ru: ["Mercedes S-Class", "VIP-опыт", "Профессиональные шофёры"],
      zh: ["奔驰S级", "尊贵体验", "专业司机"],
      fr: ["Mercedes Classe S", "Expérience VIP", "Chauffeurs professionnels"],
      de: ["Mercedes S-Klasse", "VIP-Erlebnis", "Professionelle Chauffeure"],
    },
    image: {
      src: "/images/services/luxury-chauffeur-door-service.webp",
      alt: {
        en: "Apex Limo chauffeur opening the car door for a client outside an office building",
        ar: "سائق Apex Limo يفتح باب السيارة لعميل خارج مبنى مكاتب",
        ru: "Шофёр Apex Limo открывает дверь автомобиля для клиента у офисного здания",
        zh: "Apex Limo司机在办公楼外为客户开启车门",
        fr: "Chauffeur Apex Limo ouvrant la portière pour un client devant un immeuble de bureaux",
        de: "Apex Limo Chauffeur öffnet einem Kunden vor einem Bürogebäude die Autotür",
      },
    },
    tagline: {
      en: "Everyday travel, elevated",
      ar: "رحلاتكم اليومية، بمستوى أرقى",
      ru: "Повседневные поездки на новом уровне",
      zh: "日常出行,尽显尊贵",
      fr: "Le quotidien, sublimé",
      de: "Der Alltag, veredelt",
    },
    heroSubtitle: {
      en: "A premium fleet and professionally trained drivers for everyday luxury travel.",
      ar: "أسطول فاخر وسائقون مدرَّبون باحترافية لرحلاتكم الفاخرة اليومية.",
      ru: "Премиальный автопарк и профессионально обученные водители для повседневных роскошных поездок.",
      zh: "为您的日常豪华出行配备高端车队与专业培训司机。",
      fr: "Une flotte haut de gamme et des chauffeurs formés professionnellement pour un luxe au quotidien.",
      de: "Eine Premiumflotte und professionell geschulte Fahrer für luxuriöses Reisen im Alltag.",
    },
    shortDescription: {
      en: "Hourly and full-day chauffeur hire across a premium fleet, for travel on your own schedule.",
      ar: "استئجار سائق بالساعة أو ليوم كامل ضمن أسطول فاخر، للتنقل وفق جدولكم الخاص.",
      ru: "Почасовая и полнодневная аренда шофёра из премиального автопарка — для поездок по вашему собственному графику.",
      zh: "提供按小时或全天计费的高端车队专属司机租赁服务,让您按自己的节奏出行。",
      fr: "Location de chauffeur à l'heure ou à la journée au sein d'une flotte haut de gamme, pour voyager selon votre propre emploi du temps.",
      de: "Stunden- und Tagesmiete mit Chauffeur aus einer Premiumflotte, für Reisen nach Ihrem eigenen Zeitplan.",
    },
    longDescription: {
      en: [
        "Not every luxury trip needs an occasion — sometimes it's simply the way you'd rather travel. Apex's luxury chauffeur service puts a premium vehicle and a professional driver at your disposal by the hour or the full day, and the vehicle waits for you at each stop — no re-booking, no explaining your next destination to a different driver each time.",
        "That continuity is the actual value — the same chauffeur who dropped you at a meeting is the one waiting outside two hours later, already aware of where you're headed next. This is the service Dubai residents and longer-staying visitors reach for most — someone in the city for a week of meetings who wants one driver rather than a new booking each morning, or a family shopping across several malls who'd rather not manage parking at each one.",
        "Fleet choice is genuinely matched to the day. The [Mercedes S-Class](/fleet/mercedes-s-class) or [BMW 7 Series](/fleet/bmw-7-series) suits most city and business use, quiet and comfortable for calls between stops. The [Range Rover Autobiography](/fleet/range-rover-autobiography) works well for a day mixing city roads — a shopping trip through [Dubai Marina](/locations/dubai-marina), say — with a desert excursion further out of town. For an evening built around arriving somewhere memorably — a restaurant opening, an anniversary dinner — the [Rolls-Royce Phantom](/fleet/rolls-royce-phantom) turns the journey into part of the plan.",
        "Chauffeurs on hourly and full-day bookings are trained differently to single-trip drivers: reading a changing schedule through the day, holding a parking spot near a venue without blocking access, and adjusting silently when plans shift by twenty minutes. Booking takes the same couple of minutes as any Apex service — choose your vehicle and roughly how long you need the car — and pricing is transparent and hourly, quoted up front with no hidden charges for waiting time.",
        "What makes this service distinct is the single point of contact it gives you for an entire day — one chauffeur, one vehicle, one number to call if plans change. A full-day booking might stretch across a morning of meetings, an afternoon at The Dubai Mall or Mall of the Emirates, and an evening dinner reservation, all without a single re-booking.",
      ],
      ar: [
        "ليست كل رحلة فاخرة بحاجة إلى مناسبة - أحيانًا هي ببساطة الطريقة التي تفضلون التنقل بها. تضع خدمة السائق الفاخر لدى Apex سيارة فاخرة وسائقًا محترفًا تحت تصرفكم بالساعة أو ليوم كامل، وتنتظركم السيارة عند كل محطة - دون إعادة حجز، ودون شرح وجهتكم التالية لسائق مختلف في كل مرة.",
        "تلك الاستمرارية هي القيمة الحقيقية - فالسائق ذاته الذي أوصلكم إلى اجتماع هو من ينتظر خارجًا بعد ساعتين، وهو على علم مسبق بوجهتكم التالية. هذه هي الخدمة التي يلجأ إليها سكان دبي والزوار ذوو الإقامة الأطول أكثر من غيرها - شخص متواجد في المدينة لأسبوع من الاجتماعات يريد سائقًا واحدًا بدلاً من حجز جديد كل صباح، أو عائلة تتسوق عبر عدة مراكز تجارية تفضل عدم التعامل مع مواقف السيارات في كل منها.",
        "اختيار السيارة يُلائم اليوم فعليًا. تناسب [مرسيدس S-Class](/fleet/mercedes-s-class) أو [BMW الفئة السابعة](/fleet/bmw-7-series) معظم استخدامات المدينة والأعمال، هادئة ومريحة لإجراء المكالمات بين المحطات. تعمل [رينج روفر أوتوبيوغرافي](/fleet/range-rover-autobiography) بشكل جيد ليوم يمزج بين طرق المدينة - رحلة تسوق عبر [دبي مارينا](/locations/dubai-marina)، على سبيل المثال - ورحلة إلى الصحراء خارج المدينة. أما بالنسبة لأمسية مبنية حول الوصول إلى مكان ما بطريقة لا تُنسى - افتتاح مطعم، عشاء ذكرى سنوية - فإن [رولز رويس فانتوم](/fleet/rolls-royce-phantom) يحوّل الرحلة إلى جزء من الخطة نفسها.",
        "يُدرَّب السائقون في الحجوزات بالساعة واليوم الكامل بشكل مختلف عن سائقي الرحلة الواحدة: قراءة جدول متغير طوال اليوم، والحفاظ على موقف قريب من مكان دون إعاقة الوصول إليه، والتكيف بهدوء عند تغير الخطط بعشرين دقيقة. يستغرق الحجز بضع دقائق مثل أي خدمة أخرى لدى Apex - اختاروا سيارتكم والمدة التقريبية التي تحتاجونها - والأسعار شفافة وبالساعة، تُقدَّم مسبقًا دون رسوم خفية لوقت الانتظار.",
        "ما يميز هذه الخدمة هو نقطة الاتصال الواحدة التي تمنحكم إياها ليوم كامل - سائق واحد، وسيارة واحدة، ورقم واحد للاتصال في حال تغيرت الخطط. قد يمتد حجز اليوم الكامل عبر صباح من الاجتماعات، وبعد ظهيرة في The Dubai Mall أو Mall of the Emirates، وحجز عشاء مسائي، كل ذلك دون إعادة حجز واحدة.",
      ],
      ru: [
        "Не каждая роскошная поездка требует особого повода — иногда это просто способ передвижения, который вы предпочитаете. Услуга роскошного шофёра Apex предоставляет в ваше распоряжение премиальный автомобиль и профессионального водителя на час или на весь день, и автомобиль ждёт вас на каждой остановке — без повторного бронирования, без необходимости каждый раз объяснять новому водителю ваш следующий пункт назначения.",
        "Эта непрерывность и есть настоящая ценность — тот же шофёр, что привёз вас на встречу, ждёт снаружи через два часа, уже зная, куда вы направляетесь дальше. Это услуга, к которой чаще всего обращаются жители Дубая и гости, задерживающиеся надолго, — кто-то в городе на неделю встреч предпочитает одного водителя, а не новое бронирование каждое утро, или семья, совершающая покупки в нескольких торговых центрах, которая предпочитает не заниматься парковкой у каждого из них.",
        "Выбор автомобиля по-настоящему подбирается под день. [Mercedes S-Class](/fleet/mercedes-s-class) или [BMW 7 Series](/fleet/bmw-7-series) подходят для большинства городских и деловых нужд — тихие и комфортные для звонков между остановками. [Range Rover Autobiography](/fleet/range-rover-autobiography) хорошо подходит для дня, сочетающего городские дороги — например, шопинг-поездку по [Dubai Marina](/locations/dubai-marina) — с выездом в пустыню за городом. Для вечера, построенного вокруг запоминающегося прибытия — открытия ресторана, юбилейного ужина — [Rolls-Royce Phantom](/fleet/rolls-royce-phantom) превращает саму поездку в часть плана.",
        "Шофёры на почасовых и полнодневных бронированиях обучены иначе, чем водители для одной поездки: они умеют читать меняющийся график в течение дня, удерживать парковочное место рядом с объектом, не блокируя доступ, и незаметно подстраиваться, когда планы сдвигаются на двадцать минут. Бронирование занимает те же пару минут, что и любая услуга Apex, — выберите автомобиль и примерное время, на которое вам нужна машина, — а цена прозрачна и почасовая, озвучивается заранее без скрытых доплат за время ожидания.",
        "Что делает эту услугу особенной — единая точка контакта на весь день: один шофёр, один автомобиль, один номер для звонка, если планы изменятся. Полнодневное бронирование может охватывать утро встреч, дневное время в The Dubai Mall или Mall of the Emirates и вечернее бронирование ужина — и всё это без единого повторного бронирования.",
      ],
      zh: [
        "并非每一趟豪华出行都需要特殊场合——有时它只是您更偏好的出行方式。Apex的豪华专属司机服务可按小时或全天为您提供高端车辆及专业司机,车辆会在每一站等候您——无需重新预订,也无需每次向不同司机重复说明下一目的地。",
        "这种连贯性正是其真正价值所在——两小时前送您到会议地点的同一位司机,此刻仍在外等候,并已了解您接下来的目的地。这正是迪拜居民及长住访客最常选用的服务——无论是在城中出席一整周会议、希望固定一位司机而非每日重新预订的人士,还是希望无需在每个商场分别处理停车问题的购物家庭。",
        "车型选择会切实根据当日行程而定。[奔驰S级](/fleet/mercedes-s-class)或[宝马7系](/fleet/bmw-7-series)适合大多数城市及商务用途,安静舒适,便于在各站之间通话。[路虎揽胜行政版](/fleet/range-rover-autobiography)则非常适合兼顾城市道路——例如穿梭于[迪拜码头](/locations/dubai-marina)的购物行程——与郊外沙漠出游相结合的一天。若晚间行程围绕令人难忘的抵达时刻展开——如餐厅开业活动或纪念日晚宴——[劳斯莱斯幻影](/fleet/rolls-royce-phantom)则能让整段旅程本身成为计划的一部分。",
        "按小时及全天预订的司机所接受的培训与单次行程司机有所不同:需要随时掌握全天不断变化的行程安排,在场地附近为客户保留停车位置且不阻碍通行,并在计划临时推迟二十分钟时从容调整。预订流程与Apex其他服务同样只需几分钟——选择车型并大致预估所需用车时长即可——价格透明,按小时计费,提前告知且不会为等待时间收取任何隐藏费用。",
        "此项服务的独特之处在于为您提供全天单一联系窗口——一位司机、一辆车、一个号码,若计划有变,只需一通电话即可。全天预订可涵盖上午的会议行程、下午在迪拜购物中心或阿联酋购物中心的时光,以及晚间的晚宴预订,全程无需任何重新预订。",
      ],
      fr: [
        "Un voyage luxueux n'a pas toujours besoin d'une occasion particulière — parfois, c'est simplement la façon dont vous préférez voyager. Le service de chauffeur de luxe d'Apex met à votre disposition un véhicule haut de gamme et un chauffeur professionnel à l'heure ou à la journée, et le véhicule vous attend à chaque arrêt — sans nouvelle réservation, sans devoir expliquer votre prochaine destination à un chauffeur différent à chaque fois.",
        "Cette continuité constitue la véritable valeur — le même chauffeur qui vous a déposé à une réunion est celui qui vous attend dehors deux heures plus tard, déjà informé de votre prochaine destination. C'est le service auquel recourent le plus les résidents de Dubaï et les visiteurs séjournant plus longtemps — une personne en ville pour une semaine de réunions qui préfère un seul chauffeur plutôt qu'une nouvelle réservation chaque matin, ou une famille faisant du shopping dans plusieurs centres commerciaux qui préfère ne pas gérer le stationnement à chacun d'eux.",
        "Le choix du véhicule est véritablement adapté à la journée. La [Mercedes Classe S](/fleet/mercedes-s-class) ou la [BMW Série 7](/fleet/bmw-7-series) convient à la plupart des usages urbains et professionnels, silencieuse et confortable pour les appels entre les arrêts. Le [Range Rover Autobiography](/fleet/range-rover-autobiography) convient bien à une journée mêlant routes urbaines — une séance de shopping à [Dubai Marina](/locations/dubai-marina), par exemple — et une excursion dans le désert plus loin de la ville. Pour une soirée construite autour d'une arrivée mémorable — une ouverture de restaurant, un dîner d'anniversaire — la [Rolls-Royce Phantom](/fleet/rolls-royce-phantom) fait du trajet une partie du programme.",
        "Les chauffeurs affectés aux réservations à l'heure et à la journée sont formés différemment des chauffeurs pour trajet unique : lire un emploi du temps changeant tout au long de la journée, conserver une place de stationnement près d'un lieu sans en bloquer l'accès, et s'adapter discrètement lorsque les plans changent de vingt minutes. La réservation prend les mêmes quelques minutes que tout service Apex — choisissez votre véhicule et la durée approximative dont vous avez besoin — et la tarification est transparente et horaire, communiquée à l'avance sans frais cachés pour le temps d'attente.",
        "Ce qui distingue ce service, c'est le point de contact unique qu'il vous offre pour une journée entière — un chauffeur, un véhicule, un numéro à appeler si les plans changent. Une réservation à la journée peut s'étendre sur une matinée de réunions, un après-midi au Dubai Mall ou au Mall of the Emirates, et une réservation de dîner en soirée, le tout sans une seule nouvelle réservation.",
      ],
      de: [
        "Nicht jede Luxusreise braucht einen besonderen Anlass — manchmal ist es einfach die Art zu reisen, die Sie bevorzugen. Der Luxus-Chauffeurservice von Apex stellt Ihnen ein Premiumfahrzeug und einen professionellen Fahrer stunden- oder tageweise zur Verfügung, und das Fahrzeug wartet bei jedem Halt auf Sie — keine erneute Buchung, keine Erklärung Ihres nächsten Ziels an einen jedes Mal anderen Fahrer.",
        "Diese Kontinuität ist der eigentliche Wert — derselbe Chauffeur, der Sie zu einem Termin gebracht hat, wartet zwei Stunden später draußen und weiß bereits, wohin es als Nächstes geht. Dies ist der Service, zu dem Dubais Einwohner und länger bleibende Besucher am häufigsten greifen — jemand, der eine Woche voller Termine in der Stadt verbringt und lieber einen Fahrer als jeden Morgen eine neue Buchung möchte, oder eine Familie, die in mehreren Einkaufszentren einkauft und lieber nicht bei jedem einzelnen das Parken organisieren will.",
        "Die Fahrzeugwahl ist wirklich auf den Tag abgestimmt. Die [Mercedes S-Klasse](/fleet/mercedes-s-class) oder der [BMW 7er](/fleet/bmw-7-series) eignet sich für die meisten Stadt- und Geschäftszwecke, ruhig und komfortabel für Anrufe zwischen den Terminen. Der [Range Rover Autobiography](/fleet/range-rover-autobiography) eignet sich gut für einen Tag, der Stadtstraßen — etwa einen Einkaufsbummel durch [Dubai Marina](/locations/dubai-marina) — mit einem Wüstenausflug außerhalb der Stadt verbindet. Für einen Abend, der auf eine denkwürdige Ankunft ausgerichtet ist — eine Restauranteröffnung, ein Jubiläumsessen — macht der [Rolls-Royce Phantom](/fleet/rolls-royce-phantom) die Fahrt zu einem Teil des Plans.",
        "Chauffeure für Stunden- und Tagesbuchungen werden anders geschult als Fahrer für Einzelfahrten: einen sich im Laufe des Tages ändernden Zeitplan lesen, einen Parkplatz in der Nähe eines Veranstaltungsorts halten, ohne den Zugang zu blockieren, und sich lautlos anpassen, wenn sich Pläne um zwanzig Minuten verschieben. Die Buchung dauert dieselben paar Minuten wie jeder Apex-Service — wählen Sie Ihr Fahrzeug und ungefähr, wie lange Sie das Auto benötigen — und die Preisgestaltung ist transparent und stundenweise, im Voraus genannt, ohne versteckte Kosten für Wartezeit.",
        "Was diesen Service besonders macht, ist der einzige Ansprechpartner, den er Ihnen für einen ganzen Tag bietet — ein Chauffeur, ein Fahrzeug, eine Nummer, die Sie anrufen können, wenn sich Pläne ändern. Eine Tagesbuchung kann sich über einen Vormittag mit Terminen, einen Nachmittag in der Dubai Mall oder der Mall of the Emirates und eine abendliche Restaurantreservierung erstrecken — alles ohne eine einzige erneute Buchung.",
      ],
    },
    ratingMetric: {
      value: "1,000+",
      label: {
        en: "Happy Clients",
        ar: "عملاء سعداء",
        ru: "Довольных клиентов",
        zh: "满意客户数",
        fr: "Clients Satisfaits",
        de: "Zufriedene Kunden",
      },
    },
    benefits: {
      en: [
        "Hourly and full-day hire options to suit any schedule",
        "Vehicle and chauffeur wait for you between every stop",
        "Choice of Mercedes, BMW, Range Rover, and more from the fleet",
        "No parking, no traffic stress, no ride-app juggling between venues",
        "Consistent, professional service delivered on every single trip",
        "Easy to extend your booking on the spot if your day runs long",
      ],
      ar: [
        "خيارات استئجار بالساعة أو ليوم كامل تناسب أي جدول",
        "السيارة والسائق ينتظرانكم بين كل محطة وأخرى",
        "اختيار من بين مرسيدس وBMW ورينج روفر والمزيد من الأسطول",
        "دون مواقف سيارات، دون توتر مروري، دون التنقل بين تطبيقات النقل بين الأماكن",
        "خدمة احترافية ثابتة في كل رحلة على حدة",
        "سهولة تمديد حجزكم فوريًا إذا طال يومكم",
      ],
      ru: [
        "Варианты почасовой и полнодневной аренды под любой график",
        "Автомобиль и шофёр ждут вас между каждой остановкой",
        "Выбор из Mercedes, BMW, Range Rover и других моделей автопарка",
        "Никакой парковки, дорожного стресса или жонглирования приложениями между местами",
        "Неизменно профессиональный сервис в каждой поездке",
        "Легко продлить бронирование на месте, если день затянулся",
      ],
      zh: [
        "提供按小时或全天计费的租赁方式,灵活匹配任意行程",
        "车辆及司机在每一站之间随时等候",
        "可选车型涵盖奔驰、宝马、路虎揽胜等多款车队车型",
        "无需为停车、交通拥堵或场所间切换叫车软件而烦恼",
        "每一趟行程均提供始终如一的专业服务",
        "若当日行程延长,可随时便捷地延长预订时长",
      ],
      fr: [
        "Options de location à l'heure ou à la journée adaptées à tout emploi du temps",
        "Le véhicule et le chauffeur vous attendent entre chaque arrêt",
        "Un choix parmi Mercedes, BMW, Range Rover et bien plus dans la flotte",
        "Pas de stationnement, pas de stress lié à la circulation, pas de jonglage entre applications de VTC",
        "Un service professionnel constant à chaque trajet",
        "Facile à prolonger sur place si votre journée se prolonge",
      ],
      de: [
        "Stunden- und Tagesmietoptionen für jeden Zeitplan",
        "Fahrzeug und Chauffeur warten zwischen jedem Halt auf Sie",
        "Auswahl aus Mercedes, BMW, Range Rover und mehr aus der Flotte",
        "Kein Parken, kein Verkehrsstress, kein Jonglieren mit Fahr-Apps zwischen Terminen",
        "Durchgehend professioneller Service bei jeder einzelnen Fahrt",
        "Buchung lässt sich spontan verlängern, falls Ihr Tag länger dauert",
      ],
    },
    whyChoose: {
      en: [
        "A single point of contact for the whole day, instead of a new driver at every stop",
        "Fleet variety wide enough to match any occasion, from a business meeting to a night out",
        "Chauffeurs who genuinely know Dubai's roads, shortcuts, and current traffic patterns",
        "Transparent hourly pricing agreed up front, with no hidden waiting-time fees",
        "The same chauffeur across every stop, so nothing needs re-explaining mid-day",
        "Flexible extensions on the spot if your plans run over your booked hours",
      ],
      ar: [
        "نقطة اتصال واحدة لليوم بأكمله، بدلاً من سائق جديد عند كل محطة",
        "تنوع في الأسطول واسع بما يكفي لملاءمة أي مناسبة، من اجتماع عمل إلى سهرة ليلية",
        "سائقون يعرفون فعليًا طرق دبي واختصاراتها وأنماط الحركة المرورية الحالية",
        "أسعار شفافة بالساعة متفق عليها مسبقًا، دون رسوم خفية لوقت الانتظار",
        "السائق ذاته في كل محطة، بحيث لا حاجة لإعادة شرح أي شيء في منتصف اليوم",
        "تمديدات مرنة فوريًا إذا تجاوزت خططكم الساعات المحجوزة",
      ],
      ru: [
        "Единая точка контакта на весь день вместо нового водителя на каждой остановке",
        "Достаточное разнообразие автопарка для любого случая — от деловой встречи до вечернего выхода",
        "Шофёры, которые действительно знают дороги, короткие пути и текущую загруженность Дубая",
        "Прозрачная почасовая цена, согласованная заранее, без скрытых доплат за ожидание",
        "Один и тот же шофёр на каждой остановке, поэтому ничего не нужно объяснять заново в течение дня",
        "Гибкое продление на месте, если планы выходят за рамки забронированных часов",
      ],
      zh: [
        "全天仅需一个联系窗口,无需在每一站更换司机",
        "车队选择丰富多样,足以满足从商务会议到夜间外出等各类场合需求",
        "司机切实熟悉迪拜的道路、捷径及当前路况",
        "按小时计费,价格透明并提前商定,不收取任何隐藏等待费用",
        "全程由同一位司机服务,无需在一天中反复重复说明需求",
        "若行程超出预订时长,可随时灵活延长",
      ],
      fr: [
        "Un point de contact unique pour toute la journée, au lieu d'un nouveau chauffeur à chaque arrêt",
        "Une flotte suffisamment variée pour s'adapter à toute occasion, d'une réunion professionnelle à une soirée",
        "Des chauffeurs qui connaissent vraiment les routes, raccourcis et le trafic actuel de Dubaï",
        "Une tarification horaire transparente convenue à l'avance, sans frais cachés pour le temps d'attente",
        "Le même chauffeur à chaque arrêt, afin de ne rien avoir à réexpliquer en cours de journée",
        "Des prolongations flexibles sur place si vos plans dépassent vos heures réservées",
      ],
      de: [
        "Ein einziger Ansprechpartner für den ganzen Tag statt eines neuen Fahrers bei jedem Halt",
        "Eine Flottenvielfalt, die breit genug ist, um zu jedem Anlass zu passen — vom Geschäftstermin bis zum Abend",
        "Chauffeure, die Dubais Straßen, Abkürzungen und die aktuelle Verkehrslage wirklich kennen",
        "Transparente, im Voraus vereinbarte Stundenpreise, ohne versteckte Wartezeitgebühren",
        "Derselbe Chauffeur bei jedem Halt, sodass nichts im Laufe des Tages neu erklärt werden muss",
        "Flexible spontane Verlängerungen, falls Ihre Pläne die gebuchten Stunden überschreiten",
      ],
    },
    faqs: [
      {
        question: {
          en: "Can I book a chauffeur by the hour?",
          ar: "هل يمكنني حجز سائق بالساعة؟",
          ru: "Могу ли я забронировать шофёра на час?",
          zh: "我可以按小时预订司机吗?",
          fr: "Puis-je réserver un chauffeur à l'heure?",
          de: "Kann ich einen Chauffeur stundenweise buchen?",
        },
        answer: {
          en: "Yes, hourly hire is available with a range of vehicles — ideal for city travel, meetings, or shopping trips.",
          ar: "نعم، الاستئجار بالساعة متاح مع مجموعة من السيارات - مثالي للتنقل داخل المدينة أو الاجتماعات أو رحلات التسوق.",
          ru: "Да, почасовая аренда доступна с рядом автомобилей — идеально для поездок по городу, встреч или шопинга.",
          zh: "可以,按小时租车服务提供多种车型可供选择——非常适合市内出行、会议或购物行程。",
          fr: "Oui, la location à l'heure est disponible avec une gamme de véhicules — idéale pour les déplacements en ville, réunions ou séances de shopping.",
          de: "Ja, die stundenweise Anmietung ist mit einer Reihe von Fahrzeugen verfügbar — ideal für Stadtfahrten, Termine oder Einkaufstouren.",
        },
      },
      {
        question: {
          en: "Does the car wait for me at each stop?",
          ar: "هل تنتظرني السيارة عند كل محطة؟",
          ru: "Ждёт ли меня автомобиль на каждой остановке?",
          zh: "车辆会在每一站等候我吗?",
          fr: "La voiture m'attend-elle à chaque arrêt?",
          de: "Wartet das Auto bei jedem Halt auf mich?",
        },
        answer: {
          en: "Yes, your chauffeur and vehicle wait for you throughout your booked hours — no re-booking between stops.",
          ar: "نعم، سائقكم وسيارتكم ينتظرانكم طوال الساعات المحجوزة - دون إعادة حجز بين المحطات.",
          ru: "Да, ваш шофёр и автомобиль ждут вас на протяжении всех забронированных часов — без повторного бронирования между остановками.",
          zh: "是的,在您预订的整个时段内,司机及车辆将全程为您等候——各站之间无需重新预订。",
          fr: "Oui, votre chauffeur et votre véhicule vous attendent pendant toute la durée réservée — pas de nouvelle réservation entre les arrêts.",
          de: "Ja, Ihr Chauffeur und Ihr Fahrzeug warten während Ihrer gesamten gebuchten Stunden auf Sie — keine erneute Buchung zwischen den Stopps.",
        },
      },
      {
        question: {
          en: "What's the minimum booking duration?",
          ar: "ما هي مدة الحجز الأدنى؟",
          ru: "Какова минимальная продолжительность бронирования?",
          zh: "最短预订时长是多久?",
          fr: "Quelle est la durée de réservation minimale?",
          de: "Wie lang ist die Mindestbuchungsdauer?",
        },
        answer: {
          en: "Most hourly bookings start at 2 hours; contact us for shorter one-way trips.",
          ar: "تبدأ معظم الحجوزات بالساعة من ساعتين؛ تواصلوا معنا للرحلات الأقصر ذات الاتجاه الواحد.",
          ru: "Большинство почасовых бронирований начинаются от 2 часов; для более коротких поездок в одну сторону свяжитесь с нами.",
          zh: "大多数按小时预订最短为2小时起;如需更短的单程行程,请与我们联系。",
          fr: "La plupart des réservations horaires commencent à 2 heures ; contactez-nous pour des trajets simples plus courts.",
          de: "Die meisten Stundenbuchungen beginnen bei 2 Stunden; kontaktieren Sie uns für kürzere einfache Fahrten.",
        },
      },
      {
        question: {
          en: "Can I choose which vehicle I get?",
          ar: "هل يمكنني اختيار السيارة التي سأحصل عليها؟",
          ru: "Могу ли я выбрать автомобиль?",
          zh: "我可以自行选择车型吗?",
          fr: "Puis-je choisir le véhicule que je reçois?",
          de: "Kann ich auswählen, welches Fahrzeug ich bekomme?",
        },
        answer: {
          en: "Yes, you can select your preferred vehicle from our fleet when booking or requesting a quote.",
          ar: "نعم، يمكنكم اختيار سيارتكم المفضلة من أسطولنا عند الحجز أو طلب عرض سعر.",
          ru: "Да, вы можете выбрать предпочитаемый автомобиль из нашего автопарка при бронировании или запросе расчёта стоимости.",
          zh: "可以,您可在预订或索取报价时,从我们的车队中选择心仪车型。",
          fr: "Oui, vous pouvez sélectionner votre véhicule préféré dans notre flotte lors de la réservation ou d'une demande de devis.",
          de: "Ja, Sie können Ihr bevorzugtes Fahrzeug aus unserer Flotte bei der Buchung oder Angebotsanfrage auswählen.",
        },
      },
      {
        question: {
          en: "What happens if my day runs longer than I booked?",
          ar: "ماذا يحدث إذا استغرق يومي وقتًا أطول مما حجزت؟",
          ru: "Что произойдёт, если мой день продлится дольше забронированного времени?",
          zh: "如果我的行程超出了预订时长该怎么办?",
          fr: "Que se passe-t-il si ma journée dure plus longtemps que prévu?",
          de: "Was passiert, wenn mein Tag länger dauert als gebucht?",
        },
        answer: {
          en: "Just let your chauffeur know — extending an hourly or full-day booking on the spot is straightforward and billed at the same transparent rate.",
          ar: "فقط أخبروا سائقكم - تمديد حجز بالساعة أو ليوم كامل فوريًا أمر بسيط ويُحتسب بالسعر الشفاف ذاته.",
          ru: "Просто сообщите вашему шофёру — продление почасового или полнодневного бронирования на месте — простой процесс, оплачиваемый по той же прозрачной ставке.",
          zh: "只需告知您的司机——现场延长按小时或全天预订的操作非常简便,并按同样透明的费率计费。",
          fr: "Il suffit d'informer votre chauffeur — prolonger une réservation à l'heure ou à la journée sur place est simple et facturé au même tarif transparent.",
          de: "Informieren Sie einfach Ihren Chauffeur — eine Stunden- oder Tagesbuchung spontan zu verlängern ist unkompliziert und wird zum gleichen transparenten Tarif berechnet.",
        },
      },
      {
        question: {
          en: "Is a full-day booking better value than several separate trips?",
          ar: "هل حجز اليوم الكامل ذو قيمة أفضل من عدة رحلات منفصلة؟",
          ru: "Выгоднее ли полнодневное бронирование, чем несколько отдельных поездок?",
          zh: "全天预订是否比多次单独预订更划算?",
          fr: "Une réservation à la journée est-elle plus avantageuse que plusieurs trajets séparés?",
          de: "Ist eine Tagesbuchung günstiger als mehrere separate Fahrten?",
        },
        answer: {
          en: "Usually, yes — a full-day rate covers unlimited stops with the same vehicle and driver, which works out more efficient than booking each leg separately.",
          ar: "عادةً نعم - يغطي سعر اليوم الكامل عددًا غير محدود من المحطات بالسيارة والسائق ذاتهما، وهو ما يكون أكثر كفاءة من حجز كل مرحلة على حدة.",
          ru: "Обычно да — полнодневный тариф покрывает неограниченное количество остановок с тем же автомобилем и водителем, что оказывается эффективнее, чем бронирование каждого отрезка отдельно.",
          zh: "通常是这样——全天费率涵盖不限次数的停靠,并配备同一车辆及司机,相较于分别预订每段行程更为高效经济。",
          fr: "Généralement oui — un tarif à la journée couvre un nombre illimité d'arrêts avec le même véhicule et chauffeur, ce qui s'avère plus efficace que de réserver chaque trajet séparément.",
          de: "In der Regel ja — ein Tagestarif deckt unbegrenzte Halte mit demselben Fahrzeug und Fahrer ab, was effizienter ist als jede Etappe einzeln zu buchen.",
        },
      },
      {
        question: {
          en: "Is this service suitable for visitors without a rental car?",
          ar: "هل هذه الخدمة مناسبة للزوار الذين ليس لديهم سيارة مستأجرة؟",
          ru: "Подходит ли эта услуга для гостей без арендованного автомобиля?",
          zh: "该服务是否适合没有租车的访客?",
          fr: "Ce service convient-il aux visiteurs sans voiture de location?",
          de: "Ist dieser Service für Besucher ohne Mietwagen geeignet?",
        },
        answer: {
          en: "Yes, it's a popular alternative to self-driving for visitors — no unfamiliar roads or parking to manage, just a chauffeur who already knows the city.",
          ar: "نعم، إنها بديل شائع للقيادة الذاتية بالنسبة للزوار - دون طرق غير مألوفة أو مواقف سيارات للتعامل معها، فقط سائق يعرف المدينة بالفعل.",
          ru: "Да, это популярная альтернатива самостоятельному вождению для гостей города — никаких незнакомых дорог или парковок, только шофёр, который уже знает город.",
          zh: "可以,这是访客替代自驾的热门选择——无需应对陌生道路或停车问题,只需交给一位早已熟悉这座城市的司机。",
          fr: "Oui, c'est une alternative populaire à la conduite autonome pour les visiteurs — pas de routes inconnues ni de stationnement à gérer, juste un chauffeur qui connaît déjà la ville.",
          de: "Ja, es ist eine beliebte Alternative zum Selbstfahren für Besucher — keine unbekannten Straßen oder Parkplätze zu bewältigen, nur ein Chauffeur, der die Stadt bereits kennt.",
        },
      },
    ],
  },
  {
    slug: "vip-transportation",
    name: {
      en: "VIP Transportation",
      ar: "نقل كبار الشخصيات",
      ru: "VIP-транспорт",
      zh: "VIP专车服务",
      fr: "Transport VIP",
      de: "VIP-Transport",
    },
    tags: {
      en: ["Privacy First", "Elite Fleet", "Concierge Service"],
      ar: ["الخصوصية أولاً", "أسطول متميز", "خدمة كونسيرج"],
      ru: ["Приоритет конфиденциальности", "Элитный автопарк", "Консьерж-сервис"],
      zh: ["隐私优先", "尊贵车队", "礼宾服务"],
      fr: ["Confidentialité avant tout", "Flotte d'élite", "Service de conciergerie"],
      de: ["Privatsphäre an erster Stelle", "Elite-Flotte", "Concierge-Service"],
    },
    image: {
      src: "/images/services/vip-transportation-motorcade.webp",
      alt: {
        en: "Apex Limo motorcade of a Mercedes S-Class and V-Class vans moving together as a coordinated VIP convoy",
        ar: "موكب من سيارات Apex Limo يضم مرسيدس S-Class وحافلات V-Class يتحرك معًا كموكب منسق لكبار الشخصيات",
        ru: "Кортеж Apex Limo из Mercedes S-Class и микроавтобусов V-Class, движущихся вместе как скоординированный VIP-конвой",
        zh: "Apex Limo车队由奔驰S级及V级商务车组成,协同行进,组成一支统一调度的VIP车队",
        fr: "Cortège Apex Limo composé d'une Mercedes Classe S et de vans Classe V se déplaçant ensemble en convoi VIP coordonné",
        de: "Apex Limo Kolonne aus einer Mercedes S-Klasse und V-Klasse Vans, die gemeinsam als koordinierter VIP-Konvoi fahren",
      },
    },
    tagline: {
      en: "Planned, discreet, dependable",
      ar: "مخطط، متكتم، موثوق",
      ru: "Спланировано, сдержанно, надёжно",
      zh: "周密策划,低调可靠",
      fr: "Planifié, discret, fiable",
      de: "Geplant, diskret, verlässlich",
    },
    heroSubtitle: {
      en: "Private, secure transport for high-profile guests, delegations, and dignitaries.",
      ar: "نقل خاص وآمن لكبار الضيوف والوفود والشخصيات المرموقة.",
      ru: "Частный, безопасный транспорт для высокопоставленных гостей, делегаций и высоких лиц.",
      zh: "为知名贵宾、代表团及要员提供私密、安全的专车服务。",
      fr: "Transport privé et sécurisé pour invités de marque, délégations et personnalités.",
      de: "Privater, sicherer Transport für hochrangige Gäste, Delegationen und Würdenträger.",
    },
    shortDescription: {
      en: "Coordinated, discreet transportation for dignitaries, executives, and high-profile guests.",
      ar: "نقل منسق وغير ملفت للأنظار للشخصيات المرموقة والمسؤولين التنفيذيين وكبار الضيوف.",
      ru: "Скоординированный, ненавязчивый транспорт для высоких лиц, руководителей и высокопоставленных гостей.",
      zh: "为要员、高管及知名贵宾提供统一调度、低调周到的专车服务。",
      fr: "Transport coordonné et discret pour personnalités, cadres et invités de marque.",
      de: "Koordinierter, diskreter Transport für Würdenträger, Führungskräfte und hochrangige Gäste.",
    },
    longDescription: {
      en: [
        "VIP transportation calls for more than a nice car — it calls for planning, discretion, and a team that anticipates rather than reacts. Apex coordinates secure, private transport for dignitaries, executives, and high-profile guests, working directly with event planners and protocol teams ahead of arrival to confirm routes, backup vehicles, and contingency timing down to the minute. That preparation usually starts days or weeks in advance, agreeing a primary and a backup route between each stop.",
        "The clients who use this service most are exactly who you'd expect — visiting dignitaries and their delegations, executives whose safety depends on precise timing, celebrities who need to move without drawing attention, and event organizers responsible for getting a principal speaker from a private jet to a stage, whether that's a boardroom downtown or a beachfront gala in [Palm Jumeirah](/locations/palm-jumeirah), without a single gap in the chain.",
        "Vehicle selection is chosen for the assignment, not just comfort. The [Cadillac Escalade](/fleet/cadillac-escalade) and [Range Rover Autobiography](/fleet/range-rover-autobiography) are frequent choices for their interior space, ground clearance, and ability to travel in coordinated convoys, while a lower-profile sedan remains available where discretion matters more than size. For assignments requiring more than one car, we plan the full convoy — lead, principal, and support vehicle — as a single coordinated unit rather than several separate bookings.",
        "Chauffeurs assigned to VIP work are drawn from our most experienced pool and vetted specifically for discretion-sensitive assignments, on top of the standard licensing and background checks every Apex driver holds. Booking starts with a conversation rather than a standard form — we recommend reaching out weeks ahead for delegations or major events, so there's time to confirm routes and backups properly. A single Apex contact liaises directly with your protocol or event team throughout, so instructions run through one channel rather than being relayed driver to driver.",
        "What distinguishes this service isn't a single vehicle — it's the coordination behind it: routes planned in advance, backups ready if plans change, and a team that treats the unexpected as routine rather than an emergency. Details of a booking are shared only with the team members directly involved, and we're accustomed to working under non-disclosure arrangements when a visit requires it, whether it's a single-day booking or a recurring arrangement spanning several trips a year.",
      ],
      ar: [
        "يتطلب نقل كبار الشخصيات أكثر من مجرد سيارة أنيقة - فهو يتطلب التخطيط والتكتم وفريقًا يستبق الأمور بدلاً من أن يتفاعل معها. تنسق Apex نقلًا آمنًا وخاصًا للشخصيات المرموقة والمسؤولين التنفيذيين وكبار الضيوف، وتعمل مباشرة مع منظمي الفعاليات وفرق البروتوكول قبل الوصول لتأكيد المسارات والسيارات الاحتياطية والتوقيت الطارئ حتى الدقيقة. يبدأ هذا التحضير عادةً قبل أيام أو أسابيع، بالاتفاق على مسار رئيسي وآخر احتياطي بين كل محطة.",
        "العملاء الذين يستخدمون هذه الخدمة أكثر من غيرهم هم بالضبط من تتوقعونهم - الشخصيات المرموقة الزائرة ووفودها، والمسؤولون التنفيذيون الذين تعتمد سلامتهم على التوقيت الدقيق، والمشاهير الذين يحتاجون للتنقل دون لفت الانتباه، ومنظمو الفعاليات المسؤولون عن نقل متحدث رئيسي من طائرة خاصة إلى منصة، سواء كانت قاعة اجتماعات وسط المدينة أو حفلًا على الشاطئ في [نخلة جميرا](/locations/palm-jumeirah)، دون أي ثغرة في السلسلة.",
        "يُختار نوع السيارة وفق المهمة، وليس فقط الراحة. تُعد [كاديلاك إسكاليد](/fleet/cadillac-escalade) و[رينج روفر أوتوبيوغرافي](/fleet/range-rover-autobiography) خيارين متكررين لمساحتهما الداخلية وارتفاعهما عن الأرض وقدرتهما على التحرك ضمن مواكب منسقة، بينما تبقى سيدان أقل بروزًا متاحة حيث يهم التكتم أكثر من الحجم. بالنسبة للمهام التي تتطلب أكثر من سيارة واحدة، نخطط للموكب الكامل - سيارة القيادة والسيارة الرئيسية وسيارة الدعم - كوحدة واحدة منسقة بدلاً من عدة حجوزات منفصلة.",
        "يُختار السائقون المكلفون بمهام كبار الشخصيات من بين أكثر مجموعتنا خبرة، ويخضعون لفحص خاص بالمهام الحساسة للتكتم، بالإضافة إلى إجراءات الترخيص وفحص السجل الجنائي القياسية التي يحملها كل سائق لدى Apex. يبدأ الحجز بمحادثة بدلاً من نموذج قياسي - نوصي بالتواصل قبل أسابيع للوفود أو الفعاليات الكبرى، ليكون هناك وقت كافٍ لتأكيد المسارات والخطط الاحتياطية بشكل صحيح. تتواصل جهة اتصال واحدة من Apex مباشرة مع فريق البروتوكول أو الفعالية الخاص بكم طوال الوقت، بحيث تمر التعليمات عبر قناة واحدة بدلاً من نقلها من سائق إلى آخر.",
        "ما يميز هذه الخدمة ليس سيارة واحدة - بل التنسيق الكامن وراءها: مسارات مخطط لها مسبقًا، وخطط احتياطية جاهزة إذا تغيرت الخطط، وفريق يتعامل مع غير المتوقع باعتباره أمرًا روتينيًا وليس حالة طارئة. تُشارَك تفاصيل الحجز فقط مع أعضاء الفريق المعنيين مباشرة، ونحن معتادون على العمل بموجب اتفاقيات عدم إفصاح عندما تتطلب الزيارة ذلك، سواء كان الأمر حجزًا ليوم واحد أو ترتيبًا متكررًا يمتد عبر عدة رحلات في السنة.",
      ],
      ru: [
        "VIP-транспорт требует больше, чем просто хороший автомобиль — он требует планирования, сдержанности и команды, которая предугадывает события, а не реагирует на них. Apex координирует безопасный, частный транспорт для высоких лиц, руководителей и высокопоставленных гостей, работая напрямую с организаторами мероприятий и протокольными командами заранее, чтобы подтвердить маршруты, резервные автомобили и график действий на случай непредвиденных обстоятельств с точностью до минуты. Такая подготовка обычно начинается за дни или недели, с согласованием основного и резервного маршрута между каждой остановкой.",
        "Клиенты, которые чаще всего пользуются этой услугой, — это именно те, кого можно ожидать: приезжающие высокие лица и их делегации, руководители, чья безопасность зависит от точного тайминга, знаменитости, которым нужно перемещаться, не привлекая внимания, и организаторы мероприятий, отвечающие за доставку главного докладчика от частного самолёта до сцены — будь то зал заседаний в центре города или гала-приём на берегу в [Palm Jumeirah](/locations/palm-jumeirah) — без единого разрыва в цепочке.",
        "Выбор автомобиля определяется задачей, а не только комфортом. [Cadillac Escalade](/fleet/cadillac-escalade) и [Range Rover Autobiography](/fleet/range-rover-autobiography) — частый выбор благодаря внутреннему пространству, дорожному просвету и способности двигаться в скоординированных колоннах, в то время как менее заметный седан остаётся доступным там, где сдержанность важнее размера. Для заданий, требующих более одного автомобиля, мы планируем полный конвой — головной, основной и вспомогательный автомобиль — как единый скоординированный блок, а не несколько отдельных бронирований.",
        "Шофёры, назначенные на VIP-работу, отбираются из наиболее опытного пула и проходят особую проверку для заданий, чувствительных к сдержанности, в дополнение к стандартному лицензированию и проверке биографии, которые проходит каждый водитель Apex. Бронирование начинается с разговора, а не со стандартной формы — мы рекомендуем обращаться за недели вперёд для делегаций или крупных мероприятий, чтобы было время правильно подтвердить маршруты и резервы. Единый контакт Apex напрямую взаимодействует с вашей протокольной командой или командой мероприятия на протяжении всего времени, поэтому инструкции проходят через один канал, а не передаются от водителя к водителю.",
        "Что отличает эту услугу — не один автомобиль, а координация за ним: заранее спланированные маршруты, готовые резервы на случай изменения планов и команда, воспринимающая непредвиденное как рутину, а не как чрезвычайную ситуацию. Детали бронирования сообщаются только напрямую задействованным членам команды, и мы привыкли работать по соглашениям о неразглашении, когда этого требует визит, будь то однодневное бронирование или регулярная договорённость, охватывающая несколько поездок в год.",
      ],
      zh: [
        "VIP专车服务所需的远不止一辆豪华座驾——更需要周密的规划、高度的谨慎,以及一支能够提前预判而非被动应对的团队。Apex为要员、高管及知名贵宾统筹安排安全、私密的专车服务,在客人抵达前即与活动策划方及礼宾团队直接对接,精确到分钟地确认路线、备用车辆及应急时间安排。这类筹备工作通常提前数天甚至数周展开,为每一站之间确定主路线及备用路线。",
        "最常使用此项服务的客户群体正如您所预期——来访要员及其代表团、安全高度依赖精准时间安排的高管、需要低调出行以避免引起关注的知名人士,以及负责将主讲嘉宾从私人飞机护送至舞台的活动组织者,无论目的地是市中心的会议室,还是[棕榈岛](/locations/palm-jumeirah)海滨的盛大晚宴,全程环节均须无缝衔接。",
        "车辆选择依据具体任务而非仅考虑舒适度。[凯迪拉克凯雷德](/fleet/cadillac-escalade)与[路虎揽胜行政版](/fleet/range-rover-autobiography)因其充裕的车内空间、良好的离地间隙及适合协同车队行驶的特性而备受青睐,而当低调程度比车身尺寸更为重要时,则可选择更为低调的轿车车型。对于需要多辆车辆的任务,我们会将整支车队——先导车、主车及支援车——作为一个统一协调单元进行规划,而非分散为多个独立预订。",
        "负责VIP任务的司机均从我们经验最为丰富的团队中挑选,并在所有Apex司机均需通过的标准执照审核与背景调查基础上,额外接受针对高度保密任务的专项审核。预订流程以沟通对话开始,而非标准表单填写——我们建议代表团或大型活动提前数周联系我们,以便有充分时间妥善确认路线及备用方案。全程将由一位固定的Apex联络人直接与您的礼宾团队或活动团队对接,确保指令通过统一渠道传达,而非在司机之间层层转达。",
        "此项服务的独特之处并非单一车辆本身,而是其背后的整体协调能力:提前规划的路线、计划有变时随时待命的备用方案,以及一支将突发状况视为常规应对、而非紧急事件来处理的专业团队。预订细节仅与直接参与的团队成员共享,若来访需要,我们也十分熟悉在保密协议下开展工作,无论是单日预订,还是贯穿全年多次行程的长期合作安排。",
      ],
      fr: [
        "Le transport VIP exige plus qu'une belle voiture — il exige planification, discrétion et une équipe qui anticipe plutôt que de réagir. Apex coordonne un transport sécurisé et privé pour personnalités, cadres et invités de marque, en travaillant directement avec les organisateurs d'événements et les équipes de protocole avant l'arrivée pour confirmer itinéraires, véhicules de secours et minutage de contingence à la minute près. Cette préparation commence généralement des jours ou des semaines à l'avance, en convenant d'un itinéraire principal et d'un itinéraire de secours entre chaque arrêt.",
        "Les clients qui utilisent le plus ce service sont exactement ceux auxquels on s'attendrait — personnalités en visite et leurs délégations, cadres dont la sécurité dépend d'un minutage précis, célébrités devant se déplacer sans attirer l'attention, et organisateurs d'événements responsables d'amener un intervenant principal d'un jet privé à une scène, qu'il s'agisse d'une salle de conseil au centre-ville ou d'un gala en bord de mer à [Palm Jumeirah](/locations/palm-jumeirah), sans la moindre faille dans la chaîne.",
        "Le choix du véhicule est fait en fonction de la mission, pas seulement du confort. Le [Cadillac Escalade](/fleet/cadillac-escalade) et le [Range Rover Autobiography](/fleet/range-rover-autobiography) sont des choix fréquents pour leur espace intérieur, leur garde au sol et leur capacité à circuler en convois coordonnés, tandis qu'une berline plus discrète reste disponible lorsque la discrétion prime sur la taille. Pour les missions nécessitant plus d'un véhicule, nous planifions le convoi complet — véhicule de tête, véhicule principal et véhicule de soutien — comme une unité coordonnée unique plutôt que plusieurs réservations séparées.",
        "Les chauffeurs affectés au travail VIP sont issus de notre vivier le plus expérimenté et spécifiquement vérifiés pour les missions sensibles à la discrétion, en plus des vérifications standard de permis et d'antécédents que détient chaque chauffeur Apex. La réservation commence par une conversation plutôt qu'un formulaire standard — nous recommandons de nous contacter des semaines à l'avance pour les délégations ou événements majeurs, afin d'avoir le temps de confirmer correctement itinéraires et solutions de secours. Un contact Apex unique assure la liaison directe avec votre équipe de protocole ou d'événement tout au long, afin que les instructions passent par un seul canal plutôt que d'être relayées de chauffeur en chauffeur.",
        "Ce qui distingue ce service, ce n'est pas un véhicule unique — c'est la coordination qui se cache derrière : itinéraires planifiés à l'avance, solutions de secours prêtes en cas de changement de plans, et une équipe qui traite l'imprévu comme une routine plutôt que comme une urgence. Les détails d'une réservation ne sont partagés qu'avec les membres de l'équipe directement concernés, et nous avons l'habitude de travailler sous accord de confidentialité lorsqu'une visite l'exige, qu'il s'agisse d'une réservation d'une journée ou d'un arrangement récurrent s'étendant sur plusieurs trajets par an.",
      ],
      de: [
        "VIP-Transport erfordert mehr als nur ein schönes Auto — er erfordert Planung, Diskretion und ein Team, das vorausdenkt statt zu reagieren. Apex koordiniert sicheren, privaten Transport für Würdenträger, Führungskräfte und hochrangige Gäste und arbeitet vor der Ankunft direkt mit Eventplanern und Protokollteams zusammen, um Routen, Ersatzfahrzeuge und Ausweichzeitpläne auf die Minute genau zu bestätigen. Diese Vorbereitung beginnt meist Tage oder Wochen im Voraus, mit der Abstimmung einer Haupt- und einer Ausweichroute zwischen jedem Halt.",
        "Die Kunden, die diesen Service am häufigsten nutzen, sind genau die, die man erwarten würde — zu Besuch weilende Würdenträger und ihre Delegationen, Führungskräfte, deren Sicherheit von präzisem Timing abhängt, Prominente, die sich unauffällig bewegen müssen, und Eventorganisatoren, die einen Hauptredner von einem Privatjet zu einer Bühne bringen müssen — sei es ein Sitzungssaal in der Innenstadt oder eine Strand-Gala in [Palm Jumeirah](/locations/palm-jumeirah) — ohne eine einzige Lücke in der Kette.",
        "Die Fahrzeugauswahl richtet sich nach dem Einsatz, nicht nur nach dem Komfort. Der [Cadillac Escalade](/fleet/cadillac-escalade) und der [Range Rover Autobiography](/fleet/range-rover-autobiography) sind wegen ihres Innenraums, ihrer Bodenfreiheit und ihrer Fähigkeit, in koordinierten Kolonnen zu fahren, häufige Wahl, während eine unauffälligere Limousine dort verfügbar bleibt, wo Diskretion wichtiger ist als Größe. Für Einsätze, die mehr als ein Fahrzeug erfordern, planen wir die gesamte Kolonne — Führungs-, Haupt- und Begleitfahrzeug — als eine einzige koordinierte Einheit statt mehrerer separater Buchungen.",
        "Chauffeure für VIP-Einsätze werden aus unserem erfahrensten Pool ausgewählt und speziell für diskretionssensible Einsätze überprüft, zusätzlich zur Standardlizenzierung und Hintergrundüberprüfung, die jeder Apex-Fahrer besitzt. Die Buchung beginnt mit einem Gespräch statt einem Standardformular — wir empfehlen, sich für Delegationen oder große Veranstaltungen Wochen im Voraus zu melden, damit genug Zeit bleibt, Routen und Ausweichpläne ordentlich zu bestätigen. Ein einziger Apex-Kontakt steht durchgehend in direktem Kontakt mit Ihrem Protokoll- oder Eventteam, sodass Anweisungen über einen Kanal laufen, statt von Fahrer zu Fahrer weitergegeben zu werden.",
        "Was diesen Service auszeichnet, ist nicht ein einzelnes Fahrzeug — es ist die Koordination dahinter: im Voraus geplante Routen, bereite Ausweichpläne bei Planänderungen und ein Team, das das Unerwartete als Routine statt als Notfall behandelt. Buchungsdetails werden nur mit den direkt beteiligten Teammitgliedern geteilt, und wir sind es gewohnt, unter Vertraulichkeitsvereinbarungen zu arbeiten, wenn ein Besuch dies erfordert — sei es eine eintägige Buchung oder eine wiederkehrende Vereinbarung über mehrere Fahrten im Jahr.",
      ],
    },
    ratingMetric: {
      value: "150+",
      label: {
        en: "VIP Transfers",
        ar: "عمليات نقل لكبار الشخصيات",
        ru: "VIP-трансферов",
        zh: "VIP接送次数",
        fr: "Transferts VIP",
        de: "VIP-Transfers",
      },
    },
    benefits: {
      en: [
        "Advance route and timing coordination for every booking",
        "Security-conscious vehicle options like the Escalade and Range Rover",
        "Direct coordination with protocol officers and event teams",
        "Backup vehicles kept on standby for high-profile bookings",
        "Strict discretion and confidentiality on every assignment",
        "Coordinated multi-vehicle convoy planning handled as one unit",
      ],
      ar: [
        "تنسيق مسبق للمسار والتوقيت في كل حجز",
        "خيارات سيارات تراعي الجانب الأمني مثل إسكاليد ورينج روفر",
        "تنسيق مباشر مع مسؤولي البروتوكول وفرق الفعاليات",
        "سيارات احتياطية جاهزة للحجوزات الخاصة بكبار الشخصيات",
        "تكتم وسرية صارمة في كل مهمة",
        "تخطيط منسق لموكب متعدد السيارات يُدار كوحدة واحدة",
      ],
      ru: [
        "Заблаговременная координация маршрута и тайминга для каждого бронирования",
        "Учитывающие безопасность варианты автомобилей, такие как Escalade и Range Rover",
        "Прямая координация с протокольными офицерами и командами мероприятий",
        "Резервные автомобили наготове для высокопоставленных бронирований",
        "Строгая сдержанность и конфиденциальность в каждом задании",
        "Скоординированное планирование конвоя из нескольких автомобилей как единого целого",
      ],
      zh: [
        "每次预订均提前统筹路线与时间安排",
        "提供凯雷德、路虎揽胜等注重安全性的车型选择",
        "与礼宾官员及活动团队直接协调对接",
        "为高规格预订随时备有后备车辆",
        "每项任务均严格保密、谨慎行事",
        "多车协同车队规划作为统一整体进行统筹管理",
      ],
      fr: [
        "Coordination anticipée des itinéraires et du minutage pour chaque réservation",
        "Options de véhicules pensées pour la sécurité, comme l'Escalade et le Range Rover",
        "Coordination directe avec les officiers de protocole et équipes d'événement",
        "Véhicules de secours maintenus en attente pour les réservations de marque",
        "Discrétion et confidentialité strictes pour chaque mission",
        "Planification de convoi multi-véhicules coordonnée comme une seule unité",
      ],
      de: [
        "Vorausschauende Routen- und Zeitplanabstimmung für jede Buchung",
        "Sicherheitsbewusste Fahrzeugoptionen wie der Escalade und der Range Rover",
        "Direkte Koordination mit Protokollbeauftragten und Eventteams",
        "Ersatzfahrzeuge in Bereitschaft für hochrangige Buchungen",
        "Strikte Diskretion und Vertraulichkeit bei jedem Einsatz",
        "Koordinierte Mehrfahrzeug-Kolonnenplanung als eine Einheit gehandhabt",
      ],
    },
    whyChoose: {
      en: [
        "Genuine experience coordinating multi-vehicle VIP movements at scale",
        "Chauffeurs specifically vetted and briefed for high-profile, discretion-sensitive assignments",
        "Flexible, real-time route adjustments if plans shift at the last minute",
        "A single point of contact for planners and protocol teams throughout",
        "Primary and backup routes planned well in advance for every booking",
        "Convoy coordination handled as one managed unit, not a set of separate bookings",
      ],
      ar: [
        "خبرة حقيقية في تنسيق تحركات كبار الشخصيات متعددة السيارات على نطاق واسع",
        "سائقون خضعوا لفحص وإحاطة خاصين بالمهام الحساسة للتكتم",
        "تعديلات مرنة وفورية للمسار إذا تغيرت الخطط في اللحظة الأخيرة",
        "نقطة اتصال واحدة للمنظمين وفرق البروتوكول طوال الوقت",
        "مسارات رئيسية واحتياطية مخطط لها مسبقًا في كل حجز",
        "تنسيق الموكب يُدار كوحدة واحدة، وليس كمجموعة حجوزات منفصلة",
      ],
      ru: [
        "Реальный опыт координации масштабных VIP-перемещений с несколькими автомобилями",
        "Шофёры, прошедшие особую проверку и инструктаж для заданий, чувствительных к сдержанности",
        "Гибкая корректировка маршрута в реальном времени при изменении планов в последний момент",
        "Единая точка контакта для организаторов и протокольных команд на всём протяжении",
        "Основной и резервный маршруты, спланированные заблаговременно для каждого бронирования",
        "Координация конвоя как единого управляемого целого, а не набора отдельных бронирований",
      ],
      zh: [
        "在大规模多车VIP调度方面拥有真实丰富的经验",
        "司机均经过专项审核及情况说明,专门应对高规格、高保密要求的任务",
        "若计划临时有变,可灵活进行实时路线调整",
        "全程为策划方及礼宾团队提供统一联系窗口",
        "每次预订均提前周密规划主路线及备用路线",
        "车队协调作为统一管理单元进行,而非分散的独立预订",
      ],
      fr: [
        "Une expérience réelle dans la coordination de mouvements VIP multi-véhicules à grande échelle",
        "Des chauffeurs spécifiquement vérifiés et briefés pour les missions sensibles à la discrétion",
        "Des ajustements d'itinéraire flexibles en temps réel en cas de changement de dernière minute",
        "Un point de contact unique pour les organisateurs et équipes de protocole tout au long",
        "Itinéraires principaux et de secours planifiés bien à l'avance pour chaque réservation",
        "Coordination de convoi gérée comme une seule unité, et non comme un ensemble de réservations séparées",
      ],
      de: [
        "Echte Erfahrung in der Koordination groß angelegter VIP-Bewegungen mit mehreren Fahrzeugen",
        "Chauffeure, die speziell für hochrangige, diskretionssensible Einsätze überprüft und eingewiesen werden",
        "Flexible Echtzeit-Routenanpassungen bei kurzfristigen Planänderungen",
        "Ein einziger Ansprechpartner für Planer und Protokollteams während des gesamten Ablaufs",
        "Haupt- und Ausweichrouten, die für jede Buchung weit im Voraus geplant werden",
        "Kolonnenkoordination als eine verwaltete Einheit statt als mehrere separate Buchungen",
      ],
    },
    faqs: [
      {
        question: {
          en: "Can you coordinate transport for a delegation or group?",
          ar: "هل يمكنكم تنسيق النقل لوفد أو مجموعة؟",
          ru: "Можете ли вы координировать транспорт для делегации или группы?",
          zh: "贵公司能否为代表团或团体统筹安排用车?",
          fr: "Pouvez-vous coordonner le transport pour une délégation ou un groupe?",
          de: "Können Sie den Transport für eine Delegation oder Gruppe koordinieren?",
        },
        answer: {
          en: "Yes, we regularly coordinate multi-vehicle movements for delegations, with a lead point of contact for planners.",
          ar: "نعم، ننسق بانتظام تحركات متعددة السيارات للوفود، مع جهة اتصال رئيسية للمنظمين.",
          ru: "Да, мы регулярно координируем перемещения нескольких автомобилей для делегаций, с ведущей точкой контакта для организаторов.",
          zh: "可以,我们经常为代表团统筹多车调度,并为策划方指定一位主要联络人。",
          fr: "Oui, nous coordonnons régulièrement des mouvements multi-véhicules pour des délégations, avec un contact principal pour les organisateurs.",
          de: "Ja, wir koordinieren regelmäßig Mehrfahrzeugbewegungen für Delegationen, mit einem federführenden Ansprechpartner für Planer.",
        },
      },
      {
        question: {
          en: "Do you provide security-trained chauffeurs?",
          ar: "هل تقدمون سائقين مدرَّبين أمنيًا؟",
          ru: "Предоставляете ли вы шофёров с подготовкой по безопасности?",
          zh: "贵公司是否提供接受过安保培训的司机?",
          fr: "Proposez-vous des chauffeurs formés à la sécurité?",
          de: "Bieten Sie sicherheitsgeschulte Chauffeure an?",
        },
        answer: {
          en: "Our chauffeurs are vetted and trained for high-profile, discretion-sensitive assignments.",
          ar: "يخضع سائقونا لفحص وتدريب خاصين بالمهام الحساسة للتكتم وكبار الشخصيات.",
          ru: "Наши шофёры проходят проверку и обучение для заданий, требующих особой сдержанности.",
          zh: "我们的司机均经过审核及专项培训,能够胜任高规格、高保密要求的任务。",
          fr: "Nos chauffeurs sont vérifiés et formés pour les missions sensibles à la discrétion.",
          de: "Unsere Chauffeure werden für hochrangige, diskretionssensible Einsätze überprüft und geschult.",
        },
      },
      {
        question: {
          en: "Can routes be adjusted last minute?",
          ar: "هل يمكن تعديل المسارات في اللحظة الأخيرة؟",
          ru: "Можно ли скорректировать маршруты в последний момент?",
          zh: "路线是否可以临时调整?",
          fr: "Les itinéraires peuvent-ils être modifiés à la dernière minute?",
          de: "Können Routen kurzfristig angepasst werden?",
        },
        answer: {
          en: "Yes, we plan primary and backup routes in advance and can adjust in real time if needed.",
          ar: "نعم، نخطط للمسارات الرئيسية والاحتياطية مسبقًا ويمكننا التعديل فوريًا عند الحاجة.",
          ru: "Да, мы заранее планируем основные и резервные маршруты и можем скорректировать их в реальном времени при необходимости.",
          zh: "可以,我们会提前规划主路线及备用路线,并可在需要时进行实时调整。",
          fr: "Oui, nous planifions les itinéraires principaux et de secours à l'avance et pouvons les ajuster en temps réel si nécessaire.",
          de: "Ja, wir planen Haupt- und Ausweichrouten im Voraus und können sie bei Bedarf in Echtzeit anpassen.",
        },
      },
      {
        question: {
          en: "How far ahead should VIP transportation be booked?",
          ar: "قبل كم من الوقت ينبغي حجز نقل كبار الشخصيات؟",
          ru: "За сколько времени нужно бронировать VIP-транспорт?",
          zh: "VIP专车服务应提前多久预订?",
          fr: "Combien de temps à l'avance faut-il réserver le transport VIP?",
          de: "Wie weit im Voraus sollte VIP-Transport gebucht werden?",
        },
        answer: {
          en: "We recommend booking as early as possible for VIP and delegation transport, to allow full route and timing coordination.",
          ar: "نوصي بالحجز في أقرب وقت ممكن لنقل كبار الشخصيات والوفود، لإتاحة وقت كافٍ لتنسيق المسار والتوقيت الكامل.",
          ru: "Мы рекомендуем бронировать как можно раньше для VIP-транспорта и делегаций, чтобы обеспечить полную координацию маршрута и тайминга.",
          zh: "我们建议尽早预订VIP及代表团用车服务,以便充分统筹路线与时间安排。",
          fr: "Nous recommandons de réserver le plus tôt possible pour le transport VIP et de délégation, afin de permettre une coordination complète des itinéraires et du minutage.",
          de: "Wir empfehlen, VIP- und Delegationstransport so früh wie möglich zu buchen, um eine vollständige Routen- und Zeitplankoordination zu ermöglichen.",
        },
      },
      {
        question: {
          en: "Can you arrange a full convoy of vehicles for a single principal?",
          ar: "هل يمكنكم ترتيب موكب كامل من السيارات لشخصية رئيسية واحدة؟",
          ru: "Можете ли вы организовать полный конвой автомобилей для одного главного лица?",
          zh: "贵公司能否为单一主宾安排整支车队?",
          fr: "Pouvez-vous organiser un convoi complet de véhicules pour une seule personnalité?",
          de: "Können Sie einen vollständigen Fahrzeugkonvoi für eine einzelne Hauptperson organisieren?",
        },
        answer: {
          en: "Yes, we plan lead, principal, and support vehicles as one coordinated convoy rather than separate individual bookings.",
          ar: "نعم، نخطط لسيارة القيادة والسيارة الرئيسية وسيارة الدعم كموكب واحد منسق بدلاً من حجوزات فردية منفصلة.",
          ru: "Да, мы планируем головной, основной и вспомогательный автомобили как единый скоординированный конвой, а не как отдельные бронирования.",
          zh: "可以,我们会将先导车、主车及支援车作为一支统一协调的车队来规划,而非分散为独立预订。",
          fr: "Oui, nous planifions les véhicules de tête, principal et de soutien comme un convoi unique coordonné plutôt que des réservations individuelles séparées.",
          de: "Ja, wir planen Führungs-, Haupt- und Begleitfahrzeuge als eine koordinierte Kolonne statt als separate Einzelbuchungen.",
        },
      },
      {
        question: {
          en: "Who do our planners speak to on the day of the event?",
          ar: "مع من يتحدث منظمونا في يوم الفعالية؟",
          ru: "С кем общаются наши организаторы в день мероприятия?",
          zh: "活动当天,我方策划人员应与谁对接沟通?",
          fr: "À qui nos organisateurs s'adressent-ils le jour de l'événement?",
          de: "Mit wem sprechen unsere Planer am Veranstaltungstag?",
        },
        answer: {
          en: "A single dedicated Apex contact liaises directly with your protocol or event team, so instructions run through one channel throughout.",
          ar: "تتواصل جهة اتصال واحدة مخصصة من Apex مباشرة مع فريق البروتوكول أو الفعالية الخاص بكم، بحيث تمر التعليمات عبر قناة واحدة طوال الوقت.",
          ru: "Единый выделенный контакт Apex напрямую взаимодействует с вашей протокольной командой или командой мероприятия, поэтому инструкции проходят через один канал на всём протяжении.",
          zh: "将由一位专属Apex联络人全程直接对接您的礼宾团队或活动团队,确保指令始终通过统一渠道传达。",
          fr: "Un contact Apex dédié unique assure la liaison directe avec votre équipe de protocole ou d'événement, afin que les instructions passent par un seul canal tout au long.",
          de: "Ein einziger fester Apex-Kontakt steht in direktem Kontakt mit Ihrem Protokoll- oder Eventteam, sodass Anweisungen durchgehend über einen Kanal laufen.",
        },
      },
      {
        question: {
          en: "Can you handle recurring VIP transport for the same principal over multiple visits?",
          ar: "هل يمكنكم التعامل مع نقل متكرر لكبار الشخصيات لنفس الشخصية عبر زيارات متعددة؟",
          ru: "Можете ли вы организовать регулярный VIP-транспорт для одного и того же лица в течение нескольких визитов?",
          zh: "贵公司能否为同一位主宾的多次到访提供持续性VIP用车安排?",
          fr: "Pouvez-vous gérer un transport VIP récurrent pour la même personnalité sur plusieurs visites?",
          de: "Können Sie wiederkehrenden VIP-Transport für dieselbe Hauptperson über mehrere Besuche hinweg abwickeln?",
        },
        answer: {
          en: "Yes, we can retain the same vetted chauffeurs and refine routing over repeat visits, so familiarity builds with each booking rather than starting fresh each time.",
          ar: "نعم، يمكننا الاحتفاظ بالسائقين المعتمدين أنفسهم وتحسين المسارات عبر الزيارات المتكررة، بحيث تتراكم الإلفة مع كل حجز بدلاً من البدء من جديد في كل مرة.",
          ru: "Да, мы можем сохранить тех же проверенных шофёров и совершенствовать маршруты при повторных визитах, так что знакомство накапливается с каждым бронированием, а не начинается заново каждый раз.",
          zh: "可以,我们能够在多次到访中安排同一批经审核的司机,并持续优化路线安排,使熟悉度随每次预订不断累积,而非每次都从零开始。",
          fr: "Oui, nous pouvons conserver les mêmes chauffeurs vérifiés et affiner les itinéraires au fil des visites répétées, afin que la familiarité se construise à chaque réservation plutôt que de repartir de zéro à chaque fois.",
          de: "Ja, wir können dieselben geprüften Chauffeure beibehalten und die Routenführung bei wiederholten Besuchen verfeinern, sodass sich mit jeder Buchung Vertrautheit aufbaut, statt jedes Mal von vorn zu beginnen.",
        },
      },
    ],
  },
  {
    slug: "event-transportation",
    name: {
      en: "Event Transportation",
      ar: "نقل الفعاليات",
      ru: "Транспорт для мероприятий",
      zh: "活动用车服务",
      fr: "Transport Événementiel",
      de: "Veranstaltungstransport",
    },
    tags: {
      en: ["Fleet Coordination", "Guest Logistics", "On-Time Arrival"],
      ar: ["تنسيق الأسطول", "لوجستيات الضيوف", "وصول في الموعد"],
      ru: ["Координация автопарка", "Логистика гостей", "Прибытие вовремя"],
      zh: ["车队统筹", "宾客接送调度", "准点抵达"],
      fr: ["Coordination de flotte", "Logistique des invités", "Arrivée ponctuelle"],
      de: ["Flottenkoordination", "Gästelogistik", "Pünktliche Ankunft"],
    },
    image: {
      src: "/images/services/event-transportation-fleet-lineup.webp",
      alt: {
        en: "Three Apex Limo chauffeurs standing beside a Mercedes S-Class, BMW, and Cadillac Escalade outside a Dubai hotel, ready for event transportation",
        ar: "ثلاثة سائقين من Apex Limo يقفون بجانب مرسيدس S-Class وBMW وكاديلاك إسكاليد خارج فندق في دبي، جاهزون لتنفيذ نقل فعالية",
        ru: "Три шофёра Apex Limo стоят рядом с Mercedes S-Class, BMW и Cadillac Escalade у отеля в Дубае, готовые к транспортному обслуживанию мероприятия",
        zh: "三位Apex Limo司机站在迪拜某酒店外的奔驰S级、宝马及凯迪拉克凯雷德旁,准备执行活动用车任务",
        fr: "Trois chauffeurs Apex Limo se tenant à côté d'une Mercedes Classe S, d'une BMW et d'un Cadillac Escalade devant un hôtel de Dubaï, prêts pour un transport événementiel",
        de: "Drei Apex Limo Chauffeure stehen neben einer Mercedes S-Klasse, einem BMW und einem Cadillac Escalade vor einem Hotel in Dubai, bereit für einen Veranstaltungstransport",
      },
    },
    tagline: {
      en: "One fleet plan, no bottlenecks",
      ar: "خطة أسطول واحدة، دون اختناقات",
      ru: "Единый план автопарка, без заторов",
      zh: "统一车队方案,杜绝拥堵瓶颈",
      fr: "Un seul plan de flotte, aucun goulot d'étranglement",
      de: "Ein Flottenplan, keine Engpässe",
    },
    heroSubtitle: {
      en: "Coordinated fleets for conferences, galas, and large-scale corporate events.",
      ar: "أساطيل منسقة للمؤتمرات وحفلات الاستقبال والفعاليات المؤسسية واسعة النطاق.",
      ru: "Скоординированные автопарки для конференций, гала-приёмов и масштабных корпоративных мероприятий.",
      zh: "为会议、晚宴及大型企业活动提供统一调度的车队服务。",
      fr: "Flottes coordonnées pour conférences, galas et événements corporatifs de grande envergure.",
      de: "Koordinierte Flotten für Konferenzen, Galas und großangelegte Firmenveranstaltungen.",
    },
    shortDescription: {
      en: "Multi-vehicle fleet coordination for conferences, galas, and corporate events of any size.",
      ar: "تنسيق أسطول متعدد السيارات للمؤتمرات وحفلات الاستقبال والفعاليات المؤسسية بجميع أحجامها.",
      ru: "Координация автопарка из нескольких автомобилей для конференций, гала-приёмов и корпоративных мероприятий любого масштаба.",
      zh: "为各类规模的会议、晚宴及企业活动提供多车统筹协调服务。",
      fr: "Coordination de flotte multi-véhicules pour conférences, galas et événements corporatifs de toute taille.",
      de: "Koordination mehrerer Fahrzeuge für Konferenzen, Galas und Firmenveranstaltungen jeder Größe.",
    },
    longDescription: {
      en: [
        "Moving large groups of guests to and from an event on schedule takes more coordination than a single booking — it takes a fleet plan. Apex manages event transportation for conferences, galas, product launches, and corporate functions, coordinating multiple vehicles against a shared timeline so guests move smoothly without bottlenecks at pickup or drop-off.",
        "We work with your event planner or venue team ahead of time to map arrival waves, staging areas, and driver briefings, then run the day with a dedicated on-site point of contact. Every driver involved receives the same information — venue access points, drop-off sequencing, and timing windows — so the fleet behaves as one coordinated operation rather than a set of independent bookings that happen to arrive around the same time.",
        "This service covers conferences with staggered arrivals, product launches where a coordinated fleet is part of the presentation itself, and galas at venues from DIFC to [Downtown Dubai](/locations/downtown-dubai). Fleet composition follows your guest list: executive sedans suit VIP guests and speakers, [Mercedes V-Class](/fleet/mercedes-v-class-v300-v250) vans handle general guest transport efficiently, and for flagship moments a Rolls-Royce can be worked into the arrival sequence as a deliberate visual moment.",
        "Chauffeurs on event bookings are briefed specifically on that day's schedule before it begins — pickup times, venue access restrictions, and where to stage between waves of guests. On larger events, a dedicated on-site Apex coordinator manages the fleet in real time, adjusting for late arrivals or a running-behind programme without the venue team needing to intervene directly with individual drivers. We recommend three to five days' notice for smaller functions and two to three weeks for large-scale events needing multiple vehicles and detailed staging.",
        "Multi-day conferences add a further layer worth planning for early — consistent transport between hotel and venue across several mornings, and transfers for speakers arriving on different days. Rather than treating each day as a new booking, we build a standing schedule for the full event window, much like a standing [Corporate Chauffeur Service](/services/corporate-chauffeur) account, and a headline guest needing extra discretion is easily paired with our [VIP Transportation](/services/vip-transportation) service for that single arrival.",
      ],
      ar: [
        "نقل مجموعات كبيرة من الضيوف من وإلى فعالية ما في الموعد المحدد يتطلب تنسيقًا أكبر من حجز واحد - إنه يتطلب خطة أسطول. تدير Apex نقل الفعاليات للمؤتمرات وحفلات الاستقبال وإطلاق المنتجات والوظائف المؤسسية، منسقةً عدة سيارات وفق جدول زمني مشترك بحيث يتحرك الضيوف بسلاسة دون اختناقات عند الاستقبال أو التوصيل.",
        "نعمل مع منظم الفعالية أو فريق المكان لديكم مسبقًا لرسم موجات الوصول ومناطق التجمع وإحاطات السائقين، ثم ندير اليوم بجهة اتصال ميدانية مخصصة. يتلقى كل سائق معني المعلومات ذاتها - نقاط الوصول إلى المكان، وترتيب التوصيل، ونوافذ التوقيت - بحيث يتصرف الأسطول كعملية واحدة منسقة بدلاً من مجموعة حجوزات مستقلة يصادف وصولها في الوقت ذاته تقريبًا.",
        "تغطي هذه الخدمة المؤتمرات ذات الوصول المتدرج، وإطلاق المنتجات حيث يكون الأسطول المنسق جزءًا من العرض نفسه، وحفلات الاستقبال في أماكن من مركز دبي المالي العالمي إلى [وسط مدينة دبي](/locations/downtown-dubai). يتبع تشكيل الأسطول قائمة ضيوفكم: تناسب السيدان التنفيذية ضيوف كبار الشخصيات والمتحدثين، وتتولى حافلات [مرسيدس V-Class](/fleet/mercedes-v-class-v300-v250) نقل الضيوف العام بكفاءة، وللحظات الرائدة يمكن دمج رولز رويس ضمن تسلسل الوصول كلحظة بصرية مقصودة.",
        "يتلقى السائقون في حجوزات الفعاليات إحاطة خاصة بجدول ذلك اليوم قبل بدايته - أوقات الاستقبال وقيود الوصول إلى المكان ومكان التجمع بين موجات الضيوف. في الفعاليات الأكبر، يدير منسق ميداني مخصص من Apex الأسطول لحظة بلحظة، متكيفًا مع الوصول المتأخر أو البرنامج المتأخر عن موعده دون الحاجة لتدخل فريق المكان مباشرة مع السائقين الأفراد. نوصي بإشعار مسبق من ثلاثة إلى خمسة أيام للفعاليات الأصغر، وأسبوعين إلى ثلاثة أسابيع للفعاليات واسعة النطاق التي تحتاج سيارات متعددة وتنظيمًا تفصيليًا.",
        "تضيف المؤتمرات متعددة الأيام طبقة إضافية تستحق التخطيط المبكر لها - نقل ثابت بين الفندق والمكان عبر عدة صباحات، ونقل للمتحدثين الواصلين في أيام مختلفة. بدلاً من التعامل مع كل يوم كحجز جديد، نبني جدولًا ثابتًا لكامل فترة الفعالية، تمامًا مثل حساب [خدمة سائق الشركات](/services/corporate-chauffeur) الدائم، ويمكن بسهولة إقران ضيف رئيسي يحتاج تكتمًا إضافيًا بخدمة [نقل كبار الشخصيات](/services/vip-transportation) لديكم لذلك الوصول الواحد.",
      ],
      ru: [
        "Перемещение больших групп гостей на мероприятие и обратно по графику требует большей координации, чем одно бронирование, — требуется план автопарка. Apex управляет транспортным обеспечением мероприятий для конференций, гала-приёмов, презентаций продуктов и корпоративных функций, координируя несколько автомобилей по общему графику, чтобы гости перемещались плавно, без заторов при посадке или высадке.",
        "Мы заранее работаем с вашим организатором мероприятия или командой площадки, чтобы наметить волны прибытия, зоны сбора и инструктажи для водителей, а затем проводим день с выделенной точкой контакта на месте. Каждый задействованный водитель получает одну и ту же информацию — точки доступа на площадку, порядок высадки и временные окна — так что автопарк действует как единая скоординированная операция, а не набор независимых бронирований, которые случайно прибывают примерно в одно время.",
        "Эта услуга охватывает конференции с поэтапными прибытиями, презентации продуктов, где скоординированный автопарк является частью самой презентации, и гала-приёмы на площадках от DIFC до [Downtown Dubai](/locations/downtown-dubai). Состав автопарка следует за списком гостей: представительские седаны подходят для VIP-гостей и докладчиков, микроавтобусы [Mercedes V-Class](/fleet/mercedes-v-class-v300-v250) эффективно справляются с перевозкой обычных гостей, а для знаковых моментов Rolls-Royce можно включить в последовательность прибытия как продуманный визуальный акцент.",
        "Шофёры на бронированиях для мероприятий получают инструктаж именно по графику этого дня перед его началом — время посадки, ограничения доступа на площадку и место сбора между волнами гостей. На более крупных мероприятиях выделенный координатор Apex на месте управляет автопарком в реальном времени, корректируя действия при опоздавших гостях или отстающей от графика программе, без необходимости для команды площадки напрямую вмешиваться в работу отдельных водителей. Мы рекомендуем уведомлять за три-пять дней для небольших мероприятий и за две-три недели для масштабных мероприятий, требующих нескольких автомобилей и детальной организации сбора.",
        "Многодневные конференции добавляют ещё один уровень, который стоит планировать заранее, — постоянный транспорт между отелем и площадкой на протяжении нескольких утр, а также трансферы для докладчиков, прибывающих в разные дни. Вместо того чтобы рассматривать каждый день как новое бронирование, мы выстраиваем постоянный график на весь период мероприятия, во многом подобно постоянному счёту [корпоративного шофёра](/services/corporate-chauffeur), а главного гостя, которому требуется дополнительная сдержанность, легко сочетать с нашей услугой [VIP-транспорта](/services/vip-transportation) для этого отдельного прибытия.",
      ],
      zh: [
        "按计划接送大批宾客往返活动现场,所需的统筹协调远不止一次简单预订——而是需要一整套车队方案。Apex负责统筹会议、晚宴、产品发布会及企业活动的用车事宜,依据统一时间表协调多辆车辆,确保宾客顺畅出行,接送环节均不出现拥堵瓶颈。",
        "我们会提前与您的活动策划方或场地团队协作,规划抵达批次、集结区域及司机情况说明,并在活动当天安排专属现场联络人统筹全程。每位参与司机均会获得完全一致的信息——场地出入口、送客顺序及时间窗口——从而确保整支车队作为统一协调的整体运作,而非恰好在相近时间抵达的一批各自独立的预订。",
        "此项服务适用于分批抵达的会议、需要车队本身作为展示环节一部分的产品发布会,以及从迪拜国际金融中心到[市中心迪拜](/locations/downtown-dubai)等各类场地举办的晚宴活动。车队构成将根据您的宾客名单而定:行政轿车适合VIP宾客及演讲嘉宾,[奔驰V级](/fleet/mercedes-v-class-v300-v250)商务车则可高效承担普通宾客接送任务,而在重要高光时刻,劳斯莱斯也可被特意编排进抵达流程之中,营造视觉焦点。",
        "负责活动预订的司机会在当日活动开始前,收到针对该日程的专项情况说明——包括接送时间、场地出入限制,以及各批次宾客之间的等候位置安排。对于大型活动,Apex会安排专属现场协调员实时统筹车队,灵活应对宾客迟到或活动流程延误等情况,无需场地团队直接介入协调各位司机。我们建议中小型活动至少提前三至五天预订,而涉及多车调度及详细现场部署的大型活动则建议提前两至三周预订。",
        "多日会议还需提前规划另一层安排——连续多日清晨往返酒店与场地的稳定用车,以及分批抵达的演讲嘉宾接送服务。我们不会将每一天视为独立预订,而是为整个活动周期建立一套固定用车安排,与我们的[企业专车服务](/services/corporate-chauffeur)长期账户类似;若有需要额外保密的重要贵宾,也可轻松搭配我们的[VIP专车服务](/services/vip-transportation),专门为其单次抵达提供安排。",
      ],
      fr: [
        "Déplacer de grands groupes d'invités vers et depuis un événement selon un horaire précis exige davantage de coordination qu'une simple réservation — cela exige un plan de flotte. Apex gère le transport événementiel pour conférences, galas, lancements de produits et fonctions corporatives, en coordonnant plusieurs véhicules selon un calendrier partagé afin que les invités se déplacent sans encombre, sans goulots d'étranglement à la prise en charge ou à la dépose.",
        "Nous travaillons à l'avance avec votre organisateur d'événement ou l'équipe du lieu pour cartographier les vagues d'arrivée, les zones de rassemblement et les briefings des chauffeurs, puis gérons la journée avec un point de contact dédié sur place. Chaque chauffeur impliqué reçoit les mêmes informations — points d'accès au lieu, ordre de dépose et créneaux horaires — de sorte que la flotte se comporte comme une opération unique coordonnée plutôt qu'un ensemble de réservations indépendantes qui arrivent par hasard à peu près en même temps.",
        "Ce service couvre les conférences aux arrivées échelonnées, les lancements de produits où une flotte coordonnée fait partie de la présentation elle-même, et les galas dans des lieux allant du DIFC à [Downtown Dubai](/locations/downtown-dubai). La composition de la flotte suit votre liste d'invités : les berlines de direction conviennent aux invités VIP et intervenants, les vans [Mercedes Classe V](/fleet/mercedes-v-class-v300-v250) gèrent efficacement le transport général des invités, et pour les moments phares, une Rolls-Royce peut être intégrée à la séquence d'arrivée comme un moment visuel délibéré.",
        "Les chauffeurs affectés aux réservations d'événements sont briefés spécifiquement sur le programme du jour avant qu'il ne commence — heures de prise en charge, restrictions d'accès au lieu, et où se positionner entre les vagues d'invités. Pour les événements plus importants, un coordinateur Apex dédié sur place gère la flotte en temps réel, s'ajustant aux arrivées tardives ou à un programme en retard sans que l'équipe du lieu n'ait besoin d'intervenir directement auprès des chauffeurs individuels. Nous recommandons un préavis de trois à cinq jours pour les petites fonctions et de deux à trois semaines pour les événements à grande échelle nécessitant plusieurs véhicules et une organisation détaillée.",
        "Les conférences de plusieurs jours ajoutent une couche supplémentaire à planifier tôt — un transport constant entre l'hôtel et le lieu sur plusieurs matinées, et des transferts pour les intervenants arrivant des jours différents. Plutôt que de traiter chaque jour comme une nouvelle réservation, nous construisons un planning permanent pour toute la durée de l'événement, un peu comme un compte [Chauffeur d'Entreprise](/services/corporate-chauffeur) permanent, et un invité vedette nécessitant une discrétion supplémentaire s'associe facilement à notre service de [Transport VIP](/services/vip-transportation) pour cette arrivée unique.",
      ],
      de: [
        "Große Gästegruppen pünktlich zu und von einer Veranstaltung zu bringen, erfordert mehr Koordination als eine einzelne Buchung — es erfordert einen Flottenplan. Apex organisiert den Veranstaltungstransport für Konferenzen, Galas, Produkteinführungen und Firmenveranstaltungen und koordiniert mehrere Fahrzeuge nach einem gemeinsamen Zeitplan, damit sich Gäste reibungslos bewegen, ohne Engpässe bei Abholung oder Absetzung.",
        "Wir arbeiten im Voraus mit Ihrem Eventplaner oder Veranstaltungsteam zusammen, um Ankunftswellen, Sammelbereiche und Fahrerbriefings zu planen, und führen den Tag dann mit einem dedizierten Ansprechpartner vor Ort durch. Jeder beteiligte Fahrer erhält dieselben Informationen — Zugangspunkte zum Veranstaltungsort, Absetzreihenfolge und Zeitfenster — sodass die Flotte als eine koordinierte Operation agiert statt als eine Reihe unabhängiger Buchungen, die zufällig etwa zur gleichen Zeit eintreffen.",
        "Dieser Service deckt Konferenzen mit gestaffelten Ankünften ab, Produkteinführungen, bei denen eine koordinierte Flotte Teil der Präsentation selbst ist, sowie Galas an Orten vom DIFC bis [Downtown Dubai](/locations/downtown-dubai). Die Flottenzusammensetzung folgt Ihrer Gästeliste: Business-Limousinen eignen sich für VIP-Gäste und Redner, [Mercedes V-Klasse](/fleet/mercedes-v-class-v300-v250) Vans übernehmen effizient den allgemeinen Gästetransport, und für Höhepunkte kann ein Rolls-Royce als bewusst gesetzter visueller Moment in die Ankunftssequenz eingebaut werden.",
        "Chauffeure bei Veranstaltungsbuchungen werden vor Beginn speziell zum Tagesablauf gebrieft — Abholzeiten, Zugangsbeschränkungen zum Veranstaltungsort und wo zwischen den Gästewellen gewartet werden soll. Bei größeren Veranstaltungen steuert ein dedizierter Apex-Koordinator vor Ort die Flotte in Echtzeit und passt sich an verspätete Ankünfte oder ein hinter dem Zeitplan liegendes Programm an, ohne dass das Veranstaltungsteam direkt bei einzelnen Fahrern eingreifen muss. Wir empfehlen eine Vorlaufzeit von drei bis fünf Tagen für kleinere Veranstaltungen und zwei bis drei Wochen für großangelegte Events mit mehreren Fahrzeugen und detaillierter Organisation.",
        "Mehrtägige Konferenzen bringen eine weitere Ebene mit sich, die es sich lohnt, frühzeitig zu planen — durchgehenden Transport zwischen Hotel und Veranstaltungsort über mehrere Morgen sowie Transfers für an unterschiedlichen Tagen ankommende Redner. Statt jeden Tag als neue Buchung zu behandeln, erstellen wir einen festen Zeitplan für das gesamte Veranstaltungsfenster, ähnlich einem dauerhaften [Firmenchauffeurservice](/services/corporate-chauffeur)-Konto, und ein Hauptgast, der zusätzliche Diskretion benötigt, lässt sich für diese eine Ankunft leicht mit unserem [VIP-Transport](/services/vip-transportation)-Service kombinieren.",
      ],
    },
    ratingMetric: {
      value: "400+",
      label: {
        en: "Executive Journeys",
        ar: "رحلات تنفيذية",
        ru: "Представительских поездок",
        zh: "高端行程次数",
        fr: "Trajets Exécutifs",
        de: "Executive-Fahrten",
      },
    },
    benefits: {
      en: [
        "Multi-vehicle fleet coordination for large guest lists and long event days",
        "A dedicated on-site point of contact throughout event day",
        "Staggered pickup and drop-off planning built to avoid bottlenecks",
        "Vehicle mix from sedans to vans for any group size",
        "Direct coordination with event planners and venue teams in advance",
        "Distinctive arrival vehicles available for VIP guests and keynote speakers",
      ],
      ar: [
        "تنسيق أسطول متعدد السيارات لقوائم ضيوف كبيرة وأيام فعاليات طويلة",
        "جهة اتصال ميدانية مخصصة طوال يوم الفعالية",
        "تخطيط استقبال وتوصيل متدرج مصمم لتجنب الاختناقات",
        "تشكيلة سيارات من سيدان إلى حافلات لأي حجم مجموعة",
        "تنسيق مباشر مسبق مع منظمي الفعاليات وفرق الأماكن",
        "سيارات وصول مميزة متاحة لضيوف كبار الشخصيات والمتحدثين الرئيسيين",
      ],
      ru: [
        "Координация автопарка из нескольких автомобилей для больших списков гостей и долгих дней мероприятий",
        "Выделенная точка контакта на месте на протяжении всего дня мероприятия",
        "Планирование поэтапной посадки и высадки для предотвращения заторов",
        "Разнообразие автомобилей от седанов до микроавтобусов для любого размера группы",
        "Прямая заблаговременная координация с организаторами мероприятий и командами площадок",
        "Особые автомобили для прибытия VIP-гостей и ключевых докладчиков",
      ],
      zh: [
        "为庞大宾客名单及长时间活动日程提供多车队统筹协调",
        "活动全天提供专属现场联络人",
        "分批错峰接送规划,有效避免拥堵瓶颈",
        "车型配置涵盖轿车至商务车,满足各类团体规模需求",
        "提前与活动策划方及场地团队直接对接协调",
        "为VIP宾客及主讲嘉宾提供独具特色的抵达用车",
      ],
      fr: [
        "Coordination de flotte multi-véhicules pour de longues listes d'invités et des journées d'événement prolongées",
        "Un point de contact dédié sur place tout au long de la journée de l'événement",
        "Planification échelonnée des prises en charge et déposes pour éviter les goulots d'étranglement",
        "Mix de véhicules, de la berline au van, pour tout type de groupe",
        "Coordination directe et anticipée avec les organisateurs d'événements et équipes du lieu",
        "Véhicules d'arrivée distinctifs disponibles pour invités VIP et intervenants principaux",
      ],
      de: [
        "Koordination mehrerer Fahrzeuge für große Gästelisten und lange Veranstaltungstage",
        "Ein dedizierter Ansprechpartner vor Ort während des gesamten Veranstaltungstages",
        "Gestaffelte Abhol- und Absetzplanung zur Vermeidung von Engpässen",
        "Fahrzeugmix von Limousinen bis Vans für jede Gruppengröße",
        "Direkte, vorausschauende Koordination mit Eventplanern und Veranstaltungsteams",
        "Besondere Ankunftsfahrzeuge für VIP-Gäste und Hauptredner verfügbar",
      ],
    },
    whyChoose: {
      en: [
        "Genuine experience running multi-vehicle event logistics for conferences and galas alike",
        "A single team managing the entire transportation plan from first booking to last drop-off",
        "Flexibility to scale the fleet up or down right up until the event date",
        "Punctual, professional chauffeurs individually briefed on your specific event schedule",
        "Fleet plans built around your actual guest list, not a generic fixed package",
        "Real-time coordination on the day if the event's own schedule shifts unexpectedly",
      ],
      ar: [
        "خبرة حقيقية في إدارة لوجستيات فعاليات متعددة السيارات للمؤتمرات وحفلات الاستقبال على حد سواء",
        "فريق واحد يدير خطة النقل بأكملها من الحجز الأول إلى التوصيل الأخير",
        "مرونة في زيادة أو تقليص الأسطول حتى موعد الفعالية ذاته",
        "سائقون ملتزمون بالمواعيد ومحترفون، مُحاطون فرديًا بجدول فعاليتكم المحدد",
        "خطط أسطول مبنية حول قائمة ضيوفكم الفعلية، وليست باقة ثابتة عامة",
        "تنسيق لحظي في يوم الفعالية إذا تغير جدول الفعالية نفسه بشكل غير متوقع",
      ],
      ru: [
        "Реальный опыт организации логистики мероприятий с несколькими автомобилями — от конференций до гала-приёмов",
        "Единая команда, управляющая всем транспортным планом от первого бронирования до последней высадки",
        "Гибкость в увеличении или сокращении автопарка вплоть до даты мероприятия",
        "Пунктуальные, профессиональные шофёры, индивидуально проинструктированные по графику вашего конкретного мероприятия",
        "Планы автопарка, выстроенные вокруг вашего реального списка гостей, а не типового фиксированного пакета",
        "Координация в реальном времени в день мероприятия, если собственный график события неожиданно сдвигается",
      ],
      zh: [
        "拥有统筹会议及晚宴等多车型活动物流的真实丰富经验",
        "由统一团队全程管理整套交通方案,从首次预订直至最后一程送达",
        "车队规模可灵活调整,直至活动当天仍可增减配置",
        "司机准时守信、专业可靠,均针对您的具体活动日程逐一进行专项情况说明",
        "车队方案根据您的实际宾客名单量身规划,而非千篇一律的固定套餐",
        "若活动当日行程临时出现变动,可提供实时协调应对",
      ],
      fr: [
        "Une expérience réelle dans la gestion logistique multi-véhicules pour conférences comme pour galas",
        "Une équipe unique gérant l'ensemble du plan de transport, de la première réservation à la dernière dépose",
        "Une flexibilité pour ajuster la taille de la flotte jusqu'à la date de l'événement",
        "Des chauffeurs ponctuels et professionnels briefés individuellement sur le programme spécifique de votre événement",
        "Des plans de flotte construits autour de votre liste d'invités réelle, et non un forfait générique",
        "Une coordination en temps réel le jour même si le programme de l'événement change de façon inattendue",
      ],
      de: [
        "Echte Erfahrung in der Abwicklung von Mehrfahrzeug-Eventlogistik für Konferenzen ebenso wie für Galas",
        "Ein einziges Team, das den gesamten Transportplan von der ersten Buchung bis zur letzten Absetzung verwaltet",
        "Flexibilität, die Flotte bis zum Veranstaltungstag hoch- oder herunterzuskalieren",
        "Pünktliche, professionelle Chauffeure, individuell zu Ihrem spezifischen Veranstaltungsplan gebrieft",
        "Flottenpläne, die auf Ihrer tatsächlichen Gästeliste basieren, nicht auf einem generischen Festpaket",
        "Echtzeitkoordination am Tag selbst, falls sich der Veranstaltungsplan unerwartet verschiebt",
      ],
    },
    faqs: [
      {
        question: {
          en: "Can you handle transportation for large events?",
          ar: "هل يمكنكم التعامل مع النقل للفعاليات الكبيرة؟",
          ru: "Можете ли вы организовать транспорт для крупных мероприятий?",
          zh: "贵公司能否承接大型活动的用车事宜?",
          fr: "Pouvez-vous gérer le transport pour de grands événements?",
          de: "Können Sie den Transport für große Veranstaltungen übernehmen?",
        },
        answer: {
          en: "Yes, we regularly coordinate multi-vehicle fleets for conferences, galas, and corporate events of varying sizes.",
          ar: "نعم، ننسق بانتظام أساطيل متعددة السيارات للمؤتمرات وحفلات الاستقبال والفعاليات المؤسسية بمختلف أحجامها.",
          ru: "Да, мы регулярно координируем автопарки из нескольких автомобилей для конференций, гала-приёмов и корпоративных мероприятий разного масштаба.",
          zh: "可以,我们经常为不同规模的会议、晚宴及企业活动统筹多车队用车安排。",
          fr: "Oui, nous coordonnons régulièrement des flottes multi-véhicules pour des conférences, galas et événements corporatifs de tailles variées.",
          de: "Ja, wir koordinieren regelmäßig Mehrfahrzeugflotten für Konferenzen, Galas und Firmenveranstaltungen unterschiedlicher Größe.",
        },
      },
      {
        question: {
          en: "Do you provide an on-site coordinator for events?",
          ar: "هل تقدمون منسقًا ميدانيًا للفعاليات؟",
          ru: "Предоставляете ли вы координатора на месте для мероприятий?",
          zh: "贵公司是否为活动提供现场协调员?",
          fr: "Proposez-vous un coordinateur sur place pour les événements?",
          de: "Stellen Sie einen Vor-Ort-Koordinator für Veranstaltungen bereit?",
        },
        answer: {
          en: "Yes, larger event bookings include a dedicated on-site point of contact for the day.",
          ar: "نعم، تتضمن حجوزات الفعاليات الأكبر جهة اتصال ميدانية مخصصة لليوم.",
          ru: "Да, более крупные бронирования мероприятий включают выделенную точку контакта на месте на весь день.",
          zh: "可以,规模较大的活动预订将配备当日专属现场联络人。",
          fr: "Oui, les réservations pour événements plus importants incluent un point de contact dédié sur place pour la journée.",
          de: "Ja, größere Veranstaltungsbuchungen beinhalten einen dedizierten Ansprechpartner vor Ort für den Tag.",
        },
      },
      {
        question: {
          en: "How far in advance should we book event transportation?",
          ar: "قبل كم من الوقت ينبغي حجز نقل الفعاليات؟",
          ru: "За сколько времени следует бронировать транспорт для мероприятия?",
          zh: "活动用车应提前多久预订?",
          fr: "Combien de temps à l'avance devons-nous réserver le transport événementiel?",
          de: "Wie weit im Voraus sollten wir den Veranstaltungstransport buchen?",
        },
        answer: {
          en: "We recommend 3–5 days minimum for planning, and 2–3 weeks for large-scale events with multiple vehicles.",
          ar: "نوصي بثلاثة إلى خمسة أيام كحد أدنى للتخطيط، وأسبوعين إلى ثلاثة أسابيع للفعاليات واسعة النطاق ذات السيارات المتعددة.",
          ru: "Мы рекомендуем минимум 3–5 дней для планирования и 2–3 недели для масштабных мероприятий с несколькими автомобилями.",
          zh: "我们建议至少提前3至5天进行规划,大型多车活动则建议提前2至3周预订。",
          fr: "Nous recommandons un minimum de 3 à 5 jours pour la planification, et de 2 à 3 semaines pour les événements à grande échelle avec plusieurs véhicules.",
          de: "Wir empfehlen mindestens 3–5 Tage für die Planung und 2–3 Wochen für großangelegte Veranstaltungen mit mehreren Fahrzeugen.",
        },
      },
      {
        question: {
          en: "Can you manage staggered guest pickups?",
          ar: "هل يمكنكم إدارة استقبال الضيوف المتدرج؟",
          ru: "Можете ли вы организовать поэтапную посадку гостей?",
          zh: "贵公司能否统筹安排宾客分批接送?",
          fr: "Pouvez-vous gérer des prises en charge échelonnées des invités?",
          de: "Können Sie gestaffelte Gästeabholungen verwalten?",
        },
        answer: {
          en: "Yes, we plan pickup waves in advance with your event team to avoid bottlenecks at the venue.",
          ar: "نعم، نخطط لموجات الاستقبال مسبقًا مع فريق فعاليتكم لتجنب الاختناقات في المكان.",
          ru: "Да, мы заранее планируем волны посадки вместе с вашей командой мероприятия, чтобы избежать заторов на площадке.",
          zh: "可以,我们会提前与您的活动团队共同规划接送批次,避免场地出现拥堵。",
          fr: "Oui, nous planifions les vagues de prise en charge à l'avance avec votre équipe d'événement pour éviter les goulots d'étranglement sur le lieu.",
          de: "Ja, wir planen Abholwellen im Voraus mit Ihrem Eventteam, um Engpässe am Veranstaltungsort zu vermeiden.",
        },
      },
      {
        question: {
          en: "Can you arrange a distinctive vehicle for a keynote speaker or award recipient?",
          ar: "هل يمكنكم ترتيب سيارة مميزة لمتحدث رئيسي أو حائز على جائزة؟",
          ru: "Можете ли вы предоставить особый автомобиль для ключевого докладчика или лауреата премии?",
          zh: "贵公司能否为主讲嘉宾或获奖者安排一辆独具特色的座驾?",
          fr: "Pouvez-vous organiser un véhicule distinctif pour un intervenant principal ou un lauréat?",
          de: "Können Sie ein besonderes Fahrzeug für einen Hauptredner oder Preisträger arrangieren?",
        },
        answer: {
          en: "Yes, we can work a Rolls-Royce or similar vehicle into your arrival sequence as a timed, deliberate moment within the programme.",
          ar: "نعم، يمكننا دمج رولز رويس أو سيارة مماثلة ضمن تسلسل وصولكم كلحظة موقوتة ومقصودة ضمن البرنامج.",
          ru: "Да, мы можем включить Rolls-Royce или аналогичный автомобиль в вашу последовательность прибытия как продуманный, приуроченный по времени момент программы.",
          zh: "可以,我们可将劳斯莱斯或同级车型编排进您的抵达流程之中,作为节目中经过精心安排、卡准时间点的特色环节。",
          fr: "Oui, nous pouvons intégrer une Rolls-Royce ou un véhicule similaire à votre séquence d'arrivée comme un moment délibéré et minuté dans le programme.",
          de: "Ja, wir können einen Rolls-Royce oder ein ähnliches Fahrzeug als zeitlich abgestimmten, bewussten Moment in Ihre Ankunftssequenz einbauen.",
        },
      },
      {
        question: {
          en: "What happens if the event schedule changes on the day?",
          ar: "ماذا يحدث إذا تغير جدول الفعالية في اليوم نفسه؟",
          ru: "Что произойдёт, если график мероприятия изменится в день события?",
          zh: "如果活动日程当天临时发生变动该怎么办?",
          fr: "Que se passe-t-il si le programme de l'événement change le jour même?",
          de: "Was passiert, wenn sich der Veranstaltungsplan am Tag selbst ändert?",
        },
        answer: {
          en: "Your on-site Apex coordinator adjusts the fleet in real time for delays or added guests, so your team doesn't need to manage drivers directly.",
          ar: "يقوم منسق Apex الميداني بتعديل الأسطول لحظيًا لمواجهة التأخير أو الضيوف الإضافيين، بحيث لا يحتاج فريقكم لإدارة السائقين مباشرة.",
          ru: "Ваш координатор Apex на месте корректирует автопарк в реальном времени при задержках или дополнительных гостях, поэтому вашей команде не нужно напрямую управлять водителями.",
          zh: "您的Apex现场协调员将实时调整车队安排,以应对延误或临时增加的宾客,您的团队无需直接管理各位司机。",
          fr: "Votre coordinateur Apex sur place ajuste la flotte en temps réel en cas de retards ou d'invités supplémentaires, afin que votre équipe n'ait pas à gérer les chauffeurs directement.",
          de: "Ihr Apex-Koordinator vor Ort passt die Flotte in Echtzeit bei Verspätungen oder zusätzlichen Gästen an, sodass Ihr Team die Fahrer nicht direkt verwalten muss.",
        },
      },
      {
        question: {
          en: "Can you provide transport across a multi-day conference?",
          ar: "هل يمكنكم توفير النقل عبر مؤتمر متعدد الأيام؟",
          ru: "Можете ли вы обеспечить транспорт на протяжении многодневной конференции?",
          zh: "贵公司能否为多日会议提供全程用车服务?",
          fr: "Pouvez-vous fournir un transport sur toute la durée d'une conférence de plusieurs jours?",
          de: "Können Sie den Transport über eine mehrtägige Konferenz hinweg bereitstellen?",
        },
        answer: {
          en: "Yes, we build a standing fleet schedule for the full event window, covering hotel-to-venue transport and speaker transfers across every day of the conference.",
          ar: "نعم، نبني جدولًا ثابتًا للأسطول لكامل فترة الفعالية، يغطي النقل من الفندق إلى المكان ونقل المتحدثين عبر كل أيام المؤتمر.",
          ru: "Да, мы выстраиваем постоянный график автопарка на весь период мероприятия, охватывающий транспорт от отеля до площадки и трансферы для докладчиков в течение всех дней конференции.",
          zh: "可以,我们会为整个活动周期建立一套固定车队安排,涵盖会议每一天的酒店往返场地用车及演讲嘉宾接送服务。",
          fr: "Oui, nous établissons un planning de flotte permanent pour toute la durée de l'événement, couvrant le transport hôtel-lieu et les transferts d'intervenants chaque jour de la conférence.",
          de: "Ja, wir erstellen einen festen Flottenplan für das gesamte Veranstaltungsfenster, der den Transport zwischen Hotel und Veranstaltungsort sowie Redner-Transfers an jedem Konferenztag abdeckt.",
        },
      },
      {
        question: {
          en: "Do you provide vehicles for product launches and brand activations?",
          ar: "هل توفرون سيارات لإطلاق المنتجات وفعاليات العلامات التجارية؟",
          ru: "Предоставляете ли вы автомобили для запусков продуктов и брендовых активаций?",
          zh: "贵公司是否为产品发布会及品牌推广活动提供用车服务?",
          fr: "Fournissez-vous des véhicules pour les lancements de produits et activations de marque?",
          de: "Stellen Sie Fahrzeuge für Produkteinführungen und Markenaktivierungen bereit?",
        },
        answer: {
          en: "Yes, we can plan a fleet arrival sequence around a product launch's own choreography, timed to complement the presentation rather than compete with it.",
          ar: "نعم، يمكننا تخطيط تسلسل وصول الأسطول حول تنسيق إطلاق المنتج نفسه، بتوقيت يكمل العرض بدلاً من منافسته.",
          ru: "Да, мы можем спланировать последовательность прибытия автопарка вокруг собственной хореографии запуска продукта, приуроченную так, чтобы дополнять презентацию, а не соперничать с ней.",
          zh: "可以,我们能够根据产品发布会自身的节目编排规划车队抵达顺序,精准把握时间节点,与整体展示相辅相成而非喧宾夺主。",
          fr: "Oui, nous pouvons planifier une séquence d'arrivée de flotte autour de la chorégraphie propre au lancement du produit, minutée pour compléter la présentation plutôt que de la concurrencer.",
          de: "Ja, wir können eine Flottenankunftssequenz um die eigene Choreografie einer Produkteinführung herum planen, zeitlich so abgestimmt, dass sie die Präsentation ergänzt statt mit ihr zu konkurrieren.",
        },
      },
    ],
  },
  {
    slug: "wedding-chauffeur",
    name: {
      en: "Wedding Chauffeur Service",
      ar: "خدمة سائق حفلات الزفاف",
      ru: "Свадебный шофёр",
      zh: "婚礼专车服务",
      fr: "Chauffeur de Mariage",
      de: "Hochzeitschauffeurservice",
    },
    tags: {
      en: ["Luxury Fleet", "Wedding Packages", "Professional Service"],
      ar: ["أسطول فاخر", "باقات زفاف", "خدمة احترافية"],
      ru: ["Роскошный автопарк", "Свадебные пакеты", "Профессиональный сервис"],
      zh: ["豪华车队", "婚礼套餐", "专业服务"],
      fr: ["Flotte de luxe", "Formules mariage", "Service professionnel"],
      de: ["Luxusflotte", "Hochzeitspakete", "Professioneller Service"],
    },
    image: {
      src: "/images/services/wedding-chauffeur-cars.webp",
      alt: {
        en: "Two black Mercedes S-Class wedding cars decorated with floral arrangements, with the bride and groom in the background",
        ar: "سيارتا زفاف من مرسيدس S-Class باللون الأسود مزينتان بترتيبات زهور، والعروسان في الخلفية",
        ru: "Два чёрных свадебных автомобиля Mercedes S-Class, украшенных цветочными композициями, с женихом и невестой на заднем плане",
        zh: "两辆装饰有鲜花的黑色奔驰S级婚车,背景中新郎新娘身影可见",
        fr: "Deux voitures de mariage Mercedes Classe S noires décorées de compositions florales, avec les mariés en arrière-plan",
        de: "Zwei schwarze Mercedes S-Klasse Hochzeitsautos, geschmückt mit Blumenarrangements, mit dem Brautpaar im Hintergrund",
      },
    },
    tagline: {
      en: "An entrance worth remembering",
      ar: "دخول يستحق أن يُتذكَّر",
      ru: "Выход, который запомнится",
      zh: "值得铭记的隆重入场",
      fr: "Une entrée mémorable",
      de: "Ein Auftritt, der in Erinnerung bleibt",
    },
    heroSubtitle: {
      en: "Elegant bridal cars and coordinated convoys for a flawless wedding day.",
      ar: "سيارات زفاف أنيقة ومواكب منسقة ليوم زفاف لا تشوبه شائبة.",
      ru: "Элегантные свадебные автомобили и скоординированные кортежи для безупречного свадебного дня.",
      zh: "典雅婚车与统一协调的车队编排,成就完美无瑕的婚礼当天。",
      fr: "Voitures de mariée élégantes et cortèges coordonnés pour un jour de mariage sans faille.",
      de: "Elegante Brautautos und koordinierte Kolonnen für einen makellosen Hochzeitstag.",
    },
    shortDescription: {
      en: "Bridal cars and coordinated wedding convoys, timed precisely with your planner.",
      ar: "سيارات زفاف ومواكب زفاف منسقة، مُوقَّتة بدقة مع منسق حفلكم.",
      ru: "Свадебные автомобили и скоординированные кортежи, точно синхронизированные с вашим организатором.",
      zh: "婚车及统一协调的婚礼车队,与您的婚礼策划师精准配合时间安排。",
      fr: "Voitures de mariée et cortèges de mariage coordonnés, minutés précisément avec votre organisateur.",
      de: "Brautautos und koordinierte Hochzeitskolonnen, präzise mit Ihrem Planer abgestimmt.",
    },
    longDescription: {
      en: [
        "A wedding day runs on a schedule that can't slip, and transportation is often the least forgiving part of it — unlike almost every other part of a wedding, it has zero room for a graceful recovery if it's late. Apex's wedding chauffeur service coordinates bridal cars, guest convoys, and precisely timed arrivals, working directly with your planner to lock in timing down to the minute.",
        "The Rolls-Royce Phantom remains our most requested wedding vehicle, prized for its presence in photographs as much as the ride. For the wedding party, the [Cadillac Escalade](/fleet/cadillac-escalade) or [Mercedes V-Class](/fleet/mercedes-v-class-v300-v250) comfortably keeps a group together rather than splitting them across multiple cars, while guest transport is typically handled with a mixed fleet sized to the guest list, coordinated to arrive at the venue in manageable waves rather than all at once.",
        "Every wedding is different, but the transportation needs tend to fall into recognizable moments: the bridal car itself, timed precisely against the ceremony start; a convoy for the wedding party; guest transport from a hotel block to the venue; and, for many couples, a second vehicle for departure photos or a same-day outfit change. We plan for each of these as part of one coordinated day, not separate bookings.",
        "Chauffeurs assigned to weddings dress in formal attire and are trained specifically in the choreography a wedding requires — holding a car door at exactly the right pace for photographs, timing a departure to a planner's cue rather than a fixed clock, and staying calm if a ceremony runs behind schedule, which happens more often than any couple expects. Red carpet service is available on request. Every booking includes a timing rehearsal with your planner ahead of the day, walking through the schedule minute by minute, so potential conflicts get caught on paper, long before the day itself.",
        "We recommend booking two to three weeks ahead at minimum, and earlier for peak wedding season or if the Rolls-Royce Phantom is part of your plan. We've worked alongside planners and venues across Dubai's most established wedding locations, from beachfront resorts on [Palm Jumeirah](/locations/palm-jumeirah) to hotel ballrooms in [Downtown Dubai](/locations/downtown-dubai), so on the day, the only thing you need to think about is walking down the aisle.",
      ],
      ar: [
        "يسير يوم الزفاف وفق جدول لا يحتمل الانزلاق، وغالبًا ما يكون النقل الجزء الأقل تسامحًا فيه - فعلى عكس كل جزء آخر تقريبًا في الزفاف، لا يترك أي مجال لتعافٍ لبق إذا تأخر. تنسق خدمة سائق حفلات الزفاف لدى Apex سيارات الزفاف ومواكب الضيوف والوصول المُوقَّت بدقة، وتعمل مباشرة مع منسق حفلكم لتثبيت التوقيت حتى الدقيقة.",
        "تبقى رولز رويس فانتوم سيارة الزفاف الأكثر طلبًا لدينا، مُقدَّرة لحضورها في الصور بقدر تقديرها للرحلة نفسها. بالنسبة لموكب العرس، تحافظ [كاديلاك إسكاليد](/fleet/cadillac-escalade) أو [مرسيدس V-Class](/fleet/mercedes-v-class-v300-v250) بشكل مريح على تماسك المجموعة بدلاً من تفريقها عبر عدة سيارات، بينما يُدار نقل الضيوف عادةً بأسطول مختلط بحجم يناسب قائمة الضيوف، مُنسَّق للوصول إلى المكان على شكل موجات يمكن التحكم بها بدلاً من الوصول دفعة واحدة.",
        "كل زفاف مختلف، لكن احتياجات النقل تميل إلى الانحصار في لحظات يمكن تمييزها: سيارة الزفاف نفسها، مُوقَّتة بدقة مع بداية مراسم الزفاف؛ وموكب لحفل العرس؛ ونقل الضيوف من مجموعة غرف فندقية إلى المكان؛ وبالنسبة للعديد من الأزواج، سيارة ثانية لصور المغادرة أو تغيير الزي في اليوم نفسه. نخطط لكل من هذه العناصر كجزء من يوم واحد منسق، وليس كحجوزات منفصلة.",
        "يرتدي السائقون المُكلَّفون بالأعراس زيًا رسميًا ويتلقون تدريبًا خاصًا على التنسيق الحركي الذي يتطلبه الزفاف - فتح باب السيارة بالإيقاع الصحيح تمامًا للصور، وتوقيت المغادرة وفق إشارة منسق الحفل بدلاً من ساعة ثابتة، والبقاء هادئين إذا تأخرت المراسم عن موعدها، وهو أمر يحدث أكثر مما يتوقعه أي زوجين. خدمة السجادة الحمراء متاحة عند الطلب. يتضمن كل حجز بروفة توقيت مع منسق حفلكم قبل اليوم، تمر عبر الجدول دقيقة بدقيقة، بحيث تُكتشف أي تعارضات محتملة على الورق، قبل اليوم نفسه بوقت طويل.",
        "نوصي بالحجز قبل أسبوعين إلى ثلاثة أسابيع كحد أدنى، وأبكر من ذلك في موسم الزفاف الذروة أو إذا كانت رولز رويس فانتوم جزءًا من خطتكم. عملنا جنبًا إلى جنب مع منظمي الحفلات والأماكن عبر أكثر مواقع الزفاف رسوخًا في دبي، من المنتجعات الشاطئية في [نخلة جميرا](/locations/palm-jumeirah) إلى قاعات الفنادق في [وسط مدينة دبي](/locations/downtown-dubai)، بحيث يكون الشيء الوحيد الذي تحتاجون للتفكير فيه في ذلك اليوم هو السير نحو منصة الزفاف.",
      ],
      ru: [
        "Свадебный день следует графику, который не терпит сбоев, и транспорт часто оказывается наименее прощающей его частью — в отличие почти от любой другой части свадьбы, здесь нет права на изящное восстановление, если что-то опаздывает. Услуга свадебного шофёра Apex координирует свадебные автомобили, кортежи гостей и точно приуроченные прибытия, работая напрямую с вашим организатором, чтобы закрепить тайминг с точностью до минуты.",
        "Rolls-Royce Phantom остаётся нашим самым востребованным свадебным автомобилем, ценимым за впечатление на фотографиях не меньше, чем за саму поездку. Для свадебной компании [Cadillac Escalade](/fleet/cadillac-escalade) или [Mercedes V-Class](/fleet/mercedes-v-class-v300-v250) удобно удерживают группу вместе, а не разделяют её по нескольким машинам, в то время как транспорт для гостей обычно обеспечивается смешанным автопарком, размер которого зависит от списка гостей, скоординированным для прибытия на площадку управляемыми волнами, а не всем сразу.",
        "Каждая свадьба уникальна, но транспортные потребности обычно сводятся к узнаваемым моментам: сам свадебный автомобиль, точно приуроченный к началу церемонии; кортеж для свадебной компании; транспорт для гостей от гостиничного блока до площадки; и для многих пар — второй автомобиль для фотографий после отъезда или смены наряда в тот же день. Мы планируем каждый из этих моментов как часть единого скоординированного дня, а не как отдельные бронирования.",
        "Шофёры, назначенные на свадьбы, одеты в официальную форму и обучены именно той хореографии, которую требует свадьба, — держать дверцу автомобиля с точно выверенным темпом для фотографий, приурочивать отъезд к сигналу организатора, а не к фиксированным часам, и сохранять спокойствие, если церемония отстаёт от графика, что случается чаще, чем ожидает любая пара. Услуга красной дорожки доступна по запросу. Каждое бронирование включает репетицию тайминга с вашим организатором до самого дня, проходящую по графику минута за минутой, чтобы потенциальные конфликты были выявлены на бумаге задолго до самого дня.",
        "Мы рекомендуем бронировать минимум за две-три недели, а раньше — в пик свадебного сезона или если Rolls-Royce Phantom является частью вашего плана. Мы работали вместе с организаторами и площадками в самых известных свадебных локациях Дубая, от пляжных курортов на [Palm Jumeirah](/locations/palm-jumeirah) до бальных залов отелей в [Downtown Dubai](/locations/downtown-dubai), так что в сам день вам нужно думать только о том, как пройти к алтарю.",
      ],
      zh: [
        "婚礼当天的行程安排容不得半点延误,而用车环节往往是其中最不容有失的一环——与婚礼中几乎其他任何环节不同,一旦迟到便毫无优雅补救的余地。Apex的婚礼专车服务统筹协调婚车、宾客车队及精准把控的抵达时间,并与您的婚礼策划师直接对接,将时间精确到分钟。",
        "劳斯莱斯幻影始终是我们最受欢迎的婚车之选,不仅因其乘坐体验,更因其在婚礼照片中所呈现的非凡气场而备受青睐。对于婚礼车队而言,[凯迪拉克凯雷德](/fleet/cadillac-escalade)或[奔驰V级](/fleet/mercedes-v-class-v300-v250)可舒适地让整个团队集中同乘一车,而无需分散乘坐多辆车辆;宾客接送则通常采用与宾客名单规模相匹配的混合车队编排,统一协调分批有序抵达现场,而非一拥而至。",
        "每一场婚礼都独具特色,但用车需求通常可归纳为几个清晰环节:与仪式开始时间精确衔接的婚车本身;婚礼车队;从酒店集合点前往场地的宾客用车;以及许多新人还会选择为离场拍摄或当天更换礼服而安排的第二辆用车。我们会将这些环节全部纳入统一协调的婚礼当日方案之中进行规划,而非视为各自独立的预订。",
        "负责婚礼任务的司机身着正式礼服,并接受婚礼所需专项礼仪培训——以恰到好处的节奏为拍摄开启车门、根据策划师的现场指示而非固定时钟来把控离场时间,并在仪式延误时保持从容镇定,而这种延误往往比新人预想的更为常见。红毯服务可应要求提供。每次预订均包含婚礼前与您的策划师进行的时间流程演练,逐分钟梳理当日安排,以便在婚礼当天到来之前,提前在纸面上发现并化解潜在冲突。",
        "我们建议至少提前两至三周预订,若在婚礼旺季或行程中包含劳斯莱斯幻影,则建议更早预订。我们长期与迪拜众多知名婚礼场地的策划团队紧密合作,涵盖从[棕榈岛](/locations/palm-jumeirah)海滨度假村到[市中心迪拜](/locations/downtown-dubai)酒店宴会厅的各类场地,因此在婚礼当天,您唯一需要考虑的,便是从容走过那条属于您的红毯。",
      ],
      fr: [
        "Un jour de mariage suit un horaire qui ne tolère aucun écart, et le transport en est souvent la partie la moins clémente — contrairement à presque toutes les autres facettes d'un mariage, il ne laisse aucune place à un rattrapage élégant en cas de retard. Le service de chauffeur de mariage d'Apex coordonne voitures de mariée, cortèges d'invités et arrivées précisément minutées, en travaillant directement avec votre organisateur pour caler le timing à la minute près.",
        "La Rolls-Royce Phantom demeure notre véhicule de mariage le plus demandé, appréciée autant pour sa présence en photo que pour le trajet lui-même. Pour le cortège nuptial, le [Cadillac Escalade](/fleet/cadillac-escalade) ou le [Mercedes Classe V](/fleet/mercedes-v-class-v300-v250) maintient confortablement un groupe ensemble plutôt que de le répartir entre plusieurs voitures, tandis que le transport des invités est généralement assuré par une flotte mixte dimensionnée selon la liste d'invités, coordonnée pour arriver au lieu par vagues gérables plutôt que toutes en même temps.",
        "Chaque mariage est différent, mais les besoins de transport tendent à se résumer à des moments reconnaissables : la voiture de mariée elle-même, minutée précisément avec le début de la cérémonie ; un cortège pour le cortège nuptial ; le transport des invités depuis un bloc d'hôtel jusqu'au lieu ; et, pour de nombreux couples, un second véhicule pour les photos de départ ou un changement de tenue le jour même. Nous planifions chacun de ces éléments comme faisant partie d'une seule journée coordonnée, et non de réservations séparées.",
        "Les chauffeurs affectés aux mariages portent une tenue formelle et sont formés spécifiquement à la chorégraphie qu'exige un mariage — tenir une portière au rythme exact pour les photos, caler un départ sur le signal de l'organisateur plutôt que sur une horloge fixe, et rester calme si une cérémonie prend du retard, ce qui arrive plus souvent que tout couple ne l'imagine. Le service tapis rouge est disponible sur demande. Chaque réservation inclut une répétition du timing avec votre organisateur avant le jour J, passant en revue le programme minute par minute, afin que les conflits potentiels soient détectés sur le papier, bien avant le jour lui-même.",
        "Nous recommandons de réserver au minimum deux à trois semaines à l'avance, et plus tôt en haute saison des mariages ou si la Rolls-Royce Phantom fait partie de votre plan. Nous avons collaboré avec des organisateurs et des lieux parmi les destinations de mariage les plus reconnues de Dubaï, des complexes en bord de mer à [Palm Jumeirah](/locations/palm-jumeirah) aux salles de bal d'hôtel à [Downtown Dubai](/locations/downtown-dubai), afin que, le jour J, la seule chose à laquelle vous ayez à penser soit de remonter l'allée.",
      ],
      de: [
        "Ein Hochzeitstag folgt einem Zeitplan, der keinen Spielraum lässt, und der Transport ist oft dessen unnachgiebigster Teil — anders als fast jeder andere Teil einer Hochzeit gibt es hier bei Verspätung keinen Raum für eine elegante Rettung. Der Hochzeitschauffeurservice von Apex koordiniert Brautautos, Gästekolonnen und präzise getimte Ankünfte und arbeitet direkt mit Ihrem Planer zusammen, um das Timing auf die Minute festzulegen.",
        "Der Rolls-Royce Phantom bleibt unser meistgefragtes Hochzeitsfahrzeug, geschätzt für seine Präsenz auf Fotos ebenso wie für die Fahrt selbst. Für die Hochzeitsgesellschaft hält der [Cadillac Escalade](/fleet/cadillac-escalade) oder die [Mercedes V-Klasse](/fleet/mercedes-v-class-v300-v250) eine Gruppe bequem zusammen, statt sie auf mehrere Autos zu verteilen, während der Gästetransport typischerweise mit einer gemischten, an die Gästeliste angepassten Flotte abgewickelt wird, koordiniert für eine Ankunft am Veranstaltungsort in überschaubaren Wellen statt auf einmal.",
        "Jede Hochzeit ist anders, aber die Transportbedürfnisse lassen sich meist auf erkennbare Momente reduzieren: das Brautauto selbst, präzise auf den Beginn der Zeremonie abgestimmt; eine Kolonne für die Hochzeitsgesellschaft; Gästetransport von einem Hotelblock zum Veranstaltungsort; und für viele Paare ein zweites Fahrzeug für Abreisefotos oder einen Kleidungswechsel am selben Tag. Wir planen jeden dieser Punkte als Teil eines koordinierten Tages, nicht als separate Buchungen.",
        "Für Hochzeiten eingeteilte Chauffeure tragen formelle Kleidung und werden speziell in der von einer Hochzeit geforderten Choreografie geschult — eine Autotür im exakt richtigen Tempo für Fotos halten, eine Abfahrt auf das Signal eines Planers statt auf eine feste Uhrzeit abstimmen und ruhig bleiben, wenn eine Zeremonie in Verzug gerät, was häufiger vorkommt, als jedes Paar erwartet. Roter-Teppich-Service ist auf Anfrage verfügbar. Jede Buchung beinhaltet eine Zeitplan-Probe mit Ihrem Planer vor dem Tag, bei der der Ablauf Minute für Minute durchgegangen wird, sodass mögliche Konflikte auf dem Papier erkannt werden, lange vor dem eigentlichen Tag.",
        "Wir empfehlen, mindestens zwei bis drei Wochen im Voraus zu buchen, und früher in der Hochsaison für Hochzeiten oder wenn der Rolls-Royce Phantom Teil Ihres Plans ist. Wir haben mit Planern und Veranstaltungsorten an Dubais etabliertesten Hochzeitsorten zusammengearbeitet, von Strandresorts in [Palm Jumeirah](/locations/palm-jumeirah) bis zu Hotel-Ballsälen in [Downtown Dubai](/locations/downtown-dubai), sodass Sie sich am Tag selbst nur noch auf den Gang zum Altar konzentrieren müssen.",
      ],
    },
    ratingMetric: {
      value: "150+",
      label: {
        en: "Happy Clients",
        ar: "عملاء سعداء",
        ru: "Довольных клиентов",
        zh: "满意客户数",
        fr: "Clients Satisfaits",
        de: "Zufriedene Kunden",
      },
    },
    benefits: {
      en: [
        "Timed to the minute in coordination with your planner",
        "Rolls-Royce Phantom and full fleet available",
        "Red carpet service available on request",
        "Convoy coordination for wedding party and guests",
        "A dedicated chauffeur in formal attire",
        "Pre-wedding timing rehearsal included with every booking",
      ],
      ar: [
        "توقيت دقيق إلى الدقيقة بالتنسيق مع منسق حفلكم",
        "رولز رويس فانتوم والأسطول الكامل متاحان",
        "خدمة السجادة الحمراء متاحة عند الطلب",
        "تنسيق الموكب لحفل العرس والضيوف",
        "سائق مخصص يرتدي زيًا رسميًا",
        "بروفة توقيت قبل الزفاف مُضمَّنة مع كل حجز",
      ],
      ru: [
        "Точный тайминг с точностью до минуты в координации с вашим организатором",
        "Доступны Rolls-Royce Phantom и весь автопарк",
        "Услуга красной дорожки по запросу",
        "Координация кортежа для свадебной компании и гостей",
        "Выделенный шофёр в официальной форме",
        "Репетиция тайминга перед свадьбой включена в каждое бронирование",
      ],
      zh: [
        "与您的婚礼策划师协同配合,时间精确到分钟",
        "劳斯莱斯幻影及全系车队车型均可选用",
        "红毯服务可应要求提供",
        "统一协调婚礼车队及宾客用车",
        "配备身着正式礼服的专属司机",
        "每次预订均包含婚礼前时间流程演练",
      ],
      fr: [
        "Minuté à la minute près en coordination avec votre organisateur",
        "Rolls-Royce Phantom et flotte complète disponibles",
        "Service tapis rouge disponible sur demande",
        "Coordination de cortège pour le cortège nuptial et les invités",
        "Un chauffeur dédié en tenue formelle",
        "Répétition du timing avant le mariage incluse à chaque réservation",
      ],
      de: [
        "Minutengenaue Abstimmung mit Ihrem Planer",
        "Rolls-Royce Phantom und die gesamte Flotte verfügbar",
        "Roter-Teppich-Service auf Anfrage verfügbar",
        "Kolonnenkoordination für Hochzeitsgesellschaft und Gäste",
        "Ein dedizierter Chauffeur in formeller Kleidung",
        "Zeitplan-Probe vor der Hochzeit bei jeder Buchung inbegriffen",
      ],
    },
    whyChoose: {
      en: [
        "Dubai's most requested vehicle for a memorable wedding entrance",
        "Direct coordination with wedding planners well ahead of the day",
        "Backup timing plans built in for a genuinely stress-free day",
        "Real experience with Dubai's leading wedding venues and their logistics",
        "Separate vehicles available for the bridal car, convoy, and guest transport",
        "Chauffeurs specifically trained in wedding-day choreography, not just driving",
      ],
      ar: [
        "السيارة الأكثر طلبًا في دبي لدخول زفاف لا يُنسى",
        "تنسيق مباشر مع منظمي حفلات الزفاف قبل اليوم بوقت طويل",
        "خطط توقيت احتياطية مدمجة ليوم خالٍ من التوتر فعليًا",
        "خبرة حقيقية بأماكن الزفاف الرائدة في دبي ولوجستياتها",
        "سيارات منفصلة متاحة لسيارة الزفاف والموكب ونقل الضيوف",
        "سائقون مدرَّبون خصيصًا على تنسيق حركة يوم الزفاف، وليس فقط على القيادة",
      ],
      ru: [
        "Самый востребованный в Дубае автомобиль для запоминающегося свадебного выхода",
        "Прямая координация со свадебными организаторами задолго до дня",
        "Встроенные резервные тайминг-планы для по-настоящему беззаботного дня",
        "Реальный опыт работы с ведущими свадебными площадками Дубая и их логистикой",
        "Отдельные автомобили доступны для свадебной машины, кортежа и транспорта гостей",
        "Шофёры, специально обученные хореографии свадебного дня, а не только вождению",
      ],
      zh: [
        "迪拜最受青睐、打造难忘婚礼入场时刻的首选座驾",
        "婚礼前很早便与婚礼策划师直接对接协调",
        "内置备用时间预案,确保当天真正从容无忧",
        "对迪拜各大知名婚礼场地及其现场物流拥有丰富的实战经验",
        "婚车、车队及宾客用车均可分别配置独立车辆",
        "司机专门接受婚礼当日礼仪编排培训,而不仅仅是驾驶技能",
      ],
      fr: [
        "Le véhicule le plus demandé à Dubaï pour une entrée de mariage mémorable",
        "Coordination directe avec les organisateurs de mariage bien avant le jour J",
        "Plans de timing de secours intégrés pour une journée véritablement sans stress",
        "Une expérience réelle des principaux lieux de mariage de Dubaï et de leur logistique",
        "Véhicules séparés disponibles pour la voiture de mariée, le cortège et le transport des invités",
        "Chauffeurs spécifiquement formés à la chorégraphie du jour de mariage, pas seulement à la conduite",
      ],
      de: [
        "Dubais meistgefragtes Fahrzeug für einen unvergesslichen Hochzeitsauftritt",
        "Direkte Koordination mit Hochzeitsplanern weit vor dem Tag",
        "Eingebaute Ausweich-Zeitpläne für einen wirklich stressfreien Tag",
        "Echte Erfahrung mit Dubais führenden Hochzeitslocations und deren Logistik",
        "Separate Fahrzeuge verfügbar für Brautauto, Kolonne und Gästetransport",
        "Chauffeure speziell in der Choreografie des Hochzeitstags geschult, nicht nur im Fahren",
      ],
    },
    faqs: [
      {
        question: {
          en: "How far in advance should we book a wedding chauffeur?",
          ar: "قبل كم من الوقت ينبغي حجز سائق الزفاف؟",
          ru: "За сколько времени нужно бронировать свадебного шофёра?",
          zh: "婚礼用车应提前多久预订?",
          fr: "Combien de temps à l'avance devons-nous réserver un chauffeur de mariage?",
          de: "Wie weit im Voraus sollten wir einen Hochzeitschauffeur buchen?",
        },
        answer: {
          en: "We recommend booking 2–3 weeks ahead, especially for the Rolls-Royce Phantom, as wedding dates fill quickly.",
          ar: "نوصي بالحجز قبل أسبوعين إلى ثلاثة أسابيع، خاصةً لرولز رويس فانتوم، إذ تمتلئ مواعيد الزفاف بسرعة.",
          ru: "Мы рекомендуем бронировать за 2–3 недели, особенно для Rolls-Royce Phantom, так как свадебные даты быстро заполняются.",
          zh: "我们建议提前2至3周预订,尤其是劳斯莱斯幻影,因为婚礼档期通常很快便被订满。",
          fr: "Nous recommandons de réserver 2 à 3 semaines à l'avance, surtout pour la Rolls-Royce Phantom, car les dates de mariage se remplissent rapidement.",
          de: "Wir empfehlen, 2–3 Wochen im Voraus zu buchen, besonders für den Rolls-Royce Phantom, da Hochzeitstermine schnell ausgebucht sind.",
        },
      },
      {
        question: {
          en: "Can you coordinate timing with our wedding planner?",
          ar: "هل يمكنكم تنسيق التوقيت مع منسق زفافنا؟",
          ru: "Можете ли вы согласовать тайминг с нашим свадебным организатором?",
          zh: "贵公司能否与我们的婚礼策划师协调时间安排?",
          fr: "Pouvez-vous coordonner le timing avec notre organisateur de mariage?",
          de: "Können Sie das Timing mit unserem Hochzeitsplaner koordinieren?",
        },
        answer: {
          en: "Yes, we work directly with planners to confirm exact timing and rehearse the day's schedule in advance.",
          ar: "نعم، نعمل مباشرة مع المنسقين لتأكيد التوقيت الدقيق وإجراء بروفة لجدول اليوم مسبقًا.",
          ru: "Да, мы работаем напрямую с организаторами, чтобы подтвердить точный тайминг и заранее отрепетировать график дня.",
          zh: "可以,我们会直接与策划师对接,确认精确时间安排,并提前进行当日流程演练。",
          fr: "Oui, nous travaillons directement avec les organisateurs pour confirmer le timing exact et répéter le programme de la journée à l'avance.",
          de: "Ja, wir arbeiten direkt mit Planern zusammen, um das genaue Timing zu bestätigen und den Tagesablauf im Voraus zu proben.",
        },
      },
      {
        question: {
          en: "Do you offer red carpet service?",
          ar: "هل تقدمون خدمة السجادة الحمراء؟",
          ru: "Предлагаете ли вы услугу красной дорожки?",
          zh: "贵公司是否提供红毯服务?",
          fr: "Proposez-vous un service tapis rouge?",
          de: "Bieten Sie Roter-Teppich-Service an?",
        },
        answer: {
          en: "Yes, red carpet service is available on request for wedding entrances and photos.",
          ar: "نعم، خدمة السجادة الحمراء متاحة عند الطلب لدخول الزفاف والصور.",
          ru: "Да, услуга красной дорожки доступна по запросу для свадебных выходов и фотографий.",
          zh: "可以,红毯服务可应要求为婚礼入场及拍照环节提供。",
          fr: "Oui, le service tapis rouge est disponible sur demande pour les entrées de mariage et les photos.",
          de: "Ja, Roter-Teppich-Service ist auf Anfrage für Hochzeitsauftritte und Fotos verfügbar.",
        },
      },
      {
        question: {
          en: "Can you provide transport for the wedding party, not just the couple?",
          ar: "هل يمكنكم توفير نقل لحفل العرس، وليس للزوجين فقط؟",
          ru: "Можете ли вы обеспечить транспорт для свадебной компании, а не только для пары?",
          zh: "贵公司能否为整个婚礼车队提供用车服务,而不仅限于新人二人?",
          fr: "Pouvez-vous fournir un transport pour le cortège nuptial, pas seulement pour le couple?",
          de: "Können Sie Transport für die Hochzeitsgesellschaft bereitstellen, nicht nur für das Paar?",
        },
        answer: {
          en: "Yes, we can coordinate a convoy including vehicles for the wedding party and guest transport.",
          ar: "نعم، يمكننا تنسيق موكب يشمل سيارات لحفل العرس ونقل الضيوف.",
          ru: "Да, мы можем скоординировать кортеж, включающий автомобили для свадебной компании и транспорт для гостей.",
          zh: "可以,我们能够统筹安排包含婚礼车队及宾客用车在内的整支车队。",
          fr: "Oui, nous pouvons coordonner un cortège incluant des véhicules pour le cortège nuptial et le transport des invités.",
          de: "Ja, wir können eine Kolonne koordinieren, die Fahrzeuge für die Hochzeitsgesellschaft und den Gästetransport umfasst.",
        },
      },
      {
        question: {
          en: "What happens if the ceremony runs behind schedule?",
          ar: "ماذا يحدث إذا تأخرت المراسم عن موعدها؟",
          ru: "Что произойдёт, если церемония отстанет от графика?",
          zh: "如果仪式流程延误该怎么办?",
          fr: "Que se passe-t-il si la cérémonie prend du retard?",
          de: "Was passiert, wenn die Zeremonie in Verzug gerät?",
        },
        answer: {
          en: "Our chauffeurs are trained to adjust calmly to a shifting timeline — we plan buffer time in advance so a delayed ceremony doesn't disrupt departure or guest transport.",
          ar: "سائقونا مدرَّبون على التكيف بهدوء مع جدول زمني متغير - نخطط لوقت احتياطي مسبقًا بحيث لا يُخلّ تأخر المراسم بالمغادرة أو نقل الضيوف.",
          ru: "Наши шофёры обучены спокойно подстраиваться под меняющийся график — мы заранее закладываем запас времени, чтобы задержка церемонии не нарушила отъезд или транспорт для гостей.",
          zh: "我们的司机均接受过培训,能够从容应对时间安排的变化——我们会提前预留缓冲时间,确保仪式延误不会影响离场或宾客接送安排。",
          fr: "Nos chauffeurs sont formés pour s'adapter calmement à un calendrier changeant — nous planifions une marge à l'avance afin qu'une cérémonie retardée ne perturbe pas le départ ou le transport des invités.",
          de: "Unsere Chauffeure sind darin geschult, sich ruhig an einen sich verschiebenden Zeitplan anzupassen — wir planen im Voraus Pufferzeit ein, damit eine verspätete Zeremonie die Abreise oder den Gästetransport nicht stört.",
        },
      },
      {
        question: {
          en: "Can we book a separate car for departure photos or an outfit change?",
          ar: "هل يمكننا حجز سيارة منفصلة لصور المغادرة أو تغيير الزي؟",
          ru: "Можем ли мы забронировать отдельный автомобиль для фотографий после отъезда или смены наряда?",
          zh: "我们可以为离场拍摄或更换礼服单独预订一辆车吗?",
          fr: "Pouvons-nous réserver une voiture séparée pour les photos de départ ou un changement de tenue?",
          de: "Können wir ein separates Auto für Abreisefotos oder einen Kleidungswechsel buchen?",
        },
        answer: {
          en: "Yes, many couples book a second vehicle for departure or a costume change later in the day — let us know when planning your timing rehearsal.",
          ar: "نعم، يحجز العديد من الأزواج سيارة ثانية للمغادرة أو تغيير الزي لاحقًا في اليوم - أخبرونا عند التخطيط لبروفة التوقيت الخاصة بكم.",
          ru: "Да, многие пары бронируют второй автомобиль для отъезда или смены наряда позже в тот же день — сообщите нам об этом при планировании репетиции тайминга.",
          zh: "可以,许多新人会为当天稍晚的离场或更衣环节额外预订一辆车——请在安排时间流程演练时告知我们。",
          fr: "Oui, de nombreux couples réservent un second véhicule pour le départ ou un changement de tenue plus tard dans la journée — informez-nous lors de la planification de votre répétition du timing.",
          de: "Ja, viele Paare buchen ein zweites Fahrzeug für die Abreise oder einen Kleidungswechsel später am Tag — teilen Sie es uns bei der Planung Ihrer Zeitplan-Probe mit.",
        },
      },
      {
        question: {
          en: "Do you have experience with specific wedding venues in Dubai?",
          ar: "هل لديكم خبرة بأماكن زفاف محددة في دبي؟",
          ru: "Есть ли у вас опыт работы с конкретными свадебными площадками в Дубае?",
          zh: "贵公司对迪拜的特定婚礼场地是否有丰富经验?",
          fr: "Avez-vous de l'expérience avec des lieux de mariage spécifiques à Dubaï?",
          de: "Haben Sie Erfahrung mit bestimmten Hochzeitslocations in Dubai?",
        },
        answer: {
          en: "Yes, we've worked with planners at most of Dubai's established wedding venues, from beachfront resorts to hotel ballrooms, so venue logistics are rarely unfamiliar.",
          ar: "نعم، عملنا مع منظمين في معظم أماكن الزفاف الراسخة في دبي، من المنتجعات الشاطئية إلى قاعات الفنادق، بحيث نادرًا ما تكون لوجستيات المكان غير مألوفة لنا.",
          ru: "Да, мы работали с организаторами на большинстве известных свадебных площадок Дубая, от пляжных курортов до бальных залов отелей, поэтому логистика площадки редко бывает нам незнакома.",
          zh: "是的,我们已与迪拜大多数知名婚礼场地的策划团队合作过,涵盖海滨度假村到酒店宴会厅,因此对各类场地物流安排都十分熟悉。",
          fr: "Oui, nous avons travaillé avec des organisateurs dans la plupart des lieux de mariage établis de Dubaï, des complexes en bord de mer aux salles de bal d'hôtel, si bien que la logistique des lieux nous est rarement inconnue.",
          de: "Ja, wir haben mit Planern an den meisten etablierten Hochzeitslocations Dubais zusammengearbeitet, von Strandresorts bis zu Hotel-Ballsälen, sodass uns die Logistik vor Ort selten unbekannt ist.",
        },
      },
    ],
  },
  ...AGENCY_SERVICES,
];

function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale] ?? value.en;
}

export interface PlainService {
  slug: string;
  name: string;
  tagline: string;
  heroSubtitle: string;
  shortDescription: string;
  longDescription: string[];
  ratingMetric: { value: string; label: string };
  benefits: string[];
  whyChoose: string[];
  faqs: { question: string; answer: string }[];
  image: { src: string; alt: string };
  /** Full-width hero banner on /services/[service], set per breakpoint in the
   *  admin panel. Undefined on either side means that breakpoint falls back to
   *  `image` — which is how every service rendered before these existed, and
   *  what the static rows below always do. */
  heroDesktopImage?: { src: string; alt: string };
  heroMobileImage?: { src: string; alt: string };
  tags: string[];
  /** Admin SEO Manager overrides for this row, when the CMS is the source.
   *  For the static fallback data it is undefined unless the row declares its
   *  own `seo` (the agency pages do), so other pages keep their
   *  template-generated metadata. */
  seo?: PublicSeo;
  /** Locales this row actually has translated copy for. Undefined means all
   *  six (the static data below, and any fully-translated CMS row) — see
   *  lib/public/translation-coverage.ts. */
  availableLocales?: Locale[];
}

/** Resolves one service's Localized<T> fields to plain strings for the given locale. */
export function localizeService(service: Service, locale: Locale): PlainService {
  return {
    slug: service.slug,
    name: pick(service.name, locale),
    tagline: pick(service.tagline, locale),
    heroSubtitle: pick(service.heroSubtitle, locale),
    shortDescription: pick(service.shortDescription, locale),
    longDescription: pick(service.longDescription, locale),
    ratingMetric: {
      value: service.ratingMetric.value,
      label: pick(service.ratingMetric.label, locale),
    },
    benefits: pick(service.benefits, locale),
    whyChoose: pick(service.whyChoose, locale),
    faqs: service.faqs.map((faq) => ({
      question: pick(faq.question, locale),
      answer: pick(faq.answer, locale),
    })),
    image: { src: service.image.src, alt: pick(service.image.alt, locale) },
    tags: pick(service.tags, locale),
    seo: service.seo ? (resolvePublicSeo(service.seo, locale) ?? undefined) : undefined,
    availableLocales: partialLocales([service.name, service.shortDescription, service.longDescription]),
  };
}

/**
 * The static rows below were all fully translated, so they report
 * `undefined` (= every locale). A row written in English only — the agency
 * pages in data/services-agency.ts — reports just the locales it has copy for,
 * so it is not advertised in hreflang or the localized sitemap as six
 * languages of the same English page.
 */
function partialLocales(fields: readonly unknown[]): Locale[] | undefined {
  const locales = availableLocalesFor(fields);
  return locales.length === routing.locales.length ? undefined : locales;
}

export function getAllServices(locale: Locale): PlainService[] {
  return SERVICES.map((service) => localizeService(service, locale));
}

export function getServiceBySlug(slug: string, locale: Locale): PlainService | undefined {
  const service = SERVICES.find((s) => s.slug === slug);
  return service ? localizeService(service, locale) : undefined;
}
