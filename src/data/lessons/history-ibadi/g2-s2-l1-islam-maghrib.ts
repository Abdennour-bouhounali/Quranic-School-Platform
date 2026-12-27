import type { Lesson } from '../../types'

// Source: Other ressources/Ibadite_History_S4.pdf, pages 1–12 («دخول الإسلام إلى شمال إفريقيا»; even pages from 4 are the English versions).
//   Page 2  — الإشكالية: فُتح معظم بلاد الفرس والروم قبل سنة 23 هـ، بينما استغرق فتح المغرب أكثر من 70 سنة.
//   Page 3  — أوضاع المغرب قبل الإسلام + map «الفتوحات الكبرى في شمال إفريقيا» (route: القيروان، بجاية، المسيلة، تاهرت، طنجة، أغادير، تهودة).
//   Page 5  — بداية الفتوحات + diagram «مراحل الفتح»:
//             الاستكشاف: عمرو بن العاص 23، عبد الله بن سعد 27، معاوية بن حديج 45؛
//             الفتح الحقيقي: عقبة بن نافع 50، أبو المهاجر دينار 55، عقبة 62، زهير بن قيس البلوي 69؛
//             الاستقرار النهائي: حسان بن النعمان 74–85، موسى بن نصير مع طارق بن زياد 85–96.
//   Page 7  — تأسيس مدينة القيروان. Page 9 — طول مدّة الفتح. Page 11 — الملخّص.
// Corrections: the ﷺ glyph after ‘Umar's name (page 2) → رضي الله عنه; «شمال إفريقسا» → شمال إفريقيا.
// The slides' word «البربر» is kept, with «الأمازيغ» added once so that learners link the two names.
// The grandfather/grandson chat is a framing device: every historical statement in it comes from the slides.
// No human figure is illustrated: several of the leaders were Companions.

const IMG = '/images/lessons/islam-maghrib'

export const islamMaghrib: Lesson = {
  id: 'history-ibadi-g2-s2-l1',
  gradeId: 'history-ibadi-g2',
  moduleId: 'history-ibadi-g2',
  semesterId: 'history-ibadi-g2-s2',
  order: 1,
  status: 'published',
  estimatedMinutes: 45,
  cover: `${IMG}/hero.png`,
  coverAlt: {
    ar: 'ساحلٌ قديم في شمال إفريقيا عند الشروق: بحرٌ فيروزيّ وأعمدةٌ أثرية وبساتين وكثبان',
    fr: 'Une côte antique d’Afrique du Nord au lever du soleil : mer turquoise, colonnes en ruine, vergers et dunes',
    en: 'An ancient North African coast at sunrise: turquoise sea, ruined columns, orchards and dunes',
  },
  title: { ar: 'دخول الإسلام إلى شمال إفريقيا', fr: 'L’arrivée de l’islam en Afrique du Nord', en: 'The arrival of Islam in North Africa' },
  description: {
    ar: 'فُتحت بلادٌ كبيرة في سنواتٍ قليلة، إلّا المغرب: أكثر من سبعين سنة! تتبّع القصّة من طرق مصر إلى القيروان إلى شواطئ الأندلس.',
    fr: 'De grands pays s’ouvrirent en quelques années, mais le Maghreb demanda plus de soixante-dix ans ! Suis l’histoire des routes d’Égypte à Kairouan, puis aux rivages d’al-Andalus.',
    en: 'Great lands opened within a few years, but the Maghreb took more than seventy! Follow the story from the roads of Egypt to Kairouan and the shores of al-Andalus.',
  },

  sections: [
    // 01 — Hero (page 2)
    {
      kind: 'hero',
      id: 'hero',
      image: `${IMG}/hero.png`,
      imageAlt: {
        ar: 'ساحلٌ قديم في شمال إفريقيا عند الشروق: بحرٌ فيروزيّ وأعمدةٌ أثرية وبساتين وكثبان',
        fr: 'Une côte antique d’Afrique du Nord au lever du soleil : mer turquoise, colonnes en ruine, vergers et dunes',
        en: 'An ancient North African coast at sunrise: turquoise sea, ruined columns, orchards and dunes',
      },
      title: { ar: 'إشكالية الدرس', fr: 'La question du cours', en: 'The lesson’s question' },
      question: { ar: 'لماذا استغرق فتح المغرب أكثر من 70 سنة؟', fr: 'Pourquoi la conquête du Maghreb dura-t-elle plus de 70 ans ?', en: 'Why did the conquest of the Maghreb take more than 70 years?' },
      intro: {
        ar: 'افتُتح معظم بلاد الفرس والروم قبل سنة 23 هـ. فلم تكد خلافة عمر بن الخطّاب رضي الله عنه تنتهي حتّى انهارت إحدى القوّتين الكبيرتين في ذلك الوقت وضعفت الأخرى، في حين استغرق الفتح الإسلامي للمغرب أكثر من سبعين سنة.',
        fr: 'La plupart des terres de Perse et de Byzance furent conquises avant l’an 23 de l’Hégire. À la fin du califat de ‘Umar ibn al-Khaṭṭāb (qu’Allah l’agrée), l’une des deux grandes puissances du monde s’était effondrée et l’autre était affaiblie. La conquête du Maghreb, elle, prit plus de soixante-dix ans.',
        en: 'Most of the lands of Persia and Byzantium were conquered before 23 AH. By the end of the caliphate of ‘Umar ibn al-Khaṭṭāb (may God be pleased with him), one of the world’s two great powers had collapsed and the other was weakened. The conquest of the Maghreb, though, took more than seventy years.',
      },
    },

    // 02 — Missions
    {
      kind: 'missions',
      id: 'missions',
      title: { ar: 'أربع مهمّات', fr: 'Quatre missions', en: 'Four missions' },
      intro: { ar: 'اضغط على أيّ سؤال لتنتقل إلى محطّته في الدرس.', fr: 'Touche une question pour aller à l’étape qui y répond.', en: 'Tap any question to jump to the step that answers it.' },
      missions: [
        { id: 'm1', target: 'reading-before', question: { ar: 'كيف عاش أهل المغرب قبل الإسلام؟', fr: 'Comment vivait-on au Maghreb avant l’islam ?', en: 'How did people live in the Maghreb before Islam?' }, teaser: { ar: 'قبائل تبحث عن حرّيتها.', fr: 'Des tribus en quête de liberté.', en: 'Tribes seeking their freedom.' } },
        { id: 'm2', target: 'reading-start', question: { ar: 'لماذا كانت المدن تعود إلى ما كانت عليه؟', fr: 'Pourquoi les villes revenaient-elles à leur état d’avant ?', en: 'Why did the cities slip back to how they were?' }, teaser: { ar: 'السرّ في طول الطريق.', fr: 'Le secret : une très longue route.', en: 'The secret: a very long road.' } },
        { id: 'm3', target: 'reading-kairouan', question: { ar: 'لماذا بُنيت القيروان؟', fr: 'Pourquoi bâtir Kairouan ?', en: 'Why was Kairouan built?' }, teaser: { ar: 'مدينةٌ غيّرت كلّ شيء.', fr: 'Une ville qui changea tout.', en: 'A city that changed everything.' } },
        { id: 'm4', target: 'reading-long', question: { ar: 'لماذا قاوم المغاربة الفاتحين؟', fr: 'Pourquoi les Maghrébins résistèrent-ils ?', en: 'Why did the people of the Maghreb resist?' }, teaser: { ar: 'ثمّ صاروا هم من يحمل الرسالة!', fr: 'Puis ce sont eux qui portèrent le message !', en: 'Then they became the ones carrying the message!' } },
      ],
    },

    // 03 — Reading: before Islam (pages 3 and 11)
    {
      kind: 'reading',
      id: 'reading-before',
      title: { ar: 'اقرأ: أوضاع المغرب قبل الإسلام', fr: 'Lis : le Maghreb avant l’islam', en: 'Read: the Maghreb before Islam' },
      intro: { ar: 'من كان يعيش هنا؟ وبماذا كانوا يؤمنون؟', fr: 'Qui vivait ici ? En quoi croyait-on ?', en: 'Who lived here? What did they believe?' },
      image: `${IMG}/tribes.png`,
      imageAlt: { ar: 'قريةٌ جبلية من الحجر والطين، وأشجار زيتونٍ وماعزٌ يرعى', fr: 'Un village de montagne en pierre et en terre, des oliviers et des chèvres', en: 'A mountain village of stone and clay, olive trees and grazing goats' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'أين تقع بلاد المغرب؟', fr: 'Où est le Maghreb ?', en: 'Where is the Maghreb?' },
          text: {
            ar: 'يمتدّ شمال إفريقيا، أو بلاد المغرب، من مصر شرقًا إلى المحيط الأطلسي غربًا، ومن البحر المتوسّط شمالًا إلى الصحراء الكبرى جنوبًا.',
            fr: 'L’Afrique du Nord, ou Maghreb, s’étend de l’Égypte à l’est jusqu’à l’océan Atlantique à l’ouest, et de la mer Méditerranée au nord jusqu’au Sahara au sud.',
            en: 'North Africa, or the Maghreb, stretches from Egypt in the east to the Atlantic Ocean in the west, and from the Mediterranean Sea in the north to the Sahara in the south.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'بلاد القبائل', fr: 'Un pays de tribus', en: 'A land of tribes' },
          text: {
            ar: 'كان التنظيم الاجتماعي في المغرب منذ أقدم العهود قَبَليًّا، يسكنه البربر (الأمازيغ). وكانت أغلب القبائل وثنيّة، وظلّ بعضها على معتقداته القديمة إلى ظهور الإسلام.',
            fr: 'Depuis les temps les plus anciens, la société du Maghreb, pays des Berbères (Amazighs), était organisée en tribus. La plupart étaient païennes, et certaines gardèrent leurs croyances anciennes jusqu’à l’islam.',
            en: 'Since the earliest times, society in the Maghreb, home of the Berbers (Amazigh), was tribal. Most tribes were pagan, and some kept their old beliefs until Islam appeared.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'المسيحية واليهودية', fr: 'Christianisme et judaïsme', en: 'Christianity and Judaism' },
          text: {
            ar: 'وانتشرت المسيحية خاصّةً في المناطق الساحلية، حيث تأثّر السكّان بالرومان. واعتنقت بعض القبائل اليهودية، وبقيت قرونًا بعد الفتح الإسلامي على ديانتها.',
            fr: 'Le christianisme se répandit surtout sur les côtes, où l’on subissait l’influence des Romains. Certaines tribus adoptèrent le judaïsme et le gardèrent encore des siècles après la conquête.',
            en: 'Christianity spread mainly in the coastal areas, where people were influenced by the Romans. Some tribes adopted Judaism and kept their faith for centuries after the Islamic conquest.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'حروبٌ من أجل الحرّية', fr: 'Des guerres pour la liberté', en: 'Wars for freedom' },
          text: {
            ar: 'عاشت بلاد المغرب عصورًا من الاحتلال الأجنبي، ولم يرَ سكّانها الحرّية منذ القرن الثاني قبل الميلاد. فكانوا في حروبٍ دائمة طلبًا للاستقلال: من الرومان، ثمّ الوندال، ثمّ البيزنطيين، حتّى جاء الإسلام فوجدهم على هذه الحال.',
            fr: 'Le Maghreb connut de longues occupations étrangères : ses habitants n’avaient plus goûté la liberté depuis le IIe siècle avant J.-C. Ils luttaient sans cesse pour leur indépendance contre les Romains, puis les Vandales, puis les Byzantins. L’islam les trouva dans cet état.',
            en: 'The Maghreb lived through ages of foreign occupation; its people had not known freedom since the 2nd century BCE. They were always at war for independence: from the Romans, then the Vandals, then the Byzantines. Islam came and found them still in this state.',
          },
        },
      ],
    },

    // 04 — Explorer (pages 3, 9, 11)
    {
      kind: 'explorer',
      id: 'land-explorer',
      title: { ar: 'اكتشف بلاد المغرب', fr: 'Explore le Maghreb', en: 'Explore the Maghreb' },
      intro: { ar: 'أنت تنظر من الصحراء نحو البحر، أي من الجنوب إلى الشمال. اضغط على كلّ نقطة.', fr: 'Tu regardes du désert vers la mer, donc du sud vers le nord. Touche chaque point.', en: 'You are looking from the desert towards the sea, from south to north. Tap each point.' },
      image: `${IMG}/land.png`,
      imageAlt: { ar: 'منظرٌ من الأعلى: كثبانٌ في الأمام، ثمّ جبلٌ عليه قرية، ثمّ سهلٌ أخضر ومدينة، والبحر في الأعلى', fr: 'Vue d’en haut : des dunes au premier plan, une montagne avec un village, une plaine verte et une ville, la mer tout en haut', en: 'A view from above: dunes in front, a mountain with a village, a green plain and a town, the sea at the top' },
      hotspots: [
        { id: 'h-sea', x: 45, y: 9, label: { ar: 'البحر المتوسّط — شمالًا', fr: 'La Méditerranée — au nord', en: 'The Mediterranean — north' }, description: { ar: 'حدّ بلاد المغرب من الشمال، وعلى سواحله استقرّ الروم البيزنطيون.', fr: 'La limite nord du Maghreb. C’est là que les Byzantins étaient installés, sur la côte.', en: 'The Maghreb’s northern limit. The Byzantines were settled along its coast.' } },
        { id: 'h-coast', x: 76, y: 29, label: { ar: 'مدن الساحل', fr: 'Les villes de la côte', en: 'The coastal cities' }, description: { ar: 'استوطنها الروم، وانتشرت فيها المسيحية لتأثّر السكّان بالرومان.', fr: 'Les Byzantins y vivaient, et le christianisme s’y était répandu sous l’influence des Romains.', en: 'The Byzantines lived here, and Christianity had spread through Roman influence.' } },
        { id: 'h-mountain', x: 52, y: 40, label: { ar: 'الجبال والدواخل', fr: 'Les montagnes et l’intérieur', en: 'The mountains and interior' }, description: { ar: 'موطن قبائل البربر، المعتادة على الحرّية وعدم الخضوع للأجنبيّ.', fr: 'Le pays des tribus berbères, habituées à la liberté et refusant de se soumettre à l’étranger.', en: 'Home of the Berber tribes, used to freedom and to refusing foreign rule.' } },
        { id: 'h-east', x: 94, y: 40, label: { ar: 'طريق مصر — شرقًا', fr: 'La route d’Égypte — à l’est', en: 'The road to Egypt — east' }, description: { ar: 'من هنا كانت الجيوش تنطلق، وإليها تعود للراحة والتزوّد.', fr: 'Les armées en partaient, et y revenaient pour se reposer et se ravitailler.', en: 'The armies set out from there, and returned there to rest and resupply.' } },
        { id: 'h-west', x: 5, y: 40, label: { ar: 'المحيط الأطلسي — غربًا', fr: 'L’océan Atlantique — à l’ouest', en: 'The Atlantic Ocean — west' }, description: { ar: 'نهاية بلاد المغرب من جهة الغرب. المسافة إليه من مصر بعيدةٌ جدًّا!', fr: 'Là où finit le Maghreb. Depuis l’Égypte, la distance est immense !', en: 'Where the Maghreb ends. From Egypt, the distance is enormous!' } },
        { id: 'h-desert', x: 35, y: 86, label: { ar: 'الصحراء الكبرى — جنوبًا', fr: 'Le Sahara — au sud', en: 'The Sahara — south' }, description: { ar: 'الحدّ الجنوبي لبلاد المغرب.', fr: 'La limite sud du Maghreb.', en: 'The southern limit of the Maghreb.' } },
      ],
    },

    // 05 — Reading: the beginning (page 5)
    {
      kind: 'reading',
      id: 'reading-start',
      title: { ar: 'اقرأ: بداية الفتوحات في المغرب', fr: 'Lis : les débuts de la conquête', en: 'Read: how the conquest began' },
      intro: { ar: 'لم تكن الفكرة أوّل الأمر أن يتوغّلوا بعيدًا…', fr: 'Au début, il n’était pas question d’aller bien loin…', en: 'At first, no one planned to go very far…' },
      image: `${IMG}/road.png`,
      imageAlt: { ar: 'جَمَلان متعبان في صحراء واسعة، وسلالٌ وأكياسٌ قرب طريقٍ لا ينتهي', fr: 'Deux chameaux fatigués dans un vaste désert, des paniers et des sacs près d’une piste sans fin', en: 'Two tired camels in a vast desert, baskets and sacks beside an endless track' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'حماية الثغور', fr: 'Protéger les frontières', en: 'Protecting the borders' },
          text: {
            ar: 'بعد فتح مصر سنة 21 هـ أخذ الفاتحون يتقدّمون غربًا لحماية الثغور (الحدود) من غارات البيزنطيين المستقرّين في سواحل المغرب. ولم تكن نيّة المسلمين التوغّل غربًا.',
            fr: 'Après la conquête de l’Égypte en 21 H, les conquérants avancèrent vers l’ouest pour protéger les frontières (thughūr) des attaques des Byzantins installés sur les côtes du Maghreb. Ils n’avaient pas l’intention d’aller plus loin.',
            en: 'After the conquest of Egypt in 21 AH, the conquerors moved westward to protect the frontiers (thughūr) from raids by the Byzantines settled on the Maghreb’s coast. They did not intend to push deep into the west.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'عودة الحماس', fr: 'L’élan revient', en: 'Enthusiasm returns' },
          text: {
            ar: 'وظلّت البلاد مجهولةً على المسلمين حتّى سنة 40 هـ، حين عاد الحماس للفاتحين وعلى رأسهم عقبة بن نافع، لنقل الإسلام إلى غرب مصر، أي إلى شمال إفريقيا.',
            fr: 'Le pays resta mal connu des musulmans jusqu’en 40 H. L’élan revint alors, avec ‘Uqba ibn Nāfi‘ en tête, pour porter l’islam à l’ouest de l’Égypte, en Afrique du Nord.',
            en: 'The land remained unknown to the Muslims until 40 AH, when enthusiasm returned to the conquerors, led by ‘Uqba ibn Nāfi‘, to carry Islam west of Egypt, into North Africa.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'مشكلة الطريق', fr: 'Le problème de la route', en: 'The problem of the road' },
          text: {
            ar: 'بين سنتي 40 و50 هـ أخذ المسلمون يرسلون الجيوش من مصر، وكانت الطريق طويلة. فعندما يتوغّلون تكون مؤونة الجيش قد نفدت، فيفتحون مدينةً أو مدينتين ثمّ يعودون بسرعة إلى مصر، لئلّا يقطع الروم عليهم طريق العودة. فتعود تلك المدن إلى ما كانت عليه.',
            fr: 'Entre 40 et 50 H, les armées partaient d’Égypte, et la route était longue. Une fois loin, les vivres étaient épuisés : on prenait une ville ou deux, puis on rentrait vite en Égypte avant que les Byzantins ne coupent la route. Et ces villes redevenaient ce qu’elles étaient.',
            en: 'Between 40 and 50 AH the Muslims sent armies from Egypt, and the road was long. By the time they were deep inside, their supplies had run out; they would take a city or two, then hurry back to Egypt before the Byzantines cut off their return. And those cities went back to how they had been.',
          },
        },
      ],
    },

    // 06 — Chain (page 5)
    {
      kind: 'chain',
      id: 'road-chain',
      title: { ar: 'لماذا لم يثبت الفتح؟', fr: 'Pourquoi rien ne durait ?', en: 'Why did nothing last?' },
      intro: { ar: 'تتبّع جيشًا خرج من مصر، واختر ما حدث في كلّ خطوة.', fr: 'Suis une armée partie d’Égypte et choisis ce qui arrive à chaque pas.', en: 'Follow an army leaving Egypt and choose what happens at each step.' },
      start: { ar: 'يخرج الجيش من مصر نحو المغرب…', fr: 'L’armée quitte l’Égypte vers le Maghreb…', en: 'The army leaves Egypt for the Maghreb…' },
      steps: [
        { id: 's1', prompt: { ar: 'كيف كانت الطريق؟', fr: 'Comment était la route ?', en: 'What was the road like?' }, correct: { ar: 'طويلةً جدًّا', fr: 'Très longue', en: 'Very long' }, distractors: [{ label: { ar: 'قصيرةً وسهلة', fr: 'Courte et facile', en: 'Short and easy' }, hint: { ar: 'تذكّر المسافة من مصر.', fr: 'Pense à la distance depuis l’Égypte.', en: 'Think of the distance from Egypt.' } }] },
        { id: 's2', prompt: { ar: 'فماذا يحدث للمؤونة؟', fr: 'Que deviennent alors les vivres ?', en: 'So what happens to the supplies?' }, correct: { ar: 'تنفد', fr: 'Ils s’épuisent', en: 'They run out' }, distractors: [{ label: { ar: 'تزداد', fr: 'Ils augmentent', en: 'They grow' }, hint: { ar: 'لا توجد مدينةٌ قريبة للتزوّد.', fr: 'Aucune ville proche pour se ravitailler.', en: 'There is no nearby city to resupply in.' } }] },
        { id: 's3', prompt: { ar: 'فماذا يفعل الجيش بعد فتح مدينةٍ أو مدينتين؟', fr: 'Que fait l’armée après une ville ou deux ?', en: 'What does the army do after taking a city or two?' }, correct: { ar: 'يعود بسرعةٍ إلى مصر', fr: 'Elle rentre vite en Égypte', en: 'Hurries back to Egypt' }, distractors: [{ label: { ar: 'يستقرّ في المدينة', fr: 'Elle s’y installe', en: 'Settles in the city' }, hint: { ar: 'كانوا يخشون أن يقطع الروم طريق العودة.', fr: 'On craignait que les Byzantins ne coupent la route du retour.', en: 'They feared the Byzantines would cut off the way back.' } }] },
        { id: 's4', prompt: { ar: 'وماذا يحدث للمدن المفتوحة؟', fr: 'Et que deviennent ces villes ?', en: 'And what happens to those cities?' }, correct: { ar: 'تعود إلى ما كانت عليه', fr: 'Elles redeviennent comme avant', en: 'They go back to how they were' }, distractors: [{ label: { ar: 'تبقى على الإسلام', fr: 'Elles restent musulmanes', en: 'They remain Muslim' }, hint: { ar: 'لم يبقَ أحدٌ يعلّم أهلها.', fr: 'Il n’est resté personne sur place.', en: 'No one had stayed behind.' } }] },
      ],
      ending: { ar: 'الحلّ؟ مدينةٌ في قلب المغرب تكون قاعدةً للفاتحين!', fr: 'La solution ? Une ville au cœur du Maghreb, pour servir de base !', en: 'The solution? A city in the heart of the Maghreb to serve as a base!' },
    },

    // 07 — Reading: Kairouan (page 7)
    {
      kind: 'reading',
      id: 'reading-kairouan',
      title: { ar: 'اقرأ: تأسيس مدينة القيروان', fr: 'Lis : la fondation de Kairouan', en: 'Read: the founding of Kairouan' },
      intro: { ar: 'مدينةٌ جديدة… ودروسٌ صعبة.', fr: 'Une ville nouvelle… et des leçons difficiles.', en: 'A new city… and hard lessons.' },
      image: `${IMG}/kairouan.png`,
      imageAlt: { ar: 'مدينةٌ من الطوب تُبنى في سهلٍ واسع، وأكوام الآجرّ وجَمَلان', fr: 'Une ville de brique en construction dans une vaste plaine, des piles de briques et deux chameaux', en: 'A brick town being built on a wide plain, stacks of bricks and two camels' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'قاعدةٌ في المغرب', fr: 'Une base au Maghreb', en: 'A base in the Maghreb' },
          text: {
            ar: 'كان لا بدّ للمسلمين من مدينةٍ في بلاد المغرب تكون قاعدةً للفتح، ينطلق منها الفاتحون ولا يعودون إلى غاية مصر من أجل الراحة والتزوّد. شغلت هذه الفكرة عقبة بن نافع، حتّى اختار موقعًا وأسّس القيروان سنة 50 هـ.',
            fr: 'Il fallait aux musulmans une ville au Maghreb qui serve de base : on en partirait sans devoir retourner jusqu’en Égypte pour se reposer et se ravitailler. Cette idée occupait ‘Uqba ibn Nāfi‘, qui choisit un site et fonda Kairouan en 50 H.',
            en: 'The Muslims needed a city in the Maghreb as a base, from which they could set out without returning all the way to Egypt for rest and supplies. The idea occupied ‘Uqba ibn Nāfi‘ until he chose a site and founded Kairouan in 50 AH.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'مرحلةٌ جديدة', fr: 'Une nouvelle étape', en: 'A new stage' },
          text: {
            ar: 'ومن القيروان انتقل المسلمون إلى مرحلةٍ جديدة في الفتح والاستقرار في المغرب. وما زال مسجد عقبة بن نافع قائمًا فيها إلى اليوم.',
            fr: 'Avec Kairouan commença une nouvelle étape : conquérir et s’installer. La mosquée de ‘Uqba ibn Nāfi‘ s’y dresse encore aujourd’hui.',
            en: 'With Kairouan the Muslims entered a new stage of conquest and settlement in the Maghreb. The mosque of ‘Uqba ibn Nāfi‘ still stands there today.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'أخطاءٌ مكلفة', fr: 'Des erreurs coûteuses', en: 'Costly mistakes' },
          text: {
            ar: 'إلّا أنّ عدم تقدير الفاتحين للأهالي والإغلاظ عليهم عطّل مسيرة الفتح سنوات. فقُتل عقبة بن نافع عندما لم يُعطِ لزعيم إحدى القبائل مكانته، وقُتل زهير بن قيس لعدم تأمينه خطّ العودة، وانهزم حسّان بن النعمان لعدم تقديره الجيّد لقوّة الجيش المقابل.',
            fr: 'Mais le manque de considération et la dureté envers les habitants freinèrent la conquête pendant des années. ‘Uqba ibn Nāfi‘ fut tué après avoir manqué d’égards envers un chef de tribu ; Zuhayr ibn Qays, faute d’avoir protégé sa route de retour ; et Ḥassān ibn an-Nu‘mān fut battu pour avoir mal évalué la force adverse.',
            en: 'However, the conquerors’ lack of regard for the local people and their harshness held the conquest back for years. ‘Uqba ibn Nāfi‘ was killed after failing to give a tribal chief his due; Zuhayr ibn Qays was killed because he had not secured his way back; and Ḥassān ibn an-Nu‘mān was defeated because he misjudged the strength of the opposing army.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'أسلوبٌ أجدى', fr: 'Une meilleure méthode', en: 'A better way' },
          text: {
            ar: 'لكنّ هذه الحملات علّمت الفاتحين أساليب أجدى: الاستعانة بأهل البلد من المسلمين لدعوة إخوانهم. فبحلول سنة 96 هـ زالت سلطة الروم عن المنطقة، وأخذ نور الهداية طريقه إلى قلوب المغاربة، وأصبحت بلاد المغرب منطقةً مسلمة ومنطلقًا حضاريًّا كبيرًا.',
            fr: 'Ces campagnes leur apprirent une méthode plus efficace : s’appuyer sur les musulmans du pays pour appeler leurs frères. En 96 H, le pouvoir byzantin avait disparu, la lumière de la foi gagnait les cœurs, et le Maghreb devint une terre musulmane et un grand foyer de civilisation.',
            en: 'But these campaigns taught the conquerors better methods: relying on local Muslims to call their own brothers. By 96 AH Byzantine power had gone from the region, the light of guidance was finding its way into hearts, and the Maghreb became a Muslim land and a great centre of civilisation.',
          },
        },
      ],
    },

    // 08 — Balance (page 7)
    {
      kind: 'balance',
      id: 'conquest-balance',
      title: { ar: 'عطّل الفتح أم أنجحه؟', fr: 'Frein ou réussite ?', en: 'Setback or success?' },
      intro: { ar: 'ضع كلّ تصرّفٍ في كفّته.', fr: 'Pose chaque comportement sur son plateau.', en: 'Place each action on its pan.' },
      left: { ar: 'عطّل الفتح', fr: 'A freiné la conquête', en: 'Held it back' },
      right: { ar: 'أنجح الفتح', fr: 'L’a fait réussir', en: 'Made it succeed' },
      weights: [
        { id: 'w1', side: 'left', text: { ar: 'الإغلاظ على الأهالي', fr: 'La dureté envers les habitants', en: 'Harshness to the locals' }, explanation: { ar: 'عطّل مسيرة الفتح سنوات.', fr: 'Elle ralentit la conquête pendant des années.', en: 'It delayed the conquest for years.' } },
        { id: 'w2', side: 'right', text: { ar: 'تأسيس القيروان', fr: 'La fondation de Kairouan', en: 'Founding Kairouan' }, explanation: { ar: 'صارت للفاتحين قاعدةٌ قريبة.', fr: 'Les conquérants eurent enfin une base proche.', en: 'The conquerors now had a base close by.' } },
        { id: 'w3', side: 'left', text: { ar: 'عدم إعطاء زعيم القبيلة مكانته', fr: 'Manquer d’égards envers un chef', en: 'Not giving a chief his due' }, explanation: { ar: 'كان ذلك سبب مقتل عقبة بن نافع.', fr: 'Ce fut la cause de la mort de ‘Uqba ibn Nāfi‘.', en: 'This led to the death of ‘Uqba ibn Nāfi‘.' } },
        { id: 'w4', side: 'right', text: { ar: 'الاستعانة بمسلمي البلد', fr: 'S’appuyer sur les musulmans du pays', en: 'Relying on local Muslims' }, explanation: { ar: 'دعوا إخوانهم فكان ذلك أجدى.', fr: 'Ils appelèrent leurs frères : bien plus efficace.', en: 'They called their own brothers, which worked far better.' } },
        { id: 'w5', side: 'left', text: { ar: 'ترك خطّ العودة بلا حماية', fr: 'Ne pas protéger la route du retour', en: 'Leaving the way back unprotected' }, explanation: { ar: 'هكذا قُتل زهير بن قيس.', fr: 'C’est ainsi que Zuhayr ibn Qays fut tué.', en: 'This is how Zuhayr ibn Qays was killed.' } },
        { id: 'w6', side: 'left', text: { ar: 'سوء تقدير قوّة الخصم', fr: 'Mal évaluer l’adversaire', en: 'Misjudging the opponent' }, explanation: { ar: 'لذلك انهزم حسّان بن النعمان.', fr: 'C’est pourquoi Ḥassān ibn an-Nu‘mān fut battu.', en: 'That is why Ḥassān ibn an-Nu‘mān was defeated.' } },
        { id: 'w7', side: 'right', text: { ar: 'التعلّم من الأخطاء', fr: 'Apprendre de ses erreurs', en: 'Learning from mistakes' }, explanation: { ar: 'علّمتهم الحملات أساليب أجدى.', fr: 'Les campagnes leur apprirent de meilleures méthodes.', en: 'The campaigns taught them better methods.' } },
      ],
    },

    // 09 — Reading: the three stages (page 5 diagram)
    {
      kind: 'reading',
      id: 'reading-stages',
      title: { ar: 'اقرأ: مراحل الفتح الثلاث', fr: 'Lis : les trois étapes', en: 'Read: the three stages' },
      intro: { ar: 'ثلاث مراحل وثمانية قادة. انتبه إلى التواريخ!', fr: 'Trois étapes, huit chefs. Attention aux dates !', en: 'Three stages, eight leaders. Watch the dates!' },
      image: `${IMG}/fortress.png`,
      imageAlt: { ar: 'حصنٌ حجريّ بأبراجٍ على شاطئٍ صخريّ، وسفنٌ شراعية في البحر', fr: 'Une forteresse de pierre à tours sur un rivage rocheux, des voiliers en mer', en: 'A stone fortress with towers on a rocky shore, sailing ships at sea' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: '1. مرحلة الاستكشاف', fr: '1. L’exploration', en: '1. Exploration' },
          text: {
            ar: 'عمرو بن العاص سنة 23 هـ، ثمّ عبد الله بن سعد سنة 27 هـ، ثمّ معاوية بن حُديج سنة 45 هـ.',
            fr: '‘Amr ibn al-‘Āṣ en 23 H, puis ‘Abd Allāh ibn Sa‘d en 27 H, puis Mu‘āwiya ibn Ḥudayj en 45 H.',
            en: '‘Amr ibn al-‘Āṣ in 23 AH, then ‘Abd Allāh ibn Sa‘d in 27 AH, then Mu‘āwiya ibn Ḥudayj in 45 AH.',
          },
        },
        {
          id: 'p2',
          heading: { ar: '2. مرحلة الفتح الحقيقي', fr: '2. La vraie conquête', en: '2. The real conquest' },
          text: {
            ar: 'عقبة بن نافع سنة 50 هـ، ثمّ أبو المهاجر دينار سنة 55 هـ، ثمّ عقبة بن نافع مرّةً ثانية سنة 62 هـ، ثمّ زهير بن قيس البلوي سنة 69 هـ. وفي ميلة بالجزائر جامعٌ يحمل اسم أبي المهاجر دينار.',
            fr: '‘Uqba ibn Nāfi‘ en 50 H, puis Abū al-Muhājir Dīnār en 55 H, de nouveau ‘Uqba en 62 H, puis Zuhayr ibn Qays al-Balawī en 69 H. À Mila, en Algérie, une mosquée porte le nom d’Abū al-Muhājir Dīnār.',
            en: '‘Uqba ibn Nāfi‘ in 50 AH, then Abū al-Muhājir Dīnār in 55 AH, ‘Uqba again in 62 AH, then Zuhayr ibn Qays al-Balawī in 69 AH. In Mila, Algeria, a mosque bears the name of Abū al-Muhājir Dīnār.',
          },
        },
        {
          id: 'p3',
          heading: { ar: '3. مرحلة الاستقرار النهائي', fr: '3. L’installation définitive', en: '3. Final settlement' },
          text: {
            ar: 'حسّان بن النعمان من 74 إلى 85 هـ، ثمّ موسى بن نصير مع طارق بن زياد من 85 إلى 96 هـ.',
            fr: 'Ḥassān ibn an-Nu‘mān de 74 à 85 H, puis Mūsā ibn Nuṣayr avec Ṭāriq ibn Ziyād de 85 à 96 H.',
            en: 'Ḥassān ibn an-Nu‘mān from 74 to 85 AH, then Mūsā ibn Nuṣayr with Ṭāriq ibn Ziyād from 85 to 96 AH.',
          },
        },
      ],
    },

    // 10 — Placement (page 5 diagram)
    {
      kind: 'placement',
      id: 'stages-placement',
      title: { ar: 'في أيّ مرحلة؟', fr: 'À quelle étape ?', en: 'Which stage?' },
      intro: { ar: 'ضع كلّ قائدٍ في مرحلته: اسحبه، أو اضغط البطاقة ثمّ المرحلة.', fr: 'Place chaque chef dans son étape : glisse-le, ou touche la carte puis l’étape.', en: 'Put each leader in his stage: drag, or tap the card and then the stage.' },
      slots: [
        { id: 'explore', label: { ar: 'الاستكشاف', fr: 'Exploration', en: 'Exploration' } },
        { id: 'conquest', label: { ar: 'الفتح الحقيقي', fr: 'Vraie conquête', en: 'Real conquest' } },
        { id: 'settle', label: { ar: 'الاستقرار النهائي', fr: 'Installation définitive', en: 'Final settlement' } },
      ],
      cards: [
        { id: 'k1', slotId: 'explore', label: { ar: 'عمرو بن العاص (23 هـ)', fr: '‘Amr ibn al-‘Āṣ (23 H)', en: '‘Amr ibn al-‘Āṣ (23 AH)' }, hint: { ar: 'هو الأوّل زمنًا.', fr: 'C’est le tout premier.', en: 'He is the very first.' } },
        { id: 'k2', slotId: 'explore', label: { ar: 'عبد الله بن سعد (27 هـ)', fr: '‘Abd Allāh ibn Sa‘d (27 H)', en: '‘Abd Allāh ibn Sa‘d (27 AH)' }, hint: { ar: 'قبل القيروان بكثير.', fr: 'Bien avant Kairouan.', en: 'Long before Kairouan.' } },
        { id: 'k3', slotId: 'explore', label: { ar: 'معاوية بن حُديج (45 هـ)', fr: 'Mu‘āwiya ibn Ḥudayj (45 H)', en: 'Mu‘āwiya ibn Ḥudayj (45 AH)' }, hint: { ar: 'قبل تأسيس القيروان بخمس سنوات.', fr: 'Cinq ans avant la fondation de Kairouan.', en: 'Five years before Kairouan was founded.' } },
        { id: 'k4', slotId: 'conquest', label: { ar: 'عقبة بن نافع (50 و62 هـ)', fr: '‘Uqba ibn Nāfi‘ (50 et 62 H)', en: '‘Uqba ibn Nāfi‘ (50 and 62 AH)' }, hint: { ar: 'مؤسّس القيروان، وبها بدأ الفتح الحقيقي.', fr: 'Le fondateur de Kairouan : là commence la vraie conquête.', en: 'The founder of Kairouan, where the real conquest began.' } },
        { id: 'k5', slotId: 'conquest', label: { ar: 'أبو المهاجر دينار (55 هـ)', fr: 'Abū al-Muhājir Dīnār (55 H)', en: 'Abū al-Muhājir Dīnār (55 AH)' }, hint: { ar: 'جاء بين ولايتي عقبة.', fr: 'Il vint entre les deux périodes de ‘Uqba.', en: 'He came between ‘Uqba’s two periods.' } },
        { id: 'k6', slotId: 'conquest', label: { ar: 'زهير بن قيس البلوي (69 هـ)', fr: 'Zuhayr ibn Qays al-Balawī (69 H)', en: 'Zuhayr ibn Qays al-Balawī (69 AH)' }, hint: { ar: 'جاء بعد عقبة وقبل حسّان.', fr: 'Après ‘Uqba et avant Ḥassān.', en: 'After ‘Uqba and before Ḥassān.' } },
        { id: 'k7', slotId: 'settle', label: { ar: 'حسّان بن النعمان (74–85 هـ)', fr: 'Ḥassān ibn an-Nu‘mān (74–85 H)', en: 'Ḥassān ibn an-Nu‘mān (74–85 AH)' }, hint: { ar: 'بقي أحد عشر عامًا: بداية الاستقرار.', fr: 'Il resta onze ans : le début de l’installation.', en: 'He stayed eleven years: settlement was beginning.' } },
        { id: 'k8', slotId: 'settle', label: { ar: 'موسى بن نصير وطارق (85–96 هـ)', fr: 'Mūsā ibn Nuṣayr et Ṭāriq (85–96 H)', en: 'Mūsā ibn Nuṣayr and Ṭāriq (85–96 AH)' }, hint: { ar: 'انتهت المرحلة سنة 96 هـ بزوال سلطة الروم.', fr: 'L’étape finit en 96 H avec la fin du pouvoir byzantin.', en: 'The stage ended in 96 AH as Byzantine power vanished.' } },
      ],
    },

    // 11 — Journey: the route on the slide's map (page 3)
    {
      kind: 'journey',
      id: 'journey-map',
      title: { ar: 'على خريطة الفتوحات', fr: 'Sur la carte des conquêtes', en: 'On the map of the conquests' },
      intro: { ar: 'اتبع طريق الفتوحات الكبرى كما في خريطة الدرس: من القيروان إلى أقصى الغرب، ثمّ العودة إلى تهودة.', fr: 'Suis la route des grandes conquêtes sur la carte du cours : de Kairouan à l’extrême ouest, puis retour vers Tahūda.', en: 'Follow the route of the great conquests on the lesson’s map: from Kairouan to the far west, then back to Tahūda.' },
      stops: [
        {
          id: 'kairouan',
          name: { ar: 'القيروان', fr: 'Kairouan', en: 'Kairouan' },
          image: `${IMG}/kairouan.png`,
          question: { ar: 'من أسّس القيروان؟', fr: 'Qui fonda Kairouan ?', en: 'Who founded Kairouan?' },
          options: [
            { id: 'a', label: { ar: 'عقبة بن نافع', fr: '‘Uqba ibn Nāfi‘', en: '‘Uqba ibn Nāfi‘' }, correct: true },
            { id: 'b', label: { ar: 'عمرو بن العاص', fr: '‘Amr ibn al-‘Āṣ', en: '‘Amr ibn al-‘Āṣ' }, correct: false, hint: { ar: 'هو من مرحلة الاستكشاف.', fr: 'Il appartient à l’étape d’exploration.', en: 'He belongs to the exploration stage.' } },
            { id: 'c', label: { ar: 'طارق بن زياد', fr: 'Ṭāriq ibn Ziyād', en: 'Ṭāriq ibn Ziyād' }, correct: false, hint: { ar: 'اسمه مرتبطٌ بالأندلس.', fr: 'Son nom est lié à al-Andalus.', en: 'His name is tied to al-Andalus.' } },
          ],
          reveal: { ar: 'أسّسها سنة 50 هـ لتكون قاعدةً للفتح.', fr: 'Il la fonda en 50 H pour servir de base.', en: 'He founded it in 50 AH as a base.' },
        },
        {
          id: 'bejaia',
          name: { ar: 'بجاية ثمّ المسيلة', fr: 'Béjaïa, puis M’sila', en: 'Béjaïa, then M’sila' },
          image: `${IMG}/fortress.png`,
          question: { ar: 'من كان يستوطن السواحل قبل الفتح؟', fr: 'Qui occupait les côtes avant la conquête ?', en: 'Who occupied the coasts before the conquest?' },
          options: [
            { id: 'a', label: { ar: 'الفرس', fr: 'Les Perses', en: 'The Persians' }, correct: false, hint: { ar: 'الفرس في المشرق البعيد.', fr: 'Les Perses étaient loin à l’est.', en: 'The Persians were far to the east.' } },
            { id: 'b', label: { ar: 'الروم البيزنطيون', fr: 'Les Byzantins', en: 'The Byzantines' }, correct: true },
            { id: 'c', label: { ar: 'قريش', fr: 'Quraysh', en: 'Quraysh' }, correct: false, hint: { ar: 'قريش في مكّة.', fr: 'Quraysh était à la Mecque.', en: 'Quraysh was in Makkah.' } },
          ],
          reveal: { ar: 'كان البيزنطيون في السواحل، والبربر في الدواخل والجبال.', fr: 'Les Byzantins tenaient les côtes ; les Berbères vivaient à l’intérieur et dans les montagnes.', en: 'The Byzantines held the coasts; the Berbers lived in the interior and mountains.' },
        },
        {
          id: 'tahert',
          name: { ar: 'تاهرت', fr: 'Tahert', en: 'Tahert' },
          image: `${IMG}/tribes.png`,
          question: { ar: 'كيف كان المجتمع في المغرب منظّمًا؟', fr: 'Comment la société du Maghreb était-elle organisée ?', en: 'How was society in the Maghreb organised?' },
          options: [
            { id: 'a', label: { ar: 'في قبائل', fr: 'En tribus', en: 'In tribes' }, correct: true },
            { id: 'b', label: { ar: 'في مملكةٍ واحدة', fr: 'En un seul royaume', en: 'In one kingdom' }, correct: false, hint: { ar: 'لم يجمعهم ملكٌ واحد.', fr: 'Aucun roi ne les réunissait tous.', en: 'No single king united them.' } },
            { id: 'c', label: { ar: 'في مدنٍ فارسية', fr: 'En cités perses', en: 'In Persian cities' }, correct: false, hint: { ar: 'فكّر في البربر وجبالهم.', fr: 'Pense aux Berbères et à leurs montagnes.', en: 'Think of the Berbers and their mountains.' } },
          ],
          reveal: { ar: 'كان التنظيم قَبَليًّا منذ أقدم العهود. وستسمع عن تاهرت كثيرًا في الدروس القادمة!', fr: 'Une société tribale depuis toujours. Tu entendras encore beaucoup parler de Tahert !', en: 'Tribal since the earliest times. You will hear much more about Tahert soon!' },
        },
        {
          id: 'tangier',
          name: { ar: 'طنجة ثمّ أغادير', fr: 'Tanger, puis Agadir', en: 'Tangier, then Agadir' },
          image: `${IMG}/strait.png`,
          question: { ar: 'أيّ بحرٍ يحدّ المغرب من الغرب؟', fr: 'Qu’est-ce qui borde le Maghreb à l’ouest ?', en: 'What borders the Maghreb to the west?' },
          options: [
            { id: 'a', label: { ar: 'البحر الأحمر', fr: 'La mer Rouge', en: 'The Red Sea' }, correct: false, hint: { ar: 'هذا شرق مصر.', fr: 'Elle est à l’est de l’Égypte.', en: 'That is east of Egypt.' } },
            { id: 'b', label: { ar: 'المحيط الأطلسي', fr: 'L’océan Atlantique', en: 'The Atlantic Ocean' }, correct: true },
            { id: 'c', label: { ar: 'الخليج', fr: 'Le Golfe', en: 'The Gulf' }, correct: false, hint: { ar: 'الخليج في المشرق.', fr: 'Le Golfe est en Orient.', en: 'The Gulf is in the East.' } },
          ],
          reveal: { ar: 'وصلت إلى أقصى المغرب! ومن هنا سيعبر المسلمون إلى الأندلس.', fr: 'Te voici à l’extrême ouest ! D’ici, les musulmans passeront en al-Andalus.', en: 'You have reached the far west! From here the Muslims would cross to al-Andalus.' },
        },
        {
          id: 'tahuda',
          name: { ar: 'العودة إلى تهودة', fr: 'Retour vers Tahūda', en: 'Back to Tahūda' },
          image: `${IMG}/road.png`,
          question: { ar: 'لماذا قُتل عقبة بن نافع؟', fr: 'Pourquoi ‘Uqba ibn Nāfi‘ fut-il tué ?', en: 'Why was ‘Uqba ibn Nāfi‘ killed?' },
          options: [
            { id: 'a', label: { ar: 'لم يعطِ زعيم قبيلةٍ مكانته', fr: 'Il manqua d’égards envers un chef de tribu', en: 'He did not give a tribal chief his due' }, correct: true },
            { id: 'b', label: { ar: 'ضلّ الطريق في الصحراء', fr: 'Il se perdit dans le désert', en: 'He got lost in the desert' }, correct: false, hint: { ar: 'السبب يتعلّق بمعاملة الناس.', fr: 'La cause tient à la manière de traiter les gens.', en: 'The cause was about how people were treated.' } },
            { id: 'c', label: { ar: 'غرقت سفينته', fr: 'Son navire coula', en: 'His ship sank' }, correct: false, hint: { ar: 'كان طريقه في البرّ.', fr: 'Il voyageait par la terre.', en: 'He was travelling overland.' } },
          ],
          reveal: { ar: 'درسٌ كبير: احترام الناس مفتاح قلوبهم.', fr: 'Une grande leçon : respecter les gens ouvre leurs cœurs.', en: 'A great lesson: respecting people is the key to their hearts.' },
        },
      ],
      arrival: { ar: 'قطعت المغرب كلّه! الآن تفهم لماذا كانت المسافة من أسباب طول الفتح.', fr: 'Tu as traversé tout le Maghreb ! Tu comprends pourquoi la distance fit durer la conquête.', en: 'You crossed the whole Maghreb! Now you see why distance made the conquest so long.' },
    },

    // 12 — Reading: why so long (pages 9 and 11)
    {
      kind: 'reading',
      id: 'reading-long',
      title: { ar: 'اقرأ: لماذا طالت المدّة؟', fr: 'Lis : pourquoi si longtemps ?', en: 'Read: why so long?' },
      intro: { ar: 'هنا جواب إشكالية الدرس!', fr: 'Voici la réponse à la question du cours !', en: 'Here is the answer to the lesson’s question!' },
      image: `${IMG}/mosque.png`,
      imageAlt: { ar: 'قاعة صلاةٍ قديمة بأعمدةٍ من الرخام وأقواسٍ من الآجرّ يدخلها ضوءٌ ذهبيّ', fr: 'Une ancienne salle de prière aux colonnes de marbre et arcs de brique, traversée d’une lumière dorée', en: 'An old prayer hall with marble columns and brick arches, lit by golden light' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'مقارنةٌ مدهشة', fr: 'Une comparaison étonnante', en: 'A surprising comparison' },
          text: {
            ar: 'استغرق المسلمون أكثر من 70 سنة لتحرير شمال إفريقيا من الروم الذين ظلّوا يستوطنون السواحل، وإسلام البربر الذين يستوطنون الدواخل والجبال. أمّا العراق والشام ومصر فدخلها الإسلام في سنواتٍ قليلة جدًّا، وأخذ أهلها ينشرونه بينهم.',
            fr: 'Il fallut plus de 70 ans pour libérer l’Afrique du Nord des Byzantins, installés sur les côtes, et pour que les Berbères de l’intérieur et des montagnes embrassent l’islam. En Irak, au Shām et en Égypte, l’islam entra en très peu d’années, et les habitants le répandirent entre eux.',
            en: 'It took the Muslims more than 70 years to free North Africa from the Byzantines who still held the coasts, and for the Berbers of the interior and mountains to accept Islam. Iraq, Shām and Egypt received Islam within very few years, and their people began spreading it among themselves.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'مقاومةٌ شديدة', fr: 'Une forte résistance', en: 'Fierce resistance' },
          text: {
            ar: 'قاوم المغاربة الفاتحين مقاومةً شديدة لم تعترضهم في أيّ بلدٍ فتحوه. فقد ألِفوا حرب الغرباء لطول صراعهم مع الغزاة المتعاقبين، وتعوّدوا على الحرّية وعدم الخضوع للأجنبيّ، فحسبوا المسلمين غزاةً مثل من سبقهم.',
            fr: 'Les Maghrébins résistèrent comme nulle part ailleurs. À force de lutter contre des envahisseurs successifs, ils avaient l’habitude de combattre l’étranger ; attachés à leur liberté, ils prirent les musulmans pour des envahisseurs comme les autres.',
            en: 'The people of the Maghreb resisted more fiercely than any other land. After their long struggle against one invader after another they were used to fighting strangers; attached to freedom and unwilling to submit to outsiders, they took the Muslims for invaders like those before.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'ثمّ فهموا الإسلام', fr: 'Puis ils comprirent l’islam', en: 'Then they understood Islam' },
          text: {
            ar: 'ولمّا فهموا الإسلام اعتنقوه، حتّى إنّهم أسهموا مباشرةً في فتح الأندلس بقيادة طارق بن زياد.',
            fr: 'Quand ils comprirent l’islam, ils l’embrassèrent, au point de participer directement à la conquête d’al-Andalus sous le commandement de Ṭāriq ibn Ziyād.',
            en: 'Once they understood Islam they embraced it, and even took a direct part in the conquest of al-Andalus under Ṭāriq ibn Ziyād.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'الأسباب والنتائج', fr: 'Causes et résultats', en: 'Causes and results' },
          text: {
            ar: 'كان للفتح ثلاثة أسباب: نشر الإسلام بين السكّان، وتحرير المغرب من الروم، وتوسيع رقعة الإسلام. وثلاث نتائج: اهتداء سكّان المغرب إلى الإسلام، ونهاية الروم في المغرب، ونقل الإسلام إلى الأندلس.',
            fr: 'La conquête eut trois buts : répandre l’islam parmi les habitants, libérer le Maghreb des Byzantins, étendre le territoire de l’islam. Et trois résultats : les habitants embrassèrent l’islam, le pouvoir byzantin prit fin, et l’islam passa en al-Andalus.',
            en: 'The conquest had three aims: spreading Islam among the people, freeing the Maghreb from the Byzantines, and widening the lands of Islam. And three results: the people of the Maghreb found their way to Islam, Byzantine rule there ended, and Islam was carried to al-Andalus.',
          },
        },
      ],
    },

    // 13 — Chat: grandfather and grandson (pages 7, 9, 11)
    {
      kind: 'chat',
      id: 'chat-grandfather',
      title: { ar: 'اسأل جدّك', fr: 'Demande à ton grand-père', en: 'Ask your grandfather' },
      intro: { ar: 'حوارٌ متخيَّل بين حفيدٍ وجدّه عن قصّة المغرب. ساعد الجدّ على اختيار الجواب الصحيح.', fr: 'Un dialogue imaginé entre un petit-fils et son grand-père sur l’histoire du Maghreb. Aide le grand-père à donner la bonne réponse.', en: 'An imagined conversation between a grandson and his grandfather about the Maghreb’s story. Help the grandfather give the right answer.' },
      image: `${IMG}/dawn.png`,
      imageAlt: { ar: 'قريةٌ على سفحٍ أخضر بين أشجار الزيتون وجدولٌ عند شروق الشمس', fr: 'Un village sur une pente verte parmi les oliviers, un ruisseau au lever du soleil', en: 'A village on a green slope among olive trees, a stream at sunrise' },
      speakers: [
        { id: 'hafid', name: { ar: 'الحفيد', fr: 'Le petit-fils', en: 'The grandson' }, avatar: '🌱', side: 'start', tone: 'gold' },
        { id: 'jadd', name: { ar: 'الجدّ', fr: 'Le grand-père', en: 'The grandfather' }, avatar: '🌳', side: 'end', tone: 'emerald' },
      ],
      steps: [
        { type: 'msg', id: 's1', who: 'hafid', text: { ar: 'جدّي، قرأت أنّ العراق والشام فُتحا في سنواتٍ قليلة. فلماذا طال الأمر عندنا؟', fr: 'Grand-père, j’ai lu que l’Irak et le Shām furent conquis en peu d’années. Pourquoi si longtemps chez nous ?', en: 'Grandfather, I read that Iraq and Shām were conquered in a few years. Why did it take so long here?' } },
        {
          type: 'reply', id: 's2', who: 'jadd',
          prompt: { ar: 'بماذا يجيب الجدّ؟', fr: 'Que répond le grand-père ?', en: 'What does the grandfather answer?' },
          options: [
            { id: 'a', correct: true, label: { ar: 'كانت المسافة بعيدة، وأجدادنا ألِفوا الحرّية وحرب الغرباء.', fr: 'La distance était grande, et nos ancêtres étaient habitués à la liberté et à combattre l’étranger.', en: 'The distance was great, and our ancestors were used to freedom and to fighting strangers.' }, hint: { ar: 'أحسنت! سببان في جملةٍ واحدة.', fr: 'Bravo ! Deux raisons en une phrase.', en: 'Well done! Two reasons in one sentence.' } },
            { id: 'b', correct: false, label: { ar: 'لأنّ المغرب كان خاليًا من السكّان.', fr: 'Parce que le Maghreb était vide d’habitants.', en: 'Because no one lived in the Maghreb.' }, hint: { ar: 'بل كانت فيه قبائل كثيرة.', fr: 'Au contraire, de nombreuses tribus y vivaient.', en: 'On the contrary, many tribes lived there.' } },
          ],
        },
        { type: 'msg', id: 's3', who: 'hafid', text: { ar: 'وهل كانوا يكرهون الإسلام؟', fr: 'Est-ce qu’ils détestaient l’islam ?', en: 'Did they hate Islam?' } },
        {
          type: 'reply', id: 's4', who: 'jadd',
          prompt: { ar: 'ما الجواب الصحيح؟', fr: 'Quelle est la bonne réponse ?', en: 'What is the right answer?' },
          options: [
            { id: 'a', correct: false, label: { ar: 'نعم، ولم يُسلموا أبدًا.', fr: 'Oui, et ils ne l’embrassèrent jamais.', en: 'Yes, and they never accepted it.' }, hint: { ar: 'تذكّر من شارك في فتح الأندلس!', fr: 'Souviens-toi de qui participa à la conquête d’al-Andalus !', en: 'Remember who took part in the conquest of al-Andalus!' } },
            { id: 'b', correct: true, label: { ar: 'لا، حسبوا المسلمين غزاةً كمن سبقهم، ولمّا فهموا الإسلام اعتنقوه.', fr: 'Non : ils prirent les musulmans pour des envahisseurs. Quand ils comprirent l’islam, ils l’embrassèrent.', en: 'No: they took the Muslims for invaders. Once they understood Islam, they embraced it.' }, hint: { ar: 'صحيح! الفهم غيّر كلّ شيء.', fr: 'Exact ! Comprendre changea tout.', en: 'Right! Understanding changed everything.' } },
          ],
        },
        { type: 'msg', id: 's5', who: 'hafid', text: { ar: 'وكيف وصل الإسلام إلى قلوبهم؟', fr: 'Et comment l’islam toucha-t-il leurs cœurs ?', en: 'And how did Islam reach their hearts?' } },
        {
          type: 'reply', id: 's6', who: 'jadd',
          prompt: { ar: 'ما الأسلوب الأجدى؟', fr: 'Quelle méthode fut la plus efficace ?', en: 'Which method worked best?' },
          options: [
            { id: 'a', correct: true, label: { ar: 'بأهل البلد من المسلمين: دعوا إخوانهم بأنفسهم.', fr: 'Grâce aux musulmans du pays, qui appelèrent eux-mêmes leurs frères.', en: 'Through local Muslims, who called their own brothers.' }, hint: { ar: 'أحسنت! هذا ما تعلّمه الفاتحون.', fr: 'Bravo ! C’est ce que les conquérants apprirent.', en: 'Well done! That is what the conquerors learned.' } },
            { id: 'b', correct: false, label: { ar: 'بالإغلاظ عليهم.', fr: 'En étant dur avec eux.', en: 'By being harsh with them.' }, hint: { ar: 'الإغلاظ هو ما عطّل الفتح سنوات.', fr: 'La dureté a justement freiné la conquête.', en: 'Harshness is exactly what held the conquest back.' } },
          ],
        },
        { type: 'msg', id: 's7', who: 'jadd', text: { ar: 'ومنذ سنة 96 هـ، يا بنيّ، صار المغرب بلدًا مسلمًا ومنطلقًا حضاريًّا كبيرًا.', fr: 'Et depuis l’an 96, mon enfant, le Maghreb est une terre musulmane et un grand foyer de civilisation.', en: 'And since 96 AH, my child, the Maghreb has been a Muslim land and a great centre of civilisation.' } },
      ],
    },

    // 14 — Swipe (pages 9 and 11)
    {
      kind: 'swipe',
      id: 'cause-result',
      title: { ar: 'سببٌ لطول الفتح أم نتيجةٌ له؟', fr: 'Cause de la durée ou résultat ?', en: 'Reason it took long, or result?' },
      intro: { ar: 'اسحب كلّ بطاقةٍ إلى جهتها.', fr: 'Glisse chaque carte du bon côté.', en: 'Swipe each card to its side.' },
      left: { label: { ar: 'سببٌ لطول المدّة', fr: 'Pourquoi ce fut long', en: 'Why it took long' }, tag: { ar: 'سبب', fr: 'Cause', en: 'Cause' } },
      right: { label: { ar: 'نتيجةٌ للفتح', fr: 'Résultat de la conquête', en: 'Result of the conquest' }, tag: { ar: 'نتيجة', fr: 'Résultat', en: 'Result' } },
      cards: [
        { id: 'c1', side: 'left', who: { ar: 'الطريق', fr: 'La route', en: 'The road' }, deed: { ar: 'بُعد المسافة عن مصر', fr: 'La distance depuis l’Égypte', en: 'The distance from Egypt' }, explanation: { ar: 'كانت مؤونة الجيش تنفد قبل إتمام الفتح.', fr: 'Les vivres s’épuisaient avant la fin.', en: 'Supplies ran out before the job was done.' } },
        { id: 'c2', side: 'right', who: { ar: 'الأندلس', fr: 'Al-Andalus', en: 'Al-Andalus' }, deed: { ar: 'انتقال الإسلام إليها', fr: 'L’islam y est porté', en: 'Islam is carried there' }, explanation: { ar: 'أسهم المغاربة في فتحها بقيادة طارق بن زياد.', fr: 'Les Maghrébins y participèrent avec Ṭāriq ibn Ziyād.', en: 'The people of the Maghreb took part under Ṭāriq ibn Ziyād.' } },
        { id: 'c3', side: 'left', who: { ar: 'البربر', fr: 'Les Berbères', en: 'The Berbers' }, deed: { ar: 'مقاومتهم الشديدة', fr: 'Leur forte résistance', en: 'Their fierce resistance' }, explanation: { ar: 'تعوّدوا على الحرّية وعدم الخضوع للأجنبيّ.', fr: 'Ils étaient habitués à la liberté.', en: 'They were used to freedom from outsiders.' } },
        { id: 'c4', side: 'right', who: { ar: 'الروم', fr: 'Les Byzantins', en: 'The Byzantines' }, deed: { ar: 'نهاية وجودهم في المغرب', fr: 'La fin de leur présence au Maghreb', en: 'The end of their presence in the Maghreb' }, explanation: { ar: 'زالت سلطتهم بحلول سنة 96 هـ.', fr: 'Leur pouvoir avait disparu en 96 H.', en: 'Their power had gone by 96 AH.' } },
        { id: 'c5', side: 'left', who: { ar: 'السكّان', fr: 'Les habitants', en: 'The people' }, deed: { ar: 'ظنّهم أنّ المسلمين غزاة', fr: 'Ils croient les musulmans envahisseurs', en: 'Thinking the Muslims were invaders' }, explanation: { ar: 'لأنّ الغزاة تعاقبوا عليهم قرونًا.', fr: 'Des envahisseurs s’étaient succédé pendant des siècles.', en: 'Invaders had followed one another for centuries.' } },
        { id: 'c6', side: 'right', who: { ar: 'أهل المغرب', fr: 'Les gens du Maghreb', en: 'The people of the Maghreb' }, deed: { ar: 'اهتداؤهم إلى الإسلام', fr: 'Ils embrassent l’islam', en: 'Finding their way to Islam' }, explanation: { ar: 'أصبح المغرب منطقةً مسلمة.', fr: 'Le Maghreb devint une terre musulmane.', en: 'The Maghreb became a Muslim land.' } },
      ],
    },

    // 15 — Timeline
    {
      kind: 'timeline',
      id: 'timeline',
      title: { ar: 'سبعون سنةً في سبع محطّات', fr: 'Soixante-dix ans en sept étapes', en: 'Seventy years in seven stops' },
      intro: { ar: 'اضغط على كلّ محطّة. احفظ التاريخين: 50 و96!', fr: 'Touche chaque étape. Retiens deux dates : 50 et 96 !', en: 'Tap each stop. Remember two dates: 50 and 96!' },
      steps: [
        { id: 't1', period: { ar: '21 هـ', fr: '21 H', en: '21 AH' }, label: { ar: 'فتح مصر', fr: 'Conquête de l’Égypte', en: 'Conquest of Egypt' }, detail: { ar: 'ثمّ التقدّم غربًا لحماية الثغور من البيزنطيين.', fr: 'Puis on avance vers l’ouest pour protéger les frontières.', en: 'Then a move west to protect the frontiers from the Byzantines.' } },
        { id: 't2', period: { ar: '23–45 هـ', fr: '23–45 H', en: '23–45 AH' }, label: { ar: 'مرحلة الاستكشاف', fr: 'L’exploration', en: 'Exploration' }, detail: { ar: 'عمرو بن العاص، وعبد الله بن سعد، ومعاوية بن حُديج.', fr: '‘Amr ibn al-‘Āṣ, ‘Abd Allāh ibn Sa‘d, Mu‘āwiya ibn Ḥudayj.', en: '‘Amr ibn al-‘Āṣ, ‘Abd Allāh ibn Sa‘d, Mu‘āwiya ibn Ḥudayj.' } },
        { id: 't3', period: { ar: '50 هـ', fr: '50 H', en: '50 AH' }, label: { ar: 'تأسيس القيروان', fr: 'Fondation de Kairouan', en: 'Founding of Kairouan' }, detail: { ar: 'أسّسها عقبة بن نافع قاعدةً للفتح.', fr: '‘Uqba ibn Nāfi‘ la fonde comme base.', en: '‘Uqba ibn Nāfi‘ founds it as a base.' } },
        { id: 't4', period: { ar: '55–69 هـ', fr: '55–69 H', en: '55–69 AH' }, label: { ar: 'الفتح الحقيقي', fr: 'La vraie conquête', en: 'The real conquest' }, detail: { ar: 'أبو المهاجر دينار (55)، ثمّ عقبة ثانيةً (62)، ثمّ زهير بن قيس البلوي (69).', fr: 'Abū al-Muhājir Dīnār (55), ‘Uqba de nouveau (62), Zuhayr ibn Qays al-Balawī (69).', en: 'Abū al-Muhājir Dīnār (55), ‘Uqba again (62), Zuhayr ibn Qays al-Balawī (69).' } },
        { id: 't5', period: { ar: '74–85 هـ', fr: '74–85 H', en: '74–85 AH' }, label: { ar: 'حسّان بن النعمان', fr: 'Ḥassān ibn an-Nu‘mān', en: 'Ḥassān ibn an-Nu‘mān' }, detail: { ar: 'بداية الاستقرار النهائي، رغم هزيمةٍ سببها سوء تقدير قوّة الخصم.', fr: 'Début de l’installation définitive, malgré une défaite pour avoir mal évalué l’adversaire.', en: 'Final settlement begins, despite a defeat from misjudging the opponent.' } },
        { id: 't6', period: { ar: '85–96 هـ', fr: '85–96 H', en: '85–96 AH' }, label: { ar: 'موسى بن نصير وطارق بن زياد', fr: 'Mūsā ibn Nuṣayr et Ṭāriq ibn Ziyād', en: 'Mūsā ibn Nuṣayr and Ṭāriq ibn Ziyād' }, detail: { ar: 'المغاربة يسهمون في فتح الأندلس بقيادة طارق.', fr: 'Les Maghrébins participent à la conquête d’al-Andalus avec Ṭāriq.', en: 'The people of the Maghreb join the conquest of al-Andalus under Ṭāriq.' } },
        { id: 't7', period: { ar: '96 هـ', fr: '96 H', en: '96 AH' }, label: { ar: 'المغرب بلدٌ مسلم', fr: 'Le Maghreb, terre musulmane', en: 'The Maghreb, a Muslim land' }, detail: { ar: 'زالت سلطة الروم، وصار المغرب منطلقًا حضاريًّا كبيرًا.', fr: 'Le pouvoir byzantin a disparu ; le Maghreb devient un grand foyer de civilisation.', en: 'Byzantine power is gone; the Maghreb becomes a great centre of civilisation.' } },
      ],
    },

    // 16 — Memory
    {
      kind: 'memory',
      id: 'leaders-memory',
      title: { ar: 'قادةٌ وأدوار', fr: 'Des chefs et leurs rôles', en: 'Leaders and roles' },
      intro: { ar: 'احفظ كلّ اسمٍ وما يميّزه قبل أن تنقلب البطاقات!', fr: 'Mémorise chaque nom et ce qui le distingue avant que les cartes ne se retournent !', en: 'Memorise each name and what marks it before the cards flip!' },
      cards: [
        { id: 'uqba', label: { ar: 'عقبة بن نافع', fr: '‘Uqba ibn Nāfi‘', en: '‘Uqba ibn Nāfi‘' }, category: { ar: 'مؤسّس القيروان', fr: 'Fondateur de Kairouan', en: 'Founder of Kairouan' } },
        { id: 'muhajir', label: { ar: 'أبو المهاجر دينار', fr: 'Abū al-Muhājir Dīnār', en: 'Abū al-Muhājir Dīnār' }, category: { ar: 'جامعٌ باسمه في ميلة', fr: 'Une mosquée à Mila', en: 'A mosque in Mila' } },
        { id: 'zuhayr', label: { ar: 'زهير بن قيس', fr: 'Zuhayr ibn Qays', en: 'Zuhayr ibn Qays' }, category: { ar: 'لم يؤمّن خطّ العودة', fr: 'Route de retour non protégée', en: 'Way back left unsecured' } },
        { id: 'hassan', label: { ar: 'حسّان بن النعمان', fr: 'Ḥassān ibn an-Nu‘mān', en: 'Ḥassān ibn an-Nu‘mān' }, category: { ar: 'الاستقرار من 74 هـ', fr: 'Installation dès 74 H', en: 'Settlement from 74 AH' } },
        { id: 'tariq', label: { ar: 'طارق بن زياد', fr: 'Ṭāriq ibn Ziyād', en: 'Ṭāriq ibn Ziyād' }, category: { ar: 'فتح الأندلس', fr: 'Conquête d’al-Andalus', en: 'Conquest of al-Andalus' } },
        { id: 'amr', label: { ar: 'عمرو بن العاص', fr: '‘Amr ibn al-‘Āṣ', en: '‘Amr ibn al-‘Āṣ' }, category: { ar: 'الاستكشاف 23 هـ', fr: 'Exploration, 23 H', en: 'Exploration, 23 AH' } },
      ],
      rounds: [
        { id: 'r1', question: { ar: 'أين مؤسّس القيروان؟', fr: 'Où est le fondateur de Kairouan ?', en: 'Where is the founder of Kairouan?' }, correctIds: ['uqba'] },
        { id: 'r2', question: { ar: 'أين القائدان من مرحلة الاستقرار النهائي؟', fr: 'Où sont les deux chefs de l’installation définitive ?', en: 'Where are the two leaders of the final settlement?' }, correctIds: ['hassan', 'tariq'] },
        { id: 'r3', question: { ar: 'أين من ارتبط اسمه بجامع ميلة؟', fr: 'Où est celui dont la mosquée de Mila porte le nom ?', en: 'Where is the one whose name the mosque of Mila bears?' }, correctIds: ['muhajir'] },
      ],
    },

    // 17 — Blitz
    {
      kind: 'blitz',
      id: 'blitz',
      title: { ar: 'جولة سريعة', fr: 'Manche éclair', en: 'Speed round' },
      intro: { ar: 'اثنتا عشرة ثانية لكلّ عبارة — صحيحة أم خاطئة؟', fr: 'Douze secondes par affirmation — vrai ou faux ?', en: 'Twelve seconds per statement — true or false?' },
      secondsPerCard: 12,
      statements: [
        { id: 'b1', answer: true, text: { ar: 'استغرق فتح المغرب أكثر من 70 سنة.', fr: 'La conquête du Maghreb dura plus de 70 ans.', en: 'The conquest of the Maghreb took more than 70 years.' }, explanation: { ar: 'بينما فُتح العراق والشام ومصر في سنواتٍ قليلة.', fr: 'Alors que l’Irak, le Shām et l’Égypte prirent peu d’années.', en: 'While Iraq, Shām and Egypt took only a few.' } },
        { id: 'b2', answer: false, text: { ar: 'كان كلّ سكّان المغرب قبل الإسلام مسيحيّين.', fr: 'Avant l’islam, tous les Maghrébins étaient chrétiens.', en: 'Before Islam, everyone in the Maghreb was Christian.' }, explanation: { ar: 'أغلب القبائل وثنيّة، وبعضها مسيحيّ أو يهوديّ.', fr: 'La plupart des tribus étaient païennes, d’autres chrétiennes ou juives.', en: 'Most tribes were pagan; some were Christian or Jewish.' } },
        { id: 'b3', answer: true, text: { ar: 'أُسّست القيروان سنة 50 هـ.', fr: 'Kairouan fut fondée en 50 H.', en: 'Kairouan was founded in 50 AH.' }, explanation: { ar: 'أسّسها عقبة بن نافع.', fr: 'Par ‘Uqba ibn Nāfi‘.', en: 'By ‘Uqba ibn Nāfi‘.' } },
        { id: 'b4', answer: false, text: { ar: 'كان المسلمون ينوون منذ البداية التوغّل في المغرب.', fr: 'Dès le début, les musulmans voulaient pénétrer loin au Maghreb.', en: 'From the start the Muslims meant to push deep into the Maghreb.' }, explanation: { ar: 'أرادوا أوّلًا حماية الثغور فقط.', fr: 'Au début, ils voulaient seulement protéger les frontières.', en: 'At first they only wanted to protect the frontiers.' } },
        { id: 'b5', answer: false, text: { ar: 'ساعد الإغلاظ على الأهالي في تسريع الفتح.', fr: 'La dureté envers les habitants accéléra la conquête.', en: 'Harshness to the locals sped up the conquest.' }, explanation: { ar: 'بل عطّل مسيرته سنوات.', fr: 'Au contraire, elle la freina pendant des années.', en: 'On the contrary, it delayed it for years.' } },
        { id: 'b6', answer: true, text: { ar: 'أسهم المغاربة في فتح الأندلس.', fr: 'Les Maghrébins participèrent à la conquête d’al-Andalus.', en: 'The people of the Maghreb took part in conquering al-Andalus.' }, explanation: { ar: 'بقيادة طارق بن زياد.', fr: 'Sous le commandement de Ṭāriq ibn Ziyād.', en: 'Under the command of Ṭāriq ibn Ziyād.' } },
        { id: 'b7', answer: false, text: { ar: 'يحدّ المغرب من الجنوب البحر المتوسّط.', fr: 'La Méditerranée borde le Maghreb au sud.', en: 'The Mediterranean lies to the south of the Maghreb.' }, explanation: { ar: 'المتوسّط شمالًا، والصحراء الكبرى جنوبًا.', fr: 'La Méditerranée est au nord, le Sahara au sud.', en: 'The Mediterranean is north, the Sahara south.' } },
        { id: 'b8', answer: true, text: { ar: 'زالت سلطة الروم عن المغرب بحلول سنة 96 هـ.', fr: 'En 96 H, le pouvoir byzantin avait quitté le Maghreb.', en: 'By 96 AH Byzantine power had gone from the Maghreb.' }, explanation: { ar: 'وصار المغرب منطقةً مسلمة.', fr: 'Et le Maghreb était devenu une terre musulmane.', en: 'And the Maghreb had become a Muslim land.' } },
      ],
    },

    // 18 — Quiz
    {
      kind: 'quiz',
      id: 'quiz',
      title: { ar: 'اختبر معلوماتك', fr: 'Teste tes connaissances', en: 'Test your knowledge' },
      intro: { ar: 'أسئلةٌ متنوّعة تجمع الدرس كلّه.', fr: 'Des questions variées sur toute la leçon.', en: 'Varied questions covering the whole lesson.' },
      questions: [
        {
          id: 'q-order', type: 'ordering',
          question: { ar: 'رتّب من احتلّ المغرب أو دخله، من الأقدم إلى الأحدث', fr: 'Range ceux qui sont venus au Maghreb, du plus ancien au plus récent', en: 'Order those who came to the Maghreb, earliest first' },
          items: [
            { id: 'o1', label: { ar: 'الرومان', fr: 'Les Romains', en: 'The Romans' } },
            { id: 'o2', label: { ar: 'الوندال', fr: 'Les Vandales', en: 'The Vandals' } },
            { id: 'o3', label: { ar: 'البيزنطيون', fr: 'Les Byzantins', en: 'The Byzantines' } },
            { id: 'o4', label: { ar: 'المسلمون', fr: 'Les musulmans', en: 'The Muslims' } },
          ],
          explanation: { ar: 'الرومان ثمّ الوندال ثمّ البيزنطيون، ثمّ جاء الإسلام.', fr: 'Romains, puis Vandales, puis Byzantins ; ensuite vint l’islam.', en: 'Romans, then Vandals, then Byzantines; then Islam came.' },
        },
        {
          id: 'q-why-city', type: 'mcq',
          question: { ar: 'لماذا احتاج المسلمون إلى مدينةٍ في المغرب؟', fr: 'Pourquoi fallait-il une ville au Maghreb ?', en: 'Why did the Muslims need a city in the Maghreb?' },
          options: [
            { id: 'a', label: { ar: 'لتكون قاعدةً تغنيهم عن العودة إلى مصر', fr: 'Pour avoir une base sans retourner en Égypte', en: 'As a base, without returning to Egypt' } },
            { id: 'b', label: { ar: 'لبيع الزيتون', fr: 'Pour vendre des olives', en: 'To sell olives' } },
            { id: 'c', label: { ar: 'لتكون عاصمةً للروم', fr: 'Pour en faire la capitale byzantine', en: 'To be the Byzantine capital' } },
          ],
          correctId: 'a',
          explanation: { ar: 'للراحة والتزوّد والانطلاق منها.', fr: 'Pour se reposer, se ravitailler et repartir.', en: 'For rest, supplies and setting out again.' },
        },
        {
          id: 'q-invaders', type: 'mcq',
          question: { ar: 'لماذا قاوم البربر المسلمين أوّل الأمر؟', fr: 'Pourquoi les Berbères résistèrent-ils d’abord aux musulmans ?', en: 'Why did the Berbers resist the Muslims at first?' },
          options: [
            { id: 'a', label: { ar: 'حسبوهم غزاةً مثل من سبقهم', fr: 'Ils les prirent pour des envahisseurs de plus', en: 'They took them for more invaders' } },
            { id: 'b', label: { ar: 'كانوا حلفاء الفرس', fr: 'Ils étaient alliés des Perses', en: 'They were allied to the Persians' } },
            { id: 'c', label: { ar: 'أرادوا فتح مصر', fr: 'Ils voulaient conquérir l’Égypte', en: 'They wanted to conquer Egypt' } },
          ],
          correctId: 'a',
          explanation: { ar: 'طال صراعهم مع الغزاة، ولمّا فهموا الإسلام اعتنقوه.', fr: 'Après tant d’envahisseurs, ils se méfiaient ; en comprenant l’islam, ils l’embrassèrent.', en: 'After so many invaders they were wary; once they understood Islam they embraced it.' },
        },
        {
          id: 'q-match', type: 'matching',
          question: { ar: 'صِل كلّ قائدٍ بما حدث له أو ما فعله', fr: 'Relie chaque chef à son histoire', en: 'Match each leader to his story' },
          pairs: [
            { id: 'p1', left: { ar: 'عقبة بن نافع', fr: '‘Uqba ibn Nāfi‘', en: '‘Uqba ibn Nāfi‘' }, right: { ar: 'أسّس القيروان', fr: 'Fonda Kairouan', en: 'Founded Kairouan' } },
            { id: 'p2', left: { ar: 'زهير بن قيس', fr: 'Zuhayr ibn Qays', en: 'Zuhayr ibn Qays' }, right: { ar: 'لم يؤمّن خطّ العودة', fr: 'Ne protégea pas sa route de retour', en: 'Did not secure his way back' } },
            { id: 'p3', left: { ar: 'حسّان بن النعمان', fr: 'Ḥassān ibn an-Nu‘mān', en: 'Ḥassān ibn an-Nu‘mān' }, right: { ar: 'أساء تقدير قوّة خصمه', fr: 'Évalua mal la force adverse', en: 'Misjudged the opposing army' } },
            { id: 'p4', left: { ar: 'طارق بن زياد', fr: 'Ṭāriq ibn Ziyād', en: 'Ṭāriq ibn Ziyād' }, right: { ar: 'قاد المغاربة إلى الأندلس', fr: 'Mena les Maghrébins en al-Andalus', en: 'Led the Maghreb’s people to al-Andalus' } },
          ],
          explanation: { ar: 'لكلّ قائدٍ قصّةٌ علّمت من جاء بعده.', fr: 'Chaque histoire servit de leçon aux suivants.', en: 'Each story taught those who came after.' },
        },
        {
          id: 'q-results', type: 'mcq',
          question: { ar: 'أيّ هذه من نتائج فتح المغرب؟', fr: 'Lequel est un résultat de la conquête du Maghreb ?', en: 'Which of these is a result of the conquest?' },
          options: [
            { id: 'a', label: { ar: 'انتقال الإسلام إلى الأندلس', fr: 'Le passage de l’islam en al-Andalus', en: 'Islam carried to al-Andalus' } },
            { id: 'b', label: { ar: 'عودة الوندال', fr: 'Le retour des Vandales', en: 'The return of the Vandals' } },
            { id: 'c', label: { ar: 'فتح مصر', fr: 'La conquête de l’Égypte', en: 'The conquest of Egypt' } },
          ],
          correctId: 'a',
          explanation: { ar: 'مع اهتداء السكّان ونهاية الروم في المغرب.', fr: 'Avec la conversion des habitants et la fin des Byzantins.', en: 'Along with the people’s conversion and the end of Byzantine rule.' },
        },
        {
          id: 'q-judaism', type: 'truefalse',
          question: { ar: 'بقيت بعض القبائل اليهودية على ديانتها قرونًا بعد الفتح.', fr: 'Des tribus juives gardèrent leur religion des siècles après la conquête.', en: 'Some Jewish tribes kept their faith for centuries after the conquest.' },
          answer: true,
          explanation: { ar: 'نعم، اعتنقت بعض القبائل اليهودية وبقيت عليها قرونًا.', fr: 'Oui, elles gardèrent leur religion.', en: 'Yes, they kept their religion.' },
        },
      ],
    },

    // 19 — Values
    {
      kind: 'value',
      id: 'values',
      title: { ar: 'ماذا نتعلّم من هذا الدرس؟', fr: 'Que retenir de cette leçon ?', en: 'What do we learn from this lesson?' },
      prompt: { ar: 'تريد أن تدعو صديقًا إلى خُلقٍ حسن. ما الطريقة التي نجحت في المغرب؟', fr: 'Tu veux inviter un ami à une belle conduite. Quelle méthode a réussi au Maghreb ?', en: 'You want to invite a friend to good conduct. Which approach worked in the Maghreb?' },
      choices: [
        { id: 'harsh', isCorrect: false, label: { ar: 'أغلظ عليه حتّى يسمع', fr: 'Je suis dur pour qu’il m’écoute', en: 'I am harsh until he listens' }, feedback: { ar: 'فكّر ثانيةً: الإغلاظ عطّل الفتح سنوات.', fr: 'Réfléchis : la dureté freina la conquête pendant des années.', en: 'Think again: harshness held things back for years.' } },
        { id: 'respect', isCorrect: true, label: { ar: 'أحترمه وأكلّمه بلغةٍ قريبة من قلبه', fr: 'Je le respecte et lui parle avec des mots proches de son cœur', en: 'I respect him and speak in words close to his heart' }, feedback: { ar: 'أحسنت! دخل الإسلام القلوب حين فهمه الناس، ودعاهم إليه إخوانهم.', fr: 'Bravo ! L’islam toucha les cœurs quand on le comprit, grâce à des frères du pays.', en: 'Well done! Islam reached hearts once people understood it, called by their own brothers.' } },
        { id: 'leave', isCorrect: false, label: { ar: 'أتركه بسرعة إن لم يقتنع', fr: 'J’abandonne vite s’il n’est pas convaincu', en: 'I give up quickly if he is not convinced' }, feedback: { ar: 'تذكّر: احتاج الأمر إلى صبر سبعين سنة!', fr: 'Souviens-toi : il fallut soixante-dix ans de patience !', en: 'Remember: it took seventy years of patience!' } },
      ],
      valuesTitle: { ar: 'قيمٌ من الدرس — اقلب كلّ بطاقة', fr: 'Des valeurs de la leçon — retourne chaque carte', en: 'Values from the lesson — flip each card' },
      values: [
        { id: 'v1', value: { ar: 'احترام الناس', fr: 'Respecter les gens', en: 'Respecting people' }, evidence: { ar: 'عطّل عدمُ تقدير الأهالي الفتحَ سنوات.', fr: 'Le manque d’égards envers les habitants freina la conquête.', en: 'Lack of regard for the locals delayed the conquest for years.' } },
        { id: 'v2', value: { ar: 'التعلّم من الأخطاء', fr: 'Apprendre de ses erreurs', en: 'Learning from mistakes' }, evidence: { ar: 'علّمت الحملات الفاتحين الاستعانة بمسلمي البلد.', fr: 'Les campagnes apprirent à s’appuyer sur les musulmans du pays.', en: 'The campaigns taught them to rely on local Muslims.' } },
        { id: 'v3', value: { ar: 'التخطيط', fr: 'Bien préparer', en: 'Planning ahead' }, evidence: { ar: 'فكّر عقبة طويلًا في مدينةٍ تكون قاعدة، فأسّس القيروان.', fr: '‘Uqba réfléchit longtemps à une ville-base, puis fonda Kairouan.', en: '‘Uqba thought long about a base city, then founded Kairouan.' } },
        { id: 'v4', value: { ar: 'حبّ الحرّية', fr: 'L’amour de la liberté', en: 'Love of freedom' }, evidence: { ar: 'لم يخضع أهل المغرب للرومان ولا الوندال ولا البيزنطيين.', fr: 'Les Maghrébins luttèrent contre Romains, Vandales et Byzantins.', en: 'The people of the Maghreb fought Romans, Vandals and Byzantines for it.' } },
        { id: 'v5', value: { ar: 'الفهم قبل الحكم', fr: 'Comprendre avant de juger', en: 'Understanding before judging' }, evidence: { ar: 'حسبوا المسلمين غزاة، ولمّا فهموا الإسلام اعتنقوه.', fr: 'Ils prenaient les musulmans pour des envahisseurs ; en comprenant l’islam, ils l’embrassèrent.', en: 'They took the Muslims for invaders; once they understood Islam, they embraced it.' } },
      ],
    },

    // 20 — Completion
    {
      kind: 'completion',
      id: 'completion',
      keyTakeaway: {
        ar: 'استغرق فتح المغرب أكثر من 70 سنة لبُعد المسافة، ومقاومة البربر، وظنّهم أنّ المسلمين غزاة. ولمّا فهموا الإسلام اعتنقوه، وحملوه بأنفسهم إلى الأندلس.',
        fr: 'La conquête du Maghreb dura plus de 70 ans à cause de la distance, de la résistance des Berbères et de leur conviction que les musulmans étaient des envahisseurs. Quand ils comprirent l’islam, ils l’embrassèrent et le portèrent eux-mêmes en al-Andalus.',
        en: 'The conquest of the Maghreb took more than 70 years because of the distance, the Berbers’ resistance and their belief that the Muslims were invaders. Once they understood Islam they embraced it, and carried it to al-Andalus themselves.',
      },
      learned: [
        { ar: 'يمتدّ المغرب من مصر إلى الأطلسي، ومن المتوسّط إلى الصحراء الكبرى.', fr: 'Le Maghreb s’étend de l’Égypte à l’Atlantique, et de la Méditerranée au Sahara.', en: 'The Maghreb stretches from Egypt to the Atlantic, and from the Mediterranean to the Sahara.' },
        { ar: 'عاش سكّانه قبل الإسلام في قبائل، بعضها وثنيّ وبعضها مسيحيّ أو يهوديّ، تحت احتلالٍ متعاقب.', fr: 'Avant l’islam, ses habitants vivaient en tribus, païennes, chrétiennes ou juives, sous des occupations successives.', en: 'Before Islam its people lived in tribes, some pagan, some Christian or Jewish, under one occupation after another.' },
        { ar: 'مرّ الفتح بثلاث مراحل: الاستكشاف، والفتح الحقيقي، والاستقرار النهائي.', fr: 'La conquête connut trois étapes : exploration, vraie conquête, installation définitive.', en: 'The conquest had three stages: exploration, real conquest, final settlement.' },
        { ar: 'أسّس عقبة بن نافع القيروان سنة 50 هـ لتكون قاعدةً للفتح.', fr: '‘Uqba ibn Nāfi‘ fonda Kairouan en 50 H pour servir de base.', en: '‘Uqba ibn Nāfi‘ founded Kairouan in 50 AH as a base.' },
        { ar: 'من نتائج الفتح: إسلام أهل المغرب، ونهاية الروم فيه، وانتقال الإسلام إلى الأندلس.', fr: 'Résultats : l’islam des Maghrébins, la fin des Byzantins et le passage de l’islam en al-Andalus.', en: 'Results: the people became Muslim, Byzantine rule ended, and Islam reached al-Andalus.' },
      ],
    },
  ],
}
