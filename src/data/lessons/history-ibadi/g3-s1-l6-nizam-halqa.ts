import type { Lesson } from '../../types'

// Source: Ibadite History textbook Grade 3 (Other ressources/Ibadite_History_S5.pdf), "من نظام الإمامة إلى نظام الحلقة",
// slides 1–8 (pages 55–62; slides 4, 6, 8 are the English versions).
//   Slide 2 — الإشكالية: انعزلت القرى والقبائل في مواطنها منذ نهاية الدولة الرستمية، ولم تقم إمامةٌ ترعى مصالحها، فاهتمّ أهل الحلّ والعقد
//             في جهاتٍ عدّة من بلاد المغرب بما يصلح أوضاعهم وينظّم أحوالهم. ما الحلّ الذي دبّره المشايخ دون الإمامة؟
//   Slide 3 — آخر إمامةٍ قبل تنظيم الحلقة: كانت أحوال المغرب سيّئةً خلال القرن الرابع، جعلت الناس يهتمّون بالأمن وما يصلح حالهم، فكانوا يسعون
//             إلى المشايخ ليعقدوا لهم الإمامة ابتعادًا للجور، بينما كان المشايخ أمثال الإمامين أبي القاسم الحامي وأبي خزر الوسياني يرون من الحكمة
//             ترك الحكم لمن يطلبه يتنافسون فيه، لقطع عذر الجورة؛ وقد ترسّخ هذا بعد موقعة بغاي سنة 258 هـ [→ 358 هـ]، التي أنهى بها أبو خزر إمامته
//             للدفاع، وأصبح التفكير في طريقةٍ تضمن للمجتمع صلاحه واستمراره على أخلاقه، دون أن يكون فيها صاحب سلطانٍ وسياسة. فقد حرص الشيخ
//             أبو مسور وغيره رحمهم الله كلّ الحرص على المجتمع وتقوية تعليمه وتعزيز التعاون والأخوّة فيه، مفكّرًا في طريقٍ جديدة تخدم المجتمع
//             وترقى به بعيدًا عن الفتن والآفات، فاهتدى إلى التربية والتعليم سبيلًا لتبليغ أمانة الدين، كما هو مقصد المؤمن.
//             (صورة: بغاي عاصمة الكاهنة – خنشلة)
//   Slide 5 — منهج التعليم والتأليف: نهض الشيخ أبو مسور في جربة بالعلم والمواعظ، وحثّ الناس على مراجعة معاملاتهم وانتهاج طريق الاستقامة، وحفّز
//             الطلبة على الانتساب إلى الحلقات العلمية، وبنى مدرسةً لإيواء الطلبة ومسجدًا في بني يراسن، وتوفّي على هذا العمل. وأتمّ ابنه الشيخ
//             أبو زكرياء فصيل مسيرته، ووفد إليه الطلبة من كلّ الجهات، كما مرّ الشيخ أبو عبد الله محمد بن بكر متعلّمًا عنده. صرف الشيخ أبو زكرياء
//             كامل جهده إلى الاعتناء بالطلبة الوافدين إلى جربة، ورغّبهم في البقاء ودعوة رفاقهم، فكان يضمن لهم كلّ مصاريفهم ويزيد على ذلك، ورأى
//             أنّ التوعية هي أساس الوقاية من خطر ضياع الدين، وظلّ يبحث عن طريقةٍ توسّع دائرة التعليم وتبليغ أمانة الدين في بلاد المغرب، خاصّةً
//             في المناطق التي مسّها الضرّ بين جبل دمّر والجريد. (صورة: بيوت الطلبة في جامع الشيخ أبي مسور – جربة)
//   Slide 7 — رحلة البحث عن تنظيم الحلقات: وجّه الشيخ أبو زكرياء فصيل ولديه وابن أخيه ومجموعةً أخرى من طلبة جربة للبحث عن الشيخ أبي عبد الله
//             محمد بن بكر الفرسطائي ليلازموه ويرافقوه ويتعلّموا منه، ويطلبوا منه أن يجدّ في تنظيم حلق العلم وتقوية سلطانها، لئلّا تضيع مجتمعات
//             أهل الدعوة بالجهل بعد أن ضاع سلطان الإمامة. فلمّا عثروا على الشيخ في نواحي تقيوس أعلموه بطلب شيخه، فرفض ولم يُجب أوّل الأمر إلّا
//             بعد إلحاحٍ، على شرط أن يمهلوه أربعة أشهرٍ يختلي فيها ويستخير الله، ويستجمع تجارب مشايخه. بعد انقضاء المدّة وضع الشيخ أبو عبد الله
//             نظام التفرّغ [«التفرّ» في الشريحة] لحلقات العلم في تقيوس بالحامّة التونسية، وحدّد شروطًا للالتحاق بها.
//             عقد أوّل حلقةٍ متنقّلةٍ في غارٍ بتين إسلي بوادي ريغ سنة 409 هـ، وكان ينتقل بين جبل نفوسة وجربة شرقًا ووارجلان غربًا؛ وبفضل جهوده
//             الدعوية تبنّى أهل مزاب منهج الدعوة والاستقامة، فقد انضمّ أعيان مزاب إلى الحلقة الأولى برئاسة الشيخ [أبي عبد الله]، وتواصل الأمر بعد
//             وفاته. (صورتان: واحات تقيوس وبلاد الجريد محطة الرحالة؛ الشيخ في حلقته)
// Every fact below is taken from those slides; nothing is added from outside them.
// Corrections: «موقعة بغاي سنة 258 هـ» → 358 هـ (the slide itself places it in the 4th century, and lessons 3 and 5 of this grade date
// Abu Khazr's uprising to 358 AH); the truncated «نظام التفرّ» is read as «نظام التفرّغ» (the English slide's "tafarro"); the English slide's
// "al-Ḥāmma al-Nūnusiyya" → al-Ḥāmma in Tunisia («الحامّة التونسية»); the stray glyph after «برئاسة الشيخ» is Sheikh Abu ‘Abd Allah.
// 409 AH ≈ 1018 CE (from the English slide). Names follow lesson 5 (Abu Miswar Yasja ibn Yujin, Abu Zakariya Fasil, Abu Khazar).
// No human figure is illustrated: the story is told through ruins, oases, a cave, mats, lamps, books, a mosque courtyard and a valley village.

const IMG = '/images/lessons/nizam-halqa'

export const nizamHalqa: Lesson = {
  id: 'history-ibadi-g3-s1-l6',
  gradeId: 'history-ibadi-g3',
  moduleId: 'history-ibadi-g3',
  semesterId: 'history-ibadi-g3-s1',
  order: 6,
  status: 'published',
  estimatedMinutes: 40,
  cover: `${IMG}/hero.png`,
  coverAlt: {
    ar: 'وادٍ صحراويّ عند الفجر بين نخيلٍ وصخور، وفي الجرف غارٌ يشعّ بضوء المصابيح، وأمامه حُصرٌ مصفوفة في حلقة',
    fr: 'Une vallée du désert à l’aube, entre palmiers et rochers ; dans la falaise, une grotte éclairée par des lampes, et devant elle des nattes disposées en cercle',
    en: 'A desert valley at dawn between palms and rocks; in the cliff, a cave glowing with lamplight, and in front of it mats laid out in a circle',
  },
  title: {
    ar: 'من نظام الإمامة إلى نظام الحلقة',
    fr: 'Du système de l’imamat au système de la ḥalqa',
    en: 'From the imamate system to the ḥalqa system',
  },
  description: {
    ar: 'لا إمامة ولا سلطان… فكيف يُحفظ الدين والمجتمع؟ تتبّع المشايخ من بغاي إلى جربة إلى غارٍ في وادي ريغ، واكتشف كيف وُلد نظام الحلقة.',
    fr: 'Ni imamat ni pouvoir… comment préserver la religion et la société ? Suis les cheikhs de Baghāy à Djerba jusqu’à une grotte de l’oued Righ, et découvre la naissance du système de la ḥalqa.',
    en: 'No imamate, no authority… so how can religion and society be kept safe? Follow the sheikhs from Baghay to Djerba to a cave in Wadi Righ, and discover how the ḥalqa system was born.',
  },

  sections: [
    // 01 — Hero (slide 2)
    {
      kind: 'hero',
      id: 'hero',
      image: `${IMG}/hero.png`,
      imageAlt: {
        ar: 'وادٍ صحراويّ عند الفجر بين نخيلٍ وصخور، وفي الجرف غارٌ يشعّ بضوء المصابيح، وأمامه حُصرٌ مصفوفة في حلقة',
        fr: 'Une vallée du désert à l’aube, entre palmiers et rochers ; dans la falaise, une grotte éclairée par des lampes, et devant elle des nattes disposées en cercle',
        en: 'A desert valley at dawn between palms and rocks; in the cliff, a cave glowing with lamplight, and in front of it mats laid out in a circle',
      },
      title: { ar: 'إشكالية الدرس', fr: 'La question du cours', en: 'The lesson’s question' },
      question: {
        ar: 'ما الحلّ الذي دبّره المشايخ دون الإمامة؟',
        fr: 'Quelle solution les cheikhs trouvèrent-ils, sans imamat ?',
        en: 'What solution did the sheikhs devise, without an imamate?',
      },
      intro: {
        ar: 'انعزلت القرى والقبائل في مواطنها منذ نهاية الدولة الرستمية، ولم تقم إمامةٌ ترعى مصالحها، فاهتمّ أهل الحلّ والعقد في جهاتٍ عدّة من بلاد المغرب بما يصلح أوضاعهم وينظّم أحوالهم.',
        fr: 'Depuis la fin de l’État rustamide, villages et tribus s’étaient repliés chacun chez soi, et aucun imamat ne veillait plus sur leurs intérêts. Dans plusieurs régions du Maghreb, les gens de décision (ahl al-ḥall wa-l-‘aqd) cherchèrent alors ce qui pouvait améliorer leur situation et organiser leur vie.',
        en: 'Since the end of the Rustamid state, villages and tribes had withdrawn into their own lands, and no imamate looked after their interests. So in several parts of the Maghreb, the people of decision (ahl al-ḥall wa-l-‘aqd) turned to what could improve their situation and organise their lives.',
      },
    },

    // 02 — Mission map
    {
      kind: 'missions',
      id: 'missions',
      title: { ar: 'أربع مهمّات', fr: 'Quatre missions', en: 'Four missions' },
      intro: {
        ar: 'اضغط على أيّ سؤال لتنتقل إلى محطّته في الدرس.',
        fr: 'Touche une question pour aller directement à l’étape qui y répond.',
        en: 'Tap any question to jump straight to the step that answers it.',
      },
      missions: [
        {
          id: 'm1',
          question: { ar: 'لماذا لم يعقد المشايخ إمامةً جديدة؟', fr: 'Pourquoi les cheikhs ne proclamèrent-ils pas un nouvel imamat ?', en: 'Why did the sheikhs not set up a new imamate?' },
          target: 'reading-imama',
          teaser: { ar: 'موقعةٌ عند بغاي غيّرت كلّ شيء.', fr: 'Une bataille à Baghāy changea tout.', en: 'A battle at Baghay changed everything.' },
        },
        {
          id: 'm2',
          question: { ar: 'ماذا فعل مشايخ جربة؟', fr: 'Que firent les cheikhs de Djerba ?', en: 'What did the sheikhs of Djerba do?' },
          target: 'reading-djerba',
          teaser: { ar: 'مدرسةٌ ومسجد… وطلبةٌ من كلّ الجهات.', fr: 'Une école, une mosquée… et des élèves de partout.', en: 'A school, a mosque… and students from everywhere.' },
        },
        {
          id: 'm3',
          question: { ar: 'لماذا طلب الشيخ أربعة أشهر؟', fr: 'Pourquoi le cheikh demanda-t-il quatre mois ?', en: 'Why did the sheikh ask for four months?' },
          target: 'reading-search',
          teaser: { ar: 'وفدٌ يبحث عن شيخٍ في الواحات.', fr: 'Une délégation cherche un cheikh dans les oasis.', en: 'A delegation searches the oases for a sheikh.' },
        },
        {
          id: 'm4',
          question: { ar: 'أين عُقدت أوّل حلقة؟', fr: 'Où se tint la première ḥalqa ?', en: 'Where was the first ḥalqa held?' },
          target: 'reading-first-halqa',
          teaser: { ar: 'غارٌ في وادٍ بعيد، سنة 409 هـ.', fr: 'Une grotte dans une vallée lointaine, en 409 H.', en: 'A cave in a faraway valley, in 409 AH.' },
        },
      ],
    },

    // 03 — Reading: the last imamate before the ḥalqa (slide 3)
    {
      kind: 'reading',
      id: 'reading-imama',
      title: { ar: 'اقرأ: آخر إمامةٍ قبل تنظيم الحلقة', fr: 'Lis : le dernier imamat avant la ḥalqa', en: 'Read: the last imamate before the ḥalqa' },
      intro: {
        ar: 'أربع بطاقات تشرح كيف انتقل التفكير من الإمامة إلى طريقٍ جديدة. اقرأ جيّدًا، ثمّ أكمل السلسلة!',
        fr: 'Quatre cartes expliquent comment on passa de l’imamat à une voie nouvelle. Lis bien, puis complète la chaîne !',
        en: 'Four cards explain how thinking moved from the imamate to a new path. Read carefully, then complete the chain!',
      },
      image: `${IMG}/baghay.png`,
      imageAlt: {
        ar: 'هضبةٌ واسعة فيها بقايا جدرانٍ حجرية قديمة وحجارةٌ متناثرة، وخلفها جبلٌ طويل تحت سماءٍ باهتة',
        fr: 'Un vaste plateau parsemé de restes de murs de pierre anciens et de blocs épars, devant une longue montagne sous un ciel pâle',
        en: 'A wide plateau with remains of ancient stone walls and scattered blocks, a long mountain behind under a pale sky',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'قرنٌ صعب', fr: 'Un siècle difficile', en: 'A hard century' },
          text: {
            ar: 'كانت أحوال المغرب سيّئةً خلال القرن الرابع الهجري، فصار الناس يهتمّون بالأمن وما يصلح حالهم. وكانوا يسعون إلى المشايخ ليعقدوا لهم الإمامة، ابتعادًا عن الجور.',
            fr: 'Au IVe siècle de l’Hégire, la situation du Maghreb était mauvaise : les gens se souciaient surtout de sécurité et de ce qui pouvait améliorer leur sort. Ils allaient trouver les cheikhs pour qu’ils leur proclament un imam, afin d’échapper à l’injustice.',
            en: 'During the 4th century AH, conditions in the Maghreb were bad, so people cared above all about security and what could improve their lives. They kept going to the sheikhs, asking them to set up an imamate to escape injustice.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'رأي المشايخ', fr: 'L’avis des cheikhs', en: 'The sheikhs’ view' },
          text: {
            ar: 'أمّا المشايخ، أمثال الإمامين أبي القاسم الحامي وأبي خزر الوسياني، فكانوا يرون من الحكمة ترك الحكم لمن يطلبه ويتنافسون فيه، لقطع عذر الجَوَرة (الظالمين).',
            fr: 'Mais les cheikhs, comme les imams Abū al-Qāsim al-Ḥāmī et Abū Khazar al-Wisyānī, jugeaient plus sage de laisser le pouvoir à ceux qui le recherchaient et se le disputaient, pour ôter tout prétexte aux oppresseurs.',
            en: 'The sheikhs, however, such as the imams Abu al-Qasim al-Hami and Abu Khazar al-Wisyani, thought it wiser to leave rule to those who sought it and competed for it, to take away the oppressors’ excuse.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'بعد موقعة بغاي', fr: 'Après la bataille de Baghāy', en: 'After the battle of Baghay' },
          text: {
            ar: 'وترسّخ هذا الرأي بعد موقعة بغاي سنة 358 هـ، التي أنهى بها أبو خزر إمامته للدفاع. وبغاي هي عاصمة الكاهنة قديمًا، قرب خنشلة.',
            fr: 'Cet avis s’enracina après la bataille de Baghāy, en 358 H, par laquelle Abū Khazar mit fin à son imamat de défense. Baghāy, près de Khenchela, fut jadis la capitale de la Kāhina.',
            en: 'This view took root after the battle of Baghay in 358 AH, with which Abu Khazar ended his imamate of defence. Baghay, near Khenchela, was once the capital of al-Kahina.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'طريقٌ جديدة', fr: 'Une voie nouvelle', en: 'A new path' },
          text: {
            ar: 'وصار التفكير في طريقةٍ تضمن للمجتمع صلاحه واستمراره على أخلاقه، دون أن يكون فيها صاحب سلطانٍ وسياسة. فحرص الشيخ أبو مسور وغيره رحمهم الله على تقوية التعليم وتعزيز التعاون والأخوّة، فاهتدى إلى التربية والتعليم سبيلًا لتبليغ أمانة الدين، كما هو مقصد المؤمن.',
            fr: 'On chercha alors un moyen de garder la société saine et fidèle à ses valeurs, sans détenteur de pouvoir ni politique. Le cheikh Abū Miswar et d’autres (qu’Allah leur fasse miséricorde) veillèrent à renforcer l’enseignement, l’entraide et la fraternité ; il trouva dans l’éducation et l’enseignement le chemin pour transmettre le dépôt de la religion, ce qui est le vrai but du croyant.',
            en: 'Thinking turned to a way of keeping society upright and true to its values, with no holder of authority or politics. Sheikh Abu Miswar and others (may God have mercy on them) worked hard to strengthen teaching, cooperation and brotherhood, and he found in upbringing and education the path to pass on the trust of the religion — the true aim of a believer.',
          },
        },
      ],
    },

    // 04 — Chain: from the imamate to education (slide 3)
    {
      kind: 'chain',
      id: 'idea-chain',
      title: { ar: 'سلسلة الفكرة', fr: 'La chaîne de l’idée', en: 'The chain of the idea' },
      intro: {
        ar: 'كلّ حلقةٍ تقود إلى التي بعدها. اختر في كلّ مرّة ما حدث فعلًا.',
        fr: 'Chaque maillon mène au suivant. Choisis à chaque fois ce qui s’est vraiment passé.',
        en: 'Each link leads to the next. Each time, choose what really happened.',
      },
      start: {
        ar: 'أحوال المغرب سيّئة في القرن الرابع الهجري…',
        fr: 'Au IVe siècle de l’Hégire, le Maghreb va mal…',
        en: 'In the 4th century AH, the Maghreb is in a bad state…',
      },
      steps: [
        {
          id: 's1',
          prompt: { ar: 'فبماذا اهتمّ الناس؟', fr: 'De quoi les gens se soucient-ils alors ?', en: 'So what did people care about?' },
          correct: { ar: 'بالأمن وما يصلح حالهم', fr: 'De la sécurité et de ce qui améliore leur sort', en: 'Security and what would improve their lives' },
          distractors: [
            {
              label: { ar: 'بالتجارة البعيدة', fr: 'Du commerce lointain', en: 'Long-distance trade' },
              hint: { ar: 'في زمن الخوف، ما أوّل ما يطلبه الناس؟', fr: 'En temps de peur, que demandent d’abord les gens ?', en: 'In times of fear, what do people ask for first?' },
            },
          ],
        },
        {
          id: 's2',
          prompt: { ar: 'فماذا طلبوا من المشايخ؟', fr: 'Que demandèrent-ils aux cheikhs ?', en: 'What did they ask the sheikhs for?' },
          correct: { ar: 'أن يعقدوا لهم الإمامة', fr: 'De leur proclamer un imamat', en: 'To set up an imamate for them' },
          distractors: [
            {
              label: { ar: 'أن يتركوا البلاد', fr: 'De quitter le pays', en: 'To leave the country' },
              hint: { ar: 'كانوا يريدون من يحميهم من الجور.', fr: 'Ils voulaient quelqu’un pour les protéger de l’injustice.', en: 'They wanted someone to shield them from injustice.' },
            },
          ],
        },
        {
          id: 's3',
          prompt: { ar: 'لكن ماذا رأى المشايخ؟', fr: 'Mais qu’en pensaient les cheikhs ?', en: 'But what did the sheikhs think?' },
          correct: { ar: 'ترك الحكم لمن يطلبه، لقطع عذر الجورة', fr: 'Laisser le pouvoir à qui le recherche, pour ôter tout prétexte aux oppresseurs', en: 'Leave rule to those who seek it, to remove the oppressors’ excuse' },
          distractors: [
            {
              label: { ar: 'أن يتنافسوا هم على الحكم', fr: 'Se disputer eux-mêmes le pouvoir', en: 'Compete for power themselves' },
              hint: { ar: 'بالعكس: تركوا التنافس على الحكم لغيرهم.', fr: 'Au contraire : ils laissèrent cette rivalité à d’autres.', en: 'The opposite: they left that competition to others.' },
            },
          ],
        },
        {
          id: 's4',
          prompt: { ar: 'متى ترسّخ هذا الرأي؟', fr: 'Quand cet avis s’enracina-t-il ?', en: 'When did this view take root?' },
          correct: { ar: 'بعد موقعة بغاي سنة 358 هـ', fr: 'Après la bataille de Baghāy, en 358 H', en: 'After the battle of Baghay in 358 AH' },
          distractors: [
            {
              label: { ar: 'بعد أوّل حلقةٍ سنة 409 هـ', fr: 'Après la première ḥalqa, en 409 H', en: 'After the first ḥalqa in 409 AH' },
              hint: { ar: 'الحلقة جاءت نتيجةً لهذا الرأي، لا سببًا له.', fr: 'La ḥalqa fut le fruit de cet avis, pas sa cause.', en: 'The ḥalqa was the result of this view, not its cause.' },
            },
          ],
        },
        {
          id: 's5',
          prompt: { ar: 'فإلى أيّ سبيلٍ اهتدى الشيخ أبو مسور؟', fr: 'Quel chemin le cheikh Abū Miswar trouva-t-il ?', en: 'Which path did Sheikh Abu Miswar find?' },
          correct: { ar: 'التربية والتعليم لتبليغ أمانة الدين', fr: 'L’éducation et l’enseignement, pour transmettre le dépôt de la religion', en: 'Upbringing and education, to pass on the trust of the religion' },
          distractors: [
            {
              label: { ar: 'جيشٌ جديد وسلطانٌ قويّ', fr: 'Une nouvelle armée et un pouvoir fort', en: 'A new army and strong authority' },
              hint: { ar: 'الطريقة الجديدة بلا صاحب سلطانٍ وسياسة.', fr: 'La voie nouvelle se passe de détenteur de pouvoir et de politique.', en: 'The new way has no holder of authority or politics.' },
            },
          ],
        },
      ],
      ending: {
        ar: 'هكذا بدأ الانتقال من نظام الإمامة إلى طريقٍ تحفظ المجتمع بالعلم: الحلقة.',
        fr: 'Ainsi commença le passage du système de l’imamat à une voie qui protège la société par le savoir : la ḥalqa.',
        en: 'This is how the move began from the imamate system to a path that protects society through knowledge: the ḥalqa.',
      },
    },

    // 05 — Swipe: the age of the imamate or the path of the ḥalqa? (slides 3 and 7)
    {
      kind: 'swipe',
      id: 'swipe-paths',
      title: { ar: 'إمامة أم حلقة؟', fr: 'Imamat ou ḥalqa ?', en: 'Imamate or ḥalqa?' },
      intro: {
        ar: 'اسحب كلّ بطاقةٍ إلى جهتها: هل هي من عهد الإمامة، أم من طريق الحلقة الجديدة؟',
        fr: 'Glisse chaque carte du bon côté : appartient-elle au temps de l’imamat, ou à la nouvelle voie de la ḥalqa ?',
        en: 'Swipe each card to its side: does it belong to the age of the imamate, or to the new path of the ḥalqa?',
      },
      left: {
        label: { ar: 'عهد الإمامة', fr: 'Le temps de l’imamat', en: 'The age of the imamate' },
        tag: { ar: 'إمامة', fr: 'Imamat', en: 'Imamate' },
      },
      right: {
        label: { ar: 'طريق الحلقة', fr: 'La voie de la ḥalqa', en: 'The path of the ḥalqa' },
        tag: { ar: 'حلقة', fr: 'Ḥalqa', en: 'Ḥalqa' },
      },
      cards: [
        {
          id: 'c1',
          who: { ar: 'الناس', fr: 'Les gens', en: 'The people' },
          deed: { ar: 'يسعون إلى المشايخ ليعقدوا لهم إمامًا', fr: 'Vont trouver les cheikhs pour qu’ils proclament un imam', en: 'Ask the sheikhs to set up an imam' },
          side: 'left',
          explanation: { ar: 'كانوا يطلبون الإمامة ابتعادًا عن الجور، في أحوال القرن الرابع السيّئة.', fr: 'Ils demandaient un imamat pour échapper à l’injustice, dans les temps durs du IVe siècle.', en: 'They wanted an imamate to escape injustice, in the hard times of the 4th century.' },
        },
        {
          id: 'c2',
          who: { ar: 'أبو خزر', fr: 'Abū Khazar', en: 'Abu Khazar' },
          deed: { ar: 'إمامةٌ للدفاع', fr: 'Un imamat de défense', en: 'An imamate of defence' },
          side: 'left',
          explanation: { ar: 'أنهى أبو خزر إمامته للدفاع بموقعة بغاي سنة 358 هـ.', fr: 'Abū Khazar mit fin à son imamat de défense avec la bataille de Baghāy, en 358 H.', en: 'Abu Khazar ended his imamate of defence with the battle of Baghay in 358 AH.' },
        },
        {
          id: 'c3',
          who: { ar: 'السلطة', fr: 'Le pouvoir', en: 'Authority' },
          deed: { ar: 'صاحب سلطانٍ وسياسة', fr: 'Un détenteur de pouvoir et de politique', en: 'A holder of authority and politics' },
          side: 'left',
          explanation: { ar: 'الطريقة الجديدة أرادت إصلاح المجتمع دون صاحب سلطانٍ وسياسة.', fr: 'La voie nouvelle voulait réformer la société sans détenteur de pouvoir ni politique.', en: 'The new way aimed to reform society without a holder of authority or politics.' },
        },
        {
          id: 'c4',
          who: { ar: 'المنهج', fr: 'La méthode', en: 'The method' },
          deed: { ar: 'التربية والتعليم سبيلٌ لتبليغ الأمانة', fr: 'Éducation et enseignement pour transmettre le dépôt', en: 'Upbringing and education to pass on the trust' },
          side: 'right',
          explanation: { ar: 'إليها اهتدى الشيخ أبو مسور، كما هو مقصد المؤمن.', fr: 'C’est le chemin que trouva le cheikh Abū Miswar : le vrai but du croyant.', en: 'This is the path Sheikh Abu Miswar found — the true aim of a believer.' },
        },
        {
          id: 'c5',
          who: { ar: 'المجتمع', fr: 'La société', en: 'Society' },
          deed: { ar: 'تعاونٌ وأخوّة وتعليمٌ قويّ', fr: 'Entraide, fraternité, enseignement solide', en: 'Cooperation, brotherhood and strong teaching' },
          side: 'right',
          explanation: { ar: 'حرص أبو مسور وغيره على تقوية التعليم وتعزيز التعاون والأخوّة.', fr: 'Abū Miswar et d’autres veillèrent à renforcer l’enseignement, l’entraide et la fraternité.', en: 'Abu Miswar and others worked to strengthen teaching, cooperation and brotherhood.' },
        },
        {
          id: 'c6',
          who: { ar: 'أبو عبد الله', fr: 'Abū ‘Abd Allāh', en: 'Abu ‘Abd Allah' },
          deed: { ar: 'شروطٌ للالتحاق بحلقات العلم', fr: 'Des conditions pour rejoindre les cercles', en: 'Conditions for joining the circles' },
          side: 'right',
          explanation: { ar: 'وضع نظام التفرّغ لحلقات العلم وحدّد شروطًا للالتحاق بها.', fr: 'Il établit le système de l’engagement à plein temps (tafarrugh) dans les cercles et fixa des conditions pour y entrer.', en: 'He set up the system of full-time devotion (tafarrugh) to the circles and laid down conditions for joining.' },
        },
        {
          id: 'c7',
          who: { ar: 'غار تين إسلي', fr: 'La grotte de Tīn Islī', en: 'The cave of Tin Isli' },
          deed: { ar: 'أوّل حلقةٍ متنقّلة', fr: 'La première ḥalqa itinérante', en: 'The first travelling ḥalqa' },
          side: 'right',
          explanation: { ar: 'عُقدت في غارٍ بتين إسلي بوادي ريغ سنة 409 هـ.', fr: 'Elle se tint dans une grotte de Tīn Islī, dans l’oued Righ, en 409 H.', en: 'It was held in a cave at Tin Isli in Wadi Righ, in 409 AH.' },
        },
      ],
    },

    // 06 — Reading: Djerba, the method of teaching (slide 5)
    {
      kind: 'reading',
      id: 'reading-djerba',
      title: { ar: 'اقرأ: منهج التعليم في جربة', fr: 'Lis : la méthode d’enseignement à Djerba', en: 'Read: the teaching method in Djerba' },
      intro: {
        ar: 'أبٌ يبدأ، وابنٌ يُتمّ. اقرأ ما فعله الشيخان في جزيرة جربة.',
        fr: 'Un père commence, un fils achève. Lis ce que firent les deux cheikhs sur l’île de Djerba.',
        en: 'A father begins, a son completes. Read what the two sheikhs did on the island of Djerba.',
      },
      image: `${IMG}/cells.png`,
      imageAlt: {
        ar: 'صحنُ مسجدٍ أبيض بقبّةٍ منخفضة، تحيط به صفوفٌ من الغرف الصغيرة المقبّبة بأبوابٍ خشبية، وفي وسطه بئر ونخيل',
        fr: 'La cour d’une mosquée blanche à coupole basse, bordée de rangées de petites chambres voûtées aux portes de bois, avec un puits et des palmiers',
        en: 'The courtyard of a white mosque with a low dome, lined with rows of small vaulted rooms with wooden doors, a well and palms in the middle',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'أبو مسور: العلم والمواعظ', fr: 'Abū Miswar : savoir et exhortation', en: 'Abu Miswar: knowledge and preaching' },
          text: {
            ar: 'نهض الشيخ أبو مسور في جربة بالعلم والمواعظ، وحثّ الناس على مراجعة معاملاتهم وانتهاج طريق الاستقامة، وحفّز الطلبة على الانتساب إلى الحلقات العلمية.',
            fr: 'À Djerba, le cheikh Abū Miswar se leva pour enseigner et exhorter : il poussa les gens à revoir leurs transactions et à suivre la voie de la droiture, et encouragea les élèves à rejoindre les cercles de savoir.',
            en: 'In Djerba, Sheikh Abu Miswar rose up with knowledge and preaching: he urged people to review their dealings and follow the path of uprightness, and encouraged students to join the study circles.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'مدرسةٌ ومسجد', fr: 'Une école et une mosquée', en: 'A school and a mosque' },
          text: {
            ar: 'وبنى مدرسةً لإيواء الطلبة ومسجدًا في بني يراسن، وتوفّي رحمه الله وهو على هذا العمل. وما زالت بيوت الطلبة قائمةً في جامع الشيخ أبي مسور بجربة.',
            fr: 'Il bâtit une école pour loger les élèves et une mosquée à Banī Yarāsan, et mourut (qu’Allah lui fasse miséricorde) en pleine œuvre. Les chambres des élèves se voient encore dans la mosquée du cheikh Abū Miswar à Djerba.',
            en: 'He built a school to house the students and a mosque in Bani Yarasan, and died (may God have mercy on him) while still at this work. The students’ rooms can still be seen in Sheikh Abu Miswar’s mosque in Djerba.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'الابن يُتمّ المسيرة', fr: 'Le fils poursuit l’œuvre', en: 'The son carries on' },
          text: {
            ar: 'وأتمّ ابنه الشيخ أبو زكرياء فصيل مسيرته، فوفد إليه الطلبة من كلّ الجهات. ومرّ الشيخ أبو عبد الله محمد بن بكر متعلّمًا عنده.',
            fr: 'Son fils, le cheikh Abū Zakariyyā’ Faṣīl, poursuivit son œuvre, et les élèves affluèrent vers lui de toutes parts. Le cheikh Abū ‘Abd Allāh Muḥammad ibn Bakr passa lui aussi étudier auprès de lui.',
            en: 'His son, Sheikh Abu Zakariya Fasil, carried on his work, and students came to him from every direction. Sheikh Abu ‘Abd Allah Muhammad ibn Bakr also studied under him.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'كلّ المصاريف… وزيادة', fr: 'Tous les frais… et plus encore', en: 'All the expenses… and more' },
          text: {
            ar: 'صرف الشيخ أبو زكرياء كامل جهده إلى الاعتناء بالطلبة الوافدين إلى جربة، ورغّبهم في البقاء ودعوة رفاقهم، فكان يضمن لهم كلّ مصاريفهم ويزيد على ذلك.',
            fr: 'Le cheikh Abū Zakariyyā’ consacra tous ses efforts aux élèves venus à Djerba : il les encourageait à rester et à inviter leurs camarades, et prenait en charge tous leurs frais, et même davantage.',
            en: 'Sheikh Abu Zakariya devoted all his effort to the students who came to Djerba, encouraging them to stay and to invite their friends; he covered all their expenses — and gave even more.',
          },
        },
        {
          id: 'p5',
          heading: { ar: 'التوعية وقاية', fr: 'La prise de conscience protège', en: 'Awareness protects' },
          text: {
            ar: 'ورأى أنّ التوعية هي أساس الوقاية من خطر ضياع الدين، وظلّ يبحث عن طريقةٍ توسّع دائرة التعليم وتبليغ أمانة الدين في بلاد المغرب، خاصّةً في المناطق التي مسّها الضرّ بين جبل دمّر والجريد.',
            fr: 'Il voyait dans la prise de conscience la base de la protection contre le danger de perdre la religion, et il ne cessa de chercher un moyen d’élargir l’enseignement et la transmission du dépôt au Maghreb, surtout dans les régions éprouvées entre le djebel Demmer et le Jérid.',
            en: 'He saw awareness as the basis of protection against the danger of losing the religion, and he kept looking for a way to widen teaching and the passing on of the trust across the Maghreb — especially in the stricken lands between Mount Dammar and al-Jarid.',
          },
        },
      ],
    },

    // 07 — Balance: did Abu Zakariya do it? (slide 5)
    {
      kind: 'balance',
      id: 'djerba-balance',
      title: { ar: 'فعلاه أم لا؟', fr: 'L’ont-ils fait, ou non ?', en: 'Did they do it, or not?' },
      intro: {
        ar: 'ضع كلّ بطاقةٍ على الكفّة الصحيحة: هل هذا ما فعله شيخا جربة حقًّا؟',
        fr: 'Pose chaque carte sur le bon plateau : est-ce vraiment ce que firent les deux cheikhs de Djerba ?',
        en: 'Place each card on the right pan: is this really what the two sheikhs of Djerba did?',
      },
      left: { ar: 'فعلاه حقًّا', fr: 'Ils l’ont vraiment fait', en: 'They really did it' },
      right: { ar: 'لم يفعلاه', fr: 'Ils ne l’ont pas fait', en: 'They did not do it' },
      weights: [
        {
          id: 'w1',
          text: { ar: 'ضمن مصاريف الطلبة وزاد', fr: 'Paya les frais des élèves, et plus', en: 'Paid students’ expenses, and more' },
          side: 'left',
          explanation: { ar: 'نعم، كان أبو زكرياء يضمن لهم كلّ مصاريفهم ويزيد على ذلك.', fr: 'Oui : Abū Zakariyyā’ prenait en charge tous leurs frais, et davantage.', en: 'Yes — Abu Zakariya covered all their expenses and gave more.' },
        },
        {
          id: 'w2',
          text: { ar: 'أخذ أجرةً من الطلبة', fr: 'Fit payer les élèves', en: 'Charged the students' },
          side: 'right',
          explanation: { ar: 'بالعكس: هو الذي كان يتكفّل بهم.', fr: 'Au contraire : c’est lui qui les prenait en charge.', en: 'The opposite: he was the one who provided for them.' },
        },
        {
          id: 'w3',
          text: { ar: 'رغّب الطلبة في البقاء ودعوة رفاقهم', fr: 'Encouragea les élèves à rester et à inviter leurs amis', en: 'Encouraged students to stay and invite friends' },
          side: 'left',
          explanation: { ar: 'نعم، صرف كامل جهده إلى الاعتناء بالطلبة الوافدين.', fr: 'Oui : il consacra tous ses efforts aux élèves venus de loin.', en: 'Yes — he gave all his effort to the students who came.' },
        },
        {
          id: 'w4',
          text: { ar: 'أعاد الطلبة الغرباء إلى بلادهم', fr: 'Renvoya les élèves étrangers chez eux', en: 'Sent the newcomers home' },
          side: 'right',
          explanation: { ar: 'لا، بل وفد إليه الطلبة من كلّ الجهات فرحّب بهم.', fr: 'Non : les élèves affluaient de partout et il les accueillait.', en: 'No — students came from every direction and he welcomed them.' },
        },
        {
          id: 'w5',
          text: { ar: 'بنى مدرسةً لإيواء الطلبة', fr: 'Bâtit une école pour loger les élèves', en: 'Built a school to house students' },
          side: 'left',
          explanation: { ar: 'نعم، بناها أبو مسور مع مسجدٍ في بني يراسن.', fr: 'Oui : Abū Miswar la bâtit, avec une mosquée à Banī Yarāsan.', en: 'Yes — Abu Miswar built it, with a mosque in Bani Yarasan.' },
        },
        {
          id: 'w6',
          text: { ar: 'اكتفى بتعليم أهل جربة', fr: 'Se contenta d’instruire Djerba', en: 'Taught only the people of Djerba' },
          side: 'right',
          explanation: { ar: 'بل ظلّ يبحث عن طريقةٍ توسّع التعليم في بلاد المغرب كلّها.', fr: 'Non : il chercha sans cesse à étendre l’enseignement à tout le Maghreb.', en: 'No — he kept looking for a way to spread teaching across the whole Maghreb.' },
        },
        {
          id: 'w7',
          text: { ar: 'حثّ الناس على مراجعة معاملاتهم', fr: 'Poussa les gens à revoir leurs transactions', en: 'Urged people to review their dealings' },
          side: 'left',
          explanation: { ar: 'نعم، فعل ذلك أبو مسور، ودعاهم إلى طريق الاستقامة.', fr: 'Oui : Abū Miswar le fit, et les appela à la voie de la droiture.', en: 'Yes — Abu Miswar did, and called them to the path of uprightness.' },
        },
        {
          id: 'w8',
          text: { ar: 'رأى أنّ القوّة وحدها تحفظ الدين', fr: 'Pensa que seule la force protège la religion', en: 'Thought force alone protects religion' },
          side: 'right',
          explanation: { ar: 'بل رأى أنّ التوعية هي أساس الوقاية من خطر ضياع الدين.', fr: 'Non : il voyait dans la prise de conscience la base de la protection.', en: 'No — he saw awareness as the basis of protection against losing the religion.' },
        },
      ],
    },

    // 08 — Reading: the search for the sheikh (slide 7, first part)
    {
      kind: 'reading',
      id: 'reading-search',
      title: { ar: 'اقرأ: رحلة البحث عن الشيخ', fr: 'Lis : à la recherche du cheikh', en: 'Read: the search for the sheikh' },
      intro: {
        ar: 'وفدٌ يغادر جربة بمهمّةٍ كبيرة. اقرأ، ثمّ عِش المحادثة!',
        fr: 'Une délégation quitte Djerba avec une grande mission. Lis, puis vis la conversation !',
        en: 'A delegation leaves Djerba on a big mission. Read, then live the conversation!',
      },
      image: `${IMG}/tikyousa.png`,
      imageAlt: {
        ar: 'واحة نخيلٍ وبيوتٌ طينية منخفضة عند سفح سلسلةٍ جبلية صخرية، في ضوء العصر',
        fr: 'Une palmeraie et des maisons de terre basses au pied d’une chaîne de montagnes rocheuses, dans la lumière de l’après-midi',
        en: 'A palm oasis and low mud houses at the foot of a rocky mountain range, in afternoon light',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'وفدٌ من جربة', fr: 'Une délégation de Djerba', en: 'A delegation from Djerba' },
          text: {
            ar: 'وجّه الشيخ أبو زكرياء فصيل ولديه وابن أخيه ومجموعةً أخرى من طلبة جربة للبحث عن الشيخ أبي عبد الله محمد بن بكر الفرسطائي، ليلازموه ويرافقوه ويتعلّموا منه.',
            fr: 'Le cheikh Abū Zakariyyā’ Faṣīl envoya ses deux fils, son neveu et un groupe d’élèves de Djerba à la recherche du cheikh Abū ‘Abd Allāh Muḥammad ibn Bakr al-Farsṭā’ī, pour rester auprès de lui, l’accompagner et apprendre de lui.',
            en: 'Sheikh Abu Zakariya Fasil sent his two sons, his nephew and a group of students from Djerba to look for Sheikh Abu ‘Abd Allah Muhammad ibn Bakr al-Farsta’i, to stay with him, travel with him and learn from him.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'طلبٌ كبير', fr: 'Une grande demande', en: 'A big request' },
          text: {
            ar: 'وأن يطلبوا منه أن يجدّ في تنظيم حِلَق العلم وتقوية سلطانها، لئلّا تضيع مجتمعات أهل الدعوة بالجهل بعد أن ضاع سلطان الإمامة.',
            fr: 'Ils devaient aussi lui demander de s’atteler à organiser les cercles de savoir et à renforcer leur autorité, pour que les communautés des gens de l’Appel ne se perdent pas dans l’ignorance après la perte du pouvoir de l’imamat.',
            en: 'They were also to ask him to work hard at organising the study circles and strengthening their authority, so that the communities of the People of the Call would not be lost to ignorance after the imamate’s authority was gone.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'في نواحي تقيوس', fr: 'Du côté de Taqyūs', en: 'Near Taqyus' },
          text: {
            ar: 'فلمّا عثروا على الشيخ في نواحي تقيوس أعلموه بطلب شيخه. وواحات تقيوس وبلاد الجريد كانت محطّةً للرحّالة.',
            fr: 'Quand ils trouvèrent le cheikh du côté de Taqyūs, ils lui firent part de la demande de son maître. Les oasis de Taqyūs et du Jérid étaient une étape pour les voyageurs.',
            en: 'When they found the sheikh near Taqyus, they told him of his teacher’s request. The oases of Taqyus and the Jarid were a stopping place for travellers.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'أربعة أشهر', fr: 'Quatre mois', en: 'Four months' },
          text: {
            ar: 'فرفض الشيخ ولم يُجب أوّل الأمر، إلّا بعد إلحاح، وعلى شرط أن يمهلوه أربعة أشهرٍ يختلي فيها ويستخير الله، ويستجمع تجارب مشايخه.',
            fr: 'Le cheikh refusa d’abord et ne répondit pas ; il n’accepta qu’après leur insistance, et à condition qu’ils lui laissent quatre mois pour se retirer, demander à Dieu de le guider (istikhāra) et rassembler l’expérience de ses maîtres.',
            en: 'At first the sheikh refused and did not agree; he accepted only after their insistence, and on condition that they give him four months to withdraw, seek God’s guidance (istikhāra) and gather the experience of his own teachers.',
          },
        },
      ],
    },

    // 09 — Chat: the delegation finds the sheikh (slide 7)
    {
      kind: 'chat',
      id: 'chat-delegation',
      title: { ar: 'لقاءٌ في نواحي تقيوس', fr: 'Une rencontre près de Taqyūs', en: 'A meeting near Taqyus' },
      intro: {
        ar: 'أنت تختار ما قيل في هذا اللقاء. كلّ اختيارٍ صحيح يصير رسالة.',
        fr: 'C’est toi qui choisis ce qui s’est dit lors de cette rencontre. Chaque bon choix devient un message.',
        en: 'You choose what was said at this meeting. Each right choice becomes a message.',
      },
      image: `${IMG}/retreat.png`,
      imageAlt: {
        ar: 'مصباحٌ زيتيّ مضيء على حصيرٍ في غرفةٍ بيضاء، بجانبه كتابٌ ورقٌّ ملفوف وقلم، ونافذةٌ صغيرة يظهر منها الهلال',
        fr: 'Une lampe à huile allumée sur une natte dans une chambre blanche, à côté d’un livre, d’un parchemin roulé et d’un calame ; par une petite fenêtre, le croissant de lune',
        en: 'A lit oil lamp on a mat in a white room, beside a book, a rolled parchment and a reed pen; a small window shows the crescent moon',
      },
      speakers: [
        { id: 'rawi', name: { ar: 'الراوي', fr: 'Le narrateur', en: 'Narrator' }, avatar: '📜', side: 'start', tone: 'night' },
        { id: 'wafd', name: { ar: 'وفد جربة', fr: 'La délégation de Djerba', en: 'The Djerba delegation' }, avatar: '⛵', side: 'end', tone: 'gold' },
        { id: 'shaykh', name: { ar: 'الشيخ أبو عبد الله', fr: 'Le cheikh Abū ‘Abd Allāh', en: 'Sheikh Abu ‘Abd Allah' }, avatar: '📖', side: 'start', tone: 'emerald' },
      ],
      steps: [
        {
          type: 'msg',
          id: 's1',
          who: 'rawi',
          text: {
            ar: 'بعد بحثٍ طويل، عثر الوفد على الشيخ أبي عبد الله محمد بن بكر في نواحي تقيوس.',
            fr: 'Après une longue recherche, la délégation trouva le cheikh Abū ‘Abd Allāh Muḥammad ibn Bakr du côté de Taqyūs.',
            en: 'After a long search, the delegation found Sheikh Abu ‘Abd Allah Muhammad ibn Bakr near Taqyus.',
          },
        },
        {
          type: 'reply',
          id: 's2',
          who: 'wafd',
          prompt: { ar: 'ماذا قال الوفد؟', fr: 'Que dit la délégation ?', en: 'What did the delegation say?' },
          options: [
            {
              id: 'a',
              correct: true,
              label: { ar: 'يطلب منك شيخك أبو زكرياء أن تنظّم حِلَق العلم وتقوّي سلطانها.', fr: 'Ton maître Abū Zakariyyā’ te demande d’organiser les cercles de savoir et de renforcer leur autorité.', en: 'Your teacher Abu Zakariya asks you to organise the study circles and strengthen their authority.' },
              hint: { ar: 'أحسنت! هذا هو طلب شيخه.', fr: 'Bravo ! C’est bien la demande de son maître.', en: 'Well done! That is his teacher’s request.' },
            },
            {
              id: 'b',
              correct: false,
              label: { ar: 'يطلب منك شيخك أن تصير إمامًا وتجمع جيشًا.', fr: 'Ton maître te demande de devenir imam et de lever une armée.', en: 'Your teacher asks you to become imam and raise an army.' },
              hint: { ar: 'تذكّر: الطريق الجديدة بلا سلطانٍ ولا سياسة، بل بالعلم.', fr: 'Souviens-toi : la voie nouvelle se passe de pouvoir et de politique ; elle passe par le savoir.', en: 'Remember: the new path has no authority or politics — it goes through knowledge.' },
            },
          ],
        },
        {
          type: 'reply',
          id: 's3',
          who: 'wafd',
          prompt: { ar: 'ولماذا هذا الطلب؟', fr: 'Et pourquoi cette demande ?', en: 'And why this request?' },
          options: [
            {
              id: 'a',
              correct: false,
              label: { ar: 'لتصير جربة أغنى جزيرة.', fr: 'Pour que Djerba devienne l’île la plus riche.', en: 'So that Djerba becomes the richest island.' },
              hint: { ar: 'الخطر الذي يخافونه ليس الفقر، بل الجهل.', fr: 'Le danger qu’ils craignent n’est pas la pauvreté, mais l’ignorance.', en: 'The danger they fear is not poverty, but ignorance.' },
            },
            {
              id: 'b',
              correct: true,
              label: { ar: 'لئلّا تضيع مجتمعات أهل الدعوة بالجهل بعد أن ضاع سلطان الإمامة.', fr: 'Pour que les communautés de l’Appel ne se perdent pas dans l’ignorance, maintenant que le pouvoir de l’imamat est perdu.', en: 'So that the communities of the Call are not lost to ignorance, now that the imamate’s authority is gone.' },
              hint: { ar: 'صحيح! الحلقة تحفظ ما كانت الإمامة تحفظه.', fr: 'Exact ! La ḥalqa garde ce que l’imamat gardait.', en: 'Right! The ḥalqa keeps safe what the imamate used to.' },
            },
          ],
        },
        {
          type: 'reply',
          id: 's4',
          who: 'shaykh',
          prompt: { ar: 'كيف أجاب الشيخ أوّل الأمر؟', fr: 'Comment le cheikh répondit-il d’abord ?', en: 'How did the sheikh answer at first?' },
          options: [
            {
              id: 'a',
              correct: true,
              label: { ar: 'لا… لا أقبل.', fr: 'Non… je n’accepte pas.', en: 'No… I do not accept.' },
              hint: { ar: 'نعم، رفض ولم يُجب أوّل الأمر.', fr: 'Oui : il refusa d’abord, sans répondre à leur demande.', en: 'Yes — at first he refused and did not agree.' },
            },
            {
              id: 'b',
              correct: false,
              label: { ar: 'نعم، فورًا! هيّا بنا.', fr: 'Oui, tout de suite ! Allons-y.', en: 'Yes, right away! Let’s go.' },
              hint: { ar: 'لم يقبل بسرعة؛ احتاج الوفد إلى الإلحاح.', fr: 'Il n’accepta pas si vite : la délégation dut insister.', en: 'He did not accept so quickly; the delegation had to insist.' },
            },
          ],
        },
        {
          type: 'msg',
          id: 's5',
          who: 'rawi',
          text: {
            ar: 'ألحّ الوفد على الشيخ مرّةً بعد مرّة…',
            fr: 'La délégation insista encore et encore…',
            en: 'The delegation insisted again and again…',
          },
        },
        {
          type: 'reply',
          id: 's6',
          who: 'shaykh',
          prompt: { ar: 'ما الشرط الذي وضعه الشيخ؟', fr: 'Quelle condition posa le cheikh ?', en: 'What condition did the sheikh set?' },
          options: [
            {
              id: 'a',
              correct: false,
              label: { ar: 'أقبل إن صرتُ حاكم الجزيرة.', fr: 'J’accepte si je deviens gouverneur de l’île.', en: 'I accept if I become ruler of the island.' },
              hint: { ar: 'الشيخ لم يطلب حكمًا. فكّر في مهلةٍ للتفكير والدعاء.', fr: 'Le cheikh ne demanda aucun pouvoir. Pense à un délai pour réfléchir et prier.', en: 'The sheikh asked for no power. Think of time to reflect and pray.' },
            },
            {
              id: 'b',
              correct: true,
              label: { ar: 'أمهلوني أربعة أشهر أختلي فيها وأستخير الله، وأستجمع تجارب مشايخي.', fr: 'Laissez-moi quatre mois pour me retirer, demander à Dieu de me guider et rassembler l’expérience de mes maîtres.', en: 'Give me four months to withdraw, seek God’s guidance and gather the experience of my teachers.' },
              hint: { ar: 'أحسنت! أمرٌ عظيم يحتاج إلى تأنٍّ واستخارة.', fr: 'Bravo ! Une grande affaire demande réflexion et istikhāra.', en: 'Well done! A great matter needs care and istikhāra.' },
            },
          ],
        },
        {
          type: 'msg',
          id: 's7',
          who: 'rawi',
          text: {
            ar: 'وبعد انقضاء الأشهر الأربعة، وضع الشيخ أبو عبد الله نظام التفرّغ لحلقات العلم في تقيوس بالحامّة التونسية، وحدّد شروطًا للالتحاق بها.',
            fr: 'Les quatre mois écoulés, le cheikh Abū ‘Abd Allāh établit à Taqyūs, près d’al-Ḥāmma en Tunisie, le système de l’engagement à plein temps (tafarrugh) dans les cercles de savoir, et fixa des conditions pour y entrer.',
            en: 'When the four months had passed, Sheikh Abu ‘Abd Allah set up in Taqyus, near al-Hamma in Tunisia, the system of full-time devotion (tafarrugh) to the study circles, and laid down conditions for joining them.',
          },
        },
      ],
    },

    // 10 — Reading: the first ḥalqa (slide 7, second part)
    {
      kind: 'reading',
      id: 'reading-first-halqa',
      title: { ar: 'اقرأ: أوّل حلقة', fr: 'Lis : la première ḥalqa', en: 'Read: the first ḥalqa' },
      intro: {
        ar: 'حلقةٌ لا تبقى في مكانٍ واحد! اقرأ، ثمّ انطلق في الرحلة.',
        fr: 'Une ḥalqa qui ne reste pas en place ! Lis, puis pars en voyage.',
        en: 'A ḥalqa that does not stay in one place! Read, then set off on the journey.',
      },
      image: `${IMG}/route.png`,
      imageAlt: {
        ar: 'منظرٌ واسع: جبالٌ صخرية، وطريق قوافل بين الواحات، وبحرٌ فيروزيّ وجزيرة في الأفق، وجِمالٌ تستريح قرب حقائب وكتب',
        fr: 'Un vaste paysage : montagnes rocheuses, piste caravanière entre les oasis, mer turquoise et île à l’horizon, chameaux au repos près de sacoches et de livres',
        en: 'A wide landscape: rocky mountains, a caravan trail between oases, a turquoise sea and an island on the horizon, camels resting beside saddlebags and books',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'غارٌ في وادي ريغ', fr: 'Une grotte dans l’oued Righ', en: 'A cave in Wadi Righ' },
          text: {
            ar: 'عقد الشيخ أبو عبد الله أوّل حلقةٍ متنقّلة في غارٍ بتين إسلي بوادي ريغ، سنة 409 هـ (نحو 1018 م).',
            fr: 'Le cheikh Abū ‘Abd Allāh tint la première ḥalqa itinérante dans une grotte de Tīn Islī, dans l’oued Righ, en 409 H (vers 1018).',
            en: 'Sheikh Abu ‘Abd Allah held the first travelling ḥalqa in a cave at Tin Isli in Wadi Righ, in 409 AH (about 1018 CE).',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'بين الشرق والغرب', fr: 'Entre l’est et l’ouest', en: 'Between east and west' },
          text: {
            ar: 'وكان ينتقل بين جبل نفوسة وجربة شرقًا، ووارجلان غربًا.',
            fr: 'Il se déplaçait entre le djebel Nafūsa et Djerba à l’est, et Ouargla à l’ouest.',
            en: 'He travelled between the Nafusa Mountain and Djerba in the east, and Warjlan in the west.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'أعيان مزاب', fr: 'Les notables du Mzab', en: 'The notables of Mzab' },
          text: {
            ar: 'وبفضل جهوده الدعوية تبنّى أهل مزاب منهج الدعوة والاستقامة، فقد انضمّ أعيان مزاب إلى الحلقة الأولى برئاسة الشيخ أبي عبد الله.',
            fr: 'Grâce à ses efforts de prédication, les gens du Mzab adoptèrent la voie de l’Appel et de la Droiture : leurs notables rejoignirent la première ḥalqa, présidée par le cheikh Abū ‘Abd Allāh.',
            en: 'Thanks to his efforts in the call, the people of Mzab adopted the path of the Call and Uprightness: the notables of Mzab joined the first ḥalqa, led by Sheikh Abu ‘Abd Allah.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'عملٌ لا ينقطع', fr: 'Une œuvre qui continue', en: 'A work that goes on' },
          text: {
            ar: 'وتواصل الأمر بعد وفاته رحمه الله.',
            fr: 'Et l’œuvre se poursuivit après sa mort (qu’Allah lui fasse miséricorde).',
            en: 'And the work continued after his death (may God have mercy on him).',
          },
        },
      ],
    },

    // 11 — Journey: from Djerba to Mzab (slides 5 and 7)
    {
      kind: 'journey',
      id: 'journey-halqa',
      title: { ar: 'رحلة الحلقة', fr: 'Le voyage de la ḥalqa', en: 'The journey of the ḥalqa' },
      intro: {
        ar: 'خمس محطّات من جربة إلى مزاب. أجب عند كلّ محطّة لتتقدّم.',
        fr: 'Cinq étapes, de Djerba au Mzab. Réponds à chaque étape pour avancer.',
        en: 'Five stops from Djerba to Mzab. Answer at each stop to move on.',
      },
      stops: [
        {
          id: 'djerba',
          name: { ar: 'جربة', fr: 'Djerba', en: 'Djerba' },
          image: `${IMG}/cells.png`,
          question: { ar: 'من أرسل الوفد للبحث عن الشيخ؟', fr: 'Qui envoya la délégation chercher le cheikh ?', en: 'Who sent the delegation to find the sheikh?' },
          options: [
            { id: 'a', label: { ar: 'أبو زكرياء فصيل', fr: 'Abū Zakariyyā’ Faṣīl', en: 'Abu Zakariya Fasil' }, correct: true },
            { id: 'b', label: { ar: 'أبو خزر', fr: 'Abū Khazar', en: 'Abu Khazar' }, correct: false, hint: { ar: 'أبو خزر صاحب إمامة الدفاع. فكّر في شيخ جربة.', fr: 'Abū Khazar, c’est l’imamat de défense. Pense au cheikh de Djerba.', en: 'Abu Khazar is the imamate of defence. Think of Djerba’s sheikh.' } },
            { id: 'c', label: { ar: 'والي الجزيرة', fr: 'Le gouverneur de l’île', en: 'The island’s governor' }, correct: false, hint: { ar: 'المبادرة جاءت من المشايخ، لا من الحكّام.', fr: 'L’initiative vint des cheikhs, pas des gouvernants.', en: 'The initiative came from the sheikhs, not the rulers.' } },
          ],
          reveal: {
            ar: 'أرسل أبو زكرياء فصيل ولديه وابن أخيه ومجموعةً من طلبة جربة.',
            fr: 'Abū Zakariyyā’ Faṣīl envoya ses deux fils, son neveu et un groupe d’élèves de Djerba.',
            en: 'Abu Zakariya Fasil sent his two sons, his nephew and a group of Djerba’s students.',
          },
        },
        {
          id: 'taqyus',
          name: { ar: 'نواحي تقيوس', fr: 'Près de Taqyūs', en: 'Near Taqyus' },
          image: `${IMG}/tikyousa.png`,
          question: { ar: 'كم شهرًا طلب الشيخ مهلةً؟', fr: 'Combien de mois le cheikh demanda-t-il ?', en: 'How many months did the sheikh ask for?' },
          options: [
            { id: 'a', label: { ar: 'شهرًا واحدًا', fr: 'Un mois', en: 'One month' }, correct: false, hint: { ar: 'أطول من ذلك: يختلي ويستخير ويستجمع التجارب.', fr: 'Plus long : il voulait se retirer, prier et rassembler l’expérience.', en: 'Longer: he wanted to withdraw, pray and gather experience.' } },
            { id: 'b', label: { ar: 'أربعة أشهر', fr: 'Quatre mois', en: 'Four months' }, correct: true },
            { id: 'c', label: { ar: 'أربع سنوات', fr: 'Quatre ans', en: 'Four years' }, correct: false, hint: { ar: 'الرقم صحيح… لكن الوحدة ليست سنوات.', fr: 'Le chiffre est bon… mais pas en années.', en: 'The number is right… but not in years.' } },
          ],
          reveal: {
            ar: 'أربعة أشهر يختلي فيها ويستخير الله، ويستجمع تجارب مشايخه.',
            fr: 'Quatre mois pour se retirer, demander à Dieu de le guider et rassembler l’expérience de ses maîtres.',
            en: 'Four months to withdraw, seek God’s guidance and gather his teachers’ experience.',
          },
        },
        {
          id: 'tin-isli',
          name: { ar: 'تين إسلي، وادي ريغ', fr: 'Tīn Islī, oued Righ', en: 'Tin Isli, Wadi Righ' },
          image: `${IMG}/cave.png`,
          question: { ar: 'أين عُقدت أوّل حلقةٍ متنقّلة؟', fr: 'Où se tint la première ḥalqa itinérante ?', en: 'Where was the first travelling ḥalqa held?' },
          options: [
            { id: 'a', label: { ar: 'في قصر', fr: 'Dans un palais', en: 'In a palace' }, correct: false, hint: { ar: 'مكانٌ بسيط في الطبيعة.', fr: 'Un lieu simple, dans la nature.', en: 'A simple place in nature.' } },
            { id: 'b', label: { ar: 'في غار', fr: 'Dans une grotte', en: 'In a cave' }, correct: true },
            { id: 'c', label: { ar: 'في سفينة', fr: 'Sur un bateau', en: 'On a ship' }, correct: false, hint: { ar: 'وادي ريغ في الصحراء، بعيدٌ عن البحر.', fr: 'L’oued Righ est dans le désert, loin de la mer.', en: 'Wadi Righ is in the desert, far from the sea.' } },
          ],
          reveal: {
            ar: 'في غارٍ بتين إسلي بوادي ريغ، سنة 409 هـ.',
            fr: 'Dans une grotte de Tīn Islī, dans l’oued Righ, en 409 H.',
            en: 'In a cave at Tin Isli in Wadi Righ, in 409 AH.',
          },
        },
        {
          id: 'east-west',
          name: { ar: 'بين الشرق والغرب', fr: 'Entre l’est et l’ouest', en: 'Between east and west' },
          image: `${IMG}/route.png`,
          question: { ar: 'أين كانت وارجلان بالنسبة إلى تنقّلات الشيخ؟', fr: 'Où se situait Ouargla dans les déplacements du cheikh ?', en: 'Where was Warjlan in the sheikh’s travels?' },
          options: [
            { id: 'a', label: { ar: 'غربًا', fr: 'À l’ouest', en: 'In the west' }, correct: true },
            { id: 'b', label: { ar: 'شرقًا، مع جربة', fr: 'À l’est, avec Djerba', en: 'In the east, with Djerba' }, correct: false, hint: { ar: 'في الشرق: جبل نفوسة وجربة.', fr: 'À l’est : le djebel Nafūsa et Djerba.', en: 'In the east: the Nafusa Mountain and Djerba.' } },
          ],
          reveal: {
            ar: 'كان ينتقل بين جبل نفوسة وجربة شرقًا، ووارجلان غربًا.',
            fr: 'Il se déplaçait entre le djebel Nafūsa et Djerba à l’est, et Ouargla à l’ouest.',
            en: 'He travelled between the Nafusa Mountain and Djerba in the east, and Warjlan in the west.',
          },
        },
        {
          id: 'mzab',
          name: { ar: 'مزاب', fr: 'Le Mzab', en: 'Mzab' },
          image: `${IMG}/mzab.png`,
          question: { ar: 'ماذا فعل أعيان مزاب؟', fr: 'Que firent les notables du Mzab ?', en: 'What did the notables of Mzab do?' },
          options: [
            { id: 'a', label: { ar: 'رفضوا الحلقة', fr: 'Ils refusèrent la ḥalqa', en: 'They rejected the ḥalqa' }, correct: false, hint: { ar: 'بالعكس: تبنّى أهل مزاب منهج الدعوة والاستقامة.', fr: 'Au contraire : les gens du Mzab adoptèrent la voie de l’Appel.', en: 'The opposite: the people of Mzab adopted the path of the Call.' } },
            { id: 'b', label: { ar: 'انضمّوا إلى الحلقة الأولى', fr: 'Ils rejoignirent la première ḥalqa', en: 'They joined the first ḥalqa' }, correct: true },
          ],
          reveal: {
            ar: 'انضمّ أعيان مزاب إلى الحلقة الأولى برئاسة الشيخ أبي عبد الله، وتواصل الأمر بعد وفاته.',
            fr: 'Les notables du Mzab rejoignirent la première ḥalqa, présidée par le cheikh Abū ‘Abd Allāh, et l’œuvre continua après sa mort.',
            en: 'The notables of Mzab joined the first ḥalqa, led by Sheikh Abu ‘Abd Allah, and the work continued after his death.',
          },
        },
      ],
      arrival: {
        ar: 'وصلت! من جربة إلى مزاب، صارت الحلقة طريقًا تحفظ الدين والمجتمع دون سلطان.',
        fr: 'Te voilà arrivé ! De Djerba au Mzab, la ḥalqa devint une voie qui protège la religion et la société, sans pouvoir.',
        en: 'You made it! From Djerba to Mzab, the ḥalqa became a path that keeps religion and society safe, without authority.',
      },
    },

    // 12 — Explorer: inside the first ḥalqa (slide 7)
    {
      kind: 'explorer',
      id: 'cave-explorer',
      title: { ar: 'داخل الغار', fr: 'Dans la grotte', en: 'Inside the cave' },
      intro: {
        ar: 'أنت في غار تين إسلي. اضغط على كلّ نقطة واكتشف ستّة أسرار عن الحلقة الأولى.',
        fr: 'Te voici dans la grotte de Tīn Islī. Touche chaque point et découvre six secrets de la première ḥalqa.',
        en: 'You are in the cave of Tin Isli. Tap each point and discover six secrets of the first ḥalqa.',
      },
      image: `${IMG}/cave.png`,
      imageAlt: {
        ar: 'داخل غارٍ رمليّ دافئ الضوء: كتابٌ على حصيرٍ مستدير، ومصباحٌ زيتيّ في الوسط، وجرّتان من الفخّار، وكومةٌ من الكتب، وفي الخلف فتحة الغار على واحة نخيل',
        fr: 'L’intérieur d’une grotte de sable à la lumière chaude : un livre sur une natte ronde, une lampe à huile au centre, deux jarres en terre cuite, une pile de livres ; au fond, l’ouverture sur une palmeraie',
        en: 'Inside a warmly lit sandy cave: a book on a round mat, an oil lamp in the middle, two clay jars, a stack of books; at the back, the cave mouth opening onto a palm oasis',
      },
      hotspots: [
        {
          id: 'h-mouth',
          x: 45,
          y: 38,
          label: { ar: 'غارٌ في وادي ريغ', fr: 'Une grotte dans l’oued Righ', en: 'A cave in Wadi Righ' },
          description: {
            ar: 'هنا، في غارٍ بتين إسلي بوادي ريغ، عُقدت أوّل حلقةٍ متنقّلة سنة 409 هـ (نحو 1018 م).',
            fr: 'Ici, dans une grotte de Tīn Islī, dans l’oued Righ, se tint la première ḥalqa itinérante, en 409 H (vers 1018).',
            en: 'Here, in a cave at Tin Isli in Wadi Righ, the first travelling ḥalqa was held in 409 AH (about 1018 CE).',
          },
        },
        {
          id: 'h-mat',
          x: 31,
          y: 66,
          label: { ar: 'شروط الالتحاق', fr: 'Les conditions d’entrée', en: 'The conditions for joining' },
          description: {
            ar: 'لم تكن الحلقة مفتوحةً بلا نظام: وضع الشيخ نظام التفرّغ لحلقات العلم، وحدّد شروطًا للالتحاق بها.',
            fr: 'La ḥalqa n’était pas ouverte sans règle : le cheikh établit le système de l’engagement à plein temps et fixa des conditions pour y entrer.',
            en: 'The ḥalqa was not open without rules: the sheikh set up the system of full-time devotion and laid down conditions for joining.',
          },
        },
        {
          id: 'h-lamp',
          x: 51,
          y: 68,
          label: { ar: 'أربعة أشهر من التفكير', fr: 'Quatre mois de réflexion', en: 'Four months of reflection' },
          description: {
            ar: 'قبل أن يبدأ، اختلى الشيخ أربعة أشهرٍ يستخير الله ويستجمع تجارب مشايخه.',
            fr: 'Avant de commencer, le cheikh se retira quatre mois pour demander à Dieu de le guider et rassembler l’expérience de ses maîtres.',
            en: 'Before starting, the sheikh withdrew for four months to seek God’s guidance and gather his teachers’ experience.',
          },
        },
        {
          id: 'h-jars',
          x: 80,
          y: 63,
          label: { ar: 'زادُ المسافرين', fr: 'Les provisions du voyage', en: 'Supplies for the road' },
          description: {
            ar: 'كانت الحلقة متنقّلة: ينتقل الشيخ بين جبل نفوسة وجربة شرقًا، ووارجلان غربًا.',
            fr: 'La ḥalqa était itinérante : le cheikh allait du djebel Nafūsa et de Djerba à l’est jusqu’à Ouargla à l’ouest.',
            en: 'The ḥalqa travelled: the sheikh moved between the Nafusa Mountain and Djerba in the east, and Warjlan in the west.',
          },
        },
        {
          id: 'h-books',
          x: 93,
          y: 68,
          label: { ar: 'كتب المشايخ', fr: 'Les livres des maîtres', en: 'The teachers’ books' },
          description: {
            ar: 'تعلّم الشيخ أبو عبد الله محمد بن بكر الفرسطائي في جربة عند الشيخ أبي زكرياء فصيل، الذي أرسل إليه الوفد.',
            fr: 'Le cheikh Abū ‘Abd Allāh Muḥammad ibn Bakr al-Farsṭā’ī avait étudié à Djerba auprès du cheikh Abū Zakariyyā’ Faṣīl, celui-là même qui lui envoya la délégation.',
            en: 'Sheikh Abu ‘Abd Allah Muhammad ibn Bakr al-Farsta’i had studied in Djerba under Sheikh Abu Zakariya Fasil — the very man who sent him the delegation.',
          },
        },
        {
          id: 'h-stand',
          x: 14,
          y: 79,
          label: { ar: 'مقعدٌ لأعيان مزاب', fr: 'Une place pour les notables du Mzab', en: 'A seat for the notables of Mzab' },
          description: {
            ar: 'انضمّ أعيان مزاب إلى الحلقة الأولى برئاسة الشيخ، فتبنّى أهل مزاب منهج الدعوة والاستقامة.',
            fr: 'Les notables du Mzab rejoignirent la première ḥalqa présidée par le cheikh, et les gens du Mzab adoptèrent la voie de l’Appel et de la Droiture.',
            en: 'The notables of Mzab joined the first ḥalqa led by the sheikh, and the people of Mzab adopted the path of the Call and Uprightness.',
          },
        },
      ],
    },

    // 13 — Placement: who did what? (slides 3, 5, 7)
    {
      kind: 'placement',
      id: 'who-did-what',
      title: { ar: 'من فعل ماذا؟', fr: 'Qui a fait quoi ?', en: 'Who did what?' },
      intro: {
        ar: 'ضع كلّ بطاقةٍ عند صاحبها: اسحبها، أو اضغط البطاقة ثمّ الاسم.',
        fr: 'Place chaque carte auprès de son auteur : glisse-la, ou touche la carte puis le nom.',
        en: 'Put each card with the right person: drag it, or tap the card and then the name.',
      },
      slots: [
        { id: 'hami-khazar', label: { ar: 'أبو القاسم الحامي وأبو خزر', fr: 'Abū al-Qāsim al-Ḥāmī et Abū Khazar', en: 'Abu al-Qasim al-Hami and Abu Khazar' } },
        { id: 'miswar', label: { ar: 'أبو مسور', fr: 'Abū Miswar', en: 'Abu Miswar' } },
        { id: 'fasil', label: { ar: 'أبو زكرياء فصيل', fr: 'Abū Zakariyyā’ Faṣīl', en: 'Abu Zakariya Fasil' } },
        { id: 'farstai', label: { ar: 'أبو عبد الله محمد بن بكر', fr: 'Abū ‘Abd Allāh Muḥammad ibn Bakr', en: 'Abu ‘Abd Allah Muhammad ibn Bakr' } },
      ],
      cards: [
        {
          id: 'k1',
          slotId: 'hami-khazar',
          label: { ar: 'رأيا ترك الحكم لمن يطلبه', fr: 'Jugèrent sage de laisser le pouvoir à qui le cherche', en: 'Thought it wise to leave rule to those who seek it' },
          hint: { ar: 'هذا رأي إمامَين عاشا في القرن الرابع.', fr: 'C’est l’avis de deux imams du IVe siècle.', en: 'This is the view of two 4th-century imams.' },
        },
        {
          id: 'k2',
          slotId: 'hami-khazar',
          label: { ar: 'إمامةٌ للدفاع انتهت ببغاي', fr: 'Un imamat de défense achevé à Baghāy', en: 'An imamate of defence that ended at Baghay' },
          hint: { ar: 'أبو خزر هو من أنهى إمامته للدفاع.', fr: 'C’est Abū Khazar qui mit fin à son imamat de défense.', en: 'Abu Khazar is the one who ended his imamate of defence.' },
        },
        {
          id: 'k3',
          slotId: 'miswar',
          label: { ar: 'بنى مدرسةً ومسجدًا في بني يراسن', fr: 'Bâtit une école et une mosquée à Banī Yarāsan', en: 'Built a school and a mosque in Bani Yarasan' },
          hint: { ar: 'الأب هو الذي بدأ البناء في جربة.', fr: 'C’est le père qui commença à bâtir à Djerba.', en: 'The father is the one who began building in Djerba.' },
        },
        {
          id: 'k4',
          slotId: 'miswar',
          label: { ar: 'حثّ الناس على مراجعة معاملاتهم', fr: 'Poussa les gens à revoir leurs transactions', en: 'Urged people to review their dealings' },
          hint: { ar: 'نهض في جربة بالعلم والمواعظ.', fr: 'Il se leva à Djerba pour enseigner et exhorter.', en: 'He rose up in Djerba with knowledge and preaching.' },
        },
        {
          id: 'k5',
          slotId: 'fasil',
          label: { ar: 'ضمن مصاريف الطلبة الوافدين', fr: 'Paya les frais des élèves venus de loin', en: 'Paid the expenses of visiting students' },
          hint: { ar: 'الابن هو الذي أتمّ مسيرة أبيه واعتنى بالطلبة.', fr: 'C’est le fils qui poursuivit l’œuvre et prit soin des élèves.', en: 'The son carried on his father’s work and cared for the students.' },
        },
        {
          id: 'k6',
          slotId: 'fasil',
          label: { ar: 'أرسل ولديه وابن أخيه في وفد', fr: 'Envoya ses deux fils et son neveu en délégation', en: 'Sent his two sons and nephew in a delegation' },
          hint: { ar: 'من أرسل الوفد إلى تلميذه القديم؟', fr: 'Qui envoya la délégation à son ancien élève ?', en: 'Who sent the delegation to his former student?' },
        },
        {
          id: 'k7',
          slotId: 'farstai',
          label: { ar: 'طلب مهلة أربعة أشهر', fr: 'Demanda un délai de quatre mois', en: 'Asked for four months’ time' },
          hint: { ar: 'هو الشيخ الذي عثر عليه الوفد في تقيوس.', fr: 'C’est le cheikh que la délégation trouva à Taqyūs.', en: 'He is the sheikh the delegation found in Taqyus.' },
        },
        {
          id: 'k8',
          slotId: 'farstai',
          label: { ar: 'عقد أوّل حلقةٍ متنقّلة', fr: 'Tint la première ḥalqa itinérante', en: 'Held the first travelling ḥalqa' },
          hint: { ar: 'في غار تين إسلي، سنة 409 هـ.', fr: 'Dans la grotte de Tīn Islī, en 409 H.', en: 'In the cave of Tin Isli, in 409 AH.' },
        },
      ],
    },

    // 14 — Timeline (slides 3, 5, 7)
    {
      kind: 'timeline',
      id: 'timeline',
      title: { ar: 'من الإمامة إلى الحلقة، خطوةً خطوة', fr: 'De l’imamat à la ḥalqa, pas à pas', en: 'From imamate to ḥalqa, step by step' },
      intro: {
        ar: 'اضغط على كلّ محطّة لترى ما حدث فيها. احفظ التاريخين: 358 و409!',
        fr: 'Touche chaque étape pour voir ce qui s’y passa. Retiens les deux dates : 358 et 409 !',
        en: 'Tap each stop to see what happened. Remember the two dates: 358 and 409!',
      },
      steps: [
        {
          id: 't1',
          period: { ar: 'بعد الرستميين', fr: 'Après les Rustamides', en: 'After the Rustamids' },
          label: { ar: 'قرى وقبائل منعزلة', fr: 'Villages et tribus isolés', en: 'Isolated villages and tribes' },
          detail: {
            ar: 'انعزلت القرى والقبائل في مواطنها، ولم تقم إمامةٌ ترعى مصالحها.',
            fr: 'Villages et tribus se replièrent chez eux, et aucun imamat ne veilla sur leurs intérêts.',
            en: 'Villages and tribes withdrew into their lands, and no imamate looked after their interests.',
          },
        },
        {
          id: 't2',
          period: { ar: 'القرن 4 هـ', fr: 'IVe siècle H', en: '4th century AH' },
          label: { ar: 'أحوالٌ سيّئة', fr: 'Des temps durs', en: 'Hard times' },
          detail: {
            ar: 'اهتمّ الناس بالأمن، وسعوا إلى المشايخ ليعقدوا لهم الإمامة، والمشايخ يرون ترك الحكم لمن يطلبه.',
            fr: 'Les gens se souciaient de sécurité et demandaient un imam aux cheikhs, qui jugeaient sage de laisser le pouvoir à qui le cherchait.',
            en: 'People cared about security and asked the sheikhs for an imamate, while the sheikhs thought it wise to leave rule to those who sought it.',
          },
        },
        {
          id: 't3',
          period: { ar: '358 هـ', fr: '358 H', en: '358 AH' },
          label: { ar: 'موقعة بغاي', fr: 'La bataille de Baghāy', en: 'The battle of Baghay' },
          detail: {
            ar: 'أنهى بها أبو خزر إمامته للدفاع، فترسّخ رأي المشايخ.',
            fr: 'Abū Khazar y mit fin à son imamat de défense, et l’avis des cheikhs s’enracina.',
            en: 'With it Abu Khazar ended his imamate of defence, and the sheikhs’ view took root.',
          },
        },
        {
          id: 't4',
          period: { ar: 'في جربة', fr: 'À Djerba', en: 'In Djerba' },
          label: { ar: 'أبو مسور ثمّ ابنه فصيل', fr: 'Abū Miswar, puis son fils Faṣīl', en: 'Abu Miswar, then his son Fasil' },
          detail: {
            ar: 'مدرسةٌ ومسجد في بني يراسن، ثمّ طلبةٌ من كلّ الجهات تُضمن مصاريفهم.',
            fr: 'Une école et une mosquée à Banī Yarāsan, puis des élèves de partout, tous frais payés.',
            en: 'A school and a mosque in Bani Yarasan, then students from everywhere with their expenses covered.',
          },
        },
        {
          id: 't5',
          period: { ar: 'أربعة أشهر', fr: 'Quatre mois', en: 'Four months' },
          label: { ar: 'خلوةٌ واستخارة', fr: 'Retraite et istikhāra', en: 'Retreat and istikhāra' },
          detail: {
            ar: 'الشيخ أبو عبد الله يستخير الله ويستجمع تجارب مشايخه، ثمّ يضع نظام التفرّغ وشروط الالتحاق في تقيوس.',
            fr: 'Le cheikh Abū ‘Abd Allāh prie pour être guidé et rassemble l’expérience de ses maîtres, puis établit à Taqyūs le système du tafarrugh et ses conditions.',
            en: 'Sheikh Abu ‘Abd Allah seeks guidance and gathers his teachers’ experience, then sets up the tafarrugh system and its conditions in Taqyus.',
          },
        },
        {
          id: 't6',
          period: { ar: '409 هـ', fr: '409 H', en: '409 AH' },
          label: { ar: 'أوّل حلقة', fr: 'La première ḥalqa', en: 'The first ḥalqa' },
          detail: {
            ar: 'في غارٍ بتين إسلي بوادي ريغ (نحو 1018 م)، وانضمّ إليها أعيان مزاب.',
            fr: 'Dans une grotte de Tīn Islī, oued Righ (vers 1018) ; les notables du Mzab la rejoignirent.',
            en: 'In a cave at Tin Isli in Wadi Righ (about 1018 CE); the notables of Mzab joined it.',
          },
        },
        {
          id: 't7',
          period: { ar: 'بعد وفاة الشيخ', fr: 'Après la mort du cheikh', en: 'After the sheikh’s death' },
          label: { ar: 'العمل يتواصل', fr: 'L’œuvre continue', en: 'The work goes on' },
          detail: {
            ar: 'تواصل أمر الحلقة بعد وفاة الشيخ أبي عبد الله رحمه الله.',
            fr: 'La ḥalqa se poursuivit après la mort du cheikh Abū ‘Abd Allāh (qu’Allah lui fasse miséricorde).',
            en: 'The ḥalqa continued after the death of Sheikh Abu ‘Abd Allah (may God have mercy on him).',
          },
        },
      ],
    },

    // 15 — Blitz
    {
      kind: 'blitz',
      id: 'blitz',
      title: { ar: 'جولة سريعة', fr: 'Manche éclair', en: 'Speed round' },
      intro: {
        ar: 'اثنتا عشرة ثانية لكلّ عبارة — صحيحة أم خاطئة؟',
        fr: 'Douze secondes par affirmation — vrai ou faux ?',
        en: 'Twelve seconds per statement — true or false?',
      },
      secondsPerCard: 12,
      statements: [
        {
          id: 'b1',
          text: { ar: 'كانت أحوال المغرب حسنةً في القرن الرابع.', fr: 'Au IVe siècle, le Maghreb allait bien.', en: 'Conditions in the Maghreb were good in the 4th century.' },
          answer: false,
          explanation: { ar: 'كانت سيّئة، فاهتمّ الناس بالأمن وما يصلح حالهم.', fr: 'Elles étaient mauvaises : les gens se souciaient de sécurité.', en: 'They were bad, so people cared about security and their welfare.' },
        },
        {
          id: 'b2',
          text: { ar: 'أنهى أبو خزر إمامته للدفاع بموقعة بغاي.', fr: 'Abū Khazar mit fin à son imamat de défense à Baghāy.', en: 'Abu Khazar ended his imamate of defence at Baghay.' },
          answer: true,
          explanation: { ar: 'نعم، سنة 358 هـ.', fr: 'Oui, en 358 H.', en: 'Yes, in 358 AH.' },
        },
        {
          id: 'b3',
          text: { ar: 'الطريقة الجديدة تحتاج إلى صاحب سلطانٍ وسياسة.', fr: 'La voie nouvelle exige un détenteur de pouvoir.', en: 'The new way needs a holder of authority and politics.' },
          answer: false,
          explanation: { ar: 'بل تضمن صلاح المجتمع دون صاحب سلطانٍ وسياسة.', fr: 'Non : elle garde la société saine sans pouvoir ni politique.', en: 'No — it keeps society upright without authority or politics.' },
        },
        {
          id: 'b4',
          text: { ar: 'بنى أبو مسور مسجدًا في بني يراسن.', fr: 'Abū Miswar bâtit une mosquée à Banī Yarāsan.', en: 'Abu Miswar built a mosque in Bani Yarasan.' },
          answer: true,
          explanation: { ar: 'نعم، ومدرسةً لإيواء الطلبة.', fr: 'Oui, et une école pour loger les élèves.', en: 'Yes, and a school to house the students.' },
        },
        {
          id: 'b5',
          text: { ar: 'قبِل الشيخ أبو عبد الله طلب الوفد فورًا.', fr: 'Le cheikh Abū ‘Abd Allāh accepta aussitôt.', en: 'Sheikh Abu ‘Abd Allah accepted the request at once.' },
          answer: false,
          explanation: { ar: 'رفض أوّل الأمر، ثمّ قبل بعد إلحاحٍ وبشرط الأشهر الأربعة.', fr: 'Il refusa d’abord, puis accepta après insistance, à condition d’avoir quatre mois.', en: 'He refused at first, then accepted after insistence, on the four-month condition.' },
        },
        {
          id: 'b6',
          text: { ar: 'عُقدت أوّل حلقةٍ متنقّلة سنة 409 هـ.', fr: 'La première ḥalqa itinérante date de 409 H.', en: 'The first travelling ḥalqa was in 409 AH.' },
          answer: true,
          explanation: { ar: 'نعم، في غارٍ بتين إسلي بوادي ريغ.', fr: 'Oui, dans une grotte de Tīn Islī, dans l’oued Righ.', en: 'Yes, in a cave at Tin Isli in Wadi Righ.' },
        },
        {
          id: 'b7',
          text: { ar: 'كان الشيخ يتنقّل بين نفوسة وجربة شرقًا ووارجلان غربًا.', fr: 'Le cheikh allait de Nafūsa et Djerba à l’est jusqu’à Ouargla à l’ouest.', en: 'The sheikh travelled between Nafusa and Djerba in the east and Warjlan in the west.' },
          answer: true,
          explanation: { ar: 'نعم، فكانت حلقته متنقّلة.', fr: 'Oui : sa ḥalqa était itinérante.', en: 'Yes — his ḥalqa travelled.' },
        },
        {
          id: 'b8',
          text: { ar: 'توقّفت الحلقة بعد وفاة الشيخ.', fr: 'La ḥalqa s’arrêta à la mort du cheikh.', en: 'The ḥalqa stopped after the sheikh died.' },
          answer: false,
          explanation: { ar: 'بل تواصل الأمر بعد وفاته.', fr: 'Non : l’œuvre continua après sa mort.', en: 'No — the work continued after his death.' },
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
          id: 'q-places',
          type: 'matching',
          question: { ar: 'صِل كلّ مكانٍ بما حدث فيه', fr: 'Relie chaque lieu à ce qui s’y passa', en: 'Match each place to what happened there' },
          pairs: [
            { id: 'pl-baghay', left: { ar: 'بغاي', fr: 'Baghāy', en: 'Baghay' }, right: { ar: 'نهاية إمامة الدفاع، 358 هـ', fr: 'Fin de l’imamat de défense, 358 H', en: 'End of the imamate of defence, 358 AH' } },
            { id: 'pl-yarasan', left: { ar: 'بني يراسن (جربة)', fr: 'Banī Yarāsan (Djerba)', en: 'Bani Yarasan (Djerba)' }, right: { ar: 'مدرسةٌ ومسجد بناهما أبو مسور', fr: 'L’école et la mosquée d’Abū Miswar', en: 'Abu Miswar’s school and mosque' } },
            { id: 'pl-taqyus', left: { ar: 'تقيوس', fr: 'Taqyūs', en: 'Taqyus' }, right: { ar: 'عثر الوفد على الشيخ، ووُضع نظام التفرّغ', fr: 'La délégation trouve le cheikh ; le tafarrugh est établi', en: 'The delegation finds the sheikh; tafarrugh is set up' } },
            { id: 'pl-tin', left: { ar: 'تين إسلي (وادي ريغ)', fr: 'Tīn Islī (oued Righ)', en: 'Tin Isli (Wadi Righ)' }, right: { ar: 'أوّل حلقةٍ متنقّلة، 409 هـ', fr: 'Première ḥalqa itinérante, 409 H', en: 'First travelling ḥalqa, 409 AH' } },
          ],
          explanation: {
            ar: 'بغاي: أنهى فيها أبو خزر إمامته للدفاع سنة 358 هـ. بني يراسن: مدرسة أبي مسور ومسجده في جربة. تقيوس: عثر الوفد فيها على الشيخ أبي عبد الله، وفيها وضع نظام التفرّغ. تين إسلي: غارٌ بوادي ريغ عُقدت فيه أوّل حلقةٍ متنقّلة سنة 409 هـ.',
            fr: 'Baghāy : Abū Khazar y mit fin à son imamat de défense en 358 H. Banī Yarāsan : l’école et la mosquée d’Abū Miswar à Djerba. Taqyūs : la délégation y trouva le cheikh Abū ‘Abd Allāh, qui y établit le tafarrugh. Tīn Islī : une grotte de l’oued Righ où se tint la première ḥalqa itinérante, en 409 H.',
            en: 'Baghay: Abu Khazar ended his imamate of defence there in 358 AH. Bani Yarasan: Abu Miswar’s school and mosque in Djerba. Taqyus: the delegation found Sheikh Abu ‘Abd Allah there, and he set up tafarrugh there. Tin Isli: a cave in Wadi Righ where the first travelling ḥalqa was held in 409 AH.',
          },
        },
        {
          id: 'q-order',
          type: 'ordering',
          question: { ar: 'رتّب الأحداث من الأقدم إلى الأحدث', fr: 'Range les événements du plus ancien au plus récent', en: 'Put the events in order, oldest first' },
          items: [
            { id: 'o1', label: { ar: 'موقعة بغاي', fr: 'La bataille de Baghāy', en: 'The battle of Baghay' } },
            { id: 'o2', label: { ar: 'وفد جربة يعثر على الشيخ في تقيوس', fr: 'La délégation de Djerba trouve le cheikh à Taqyūs', en: 'The Djerba delegation finds the sheikh in Taqyus' } },
            { id: 'o3', label: { ar: 'أربعة أشهرٍ من الخلوة والاستخارة', fr: 'Quatre mois de retraite et d’istikhāra', en: 'Four months of retreat and istikhāra' } },
            { id: 'o4', label: { ar: 'أوّل حلقةٍ في غار تين إسلي', fr: 'La première ḥalqa dans la grotte de Tīn Islī', en: 'The first ḥalqa in the cave of Tin Isli' } },
          ],
          explanation: {
            ar: 'بغاي (358 هـ) رسّخت رأي المشايخ، ثمّ أرسل أبو زكرياء الوفد، فطلب الشيخ أربعة أشهر، ثمّ عقد أوّل حلقة سنة 409 هـ.',
            fr: 'Baghāy (358 H) enracina l’avis des cheikhs ; puis Abū Zakariyyā’ envoya la délégation, le cheikh demanda quatre mois, et tint la première ḥalqa en 409 H.',
            en: 'Baghay (358 AH) fixed the sheikhs’ view; then Abu Zakariya sent the delegation, the sheikh asked for four months, and he held the first ḥalqa in 409 AH.',
          },
        },
        {
          id: 'q-why',
          type: 'mcq',
          question: { ar: 'لماذا طلب أبو زكرياء من الشيخ أن ينظّم حِلَق العلم؟', fr: 'Pourquoi Abū Zakariyyā’ demanda-t-il au cheikh d’organiser les cercles ?', en: 'Why did Abu Zakariya ask the sheikh to organise the study circles?' },
          options: [
            { id: 'a', label: { ar: 'لئلّا تضيع مجتمعات أهل الدعوة بالجهل', fr: 'Pour que les communautés de l’Appel ne se perdent pas dans l’ignorance', en: 'So the communities of the Call would not be lost to ignorance' } },
            { id: 'b', label: { ar: 'ليجمع جيشًا ضدّ الظالمين', fr: 'Pour lever une armée contre les oppresseurs', en: 'To raise an army against the oppressors' } },
            { id: 'c', label: { ar: 'ليصير حاكمًا على جربة', fr: 'Pour devenir gouverneur de Djerba', en: 'To become ruler of Djerba' } },
          ],
          correctId: 'a',
          explanation: {
            ar: 'بعد أن ضاع سلطان الإمامة، خاف المشايخ أن تضيع المجتمعات بالجهل؛ فكانت الحلقة هي الحماية.',
            fr: 'Le pouvoir de l’imamat perdu, les cheikhs craignaient que les communautés ne sombrent dans l’ignorance : la ḥalqa fut leur protection.',
            en: 'With the imamate’s authority gone, the sheikhs feared the communities would be lost to ignorance; the ḥalqa was their protection.',
          },
        },
        {
          id: 'q-mzab',
          type: 'mcq',
          question: { ar: 'كيف تبنّى أهل مزاب منهج الدعوة والاستقامة؟', fr: 'Comment les gens du Mzab adoptèrent-ils la voie de l’Appel ?', en: 'How did the people of Mzab adopt the path of the Call?' },
          options: [
            { id: 'a', label: { ar: 'بفضل الجهود الدعوية للشيخ أبي عبد الله', fr: 'Grâce aux efforts de prédication du cheikh Abū ‘Abd Allāh', en: 'Thanks to Sheikh Abu ‘Abd Allah’s efforts in the call' } },
            { id: 'b', label: { ar: 'بأمرٍ من إمامٍ حاكم', fr: 'Sur ordre d’un imam au pouvoir', en: 'By order of a ruling imam' } },
            { id: 'c', label: { ar: 'بعد موقعة بغاي مباشرةً', fr: 'Juste après la bataille de Baghāy', en: 'Right after the battle of Baghay' } },
          ],
          correctId: 'a',
          explanation: {
            ar: 'بفضل جهوده الدعوية، وانضمّ أعيان مزاب إلى الحلقة الأولى برئاسته.',
            fr: 'Grâce à ses efforts de prédication ; les notables du Mzab rejoignirent la première ḥalqa qu’il présidait.',
            en: 'Thanks to his efforts in the call; the notables of Mzab joined the first ḥalqa he led.',
          },
        },
        {
          id: 'q-awareness',
          type: 'truefalse',
          question: {
            ar: 'رأى الشيخ أبو زكرياء أنّ التوعية هي أساس الوقاية من خطر ضياع الدين.',
            fr: 'Le cheikh Abū Zakariyyā’ voyait dans la prise de conscience la base de la protection contre la perte de la religion.',
            en: 'Sheikh Abu Zakariya saw awareness as the basis of protection against losing the religion.',
          },
          answer: true,
          explanation: {
            ar: 'صحيح، ولذلك ظلّ يبحث عن طريقةٍ توسّع دائرة التعليم، خاصّةً بين جبل دمّر والجريد.',
            fr: 'Vrai : c’est pourquoi il chercha à élargir l’enseignement, surtout entre le djebel Demmer et le Jérid.',
            en: 'True — that is why he kept looking for a way to widen teaching, especially between Mount Dammar and al-Jarid.',
          },
        },
      ],
    },

    // 17 — Values
    {
      kind: 'value',
      id: 'values',
      title: { ar: 'ماذا نتعلّم من هذا الدرس؟', fr: 'Que retenir de cette leçon ?', en: 'What do we learn from this lesson?' },
      prompt: {
        ar: 'طلب الوفد من الشيخ أمرًا عظيمًا. ماذا فعل قبل أن يبدأ؟',
        fr: 'La délégation demanda au cheikh une très grande chose. Que fit-il avant de commencer ?',
        en: 'The delegation asked the sheikh for something huge. What did he do before starting?',
      },
      choices: [
        {
          id: 'rush',
          isCorrect: false,
          label: { ar: 'بدأ فورًا دون تفكير', fr: 'Il commença aussitôt, sans réfléchir', en: 'He started at once, without thinking' },
          feedback: { ar: 'فكّر ثانيةً: لم يتعجّل، بل طلب مهلة.', fr: 'Réfléchis encore : il ne se précipita pas, il demanda un délai.', en: 'Think again: he did not rush — he asked for time.' },
        },
        {
          id: 'prepare',
          isCorrect: true,
          label: { ar: 'اختلى أربعة أشهر يستخير ويستجمع تجارب مشايخه', fr: 'Il se retira quatre mois pour prier et rassembler l’expérience de ses maîtres', en: 'He withdrew four months to pray and gather his teachers’ experience' },
          feedback: { ar: 'صحيح — الأمر العظيم يحتاج إلى استخارةٍ وتأنٍّ وانتفاعٍ بتجارب من سبق.', fr: 'Exact — une grande tâche demande istikhāra, réflexion et l’expérience des anciens.', en: 'Correct — a great task needs istikhāra, care and the experience of those before.' },
        },
        {
          id: 'refuse',
          isCorrect: false,
          label: { ar: 'رفض نهائيًّا', fr: 'Il refusa définitivement', en: 'He refused for good' },
          feedback: { ar: 'رفض أوّل الأمر فقط، ثمّ قبل بعد الإلحاح.', fr: 'Il refusa seulement au début, puis accepta après insistance.', en: 'He refused only at first, then accepted after insistence.' },
        },
      ],
      valuesTitle: { ar: 'قيمٌ من الدرس — اقلب كلّ بطاقة', fr: 'Des valeurs de la leçon — retourne chaque carte', en: 'Values from the lesson — flip each card' },
      values: [
        {
          id: 'education',
          value: { ar: 'العلم يحفظ المجتمع', fr: 'Le savoir protège la société', en: 'Knowledge protects society' },
          evidence: { ar: 'اهتدى أبو مسور إلى التربية والتعليم سبيلًا لتبليغ أمانة الدين.', fr: 'Abū Miswar trouva dans l’éducation et l’enseignement la voie pour transmettre le dépôt.', en: 'Abu Miswar found upbringing and education to be the path for passing on the trust.' },
        },
        {
          id: 'generosity',
          value: { ar: 'الكرم مع طلّاب العلم', fr: 'La générosité envers les étudiants', en: 'Generosity to students' },
          evidence: { ar: 'ضمن أبو زكرياء كلّ مصاريف الطلبة الوافدين وزاد على ذلك.', fr: 'Abū Zakariyyā’ paya tous les frais des élèves venus de loin, et davantage.', en: 'Abu Zakariya covered all the visiting students’ expenses, and more.' },
        },
        {
          id: 'istikhara',
          value: { ar: 'التأنّي والاستخارة', fr: 'Patience et istikhāra', en: 'Care and istikhāra' },
          evidence: { ar: 'طلب الشيخ أبو عبد الله أربعة أشهرٍ يستخير الله ويستجمع تجارب مشايخه.', fr: 'Le cheikh Abū ‘Abd Allāh demanda quatre mois pour prier et rassembler l’expérience de ses maîtres.', en: 'Sheikh Abu ‘Abd Allah asked for four months to seek guidance and gather his teachers’ experience.' },
        },
        {
          id: 'continuity',
          value: { ar: 'إتمام عمل من سبق', fr: 'Poursuivre l’œuvre des anciens', en: 'Completing the work of those before' },
          evidence: { ar: 'أتمّ أبو زكرياء مسيرة أبيه، وتواصل أمر الحلقة بعد وفاة الشيخ أبي عبد الله.', fr: 'Abū Zakariyyā’ poursuivit l’œuvre de son père, et la ḥalqa continua après la mort du cheikh Abū ‘Abd Allāh.', en: 'Abu Zakariya carried on his father’s work, and the ḥalqa continued after Sheikh Abu ‘Abd Allah died.' },
        },
        {
          id: 'brotherhood',
          value: { ar: 'التعاون والأخوّة', fr: 'Entraide et fraternité', en: 'Cooperation and brotherhood' },
          evidence: { ar: 'حرص المشايخ على تعزيز التعاون والأخوّة في المجتمع، دون صاحب سلطان.', fr: 'Les cheikhs veillèrent à renforcer l’entraide et la fraternité, sans détenteur de pouvoir.', en: 'The sheikhs worked to strengthen cooperation and brotherhood, with no holder of authority.' },
        },
      ],
    },

    // 18 — Completion
    {
      kind: 'completion',
      id: 'completion',
      keyTakeaway: {
        ar: 'الحلّ الذي دبّره المشايخ دون الإمامة هو نظام الحلقة: التربية والتعليم سبيلًا لتبليغ أمانة الدين وحفظ المجتمع دون صاحب سلطان. بدأ في جربة مع أبي مسور وابنه أبي زكرياء فصيل، ونظّمه الشيخ أبو عبد الله محمد بن بكر الفرسطائي بأوّل حلقةٍ سنة 409 هـ.',
        fr: 'La solution trouvée par les cheikhs sans imamat fut le système de la ḥalqa : l’éducation et l’enseignement pour transmettre le dépôt de la religion et préserver la société, sans détenteur de pouvoir. Né à Djerba avec Abū Miswar et son fils Abū Zakariyyā’ Faṣīl, il fut organisé par le cheikh Abū ‘Abd Allāh Muḥammad ibn Bakr al-Farsṭā’ī, avec une première ḥalqa en 409 H.',
        en: 'The solution the sheikhs devised without an imamate was the ḥalqa system: upbringing and education to pass on the trust of the religion and keep society safe, with no holder of authority. It began in Djerba with Abu Miswar and his son Abu Zakariya Fasil, and was organised by Sheikh Abu ‘Abd Allah Muhammad ibn Bakr al-Farsta’i, with the first ḥalqa in 409 AH.',
      },
      learned: [
        {
          ar: 'بعد الرستميين انعزلت القرى والقبائل، وفي القرن الرابع ساءت الأحوال فطلب الناس الإمامة ابتعادًا عن الجور.',
          fr: 'Après les Rustamides, villages et tribus s’isolèrent ; au IVe siècle, les temps devinrent durs et les gens réclamèrent un imamat pour fuir l’injustice.',
          en: 'After the Rustamids, villages and tribes became isolated; in the 4th century times grew hard and people asked for an imamate to escape injustice.',
        },
        {
          ar: 'رأى أبو القاسم الحامي وأبو خزر ترك الحكم لمن يطلبه، وترسّخ ذلك بعد موقعة بغاي سنة 358 هـ.',
          fr: 'Abū al-Qāsim al-Ḥāmī et Abū Khazar jugèrent sage de laisser le pouvoir à qui le cherchait ; cela s’enracina après Baghāy, en 358 H.',
          en: 'Abu al-Qasim al-Hami and Abu Khazar thought it wise to leave rule to those who sought it; this took root after Baghay in 358 AH.',
        },
        {
          ar: 'في جربة بنى أبو مسور مدرسةً ومسجدًا في بني يراسن، وأتمّ ابنه أبو زكرياء فصيل مسيرته وضمن مصاريف الطلبة.',
          fr: 'À Djerba, Abū Miswar bâtit une école et une mosquée à Banī Yarāsan ; son fils Abū Zakariyyā’ Faṣīl poursuivit son œuvre et paya les frais des élèves.',
          en: 'In Djerba, Abu Miswar built a school and a mosque in Bani Yarasan; his son Abu Zakariya Fasil carried on his work and paid the students’ expenses.',
        },
        {
          ar: 'أرسل أبو زكرياء وفدًا إلى الشيخ أبي عبد الله في تقيوس، فقبل بعد إلحاحٍ ومهلة أربعة أشهر، ووضع نظام التفرّغ وشروط الالتحاق.',
          fr: 'Abū Zakariyyā’ envoya une délégation au cheikh Abū ‘Abd Allāh à Taqyūs ; il accepta après insistance et quatre mois de délai, puis établit le tafarrugh et ses conditions.',
          en: 'Abu Zakariya sent a delegation to Sheikh Abu ‘Abd Allah in Taqyus; he accepted after insistence and four months’ delay, then set up tafarrugh and its conditions.',
        },
        {
          ar: 'عُقدت أوّل حلقةٍ متنقّلة في غارٍ بتين إسلي بوادي ريغ سنة 409 هـ، وتنقّل الشيخ بين نفوسة وجربة ووارجلان، وانضمّ إليه أعيان مزاب.',
          fr: 'La première ḥalqa itinérante se tint dans une grotte de Tīn Islī (oued Righ) en 409 H ; le cheikh circula entre Nafūsa, Djerba et Ouargla, et les notables du Mzab le rejoignirent.',
          en: 'The first travelling ḥalqa was held in a cave at Tin Isli (Wadi Righ) in 409 AH; the sheikh moved between Nafusa, Djerba and Warjlan, and the notables of Mzab joined him.',
        },
      ],
    },
  ],
}
