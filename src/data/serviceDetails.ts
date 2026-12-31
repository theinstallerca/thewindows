// One page per service, split out of /service and /glass so each topic has its own address.
// Rendered by src/components/pages/ServiceDetail.astro; the route files in src/pages/ only pick the id.
import type { Lang } from '../i18n';

export type DetailId = 'hardware' | 'screen' | 'weatherstrip' | 'film' | 'sealed' | 'wood' | 'mirrors' | 'tempered';

/** img: the big picture beside the intro; '' for none (when the page shows smaller pictures instead) */
interface Meta { slug: string; parent: '/service' | '/glass'; img: string; w: number; h: number; card: string; share: string }

// Group order is the order of the "Other services" links. card = the small picture used in those links.
export const detailMeta: Record<DetailId, Meta> = {
  hardware: { slug: '/window-hardware-repair', parent: '/service', img: '/images/service/hardware.webp', w: 1200, h: 900, card: '/images/service/hardware-card.webp', share: '/images/service/share.jpg' },
  screen: { slug: '/window-screen-repair', parent: '/service', img: '/images/service/screen.webp', w: 1200, h: 900, card: '/images/service/screen-card.webp', share: '/images/service/share.jpg' },
  weatherstrip: { slug: '/weatherstrip-caulking', parent: '/service', img: '/images/service/weatherstrip.webp', w: 1200, h: 900, card: '/images/service/weatherstrip-card.webp', share: '/images/service/share.jpg' },
  film: { slug: '/window-film', parent: '/service', img: '/images/service/film.webp', w: 1200, h: 900, card: '/images/service/film-card.webp', share: '/images/service/share.jpg' },
  sealed: { slug: '/sealed-unit-replacement', parent: '/glass', img: '/images/glass/sealed-unit.webp', w: 1448, h: 1086, card: '/images/glass/sealed-unit-card.webp', share: '/images/glass/share.jpg' },
  wood: { slug: '/wooden-window-glass', parent: '/glass', img: '/images/glass/wooden-window.webp', w: 1448, h: 1086, card: '/images/glass/wooden-window-card.webp', share: '/images/glass/share.jpg' },
  mirrors: { slug: '/custom-mirrors', parent: '/glass', img: '/images/glass/mirror.webp', w: 1448, h: 1086, card: '/images/glass/mirror-card.webp', share: '/images/glass/share.jpg' },
  tempered: { slug: '/tempered-glass', parent: '/glass', img: '', w: 0, h: 0, card: '/images/glass/shower-card.webp', share: '/images/glass/share.jpg' },
};
export const detailIds = Object.keys(detailMeta) as DetailId[];

// Which detail page a card on /service or /glass opens (cards not listed keep their #section link).
export const cardTarget: Record<string, DetailId> = {
  hardware: 'hardware', screen: 'screen', weatherstrip: 'weatherstrip', caulking: 'weatherstrip', film: 'film',
  sealed: 'sealed', wood: 'wood', mirrors: 'mirrors', shower: 'tempered', sliding: 'tempered', office: 'tempered',
};

/** a block: a heading with a list, paragraphs, or both, and optional links ([label, path]) */
interface Block { h: string; list?: string[]; p?: string[]; links?: [string, string][] }
interface Detail {
  title: string; desc: string; name: string; h1: string; lead: string; alt: string;
  intro: string[];
  /** short items in a row of 2-4 (name + list or text), optional picture */
  grid?: { h: string; list?: string[]; p?: string; img?: string; alt?: string }[];
  cols?: Block[];
  note?: string;
  commercial?: boolean;
  faq?: [string, string][];
}
interface Shared {
  stepsH: string; steps: [string, string][]; relatedH: string; faqH: string;
  all: Record<'/service' | '/glass', string>; contactBtn: string;
}

const en: { shared: Shared; pages: Record<DetailId, Detail> } = {
  shared: {
    stepsH: 'How it works',
    steps: [
      ['Send us photos', 'Use the contact form, email or phone, and add photos of what needs fixing.'],
      ['We confirm what is needed', 'We look at the photos, come to measure if needed, and give you a price.'],
      ['We do the work', 'We replace what is worn or broken and check that everything works.'],
    ],
    relatedH: 'Other services',
    faqH: 'Common questions',
    all: { '/service': 'All window services', '/glass': 'All glass services' },
    contactBtn: 'Request service',
  },
  pages: {
    hardware: {
      title: 'Window Hardware Replacement, Winnipeg',
      desc: 'Window cranks, operators, hinges, locks, handles and rollers supplied and replaced in Winnipeg, for casement, awning, hopper and sliding windows.',
      name: 'Window hardware',
      h1: 'Window hardware replacement',
      lead: 'A window that will not open, close or lock properly often just has a worn or broken part. We supply and replace hardware for casement, awning, hopper and sliding windows, with matching or compatible parts.',
      alt: 'A new crank handle being fitted to the operator of a white casement window, with the old worn handle on the sill',
      intro: [
        'Most window hardware comes in standard types and sizes, so a worn part can usually be replaced on its own, without a new window.',
        'A stiff crank is not always a bad operator: sometimes a tight hinge or a sash that is out of line is the cause. We check the whole window and replace only what is worn.',
      ],
      grid: [
        { h: 'Casement', list: ['Crank operators and handles', 'Hinges', 'Multi-point locks and keepers', 'Lock handles'] },
        { h: 'Awning', list: ['Crank operators and handles', 'Hinges', 'Locks and keepers'] },
        { h: 'Hopper', list: ['Hinges', 'Latches and handles', 'Limit stays'] },
        { h: 'Sliding', list: ['Rollers', 'Latches and locks', 'Handles and pulls'] },
      ],
      cols: [
        { h: 'Signs a part is worn', list: ['The crank turns but the window does not open or close', 'The crank is stiff, slips or spins freely', 'The window will not lock, or the lock handle is loose or broken', 'The sash sags, drags or does not close evenly', 'A sliding window is hard to slide or comes off its track', 'A handle or cover is cracked or missing'] },
        { h: 'What to send us', list: ['A photo of the old part, front and back', 'A photo of the whole window from inside', 'Any name or number stamped on the part'] },
      ],
      note: 'Send us a photo of the old part and the window it came from, and we will look for a match.',
      faq: [
        ['Can you find parts for my windows?', 'Most window hardware comes in standard types and sizes. Send us a photo of the part and the window, and we will look for a matching or compatible part.'],
        ['My window is hard to crank. Does it need a new operator?', 'Not always. Sometimes a stiff hinge or a sash that is out of line is the cause. We check the whole window and replace only what is worn.'],
        ['Can my window be repaired instead of replaced?', 'Often, yes. Worn hardware, weatherstrip and caulking can be replaced on their own. If the frame or the sealed unit has failed, we will tell you what makes more sense.'],
      ],
    },
    screen: {
      title: 'Window & Door Screen Repair, Winnipeg',
      desc: 'Screens repaired in Winnipeg: torn mesh replaced and new screen frames made for casement, awning and sliding windows, patio doors and storm doors.',
      name: 'Screen repair',
      h1: 'Screen repair and new screens',
      lead: 'A torn or sagging screen lets insects in. We replace the mesh in your screen frame, or make a new frame when the old one is bent, broken or missing.',
      alt: 'New grey mesh being rolled into a white screen frame with a spline roller, the old torn mesh beside it',
      intro: [
        'When the frame is straight and its corners are solid, new mesh is all it needs. The old mesh comes out and new mesh is rolled in with new spline, tight and straight.',
        'When the frame is bent, broken or missing, we make a new screen frame to size.',
      ],
      cols: [
        { h: 'Screens for', list: ['Casement windows', 'Awning windows', 'Sliding windows', 'Sliding patio doors', 'Storm doors'] },
        { h: 'Signs a screen needs work', list: ['Torn, punctured or sagging mesh', 'Mesh pulling out of the frame at the edges', 'A bent or broken frame that no longer fits', 'A screen that falls out or will not stay in place', 'A missing screen'] },
      ],
      note: 'Send us a photo of the screen, or of the window or door if the screen is missing, and we will get back to you.',
      faq: [
        ['Can you make a screen if mine is missing?', 'Yes. We make new screen frames to size. Send us a photo of the window or door, and we will get back to you.'],
        ['Do I need a new frame or just new mesh?', 'If the frame is straight and its corners are solid, new mesh is enough. A bent or broken frame is replaced with a new one.'],
      ],
    },
    weatherstrip: {
      title: 'Window Weatherstrip & Caulking, Winnipeg',
      desc: 'Drafty windows sealed in Winnipeg: worn weatherstrip replaced, and old cracked caulking removed and renewed around the window, outside and inside.',
      name: 'Weatherstrip and caulking',
      h1: 'Weatherstrip and caulking replacement',
      lead: 'Drafts, whistling and water around a window often come from worn weatherstrip or old caulking, not from the window itself. Both can be replaced without replacing the window.',
      alt: 'New white pile weatherstrip being fitted along a sliding window sash',
      intro: [
        'Weatherstrip seals the gap between the sash and the frame. Over the years it wears down, flattens or comes loose, and the window starts letting in drafts, cold air and water.',
        'Caulking seals the joint between the window and the wall. Sun and frost dry it out until it cracks, shrinks or pulls away. We remove the old caulking, clean the joint and reseal it, outside and inside.',
      ],
      cols: [
        { h: 'Signs the weatherstrip is worn', list: ['Drafts or cold air around a closed window', 'Whistling on windy days', 'Water on the inside sill after rain', 'Daylight visible around the edge of a closed sash'] },
        { h: 'Signs the caulking needs replacing', list: ['Cracked, shrunken or peeling caulking', 'Gaps between the window frame and the wall', 'Drafts or water coming in around the frame'] },
      ],
      faq: [
        ['Where is the draft coming from: the weatherstrip or the caulking?', 'Weatherstrip seals the opening part of the window, so a draft around the sash points to it. Caulking seals the frame to the wall, so a draft or water around the outside edge of the frame points to the caulking. We check both.'],
        ['Can my window be repaired instead of replaced?', 'Often, yes. Worn hardware, weatherstrip and caulking can be replaced on their own. If the frame or the sealed unit has failed, we will tell you what makes more sense.'],
      ],
    },
    film: {
      title: 'Window Film: Privacy & Solar Control, Winnipeg',
      desc: 'Privacy, frosted, solar control and decorative window film applied to existing glass in Winnipeg: bathrooms, entrances and sunny rooms.',
      name: 'Glass film',
      h1: 'Window film for privacy, sun and decoration',
      lead: 'Film is applied to the inside of existing glass. It adds privacy, cuts glare and heat, or adds a decorative look.',
      alt: 'A bathroom window with textured privacy film covering the whole glass',
      intro: [
        'Film changes how existing glass looks and works without replacing it: more privacy in a bathroom or entrance, less glare and heat in a sunny room, or a frosted or patterned look.',
      ],
      grid: [
        { h: 'Privacy and frosted', p: 'Bathrooms, entrances and street-facing rooms.' },
        { h: 'Solar control', p: 'Less glare, heat and fading from the sun.' },
        { h: 'Decorative', p: 'Patterns and frosted designs.' },
      ],
      note: 'Not every film suits every sealed unit, so we check the glass before applying film.',
      faq: [
        ['Can film go on any window?', 'Not every film suits every sealed unit, so we check the glass first and tell you which film can be used.'],
        ['Will film help with heat from the sun?', 'Solar control film cuts part of the sun’s heat and glare, so the room stays cooler and furnishings fade less.'],
      ],
    },
    sealed: {
      title: 'Foggy Sealed Unit Replacement, Winnipeg',
      desc: 'Foggy, cloudy or cracked sealed units replaced in Winnipeg, in dual or triple glass. In most cases only the glass unit is replaced and your frame stays.',
      name: 'Foggy sealed units',
      h1: 'Foggy sealed unit replacement',
      lead: 'Fog between the panes means the sealed unit has failed. We replace the sealed unit, in dual or triple glass, and in most cases your frame stays.',
      alt: 'A failed sealed unit: cloudy stains trapped between the two panes, behind a fingertip on the clean front glass',
      intro: [
        'A sealed unit is two or three panes of glass with a dry, sealed space between them. Over the years, hot and cold seasons work the edge seal loose. Moisture gets in, the drying agent inside the spacer fills up, and the glass starts to fog.',
        'Once that happens the unit cannot be cleaned or resealed; it has to be replaced.',
      ],
      cols: [
        { h: 'Signs a sealed unit has failed', list: ['Fog or condensation between the panes that you cannot wipe off from either side', 'Fogging that comes and goes with cold weather, the first sign the seal has opened', 'A cloudy, milky film or water marks inside the glass that stay after cleaning', 'Condensation in the corners of the glass, often where the insulating gas is escaping', 'Cracked or broken glass, or a pane that looks bowed or distorted', 'Glass that feels much colder than the windows around it'] },
        { h: 'Why replace it', list: ['A failed unit has lost much of its insulating value, so the room loses heat through it', 'Moisture keeps building up inside and the view keeps getting worse', 'Trapped moisture can damage the coating on the glass and the spacer'], p: ['In most cases we replace just the sealed unit and your frame stays, in dual or triple glass to suit the window. If the frame itself is worn out, a new window may make more sense.'], links: [['See window types', '/windows']] },
      ],
      note: 'Condensation on the room side of the glass is different: it usually comes from indoor humidity, not a failed seal.',
      faq: [
        ['Can a foggy window be cleaned or fixed?', 'Not when the fog is between the panes. The seal has failed and moisture is trapped inside, so the sealed unit has to be replaced.'],
        ['Do I need a whole new window?', 'Usually not. If the frame and sash are in good shape, replacing only the sealed unit is enough.'],
        ['Can a dual glass unit be replaced with triple glass?', 'Often, if the frame can take the thicker unit. We check that when we measure.'],
        ['Why is there condensation on the inside of my windows?', 'Condensation on the room side usually comes from indoor humidity, especially in winter. It is not a sign of a failed seal.'],
      ],
    },
    wood: {
      title: 'Glass for Old Wooden Windows, Winnipeg',
      desc: 'Cracked or broken single glass in older wooden windows replaced and reglazed in Winnipeg, so the window keeps its original look.',
      name: 'Old wooden windows',
      h1: 'Glass replacement for old wooden windows',
      lead: 'Many older homes still have wooden windows with single panes of glass. When a pane cracks or breaks, we replace the glass and reglaze it, so the window keeps its original look.',
      alt: 'An old wooden window with a cracked single pane',
      intro: [
        'Replacing a broken pane keeps an older window working and looking as it did, without changing the whole window.',
        'If the windows are drafty or the wood is past repair, new PVC windows are often the better long-term choice.',
      ],
      cols: [
        { h: 'What we do', list: ['Remove the broken glass and the old glazing', 'Cut new glass to fit the opening', 'Set the new glass and reglaze it'] },
        { h: 'Repair or replace?', p: ['If the frames are sound, new glass and weatherstrip keep them going. If the wood is rotted or the windows are very drafty, we will tell you honestly, and a new window may make more sense.'], links: [['See window types', '/windows'], ['Hardware, weatherstrip and window repairs', '/service']] },
      ],
    },
    mirrors: {
      title: 'Custom Mirrors, Supply & Install, Winnipeg',
      desc: 'Mirrors made to measure and installed in Winnipeg: bathroom vanities, home gyms, dance and yoga rooms, closets and entrances.',
      name: 'Mirrors',
      h1: 'Custom mirrors, made to measure and installed',
      lead: 'Mirrors made to measure and installed on the wall: bathroom vanities, home gyms, dance and yoga rooms, closets and entrances.',
      alt: 'A large wall mirror above a bathroom vanity',
      intro: [
        'A mirror cut to your wall makes a small room look bigger and brighter. We measure the wall, make the mirror to size and install it.',
      ],
      cols: [
        { h: 'Where mirrors go', list: ['Bathroom vanities', 'Home gyms', 'Dance and yoga rooms', 'Closets and dressing rooms', 'Entrances and hallways'] },
        { h: 'What to send us', list: ['A photo of the wall', 'The rough width and height you have in mind', 'Anything in the way: outlets, switches, lights or trim'] },
      ],
    },
    tempered: {
      title: 'Tempered Glass for Showers & Doors, Winnipeg',
      desc: 'Tempered safety glass made to measure in Winnipeg for shower enclosures, sliding glass doors, room dividers and home office partitions.',
      name: 'Tempered glass',
      h1: 'Tempered glass for showers, sliding doors and home offices',
      lead: 'Tempered safety glass for shower enclosures and screens, sliding doors and room dividers, and home office partitions and doors.',
      alt: 'A frameless glass shower enclosure',
      intro: [
        'Tempered glass is heat-treated safety glass. It is much stronger than ordinary glass, and if it does break it crumbles into small, blunt pieces instead of sharp shards.',
        'Safety glass is required for shower enclosures.',
      ],
      grid: [
        { h: 'Shower glass', p: 'Tempered safety glass for shower enclosures and screens.', img: '/images/glass/shower-card.webp', alt: 'A frameless glass shower enclosure' },
        { h: 'Sliding glass doors', p: 'Tempered glass for sliding doors and room dividers.', img: '/images/glass/sliding-door-card.webp', alt: 'A sliding glass barn door between a living room and dining room' },
        { h: 'Home offices', p: 'Tempered glass partitions and doors for a bright, quiet home office.', img: '/images/glass/home-office-card.webp', alt: 'A home office behind black-framed glass partitions' },
      ],
      commercial: true,
    },
  },
};

const uk: typeof en = {
  shared: {
    stepsH: 'Як це працює',
    steps: [
      ['Надішліть нам фото', 'Напишіть через форму, електронною поштою або зателефонуйте й додайте фото того, що потрібно полагодити.'],
      ['Ми уточнюємо, що потрібно', 'Ми дивимося фото, за потреби приїжджаємо на замір і називаємо ціну.'],
      ['Ми виконуємо роботу', 'Замінюємо те, що зносилося чи зламалося, і перевіряємо, що все працює.'],
    ],
    relatedH: 'Інші послуги',
    faqH: 'Поширені запитання',
    all: { '/service': 'Усі послуги сервісу вікон', '/glass': 'Усі скляні роботи' },
    contactBtn: 'Замовити сервіс',
  },
  pages: {
    hardware: {
      title: 'Заміна віконної фурнітури — Вінніпег',
      desc: 'Постачаємо й замінюємо приводи, петлі, замки, ручки й ролики для поворотних вікон, фрамуг, нижньопідвісних і розсувних вікон у Вінніпезі.',
      name: 'Віконна фурнітура',
      h1: 'Заміна віконної фурнітури',
      lead: 'Якщо вікно погано відчиняється, зачиняється чи не замикається, часто винна лише одна зношена або зламана деталь. Ми постачаємо й замінюємо фурнітуру для поворотних вікон, фрамуг, нижньопідвісних і розсувних вікон — оригінальні або сумісні деталі.',
      alt: 'Нову ручку приводу встановлюють на поворотне біле вікно, стара зношена ручка лежить на підвіконні',
      intro: [
        'Більшість віконної фурнітури має стандартні типи й розміри, тож зношену деталь зазвичай можна замінити окремо, без нового вікна.',
        'Туга ручка — не завжди зіпсований привід: іноді причина в тугій петлі чи перекошеній стулці. Ми перевіряємо все вікно й замінюємо лише те, що зносилося.',
      ],
      grid: [
        { h: 'Поворотні', list: ['Приводи з ручкою', 'Петлі', 'Багатоточкові замки та відповідні планки', 'Ручки замка'] },
        { h: 'Фрамуги', list: ['Приводи з ручкою', 'Петлі', 'Замки та відповідні планки'] },
        { h: 'Нижньопідвісні', list: ['Петлі', 'Засувки та ручки', 'Обмежувачі відкривання'] },
        { h: 'Розсувні', list: ['Ролики', 'Засувки та замки', 'Ручки'] },
      ],
      cols: [
        { h: 'Ознаки зношеної деталі', list: ['Ручка крутиться, а вікно не відчиняється чи не зачиняється', 'Ручка крутиться туго, прослизає або прокручується вхолосту', 'Вікно не замикається, або ручка замка розхитана чи зламана', 'Стулка провисає, чіпляється чи зачиняється нерівно', 'Розсувне вікно туго їздить або сходить із напрямної', 'Ручка чи накладка тріснула або загубилася'] },
        { h: 'Що нам надіслати', list: ['Фото старої деталі спереду й ззаду', 'Фото всього вікна зсередини', 'Назву чи номер, вибиті на деталі, якщо є'] },
      ],
      note: 'Надішліть нам фото старої деталі та вікна, з якого вона, і ми підберемо відповідну.',
      faq: [
        ['Чи знайдете ви деталі для моїх вікон?', 'Більшість віконної фурнітури має стандартні типи й розміри. Надішліть фото деталі та вікна, і ми підберемо оригінальну або сумісну.'],
        ['Ручка вікна крутиться туго. Потрібен новий привід?', 'Не завжди. Іноді причина в тугій петлі чи перекошеній стулці. Ми перевіряємо все вікно й замінюємо лише те, що зносилося.'],
        ['Чи можна відремонтувати вікно замість заміни?', 'Часто так. Зношену фурнітуру, ущільнювачі й герметик можна замінити окремо. Якщо зіпсувалася рама чи склопакет, ми скажемо, що доцільніше.'],
      ],
    },
    screen: {
      title: 'Ремонт москітних сіток — Вінніпег',
      desc: 'Ремонт москітних сіток у Вінніпезі: нова сітка й нові рамки для поворотних вікон, фрамуг, розсувних вікон, дверей на терасу та штормових дверей.',
      name: 'Москітні сітки',
      h1: 'Ремонт і виготовлення москітних сіток',
      lead: 'Крізь порвану чи провислу сітку залітають комахи. Ми замінюємо сітку у вашій рамці або виготовляємо нову рамку, якщо стара погнута, зламана чи загубилася.',
      alt: 'Нову сіру сітку вкатують роликом у білу рамку, поруч лежить стара порвана сітка',
      intro: [
        'Якщо рамка рівна й кути цілі, достатньо нової сітки. Стару сітку знімаємо, нову вкатуємо з новим ущільнювальним шнуром — рівно й з натягом.',
        'Якщо рамка погнута, зламана чи загубилася, ми виготовляємо нову рамку на замір.',
      ],
      cols: [
        { h: 'Сітки для', list: ['Поворотних вікон', 'Фрамуг', 'Розсувних вікон', 'Розсувних дверей на терасу', 'Штормових дверей'] },
        { h: 'Ознаки, що сітку пора ремонтувати', list: ['Порвана, продірявлена чи провисла сітка', 'Сітка вилазить із рамки по краях', 'Погнута чи зламана рамка, яка вже не стає на місце', 'Сітка випадає або не тримається', 'Сітки немає'] },
      ],
      note: 'Надішліть нам фото сітки, а якщо її немає — фото вікна чи дверей, і ми з вами зв’яжемося.',
      faq: [
        ['Чи можете ви зробити сітку, якщо її немає?', 'Так. Ми виготовляємо нові рамки сіток на замір. Надішліть фото вікна чи дверей, і ми з вами зв’яжемося.'],
        ['Потрібна нова рамка чи лише нова сітка?', 'Якщо рамка рівна й кути цілі, досить нової сітки. Погнуту чи зламану рамку замінюємо новою.'],
      ],
    },
    weatherstrip: {
      title: 'Заміна ущільнювачів і герметика — Вінніпег',
      desc: 'Усуваємо протяги з вікон у Вінніпезі: міняємо зношені ущільнювачі, знімаємо старий потрісканий герметик і герметизуємо вікно знову, зовні й зсередини.',
      name: 'Ущільнювачі та герметик',
      h1: 'Заміна ущільнювачів і герметика',
      lead: 'Протяг, свист і вода біля вікна часто виникають через зношений ущільнювач чи старий герметик, а не через саме вікно. І те, і те можна замінити без заміни вікна.',
      alt: 'Новий білий ворсовий ущільнювач вставляють уздовж стулки розсувного вікна',
      intro: [
        'Ущільнювач закриває щілину між стулкою та рамою. З роками він зношується, сплющується чи відходить, і вікно починає пропускати протяг, холод і воду.',
        'Герметик закриває шов між вікном і стіною. Сонце й мороз висушують його, і він тріскається, всихає або відходить. Ми знімаємо старий герметик, очищаємо шов і герметизуємо його знову, зовні й зсередини.',
      ],
      cols: [
        { h: 'Ознаки зношеного ущільнювача', list: ['Протяг або холод біля зачиненого вікна', 'Свист у вітряні дні', 'Вода на внутрішньому підвіконні після дощу', 'Видно світло по краю зачиненої стулки'] },
        { h: 'Ознаки, що герметик пора міняти', list: ['Потрісканий, усохлий або відшарований герметик', 'Щілини між рамою вікна та стіною', 'Протяг або вода навколо рами'] },
      ],
      faq: [
        ['Звідки дме: з-під ущільнювача чи через герметик?', 'Ущільнювач закриває стулку, тож протяг по краю стулки вказує на нього. Герметик з’єднує раму зі стіною, тож протяг чи вода по зовнішньому краю рами вказують на герметик. Ми перевіряємо і те, і те.'],
        ['Чи можна відремонтувати вікно замість заміни?', 'Часто так. Зношену фурнітуру, ущільнювачі й герметик можна замінити окремо. Якщо зіпсувалася рама чи склопакет, ми скажемо, що доцільніше.'],
      ],
    },
    film: {
      title: 'Плівка на вікна: приватність і сонце — Вінніпег',
      desc: 'Матові, сонцезахисні й декоративні плівки на наявне скло у Вінніпезі: для ванних кімнат, входів і сонячних кімнат.',
      name: 'Плівка на скло',
      h1: 'Плівка на вікна для приватності, від сонця та для декору',
      lead: 'Плівку наклеюють на внутрішній бік наявного скла. Вона додає приватності, зменшує відблиски й нагрівання або прикрашає скло.',
      alt: 'Вікно у ванній кімнаті, усе скло вкрите фактурною плівкою для приватності',
      intro: [
        'Плівка змінює вигляд і властивості наявного скла без його заміни: більше приватності у ванній чи біля входу, менше відблисків і спеки в сонячній кімнаті, або матовий чи візерунчастий вигляд.',
      ],
      grid: [
        { h: 'Матові й приватні', p: 'Ванні кімнати, входи та кімнати з вікнами на вулицю.' },
        { h: 'Сонцезахисні', p: 'Менше відблисків, тепла й вигорання від сонця.' },
        { h: 'Декоративні', p: 'Візерунки та матові малюнки.' },
      ],
      note: 'Не кожна плівка підходить для кожного склопакета, тому перед наклеюванням ми перевіряємо скло.',
      faq: [
        ['Чи можна наклеїти плівку на будь-яке вікно?', 'Не кожна плівка підходить для кожного склопакета, тому ми спершу перевіряємо скло й кажемо, яку плівку можна використати.'],
        ['Чи допоможе плівка від сонячного тепла?', 'Сонцезахисна плівка затримує частину сонячного тепла й відблисків, тож у кімнаті прохолодніше, а меблі менше вигорають.'],
      ],
    },
    sealed: {
      title: 'Заміна запітнілих склопакетів — Вінніпег',
      desc: 'Заміна запітнілих, помутнілих чи тріснутих склопакетів у Вінніпезі, з подвійним або потрійним склом. Здебільшого міняємо лише склопакет, а рама залишається.',
      name: 'Запітнілі склопакети',
      h1: 'Заміна запітнілих склопакетів',
      lead: 'Туман між шибками означає, що склопакет зіпсувався. Ми замінюємо склопакет — із подвійним або потрійним склом, — і здебільшого ваша рама залишається.',
      alt: 'Зіпсований склопакет: каламутні плями між двома шибками, за пальцем на чистому передньому склі',
      intro: [
        'Склопакет — це два або три скла з сухим герметичним простором між ними. З роками перепади тепла й холоду послаблюють герметик по краю. Усередину потрапляє волога, вологопоглинач у дистанційній рамці насичується, і скло починає запотівати.',
        'Після цього склопакет не можна ні почистити, ні загерметизувати знову — його потрібно замінити.',
      ],
      cols: [
        { h: 'Ознаки того, що склопакет зіпсувався', list: ['Туман або конденсат між шибками, який не стирається ні з того, ні з іншого боку', 'Запотівання, що з’являється і зникає в холодну погоду, — перша ознака розгерметизації', 'Каламутний молочний наліт або сліди води всередині, які залишаються після миття', 'Конденсат у кутах скла — часто там, де виходить утеплювальний газ', 'Тріснуте чи розбите скло або шибка, що виглядає вигнутою чи спотвореною', 'Скло помітно холодніше за сусідні вікна'] },
        { h: 'Навіщо його міняти', list: ['Зіпсований склопакет значною мірою втратив теплоізоляцію, і кімната втрачає через нього тепло', 'Волога всередині накопичується, і видно дедалі гірше', 'Волога всередині може пошкодити покриття скла та дистанційну рамку'], p: ['Здебільшого ми міняємо лише склопакет, а рама залишається; скло подвійне або потрійне, як підходить для вікна. Якщо ж зношена сама рама, доцільніше може бути нове вікно.'], links: [['Типи вікон', '/windows']] },
      ],
      note: 'Конденсат на склі з боку кімнати — інша річ: зазвичай він виникає від вологості в приміщенні, а не через зіпсований склопакет.',
      faq: [
        ['Чи можна почистити або полагодити запітніле вікно?', 'Ні, якщо туман між шибками. Герметизація порушена, волога всередині, тож склопакет потрібно замінити.'],
        ['Чи потрібне повністю нове вікно?', 'Зазвичай ні. Якщо рама і стулка в доброму стані, достатньо замінити лише склопакет.'],
        ['Чи можна замінити склопакет із подвійним склом на потрійне?', 'Часто так, якщо рама вміщує товщий склопакет. Ми перевіряємо це під час заміру.'],
        ['Чому на вікнах конденсат зсередини?', 'Конденсат з боку кімнати зазвичай виникає від вологості в приміщенні, особливо взимку. Це не ознака зіпсованого склопакета.'],
      ],
    },
    wood: {
      title: 'Скло для старих дерев’яних вікон — Вінніпег',
      desc: 'Заміна тріснутого чи розбитого одинарного скла в старих дерев’яних вікнах у Вінніпезі: нове скло й засклення, тож вікно зберігає свій вигляд.',
      name: 'Старі дерев’яні вікна',
      h1: 'Заміна скла в старих дерев’яних вікнах',
      lead: 'У багатьох старих будинках досі стоять дерев’яні вікна з одинарним склом. Коли скло тріскає чи розбивається, ми замінюємо його й засклюємо заново, тож вікно зберігає свій вигляд.',
      alt: 'Старе дерев’яне вікно з тріснутим одинарним склом',
      intro: [
        'Заміна розбитого скла дає старому вікну працювати й виглядати так, як раніше, без заміни всього вікна.',
        'Якщо вікна протягують або дерево вже не відремонтувати, нові ПВХ-вікна часто будуть кращим рішенням надовго.',
      ],
      cols: [
        { h: 'Що ми робимо', list: ['Знімаємо розбите скло й старе засклення', 'Ріжемо нове скло під отвір', 'Вставляємо нове скло й засклюємо його'] },
        { h: 'Ремонтувати чи міняти?', p: ['Якщо рами міцні, нове скло й ущільнювачі продовжать їм життя. Якщо дерево підгнило або вікна сильно протягують, ми чесно про це скажемо — тоді, можливо, краще поставити нове вікно.'], links: [['Типи вікон', '/windows'], ['Фурнітура, ущільнювачі та ремонт вікон', '/service']] },
      ],
    },
    mirrors: {
      title: 'Дзеркала на замір із встановленням — Вінніпег',
      desc: 'Дзеркала на замір із встановленням у Вінніпезі: ванні кімнати, домашні спортзали, зали для танців і йоги, гардеробні та передпокої.',
      name: 'Дзеркала',
      h1: 'Дзеркала на замір із встановленням',
      lead: 'Дзеркала на замір із монтажем на стіну: ванні кімнати, домашні спортзали, зали для танців і йоги, гардеробні та передпокої.',
      alt: 'Велике дзеркало над умивальником у ванній кімнаті',
      intro: [
        'Дзеркало під розмір вашої стіни робить невелику кімнату більшою й світлішою на вигляд. Ми заміряємо стіну, виготовляємо дзеркало за розміром і встановлюємо його.',
      ],
      cols: [
        { h: 'Де ставлять дзеркала', list: ['Над умивальником у ванній', 'Домашні спортзали', 'Зали для танців і йоги', 'Гардеробні', 'Передпокої та коридори'] },
        { h: 'Що нам надіслати', list: ['Фото стіни', 'Приблизну ширину й висоту, яку ви хочете', 'Що заважає: розетки, вимикачі, світильники чи наличники'] },
      ],
    },
    tempered: {
      title: 'Загартоване скло для душу й дверей — Вінніпег',
      desc: 'Загартоване безпечне скло на замір у Вінніпезі: душові кабіни, скляні розсувні двері, перегородки між кімнатами та для домашнього офісу.',
      name: 'Загартоване скло',
      h1: 'Загартоване скло для душу, розсувних дверей і домашнього офісу',
      lead: 'Загартоване безпечне скло для душових кабін і перегородок, розсувних дверей і перегородок між кімнатами, а також для перегородок і дверей домашнього офісу.',
      alt: 'Безрамна скляна душова кабіна',
      intro: [
        'Загартоване скло — це термічно оброблене безпечне скло. Воно значно міцніше за звичайне, а якщо й розіб’ється, то розсипається на дрібні тупі шматочки, а не на гострі уламки.',
        'Для душових кабін безпечне скло обов’язкове.',
      ],
      grid: [
        { h: 'Скло для душу', p: 'Загартоване безпечне скло для душових кабін і перегородок.', img: '/images/glass/shower-card.webp', alt: 'Безрамна скляна душова кабіна' },
        { h: 'Скляні розсувні двері', p: 'Загартоване скло для розсувних дверей і перегородок між кімнатами.', img: '/images/glass/sliding-door-card.webp', alt: 'Скляні розсувні двері між вітальнею та їдальнею' },
        { h: 'Домашній офіс', p: 'Перегородки й двері із загартованого скла для світлого й тихого домашнього офісу.', img: '/images/glass/home-office-card.webp', alt: 'Домашній офіс за скляними перегородками в чорній рамі' },
      ],
      commercial: true,
    },
  },
};

export const details = (lang: Lang) => (lang === 'uk' ? uk : en);
