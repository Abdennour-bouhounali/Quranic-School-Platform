import type { Lesson } from '../../types'

// Source: Other ressources/Ibadite_History_S6.pdf, pages 1–28. The curriculum lesson «نظام حلقة العزابة» covers two decks:
//   Pages 1–14  «تأسيس نظام الحلقة»: p.2 الإشكالية، p.3 مدرسة حلقة العزابة، p.5 المنهج التعليمي + بطاقة الشيخ، p.7 البرنامج اليومي،
//               p.9 أطوار الدراسة + مخطّط الحلقة التعليمية، p.11 الملخّص، p.13 نشاط (its three exercises are activities here).
//   Pages 15–28 «تنظيم حلقة العزابة»: p.16 الإشكالية، p.17 شروط الانضمام، p.19 تطوّر النظام، p.21 تكوين الأعضاء + مخطّط الحلقة الاجتماعية،
//               p.23 منزلة نظام الحلقة، p.25 الملخّص، p.27 خريطة ذهنية.
// Corrections and readings:
//   • p.5 title «المنبح التعليمي» → المنهج التعليمي.
//   • p.19 says the sheikhs noticed the problem "in the 10th century" but dates ‘Ammī Sa‘īd to the 9th: he lived across the two,
//     so the lesson says «بين القرنين التاسع والعاشر».
//   • p.4 (English) "celibate devotee" is not what the Arabic says: العزّابيّ is one who turns away from worldly distractions.
//   • p.17 speaks of eleven qualities without listing them all; the lesson never claims to give the full list.
// The slides' picture of a mill is captioned «الأوقاف على حلقة العزابة وطلبتها».
// No human figure is illustrated.

const IMG = '/images/lessons/halqat-azzaba'

export const halqatAzzaba: Lesson = {
  id: 'history-ibadi-g3-s2-l1',
  gradeId: 'history-ibadi-g3',
  moduleId: 'history-ibadi-g3',
  semesterId: 'history-ibadi-g3-s2',
  order: 1,
  status: 'published',
  estimatedMinutes: 50,
  cover: `${IMG}/hero.png`,
  coverAlt: {
    ar: 'قاعةٌ بيضاء بسيطة فيها حُصرٌ مستديرة مصفوفة في حلقة حول مصباحٍ مضيء',
    fr: 'Une salle blanche et simple, des nattes rondes disposées en cercle autour d’une lampe allumée',
    en: 'A simple white hall with round mats set in a circle around a glowing lamp',
  },
  title: { ar: 'نظام حلقة العزابة', fr: 'Le système de la ḥalqa des ‘Azzāba', en: 'The ḥalqa system of the ‘Azzāba' },
  description: {
    ar: 'مدرسةٌ تتنقّل، وطلبةٌ يديرون شؤونهم بأنفسهم، واثنا عشر عضوًا يرعون مجتمعًا كاملًا دون إمام. ادخل الحلقة واكتشف نظامها!',
    fr: 'Une école qui voyage, des élèves qui se gèrent eux-mêmes, douze membres qui veillent sur toute une société sans imam. Entre dans la ḥalqa et découvre son organisation !',
    en: 'A school that travels, students who run their own affairs, and twelve members caring for a whole society without an imam. Step into the ḥalqa and discover how it works!',
  },

  sections: [
    // 01 — Hero (pages 2 and 16)
    {
      kind: 'hero',
      id: 'hero',
      image: `${IMG}/hero.png`,
      imageAlt: {
        ar: 'قاعةٌ بيضاء بسيطة فيها حُصرٌ مستديرة مصفوفة في حلقة حول مصباحٍ مضيء',
        fr: 'Une salle blanche et simple, des nattes rondes disposées en cercle autour d’une lampe allumée',
        en: 'A simple white hall with round mats set in a circle around a glowing lamp',
      },
      title: { ar: 'إشكالية الدرس', fr: 'La question du cours', en: 'The lesson’s question' },
      question: { ar: 'كيف رتّب الشيخ أبو عبد الله مدرسته؟ وكيف يضمن المجتمع وحدته وأخلاقه دون إمام؟', fr: 'Comment le cheikh Abū ‘Abd Allāh organisa-t-il son école ? Et comment une société garde-t-elle son unité et sa morale sans imam ?', en: 'How did Sheikh Abu ‘Abd Allah organise his school? And how can a society keep its unity and morals without an imam?' },
      intro: {
        ar: 'عمل الشيخ أبو عبد الله على إنشاء مدرسةٍ علمية كما فعل الإمام أبو عبيدة، يتخرّج منها الطلبة الذين يديرون أرياف بلاد المغرب وقراها ويُصلحون أحوالها. فلصلاح المجتمع لا بدّ من جيلٍ صالح، ينشأ على تربيةٍ علميةٍ عملية تقوّيها القيم.',
        fr: 'Comme l’imam Abū ‘Ubayda, le cheikh Abū ‘Abd Allāh voulut fonder une école savante, d’où sortiraient des élèves capables d’administrer les campagnes et les villages du Maghreb et d’améliorer leur sort. Pour une société saine, il faut une génération vertueuse, formée par un savoir pratique que renforcent les valeurs.',
        en: 'Like Imam Abu ‘Ubayda, Sheikh Abu ‘Abd Allah worked to create a school of learning whose students would run the countryside and villages of the Maghreb and improve their condition. A sound society needs an upright generation, raised on practical learning strengthened by values.',
      },
    },

    // 02 — Missions
    {
      kind: 'missions',
      id: 'missions',
      title: { ar: 'خمس مهمّات', fr: 'Cinq missions', en: 'Five missions' },
      intro: { ar: 'اضغط على أيّ سؤال لتنتقل إلى محطّته في الدرس.', fr: 'Touche une question pour aller à l’étape qui y répond.', en: 'Tap any question to jump to the step that answers it.' },
      missions: [
        { id: 'm1', target: 'reading-school', question: { ar: 'من هو العزّابيّ؟', fr: 'Qui est le ‘azzābī ?', en: 'Who is the ‘azzābī?' }, teaser: { ar: 'اسمٌ له معنى.', fr: 'Un nom plein de sens.', en: 'A name with a meaning.' } },
        { id: 'm2', target: 'reading-day', question: { ar: 'كيف كان يوم الطالب؟', fr: 'À quoi ressemblait la journée de l’élève ?', en: 'What was a student’s day like?' }, teaser: { ar: 'يبدأ قبل الفجر!', fr: 'Elle commence avant l’aube !', en: 'It starts before dawn!' } },
        { id: 'm3', target: 'reading-conditions', question: { ar: 'هل يستطيع أيّ أحدٍ أن ينضمّ؟', fr: 'N’importe qui peut-il entrer ?', en: 'Could anyone join?' }, teaser: { ar: 'إحدى عشرة خصلة…', fr: 'Onze qualités…', en: 'Eleven qualities…' } },
        { id: 'm4', target: 'reading-growth', question: { ar: 'كيف خرجت الحلقة من الغار إلى المجتمع؟', fr: 'Comment la ḥalqa passa-t-elle de la grotte à la société ?', en: 'How did the ḥalqa move from the cave into society?' }, teaser: { ar: 'رحلةٌ دامت قرونًا.', fr: 'Un voyage de plusieurs siècles.', en: 'A journey of centuries.' } },
        { id: 'm5', target: 'reading-status', question: { ar: 'هل شيخ الحلقة إمام؟', fr: 'Le cheikh de la ḥalqa est-il un imam ?', en: 'Is the ḥalqa’s sheikh an imam?' }, teaser: { ar: 'بمنزلته… لكن بحدود.', fr: 'Presque… mais avec des limites.', en: 'Like one… but within limits.' } },
      ],
    },

    // 03 — Reading: the school (page 3)
    {
      kind: 'reading',
      id: 'reading-school',
      title: { ar: 'اقرأ: مدرسة حلقة العزابة', fr: 'Lis : l’école de la ḥalqa des ‘Azzāba', en: 'Read: the school of the ‘Azzāba ḥalqa' },
      intro: { ar: 'فكرةٌ جديدة: ليأتِ العلم إلى الناس!', fr: 'Une idée neuve : que le savoir aille vers les gens !', en: 'A new idea: let knowledge travel to the people!' },
      image: `${IMG}/camp.png`,
      imageAlt: { ar: 'خيامٌ حول نارٍ في وادٍ صخريّ عند الفجر، وجِمالٌ تحمل الكتب', fr: 'Des tentes autour d’un feu dans une vallée rocheuse à l’aube, des chameaux chargés de livres', en: 'Tents around a fire in a rocky valley at dawn, camels loaded with books' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'نظامٌ دون سياسة', fr: 'Un système sans politique', en: 'A system without politics' },
          text: {
            ar: 'فكّر الشيخ أبو عبد الله محمد بن بكر في نظامٍ تعليميّ يجمع بين نشر العلم والفضيلة، مع الانقياد المعنويّ والإصلاح الاجتماعيّ، دون مرتبة السياسة والظهور؛ بحيث يهتمّ المجتمع بخاصّة نفسه، ابتداءً بالناس والطلبة.',
            fr: 'Le cheikh Abū ‘Abd Allāh Muḥammad ibn Bakr imagina un système d’enseignement qui unit la diffusion du savoir et de la vertu, l’adhésion morale et la réforme de la société, sans fonction politique ni recherche d’apparence : la société s’occuperait d’elle-même, à commencer par les gens et les élèves.',
            en: 'Sheikh Abu ‘Abd Allah Muhammad ibn Bakr thought of a teaching system that joined spreading knowledge and virtue with moral guidance and social reform, without political office or show: society would look after itself, beginning with the people and the students.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'في أيدي العلماء', fr: 'Entre les mains des savants', en: 'In the hands of scholars' },
          text: {
            ar: 'وجعل ذلك في أيدي العلماء والمشايخ الذين تجتمع فيهم القدرة على ضبط طلبة العلم، مع القدوة الحسنة لعامّة الناس على السواء. ورأى أن يتحرّكوا بالحلقات نحو الجهات البعيدة، لتستفيد الناس وتعمل بما تتعلّم.',
            fr: 'Il confia cette tâche aux savants et aux cheikhs capables à la fois d’encadrer les élèves et d’être un bon exemple pour tous. Il voulut qu’ils mènent leurs cercles vers les régions lointaines, pour que les gens en profitent et mettent en pratique ce qu’ils apprennent.',
            en: 'He placed this in the hands of scholars and sheikhs able both to guide students and to set a good example for everyone. He wanted them to take the circles to distant regions, so that people would benefit and act on what they learned.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'من حلقةٍ ثابتة إلى حلقةٍ مرتحلة', fr: 'Du cercle fixe au cercle itinérant', en: 'From fixed circle to travelling circle' },
          text: {
            ar: 'كانت حلقات العلم قبل القرن الخامس تُعقد في دور العلماء وفي المساجد، يتحلّق حولها الطلبة والراغبون في التعلّم. حتّى نظّم الشيخ، رحمه الله، حلقات العلم المرتحلة، ووضع لها قواعد وأسسًا وآدابًا للانتساب إليها.',
            fr: 'Avant le Ve siècle de l’Hégire, les cercles se tenaient chez les savants et dans les mosquées, où se rassemblaient élèves et curieux. Puis le cheikh (qu’Allah lui fasse miséricorde) organisa les cercles itinérants et fixa des règles, des bases et des usages pour y entrer.',
            en: 'Before the 5th century AH, study circles were held in scholars’ homes and in mosques, where students and keen learners gathered. Then the sheikh, may God have mercy on him, organised the travelling circles and set rules, foundations and manners for joining them.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'العزّابيّ', fr: 'Le ‘azzābī', en: 'The ‘azzābī' },
          text: {
            ar: 'وجعل همّها التفرّغ للتفقّه في الدين وتعلّمه والعمل به، وعدم الاشتغال بالدنيا ومتاعها، والعزوف عن الأهل وكلّ الملهيات في سبيل طلب العلم. فسمّى كلّ منتسبٍ إليها «العزّابيّ»، ليواصل بذلك مشوار شيوخه، وخصوصًا الشيخين أبي نوح وأبي زكرياء فصيل. وخصّه بعلاماتٍ تميّزه من بين العامّة.',
            fr: 'Leur souci : se consacrer entièrement à comprendre la religion, l’apprendre et la pratiquer, en se détachant des biens de ce monde, de la famille et de toutes les distractions pour chercher le savoir. Il appela chaque membre « ‘azzābī », pour poursuivre le chemin de ses maîtres, surtout Abū Nūḥ et Abū Zakariyyā’ Faṣīl, et lui donna des signes qui le distinguent des autres.',
            en: 'Their concern was to devote themselves fully to understanding, learning and living the religion, leaving aside worldly goods, family ties and every distraction in the search for knowledge. He called each member an “‘azzābī”, continuing the path of his teachers, especially Abu Nuh and Abu Zakariya Fasil, and gave him marks that set him apart from other people.',
          },
        },
      ],
    },

    // 04 — Swipe: before / with the system (pages 3 and 5)
    {
      kind: 'swipe',
      id: 'before-after',
      title: { ar: 'قبل النظام أم بعده؟', fr: 'Avant ou avec le système ?', en: 'Before the system or with it?' },
      intro: { ar: 'اسحب كلّ بطاقة: حلقات ما قبل القرن الخامس، أم حلقة الشيخ أبي عبد الله؟', fr: 'Glisse chaque carte : les cercles d’avant le Ve siècle, ou la ḥalqa du cheikh Abū ‘Abd Allāh ?', en: 'Swipe each card: circles before the 5th century, or Sheikh Abu ‘Abd Allah’s ḥalqa?' },
      left: { label: { ar: 'قبل القرن الخامس', fr: 'Avant le Ve siècle', en: 'Before the 5th century' }, tag: { ar: 'قبل', fr: 'Avant', en: 'Before' } },
      right: { label: { ar: 'حلقة الشيخ أبي عبد الله', fr: 'La ḥalqa d’Abū ‘Abd Allāh', en: 'Abu ‘Abd Allah’s ḥalqa' }, tag: { ar: 'النظام', fr: 'Système', en: 'System' } },
      cards: [
        { id: 'c1', side: 'left', who: { ar: 'المكان', fr: 'Le lieu', en: 'The place' }, deed: { ar: 'في دور العلماء', fr: 'Chez les savants', en: 'In scholars’ homes' }, explanation: { ar: 'كانت تُعقد في دور العلماء وفي المساجد.', fr: 'Ils se tenaient chez les savants et dans les mosquées.', en: 'They were held in scholars’ homes and in mosques.' } },
        { id: 'c2', side: 'right', who: { ar: 'الحركة', fr: 'Le mouvement', en: 'Movement' }, deed: { ar: 'ترتحل إلى الجهات البعيدة', fr: 'Voyage vers les régions lointaines', en: 'Travels to distant regions' }, explanation: { ar: 'نظّم الشيخ الحلقات المرتحلة ليستفيد الناس.', fr: 'Le cheikh organisa des cercles itinérants pour tous.', en: 'The sheikh organised travelling circles so people would benefit.' } },
        { id: 'c3', side: 'right', who: { ar: 'الانتساب', fr: 'L’entrée', en: 'Joining' }, deed: { ar: 'له قواعد وآداب', fr: 'Avec des règles et des usages', en: 'Has rules and manners' }, explanation: { ar: 'وضع لها قواعد وأسسًا وآدابًا للانتساب.', fr: 'Il fixa des règles, des bases et des usages.', en: 'He set rules, foundations and manners for joining.' } },
        { id: 'c4', side: 'left', who: { ar: 'الحضور', fr: 'Les présents', en: 'Who attends' }, deed: { ar: 'كلّ راغبٍ يتحلّق حول العالِم', fr: 'Tout curieux s’assied autour du savant', en: 'Anyone keen sits around the scholar' }, explanation: { ar: 'يتحلّق حولها الطلبة والراغبون في التعلّم.', fr: 'Élèves et curieux se rassemblaient autour.', en: 'Students and keen learners gathered around.' } },
        { id: 'c5', side: 'right', who: { ar: 'العضو', fr: 'Le membre', en: 'The member' }, deed: { ar: 'يُسمّى العزّابيّ وله علامات', fr: 'S’appelle ‘azzābī et porte des signes', en: 'Is called ‘azzābī and bears marks' }, explanation: { ar: 'علاماتٌ تميّزه من بين العامّة.', fr: 'Des signes qui le distinguent des autres.', en: 'Marks that set him apart from others.' } },
      ],
    },

    // 05 — Reading: the sheikh's card (page 5)
    {
      kind: 'reading',
      id: 'reading-sheikh',
      title: { ar: 'اقرأ: بطاقة الشيخ', fr: 'Lis : la fiche du cheikh', en: 'Read: the sheikh’s card' },
      intro: { ar: 'من هو الشيخ أبو عبد الله محمد بن بكر الفرسطائي؟', fr: 'Qui est le cheikh Abū ‘Abd Allāh Muḥammad ibn Bakr al-Farsṭā’ī ?', en: 'Who is Sheikh Abu ‘Abd Allah Muhammad ibn Bakr al-Farsta’i?' },
      image: `${IMG}/tablets.png`,
      imageAlt: { ar: 'ألواحٌ خشبية مسنودة إلى جدار، ودواةٌ وقلمٌ على حصيرٍ مستدير', fr: 'Des planchettes de bois contre un mur, un encrier et un calame sur une natte ronde', en: 'Wooden slates leaning on a wall, an inkwell and pen on a round mat' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'مولده وتعلّمه', fr: 'Naissance et études', en: 'Birth and studies' },
          text: {
            ar: 'وُلد نحو سنة 350 هـ في مدينة فرسطاء بجبل نفوسة، وفيها بدأ تعلّمه. ثمّ تنقّل في المراحل المتوسّطة والعليا بين جبل نفوسة وجربة والجريد ووادي أريغ.',
            fr: 'Né vers 350 H à Farsṭā’, dans le djebel Nafūsa, il y fit ses premières études. Puis il poursuivit entre le djebel Nafūsa, Djerba, le Jérid et l’oued Righ.',
            en: 'He was born around 350 AH in the town of Farsta’ in the Nafusa Mountain, where he began his studies. For the middle and higher stages he moved between the Nafusa Mountain, Djerba, al-Jarid and Wadi Righ.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'مشايخه', fr: 'Ses maîtres', en: 'His teachers' },
          text: {
            ar: 'أبو زكرياء فصيل بن أبي مسور في جربة، وأبو نوح سعيد بن زنغيل في الحامّة، وأبو عمران موسى بن زكريا في تجديت.',
            fr: 'Abū Zakariyyā’ Faṣīl ibn Abī Miswar à Djerba, Abū Nūḥ Sa‘īd ibn Zanghīl à al-Ḥāmma, et Abū ‘Imrān Mūsā ibn Zakariyyā à Tajdīt.',
            en: 'Abu Zakariya Fasil ibn Abi Miswar in Djerba, Abu Nuh Sa‘id ibn Zanghil in al-Hamma, and Abu ‘Imran Musa ibn Zakariya in Tajdit.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'خصاله', fr: 'Ses qualités', en: 'His qualities' },
          text: {
            ar: 'النزاهة والعفّة والبساطة، والاهتمام بتكوين جيلٍ مسلم، وإعداد الدعاة والقادة، ورعاية المجتمع والمشاركة في الأعباء، وتبادل الاتّصالات والزيارات.',
            fr: 'Intégrité, retenue et simplicité ; le souci de former une génération musulmane, de préparer prédicateurs et dirigeants, de veiller sur la société et d’en partager les charges, d’échanger contacts et visites.',
            en: 'Integrity, restraint and simplicity; care for raising a Muslim generation, preparing callers and leaders, looking after society and sharing its burdens, and exchanging contacts and visits.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'أثره ووفاته', fr: 'Son œuvre et sa mort', en: 'His legacy and death' },
          text: {
            ar: 'هو صاحب نظام الحلقة الذي يسير على نهجه أهل الاستقامة الإباضية في مزاب ووارجلان. وتوفّي بتين إسلي سنة 440 هـ، رحمه الله.',
            fr: 'Il est l’auteur du système de la ḥalqa, que suivent les Ibadites du Mzab et de Ouargla. Il mourut à Tīn Islī en 440 H (qu’Allah lui fasse miséricorde).',
            en: 'He is the founder of the ḥalqa system, whose path the Ibadi people of uprightness follow in Mzab and Warjlan. He died in Tin Isli in 440 AH, may God have mercy on him.',
          },
        },
      ],
    },

    // 06 — Quiz: the sheikh's card (page 5)
    {
      kind: 'quiz',
      id: 'sheikh-quiz',
      title: { ar: 'هل عرفت الشيخ؟', fr: 'Connais-tu le cheikh ?', en: 'Do you know the sheikh?' },
      intro: { ar: 'ثلاثة أسئلة عن البطاقة التي قرأتها.', fr: 'Trois questions sur la fiche que tu viens de lire.', en: 'Three questions about the card you just read.' },
      questions: [
        {
          id: 'qs-teachers', type: 'matching',
          question: { ar: 'صِل كلّ شيخٍ بالمكان الذي علّم فيه', fr: 'Relie chaque maître au lieu où il enseignait', en: 'Match each teacher to where he taught' },
          pairs: [
            { id: 't1', left: { ar: 'أبو زكرياء فصيل', fr: 'Abū Zakariyyā’ Faṣīl', en: 'Abu Zakariya Fasil' }, right: { ar: 'جربة', fr: 'Djerba', en: 'Djerba' } },
            { id: 't2', left: { ar: 'أبو نوح سعيد بن زنغيل', fr: 'Abū Nūḥ Sa‘īd ibn Zanghīl', en: 'Abu Nuh Sa‘id ibn Zanghil' }, right: { ar: 'الحامّة', fr: 'Al-Ḥāmma', en: 'Al-Hamma' } },
            { id: 't3', left: { ar: 'أبو عمران موسى بن زكريا', fr: 'Abū ‘Imrān Mūsā ibn Zakariyyā', en: 'Abu ‘Imran Musa ibn Zakariya' }, right: { ar: 'تجديت', fr: 'Tajdīt', en: 'Tajdit' } },
          ],
          explanation: { ar: 'تنقّل الشيخ بين مشايخه: جربة، ثمّ الحامّة وتجديت.', fr: 'Le cheikh alla d’un maître à l’autre : Djerba, al-Ḥāmma, Tajdīt.', en: 'The sheikh moved between teachers: Djerba, al-Hamma, Tajdit.' },
        },
        {
          id: 'qs-birth', type: 'mcq',
          question: { ar: 'أين وُلد الشيخ أبو عبد الله محمد بن بكر؟', fr: 'Où naquit le cheikh Abū ‘Abd Allāh Muḥammad ibn Bakr ?', en: 'Where was Sheikh Abu ‘Abd Allah Muhammad ibn Bakr born?' },
          options: [
            { id: 'a', label: { ar: 'فرسطاء بجبل نفوسة', fr: 'Farsṭā’, djebel Nafūsa', en: 'Farsta’, Nafusa Mountain' } },
            { id: 'b', label: { ar: 'تقرت', fr: 'Touggourt', en: 'Tuggurt' } },
            { id: 'c', label: { ar: 'البصرة', fr: 'Bassora', en: 'Basra' } },
          ],
          correctId: 'a',
          explanation: { ar: 'لذلك يُسمّى «الفرسطائي».', fr: 'D’où son nom : « al-Farsṭā’ī ».', en: 'That is why he is called “al-Farsta’i”.' },
        },
        {
          id: 'qs-death', type: 'truefalse',
          question: { ar: 'توفّي الشيخ أبو عبد الله بتين إسلي سنة 440 هـ.', fr: 'Le cheikh Abū ‘Abd Allāh mourut à Tīn Islī en 440 H.', en: 'Sheikh Abu ‘Abd Allah died in Tin Isli in 440 AH.' },
          answer: true,
          explanation: { ar: 'نعم، وهناك كان قد عقد أوّل حلقة.', fr: 'Oui, là même où il avait tenu la première ḥalqa.', en: 'Yes, the very place where he had held the first ḥalqa.' },
        },
      ],
    },

    // 07 — Reading: the method (pages 5 and 11)
    {
      kind: 'reading',
      id: 'reading-method',
      title: { ar: 'اقرأ: المنهج التعليمي للحلقة', fr: 'Lis : la méthode d’enseignement', en: 'Read: the ḥalqa’s teaching method' },
      intro: { ar: 'مدرسةٌ وبيتٌ ومسجد… في مكانٍ واحد.', fr: 'Une école, une maison, une mosquée… en un seul lieu.', en: 'A school, a home, a mosque… all in one place.' },
      image: `${IMG}/school.png`,
      imageAlt: { ar: 'فناء مدرسةٍ طينية فيه بئرٌ ونخلتان وجرارٌ ورفّ كتب', fr: 'La cour d’une école de terre, avec un puits, deux palmiers, des jarres et une étagère de livres', en: 'The courtyard of a mud-brick school with a well, two palms, jars and a bookshelf' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'نظامٌ داخليّ بديع', fr: 'Un bel internat', en: 'A fine boarding system' },
          text: {
            ar: 'نظام الحلقة نظامٌ متكامل، جمع بين التعليم وشتّى مناحي الحياة اليومية للطالب، في نظامٍ داخليٍّ بديع يعتمد التربية العملية، والرحلات المدرسية، واشتراك الطلبة في إدارة المدرسة.',
            fr: 'Le système de la ḥalqa est complet : il unit l’enseignement et toute la vie quotidienne de l’élève, dans un remarquable internat fondé sur l’éducation pratique, les voyages scolaires et la participation des élèves à la gestion de l’école.',
            en: 'The ḥalqa was a complete system joining teaching with every side of the student’s daily life, in a remarkable boarding system built on practical education, school journeys, and students sharing in running the school.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'تسيح في ملك الله', fr: 'Parcourir la terre de Dieu', en: 'Roaming God’s earth' },
          text: {
            ar: 'ويُحرص فيها حتّى على توحيد اللباس. وجعل الشيخ الحلقات معاهد داخليةً متنقّلة، تتكوّن وهي تسيح في ملك الله، وتكفي معيشتها بيدها.',
            fr: 'On y veillait même à porter la même tenue. Le cheikh fit des cercles des instituts itinérants, qui se forment en parcourant la terre de Dieu et gagnent leur vie de leurs propres mains.',
            en: 'Care was taken even to wear the same clothing. The sheikh made the circles into travelling boarding institutes, learning as they roamed God’s earth and earning their living with their own hands.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'العرفاء', fr: 'Les ‘urafā’', en: 'The ‘urafā’' },
          text: {
            ar: 'ورأى أنّ الطالب يلزم أماكن الدراسة كافّة أوقاته، فيجمع بين الدراسة والسكن والعبادة. وأسند للطلبة وظائف، وكوّن منهم «عرفاء» يدرّبهم على تحمّل المسؤولية، فيلتزمون بآدابٍ عالية ينالون بها احترام غيرهم، ويخفّفون عن الشيخ أعباءً كثيرة لا يستطيع القيام بها وحده.',
            fr: 'L’élève restait en permanence sur le lieu d’étude, réunissant étude, logement et adoration. Le cheikh confia des tâches aux élèves et forma parmi eux des ‘urafā’ (responsables), pour les exercer à la responsabilité : par leur belle conduite ils gagnaient le respect, et ils allégeaient les nombreuses charges que le cheikh ne pouvait porter seul.',
            en: 'He held that the student should stay at the place of study all the time, combining study, lodging and worship. He gave students duties and formed some of them into ‘urafā’ (supervisors), training them in responsibility: through their high manners they won others’ respect, and they eased many burdens the sheikh could not carry alone.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'أهداف الحلقة', fr: 'Les buts de la ḥalqa', en: 'The ḥalqa’s aims' },
          text: {
            ar: 'نشر العلم والفضيلة والتربية الخُلُقية، وإحياء مبدأ الأمر بالمعروف والنهي عن المنكر، ورعاية المجتمع وصيانته بتربية نشئه تربيةً صالحة.',
            fr: 'Répandre le savoir, la vertu et l’éducation morale ; faire revivre le principe d’ordonner le bien et d’interdire le mal ; protéger la société en éduquant bien sa jeunesse.',
            en: 'Spreading knowledge, virtue and moral education; reviving the principle of enjoining good and forbidding evil; and caring for society by raising its young well.',
          },
        },
      ],
    },

    // 08 — Balance: textbook exercise 1 (page 13)
    {
      kind: 'balance',
      id: 'skills-balance',
      title: { ar: 'تكوينٌ تعليميّ أم مهارةٌ حياتية؟', fr: 'Formation ou compétence de vie ?', en: 'Schooling or life skill?' },
      intro: { ar: 'نشاط الكتاب: ضع كلّ عنصرٍ في كفّته الصحيحة.', fr: 'Exercice du manuel : pose chaque élément sur le bon plateau.', en: 'Textbook exercise: place each item on the right pan.' },
      left: { ar: 'تكوينٌ تعليميّ', fr: 'Formation scolaire', en: 'Schooling' },
      right: { ar: 'مهاراتٌ حياتية', fr: 'Compétences de vie', en: 'Life skills' },
      weights: [
        { id: 'w1', side: 'right', text: { ar: 'الرحلات', fr: 'Les voyages', en: 'Journeys' }, explanation: { ar: 'يتعلّم فيها الطالب الاعتماد على نفسه.', fr: 'L’élève y apprend l’autonomie.', en: 'They teach the student self-reliance.' } },
        { id: 'w2', side: 'left', text: { ar: 'دراسة الفقه', fr: 'L’étude du fiqh', en: 'Studying fiqh' }, explanation: { ar: 'الفقه علمٌ يُدرَس في الحلقة.', fr: 'Le fiqh est une science enseignée dans la ḥalqa.', en: 'Fiqh is a subject taught in the ḥalqa.' } },
        { id: 'w3', side: 'right', text: { ar: 'إدارة المدرسة', fr: 'La gestion de l’école', en: 'Running the school' }, explanation: { ar: 'يشترك الطلبة في الإدارة فيتدرّبون على المسؤولية.', fr: 'Les élèves y participent et s’exercent à la responsabilité.', en: 'Students share in it and practise responsibility.' } },
        { id: 'w4', side: 'left', text: { ar: 'البحث في المسائل', fr: 'La recherche sur des questions', en: 'Researching questions' }, explanation: { ar: 'هو من عمل الطور الثالث في الدراسة.', fr: 'C’est le travail du troisième niveau d’étude.', en: 'It belongs to the third stage of study.' } },
        { id: 'w5', side: 'right', text: { ar: 'السياحة في ملك الله', fr: 'Parcourir la terre de Dieu', en: 'Roaming God’s earth' }, explanation: { ar: 'الحلقة متنقّلةٌ تكفي معيشتها بيدها.', fr: 'La ḥalqa voyage et gagne sa vie de ses mains.', en: 'The ḥalqa travels and earns its own living.' } },
        { id: 'w6', side: 'left', text: { ar: 'طلب العلم', fr: 'La quête du savoir', en: 'Seeking knowledge' }, explanation: { ar: 'هو الغاية التي تفرّغ لها العزّابيّ.', fr: 'C’est le but auquel se consacre le ‘azzābī.', en: 'It is what the ‘azzābī devotes himself to.' } },
        { id: 'w7', side: 'right', text: { ar: 'الآداب العالية', fr: 'Les belles manières', en: 'High manners' }, explanation: { ar: 'بها ينال الطالب احترام غيره.', fr: 'Elles valent à l’élève le respect des autres.', en: 'Through them the student earns others’ respect.' } },
      ],
    },

    // 09 — Reading: the daily programme (page 7)
    {
      kind: 'reading',
      id: 'reading-day',
      title: { ar: 'اقرأ: البرنامج اليوميّ', fr: 'Lis : le programme de la journée', en: 'Read: the daily programme' },
      intro: { ar: 'عِش يومًا كاملًا مع طلبة الحلقة.', fr: 'Vis une journée entière avec les élèves de la ḥalqa.', en: 'Live a full day with the ḥalqa’s students.' },
      image: `${IMG}/tablets.png`,
      imageAlt: { ar: 'ألواحٌ خشبية مسنودة إلى جدار، ودواةٌ وقلمٌ على حصيرٍ مستدير', fr: 'Des planchettes de bois contre un mur, un encrier et un calame sur une natte ronde', en: 'Wooden slates leaning on a wall, an inkwell and pen on a round mat' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'قبل الشروق', fr: 'Avant le lever du soleil', en: 'Before sunrise' },
          text: {
            ar: 'في الثلث الأخير من الليل: استفتاح القرآن، ويُخيَّر الطلبة بين قراءة القرآن أو المطالعة. ومن بعد الفجر إلى الشروق: قراءة القرآن وختمه.',
            fr: 'Au dernier tiers de la nuit : ouverture par le Coran ; les élèves choisissent entre réciter et lire. Après l’aube et jusqu’au lever du soleil : récitation et clôture du Coran.',
            en: 'In the last third of the night: opening with the Qur’an, and students choose between reciting and reading. From after dawn until sunrise: reciting and completing the Qur’an.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'بعد الضحى', fr: 'Dans la matinée', en: 'Mid-morning' },
          text: {
            ar: 'كتابة الألواح، ثمّ الإملاء بعد الحفظ، فتفقّد الألواح، ثمّ يأتي وقت الطعام.',
            fr: 'Écriture sur les planchettes, puis dictée après la mémorisation, vérification des planchettes, et enfin le repas.',
            en: 'Writing on the slates, then dictation after memorising, then checking the slates, and then it is time to eat.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'بعد الظهر', fr: 'L’après-midi', en: 'Afternoon' },
          text: {
            ar: 'بين الظهر والعصر: القيلولة، ثمّ قراءة اللوح. أمّا بين الجمعة والعصر فقراءة المواعظ.',
            fr: 'Entre ẓuhr et ‘aṣr : la sieste, puis la lecture de la planchette. Le vendredi, entre la prière et ‘aṣr : lecture d’exhortations.',
            en: 'Between ẓuhr and ‘aṣr: a nap, then reading the slate. On Fridays, between the prayer and ‘aṣr: reading admonitions.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'المساء', fr: 'Le soir', en: 'Evening' },
          text: {
            ar: 'عند المغرب: قراءة القرآن والختمة ثمّ الدعاء. وبعد العشاء: يقرأ التلاميذ المواعظ، ثمّ يقوم الشيخ بالدعاء.',
            fr: 'Au maghrib : récitation du Coran, clôture puis invocation. Après ‘ishā’ : les élèves lisent des exhortations, puis le cheikh fait l’invocation.',
            en: 'At maghrib: reciting the Qur’an, completing it, then supplication. After ‘ishā’: the students read admonitions, then the sheikh makes the supplication.',
          },
        },
      ],
    },

    // 10 — Sorting: the day (page 7)
    {
      kind: 'sorting',
      id: 'day-order',
      title: { ar: 'رتّب يوم الطالب', fr: 'Remets la journée en ordre', en: 'Put the student’s day in order' },
      intro: { ar: 'من الثلث الأخير من الليل إلى ما بعد العشاء.', fr: 'Du dernier tiers de la nuit jusqu’après ‘ishā’.', en: 'From the last third of the night until after ‘ishā’.' },
      items: [
        { id: 'd1', label: { ar: 'استفتاح القرآن في آخر الليل', fr: 'Ouverture par le Coran, en fin de nuit', en: 'Opening with the Qur’an late at night' } },
        { id: 'd2', label: { ar: 'قراءة القرآن وختمه بعد الفجر', fr: 'Récitation et clôture après l’aube', en: 'Reciting and completing after dawn' } },
        { id: 'd3', label: { ar: 'كتابة الألواح والإملاء', fr: 'Écriture des planchettes et dictée', en: 'Writing slates and dictation' } },
        { id: 'd4', label: { ar: 'وقت الطعام', fr: 'Le repas', en: 'Mealtime' } },
        { id: 'd5', label: { ar: 'القيلولة ثمّ قراءة اللوح', fr: 'La sieste, puis la lecture de la planchette', en: 'A nap, then reading the slate' } },
        { id: 'd6', label: { ar: 'الختمة والدعاء عند المغرب', fr: 'Clôture et invocation au maghrib', en: 'Completion and supplication at maghrib' } },
        { id: 'd7', label: { ar: 'مواعظ التلاميذ ودعاء الشيخ', fr: 'Exhortations des élèves et invocation du cheikh', en: 'Students’ admonitions and the sheikh’s supplication' } },
      ],
      explanation: {
        ar: 'آخر الليل، ثمّ بعد الفجر، ثمّ الضحى والألواح فالطعام، ثمّ القيلولة، ثمّ المغرب، ثمّ ما بعد العشاء.',
        fr: 'Fin de nuit, après l’aube, matinée et planchettes, repas, sieste, maghrib, puis après ‘ishā’.',
        en: 'Late night, after dawn, mid-morning and slates, meal, nap, maghrib, then after ‘ishā’.',
      },
    },

    // 11 — Placement: textbook exercise 2 (page 13)
    {
      kind: 'placement',
      id: 'day-placement',
      title: { ar: 'دراسةٌ أم سكنٌ أم عبادة؟', fr: 'Étude, logement ou adoration ?', en: 'Study, lodging or worship?' },
      intro: { ar: 'نشاط الكتاب: صنّف أنشطة الطالب اليومية.', fr: 'Exercice du manuel : classe les activités de l’élève.', en: 'Textbook exercise: sort the student’s daily activities.' },
      slots: [
        { id: 'study', label: { ar: 'الدراسة', fr: 'L’étude', en: 'Study' } },
        { id: 'home', label: { ar: 'السكن', fr: 'Le logement', en: 'Lodging' } },
        { id: 'worship', label: { ar: 'العبادة', fr: 'L’adoration', en: 'Worship' } },
      ],
      cards: [
        { id: 'k1', slotId: 'worship', label: { ar: 'الختمة والدعاء', fr: 'Clôture du Coran et invocation', en: 'Completing the Qur’an and supplication' }, hint: { ar: 'نتقرّب بها إلى الله.', fr: 'On s’y rapproche de Dieu.', en: 'We draw near to God through it.' } },
        { id: 'k2', slotId: 'home', label: { ar: 'الطعام', fr: 'Le repas', en: 'Meals' }, hint: { ar: 'حاجةٌ يومية في المبيت.', fr: 'Un besoin quotidien de l’internat.', en: 'A daily need of boarding life.' } },
        { id: 'k3', slotId: 'study', label: { ar: 'المطالعة', fr: 'La lecture', en: 'Reading' }, hint: { ar: 'نتعلّم بها من الكتب.', fr: 'On apprend dans les livres.', en: 'We learn from books.' } },
        { id: 'k4', slotId: 'home', label: { ar: 'القيلولة', fr: 'La sieste', en: 'The nap' }, hint: { ar: 'راحةٌ بين الظهر والعصر.', fr: 'Un repos entre ẓuhr et ‘aṣr.', en: 'A rest between ẓuhr and ‘aṣr.' } },
        { id: 'k5', slotId: 'home', label: { ar: 'العرفاء', fr: 'Les ‘urafā’', en: 'The ‘urafā’' }, hint: { ar: 'ينظّمون حياة الطلبة معًا.', fr: 'Ils organisent la vie commune des élèves.', en: 'They organise the students’ life together.' } },
        { id: 'k6', slotId: 'worship', label: { ar: 'استفتاح القرآن', fr: 'L’ouverture par le Coran', en: 'Opening with the Qur’an' }, hint: { ar: 'في الثلث الأخير من الليل.', fr: 'Au dernier tiers de la nuit.', en: 'In the last third of the night.' } },
        { id: 'k7', slotId: 'study', label: { ar: 'الفقه في الدين', fr: 'La compréhension de la religion', en: 'Understanding the religion' }, hint: { ar: 'علمٌ يبلغه الطالب في الطور الثالث.', fr: 'Une science du troisième niveau.', en: 'A science of the third stage.' } },
        { id: 'k8', slotId: 'home', label: { ar: 'تخفيف أعباء الشيخ', fr: 'Alléger les charges du cheikh', en: 'Easing the sheikh’s burdens' }, hint: { ar: 'يقوم به العرفاء في الحياة اليومية.', fr: 'Les ‘urafā’ s’en chargent au quotidien.', en: 'The ‘urafā’ do this in daily life.' } },
      ],
    },

    // 12 — Reading: the stages and the educational ḥalqa (page 9)
    {
      kind: 'reading',
      id: 'reading-stages',
      title: { ar: 'اقرأ: أطوار الدراسة', fr: 'Lis : les étapes de l’étude', en: 'Read: the stages of study' },
      intro: { ar: 'ثلاثة أطوار، ثمّ يصير الطالب معلّمًا.', fr: 'Trois étapes, et l’élève devient maître.', en: 'Three stages, and the student becomes a teacher.' },
      image: `${IMG}/olives.png`,
      imageAlt: { ar: 'صفوفٌ من أشجار الزيتون على ضفّتي ساقية، وقريةٌ في الأفق', fr: 'Des rangées d’oliviers le long d’un canal, un village à l’horizon', en: 'Rows of olive trees along a channel, a village on the horizon' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'ثلاثة أطوار', fr: 'Trois étapes', en: 'Three stages' },
          text: {
            ar: 'الطور الأوّل: التلقين والتحفيظ، خاصّةً القرآن الكريم، مع دروس الأخلاق. الطور الثاني: دراسة اللغة العربية لفهم النصوص واستنباط الأحكام. الطور الثالث: التفقّه في الدين والبحث في علوم الشريعة والتعمّق فيها.',
            fr: 'Première étape : répétition et mémorisation, surtout du Coran, avec des leçons de morale. Deuxième : l’étude de l’arabe pour comprendre les textes et en déduire les règles. Troisième : la compréhension approfondie de la religion et la recherche dans les sciences de la charia.',
            en: 'First stage: recitation and memorisation, especially of the Qur’an, with lessons in good character. Second stage: studying Arabic to understand texts and derive rulings. Third stage: understanding the religion in depth and researching the sciences of the sharia.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'بعد التخرّج', fr: 'Après les études', en: 'After graduation' },
          text: {
            ar: 'وبعدها يتخرّج الطالب قادرًا على تسيير الحلقة، والتدريس أو الإفتاء، والتأليف، ويُعدّ من الأعمدة العلمية التي تستند إليها الحلقات في نشر العلم والإصلاح.',
            fr: 'L’élève sort alors capable de diriger la ḥalqa, d’enseigner ou de donner des fatwas, et d’écrire : il devient l’un des piliers savants sur lesquels s’appuient les cercles.',
            en: 'The student then graduates able to run the ḥalqa, to teach or give fatwas, and to write: one of the pillars of learning on which the circles rest in spreading knowledge and reform.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'الآمرون', fr: 'Ceux qui dirigent', en: 'Those who direct' },
          text: {
            ar: 'في الحلقة التعليمية آمرون ومأمورون. فالآمرون: شيخ الحلقة أو نائبه، والعرفاء. من العرفاء من ينفرد بمهمّته: عريف العرفاء، وعريف الختمات والنوم، وعريف الطعام؛ ومنهم من لا ينفرد بها: عرفاء حاملي القرآن، وعرفاء طوائف الطعام.',
            fr: 'La ḥalqa éducative compte ceux qui dirigent et ceux qui suivent. Ceux qui dirigent : le cheikh ou son adjoint, et les ‘urafā’. Certains ont seuls leur charge : le chef des ‘urafā’, le responsable des clôtures et du sommeil, celui des repas. D’autres la partagent : les responsables des porteurs du Coran et ceux des groupes de repas.',
            en: 'The teaching ḥalqa has those who direct and those who follow. Directing: the sheikh or his deputy, and the ‘urafā’. Some hold a duty alone: the head of the ‘urafā’, the supervisor of completions and sleep, the supervisor of food. Others share theirs: supervisors of the Qur’an bearers and of the meal groups.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'المأمورون', fr: 'Ceux qui suivent', en: 'Those who follow' },
          text: {
            ar: 'والمأمورون: طلبة القرآن، وطلبة العلوم (طلبة الأدب وأصحاب الكتب)، والعاجزون: ذوو العاهات ومن يصعب عليهم الفهم. فللجميع مكانٌ في الحلقة!',
            fr: 'Ceux qui suivent : les élèves du Coran, les élèves des sciences (lettres et livres), et ceux qui ont des difficultés : personnes handicapées ou qui comprennent plus lentement. Chacun a sa place dans la ḥalqa !',
            en: 'Those who follow: students of the Qur’an, students of the sciences (literature and books), and those with difficulties: people with disabilities or who find understanding hard. There was a place for everyone in the ḥalqa!',
          },
        },
      ],
    },

    // 13 — Explorer: the school (pages 5–9)
    {
      kind: 'explorer',
      id: 'school-explorer',
      title: { ar: 'جولةٌ في مدرسة الحلقة', fr: 'Visite de l’école de la ḥalqa', en: 'A tour of the ḥalqa school' },
      intro: { ar: 'تخيّل أنّك طالبٌ جديد. اضغط على كلّ نقطة لتتعرّف على حياتك هنا.', fr: 'Imagine que tu es un nouvel élève. Touche chaque point pour découvrir ta vie ici.', en: 'Imagine you are a new student. Tap each point to discover your life here.' },
      image: `${IMG}/school.png`,
      imageAlt: { ar: 'فناء مدرسةٍ طينية فيه بئرٌ ونخلتان وجرارٌ ورفّ كتب', fr: 'La cour d’une école de terre, avec un puits, deux palmiers, des jarres et une étagère de livres', en: 'The courtyard of a mud-brick school with a well, two palms, jars and a bookshelf' },
      hotspots: [
        { id: 'h-rooms', x: 9, y: 38, label: { ar: 'غرف الطلبة', fr: 'Les chambres', en: 'The students’ rooms' }, description: { ar: 'النظام داخليّ: تلزم مكان الدراسة طيلة مدّة التعلّم. وعريف الختمات والنوم يسهر على راحتك.', fr: 'C’est un internat : tu restes sur place pendant toutes tes études. Le responsable des clôtures et du sommeil veille sur ton repos.', en: 'This is a boarding school: you stay for the whole of your studies. The supervisor of completions and sleep sees to your rest.' } },
        { id: 'h-well', x: 38, y: 69, label: { ar: 'البئر', fr: 'Le puits', en: 'The well' }, description: { ar: 'من شروط العزّابيّ أن يغسل جسده بالماء، وقلبه من كلّ دنس.', fr: 'Le ‘azzābī doit laver son corps avec l’eau, et son cœur de toute souillure.', en: 'The ‘azzābī washes his body with water, and his heart of every impurity.' } },
        { id: 'h-arcade', x: 38, y: 30, label: { ar: 'مجلس الألواح', fr: 'Le coin des planchettes', en: 'The slate corner' }, description: { ar: 'بعد الضحى: كتابة الألواح، ثمّ الإملاء، ثمّ يتفقّدها المعلّم.', fr: 'Dans la matinée : on écrit les planchettes, puis vient la dictée, puis la vérification.', en: 'Mid-morning: writing the slates, then dictation, then they are checked.' } },
        { id: 'h-palm', x: 63, y: 42, label: { ar: 'ظلّ النخيل', fr: 'L’ombre des palmiers', en: 'The shade of the palms' }, description: { ar: 'بين الظهر والعصر قيلولة، ثمّ قراءة اللوح.', fr: 'Entre ẓuhr et ‘aṣr : la sieste, puis la lecture de la planchette.', en: 'Between ẓuhr and ‘aṣr: a nap, then reading the slate.' } },
        { id: 'h-books', x: 92, y: 66, label: { ar: 'رفّ الكتب', fr: 'L’étagère de livres', en: 'The bookshelf' }, description: { ar: 'هنا يطالع «أصحاب الكتب» من طلبة العلوم، ويبحثون في علوم الشريعة.', fr: 'Ici lisent les « gens des livres », élèves des sciences, qui étudient la charia.', en: 'Here the “people of books”, students of the sciences, read and research the sharia.' } },
        { id: 'h-jars', x: 87, y: 90, label: { ar: 'جرار الطعام', fr: 'Les jarres à provisions', en: 'The food jars' }, description: { ar: 'عريف الطعام ينظّم الوجبات، وتكفي الحلقة معيشتها بيدها.', fr: 'Le responsable des repas les organise ; la ḥalqa gagne sa vie de ses mains.', en: 'The food supervisor organises the meals; the ḥalqa earns its own living.' } },
      ],
    },

    // 14 — Reading: conditions (page 17)
    {
      kind: 'reading',
      id: 'reading-conditions',
      title: { ar: 'اقرأ: شروط الانضمام إلى الحلقة', fr: 'Lis : les conditions d’entrée', en: 'Read: the conditions for joining' },
      intro: { ar: 'إحدى عشرة خصلة جعلها الشيخ أساس قوّة الحلقة. هذه أهمّها.', fr: 'Onze qualités, base de la force de la ḥalqa. Voici les principales.', en: 'Eleven qualities, the base of the ḥalqa’s strength. Here are the main ones.' },
      image: `${IMG}/tree.png`,
      imageAlt: { ar: 'شجرةٌ كبيرة وحيدة على ربوةٍ هادئة، وتحتها حصيرٌ وجرّةٌ ورقٌّ ملفوف', fr: 'Un grand arbre solitaire sur une colline calme ; dessous, une natte, une jarre et un parchemin roulé', en: 'A large solitary tree on a quiet hill; beneath it a mat, a jar and a rolled parchment' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'لماذا الشروط؟', fr: 'Pourquoi des conditions ?', en: 'Why conditions?' },
          text: {
            ar: 'وضع الشيخ أبو عبد الله محمد بن بكر شروطًا هامّة للالتحاق بهيئة العزابة، وهي إحدى عشرة خصلة، باعتبارها أساس قوّة الحلقة وصمودها، حتّى تظلّ نقيّةً صافية.',
            fr: 'Le cheikh Abū ‘Abd Allāh Muḥammad ibn Bakr fixa des conditions importantes pour entrer au conseil des ‘Azzāba : onze qualités, qu’il voyait comme la base de la force et de la solidité de la ḥalqa, pour qu’elle reste pure.',
            en: 'Sheikh Abu ‘Abd Allah Muhammad ibn Bakr set important conditions for joining the ‘Azzāba body: eleven qualities, which he saw as the basis of the ḥalqa’s strength and endurance, so that it would stay pure.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'أديبٌ مجدّ', fr: 'Bien élevé et travailleur', en: 'Well-mannered and hard-working' },
          text: {
            ar: 'يُشترط في العزّابيّ أن يكون أديبًا مجدًّا في طلب العلم، لا يُكثر دخول الأسواق ولا الجلوس في الجماعات. فإذا أراد الراحة قصد المواضع التي لا يُنكر الجلوس فيها، كالتي تحت الأشجار البعيدة عن التجمّعات.',
            fr: 'Le ‘azzābī doit être bien élevé et appliqué dans l’étude, ne pas trop fréquenter les marchés ni les attroupements. S’il veut se reposer, il choisit un endroit convenable, comme l’ombre d’un arbre loin de la foule.',
            en: 'The ‘azzābī must be well-mannered and diligent in seeking knowledge, not often in the markets or sitting in crowds. When he wants to rest, he goes where no one would object, such as beneath trees far from gatherings.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'نقاء الجسد والقلب', fr: 'Pureté du corps et du cœur', en: 'Purity of body and heart' },
          text: {
            ar: 'ويغسل جسده بالماء، وقلبه من كلّ دنس، ويسارع إلى العمل الصالح والتحلّي بالأخلاق الفاضلة، ويتجنّب أمور الدنيا والانشغال بملذّاتها، وتكون نيّته في كلّ ذلك خالصةً لله تعالى.',
            fr: 'Il lave son corps avec l’eau et son cœur de toute souillure, se hâte vers les bonnes œuvres et les belles vertus, évite les affaires et les plaisirs du monde, et n’a d’autre intention que Dieu.',
            en: 'He washes his body with water and his heart of every impurity, hastens to good deeds and fine character, avoids worldly matters and pleasures, and does all of it sincerely for God alone.',
          },
        },
      ],
    },

    // 15 — Swipe (page 17)
    {
      kind: 'swipe',
      id: 'azzabi-swipe',
      title: { ar: 'هل هذا من خصال العزّابيّ؟', fr: 'Est-ce digne d’un ‘azzābī ?', en: 'Is this an ‘azzābī’s quality?' },
      intro: { ar: 'اسحب كلّ بطاقةٍ إلى جهتها.', fr: 'Glisse chaque carte du bon côté.', en: 'Swipe each card to its side.' },
      left: { label: { ar: 'من خصاله', fr: 'Oui, c’est de lui', en: 'His quality' }, tag: { ar: 'نعم', fr: 'Oui', en: 'Yes' } },
      right: { label: { ar: 'يتجنّبه', fr: 'Il l’évite', en: 'He avoids it' }, tag: { ar: 'لا', fr: 'Non', en: 'No' } },
      cards: [
        { id: 'c1', side: 'left', who: { ar: 'في الدرس', fr: 'En étude', en: 'In study' }, deed: { ar: 'مجدٌّ في طلب العلم', fr: 'Appliqué dans la quête du savoir', en: 'Diligent in seeking knowledge' }, explanation: { ar: 'هذا من أهمّ الشروط.', fr: 'C’est l’une des conditions principales.', en: 'This is one of the main conditions.' } },
        { id: 'c2', side: 'right', who: { ar: 'في السوق', fr: 'Au marché', en: 'At the market' }, deed: { ar: 'يقضي فيه أكثر وقته', fr: 'Y passe la plupart de son temps', en: 'Spends most of his time there' }, explanation: { ar: 'العزّابيّ لا يُكثر دخول الأسواق.', fr: 'Le ‘azzābī ne fréquente pas trop les marchés.', en: 'The ‘azzābī does not go to the markets often.' } },
        { id: 'c3', side: 'left', who: { ar: 'عند الراحة', fr: 'Au repos', en: 'At rest' }, deed: { ar: 'يجلس تحت شجرةٍ بعيدة عن التجمّعات', fr: 'S’assied sous un arbre, loin des foules', en: 'Sits under a tree away from crowds' }, explanation: { ar: 'يقصد المواضع التي لا يُنكر الجلوس فيها.', fr: 'Il choisit des lieux convenables.', en: 'He chooses places no one would object to.' } },
        { id: 'c4', side: 'left', who: { ar: 'النيّة', fr: 'L’intention', en: 'Intention' }, deed: { ar: 'خالصةٌ لله تعالى', fr: 'Pour Dieu seul', en: 'For God alone' }, explanation: { ar: 'إخلاص النيّة أوّل ما ذُكر في الملخّص.', fr: 'La sincérité est la première qualité citée dans le résumé.', en: 'Sincerity is the first quality in the summary.' } },
        { id: 'c5', side: 'right', who: { ar: 'الدنيا', fr: 'Le monde', en: 'The world' }, deed: { ar: 'ينشغل بملذّاتها', fr: 'S’occupe de ses plaisirs', en: 'Is busy with its pleasures' }, explanation: { ar: 'يتجنّب الانشغال بملذّات الدنيا.', fr: 'Il évite de s’y absorber.', en: 'He avoids being absorbed by them.' } },
        { id: 'c6', side: 'left', who: { ar: 'العمل', fr: 'L’action', en: 'Action' }, deed: { ar: 'يسارع إلى العمل الصالح', fr: 'Se hâte vers les bonnes œuvres', en: 'Hastens to good deeds' }, explanation: { ar: 'مع التحلّي بالأخلاق الفاضلة.', fr: 'Avec de belles vertus.', en: 'Together with fine character.' } },
      ],
    },

    // 16 — Reading: how the system grew (pages 16 and 19)
    {
      kind: 'reading',
      id: 'reading-growth',
      title: { ar: 'اقرأ: تطوّر نظام الحلقة', fr: 'Lis : l’évolution de la ḥalqa', en: 'Read: how the ḥalqa grew' },
      intro: { ar: 'استمرّ مجتمع أهل الدعوة والاستقامة دون إمامةٍ ظاهرة، وكان لا بدّ من مسؤولٍ يوجّه الناس ويساعد رؤساء القرى والقبائل على الرقيّ بالمجتمع.', fr: 'La communauté vivait sans imamat visible ; il fallait pourtant quelqu’un pour guider les gens et aider les chefs de villages et de tribus à faire progresser la société.', en: 'The community lived on without a visible imamate, yet someone had to guide the people and help the heads of villages and tribes raise up society.' },
      image: `${IMG}/mosque.png`,
      imageAlt: { ar: 'مسجدٌ طينيّ بقبّةٍ واحدة بين النخيل أمام ساحةٍ رملية', fr: 'Une mosquée de terre à une coupole parmi les palmiers, devant une place de sable', en: 'A mud-brick mosque with one dome among palms, facing a sandy square' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'من الغيران إلى المساجد', fr: 'Des grottes aux mosquées', en: 'From caves to mosques' },
          text: {
            ar: 'تفرّغت الحلقة في أوّل أمرها للتعليم والتكوين، متّخذةً من الغيران مقرًّا لها، حتّى اشتدّ عودها وعظم شأنها. فارتقت إلى الانعقاد داخل المساجد في عهد الشيخ عبد الرحمن بن المعلّى (القرن السادس الهجري)، وخُصّص لها بناء مسجدٍ بمدينة تقرت.',
            fr: 'D’abord, la ḥalqa se consacra à l’enseignement, installée dans des grottes. Quand elle fut solide et respectée, elle se tint dans les mosquées, au temps du cheikh ‘Abd ar-Raḥmān ibn al-Mu‘allā (VIe siècle H) ; une mosquée fut même bâtie pour elle à Touggourt.',
            en: 'At first the ḥalqa devoted itself to teaching, based in caves, until it grew strong and respected. It then moved into the mosques in the time of Sheikh ‘Abd al-Rahman ibn al-Mu‘alla (6th century AH), and a mosque was built for it in the city of Tuggurt.',
          },
        },
        {
          id: 'p2',
          heading: { ar: '«سير أهل الحلقة»', fr: '« Siyar ahl al-ḥalqa »', en: '“Siyar ahl al-ḥalqa”' },
          text: {
            ar: 'وفي الوقت نفسه رتّب الشيخ أبو عمّار عبد الكافي سير أهل الحلقة، وبيّن أدوارهم وشروط الانتساب إليها، في مصنّفٍ سمّاه «سير أهل الحلقة».',
            fr: 'À la même époque, le cheikh Abū ‘Ammār ‘Abd al-Kāfī mit par écrit la conduite des gens de la ḥalqa, leurs rôles et les conditions d’entrée, dans un ouvrage intitulé « Siyar ahl al-ḥalqa ».',
            en: 'At the same time Sheikh Abu ‘Ammar ‘Abd al-Kafi set out the conduct of the people of the ḥalqa, their roles and the conditions for joining, in a work he called “Siyar ahl al-ḥalqa”.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'في قلب المجتمع', fr: 'Au cœur de la société', en: 'At the heart of society' },
          text: {
            ar: 'ثمّ أصبح للحلقة دورٌ فاعل في المجتمع، فقدّم الناس مشايخها للإشراف عليهم عن قناعة، لما لمسوه فيهم من حكمةٍ وعلمٍ وصلاح، من أجل توعية العامّة وتنظيمهم في تكافلٍ وتضامنٍ أخويّ. وكانوا يعودون إلى شيخ الحلقة في جميع شؤونهم، وأصبح الطلبة أفواجًا من العاملين في الدعوة إلى الاستقامة، والأمر بالمعروف والنهي عن المنكر.',
            fr: 'La ḥalqa prit alors un rôle actif : convaincus par la sagesse, le savoir et la droiture de ses cheikhs, les gens leur confièrent la direction de leurs affaires, pour éveiller et organiser la population dans une solidarité fraternelle. Ils consultaient le cheikh en toute chose, et les élèves devinrent des groupes appelant à la droiture, ordonnant le bien et interdisant le mal.',
            en: 'The ḥalqa then took an active role in society. Convinced by the wisdom, knowledge and uprightness they saw in its sheikhs, people put them in charge of their affairs, to raise awareness and organise the public in brotherly solidarity. They turned to the ḥalqa’s sheikh in every matter, and the students became groups of workers calling to uprightness, enjoining good and forbidding evil.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'هيئة إروان', fr: 'Le conseil d’Irwān', en: 'The Irwān body' },
          text: {
            ar: 'ولاحظ المشايخ أنّ انهماك العزابة في شؤون المجتمع أنقص وقتهم للعلم والتعليم. فاستحدث الشيخ عمّي سعيد الجربي بميزاب، بين القرنين التاسع والعاشر الهجريّين، تنظيماتٍ جديدة أضافها إلى الحلقة، وهي هيئة إروان، لتكون عونًا للعزابة في مهامّهم الخاصّة بالتربية والتعليم.',
            fr: 'Les cheikhs remarquèrent que les ‘Azzāba, absorbés par les affaires de la société, avaient moins de temps pour l’enseignement. Entre le IXe et le Xe siècle H, au Mzab, le cheikh ‘Ammī Sa‘īd al-Jarbī ajouta donc une nouvelle organisation : le conseil d’Irwān, pour aider les ‘Azzāba dans l’éducation et l’enseignement.',
            en: 'The sheikhs noticed that the ‘Azzāba’s involvement in society’s affairs left them less time for learning and teaching. So, between the 9th and 10th centuries AH, Sheikh ‘Ammi Sa‘id al-Jarbi in Mzab added a new organisation to the ḥalqa: the Irwān body, to help the ‘Azzāba with education and teaching.',
          },
        },
      ],
    },

    // 17 — Journey (pages 19 and 25)
    {
      kind: 'journey',
      id: 'journey-growth',
      title: { ar: 'رحلة الحلقة عبر القرون', fr: 'La ḥalqa à travers les siècles', en: 'The ḥalqa through the centuries' },
      intro: { ar: 'أربع مراحل من الغار إلى ميزاب. أجب لتتقدّم.', fr: 'Quatre étapes, de la grotte au Mzab. Réponds pour avancer.', en: 'Four stages, from the cave to Mzab. Answer to move on.' },
      stops: [
        {
          id: 'caves',
          name: { ar: 'الغيران', fr: 'Les grottes', en: 'The caves' },
          image: `${IMG}/camp.png`,
          question: { ar: 'بماذا انشغلت الحلقة في أوّل أمرها؟', fr: 'À quoi se consacra d’abord la ḥalqa ?', en: 'What did the ḥalqa first devote itself to?' },
          options: [
            { id: 'a', label: { ar: 'التعليم والتكوين', fr: 'L’enseignement et la formation', en: 'Teaching and training' }, correct: true },
            { id: 'b', label: { ar: 'جمع الضرائب', fr: 'La collecte des impôts', en: 'Collecting taxes' }, correct: false, hint: { ar: 'هي مدرسةٌ قبل كلّ شيء.', fr: 'C’est d’abord une école.', en: 'It was a school first of all.' } },
            { id: 'c', label: { ar: 'بناء السفن', fr: 'La construction de navires', en: 'Building ships' }, correct: false, hint: { ar: 'نحن في الصحراء!', fr: 'Nous sommes dans le désert !', en: 'We are in the desert!' } },
          ],
          reveal: { ar: 'اشتغلت بالعلم وتعليم الملتحقين بها في الغيران.', fr: 'Elle se consacrait au savoir et à ses élèves, dans les grottes.', en: 'It was busy with learning and teaching its members in caves.' },
        },
        {
          id: 'mosques',
          name: { ar: 'مسجد تقرت', fr: 'La mosquée de Touggourt', en: 'The mosque of Tuggurt' },
          image: `${IMG}/mosque.png`,
          question: { ar: 'في عهد من ارتقت الحلقة إلى المساجد؟', fr: 'Au temps de quel cheikh la ḥalqa entra-t-elle dans les mosquées ?', en: 'In whose time did the ḥalqa move into mosques?' },
          options: [
            { id: 'a', label: { ar: 'عمّي سعيد الجربي', fr: '‘Ammī Sa‘īd al-Jarbī', en: '‘Ammi Sa‘id al-Jarbi' }, correct: false, hint: { ar: 'جاء بعد ذلك بقرون، في ميزاب.', fr: 'Il vint des siècles plus tard, au Mzab.', en: 'He came centuries later, in Mzab.' } },
            { id: 'b', label: { ar: 'عبد الرحمن بن المعلّى', fr: '‘Abd ar-Raḥmān ibn al-Mu‘allā', en: '‘Abd al-Rahman ibn al-Mu‘alla' }, correct: true },
            { id: 'c', label: { ar: 'أبو نوح سعيد بن زنغيل', fr: 'Abū Nūḥ Sa‘īd ibn Zanghīl', en: 'Abu Nuh Sa‘id ibn Zanghil' }, correct: false, hint: { ar: 'هو من مشايخ مؤسّس الحلقة.', fr: 'C’était un maître du fondateur.', en: 'He was a teacher of the founder.' } },
          ],
          reveal: { ar: 'في القرن السادس الهجري، وخُصّص لها مسجدٌ بتقرت.', fr: 'Au VIe siècle H, et une mosquée lui fut bâtie à Touggourt.', en: 'In the 6th century AH, and a mosque was built for it in Tuggurt.' },
        },
        {
          id: 'society',
          name: { ar: 'في المجتمع', fr: 'Dans la société', en: 'In society' },
          image: `${IMG}/olives.png`,
          question: { ar: 'لماذا قدّم الناس مشايخ الحلقة للإشراف عليهم؟', fr: 'Pourquoi les gens choisirent-ils les cheikhs de la ḥalqa ?', en: 'Why did people put the ḥalqa’s sheikhs in charge?' },
          options: [
            { id: 'a', label: { ar: 'لحكمتهم وعلمهم وصلاحهم', fr: 'Pour leur sagesse, leur savoir, leur droiture', en: 'For their wisdom, knowledge and uprightness' }, correct: true },
            { id: 'b', label: { ar: 'لغناهم', fr: 'Pour leur richesse', en: 'For their wealth' }, correct: false, hint: { ar: 'العزّابيّ يتجنّب ملذّات الدنيا.', fr: 'Le ‘azzābī évite les plaisirs du monde.', en: 'The ‘azzābī avoids worldly pleasures.' } },
            { id: 'c', label: { ar: 'خوفًا من جيشهم', fr: 'Par peur de leur armée', en: 'Out of fear of their army' }, correct: false, hint: { ar: 'فعلوا ذلك عن قناعة.', fr: 'Ils le firent par conviction.', en: 'They did so out of conviction.' } },
          ],
          reveal: { ar: 'قدّموهم عن قناعة، وعادوا إلى شيخ الحلقة في جميع شؤونهم.', fr: 'Ils le firent par conviction et consultaient le cheikh en toute chose.', en: 'They did so out of conviction, and turned to the sheikh in every matter.' },
        },
        {
          id: 'irwan',
          name: { ar: 'ميزاب', fr: 'Le Mzab', en: 'Mzab' },
          image: `${IMG}/mzab.png`,
          question: { ar: 'ما الهيئة التي استحدثها الشيخ عمّي سعيد الجربي؟', fr: 'Quel conseil créa le cheikh ‘Ammī Sa‘īd al-Jarbī ?', en: 'Which body did Sheikh ‘Ammi Sa‘id al-Jarbi create?' },
          options: [
            { id: 'a', label: { ar: 'هيئة التجّار', fr: 'Le conseil des marchands', en: 'The merchants’ body' }, correct: false, hint: { ar: 'مهمّتها التربية والتعليم.', fr: 'Sa mission : éduquer et enseigner.', en: 'Its task was education and teaching.' } },
            { id: 'b', label: { ar: 'هيئة إروان', fr: 'Le conseil d’Irwān', en: 'The Irwān body' }, correct: true },
            { id: 'c', label: { ar: 'هيئة الجند', fr: 'Le conseil des soldats', en: 'The soldiers’ body' }, correct: false, hint: { ar: 'الحلقة تعمل بالعلم لا بالسلاح.', fr: 'La ḥalqa agit par le savoir, pas par les armes.', en: 'The ḥalqa works through knowledge, not weapons.' } },
          ],
          reveal: { ar: 'هيئة إروان، عونًا للعزابة في التربية والتعليم.', fr: 'Le conseil d’Irwān, pour aider les ‘Azzāba à éduquer et enseigner.', en: 'The Irwān body, to help the ‘Azzāba in education and teaching.' },
        },
      ],
      arrival: { ar: 'من غارٍ صغير إلى رعاية مجتمعٍ كامل: هكذا كبرت الحلقة مرحلةً بعد مرحلة.', fr: 'D’une petite grotte au soin de toute une société : ainsi grandit la ḥalqa, étape par étape.', en: 'From a small cave to caring for a whole society: that is how the ḥalqa grew, stage by stage.' },
    },

    // 18 — Reading: the members (page 21)
    {
      kind: 'reading',
      id: 'reading-members',
      title: { ar: 'اقرأ: تكوين أعضاء الحلقة', fr: 'Lis : les membres de la ḥalqa', en: 'Read: the members of the ḥalqa' },
      intro: { ar: 'لكلّ عضوٍ مهمّة، ولكلّ عضوٍ خليفة.', fr: 'À chacun sa tâche, à chacun son remplaçant.', en: 'Every member has a task, and every member a successor.' },
      image: `${IMG}/mill.png`,
      imageAlt: { ar: 'معصرة زيتونٍ حجرية قديمة تحت قبوٍ، وحولها جرار الزيت', fr: 'Un vieux moulin à huile en pierre sous une voûte, entouré de jarres', en: 'An old stone oil mill under a vault, surrounded by jars' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'اثنا عشر عضوًا', fr: 'Douze membres', en: 'Twelve members' },
          text: {
            ar: 'تتكوّن هيئة العزابة من اثني عشر عضوًا، وقد يزيد العدد تبعًا لتعدّد المهام وكثرة المحاضر والمساجد. ولكلّ عضوٍ خليفةٌ يكون مرشّحًا لتولّي مقامه في حال غيابه أو وفاته أو البراءة منه (أي عزله).',
            fr: 'Le conseil des ‘Azzāba compte douze membres, parfois plus selon les tâches et le nombre d’écoles et de mosquées. Chacun a un successeur désigné, prêt à le remplacer en cas d’absence, de décès ou d’exclusion (barā’a).',
            en: 'The ‘Azzāba body has twelve members, sometimes more depending on the tasks and the number of schools and mosques. Each has a named successor, ready to take his place if he is absent, dies or is excluded (barā’a).',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'الشيخ والمستشارون الأربعة', fr: 'Le cheikh et les quatre conseillers', en: 'The sheikh and the four advisers' },
          text: {
            ar: 'شيخ الحلقة بمنزلة الإمام: يعلن القرارات ويسهر على تنفيذها بعد المشورة ودراسة الأمور، ويشرف على الحلقة والمجتمع. ويليه المستشارون الأربعة الراسخون في العلم، يلازمون الشيخ، وهم من أهل الرأي، ولا يتّخذ موقفًا إلّا بعد مشاورتهم.',
            fr: 'Le cheikh est au rang de l’imam : il annonce les décisions et veille à leur application après consultation et examen, et supervise la ḥalqa et la société. Viennent ensuite quatre conseillers, solides dans le savoir et de bon jugement ; ils accompagnent le cheikh, qui ne prend aucune position sans les consulter.',
            en: 'The sheikh of the ḥalqa holds the place of the imam: he announces decisions and sees them carried out after consultation and study, and oversees the ḥalqa and society. Next come four advisers, firmly grounded in knowledge and of sound judgement; they stay close to the sheikh, who takes no position without consulting them.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'بقيّة المهام', fr: 'Les autres tâches', en: 'The other tasks' },
          text: {
            ar: 'وفي الحلقة الاجتماعية أيضًا: الإمام والمؤذّن والوكيل والمرشد، والعرفاء الذين تدور مهامّهم حول التعليم وخدمة الطلبة (عريف القرآن، وعريف الختمات والنوم، وعريف أوقات الطعام، وعريف تنظيم أوقات الدراسة)، والغاسلون الذين يغسلون الموتى، ومن يُختار للإشراف على المقابر.',
            fr: 'La ḥalqa sociale compte aussi l’imam de la prière, le muezzin, l’intendant (wakīl) et le guide (murshid) ; les ‘urafā’, dont les tâches tournent autour de l’enseignement et du service des élèves (Coran, clôtures et sommeil, repas, horaires d’étude) ; les laveurs des morts, et ceux qu’on choisit pour veiller sur les cimetières.',
            en: 'The social ḥalqa also has the prayer imam, the muezzin, the trustee (wakīl) and the guide (murshid); the ‘urafā’, whose duties centre on teaching and serving students (Qur’an, completions and sleep, mealtimes, study times); those who wash the dead, and those chosen to look after the cemeteries.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'الأوقاف', fr: 'Les waqfs', en: 'The endowments' },
          text: {
            ar: 'وكانت للحلقة أوقافٌ عليها وعلى طلبتها، كهذه المعصرة، ينفع ريعها أهل العلم.',
            fr: 'Des biens étaient consacrés (waqf) à la ḥalqa et à ses élèves, comme ce moulin, dont les revenus servaient le savoir.',
            en: 'Endowments (awqāf) were set aside for the ḥalqa and its students, like this mill, whose income served learning.',
          },
        },
      ],
    },

    // 19 — Placement: roles (page 21)
    {
      kind: 'placement',
      id: 'roles-placement',
      title: { ar: 'من يقوم بهذه المهمّة؟', fr: 'Qui s’en charge ?', en: 'Who does this task?' },
      intro: { ar: 'ضع كلّ مهمّةٍ عند صاحبها.', fr: 'Place chaque tâche auprès du bon membre.', en: 'Put each task with the right member.' },
      slots: [
        { id: 'sheikh', label: { ar: 'شيخ الحلقة', fr: 'Le cheikh', en: 'The sheikh' } },
        { id: 'advisers', label: { ar: 'المستشارون الأربعة', fr: 'Les quatre conseillers', en: 'The four advisers' } },
        { id: 'urafa', label: { ar: 'العرفاء', fr: 'Les ‘urafā’', en: 'The ‘urafā’' } },
        { id: 'washers', label: { ar: 'الغاسلون', fr: 'Les laveurs', en: 'The washers' } },
      ],
      cards: [
        { id: 'k1', slotId: 'sheikh', label: { ar: 'يعلن القرارات ويسهر على تنفيذها', fr: 'Annonce les décisions et veille à leur application', en: 'Announces decisions and sees them done' }, hint: { ar: 'هو بمنزلة الإمام.', fr: 'Il est au rang de l’imam.', en: 'He holds the place of the imam.' } },
        { id: 'k2', slotId: 'advisers', label: { ar: 'يُستشارون قبل كلّ موقف', fr: 'Sont consultés avant toute décision', en: 'Are consulted before every position' }, hint: { ar: 'راسخون في العلم ومن أهل الرأي.', fr: 'Solides dans le savoir et de bon jugement.', en: 'Grounded in knowledge and of sound judgement.' } },
        { id: 'k3', slotId: 'urafa', label: { ar: 'ينظّمون أوقات الطعام والنوم', fr: 'Organisent les repas et le sommeil', en: 'Organise mealtimes and sleep' }, hint: { ar: 'يخدمون الطلبة ويتابعون شؤونهم.', fr: 'Ils servent les élèves et suivent leurs affaires.', en: 'They serve students and follow their affairs.' } },
        { id: 'k4', slotId: 'urafa', label: { ar: 'يتابعون شؤون الطلبة وتعليمهم', fr: 'Suivent les élèves et leur étude', en: 'Follow the students and their learning' }, hint: { ar: 'مهامّهم تدور حول التعليم.', fr: 'Leurs tâches tournent autour de l’enseignement.', en: 'Their duties centre on teaching.' } },
        { id: 'k5', slotId: 'washers', label: { ar: 'يغسلون الموتى', fr: 'Lavent les défunts', en: 'Wash the dead' }, hint: { ar: 'انظر إلى اسم المهمّة.', fr: 'Regarde bien le nom de la fonction.', en: 'Look at the name of the role.' } },
      ],
    },

    // 20 — Reading: the status (pages 23 and 25)
    {
      kind: 'reading',
      id: 'reading-status',
      title: { ar: 'اقرأ: منزلة نظام الحلقة', fr: 'Lis : la place de la ḥalqa', en: 'Read: the standing of the ḥalqa' },
      intro: { ar: 'هنا الجواب: كيف يحفظ المجتمع وحدته دون إمام؟', fr: 'Voici la réponse : comment garder l’unité sans imam ?', en: 'Here is the answer: how does society stay united without an imam?' },
      image: `${IMG}/mzab.png`,
      imageAlt: { ar: 'مدينةٌ من البيوت الطينية تتسلّق تلًّا، وتحتها واحة نخيل', fr: 'Une cité de maisons de terre gravissant une colline, une palmeraie à ses pieds', en: 'A town of clay houses climbing a hill, a palm grove below' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'بمنزلة الإمام العادل', fr: 'Au rang de l’imam juste', en: 'Like the just imam' },
          text: {
            ar: 'تعدّدت الحلقات بتعدّد الأقطار، وأصبحت منزلة أعضائها الملتزمين في المجتمع بمنزلة الإمام العادل: يعملون على رعاية المجتمع وصيانة وحدته، ويتولّون شؤونه وفق أحكام الله تعالى كما يفعل الإمام.',
            fr: 'Les ḥalqas se multiplièrent dans les différentes régions, et leurs membres engagés prirent dans la société la place de l’imam juste : ils veillaient sur elle, protégeaient son unité et géraient ses affaires selon les règles de Dieu, comme le fait l’imam.',
            en: 'Ḥalqas multiplied across the regions, and their committed members came to hold in society the place of the just imam: caring for it, protecting its unity and managing its affairs by God’s rulings, as the imam does.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'لكن بحدود', fr: 'Mais avec des limites', en: 'But within limits' },
          text: {
            ar: 'غير أنّهم لا يتجاوزون نطاق بلدتهم، ولا يقيمون الحدود (العقوبات المقدّرة شرعًا) لأنّها من اختصاص الإمام، وإنّما يكتفون بالتعزير، أي عقوبةٍ تأديبية.',
            fr: 'Mais ils ne dépassent pas les limites de leur cité et n’appliquent pas les ḥudūd (peines fixées par la charia), réservées à l’imam : ils se contentent du ta‘zīr, une sanction éducative.',
            en: 'However, they do not go beyond their own town, nor carry out the ḥudūd (penalties fixed by the sharia), which belong to the imam alone; they limit themselves to ta‘zīr, a corrective sanction.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'مهامّ الحلقة في المجتمع', fr: 'Les missions de la ḥalqa', en: 'The ḥalqa’s tasks in society' },
          text: {
            ar: 'يجتهد أهل الحلقة في إحياء مبدأ الأمر بالمعروف والنهي عن المنكر، ونشر العلم والفضيلة بحلقات التعليم والمحاضر، مع التركيز على التربية الخُلُقية والتزكية الروحية، والإشراف على المجتمع ورعاية مصالحه.',
            fr: 'Les gens de la ḥalqa s’efforcent de faire vivre le principe d’ordonner le bien et d’interdire le mal, de répandre savoir et vertu par les cercles et les écoles, en insistant sur l’éducation morale et spirituelle, et de veiller sur la société et ses intérêts.',
            en: 'The people of the ḥalqa strive to revive enjoining good and forbidding evil, to spread knowledge and virtue through teaching circles and schools, with a focus on moral education and spiritual growth, and to oversee society and care for its interests.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'مقام القدوة', fr: 'Un modèle', en: 'A model to follow' },
          text: {
            ar: 'وقد نالت حلقة العزّابة مقام القدوة والالتزام، وصاحَبَ هذا العصر إطلاق صفة «الشيخ» على أعضائها نيابةً عن صفة «الإمام»، نظرًا للتفاوت في الدرجات والمهام.',
            fr: 'La ḥalqa des ‘Azzāba devint un modèle d’engagement. C’est à cette époque qu’on appela ses membres « cheikh » plutôt qu’« imam », car leurs rangs et leurs tâches étaient différents.',
            en: 'The ‘Azzāba ḥalqa became a model of commitment. In this period its members came to be called “sheikh” rather than “imam”, given the difference in rank and duties.',
          },
        },
      ],
    },

    // 21 — Balance: within or beyond the ḥalqa's power (page 23)
    {
      kind: 'balance',
      id: 'power-balance',
      title: { ar: 'من صلاحيات الحلقة أم لا؟', fr: 'Du ressort de la ḥalqa ou non ?', en: 'Within the ḥalqa’s power or not?' },
      intro: { ar: 'ضع كلّ عملٍ في كفّته.', fr: 'Pose chaque action sur son plateau.', en: 'Place each action on its pan.' },
      left: { ar: 'تقوم به الحلقة', fr: 'La ḥalqa le fait', en: 'The ḥalqa does it' },
      right: { ar: 'ليس من صلاحياتها', fr: 'Pas de son ressort', en: 'Beyond its power' },
      weights: [
        { id: 'w1', side: 'left', text: { ar: 'رعاية وحدة المجتمع', fr: 'Protéger l’unité', en: 'Protecting unity' }, explanation: { ar: 'هذه أولى مهامّها.', fr: 'C’est sa première mission.', en: 'This is its first task.' } },
        { id: 'w2', side: 'right', text: { ar: 'إقامة الحدود', fr: 'Appliquer les ḥudūd', en: 'Carrying out the ḥudūd' }, explanation: { ar: 'هي من اختصاص الإمام.', fr: 'Cela revient à l’imam.', en: 'That belongs to the imam.' } },
        { id: 'w3', side: 'left', text: { ar: 'التعزير', fr: 'Le ta‘zīr', en: 'Ta‘zīr' }, explanation: { ar: 'عقوبةٌ تأديبية تكتفي بها الحلقة.', fr: 'Une sanction éducative : elle s’en contente.', en: 'A corrective sanction, which it limits itself to.' } },
        { id: 'w4', side: 'right', text: { ar: 'حكم بلدانٍ أخرى', fr: 'Gouverner d’autres cités', en: 'Governing other towns' }, explanation: { ar: 'لا يتجاوز الأعضاء نطاق بلدتهم.', fr: 'Les membres ne dépassent pas leur cité.', en: 'Members do not go beyond their own town.' } },
        { id: 'w5', side: 'left', text: { ar: 'الأمر بالمعروف والنهي عن المنكر', fr: 'Ordonner le bien, interdire le mal', en: 'Enjoining good, forbidding evil' }, explanation: { ar: 'تجتهد في إحياء هذا المبدأ.', fr: 'Elle s’efforce de faire vivre ce principe.', en: 'It strives to revive this principle.' } },
        { id: 'w6', side: 'left', text: { ar: 'نشر العلم والفضيلة', fr: 'Répandre savoir et vertu', en: 'Spreading knowledge and virtue' }, explanation: { ar: 'بحلقات التعليم والمحاضر.', fr: 'Par les cercles et les écoles.', en: 'Through teaching circles and schools.' } },
      ],
    },

    // 22 — Timeline
    {
      kind: 'timeline',
      id: 'timeline',
      title: { ar: 'خطّ زمن الحلقة', fr: 'La frise de la ḥalqa', en: 'The ḥalqa’s timeline' },
      intro: { ar: 'اضغط على كلّ محطّة لتراجع المراحل.', fr: 'Touche chaque étape pour revoir l’évolution.', en: 'Tap each stop to review the stages.' },
      steps: [
        { id: 't1', certainty: 'approximate', period: { ar: 'نحو 350 هـ', fr: 'Vers 350 H', en: 'About 350 AH' }, label: { ar: 'مولد الشيخ أبي عبد الله', fr: 'Naissance d’Abū ‘Abd Allāh', en: 'Birth of Abu ‘Abd Allah' }, detail: { ar: 'في فرسطاء بجبل نفوسة.', fr: 'À Farsṭā’, dans le djebel Nafūsa.', en: 'In Farsta’, in the Nafusa Mountain.' } },
        { id: 't2', period: { ar: 'القرن 5 هـ', fr: 'Ve siècle H', en: '5th century AH' }, label: { ar: 'الحلقة المرتحلة', fr: 'La ḥalqa itinérante', en: 'The travelling ḥalqa' }, detail: { ar: 'نظّمها الشيخ ووضع قواعدها، واتّخذت الغيران مقرًّا لها.', fr: 'Le cheikh l’organise et en fixe les règles ; elle se tient dans des grottes.', en: 'The sheikh organises it and sets its rules; it is based in caves.' } },
        { id: 't3', period: { ar: '440 هـ', fr: '440 H', en: '440 AH' }, label: { ar: 'وفاة الشيخ', fr: 'Mort du cheikh', en: 'Death of the sheikh' }, detail: { ar: 'بتين إسلي، وبقي نظامه بعده.', fr: 'À Tīn Islī ; son système lui survécut.', en: 'In Tin Isli; his system lived on.' } },
        { id: 't4', period: { ar: 'القرن 6 هـ', fr: 'VIe siècle H', en: '6th century AH' }, label: { ar: 'الحلقة في المساجد', fr: 'La ḥalqa dans les mosquées', en: 'The ḥalqa in the mosques' }, detail: { ar: 'في عهد عبد الرحمن بن المعلّى، ورتّب أبو عمّار عبد الكافي «سير أهل الحلقة».', fr: 'Au temps de ‘Abd ar-Raḥmān ibn al-Mu‘allā ; Abū ‘Ammār ‘Abd al-Kāfī écrit « Siyar ahl al-ḥalqa ».', en: 'In the time of ‘Abd al-Rahman ibn al-Mu‘alla; Abu ‘Ammar ‘Abd al-Kafi writes “Siyar ahl al-ḥalqa”.' } },
        { id: 't5', period: { ar: 'بعد ذلك', fr: 'Ensuite', en: 'After that' }, label: { ar: 'الإشراف على المجتمع', fr: 'Au service de la société', en: 'Overseeing society' }, detail: { ar: 'قدّم الناس مشايخ الحلقة عن قناعة لحكمتهم وعلمهم.', fr: 'Convaincus par leur sagesse, les gens confient leurs affaires aux cheikhs.', en: 'Convinced by their wisdom, people entrust their affairs to the sheikhs.' } },
        { id: 't6', certainty: 'approximate', period: { ar: 'بين القرنين 9 و10 هـ', fr: 'Entre IXe et Xe siècle H', en: 'Between the 9th and 10th c. AH' }, label: { ar: 'هيئة إروان', fr: 'Le conseil d’Irwān', en: 'The Irwān body' }, detail: { ar: 'أضافها الشيخ عمّي سعيد الجربي بميزاب عونًا للعزابة.', fr: 'Ajouté au Mzab par ‘Ammī Sa‘īd al-Jarbī pour aider les ‘Azzāba.', en: 'Added in Mzab by ‘Ammi Sa‘id al-Jarbi to help the ‘Azzāba.' } },
      ],
    },

    // 23 — Memory
    {
      kind: 'memory',
      id: 'numbers-memory',
      title: { ar: 'أسماءٌ وأدوار', fr: 'Des noms et des rôles', en: 'Names and roles' },
      intro: { ar: 'احفظ كلّ اسمٍ ودوره قبل أن تنقلب البطاقات!', fr: 'Mémorise chaque nom et son rôle avant que les cartes ne se retournent !', en: 'Memorise each name and role before the cards flip!' },
      cards: [
        { id: 'founder', label: { ar: 'أبو عبد الله', fr: 'Abū ‘Abd Allāh', en: 'Abu ‘Abd Allah' }, category: { ar: 'صاحب نظام الحلقة', fr: 'Fondateur du système', en: 'Founder of the system' } },
        { id: 'fasil', label: { ar: 'أبو زكرياء فصيل', fr: 'Abū Zakariyyā’ Faṣīl', en: 'Abu Zakariya Fasil' }, category: { ar: 'شيخه في جربة', fr: 'Son maître à Djerba', en: 'His teacher in Djerba' } },
        { id: 'nuh', label: { ar: 'أبو نوح', fr: 'Abū Nūḥ', en: 'Abu Nuh' }, category: { ar: 'شيخه في الحامّة', fr: 'Son maître à al-Ḥāmma', en: 'His teacher in al-Hamma' } },
        { id: 'mualla', label: { ar: 'ابن المعلّى', fr: 'Ibn al-Mu‘allā', en: 'Ibn al-Mu‘alla' }, category: { ar: 'الحلقة في المساجد', fr: 'La ḥalqa en mosquée', en: 'The ḥalqa in mosques' } },
        { id: 'ammar', label: { ar: 'أبو عمّار عبد الكافي', fr: 'Abū ‘Ammār ‘Abd al-Kāfī', en: 'Abu ‘Ammar ‘Abd al-Kafi' }, category: { ar: 'سير أهل الحلقة', fr: 'Siyar ahl al-ḥalqa', en: 'Siyar ahl al-ḥalqa' } },
        { id: 'said', label: { ar: 'عمّي سعيد الجربي', fr: '‘Ammī Sa‘īd al-Jarbī', en: '‘Ammi Sa‘id al-Jarbi' }, category: { ar: 'هيئة إروان', fr: 'Conseil d’Irwān', en: 'Irwān body' } },
      ],
      rounds: [
        { id: 'r1', question: { ar: 'أين شيخا المؤسّس؟', fr: 'Où sont les deux maîtres du fondateur ?', en: 'Where are the founder’s two teachers?' }, correctIds: ['fasil', 'nuh'] },
        { id: 'r2', question: { ar: 'أين مؤلّف «سير أهل الحلقة»؟', fr: 'Où est l’auteur de « Siyar ahl al-ḥalqa » ?', en: 'Where is the author of “Siyar ahl al-ḥalqa”?' }, correctIds: ['ammar'] },
        { id: 'r3', question: { ar: 'أين من أضاف هيئةً جديدة بميزاب؟', fr: 'Où est celui qui ajouta un conseil au Mzab ?', en: 'Where is the one who added a new body in Mzab?' }, correctIds: ['said'] },
      ],
    },

    // 24 — Blitz
    {
      kind: 'blitz',
      id: 'blitz',
      title: { ar: 'جولة سريعة', fr: 'Manche éclair', en: 'Speed round' },
      intro: { ar: 'اثنتا عشرة ثانية لكلّ عبارة — صحيحة أم خاطئة؟', fr: 'Douze secondes par affirmation — vrai ou faux ?', en: 'Twelve seconds per statement — true or false?' },
      secondsPerCard: 12,
      statements: [
        { id: 'b1', answer: true, text: { ar: 'تتكوّن هيئة العزابة من 12 عضوًا وقد يزيدون.', fr: 'Le conseil des ‘Azzāba compte 12 membres, parfois plus.', en: 'The ‘Azzāba body has 12 members, sometimes more.' }, explanation: { ar: 'يزيد العدد بحسب المهام والمساجد.', fr: 'Le nombre dépend des tâches et des mosquées.', en: 'The number depends on tasks and mosques.' } },
        { id: 'b2', answer: false, text: { ar: 'كانت الحلقة تهدف إلى الوصول إلى الحكم.', fr: 'La ḥalqa cherchait à prendre le pouvoir.', en: 'The ḥalqa aimed to take power.' }, explanation: { ar: 'نظامٌ دون مرتبة السياسة والظهور.', fr: 'Un système sans fonction politique.', en: 'It was a system without political office.' } },
        { id: 'b3', answer: true, text: { ar: 'كان الطلبة يشاركون في إدارة المدرسة.', fr: 'Les élèves participaient à la gestion de l’école.', en: 'Students helped run the school.' }, explanation: { ar: 'ومنهم العرفاء.', fr: 'Notamment les ‘urafā’.', en: 'Among them were the ‘urafā’.' } },
        { id: 'b4', answer: false, text: { ar: 'يتّخذ شيخ الحلقة قراراته وحده.', fr: 'Le cheikh de la ḥalqa décide seul.', en: 'The ḥalqa’s sheikh decides alone.' }, explanation: { ar: 'لا يتّخذ موقفًا إلّا بعد مشاورة المستشارين الأربعة.', fr: 'Il consulte toujours les quatre conseillers.', en: 'He takes no position without the four advisers.' } },
        { id: 'b5', answer: true, text: { ar: 'شروط الانضمام إلى الحلقة إحدى عشرة خصلة.', fr: 'Il faut onze qualités pour entrer dans la ḥalqa.', en: 'There are eleven qualities required to join the ḥalqa.' }, explanation: { ar: 'وضعها الشيخ أبو عبد الله.', fr: 'Fixées par le cheikh Abū ‘Abd Allāh.', en: 'Set by Sheikh Abu ‘Abd Allah.' } },
        { id: 'b6', answer: false, text: { ar: 'كان العزابة يقيمون الحدود.', fr: 'Les ‘Azzāba appliquaient les ḥudūd.', en: 'The ‘Azzāba carried out the ḥudūd.' }, explanation: { ar: 'هي من اختصاص الإمام؛ ويكتفون بالتعزير.', fr: 'Elles reviennent à l’imam ; ils se limitent au ta‘zīr.', en: 'Those belong to the imam; they limit themselves to ta‘zīr.' } },
        { id: 'b7', answer: false, text: { ar: 'يبدأ يوم الطالب بعد شروق الشمس.', fr: 'La journée de l’élève commence après le lever du soleil.', en: 'The student’s day starts after sunrise.' }, explanation: { ar: 'يبدأ في الثلث الأخير من الليل.', fr: 'Elle commence au dernier tiers de la nuit.', en: 'It starts in the last third of the night.' } },
        { id: 'b8', answer: true, text: { ar: 'الطور الثاني في الدراسة هو تعلّم اللغة العربية.', fr: 'La deuxième étape des études est l’arabe.', en: 'The second stage of study is Arabic.' }, explanation: { ar: 'لفهم النصوص واستنباط الأحكام.', fr: 'Pour comprendre les textes et en déduire les règles.', en: 'To understand texts and derive rulings.' } },
      ],
    },

    // 25 — Quiz (textbook exercise 3, page 13, and the mind map of page 27)
    {
      kind: 'quiz',
      id: 'quiz',
      title: { ar: 'اختبر معلوماتك', fr: 'Teste tes connaissances', en: 'Test your knowledge' },
      intro: { ar: 'أسئلةٌ تجمع الدرس كلّه، ومنها أسئلة الكتاب.', fr: 'Des questions sur toute la leçon, dont celles du manuel.', en: 'Questions on the whole lesson, including those in the textbook.' },
      questions: [
        {
          id: 'q-devote', type: 'mcq',
          question: { ar: 'أكمل: تُكرّس الحلقات وقتها وجهدها…', fr: 'Complète : les cercles consacrent leur temps et leurs efforts…', en: 'Complete: the circles devote their time and effort…' },
          options: [
            { id: 'a', label: { ar: 'للتفقّه في الدين وتعلّمه والعمل به', fr: 'à comprendre et pratiquer la religion', en: 'to learning and living the religion' } },
            { id: 'b', label: { ar: 'للتجارة بين المدن', fr: 'au commerce entre les villes', en: 'to trade between towns' } },
            { id: 'c', label: { ar: 'للمنافسة على الحكم', fr: 'à la lutte pour le pouvoir', en: 'to competing for power' } },
          ],
          correctId: 'a',
          explanation: { ar: 'جعل الشيخ همّها التفرّغ للعلم وترك الملهيات.', fr: 'Le cheikh voulut qu’ils se consacrent au savoir, sans distraction.', en: 'The sheikh made devotion to knowledge their concern.' },
        },
        {
          id: 'q-name', type: 'mcq',
          question: { ar: 'لماذا سُمّي أعضاء الحلقة «العزّابة»؟', fr: 'Pourquoi les membres s’appellent-ils « ‘Azzāba » ?', en: 'Why are the members called “‘Azzāba”?' },
          options: [
            { id: 'a', label: { ar: 'لابتعادهم عن الملهيات طلبًا للعلم', fr: 'Ils s’éloignent des distractions pour le savoir', en: 'They left distractions to seek knowledge' } },
            { id: 'b', label: { ar: 'لأنّهم من قبيلةٍ واحدة', fr: 'Ils sont d’une même tribu', en: 'They came from one tribe' } },
            { id: 'c', label: { ar: 'نسبةً إلى اسم مدينتهم', fr: 'D’après le nom de leur ville', en: 'After the name of their town' } },
          ],
          correctId: 'a',
          explanation: { ar: 'العزّابيّ هو المبتعد عن الدنيا وكلّ الملهيات ليتفرّغ لطلب العلم والعمل به.', fr: 'Le ‘azzābī s’éloigne du monde et des distractions pour se consacrer au savoir.', en: 'The ‘azzābī turns from the world and its distractions to devote himself to knowledge.' },
        },
        {
          id: 'q-diff', type: 'mcq',
          question: { ar: 'بماذا اختلفت حلقة أبي عبد الله عن الحلقات قبلها؟', fr: 'En quoi la ḥalqa d’Abū ‘Abd Allāh était-elle nouvelle ?', en: 'How did Abu ‘Abd Allah’s ḥalqa differ from earlier circles?' },
          options: [
            { id: 'a', label: { ar: 'مرتحلةٌ ولها قواعد للانتساب', fr: 'Itinérante, avec des règles d’entrée', en: 'It travelled and had rules for joining' } },
            { id: 'b', label: { ar: 'في قصور الحكّام', fr: 'Elle se tenait dans des palais', en: 'It met in rulers’ palaces' } },
            { id: 'c', label: { ar: 'لا تدرّس القرآن', fr: 'Elle n’enseignait pas le Coran', en: 'It did not teach the Qur’an' } },
          ],
          correctId: 'a',
          explanation: { ar: 'كانت الحلقات من قبل في دور العلماء والمساجد.', fr: 'Avant, les cercles se tenaient chez les savants et dans les mosquées.', en: 'Earlier circles met in scholars’ homes and mosques.' },
        },
        {
          id: 'q-stages', type: 'ordering',
          question: { ar: 'رتّب أطوار الدراسة في الحلقة', fr: 'Remets les étapes de l’étude dans l’ordre', en: 'Put the stages of study in order' },
          items: [
            { id: 's1', label: { ar: 'حفظ القرآن ودروس الأخلاق', fr: 'Mémoriser le Coran, leçons de morale', en: 'Memorising the Qur’an, lessons in character' } },
            { id: 's2', label: { ar: 'دراسة اللغة العربية', fr: 'Étudier la langue arabe', en: 'Studying Arabic' } },
            { id: 's3', label: { ar: 'التفقّه في الدين والبحث', fr: 'Approfondir la religion et la recherche', en: 'Deep study of religion and research' } },
            { id: 's4', label: { ar: 'التدريس والإفتاء والتأليف', fr: 'Enseigner, donner des fatwas, écrire', en: 'Teaching, giving fatwas and writing' } },
          ],
          explanation: { ar: 'ثلاثة أطوار، ثمّ يتخرّج الطالب معلّمًا أو مفتيًا أو مؤلّفًا.', fr: 'Trois étapes, puis l’élève enseigne, donne des avis ou écrit.', en: 'Three stages, then the student teaches, gives fatwas or writes.' },
        },
        {
          id: 'q-growth', type: 'ordering',
          question: { ar: 'رتّب مراحل تطوّر نظام الحلقة', fr: 'Remets l’évolution de la ḥalqa dans l’ordre', en: 'Put the ḥalqa’s growth in order' },
          items: [
            { id: 'g1', label: { ar: 'التعليم في الغيران', fr: 'L’enseignement dans les grottes', en: 'Teaching in caves' } },
            { id: 'g2', label: { ar: 'تعليم الناس في المساجد', fr: 'L’enseignement dans les mosquées', en: 'Teaching people in mosques' } },
            { id: 'g3', label: { ar: 'تسيير شؤون المجتمع', fr: 'La gestion des affaires de la société', en: 'Managing society’s affairs' } },
            { id: 'g4', label: { ar: 'إلحاق هيئاتٍ جديدة بالعزّابة', fr: 'L’ajout de nouveaux conseils', en: 'Adding new bodies to the ‘Azzāba' } },
          ],
          explanation: { ar: 'من الغار إلى المسجد إلى المجتمع، ثمّ جاءت هيئة إروان.', fr: 'De la grotte à la mosquée, puis à la société, et enfin le conseil d’Irwān.', en: 'From cave to mosque to society, and then came the Irwān body.' },
        },
        {
          id: 'q-match', type: 'matching',
          question: { ar: 'صِل كلّ عددٍ بما يدلّ عليه', fr: 'Relie chaque nombre à ce qu’il désigne', en: 'Match each number to what it stands for' },
          pairs: [
            { id: 'n11', left: { ar: '11', fr: '11', en: '11' }, right: { ar: 'خصال الانضمام إلى الحلقة', fr: 'Les qualités pour entrer', en: 'The qualities for joining' } },
            { id: 'n12', left: { ar: '12', fr: '12', en: '12' }, right: { ar: 'أعضاء هيئة العزابة', fr: 'Les membres du conseil', en: 'The members of the body' } },
            { id: 'n4', left: { ar: '4', fr: '4', en: '4' }, right: { ar: 'مستشارو الشيخ', fr: 'Les conseillers du cheikh', en: 'The sheikh’s advisers' } },
            { id: 'n3', left: { ar: '3', fr: '3', en: '3' }, right: { ar: 'أطوار الدراسة', fr: 'Les étapes de l’étude', en: 'The stages of study' } },
          ],
          explanation: { ar: '11 خصلة، و12 عضوًا، و4 مستشارين، و3 أطوار.', fr: '11 qualités, 12 membres, 4 conseillers, 3 étapes.', en: '11 qualities, 12 members, 4 advisers, 3 stages.' },
        },
      ],
    },

    // 26 — Values
    {
      kind: 'value',
      id: 'values',
      title: { ar: 'ماذا نتعلّم من هذا الدرس؟', fr: 'Que retenir de cette leçon ?', en: 'What do we learn from this lesson?' },
      prompt: { ar: 'اختارك معلّمك «عريفًا» لقسمك. ماذا تفعل؟', fr: 'Ton maître t’a choisi comme « ‘arīf » de la classe. Que fais-tu ?', en: 'Your teacher has chosen you as the class “‘arīf”. What do you do?' },
      choices: [
        { id: 'order', isCorrect: false, label: { ar: 'آمر زملائي وأفتخر عليهم', fr: 'Je donne des ordres et je me vante', en: 'I order my classmates around and boast' }, feedback: { ar: 'فكّر ثانيةً: نال العرفاء الاحترام بآدابهم لا بأوامرهم.', fr: 'Réfléchis : les ‘urafā’ gagnaient le respect par leur conduite, pas par leurs ordres.', en: 'Think again: the ‘urafā’ earned respect through manners, not orders.' } },
        { id: 'serve', isCorrect: true, label: { ar: 'أخدم زملائي وأكون قدوةً لهم وأعين معلّمي', fr: 'Je sers mes camarades, je donne l’exemple et j’aide mon maître', en: 'I serve my classmates, set an example and help my teacher' }, feedback: { ar: 'أحسنت! هكذا كان العرفاء: مسؤوليةٌ وخدمةٌ وتخفيفٌ عن الشيخ.', fr: 'Bravo ! Tels étaient les ‘urafā’ : responsabilité, service, et soutien au cheikh.', en: 'Well done! That is how the ‘urafā’ were: responsible, serving, and easing the sheikh’s load.' } },
        { id: 'refuse', isCorrect: false, label: { ar: 'أرفض، فالمسؤولية متعبة', fr: 'Je refuse : c’est trop fatigant', en: 'I refuse: responsibility is tiring' }, feedback: { ar: 'المسؤولية تدريبٌ ينمّيك، كما في الحلقة.', fr: 'La responsabilité te fait grandir, comme dans la ḥalqa.', en: 'Responsibility is training that helps you grow, as in the ḥalqa.' } },
      ],
      valuesTitle: { ar: 'قيمٌ من الدرس — اقلب كلّ بطاقة', fr: 'Des valeurs de la leçon — retourne chaque carte', en: 'Values from the lesson — flip each card' },
      values: [
        { id: 'v1', value: { ar: 'الإخلاص', fr: 'La sincérité', en: 'Sincerity' }, evidence: { ar: 'أوّل ما يُطلب من العزّابيّ أن تكون نيّته خالصةً لله.', fr: 'On demande d’abord au ‘azzābī une intention pure pour Dieu.', en: 'The ‘azzābī is asked first for a sincere intention for God.' } },
        { id: 'v2', value: { ar: 'الشورى', fr: 'La consultation', en: 'Consultation' }, evidence: { ar: 'لا يتّخذ الشيخ موقفًا إلّا بعد مشاورة المستشارين الأربعة.', fr: 'Le cheikh ne décide rien sans ses quatre conseillers.', en: 'The sheikh takes no position without his four advisers.' } },
        { id: 'v3', value: { ar: 'تحمّل المسؤولية', fr: 'La responsabilité', en: 'Responsibility' }, evidence: { ar: 'أُسندت للطلبة وظائف، وكان منهم العرفاء.', fr: 'Les élèves recevaient des tâches, et certains devenaient ‘urafā’.', en: 'Students were given duties, and some became ‘urafā’.' } },
        { id: 'v4', value: { ar: 'العمل باليد', fr: 'Travailler de ses mains', en: 'Working with one’s hands' }, evidence: { ar: 'كانت الحلقات تكفي معيشتها بيدها.', fr: 'Les cercles gagnaient leur vie de leurs propres mains.', en: 'The circles earned their living with their own hands.' } },
        { id: 'v5', value: { ar: 'مكانٌ للجميع', fr: 'Une place pour chacun', en: 'A place for everyone' }, evidence: { ar: 'كان في الحلقة مكانٌ لذوي العاهات ومن يصعب عليهم الفهم.', fr: 'La ḥalqa accueillait aussi les personnes handicapées ou en difficulté.', en: 'The ḥalqa had a place for those with disabilities or difficulty learning.' } },
        { id: 'v6', value: { ar: 'التكافل', fr: 'La solidarité', en: 'Solidarity' }, evidence: { ar: 'نظّم المشايخ الناس في تكافلٍ وتضامنٍ أخويّ.', fr: 'Les cheikhs organisèrent les gens dans une solidarité fraternelle.', en: 'The sheikhs organised people in brotherly solidarity.' } },
      ],
    },

    // 27 — Completion
    {
      kind: 'completion',
      id: 'completion',
      keyTakeaway: {
        ar: 'رتّب الشيخ أبو عبد الله مدرسةً داخليةً متنقّلة تجمع العلم والعبادة والمسؤولية، فصارت مع الزمن هيئةً ترعى المجتمع بمنزلة الإمام: تحفظ وحدته وأخلاقه بالعلم والقدوة والشورى.',
        fr: 'Le cheikh Abū ‘Abd Allāh organisa un internat itinérant unissant savoir, adoration et responsabilité. Avec le temps, il devint un conseil veillant sur la société au rang de l’imam : il en garde l’unité et la morale par le savoir, l’exemple et la consultation.',
        en: 'Sheikh Abu ‘Abd Allah organised a travelling boarding school joining knowledge, worship and responsibility. In time it became a body caring for society in the place of the imam, keeping its unity and morals through knowledge, example and consultation.',
      },
      learned: [
        { ar: 'نظّم الشيخ أبو عبد الله محمد بن بكر (ت 440 هـ) الحلقات المرتحلة ووضع قواعدها، وسمّى المنتسب إليها «العزّابيّ».', fr: 'Le cheikh Abū ‘Abd Allāh Muḥammad ibn Bakr (m. 440 H) organisa les cercles itinérants, en fixa les règles et appela leurs membres « ‘azzābī ».', en: 'Sheikh Abu ‘Abd Allah Muhammad ibn Bakr (d. 440 AH) organised the travelling circles, set their rules and called their members “‘azzābī”.' },
        { ar: 'النظام داخليّ يجمع الدراسة والسكن والعبادة، ويتدرّب فيه الطلبة على المسؤولية.', fr: 'C’est un internat qui réunit étude, logement et adoration, et forme les élèves à la responsabilité.', en: 'It is a boarding system joining study, lodging and worship, training students in responsibility.' },
        { ar: 'للدراسة ثلاثة أطوار: القرآن والأخلاق، ثمّ العربية، ثمّ التفقّه والبحث.', fr: 'Trois étapes : Coran et morale, puis arabe, puis fiqh et recherche.', en: 'Study has three stages: Qur’an and character, then Arabic, then fiqh and research.' },
        { ar: 'للانضمام إحدى عشرة خصلة، أهمّها إخلاص النيّة والجدّ في العلم والمسارعة إلى العمل الصالح.', fr: 'Onze qualités pour entrer, surtout la sincérité, l’application et l’empressement vers le bien.', en: 'Joining requires eleven qualities, above all sincerity, diligence and hastening to good.' },
        { ar: 'انتقلت الحلقة من الغيران إلى المساجد ثمّ إلى رعاية المجتمع، وأُضيفت إليها هيئة إروان.', fr: 'La ḥalqa passa des grottes aux mosquées, puis au service de la société ; le conseil d’Irwān lui fut ajouté.', en: 'The ḥalqa moved from caves to mosques, then to caring for society, and the Irwān body was added.' },
        { ar: 'تتكوّن الهيئة من اثني عشر عضوًا: شيخٌ ومستشارون وعرفاء وغيرهم، وهي بمنزلة الإمام لكنّها لا تقيم الحدود.', fr: 'Le conseil compte douze membres (cheikh, conseillers, ‘urafā’ et autres) ; au rang de l’imam, il n’applique pourtant pas les ḥudūd.', en: 'The body has twelve members (sheikh, advisers, ‘urafā’ and others); it holds the imam’s place but does not carry out the ḥudūd.' },
      ],
    },
  ],
}
