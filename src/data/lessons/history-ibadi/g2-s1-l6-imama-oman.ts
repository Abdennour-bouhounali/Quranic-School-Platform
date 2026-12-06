import type { Lesson } from '../../types'

// Source: Ibadite History textbook (Other ressources/Ibadite_History_S3.pdf), "الدرس العشرون: الإمامة في عمان", pages 39–46 (slides 1–8).
//   Curriculum title: «الإمامة في اليمن والحجاز وعمان».
//   Slide 2 — الإشكالية: دخل الإسلام عمان مبكّرًا، وساهم أهلها في نقل هدايته عبر البحر إلى فارس وغيرها، لكنّ نشاطها الدعويّ توقّف مع نهاية
//             الخلافة الراشدة، ولمدّةٍ طويلة بسبب الفساد وتبدّل الأحوال، فقام أهل الدعوة فيها يأمرون بالمعروف وينهون عن المنكر حتى قامت فيها
//             إمامة ظهور. كيف قامت الإمامة الأولى في عمان؟
//   Slide 3 — قيام الإمامة الأولى في عمان: بعد مقتل طالب الحقّ في اليمن فرّ بعض أصحابه إلى عمان طلبًا للأمن عند أهلها، وكان فيها الجلندى بن مسعود،
//             وهو أحد تلامذة الإمام أبي عبيدة وسند طالب الحقّ في دولته، فتجهّز لصدّ الجيش الملاحق لرجال طالب الحقّ. ولمّا قامت الدولة العبّاسية في
//             العراق ولم تتبدّل أحوال البلاد، عزم الجلندى على إظهار الحقّ والعمل به وإبعاد أهل الجور من عمان، فعقد الناس للجلندى البيعة بالإمامة
//             سنة 132 هـ، فكانت سببًا لظهور الإسلام وقوّة شوكته، وكان إمامًا عادلًا مرضيًّا عنه. (خريطة عمان)
//   Slide 4 — الإمام الجلندى رحمه الله: حقّق الإمام العدل بين المسلمين، ورتّب الرجال وحثّهم على التربية الرفيعة، وحرّضهم على القيام بشؤون الدولة من
//             أداء الواجبات وحفظ الأمن؛ فتطوّع الشراة لخدمة المجتمع الإسلامي، فقسّمهم إلى فرقٍ من مائتين أو يزيد، وجعل على كلّ فريقٍ قائدًا عالمًا
//             وحازمًا ورعًا، وقسّم كلّ فرقةٍ إلى مجموعاتٍ من عشرةٍ من الشراة، ولكلّ واحدةٍ منها معلّمٌ يربّيهم ويغرس في نفوسهم الأخلاق القرآنية الكريمة.
//             ووضع الإمام الجلندى على المناطق الولاة والقضاة، لتُرفع إليهم الشكاوى حتّى يفصلوا في الخصومات، ويراقبوا التزام الرجال والنساء بالآداب
//             العامّة، فسار المجتمع على جادّة الطريق التي أمر الله وأوصى بها رسوله ﷺ.
//   Slide 5 — طلب العبّاسيين للطاعة من الإمام: جاء خازم بن خزيمة مع الجيش العبّاسي إلى عمان طالبًا للثائر شيبان الصفريّ الذي فرّ من البحرين إلى منطقة
//             جلفار المعروفة الآن برأس الخيمة. ولمّا وصل خازم وجد الإمام الجلندى بن مسعود قد تغلّب على شيبان بعدما حارب هذا الأخيرُ الإمام. وطلب
//             خازم من الإمام الجلندى السمع والطاعة لأبي العبّاس السفّاح، وتسليمه خاتم شيبان وسيفه لكي يذهب بهما إلى العراق، ولكنّ الإمام الجلندى
//             وأصحابه رأوا أنّ ذلك لا يجوز في الدين: فالتسليم للجبابرة والسفّاحين لا يجوز، وأمّا سيف شيبان وخاتمه فليس ملكًا للإمام الجلندى بل هو ملكٌ
//             لورثته، فهم أحقّ الناس به.
//   Slide 6 — قتال خازم للإمام الجلندى: وقعت معركةٌ ثانية بجلفار بين الإمام الجلندى والجيش العبّاسي الكبير، قاوم فيها الإمام حتّى استُشهد رحمه الله،
//             ونزل جيش خازم على جيش الإمام وأهلكوهم واستباحوا المنطقة وخرّبوها، وكان ذلك سنة 134 هـ. ودامت إمامة الجلندى سنتين وشهرين، وبقيت
//             عمان في ظلمةٍ من الجور إلى سنة 177 هـ، أين عادت الإمامة فيها بزعامة محمّد بن أبي عفّان، إلّا أنّه لم يكن عادلًا فعزله أهل العلم
//             والفقهاء، وبايع المسلمون الوارث بن كعب الخروصيّ، فعاد العدل وطريق الحقّ إلى المنطقة.
//   Slide 7 — أعتبر: يساعد النظام في الحصول على نتائج أفضل وأقرب ما تكون إلى المتوقَّع؛ الحرص على أدب الفرد واستقامته ضرورة، فصلاحه صلاحٌ للمجتمع؛
//             تكون الثمار أكثر وأطيب برجالٍ تتوفّر فيهم القيم والمبادئ، ويكاتف بعضهم بعضًا.
//   Slide 8 — شكرًا (skipped).
//
// Corrections: «محمّد بن أبي عثمان» → محمّد بن أبي عفّان (the known name of the imam of 177 AH). The name is spelled الجلندى (with alif maqṣūra),
// the usual spelling in the sources; the slides alternate الجلندي/الجلندى. «سنتين وشهرين» is kept as in the slides.
//
// ⚠ Only content beyond the slides (for teacher review): the reading card «اليمن والحجاز» in section 03 (paragraph p2) and the two
// matching timeline steps — Ṭālib al-Ḥaqq ‘Abd Allāh ibn Yaḥyā al-Kindī’s imamate in Ḥaḍramawt / Yemen (about 129 AH), Abū Ḥamza al-Mukhtār ibn ‘Awf
// entering Makkah and Madina (about 130 AH), and their defeat by an Umayyad army (about 130 AH). Added because the curriculum title names Yemen and the
// Hijaz and the slides only allude to them. All marked approximate.
// No human figure is illustrated: the story is told through the coast, a fort, a hall of mats, a sword and a ring, night and dawn.

const IMG = '/images/lessons/imama-oman'

const HERO_ALT = {
  ar: 'جبالٌ صخرية تنحدر إلى بحرٍ فيروزيّ عند الشروق، وحصنٌ طينيّ بين النخيل، وسفينتان شراعيّتان راسيتان قرب الشاطئ',
  fr: 'Des montagnes rocheuses descendant vers une mer turquoise au lever du soleil, un fort de terre parmi les palmiers et deux voiliers ancrés près du rivage',
  en: 'Rocky mountains sloping down to a turquoise sea at sunrise, a mud-brick fort among palm trees and two sailing boats anchored near the shore',
}

export const imamaOman: Lesson = {
  id: 'history-ibadi-g2-s1-l6',
  gradeId: 'history-ibadi-g2',
  moduleId: 'history-ibadi-g2',
  semesterId: 'history-ibadi-g2-s1',
  order: 6,
  status: 'published',
  estimatedMinutes: 40,
  cover: `${IMG}/hero.png`,
  coverAlt: HERO_ALT,
  title: {
    ar: 'الإمامة في اليمن والحجاز وعمان',
    fr: 'L’imamat au Yémen, au Hedjaz et en Oman',
    en: 'The Imamate in Yemen, the Hijaz and Oman',
  },
  description: {
    ar: 'من اليمن إلى عمان: رجالٌ يطلبون الأمن، وإمامٌ يُبايَع على العدل، وسيفٌ وخاتمٌ يرفض الإمام تسليمهما. اكتشف كيف قامت الإمامة الأولى في عمان!',
    fr: 'Du Yémen à Oman : des hommes cherchant refuge, un imam élu pour la justice, une épée et un sceau qu’il refuse de livrer. Découvre comment naquit le premier imamat d’Oman !',
    en: 'From Yemen to Oman: men seeking safety, an imam pledged to justice, and a sword and a seal he refuses to hand over. Discover how the first imamate of Oman was founded!',
  },

  sections: [
    // 01 — Hero (slide 2)
    {
      kind: 'hero',
      id: 'hero',
      image: `${IMG}/hero.png`,
      imageAlt: HERO_ALT,
      title: { ar: 'إشكالية الدرس', fr: 'La question du cours', en: 'The lesson’s question' },
      question: {
        ar: 'كيف قامت الإمامة الأولى في عمان؟',
        fr: 'Comment naquit le premier imamat en Oman ?',
        en: 'How was the first imamate founded in Oman?',
      },
      intro: {
        ar: 'دخل الإسلام عمان مبكّرًا، وساهم أهلها في نقل هدايته عبر البحر إلى فارس وغيرها. لكنّ نشاطها الدعويّ توقّف مع نهاية الخلافة الراشدة، ولمدّةٍ طويلة، بسبب الفساد وتبدّل الأحوال. فقام أهل الدعوة فيها يأمرون بالمعروف وينهون عن المنكر، حتى قامت فيها إمامة ظهور.',
        fr: 'L’islam entra tôt en Oman, et ses habitants aidèrent à porter sa guidance par la mer jusqu’en Perse et ailleurs. Mais leur activité de prédication s’arrêta avec la fin du califat bien guidé, et pour longtemps, à cause de la corruption et des bouleversements. Les gens de l’Appel s’y levèrent alors, ordonnant le bien et interdisant le mal, jusqu’à ce qu’un imamat de manifestation (ẓuhūr) y soit établi.',
        en: 'Islam reached Oman early, and its people helped carry its guidance across the sea to Persia and beyond. But their work of calling to Islam stopped with the end of the Rightly Guided Caliphate, and for a long time, because of corruption and changing conditions. So the People of the Call rose there, enjoining good and forbidding wrong, until an open imamate (imamate of ẓuhūr) was founded.',
      },
    },

    // 02 — Mission map
    {
      kind: 'missions',
      id: 'missions',
      title: { ar: 'أربع مهمّات على ساحل عمان', fr: 'Quatre missions sur la côte d’Oman', en: 'Four missions on the coast of Oman' },
      intro: {
        ar: 'اضغط على أيّ سؤال لتنتقل إلى محطّته في الدرس.',
        fr: 'Touche une question pour aller directement à l’étape qui y répond.',
        en: 'Tap any question to jump straight to the step that answers it.',
      },
      missions: [
        {
          id: 'm1',
          question: { ar: 'لماذا جاء رجال طالب الحقّ إلى عمان؟', fr: 'Pourquoi les hommes de Ṭālib al-Ḥaqq vinrent-ils en Oman ?', en: 'Why did Talib al-Haqq’s men come to Oman?' },
          target: 'reading-rise',
          teaser: { ar: 'من اليمن… طلبًا للأمن.', fr: 'Du Yémen… en quête de sécurité.', en: 'From Yemen… looking for safety.' },
        },
        {
          id: 'm2',
          question: { ar: 'كيف نظّم الإمام الجلندى مجتمعه؟', fr: 'Comment l’imam al-Julandā organisa-t-il sa société ?', en: 'How did Imam al-Julanda organise his society?' },
          target: 'reading-julanda',
          teaser: { ar: 'مائتان… ثمّ عشرة… ثمّ معلّم.', fr: 'Deux cents… puis dix… puis un maître.', en: 'Two hundred… then ten… then a teacher.' },
        },
        {
          id: 'm3',
          question: { ar: 'لماذا رفض تسليم السيف والخاتم؟', fr: 'Pourquoi refusa-t-il de livrer l’épée et le sceau ?', en: 'Why did he refuse to hand over the sword and the seal?' },
          target: 'reading-khazim',
          teaser: { ar: 'جوابٌ في الدين… وفي الأمانة.', fr: 'Une réponse de foi… et de probité.', en: 'An answer of faith… and of honesty.' },
        },
        {
          id: 'm4',
          question: { ar: 'متى عاد العدل إلى عمان؟', fr: 'Quand la justice revint-elle en Oman ?', en: 'When did justice return to Oman?' },
          target: 'reading-end',
          teaser: { ar: 'بعد ليلٍ طويل…', fr: 'Après une longue nuit…', en: 'After a long night…' },
        },
      ],
    },

    // 03 — Reading: Oman, Yemen and the Hijaz, and the bay‘a (slides 2, 3 + one context card)
    {
      kind: 'reading',
      id: 'reading-rise',
      title: { ar: 'اقرأ: من اليمن إلى عمان', fr: 'Lis : du Yémen à Oman', en: 'Read: from Yemen to Oman' },
      intro: {
        ar: 'تذكّر طالب الحقّ، تلميذ الإمام أبي عبيدة في الدرس السابق. اقرأ ما حدث لأصحابه، وكيف وُلدت إمامةٌ جديدة.',
        fr: 'Souviens-toi de Ṭālib al-Ḥaqq, l’élève de l’imam Abū ‘Ubayda dans la leçon précédente. Lis ce qui arriva à ses compagnons, et comment naquit un nouvel imamat.',
        en: 'Remember Talib al-Haqq, Imam Abu ‘Ubayda’s student in the last lesson. Read what happened to his companions, and how a new imamate was born.',
      },
      image: `${IMG}/julfar.png`,
      imageAlt: {
        ar: 'سهلٌ ساحليّ رمليّ واسع بجانب خليجٍ أزرق، يشقّه خورٌ متعرّج، ونخيلٌ وبيوتٌ طينية، وسلسلة جبالٍ في الأفق',
        fr: 'Une vaste plaine côtière de sable au bord d’un golfe bleu, traversée par un bras de mer sinueux, des palmiers, des maisons de terre et une chaîne de montagnes à l’horizon',
        en: 'A wide sandy coastal plain beside a blue gulf, crossed by a winding creek, with palms, mud-brick houses and a mountain range on the horizon',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'عمان: هدايةٌ عبر البحر', fr: 'Oman : une guidance par la mer', en: 'Oman: guidance across the sea' },
          text: {
            ar: 'دخل الإسلام عمان مبكّرًا، وساهم أهلها في نقل هدايته عبر البحر إلى فارس وغيرها. لكنّ نشاطها الدعويّ توقّف مع نهاية الخلافة الراشدة، ولمدّةٍ طويلة، بسبب الفساد وتبدّل الأحوال.',
            fr: 'L’islam entra tôt en Oman, et ses habitants aidèrent à porter sa guidance par la mer jusqu’en Perse et ailleurs. Mais leur prédication s’arrêta avec la fin du califat bien guidé, et pour longtemps, à cause de la corruption et des bouleversements.',
            en: 'Islam reached Oman early, and its people helped carry its guidance across the sea to Persia and beyond. But their calling stopped with the end of the Rightly Guided Caliphate, and for a long time, because of corruption and changing conditions.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'اليمن والحجاز', fr: 'Le Yémen et le Hedjaz', en: 'Yemen and the Hijaz' },
          text: {
            ar: 'قبل ذلك بقليل، قامت إمامة طالب الحقّ عبد الله بن يحيى الكنديّ، أحد خرّيجي معهد أبي عبيدة، في حضرموت واليمن نحو سنة 129 هـ. وبلغ قائده أبو حمزة المختار بن عوف مكّة والمدينة في الحجاز نحو سنة 130 هـ. ثمّ هزمهما جيشٌ أمويّ، وقُتل طالب الحقّ في اليمن نحو سنة 130 هـ.',
            fr: 'Peu avant, l’imamat de Ṭālib al-Ḥaqq ‘Abd Allāh ibn Yaḥyā al-Kindī, l’un des diplômés de l’institut d’Abū ‘Ubayda, s’était établi au Ḥaḍramawt et au Yémen, vers 129 H. Son chef Abū Ḥamza al-Mukhtār ibn ‘Awf atteignit La Mecque et Médine, au Hedjaz, vers 130 H. Puis une armée omeyyade les vainquit, et Ṭālib al-Ḥaqq fut tué au Yémen vers 130 H.',
            en: 'A little earlier, the imamate of Talib al-Haqq ‘Abdullah ibn Yahya al-Kindi, one of the graduates of Abu ‘Ubayda’s institute, was set up in Hadramawt and Yemen, about 129 AH. His commander Abu Hamza al-Mukhtar ibn ‘Awf reached Makkah and Madina, in the Hijaz, about 130 AH. Then an Umayyad army defeated them, and Talib al-Haqq was killed in Yemen about 130 AH.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'فرارٌ إلى الأمن', fr: 'Fuir vers la sécurité', en: 'Fleeing to safety' },
          text: {
            ar: 'بعد مقتل طالب الحقّ في اليمن، فرّ بعض أصحابه إلى عمان طلبًا للأمن عند أهلها. وكان فيها الجلندى بن مسعود، أحد تلامذة الإمام أبي عبيدة، وسند طالب الحقّ في دولته؛ فتجهّز لصدّ الجيش الملاحق لرجال طالب الحقّ.',
            fr: 'Après la mort de Ṭālib al-Ḥaqq au Yémen, certains de ses compagnons s’enfuirent en Oman, cherchant la sécurité auprès de ses habitants. Là vivait al-Julandā ibn Mas‘ūd, l’un des élèves de l’imam Abū ‘Ubayda et le soutien de Ṭālib al-Ḥaqq dans son État ; il se prépara à repousser l’armée qui poursuivait les hommes de Ṭālib al-Ḥaqq.',
            en: 'After Talib al-Haqq was killed in Yemen, some of his companions fled to Oman, seeking safety among its people. There lived al-Julanda ibn Mas‘ud, one of Imam Abu ‘Ubayda’s students and Talib al-Haqq’s support in his state; he got ready to push back the army chasing Talib al-Haqq’s men.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'البيعة سنة 132 هـ', fr: 'Le serment en 132 H', en: 'The pledge in 132 AH' },
          text: {
            ar: 'ولمّا قامت الدولة العبّاسية في العراق ولم تتبدّل أحوال البلاد، عزم الجلندى على إظهار الحقّ والعمل به، وإبعاد أهل الجور من عمان. فعقد الناس للجلندى البيعة بالإمامة سنة 132 هـ.',
            fr: 'Quand l’État abbasside fut fondé en Irak sans que la situation du pays change, al-Julandā résolut de faire paraître la vérité, de la mettre en pratique et d’écarter d’Oman les gens de l’injustice. Les gens lui prêtèrent alors serment comme imam, en 132 H.',
            en: 'When the Abbasid state was founded in Iraq and conditions in the land did not change, al-Julanda resolved to make the truth appear, act on it, and drive the people of injustice out of Oman. So the people pledged allegiance to al-Julanda as imam in 132 AH.',
          },
        },
        {
          id: 'p5',
          heading: { ar: 'إمامٌ عادلٌ مرضيّ', fr: 'Un imam juste et agréé', en: 'A just and well-loved imam' },
          text: {
            ar: 'فكانت هذه الإمامة سببًا لظهور الإسلام وقوّة شوكته، وكان الجلندى إمامًا عادلًا مرضيًّا عنه.',
            fr: 'Cet imamat fut la cause de l’essor de l’islam et de sa force, et al-Julandā fut un imam juste, dont on était satisfait.',
            en: 'This imamate made Islam appear openly and grow strong, and al-Julanda was a just imam whom people were pleased with.',
          },
        },
      ],
    },

    // 04 — Chain: from Yemen to the bay‘a (slide 3)
    {
      kind: 'chain',
      id: 'bay-a-chain',
      title: { ar: 'سلسلة الأحداث: نحو البيعة', fr: 'La chaîne des faits : vers le serment', en: 'The chain of events: towards the pledge' },
      intro: {
        ar: 'كلّ حدثٍ يقود إلى الذي بعده. اختر في كلّ مرّة ما حدث فعلًا.',
        fr: 'Chaque fait mène au suivant. Choisis à chaque fois ce qui s’est vraiment passé.',
        en: 'Each event leads to the next. Each time, choose what really happened.',
      },
      image: `${IMG}/hero.png`,
      imageAlt: HERO_ALT,
      start: {
        ar: 'قُتل طالب الحقّ في اليمن.',
        fr: 'Ṭālib al-Ḥaqq fut tué au Yémen.',
        en: 'Talib al-Haqq was killed in Yemen.',
      },
      steps: [
        {
          id: 's1',
          prompt: { ar: 'فماذا فعل بعض أصحابه؟', fr: 'Que firent alors certains de ses compagnons ?', en: 'So what did some of his companions do?' },
          correct: { ar: 'فرّوا إلى عمان طلبًا للأمن', fr: 'Ils s’enfuirent en Oman, en quête de sécurité', en: 'They fled to Oman, seeking safety' },
          distractors: [
            {
              label: { ar: 'استسلموا للجيش الملاحق', fr: 'Ils se rendirent à l’armée qui les poursuivait', en: 'They surrendered to the army chasing them' },
              hint: { ar: 'بحثوا عن الأمن عند أهل بلدٍ آخر.', fr: 'Ils cherchèrent la sécurité chez les habitants d’un autre pays.', en: 'They looked for safety among the people of another land.' },
            },
            {
              label: { ar: 'رحلوا إلى العراق', fr: 'Ils partirent en Irak', en: 'They went to Iraq' },
              hint: { ar: 'العراق مركز الحكم الجائر! اتّجهوا إلى بلدٍ على البحر.', fr: 'L’Irak était le centre du pouvoir injuste ! Ils allèrent vers un pays au bord de la mer.', en: 'Iraq was the seat of unjust rule! They headed for a land by the sea.' },
            },
          ],
        },
        {
          id: 's2',
          prompt: { ar: 'ومن كان في عمان؟', fr: 'Et qui se trouvait en Oman ?', en: 'And who was in Oman?' },
          correct: { ar: 'الجلندى بن مسعود، تلميذ أبي عبيدة', fr: 'Al-Julandā ibn Mas‘ūd, élève d’Abū ‘Ubayda', en: 'Al-Julanda ibn Mas‘ud, Abu ‘Ubayda’s student' },
          distractors: [
            {
              label: { ar: 'خازم بن خزيمة', fr: 'Khāzim ibn Khuzayma', en: 'Khazim ibn Khuzayma' },
              hint: { ar: 'خازم قائدٌ عبّاسيّ جاء لاحقًا. فكّر في سند طالب الحقّ.', fr: 'Khāzim est un chef abbasside venu plus tard. Pense au soutien de Ṭālib al-Ḥaqq.', en: 'Khazim was an Abbasid commander who came later. Think of Talib al-Haqq’s supporter.' },
            },
            {
              label: { ar: 'شيبان الصفريّ', fr: 'Shaybān al-Ṣufrī', en: 'Shayban al-Sufri' },
              hint: { ar: 'شيبان ثائرٌ فرّ إلى عمان فيما بعد، وحارب الإمام.', fr: 'Shaybān est un rebelle qui s’enfuit en Oman plus tard et combattit l’imam.', en: 'Shayban was a rebel who fled to Oman later and fought the imam.' },
            },
          ],
        },
        {
          id: 's3',
          prompt: { ar: 'فماذا فعل الجلندى؟', fr: 'Que fit al-Julandā ?', en: 'What did al-Julanda do?' },
          correct: { ar: 'تجهّز لصدّ الجيش الملاحق لهم', fr: 'Il se prépara à repousser l’armée qui les poursuivait', en: 'He got ready to push back the army chasing them' },
          distractors: [
            {
              label: { ar: 'أغلق عمان في وجوههم', fr: 'Il leur ferma les portes d’Oman', en: 'He shut Oman’s doors on them' },
              hint: { ar: 'كان سند طالب الحقّ في دولته: لم يكن ليتركهم.', fr: 'Il avait été le soutien de Ṭālib al-Ḥaqq : il n’allait pas les abandonner.', en: 'He had been Talib al-Haqq’s support: he would not abandon them.' },
            },
          ],
        },
        {
          id: 's4',
          prompt: { ar: 'ثمّ قامت الدولة العبّاسية في العراق… فهل تبدّلت الأحوال؟', fr: 'Puis l’État abbasside fut fondé en Irak… la situation changea-t-elle ?', en: 'Then the Abbasid state rose in Iraq… did things change?' },
          correct: { ar: 'لا، فعزم الجلندى على إظهار الحقّ', fr: 'Non : al-Julandā résolut alors de faire paraître la vérité', en: 'No — so al-Julanda resolved to make the truth appear' },
          distractors: [
            {
              label: { ar: 'نعم، فعمّ العدل البلاد', fr: 'Oui : la justice se répandit partout', en: 'Yes — justice spread everywhere' },
              hint: { ar: 'لم تتبدّل أحوال البلاد؛ لذلك أراد الجلندى إبعاد أهل الجور.', fr: 'La situation ne changea pas ; c’est pourquoi al-Julandā voulut écarter les gens de l’injustice.', en: 'Conditions did not change; that is why al-Julanda wanted to drive out the people of injustice.' },
            },
          ],
        },
        {
          id: 's5',
          prompt: { ar: 'فماذا فعل الناس سنة 132 هـ؟', fr: 'Que firent les gens en 132 H ?', en: 'What did the people do in 132 AH?' },
          correct: { ar: 'عقدوا للجلندى البيعة بالإمامة', fr: 'Ils prêtèrent serment à al-Julandā comme imam', en: 'They pledged allegiance to al-Julanda as imam' },
          distractors: [
            {
              label: { ar: 'بايعوا أبا العبّاس السفّاح', fr: 'Ils prêtèrent serment à Abū al-‘Abbās al-Saffāḥ', en: 'They pledged to Abu al-‘Abbas al-Saffah' },
              hint: { ar: 'السفّاح هو الخليفة العبّاسيّ في العراق. أهل عمان اختاروا إمامًا عادلًا منهم.', fr: 'Al-Saffāḥ est le calife abbasside d’Irak. Les gens d’Oman choisirent un imam juste parmi eux.', en: 'Al-Saffah was the Abbasid caliph in Iraq. The people of Oman chose a just imam from among themselves.' },
            },
          ],
        },
      ],
      ending: {
        ar: 'وهكذا قامت الإمامة الأولى في عمان سنة 132 هـ، فكانت سببًا لظهور الإسلام وقوّة شوكته.',
        fr: 'Ainsi naquit le premier imamat d’Oman, en 132 H : il fut la cause de l’essor de l’islam et de sa force.',
        en: 'And so the first imamate of Oman was founded in 132 AH, making Islam appear openly and grow strong.',
      },
    },

    // 05 — Reading: how the imam organised society (slide 4)
    {
      kind: 'reading',
      id: 'reading-julanda',
      title: { ar: 'اقرأ: الإمام الجلندى رحمه الله', fr: 'Lis : l’imam al-Julandā', en: 'Read: Imam al-Julanda' },
      intro: {
        ar: 'إمامٌ عادل يبني مجتمعًا منظّمًا. انتبه للأرقام: مائتان، وعشرة!',
        fr: 'Un imam juste bâtit une société organisée. Attention aux nombres : deux cents, et dix !',
        en: 'A just imam builds an organised society. Watch the numbers: two hundred, and ten!',
      },
      image: `${IMG}/majlis.png`,
      imageAlt: {
        ar: 'قاعةٌ طينية بأقواس، فُرشت أرضها بحُصرٍ منسوجة في حلقاتٍ صغيرة، تتوسّطها مصابيح من الفخّار',
        fr: 'Une salle de terre à arcades, le sol couvert de nattes tressées disposées en petits cercles, avec des lampes en terre cuite au centre',
        en: 'A mud-brick hall with arches, its floor covered with woven mats laid in small circles, with clay lamps at their centre',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'العدل أوّلًا', fr: 'D’abord la justice', en: 'Justice first' },
          text: {
            ar: 'حقّق الإمام الجلندى العدل بين المسلمين، ورتّب الرجال وحثّهم على التربية الرفيعة، وحرّضهم على القيام بشؤون الدولة: من أداء الواجبات، وحفظ الأمن.',
            fr: 'L’imam al-Julandā établit la justice entre les musulmans ; il organisa les hommes, les poussa vers une éducation élevée et les encouragea à prendre en main les affaires de l’État : accomplir les devoirs et garder la sécurité.',
            en: 'Imam al-Julanda established justice among the Muslims; he organised the men, urged them towards a high upbringing, and encouraged them to run the affairs of the state: carrying out duties and keeping security.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'فِرقُ الشراة', fr: 'Les groupes des shurāt', en: 'The groups of the shurat' },
          text: {
            ar: 'تطوّع الشراة لخدمة المجتمع الإسلاميّ، فقسّمهم الإمام إلى فرقٍ من مائتين أو يزيد، وجعل على كلّ فريقٍ قائدًا عالمًا، حازمًا، ورعًا.',
            fr: 'Les shurāt se portèrent volontaires pour servir la société musulmane. L’imam les répartit en groupes de deux cents ou plus, et plaça à la tête de chacun un chef savant, ferme et pieux.',
            en: 'The shurat volunteered to serve the Muslim society. The imam divided them into groups of two hundred or more, and put at the head of each a leader who was learned, firm and God-fearing.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'عشرةٌ ومعلّم', fr: 'Dix, et un maître', en: 'Ten, and a teacher' },
          text: {
            ar: 'وقسّم كلّ فرقةٍ إلى مجموعاتٍ من عشرةٍ من الشراة، ولكلّ مجموعةٍ معلّمٌ يربّيهم ويغرس في نفوسهم الأخلاق القرآنية الكريمة.',
            fr: 'Il divisa chaque groupe en équipes de dix shurāt ; chaque équipe avait un maître qui les éduquait et enracinait en eux les nobles valeurs du Coran.',
            en: 'He split each group into teams of ten shurat; each team had a teacher who raised them and planted the noble morals of the Qur’an in their hearts.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'الولاة والقضاة', fr: 'Gouverneurs et juges', en: 'Governors and judges' },
          text: {
            ar: 'ووضع الإمام على المناطق الولاة والقضاة، لتُرفع إليهم الشكاوى حتّى يفصلوا في الخصومات، ويراقبوا التزام الرجال والنساء بالآداب العامّة.',
            fr: 'L’imam nomma dans les régions des gouverneurs et des juges, pour qu’on leur présente les plaintes, qu’ils tranchent les litiges et veillent à ce que les hommes et les femmes respectent les bonnes mœurs publiques.',
            en: 'The imam placed governors and judges over the regions, so that complaints could be brought to them, they could settle disputes, and they could watch that men and women kept to public good conduct.',
          },
        },
        {
          id: 'p5',
          heading: { ar: 'على جادّة الطريق', fr: 'Sur le droit chemin', en: 'On the straight road' },
          text: {
            ar: 'فسار المجتمع على جادّة الطريق التي أمر الله بها، وأوصى بها رسوله ﷺ.',
            fr: 'Ainsi la société marcha sur le droit chemin que Dieu a ordonné et que Son Messager ﷺ a recommandé.',
            en: 'So society walked the straight road that God commanded and that His Messenger ﷺ advised.',
          },
        },
      ],
    },

    // 06 — Placement: who does what in the imam's state (slide 4)
    {
      kind: 'placement',
      id: 'organisation',
      title: { ar: 'من يفعل ماذا؟', fr: 'Qui fait quoi ?', en: 'Who does what?' },
      intro: {
        ar: 'أنت تساعد الإمام في تنظيم دولته! ضع كلّ مهمّةٍ عند صاحبها: اسحبها، أو اضغط البطاقة ثمّ الخانة.',
        fr: 'Tu aides l’imam à organiser son État ! Place chaque tâche chez celui qui s’en charge : glisse-la, ou touche la carte puis la case.',
        en: 'You are helping the imam organise his state! Put each task with the person in charge: drag it, or tap the card and then the box.',
      },
      slots: [
        { id: 'qaid', label: { ar: 'قائد الفرقة', fr: 'Le chef du groupe', en: 'The group leader' } },
        { id: 'muallim', label: { ar: 'معلّم العشرة', fr: 'Le maître des dix', en: 'The teacher of the ten' } },
        { id: 'qadi', label: { ar: 'الولاة والقضاة', fr: 'Gouverneurs et juges', en: 'Governors and judges' } },
      ],
      cards: [
        {
          id: 'k1',
          slotId: 'qaid',
          label: { ar: 'يقود فرقةً من مائتين أو يزيد', fr: 'Dirige un groupe de deux cents ou plus', en: 'Leads a group of two hundred or more' },
          hint: { ar: 'المائتان هم الفرقة كلّها، ولها قائد.', fr: 'Les deux cents forment tout le groupe, qui a un chef.', en: 'The two hundred are the whole group, and it has a leader.' },
        },
        {
          id: 'k2',
          slotId: 'muallim',
          label: { ar: 'يربّي عشرةً من الشراة', fr: 'Éduque dix shurāt', en: 'Raises ten shurat' },
          hint: { ar: 'كلّ مجموعةٍ من عشرة لها مربٍّ خاصّ بها.', fr: 'Chaque équipe de dix a son propre éducateur.', en: 'Each team of ten has its own educator.' },
        },
        {
          id: 'k3',
          slotId: 'qadi',
          label: { ar: 'تُرفع إليه الشكاوى', fr: 'Reçoit les plaintes', en: 'Receives complaints' },
          hint: { ar: 'الشكاوى تذهب إلى من يفصل في الخصومات.', fr: 'Les plaintes vont à ceux qui tranchent les litiges.', en: 'Complaints go to those who settle disputes.' },
        },
        {
          id: 'k4',
          slotId: 'qaid',
          label: { ar: 'عالمٌ، حازمٌ، ورِع', fr: 'Savant, ferme et pieux', en: 'Learned, firm and God-fearing' },
          hint: { ar: 'هذه صفات من جعله الإمام على رأس الفريق.', fr: 'Ce sont les qualités de celui que l’imam plaça à la tête du groupe.', en: 'These are the qualities of the one the imam put at the head of the group.' },
        },
        {
          id: 'k5',
          slotId: 'muallim',
          label: { ar: 'يغرس الأخلاق القرآنية', fr: 'Enracine les valeurs du Coran', en: 'Plants the morals of the Qur’an' },
          hint: { ar: 'الغرس في النفوس عمل المعلّم المربّي.', fr: 'Enraciner dans les cœurs, c’est le travail du maître éducateur.', en: 'Planting in the heart is the work of the teacher who educates.' },
        },
        {
          id: 'k6',
          slotId: 'qadi',
          label: { ar: 'يفصل في الخصومات', fr: 'Tranche les litiges', en: 'Settles disputes' },
          hint: { ar: 'الفصل في الخصومات عمل القضاة.', fr: 'Trancher les litiges, c’est le travail des juges.', en: 'Settling disputes is the judges’ work.' },
        },
        {
          id: 'k7',
          slotId: 'qadi',
          label: { ar: 'يراقب الالتزام بالآداب العامّة', fr: 'Veille au respect des bonnes mœurs', en: 'Watches over public good conduct' },
          hint: { ar: 'وُضعوا على المناطق ليراقبوا التزام الرجال والنساء بالآداب.', fr: 'Ils furent placés sur les régions pour veiller à la conduite des hommes et des femmes.', en: 'They were placed over the regions to watch the conduct of men and women.' },
        },
      ],
    },

    // 07 — Balance: did the imam do it? (slides 3, 4)
    {
      kind: 'balance',
      id: 'julanda-balance',
      title: { ar: 'فعله الإمام أم لا؟', fr: 'L’imam l’a-t-il fait, ou non ?', en: 'Did the imam do it, or not?' },
      intro: {
        ar: 'ضع كلّ بطاقةٍ على الكفّة الصحيحة: هل هذا ما فعله الإمام الجلندى حقًّا؟',
        fr: 'Pose chaque carte sur le bon plateau : est-ce vraiment ce que fit l’imam al-Julandā ?',
        en: 'Place each card on the right pan: is this what Imam al-Julanda really did?',
      },
      left: { ar: 'فعله الإمام حقًّا', fr: 'L’imam l’a vraiment fait', en: 'The imam really did it' },
      right: { ar: 'لم يفعله الإمام', fr: 'L’imam ne l’a pas fait', en: 'The imam did not do it' },
      weights: [
        {
          id: 'c1',
          text: { ar: 'حقّق العدل بين المسلمين', fr: 'Établit la justice entre musulmans', en: 'Established justice among Muslims' },
          side: 'left',
          explanation: { ar: 'نعم، وكان إمامًا عادلًا مرضيًّا عنه.', fr: 'Oui, et il fut un imam juste, dont on était satisfait.', en: 'Yes — he was a just imam people were pleased with.' },
        },
        {
          id: 'c2',
          text: { ar: 'أبقى الإمامة سرًّا', fr: 'Garda l’imamat secret', en: 'Kept the imamate secret' },
          side: 'right',
          explanation: { ar: 'بل كانت إمامة ظهور: بايعه الناس علنًا سنة 132 هـ.', fr: 'Non : c’était un imamat de manifestation ; les gens lui prêtèrent serment ouvertement en 132 H.', en: 'No — it was an open imamate: the people pledged to him openly in 132 AH.' },
        },
        {
          id: 'c3',
          text: { ar: 'جعل لكلّ عشرةٍ معلّمًا', fr: 'Donna un maître à chaque dizaine', en: 'Gave every ten a teacher' },
          side: 'left',
          explanation: { ar: 'نعم، يربّيهم ويغرس فيهم الأخلاق القرآنية.', fr: 'Oui : il les éduquait et enracinait en eux les valeurs du Coran.', en: 'Yes — to raise them and plant the Qur’an’s morals in them.' },
        },
        {
          id: 'c4',
          text: { ar: 'ترك المناطق بلا قضاة', fr: 'Laissa les régions sans juges', en: 'Left the regions without judges' },
          side: 'right',
          explanation: { ar: 'بل وضع على المناطق الولاة والقضاة.', fr: 'Non : il nomma des gouverneurs et des juges dans les régions.', en: 'No — he placed governors and judges over the regions.' },
        },
        {
          id: 'c5',
          text: { ar: 'تجهّز لحماية رجال طالب الحقّ', fr: 'Se prépara à protéger les hommes de Ṭālib al-Ḥaqq', en: 'Got ready to protect Talib al-Haqq’s men' },
          side: 'left',
          explanation: { ar: 'نعم، تجهّز لصدّ الجيش الملاحق لهم.', fr: 'Oui : il se prépara à repousser l’armée qui les poursuivait.', en: 'Yes — he got ready to push back the army chasing them.' },
        },
        {
          id: 'c6',
          text: { ar: 'أطاع أبا العبّاس السفّاح', fr: 'Obéit à Abū al-‘Abbās al-Saffāḥ', en: 'Obeyed Abu al-‘Abbas al-Saffah' },
          side: 'right',
          explanation: { ar: 'رأى أنّ التسليم للجبابرة والسفّاحين لا يجوز في الدين.', fr: 'Il jugea que se soumettre aux tyrans et aux sanguinaires n’est pas permis en religion.', en: 'He held that submitting to tyrants and bloodshedders is not allowed in religion.' },
        },
        {
          id: 'c7',
          text: { ar: 'اختار قادةً علماء ورِعين', fr: 'Choisit des chefs savants et pieux', en: 'Chose learned, God-fearing leaders' },
          side: 'left',
          explanation: { ar: 'نعم: قائدٌ عالمٌ حازمٌ ورِع على كلّ فرقة.', fr: 'Oui : un chef savant, ferme et pieux à la tête de chaque groupe.', en: 'Yes — a learned, firm, God-fearing leader over each group.' },
        },
        {
          id: 'c8',
          text: { ar: 'اختار قادةً للقوّة وحدها', fr: 'Choisit des chefs pour leur seule force', en: 'Chose leaders for strength alone' },
          side: 'right',
          explanation: { ar: 'اشترط فيهم العلم والحزم والورع معًا.', fr: 'Il exigeait d’eux à la fois le savoir, la fermeté et la piété.', en: 'He required knowledge, firmness and piety all together.' },
        },
      ],
    },

    // 08 — Reading: Khazim's demand (slide 5)
    {
      kind: 'reading',
      id: 'reading-khazim',
      title: { ar: 'اقرأ: العبّاسيون يطلبون الطاعة', fr: 'Lis : les Abbassides exigent l’obéissance', en: 'Read: the Abbasids demand obedience' },
      intro: {
        ar: 'جيشٌ عبّاسيّ يصل إلى عمان، وطلبٌ صعب. ماذا سيجيب الإمام؟',
        fr: 'Une armée abbasside arrive en Oman, avec une exigence difficile. Que répondra l’imam ?',
        en: 'An Abbasid army reaches Oman with a hard demand. What will the imam answer?',
      },
      image: `${IMG}/sword-seal.png`,
      imageAlt: {
        ar: 'سيفٌ مقوّس وخاتمٌ من فضّة على قطعة قماشٍ داكنة فوق صندوقٍ خشبيّ، وبجانبهما مصباحٌ صغير',
        fr: 'Une épée courbe et une bague d’argent sur une étoffe sombre posée sur un coffre de bois, à côté d’une petite lampe',
        en: 'A curved sword and a silver ring on a dark cloth over a wooden chest, beside a small lamp',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'ثائرٌ يفرّ إلى جلفار', fr: 'Un rebelle fuit à Julfār', en: 'A rebel flees to Julfar' },
          text: {
            ar: 'فرّ الثائر شيبان الصفريّ من البحرين إلى منطقة جلفار، المعروفة الآن برأس الخيمة. فجاء خازم بن خزيمة مع الجيش العبّاسيّ إلى عمان طالبًا له.',
            fr: 'Le rebelle Shaybān al-Ṣufrī s’enfuit de Bahreïn vers la région de Julfār, connue aujourd’hui sous le nom de Ras el Khaïmah. Khāzim ibn Khuzayma vint alors en Oman avec l’armée abbasside pour le capturer.',
            en: 'The rebel Shayban al-Sufri fled from Bahrain to the region of Julfar, known today as Ras al-Khaimah. So Khazim ibn Khuzayma came to Oman with the Abbasid army, hunting him.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'المعركة الأولى', fr: 'La première bataille', en: 'The first battle' },
          text: {
            ar: 'لمّا وصل خازم، وجد الإمام الجلندى بن مسعود قد تغلّب على شيبان، بعدما حارب شيبانُ الإمام.',
            fr: 'Quand Khāzim arriva, il trouva que l’imam al-Julandā ibn Mas‘ūd avait déjà vaincu Shaybān, après que celui-ci l’eut combattu.',
            en: 'When Khazim arrived, he found that Imam al-Julanda ibn Mas‘ud had already defeated Shayban, after Shayban had fought the imam.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'الطلب', fr: 'L’exigence', en: 'The demand' },
          text: {
            ar: 'فطلب خازم من الإمام الجلندى السمع والطاعة لأبي العبّاس السفّاح، وأن يسلّمه خاتم شيبان وسيفه، لكي يذهب بهما إلى العراق.',
            fr: 'Khāzim exigea de l’imam al-Julandā qu’il écoute et obéisse à Abū al-‘Abbās al-Saffāḥ, et qu’il lui remette le sceau et l’épée de Shaybān, pour les emporter en Irak.',
            en: 'Khazim demanded that Imam al-Julanda listen to and obey Abu al-‘Abbas al-Saffah, and hand over Shayban’s seal ring and sword so that he could take them to Iraq.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'الجواب', fr: 'La réponse', en: 'The answer' },
          text: {
            ar: 'لكنّ الإمام الجلندى وأصحابه رأوا أنّ ذلك لا يجوز في الدين: فالتسليم للجبابرة والسفّاحين لا يجوز. وأمّا سيف شيبان وخاتمه فليس ملكًا للإمام الجلندى، بل هو ملكٌ لورثته، فهم أحقّ الناس به.',
            fr: 'Mais l’imam al-Julandā et ses compagnons jugèrent que ce n’était pas permis en religion : se soumettre aux tyrans et aux sanguinaires n’est pas permis. Quant à l’épée et au sceau de Shaybān, ils n’appartenaient pas à l’imam, mais à ses héritiers, qui y avaient le plus de droit.',
            en: 'But Imam al-Julanda and his companions held that this was not allowed in religion: submitting to tyrants and bloodshedders is not allowed. As for Shayban’s sword and seal, they did not belong to the imam but to Shayban’s heirs, who had the most right to them.',
          },
        },
      ],
    },

    // 09 — Chat: the answer to Khazim (slide 5)
    {
      kind: 'chat',
      id: 'chat-khazim',
      title: { ar: 'رسالةٌ إلى الإمام', fr: 'Un message pour l’imam', en: 'A message for the imam' },
      intro: {
        ar: 'أنت تختار جواب الإمام وأصحابه. كلّ اختيارٍ صحيح يصير رسالة.',
        fr: 'C’est toi qui choisis la réponse de l’imam et de ses compagnons. Chaque bon choix devient un message.',
        en: 'You choose the answer of the imam and his companions. Each right choice becomes a message.',
      },
      speakers: [
        { id: 'rawi', name: { ar: 'الراوي', fr: 'Le narrateur', en: 'Narrator' }, avatar: '📜', side: 'start', tone: 'night' },
        { id: 'khazim', name: { ar: 'خازم بن خزيمة', fr: 'Khāzim ibn Khuzayma', en: 'Khazim ibn Khuzayma' }, avatar: '⚔️', side: 'start', tone: 'clay' },
        { id: 'imam', name: { ar: 'الإمام الجلندى وأصحابه', fr: 'L’imam al-Julandā et ses compagnons', en: 'Imam al-Julanda and his companions' }, avatar: '⚖️', side: 'end', tone: 'emerald' },
      ],
      steps: [
        {
          type: 'msg',
          id: 's1',
          who: 'rawi',
          text: {
            ar: 'وصل خازم بن خزيمة مع الجيش العبّاسيّ يطلب شيبان الصفريّ، فوجد الإمام الجلندى قد تغلّب عليه.',
            fr: 'Khāzim ibn Khuzayma arriva avec l’armée abbasside à la recherche de Shaybān al-Ṣufrī, et trouva que l’imam al-Julandā l’avait déjà vaincu.',
            en: 'Khazim ibn Khuzayma arrived with the Abbasid army looking for Shayban al-Sufri, and found that Imam al-Julanda had already defeated him.',
          },
        },
        {
          type: 'msg',
          id: 's2',
          who: 'khazim',
          text: {
            ar: 'عليكم السمع والطاعة لأبي العبّاس السفّاح!',
            fr: 'Vous devez écouter et obéir à Abū al-‘Abbās al-Saffāḥ !',
            en: 'You must listen to and obey Abu al-‘Abbas al-Saffah!',
          },
        },
        {
          type: 'reply',
          id: 's3',
          who: 'imam',
          prompt: { ar: 'بماذا أجاب الإمام وأصحابه؟', fr: 'Que répondirent l’imam et ses compagnons ?', en: 'What did the imam and his companions answer?' },
          options: [
            {
              id: 'a',
              label: { ar: 'التسليم للجبابرة والسفّاحين لا يجوز في الدين.', fr: 'Se soumettre aux tyrans et aux sanguinaires n’est pas permis en religion.', en: 'Submitting to tyrants and bloodshedders is not allowed in religion.' },
              correct: true,
              hint: { ar: 'هذا ما رأوه فعلًا.', fr: 'C’est bien ce qu’ils jugèrent.', en: 'That is indeed what they held.' },
            },
            {
              id: 'b',
              label: { ar: 'سمعًا وطاعة، نحن معكم.', fr: 'Nous écoutons et obéissons, nous sommes avec vous.', en: 'We hear and obey, we are with you.' },
              correct: false,
              hint: { ar: 'تذكّر: عُقدت البيعة للجلندى ليُبعد أهل الجور عن عمان.', fr: 'Souviens-toi : le serment fut prêté à al-Julandā pour écarter d’Oman les gens de l’injustice.', en: 'Remember: the pledge to al-Julanda was made to drive the people of injustice out of Oman.' },
            },
          ],
        },
        {
          type: 'msg',
          id: 's4',
          who: 'khazim',
          text: {
            ar: 'إذن سلّموني خاتم شيبان وسيفه، أذهب بهما إلى العراق.',
            fr: 'Alors remettez-moi le sceau et l’épée de Shaybān, que je les emporte en Irak.',
            en: 'Then hand me Shayban’s seal and sword, so I can take them to Iraq.',
          },
        },
        {
          type: 'reply',
          id: 's5',
          who: 'imam',
          prompt: { ar: 'لمن السيف والخاتم في رأي الإمام؟', fr: 'À qui sont l’épée et le sceau, selon l’imam ?', en: 'Whose are the sword and seal, in the imam’s view?' },
          options: [
            {
              id: 'a',
              label: { ar: 'هما للإمام، فهو الذي غلب شيبان.', fr: 'À l’imam, puisqu’il a vaincu Shaybān.', en: 'The imam’s, since he defeated Shayban.' },
              correct: false,
              hint: { ar: 'الإمام لم يرَهما ملكًا له… فلمن يكون مال الميّت؟', fr: 'L’imam ne les considérait pas comme siens… à qui revient le bien d’un défunt ?', en: 'The imam did not see them as his… whose is a dead man’s property?' },
            },
            {
              id: 'b',
              label: { ar: 'ليسا ملكًا لي، بل لورثة شيبان، فهم أحقّ الناس بهما.', fr: 'Ils ne sont pas à moi, mais aux héritiers de Shaybān, qui y ont le plus de droit.', en: 'They are not mine but belong to Shayban’s heirs, who have the most right to them.' },
              correct: true,
              hint: { ar: 'هذا هو الجواب: أمانةٌ حتى مع خصمه.', fr: 'C’est la réponse : de la probité, même envers son adversaire.', en: 'That is the answer: honesty, even towards his enemy.' },
            },
            {
              id: 'c',
              label: { ar: 'هما للخليفة في العراق.', fr: 'Au calife en Irak.', en: 'The caliph’s in Iraq.' },
              correct: false,
              hint: { ar: 'الخليفة لم يكن صاحبهما. فكّر في أهل شيبان.', fr: 'Le calife n’en était pas le propriétaire. Pense à la famille de Shaybān.', en: 'The caliph did not own them. Think of Shayban’s family.' },
            },
          ],
        },
        {
          type: 'msg',
          id: 's6',
          who: 'rawi',
          text: {
            ar: 'رفض الإمام وأصحابه الطاعة للسفّاح وتسليم ما ليس لهم… فوقعت معركةٌ ثانية بجلفار.',
            fr: 'L’imam et ses compagnons refusèrent d’obéir à al-Saffāḥ et de livrer ce qui n’était pas à eux… et une seconde bataille éclata à Julfār.',
            en: 'The imam and his companions refused to obey al-Saffah or hand over what was not theirs… and a second battle broke out at Julfar.',
          },
        },
      ],
    },

    // 10 — Explorer: Julfar (slides 3, 5, 6)
    {
      kind: 'explorer',
      id: 'julfar-explorer',
      title: { ar: 'على ساحل جلفار', fr: 'Sur la côte de Julfār', en: 'On the coast of Julfar' },
      intro: {
        ar: 'هذه خريطةٌ مرسومة لساحلٍ مثل ساحل جلفار، وليست خريطةً دقيقة. اضغط على كلّ نقطةٍ واكتشف ما وقع هنا.',
        fr: 'Voici une carte dessinée d’une côte comme celle de Julfār, pas une carte exacte. Touche chaque point et découvre ce qui s’y passa.',
        en: 'This is a drawn map of a coast like Julfar’s, not an exact map. Tap each point and discover what happened here.',
      },
      image: `${IMG}/julfar-map.png`,
      imageAlt: {
        ar: 'خريطةٌ مرسومة من الأعلى: حصنٌ طينيّ بين النخيل، ومخازن، ورصيفٌ حجريّ، وقاربان في خليجٍ فيروزيّ، وبحرٌ مفتوح، ورمالٌ وصخور',
        fr: 'Une carte vue du ciel : un fort de terre parmi les palmiers, des entrepôts, une jetée de pierre, deux barques dans une baie turquoise, la haute mer, du sable et des rochers',
        en: 'A map seen from above: a mud-brick fort among palms, storehouses, a stone jetty, two boats in a turquoise bay, the open sea, sand and rocks',
      },
      hotspots: [
        {
          id: 'h-sea',
          x: 93,
          y: 22,
          label: { ar: 'من البحرين', fr: 'Depuis Bahreïn', en: 'From Bahrain' },
          description: {
            ar: 'فرّ الثائر شيبان الصفريّ من البحرين إلى منطقة جلفار، المعروفة الآن برأس الخيمة.',
            fr: 'Le rebelle Shaybān al-Ṣufrī s’enfuit de Bahreïn vers la région de Julfār, aujourd’hui Ras el Khaïmah.',
            en: 'The rebel Shayban al-Sufri fled from Bahrain to the region of Julfar, today Ras al-Khaimah.',
          },
        },
        {
          id: 'h-sand',
          x: 22,
          y: 22,
          label: { ar: 'المعركة الأولى', fr: 'La première bataille', en: 'The first battle' },
          description: {
            ar: 'حارب شيبانُ الإمامَ الجلندى، فتغلّب عليه الإمام.',
            fr: 'Shaybān combattit l’imam al-Julandā, et l’imam le vainquit.',
            en: 'Shayban fought Imam al-Julanda, and the imam defeated him.',
          },
        },
        {
          id: 'h-jetty',
          x: 29,
          y: 66,
          label: { ar: 'جيشٌ يطلب شيبان', fr: 'Une armée à la poursuite de Shaybān', en: 'An army hunting Shayban' },
          description: {
            ar: 'جاء خازم بن خزيمة مع الجيش العبّاسيّ إلى عمان طالبًا لشيبان، فوجد الإمام قد تغلّب عليه.',
            fr: 'Khāzim ibn Khuzayma vint en Oman avec l’armée abbasside pour capturer Shaybān, et trouva que l’imam l’avait déjà vaincu.',
            en: 'Khazim ibn Khuzayma came to Oman with the Abbasid army to catch Shayban, and found the imam had already defeated him.',
          },
        },
        {
          id: 'h-store',
          x: 63,
          y: 45,
          label: { ar: 'سيفٌ وخاتم', fr: 'Une épée et un sceau', en: 'A sword and a seal' },
          description: {
            ar: 'طلب خازم خاتم شيبان وسيفه، فرأى الإمام أنّهما ليسا ملكًا له، بل لورثة شيبان.',
            fr: 'Khāzim exigea le sceau et l’épée de Shaybān ; l’imam jugea qu’ils n’étaient pas à lui, mais aux héritiers de Shaybān.',
            en: 'Khazim demanded Shayban’s seal and sword; the imam held that they were not his, but Shayban’s heirs’.',
          },
        },
        {
          id: 'h-fort',
          x: 51,
          y: 40,
          label: { ar: 'المعركة الثانية', fr: 'La seconde bataille', en: 'The second battle' },
          description: {
            ar: 'وقعت معركةٌ ثانية بجلفار بين الإمام الجلندى والجيش العبّاسيّ الكبير، قاوم فيها الإمام حتّى استُشهد رحمه الله، سنة 134 هـ.',
            fr: 'Une seconde bataille éclata à Julfār entre l’imam al-Julandā et la grande armée abbasside ; l’imam résista jusqu’à tomber en martyr, en 134 H.',
            en: 'A second battle broke out at Julfar between Imam al-Julanda and the great Abbasid army; the imam resisted until he was martyred, in 134 AH.',
          },
        },
        {
          id: 'h-boats',
          x: 54,
          y: 62,
          label: { ar: 'هدايةٌ عبر البحر', fr: 'La guidance par la mer', en: 'Guidance across the sea' },
          description: {
            ar: 'أهل عمان بحّارة: ساهموا مبكّرًا في نقل هداية الإسلام عبر البحر إلى فارس وغيرها.',
            fr: 'Les gens d’Oman sont des marins : très tôt, ils aidèrent à porter la guidance de l’islam par la mer jusqu’en Perse et ailleurs.',
            en: 'The people of Oman are seafarers: early on, they helped carry Islam’s guidance across the sea to Persia and beyond.',
          },
        },
      ],
    },

    // 11 — Reading: the end, the darkness and the return of justice (slide 6)
    {
      kind: 'reading',
      id: 'reading-end',
      title: { ar: 'اقرأ: من الظلمة إلى العدل', fr: 'Lis : des ténèbres à la justice', en: 'Read: from darkness to justice' },
      intro: {
        ar: 'معركةٌ ثانية، وليلٌ طويل، ثمّ فجرٌ جديد. انتبه للتواريخ!',
        fr: 'Une seconde bataille, une longue nuit, puis une nouvelle aube. Attention aux dates !',
        en: 'A second battle, a long night, then a new dawn. Watch the dates!',
      },
      image: `${IMG}/ruins.png`,
      imageAlt: {
        ar: 'قريةٌ ساحلية مهدّمة عند الغروب: جدرانٌ طينية متصدّعة، وجذوع نخلٍ محترقة، وقاربٌ مقلوب، ودخانٌ خفيف فوق البحر',
        fr: 'Un village côtier en ruine au crépuscule : murs de terre fissurés, troncs de palmiers brûlés, une barque renversée et une fumée légère sur la mer',
        en: 'A ruined coastal village at dusk: cracked mud walls, burnt palm trunks, an overturned boat and thin smoke over the sea',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'استشهاد الإمام', fr: 'Le martyre de l’imam', en: 'The imam’s martyrdom' },
          text: {
            ar: 'وقعت معركةٌ ثانية بجلفار بين الإمام الجلندى والجيش العبّاسيّ الكبير، قاوم فيها الإمام حتّى استُشهد رحمه الله. ونزل جيش خازم على جيش الإمام فأهلكوهم، واستباحوا المنطقة وخرّبوها. وكان ذلك سنة 134 هـ.',
            fr: 'Une seconde bataille éclata à Julfār entre l’imam al-Julandā et la grande armée abbasside ; l’imam résista jusqu’à tomber en martyr (qu’Allah lui fasse miséricorde). L’armée de Khāzim fondit sur celle de l’imam et l’anéantit, puis pilla et dévasta la région. C’était en 134 H.',
            en: 'A second battle broke out at Julfar between Imam al-Julanda and the great Abbasid army; the imam resisted until he was martyred (may God have mercy on him). Khazim’s army fell on the imam’s army and destroyed it, then plundered and ruined the region. That was in 134 AH.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'سنتان وشهران', fr: 'Deux ans et deux mois', en: 'Two years and two months' },
          text: {
            ar: 'دامت إمامة الجلندى سنتين وشهرين (من 132 هـ إلى 134 هـ).',
            fr: 'L’imamat d’al-Julandā dura deux ans et deux mois (de 132 H à 134 H).',
            en: 'Al-Julanda’s imamate lasted two years and two months (from 132 AH to 134 AH).',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'ظلمةٌ طويلة', fr: 'De longues ténèbres', en: 'A long darkness' },
          text: {
            ar: 'وبقيت عمان في ظلمةٍ من الجور إلى سنة 177 هـ، أي ثلاثًا وأربعين سنة.',
            fr: 'Oman resta plongé dans les ténèbres de l’injustice jusqu’en 177 H, soit quarante-trois ans.',
            en: 'Oman stayed in the darkness of injustice until 177 AH — forty-three years.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'إمامٌ يُعزَل', fr: 'Un imam destitué', en: 'An imam removed' },
          text: {
            ar: 'سنة 177 هـ عادت الإمامة إلى عمان بزعامة محمّد بن أبي عفّان، إلّا أنّه لم يكن عادلًا، فعزله أهل العلم والفقهاء.',
            fr: 'En 177 H, l’imamat revint en Oman sous la conduite de Muḥammad ibn Abī ‘Affān ; mais il n’était pas juste, et les savants et les juristes le destituèrent.',
            en: 'In 177 AH the imamate returned to Oman under Muhammad ibn Abi ‘Affan; but he was not just, so the scholars and jurists removed him.',
          },
        },
        {
          id: 'p5',
          heading: { ar: 'عاد العدل', fr: 'La justice revient', en: 'Justice returns' },
          text: {
            ar: 'وبايع المسلمون الوارث بن كعب الخروصيّ، فعاد العدل وطريق الحقّ إلى المنطقة.',
            fr: 'Les musulmans prêtèrent alors serment à al-Wārith ibn Ka‘b al-Kharūṣī, et la justice et la voie de la vérité revinrent dans la région.',
            en: 'Then the Muslims pledged allegiance to al-Warith ibn Ka‘b al-Kharusi, and justice and the path of truth returned to the region.',
          },
        },
      ],
    },

    // 12 — Timeline (slides 3, 6 + approximate context steps)
    {
      kind: 'timeline',
      id: 'timeline',
      title: { ar: 'خطّ الزمن', fr: 'La frise du temps', en: 'The timeline' },
      intro: {
        ar: 'اضغط على كلّ محطّة لتراها من جديد، من اليمن إلى عودة العدل في عمان.',
        fr: 'Touche chaque étape pour la revoir, du Yémen au retour de la justice en Oman.',
        en: 'Tap each stop to see it again, from Yemen to the return of justice in Oman.',
      },
      image: `${IMG}/night.png`,
      imageAlt: {
        ar: 'ليلٌ مظلم فوق وادٍ جبليّ، غيومٌ ثقيلة، وبيوتٌ طينية مطفأة الأنوار ونخيل',
        fr: 'Une nuit sombre sur une vallée de montagne, des nuages lourds, des maisons de terre aux fenêtres éteintes et des palmiers',
        en: 'A dark night over a mountain valley, heavy clouds, mud-brick houses with dark windows and palm trees',
      },
      steps: [
        {
          id: 't1',
          period: { ar: 'نحو 129 هـ', fr: 'Vers 129 H', en: 'About 129 AH' },
          label: { ar: 'طالب الحقّ في اليمن', fr: 'Ṭālib al-Ḥaqq au Yémen', en: 'Talib al-Haqq in Yemen' },
          detail: {
            ar: 'قامت إمامة طالب الحقّ عبد الله بن يحيى الكنديّ في حضرموت واليمن.',
            fr: 'L’imamat de Ṭālib al-Ḥaqq ‘Abd Allāh ibn Yaḥyā al-Kindī s’établit au Ḥaḍramawt et au Yémen.',
            en: 'The imamate of Talib al-Haqq ‘Abdullah ibn Yahya al-Kindi was set up in Hadramawt and Yemen.',
          },
          certainty: 'approximate',
        },
        {
          id: 't2',
          period: { ar: 'نحو 130 هـ', fr: 'Vers 130 H', en: 'About 130 AH' },
          label: { ar: 'الحجاز، ثمّ مقتل طالب الحقّ', fr: 'Le Hedjaz, puis la mort de Ṭālib al-Ḥaqq', en: 'The Hijaz, then Talib al-Haqq’s death' },
          detail: {
            ar: 'بلغ أبو حمزة المختار بن عوف مكّة والمدينة، ثمّ هزمهما جيشٌ أمويّ وقُتل طالب الحقّ في اليمن، ففرّ بعض أصحابه إلى عمان.',
            fr: 'Abū Ḥamza al-Mukhtār ibn ‘Awf atteignit La Mecque et Médine ; puis une armée omeyyade les vainquit, Ṭālib al-Ḥaqq fut tué au Yémen, et certains de ses compagnons s’enfuirent en Oman.',
            en: 'Abu Hamza al-Mukhtar ibn ‘Awf reached Makkah and Madina; then an Umayyad army defeated them, Talib al-Haqq was killed in Yemen, and some of his companions fled to Oman.',
          },
          certainty: 'approximate',
        },
        {
          id: 't3',
          period: { ar: '132 هـ', fr: '132 H', en: '132 AH' },
          label: { ar: 'البيعة للجلندى', fr: 'Le serment à al-Julandā', en: 'The pledge to al-Julanda' },
          detail: {
            ar: 'قامت الدولة العبّاسية في العراق ولم تتبدّل الأحوال، فعقد الناس للجلندى بن مسعود البيعة بالإمامة.',
            fr: 'L’État abbasside fut fondé en Irak sans que rien ne change ; les gens prêtèrent serment à al-Julandā ibn Mas‘ūd comme imam.',
            en: 'The Abbasid state was founded in Iraq and nothing changed, so the people pledged allegiance to al-Julanda ibn Mas‘ud as imam.',
          },
        },
        {
          id: 't4',
          period: { ar: 'بعد البيعة', fr: 'Après le serment', en: 'After the pledge' },
          label: { ar: 'شيبان وخازم', fr: 'Shaybān et Khāzim', en: 'Shayban and Khazim' },
          detail: {
            ar: 'فرّ شيبان الصفريّ إلى جلفار فتغلّب عليه الإمام، ثمّ جاء خازم يطلب الطاعة للسفّاح والسيف والخاتم، فرفض الإمام.',
            fr: 'Shaybān al-Ṣufrī s’enfuit à Julfār et l’imam le vainquit ; puis Khāzim vint exiger l’obéissance à al-Saffāḥ, l’épée et le sceau ; l’imam refusa.',
            en: 'Shayban al-Sufri fled to Julfar and the imam defeated him; then Khazim came demanding obedience to al-Saffah, the sword and the seal; the imam refused.',
          },
        },
        {
          id: 't5',
          period: { ar: '134 هـ', fr: '134 H', en: '134 AH' },
          label: { ar: 'استشهاد الجلندى', fr: 'Le martyre d’al-Julandā', en: 'Al-Julanda’s martyrdom' },
          detail: {
            ar: 'معركةٌ ثانية بجلفار، استُشهد فيها الإمام بعد إمامةٍ دامت سنتين وشهرين.',
            fr: 'Une seconde bataille à Julfār, où l’imam tomba en martyr après un imamat de deux ans et deux mois.',
            en: 'A second battle at Julfar, where the imam was martyred after an imamate of two years and two months.',
          },
        },
        {
          id: 't6',
          period: { ar: '134 – 177 هـ', fr: '134 – 177 H', en: '134 – 177 AH' },
          label: { ar: 'ظلمة الجور', fr: 'Les ténèbres de l’injustice', en: 'The darkness of injustice' },
          detail: {
            ar: 'بقيت عمان في ظلمةٍ من الجور ثلاثًا وأربعين سنة.',
            fr: 'Oman resta quarante-trois ans dans les ténèbres de l’injustice.',
            en: 'Oman stayed forty-three years in the darkness of injustice.',
          },
        },
        {
          id: 't7',
          period: { ar: '177 هـ', fr: '177 H', en: '177 AH' },
          label: { ar: 'عودة الإمامة', fr: 'Le retour de l’imamat', en: 'The imamate returns' },
          detail: {
            ar: 'عادت الإمامة بزعامة محمّد بن أبي عفّان، فلمّا لم يكن عادلًا عزله أهل العلم، وبايع المسلمون الوارث بن كعب الخروصيّ، فعاد العدل.',
            fr: 'L’imamat revint avec Muḥammad ibn Abī ‘Affān ; comme il n’était pas juste, les savants le destituèrent, et les musulmans prêtèrent serment à al-Wārith ibn Ka‘b al-Kharūṣī : la justice revint.',
            en: 'The imamate returned under Muhammad ibn Abi ‘Affan; as he was not just, the scholars removed him, and the Muslims pledged to al-Warith ibn Ka‘b al-Kharusi: justice returned.',
          },
        },
      ],
    },

    // 13 — Swipe: justice or injustice (slides 3–6)
    {
      kind: 'swipe',
      id: 'swipe',
      title: { ar: 'عدلٌ أم جور؟', fr: 'Justice ou injustice ?', en: 'Justice or injustice?' },
      intro: {
        ar: 'اسحب كلّ بطاقة: هل هذا الفعل من العدل وطريق الحقّ، أم من الجور؟',
        fr: 'Glisse chaque carte : cet acte relève-t-il de la justice et de la voie de la vérité, ou de l’injustice ?',
        en: 'Swipe each card: is this deed part of justice and the path of truth, or of injustice?',
      },
      left: {
        label: { ar: 'جورٌ وظلم', fr: 'Injustice et oppression', en: 'Injustice and oppression' },
        tag: { ar: 'جور', fr: 'Injustice', en: 'Injustice' },
      },
      right: {
        label: { ar: 'عدلٌ وطريق حقّ', fr: 'Justice et voie de vérité', en: 'Justice and the path of truth' },
        tag: { ar: 'عدل', fr: 'Justice', en: 'Justice' },
      },
      cards: [
        {
          id: 'c1',
          who: { ar: 'الإمام الجلندى', fr: 'L’imam al-Julandā', en: 'Imam al-Julanda' },
          deed: { ar: 'حمى رجال طالب الحقّ الفارّين', fr: 'Protégea les hommes de Ṭālib al-Ḥaqq en fuite', en: 'Protected Talib al-Haqq’s fleeing men' },
          image: `${IMG}/julfar.png`,
          side: 'right',
          explanation: { ar: 'جاؤوا يطلبون الأمن، فتجهّز لصدّ الجيش الملاحق لهم.', fr: 'Ils venaient chercher la sécurité ; il se prépara à repousser l’armée qui les poursuivait.', en: 'They came seeking safety, and he got ready to push back the army chasing them.' },
        },
        {
          id: 'c2',
          who: { ar: 'جيش خازم', fr: 'L’armée de Khāzim', en: 'Khazim’s army' },
          deed: { ar: 'استباح المنطقة وخرّبها', fr: 'Pilla et dévasta la région', en: 'Plundered and ruined the region' },
          image: `${IMG}/ruins.png`,
          side: 'left',
          explanation: { ar: 'بعد استشهاد الإمام سنة 134 هـ، أهلكوا جيشه واستباحوا المنطقة.', fr: 'Après le martyre de l’imam en 134 H, ils anéantirent son armée et pillèrent la région.', en: 'After the imam’s martyrdom in 134 AH, they destroyed his army and plundered the region.' },
        },
        {
          id: 'c3',
          who: { ar: 'الإمام الجلندى', fr: 'L’imam al-Julandā', en: 'Imam al-Julanda' },
          deed: { ar: 'حفظ سيف شيبان لورثته', fr: 'Garda l’épée de Shaybān pour ses héritiers', en: 'Kept Shayban’s sword for his heirs' },
          image: `${IMG}/sword-seal.png`,
          side: 'right',
          explanation: { ar: 'رأى أنّ السيف والخاتم ملكٌ لورثة شيبان، فهم أحقّ الناس بهما.', fr: 'Il jugea que l’épée et le sceau revenaient aux héritiers de Shaybān, qui y avaient le plus de droit.', en: 'He held that the sword and seal belonged to Shayban’s heirs, who had the most right to them.' },
        },
        {
          id: 'c4',
          who: { ar: 'محمّد بن أبي عفّان', fr: 'Muḥammad ibn Abī ‘Affān', en: 'Muhammad ibn Abi ‘Affan' },
          deed: { ar: 'حكم بغير عدل', fr: 'Gouverna sans justice', en: 'Ruled without justice' },
          image: `${IMG}/night.png`,
          side: 'left',
          explanation: { ar: 'عادت الإمامة بزعامته سنة 177 هـ، لكنّه لم يكن عادلًا فعزله أهل العلم.', fr: 'L’imamat revint avec lui en 177 H, mais il n’était pas juste, et les savants le destituèrent.', en: 'The imamate returned under him in 177 AH, but he was not just, so the scholars removed him.' },
        },
        {
          id: 'c5',
          who: { ar: 'أهل العلم والفقهاء', fr: 'Les savants et les juristes', en: 'The scholars and jurists' },
          deed: { ar: 'عزلوا إمامًا غير عادل', fr: 'Destituèrent un imam injuste', en: 'Removed an unjust imam' },
          image: `${IMG}/majlis.png`,
          side: 'right',
          explanation: { ar: 'الإمامة أمانةٌ للعدل، فلمّا غاب العدل عزلوه وبايع المسلمون الوارث بن كعب.', fr: 'L’imamat est un dépôt pour la justice : quand la justice manqua, ils le destituèrent, et les musulmans prêtèrent serment à al-Wārith ibn Ka‘b.', en: 'The imamate is a trust for justice: when justice was missing they removed him, and the Muslims pledged to al-Warith ibn Ka‘b.' },
        },
        {
          id: 'c6',
          who: { ar: 'الولاة والقضاة', fr: 'Gouverneurs et juges', en: 'Governors and judges' },
          deed: { ar: 'فصلوا في خصومات الناس', fr: 'Tranchèrent les litiges des gens', en: 'Settled people’s disputes' },
          image: `${IMG}/majlis.png`,
          side: 'right',
          explanation: { ar: 'وضعهم الإمام على المناطق لتُرفع إليهم الشكاوى فيفصلوا فيها.', fr: 'L’imam les plaça dans les régions pour recevoir les plaintes et les trancher.', en: 'The imam placed them over the regions to receive complaints and settle them.' },
        },
        {
          id: 'c7',
          who: { ar: 'الوارث بن كعب الخروصيّ', fr: 'Al-Wārith ibn Ka‘b al-Kharūṣī', en: 'Al-Warith ibn Ka‘b al-Kharusi' },
          deed: { ar: 'أعاد طريق الحقّ إلى عمان', fr: 'Ramena la voie de la vérité en Oman', en: 'Brought the path of truth back to Oman' },
          image: `${IMG}/dawn.png`,
          side: 'right',
          explanation: { ar: 'بايعه المسلمون، فعاد العدل وطريق الحقّ إلى المنطقة.', fr: 'Les musulmans lui prêtèrent serment, et la justice et la voie de la vérité revinrent dans la région.', en: 'The Muslims pledged to him, and justice and the path of truth returned to the region.' },
        },
      ],
    },

    // 14 — Memory: the people of the story (slides 3, 5, 6)
    {
      kind: 'memory',
      id: 'people-memory',
      title: { ar: 'من هو؟', fr: 'Qui est-ce ?', en: 'Who is it?' },
      intro: {
        ar: 'أسماءٌ كثيرة في هذه القصّة! احفظ كلّ بطاقةٍ وما تدلّ عليه قبل أن تنقلب.',
        fr: 'Beaucoup de noms dans cette histoire ! Mémorise chaque carte avant qu’elle ne se retourne.',
        en: 'Lots of names in this story! Memorise each card before it flips.',
      },
      image: `${IMG}/hero.png`,
      cards: [
        { id: 'julanda', label: { ar: 'الجلندى بن مسعود', fr: 'Al-Julandā ibn Mas‘ūd', en: 'Al-Julanda ibn Mas‘ud' }, category: { ar: 'الإمام الأوّل في عمان', fr: 'Premier imam d’Oman', en: 'First imam of Oman' } },
        { id: 'warith', label: { ar: 'الوارث بن كعب', fr: 'Al-Wārith ibn Ka‘b', en: 'Al-Warith ibn Ka‘b' }, category: { ar: 'إمامٌ أعاد العدل', fr: 'Imam qui ramena la justice', en: 'Imam who restored justice' } },
        { id: 'talib', label: { ar: 'طالب الحقّ', fr: 'Ṭālib al-Ḥaqq', en: 'Talib al-Haqq' }, category: { ar: 'إمامٌ في اليمن', fr: 'Imam au Yémen', en: 'Imam in Yemen' } },
        { id: 'khazim', label: { ar: 'خازم بن خزيمة', fr: 'Khāzim ibn Khuzayma', en: 'Khazim ibn Khuzayma' }, category: { ar: 'قائدٌ عبّاسيّ', fr: 'Chef abbasside', en: 'Abbasid commander' } },
        { id: 'saffah', label: { ar: 'أبو العبّاس السفّاح', fr: 'Abū al-‘Abbās al-Saffāḥ', en: 'Abu al-‘Abbas al-Saffah' }, category: { ar: 'خليفةٌ عبّاسيّ', fr: 'Calife abbasside', en: 'Abbasid caliph' } },
        { id: 'shayban', label: { ar: 'شيبان الصفريّ', fr: 'Shaybān al-Ṣufrī', en: 'Shayban al-Sufri' }, category: { ar: 'ثائرٌ فرّ من البحرين', fr: 'Rebelle venu de Bahreïn', en: 'Rebel who fled Bahrain' } },
      ],
      rounds: [
        {
          id: 'imams',
          question: { ar: 'أين بطاقات الأئمّة الثلاثة؟', fr: 'Où sont les cartes des trois imams ?', en: 'Where are the cards of the three imams?' },
          correctIds: ['julanda', 'warith', 'talib'],
        },
        {
          id: 'abbasids',
          question: { ar: 'أين بطاقتا العبّاسيَّين؟', fr: 'Où sont les cartes des deux Abbassides ?', en: 'Where are the cards of the two Abbasids?' },
          correctIds: ['khazim', 'saffah'],
        },
        {
          id: 'sword',
          question: { ar: 'أين بطاقة صاحب السيف والخاتم؟', fr: 'Où est la carte du propriétaire de l’épée et du sceau ?', en: 'Where is the card of the owner of the sword and seal?' },
          correctIds: ['shayban'],
        },
      ],
    },

    // 15 — Blitz
    {
      kind: 'blitz',
      id: 'blitz',
      title: { ar: 'جولة سريعة', fr: 'Manche éclair', en: 'Speed round' },
      intro: {
        ar: 'عشر ثوانٍ لكلّ عبارة — صحيحة أم خاطئة؟ حافظ على سلسلة انتصاراتك!',
        fr: 'Dix secondes par affirmation — vrai ou faux ? Garde ta série en vie !',
        en: 'Ten seconds per statement — true or false? Keep your streak alive!',
      },
      secondsPerCard: 10,
      statements: [
        {
          id: 'b1',
          text: { ar: 'عُقدت البيعة للجلندى سنة 132 هـ.', fr: 'Le serment à al-Julandā fut prêté en 132 H.', en: 'The pledge to al-Julanda was made in 132 AH.' },
          answer: true,
          explanation: { ar: 'نعم، لمّا قامت الدولة العبّاسية ولم تتبدّل الأحوال.', fr: 'Oui, quand l’État abbasside fut fondé sans que rien ne change.', en: 'Yes — when the Abbasid state rose and nothing changed.' },
        },
        {
          id: 'b2',
          text: { ar: 'الجلندى من تلامذة الإمام جابر بن زيد مباشرةً.', fr: 'Al-Julandā fut directement l’élève de l’imam Jābir ibn Zayd.', en: 'Al-Julanda was directly a student of Imam Jabir ibn Zayd.' },
          answer: false,
          explanation: { ar: 'هو أحد تلامذة الإمام أبي عبيدة.', fr: 'Il était l’un des élèves de l’imam Abū ‘Ubayda.', en: 'He was one of Imam Abu ‘Ubayda’s students.' },
        },
        {
          id: 'b3',
          text: { ar: 'جلفار هي اليوم رأس الخيمة.', fr: 'Julfār est aujourd’hui Ras el Khaïmah.', en: 'Julfar is today Ras al-Khaimah.' },
          answer: true,
          explanation: { ar: 'نعم، منطقة جلفار المعروفة الآن برأس الخيمة.', fr: 'Oui : la région de Julfār est connue aujourd’hui sous le nom de Ras el Khaïmah.', en: 'Yes — the region of Julfar is known today as Ras al-Khaimah.' },
        },
        {
          id: 'b4',
          text: { ar: 'سلّم الإمام سيف شيبان وخاتمه لخازم.', fr: 'L’imam remit l’épée et le sceau de Shaybān à Khāzim.', en: 'The imam handed Shayban’s sword and seal to Khazim.' },
          answer: false,
          explanation: { ar: 'رفض: هما ملكٌ لورثة شيبان.', fr: 'Il refusa : ils appartenaient aux héritiers de Shaybān.', en: 'He refused: they belonged to Shayban’s heirs.' },
        },
        {
          id: 'b5',
          text: { ar: 'دامت إمامة الجلندى سنتين وشهرين.', fr: 'L’imamat d’al-Julandā dura deux ans et deux mois.', en: 'Al-Julanda’s imamate lasted two years and two months.' },
          answer: true,
          explanation: { ar: 'نعم، من 132 هـ إلى استشهاده سنة 134 هـ.', fr: 'Oui, de 132 H à son martyre en 134 H.', en: 'Yes — from 132 AH to his martyrdom in 134 AH.' },
        },
        {
          id: 'b6',
          text: { ar: 'كانت فرق الشراة من خمسين رجلًا.', fr: 'Les groupes des shurāt comptaient cinquante hommes.', en: 'The groups of the shurat had fifty men.' },
          answer: false,
          explanation: { ar: 'بل من مائتين أو يزيد، وكلّ فرقةٍ مجموعاتٌ من عشرة.', fr: 'Non : deux cents ou plus, chaque groupe divisé en équipes de dix.', en: 'No — two hundred or more, each split into teams of ten.' },
        },
        {
          id: 'b7',
          text: { ar: 'عزل أهل العلم محمّد بن أبي عفّان لأنّه لم يكن عادلًا.', fr: 'Les savants destituèrent Muḥammad ibn Abī ‘Affān car il n’était pas juste.', en: 'The scholars removed Muhammad ibn Abi ‘Affan because he was not just.' },
          answer: true,
          explanation: { ar: 'نعم، ثمّ بايع المسلمون الوارث بن كعب الخروصيّ.', fr: 'Oui ; puis les musulmans prêtèrent serment à al-Wārith ibn Ka‘b al-Kharūṣī.', en: 'Yes — then the Muslims pledged to al-Warith ibn Ka‘b al-Kharusi.' },
        },
        {
          id: 'b8',
          text: { ar: 'عاد العدل إلى عمان مباشرةً بعد سنة 134 هـ.', fr: 'La justice revint en Oman juste après 134 H.', en: 'Justice returned to Oman right after 134 AH.' },
          answer: false,
          explanation: { ar: 'بقيت عمان في ظلمةٍ من الجور إلى سنة 177 هـ.', fr: 'Oman resta dans les ténèbres de l’injustice jusqu’en 177 H.', en: 'Oman stayed in the darkness of injustice until 177 AH.' },
        },
      ],
    },

    // 16 — Quiz: whole-lesson review
    {
      kind: 'quiz',
      id: 'quiz',
      title: { ar: 'اختبر معلوماتك', fr: 'Teste tes connaissances', en: 'Test your knowledge' },
      intro: {
        ar: 'أسئلةٌ متنوّعة تجمع الدرس كلّه. يمكن أن يجيب عنها القسم كلّه معًا!',
        fr: 'Des questions variées qui reprennent toute la leçon. Toute la classe peut y répondre ensemble !',
        en: 'Varied questions covering the whole lesson. The whole class can answer them together!',
      },
      questions: [
        {
          id: 'q-words',
          type: 'matching',
          question: { ar: 'صِل كلّ دليلٍ بكلمة الدرس التي تناسبه', fr: 'Relie chaque indice au mot de la leçon qui lui correspond', en: 'Match each clue to the lesson word it describes' },
          pairs: [
            { id: 'w-julfar', left: { ar: 'منطقةٌ تُعرف الآن برأس الخيمة', fr: 'Une région connue aujourd’hui comme Ras el Khaïmah', en: 'A region known today as Ras al-Khaimah' }, right: { ar: 'جلفار', fr: 'Julfār', en: 'Julfar' } },
            { id: 'w-shurat', left: { ar: 'متطوّعون لخدمة المجتمع الإسلاميّ', fr: 'Des volontaires au service de la société musulmane', en: 'Volunteers serving the Muslim society' }, right: { ar: 'الشراة', fr: 'Les shurāt', en: 'The shurat' } },
            { id: 'w-zuhur', left: { ar: 'إمامةٌ معلنة، عكس الكتمان', fr: 'Un imamat déclaré, le contraire du secret', en: 'A declared imamate, the opposite of secrecy' }, right: { ar: 'إمامة الظهور', fr: 'L’imamat de manifestation', en: 'The open imamate' } },
            { id: 'w-bahrain', left: { ar: 'البلد الذي فرّ منه شيبان', fr: 'Le pays d’où s’enfuit Shaybān', en: 'The land Shayban fled from' }, right: { ar: 'البحرين', fr: 'Bahreïn', en: 'Bahrain' } },
            { id: 'w-heirs', left: { ar: 'أحقّ الناس بسيف شيبان وخاتمه', fr: 'Ceux qui ont le plus de droit sur l’épée et le sceau de Shaybān', en: 'Those with the most right to Shayban’s sword and seal' }, right: { ar: 'ورثته', fr: 'Ses héritiers', en: 'His heirs' } },
          ],
          explanation: {
            ar: 'جلفار: المعروفة الآن برأس الخيمة، وفيها وقعت المعركتان. الشراة: تطوّعوا لخدمة المجتمع، فقسّمهم الإمام فرقًا ومجموعات. إمامة الظهور: إمامةٌ معلنة، كإمامة الجلندى. البحرين: فرّ منها شيبان إلى جلفار. والورثة: أحقّ الناس بسيف شيبان وخاتمه.',
            fr: 'Julfār : aujourd’hui Ras el Khaïmah, où eurent lieu les deux batailles. Les shurāt : volontaires au service de la société, répartis par l’imam en groupes et en équipes. L’imamat de manifestation : un imamat déclaré, comme celui d’al-Julandā. Bahreïn : Shaybān s’en enfuit vers Julfār. Les héritiers : ceux qui ont le plus de droit sur l’épée et le sceau de Shaybān.',
            en: 'Julfar: today Ras al-Khaimah, where both battles took place. The shurat: volunteers serving society, organised by the imam into groups and teams. The open imamate: a declared imamate, like al-Julanda’s. Bahrain: Shayban fled from it to Julfar. The heirs: those with the most right to Shayban’s sword and seal.',
          },
        },
        {
          id: 'q-order',
          type: 'ordering',
          question: { ar: 'رتّب الأحداث من الأقدم إلى الأحدث', fr: 'Range les faits du plus ancien au plus récent', en: 'Put the events in order, oldest first' },
          items: [
            { id: 'o1', label: { ar: 'مقتل طالب الحقّ في اليمن', fr: 'La mort de Ṭālib al-Ḥaqq au Yémen', en: 'Talib al-Haqq killed in Yemen' } },
            { id: 'o2', label: { ar: 'البيعة للجلندى (132 هـ)', fr: 'Le serment à al-Julandā (132 H)', en: 'The pledge to al-Julanda (132 AH)' } },
            { id: 'o3', label: { ar: 'خازم يطلب الطاعة والسيف والخاتم', fr: 'Khāzim exige l’obéissance, l’épée et le sceau', en: 'Khazim demands obedience, the sword and the seal' } },
            { id: 'o4', label: { ar: 'استشهاد الجلندى (134 هـ)', fr: 'Le martyre d’al-Julandā (134 H)', en: 'Al-Julanda’s martyrdom (134 AH)' } },
            { id: 'o5', label: { ar: 'عودة الإمامة (177 هـ)', fr: 'Le retour de l’imamat (177 H)', en: 'The imamate returns (177 AH)' } },
          ],
          explanation: {
            ar: 'مقتل طالب الحقّ ← فرار أصحابه إلى عمان ← البيعة سنة 132 هـ ← شيبان ثمّ خازم ← المعركة الثانية سنة 134 هـ ← ظلمة الجور ← عودة الإمامة سنة 177 هـ.',
            fr: 'Mort de Ṭālib al-Ḥaqq → fuite de ses compagnons en Oman → serment en 132 H → Shaybān puis Khāzim → seconde bataille en 134 H → ténèbres de l’injustice → retour de l’imamat en 177 H.',
            en: 'Talib al-Haqq killed → his companions flee to Oman → the pledge in 132 AH → Shayban, then Khazim → the second battle in 134 AH → the darkness of injustice → the imamate returns in 177 AH.',
          },
        },
        {
          id: 'q-why',
          type: 'mcq',
          question: { ar: 'لماذا عزم الجلندى على إظهار الحقّ؟', fr: 'Pourquoi al-Julandā résolut-il de faire paraître la vérité ?', en: 'Why did al-Julanda resolve to make the truth appear?' },
          options: [
            { id: 'a', label: { ar: 'لأنّ أحوال البلاد لم تتبدّل بقيام الدولة العبّاسية', fr: 'Parce que l’État abbasside n’avait rien changé', en: 'Because the Abbasid state had changed nothing' } },
            { id: 'b', label: { ar: 'لأنّ أبا العبّاس السفّاح طلب منه ذلك', fr: 'Parce qu’Abū al-‘Abbās al-Saffāḥ le lui avait demandé', en: 'Because Abu al-‘Abbas al-Saffah asked him to' } },
            { id: 'c', label: { ar: 'لأنّ شيبان دعاه إلى ذلك', fr: 'Parce que Shaybān l’y avait invité', en: 'Because Shayban invited him to' } },
          ],
          correctId: 'a',
          explanation: {
            ar: 'لمّا قامت الدولة العبّاسية في العراق ولم تتبدّل أحوال البلاد، عزم على إظهار الحقّ والعمل به، وإبعاد أهل الجور من عمان.',
            fr: 'Quand l’État abbasside fut fondé en Irak sans que la situation change, il résolut de faire paraître la vérité, de la pratiquer et d’écarter d’Oman les gens de l’injustice.',
            en: 'When the Abbasid state rose in Iraq and conditions did not change, he resolved to make the truth appear, act on it, and drive the people of injustice out of Oman.',
          },
        },
        {
          id: 'q-refuse',
          type: 'mcq',
          question: { ar: 'لماذا رفض الإمام وأصحابه السمع والطاعة للسفّاح؟', fr: 'Pourquoi l’imam et ses compagnons refusèrent-ils d’obéir à al-Saffāḥ ?', en: 'Why did the imam and his companions refuse to obey al-Saffah?' },
          options: [
            { id: 'a', label: { ar: 'لأنّ جيشهم كان أكبر', fr: 'Parce que leur armée était plus grande', en: 'Because their army was bigger' } },
            { id: 'b', label: { ar: 'لأنّ التسليم للجبابرة والسفّاحين لا يجوز في الدين', fr: 'Parce que se soumettre aux tyrans n’est pas permis en religion', en: 'Because submitting to tyrants is not allowed in religion' } },
            { id: 'c', label: { ar: 'لأنّهم أرادوا السيف والخاتم لأنفسهم', fr: 'Parce qu’ils voulaient l’épée et le sceau pour eux', en: 'Because they wanted the sword and seal for themselves' } },
          ],
          correctId: 'b',
          explanation: {
            ar: 'رأوا أنّ ذلك لا يجوز في الدين. أمّا السيف والخاتم فلم يريدوهما لأنفسهم: هما لورثة شيبان.',
            fr: 'Ils jugèrent que ce n’était pas permis en religion. Quant à l’épée et au sceau, ils ne les voulaient pas pour eux : ils revenaient aux héritiers de Shaybān.',
            en: 'They held that it was not allowed in religion. As for the sword and seal, they did not want them for themselves: they were Shayban’s heirs’.',
          },
        },
        {
          id: 'q-years',
          type: 'mcq',
          question: { ar: 'كم سنةً بقيت عمان في ظلمة الجور (من 134 هـ إلى 177 هـ)؟', fr: 'Combien d’années Oman resta-t-il dans l’injustice (de 134 H à 177 H) ?', en: 'How many years did Oman stay in injustice (from 134 AH to 177 AH)?' },
          options: [
            { id: 'n2', label: { ar: 'سنتين', fr: '2 ans', en: '2 years' } },
            { id: 'n43', label: { ar: '43 سنة', fr: '43 ans', en: '43 years' } },
            { id: 'n77', label: { ar: '77 سنة', fr: '77 ans', en: '77 years' } },
          ],
          correctId: 'n43',
          explanation: {
            ar: '177 − 134 = 43 سنة من الجور، بعد إمامةٍ عادلة لم تدم إلّا سنتين وشهرين.',
            fr: '177 − 134 = 43 ans d’injustice, après un imamat juste qui ne dura que deux ans et deux mois.',
            en: '177 − 134 = 43 years of injustice, after a just imamate that lasted only two years and two months.',
          },
        },
        {
          id: 'q-tf',
          type: 'truefalse',
          question: {
            ar: 'كان لكلّ مجموعةٍ من عشرة شراة معلّمٌ يغرس فيهم الأخلاق القرآنية.',
            fr: 'Chaque équipe de dix shurāt avait un maître qui enracinait en eux les valeurs du Coran.',
            en: 'Each team of ten shurat had a teacher who planted the Qur’an’s morals in them.',
          },
          answer: true,
          explanation: {
            ar: 'صحيح: فرقٌ من مائتين أو يزيد بقائدٍ عالمٍ حازمٍ ورِع، وفي داخلها مجموعاتٌ من عشرة لكلّ منها معلّم.',
            fr: 'Vrai : des groupes de deux cents ou plus avec un chef savant, ferme et pieux, et à l’intérieur des équipes de dix, chacune avec son maître.',
            en: 'True: groups of two hundred or more under a learned, firm, God-fearing leader, and inside them teams of ten, each with its teacher.',
          },
        },
      ],
    },

    // 17 — Values (slide 7, «أعتبر»)
    {
      kind: 'value',
      id: 'values',
      title: { ar: 'ماذا نتعلّم من هذا الدرس؟', fr: 'Que retenir de cette leçon ?', en: 'What do we learn from this lesson?' },
      prompt: {
        ar: 'لماذا لم يكتفِ الإمام الجلندى بجيشٍ قويّ، بل جعل لكلّ عشرةٍ معلّمًا؟',
        fr: 'Pourquoi l’imam al-Julandā ne se contenta-t-il pas d’une armée forte, mais donna-t-il un maître à chaque dizaine ?',
        en: 'Why did Imam al-Julanda not settle for a strong army, but give every ten a teacher?',
      },
      choices: [
        {
          id: 'number',
          isCorrect: false,
          label: { ar: 'ليكثر عدد الجنود فقط', fr: 'Seulement pour avoir plus de soldats', en: 'Only to have more soldiers' },
          feedback: { ar: 'فكّر ثانيةً: المعلّم لا يزيد العدد، بل يغرس الأخلاق.', fr: 'Réfléchis encore : le maître n’augmente pas le nombre, il enracine les valeurs.', en: 'Think again: a teacher does not add numbers — he plants morals.' },
        },
        {
          id: 'adab',
          isCorrect: true,
          label: { ar: 'لأنّ صلاح الفرد وأدبه صلاحٌ للمجتمع كلّه', fr: 'Parce que la droiture de l’individu fait celle de toute la société', en: 'Because each person’s good conduct makes the whole society good' },
          feedback: { ar: 'صحيح — النظام والتربية معًا: رجالٌ تتوفّر فيهم القيم، ويكاتف بعضهم بعضًا.', fr: 'Exact — l’organisation et l’éducation ensemble : des hommes porteurs de valeurs, qui se soutiennent les uns les autres.', en: 'Correct — organisation and upbringing together: people with values who stand shoulder to shoulder.' },
        },
        {
          id: 'chance',
          isCorrect: false,
          label: { ar: 'لم يكن لذلك سببٌ واضح', fr: 'Il n’y avait pas de raison claire', en: 'There was no clear reason' },
          feedback: { ar: 'بل كان مقصودًا: يساعد النظام في الحصول على نتائج أفضل.', fr: 'Si, c’était voulu : l’organisation aide à obtenir de meilleurs résultats.', en: 'It was deliberate: organisation helps get better results.' },
        },
      ],
      valuesTitle: { ar: 'عِبرٌ من الإمامة في عمان — اقلب كلّ بطاقة', fr: 'Des leçons de l’imamat d’Oman — retourne chaque carte', en: 'Lessons from the imamate in Oman — flip each card' },
      values: [
        {
          id: 'order',
          value: { ar: 'النظام', fr: 'L’organisation', en: 'Organisation' },
          evidence: { ar: 'يساعد النظام في الحصول على نتائج أفضل وأقرب ما تكون إلى المتوقَّع: فرقٌ، ومجموعاتٌ، وولاةٌ وقضاة.', fr: 'L’organisation aide à obtenir des résultats meilleurs et plus proches de ce qu’on attend : groupes, équipes, gouverneurs et juges.', en: 'Organisation helps get better results, closer to what is expected: groups, teams, governors and judges.' },
        },
        {
          id: 'adab',
          value: { ar: 'أدب الفرد واستقامته', fr: 'La conduite et la droiture de chacun', en: 'Each person’s conduct and uprightness' },
          evidence: { ar: 'الحرص على أدب الفرد واستقامته ضرورة، فصلاحه صلاحٌ للمجتمع: لذلك جعل لكلّ عشرةٍ معلّمًا.', fr: 'Veiller à la conduite et à la droiture de chacun est essentiel, car sa droiture fait celle de la société : d’où un maître pour chaque dizaine.', en: 'Caring for each person’s conduct and uprightness is essential, for their goodness is society’s goodness: hence a teacher for every ten.' },
        },
        {
          id: 'values',
          value: { ar: 'رجالُ القيم والتعاون', fr: 'Des hommes de valeurs, solidaires', en: 'People of values, standing together' },
          evidence: { ar: 'تكون الثمار أكثر وأطيب برجالٍ تتوفّر فيهم القيم والمبادئ، ويكاتف بعضهم بعضًا.', fr: 'Les fruits sont plus nombreux et meilleurs avec des hommes porteurs de valeurs et de principes, qui se soutiennent les uns les autres.', en: 'The fruits are more and better with people who have values and principles and stand shoulder to shoulder.' },
        },
        {
          id: 'trust',
          value: { ar: 'الأمانة', fr: 'La probité', en: 'Honesty with what is entrusted' },
          evidence: { ar: 'لم يرَ الإمام سيف خصمه وخاتمه ملكًا له، بل حفظ حقّ ورثته.', fr: 'L’imam ne considéra pas l’épée et le sceau de son adversaire comme siens : il préserva le droit de ses héritiers.', en: 'The imam did not see his enemy’s sword and seal as his own: he kept the heirs’ right.' },
        },
        {
          id: 'justice',
          value: { ar: 'العدل', fr: 'La justice', en: 'Justice' },
          evidence: { ar: 'كان الجلندى إمامًا عادلًا مرضيًّا عنه، ولمّا غاب العدل عن إمامٍ بعده عزله أهل العلم.', fr: 'Al-Julandā fut un imam juste et agréé ; quand un imam après lui manqua de justice, les savants le destituèrent.', en: 'Al-Julanda was a just, well-loved imam; when an imam after him lacked justice, the scholars removed him.' },
        },
      ],
    },

    // 18 — Completion
    {
      kind: 'completion',
      id: 'completion',
      keyTakeaway: {
        ar: 'قامت الإمامة الأولى في عمان حين بايع الناس الجلندى بن مسعود، تلميذ الإمام أبي عبيدة، سنة 132 هـ، ليُظهر الحقّ ويُبعد أهل الجور؛ فحقّق العدل ونظّم المجتمع، ورفض الخضوع للسفّاح حتّى استُشهد سنة 134 هـ.',
        fr: 'Le premier imamat d’Oman naquit quand les gens prêtèrent serment à al-Julandā ibn Mas‘ūd, élève de l’imam Abū ‘Ubayda, en 132 H, pour faire paraître la vérité et écarter l’injustice ; il établit la justice, organisa la société et refusa de se soumettre à al-Saffāḥ jusqu’à son martyre en 134 H.',
        en: 'The first imamate of Oman was founded when the people pledged allegiance to al-Julanda ibn Mas‘ud, a student of Imam Abu ‘Ubayda, in 132 AH, to make the truth appear and drive out injustice; he established justice, organised society, and refused to submit to al-Saffah until he was martyred in 134 AH.',
      },
      learned: [
        {
          ar: 'دخل الإسلام عمان مبكّرًا، ونقل أهلها هدايته عبر البحر إلى فارس وغيرها، ثمّ توقّف نشاطها الدعويّ مع نهاية الخلافة الراشدة.',
          fr: 'L’islam entra tôt en Oman, dont les habitants portèrent la guidance par la mer jusqu’en Perse et ailleurs ; puis leur prédication s’arrêta avec la fin du califat bien guidé.',
          en: 'Islam reached Oman early, and its people carried its guidance across the sea to Persia and beyond; then their calling stopped with the end of the Rightly Guided Caliphate.',
        },
        {
          ar: 'بعد مقتل طالب الحقّ في اليمن فرّ بعض أصحابه إلى عمان، فحماهم الجلندى، وبايعه الناس بالإمامة سنة 132 هـ.',
          fr: 'Après la mort de Ṭālib al-Ḥaqq au Yémen, certains de ses compagnons s’enfuirent en Oman ; al-Julandā les protégea, et les gens lui prêtèrent serment comme imam en 132 H.',
          en: 'After Talib al-Haqq was killed in Yemen, some of his companions fled to Oman; al-Julanda protected them, and the people pledged to him as imam in 132 AH.',
        },
        {
          ar: 'قسّم الشراة فرقًا من مائتين أو يزيد بقائدٍ عالمٍ حازمٍ ورِع، ومجموعاتٍ من عشرة لكلّ منها معلّم، ووضع الولاة والقضاة على المناطق.',
          fr: 'Il répartit les shurāt en groupes de deux cents ou plus sous un chef savant, ferme et pieux, et en équipes de dix ayant chacune un maître ; il nomma des gouverneurs et des juges dans les régions.',
          en: 'He organised the shurat into groups of two hundred or more under a learned, firm, God-fearing leader, and teams of ten each with a teacher, and placed governors and judges over the regions.',
        },
        {
          ar: 'رفض طاعة السفّاح وتسليم سيف شيبان وخاتمه لخازم بن خزيمة، لأنّ التسليم للجبابرة لا يجوز، والسيف والخاتم لورثة شيبان.',
          fr: 'Il refusa d’obéir à al-Saffāḥ et de livrer l’épée et le sceau de Shaybān à Khāzim ibn Khuzayma : se soumettre aux tyrans n’est pas permis, et ces objets revenaient aux héritiers de Shaybān.',
          en: 'He refused to obey al-Saffah or hand Shayban’s sword and seal to Khazim ibn Khuzayma: submitting to tyrants is not allowed, and they belonged to Shayban’s heirs.',
        },
        {
          ar: 'استُشهد في معركةٍ ثانية بجلفار سنة 134 هـ بعد إمامةٍ دامت سنتين وشهرين، وبقيت عمان في ظلمة الجور إلى سنة 177 هـ.',
          fr: 'Il tomba en martyr lors d’une seconde bataille à Julfār en 134 H, après un imamat de deux ans et deux mois ; Oman resta dans les ténèbres de l’injustice jusqu’en 177 H.',
          en: 'He was martyred in a second battle at Julfar in 134 AH after an imamate of two years and two months; Oman stayed in the darkness of injustice until 177 AH.',
        },
        {
          ar: 'سنة 177 هـ عادت الإمامة بمحمّد بن أبي عفّان، فعزله أهل العلم لأنّه لم يكن عادلًا، وبايع المسلمون الوارث بن كعب الخروصيّ فعاد العدل.',
          fr: 'En 177 H, l’imamat revint avec Muḥammad ibn Abī ‘Affān ; les savants le destituèrent car il n’était pas juste, et les musulmans prêtèrent serment à al-Wārith ibn Ka‘b al-Kharūṣī : la justice revint.',
          en: 'In 177 AH the imamate returned with Muhammad ibn Abi ‘Affan; the scholars removed him for being unjust, and the Muslims pledged to al-Warith ibn Ka‘b al-Kharusi: justice returned.',
        },
      ],
    },
  ],
}
