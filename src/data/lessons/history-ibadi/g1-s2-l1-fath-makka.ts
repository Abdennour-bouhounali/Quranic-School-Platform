import type { Lesson } from '../../types'

// Source: Other ressources/Ibadite_History_S2.pdf, pages 1–12.
//   Pages 2–5  — نقض قريش للعهد، يوم الفتح، الفتح الأعظم.
//   Pages 6–8  — توجّه المشركين إلى مكّة، سهام مباغتة في وادي حنين، حصار الطائف.
//   Pages 10–12 — textbook scans «حجّة الوداع»: عام الوفود، فرض الحجّ، خطبة يوم عرفة، إرسال أسامة بن زيد، أتعرّف.
// Corrections to the slides:
//   • Page 4 says the 360 idols were found INSIDE the Kaaba; the authentic report (al-Bukhārī, Ibn Mas‘ūd) says AROUND it.
//   • Page 12 «فروة بن عمر» → فروة بن عمرو (al-Judhāmī).
//   • Page 10 (the pagans' ṭawāf unclothed) is kept in a wording that suits the age group.
// Added from outside the slides: the text of al-Tawba 9:25, because page 8 refers to "verses about Ḥunayn" without quoting them.
// Numbers that vary between reports (25 000 fighters, 140 000 pilgrims, 1100 km) are the textbook's, phrased with "about".
// No human figure is ever illustrated (CONTENT_GUIDELINES.md): the Prophet ﷺ and the Companions were present in every scene.

const IMG = '/images/lessons/fath-makka'

export const fathMakka: Lesson = {
  id: 'history-ibadi-g1-s2-l1',
  gradeId: 'history-ibadi-g1',
  moduleId: 'history-ibadi-g1',
  semesterId: 'history-ibadi-g1-s2',
  order: 1,
  status: 'published',
  estimatedMinutes: 50,
  cover: `${IMG}/hero.png`,
  coverAlt: {
    ar: 'بلدةٌ قديمة من بيوتٍ طينية في وادٍ بين جبالٍ جرداء عند شروق الشمس',
    fr: 'Une ancienne cité de maisons de terre dans une vallée entre des montagnes nues, au lever du soleil',
    en: 'An ancient town of mud-brick houses in a valley between bare mountains at sunrise',
  },
  title: { ar: 'فتح مكة وحجة الوداع', fr: 'La conquête de la Mecque et le pèlerinage d’adieu', en: 'The conquest of Makkah and the Farewell Pilgrimage' },
  description: {
    ar: 'عهدٌ يُنقض، ومدينةٌ تُفتح بالعفو، وسهامٌ مفاجئة في وادي حنين، ثمّ خطبةٌ لا تُنسى في عرفات.',
    fr: 'Un pacte rompu, une ville conquise par le pardon, des flèches surprises dans la vallée de Ḥunayn, puis un sermon inoubliable à ‘Arafāt.',
    en: 'A broken treaty, a city won through forgiveness, surprise arrows in the valley of Ḥunayn, then an unforgettable sermon at ‘Arafāt.',
  },

  sections: [
    // 01 — Hero (page 2)
    {
      kind: 'hero',
      id: 'hero',
      image: `${IMG}/hero.png`,
      imageAlt: {
        ar: 'بلدةٌ قديمة من بيوتٍ طينية في وادٍ بين جبالٍ جرداء عند شروق الشمس',
        fr: 'Une ancienne cité de maisons de terre dans une vallée entre des montagnes nues, au lever du soleil',
        en: 'An ancient town of mud-brick houses in a valley between bare mountains at sunrise',
      },
      title: { ar: 'إشكالية الدرس', fr: 'La question du cours', en: 'The lesson’s question' },
      question: { ar: 'كيف سيواجه محمد ﷺ خيانة قريش؟', fr: 'Comment Muhammad ﷺ va-t-il répondre à la trahison de Quraysh ?', en: 'How will Muhammad ﷺ respond to Quraysh’s betrayal?' },
      intro: {
        ar: 'لم يمرّ على صلح الحديبية سوى سنتين حتّى اعتدت قبيلةٌ من حلف قريش على قبيلةٍ من حلف المسلمين، فأعانت قريش حليفتها، وخانت عهدها مع رسول الله ﷺ.',
        fr: 'Deux ans à peine après la trêve d’al-Ḥudaybiya, une tribu alliée de Quraysh attaqua une tribu alliée des musulmans. Quraysh aida son alliée et trahit son pacte avec le Messager de Dieu ﷺ.',
        en: 'Only two years after the treaty of al-Ḥudaybiya, a tribe allied to Quraysh attacked a tribe allied to the Muslims. Quraysh helped its ally and betrayed its pact with the Messenger of God ﷺ.',
      },
    },

    // 02 — Missions
    {
      kind: 'missions',
      id: 'missions',
      title: { ar: 'خمس مهمّات', fr: 'Cinq missions', en: 'Five missions' },
      intro: { ar: 'اضغط على أيّ سؤال لتنتقل إلى محطّته في الدرس.', fr: 'Touche une question pour aller à l’étape qui y répond.', en: 'Tap any question to jump to the step that answers it.' },
      missions: [
        { id: 'm1', target: 'reading-breach', question: { ar: 'من نقض صلح الحديبية؟', fr: 'Qui a rompu la trêve ?', en: 'Who broke the treaty?' }, teaser: { ar: 'غارةٌ في الليل…', fr: 'Une attaque en pleine nuit…', en: 'A raid in the night…' } },
        { id: 'm2', target: 'reading-forgive', question: { ar: 'ماذا قال الرسول ﷺ لمن آذوه؟', fr: 'Que dit le Prophète ﷺ à ceux qui l’avaient persécuté ?', en: 'What did the Prophet ﷺ say to those who had harmed him?' }, teaser: { ar: 'كلمةٌ غيّرت القلوب.', fr: 'Une parole qui changea les cœurs.', en: 'Words that changed hearts.' } },
        { id: 'm3', target: 'reading-hunayn', question: { ar: 'هل تكفي الكثرة للنصر؟', fr: 'Le nombre suffit-il pour vaincre ?', en: 'Are great numbers enough to win?' }, teaser: { ar: 'الجواب في وادي حنين.', fr: 'La réponse est à Ḥunayn.', en: 'The answer is in Ḥunayn.' } },
        { id: 'm4', target: 'reading-hajj', question: { ar: 'كم مرّةً حجّ الرسول ﷺ؟', fr: 'Combien de fois le Prophète ﷺ fit-il le ḥajj ?', en: 'How many times did the Prophet ﷺ perform ḥajj?' }, teaser: { ar: 'العدد أصغر ممّا تظنّ!', fr: 'Moins que tu ne le crois !', en: 'Fewer than you might think!' } },
        { id: 'm5', target: 'reading-khutba', question: { ar: 'بماذا أوصى المسلمين يوم عرفة؟', fr: 'Que recommanda-t-il le jour de ‘Arafa ?', en: 'What did he advise on the day of ‘Arafa?' }, teaser: { ar: 'وصايا لنا نحن أيضًا.', fr: 'Des conseils pour nous aussi.', en: 'Advice for us too.' } },
      ],
    },

    // 03 — Reading: Quraysh breaks the pact (page 3)
    {
      kind: 'reading',
      id: 'reading-breach',
      title: { ar: 'اقرأ: نقض قريش للعهد', fr: 'Lis : Quraysh rompt le pacte', en: 'Read: Quraysh breaks the pact' },
      intro: { ar: 'أربع بطاقات تحكي كيف ضاع الصلح. اقرأ، ثمّ أكمل السلسلة!', fr: 'Quatre cartes racontent la fin de la trêve. Lis, puis complète la chaîne !', en: 'Four cards tell how the truce ended. Read, then complete the chain!' },
      image: `${IMG}/raid.png`,
      imageAlt: { ar: 'خيامٌ في الصحراء ليلًا قرب بئر، وجرّةٌ ونارٌ توشك أن تنطفئ تحت ضوء القمر', fr: 'Des tentes dans le désert la nuit, près d’un puits, une jarre et un feu mourant sous la lune', en: 'Tents in the desert at night near a well, a jar and a dying fire under the moon' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'ثمرة الصلح', fr: 'Le fruit de la trêve', en: 'The fruit of the truce' },
          text: {
            ar: 'استفاد المسلمون كثيرًا من صلح الحديبية، فراحوا يجوبون القبائل العربية يدعونها إلى الإسلام، فأجابهم الكثيرون.',
            fr: 'Les musulmans profitèrent beaucoup de la trêve d’al-Ḥudaybiya : ils parcoururent les tribus arabes pour les appeler à l’islam, et beaucoup répondirent.',
            en: 'The Muslims gained much from the treaty of al-Ḥudaybiya: they travelled among the Arab tribes calling them to Islam, and many answered.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'غارةٌ في الليل', fr: 'Une attaque de nuit', en: 'A night raid' },
          text: {
            ar: 'في تلك الأثناء اغتنمت قبيلة بني بكر، حليفة قريش، وضع السلاح في الصلح، فأغارت ليلًا على خزاعة، حليفة رسول الله ﷺ، فقتلت منهم عددًا، وفرّ من فرّ منهم نحو مكّة.',
            fr: 'Pendant ce temps, la tribu de Banū Bakr, alliée de Quraysh, profita de ce que les armes étaient déposées : elle attaqua de nuit Khuzā‘a, alliée du Messager de Dieu ﷺ, et en tua plusieurs. D’autres s’enfuirent vers la Mecque.',
            en: 'Meanwhile the tribe of Banū Bakr, allied to Quraysh, took advantage of the laying down of arms: it raided Khuzā‘a, the ally of the Messenger of God ﷺ, by night and killed several of them. Others fled towards Makkah.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'غدر قريش', fr: 'La trahison de Quraysh', en: 'Quraysh’s treachery' },
          text: {
            ar: 'لكنّ قريشًا غدرت بهم، فسلّمتهم لبني بكر ليقتلوهم. فنقضت بذلك صلح الحديبية المبرم مع محمد ﷺ.',
            fr: 'Mais Quraysh les trahit et les livra à Banū Bakr, qui les tua. Elle rompit ainsi la trêve conclue avec Muhammad ﷺ.',
            en: 'But Quraysh betrayed them and handed them over to Banū Bakr to be killed. In doing so it broke the treaty made with Muhammad ﷺ.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'النجدة والسرّ', fr: 'Le secours et le secret', en: 'Help and a secret' },
          text: {
            ar: 'أرسلت خزاعة بُديل بن ورقاء يستغيث رسول الله ﷺ، فأجابهم بأنّه سينصرهم. وأمر أصحابه بالتجهّز لفتح مكّة وبكتمان الخبر حتّى لا يصل إلى قريش فتستعدّ لقتاله. وكان يحبّ أن يدخل مكّة والبيت الحرام دون قتال ليطهّره من الأوثان.',
            fr: 'Khuzā‘a envoya Budayl ibn Warqā’ demander secours au Messager de Dieu ﷺ, qui promit de les défendre. Il ordonna à ses Compagnons de se préparer et de garder le secret, pour que Quraysh ne s’arme pas. Il souhaitait entrer à la Mecque et dans la Maison sacrée sans combat, pour la purifier des idoles.',
            en: 'Khuzā‘a sent Budayl ibn Warqā’ to ask the Messenger of God ﷺ for help, and he promised to support them. He told his Companions to prepare for Makkah and to keep it secret, so that Quraysh would not get ready to fight. He wished to enter Makkah and the Sacred House without fighting, to cleanse it of idols.',
          },
        },
      ],
    },

    // 04 — Chain (page 3)
    {
      kind: 'chain',
      id: 'breach-chain',
      title: { ar: 'كيف ضاع الصلح؟', fr: 'Comment la trêve fut-elle perdue ?', en: 'How was the truce lost?' },
      intro: { ar: 'كلّ حدثٍ يدفع الذي بعده. اختر ما حدث فعلًا.', fr: 'Chaque événement entraîne le suivant. Choisis ce qui s’est vraiment passé.', en: 'Each event pushes the next. Choose what really happened.' },
      start: { ar: 'العرب في هدنة، والمسلمون يدعون القبائل إلى الإسلام…', fr: 'La trêve règne, et les musulmans appellent les tribus à l’islam…', en: 'The truce holds, and the Muslims call the tribes to Islam…' },
      steps: [
        {
          id: 's1',
          prompt: { ar: 'من أغار ليلًا؟', fr: 'Qui attaqua de nuit ?', en: 'Who raided by night?' },
          correct: { ar: 'بنو بكر، حلفاء قريش', fr: 'Banū Bakr, alliés de Quraysh', en: 'Banū Bakr, allies of Quraysh' },
          distractors: [{ label: { ar: 'خزاعة، حلفاء المسلمين', fr: 'Khuzā‘a, alliés des musulmans', en: 'Khuzā‘a, allies of the Muslims' }, hint: { ar: 'خزاعة هي التي أُغير عليها.', fr: 'Khuzā‘a fut la victime de l’attaque.', en: 'Khuzā‘a was the one attacked.' } }],
        },
        {
          id: 's2',
          prompt: { ar: 'ماذا فعلت قريش بمن فرّ نحو مكّة؟', fr: 'Que fit Quraysh de ceux qui fuyaient vers la Mecque ?', en: 'What did Quraysh do with those who fled to Makkah?' },
          correct: { ar: 'سلّمتهم لبني بكر', fr: 'Elle les livra à Banū Bakr', en: 'Handed them to Banū Bakr' },
          distractors: [{ label: { ar: 'حمتهم وأكرمتهم', fr: 'Elle les protégea', en: 'Protected them' }, hint: { ar: 'لو حمتهم لبقي العهد قائمًا.', fr: 'Si elle les avait protégés, le pacte aurait tenu.', en: 'Had it protected them, the pact would have held.' } }],
        },
        {
          id: 's3',
          prompt: { ar: 'فماذا فعلت خزاعة؟', fr: 'Que fit alors Khuzā‘a ?', en: 'So what did Khuzā‘a do?' },
          correct: { ar: 'أرسلت بُديل بن ورقاء إلى الرسول ﷺ', fr: 'Elle envoya Budayl ibn Warqā’ au Prophète ﷺ', en: 'Sent Budayl ibn Warqā’ to the Prophet ﷺ' },
          distractors: [{ label: { ar: 'طلبت الصلح من قريش', fr: 'Elle demanda la paix à Quraysh', en: 'Asked Quraysh for peace' }, hint: { ar: 'استغاثت بحليفها.', fr: 'Elle appela son allié au secours.', en: 'It called on its ally for help.' } }],
        },
        {
          id: 's4',
          prompt: { ar: 'بماذا أمر الرسول ﷺ أصحابه؟', fr: 'Qu’ordonna le Prophète ﷺ ?', en: 'What did the Prophet ﷺ order?' },
          correct: { ar: 'التجهّز مع كتمان الخبر', fr: 'Se préparer en gardant le secret', en: 'To prepare and keep it secret' },
          distractors: [{ label: { ar: 'إعلان الخبر في كلّ القبائل', fr: 'L’annoncer à toutes les tribus', en: 'To announce it to every tribe' }, hint: { ar: 'كان يحبّ أن يدخل مكّة دون قتال، فلا تستعدّ قريش.', fr: 'Il voulait entrer sans combat, donc sans que Quraysh se prépare.', en: 'He wanted to enter without fighting, so Quraysh must not prepare.' } }],
        },
      ],
      ending: { ar: 'نقضت قريش العهد، فانفتح الطريق إلى مكّة.', fr: 'Quraysh a rompu le pacte : la route de la Mecque est ouverte.', en: 'Quraysh broke the pact, and the road to Makkah lay open.' },
    },

    // 05 — Reading: the day of the conquest (page 4)
    {
      kind: 'reading',
      id: 'reading-fath',
      title: { ar: 'اقرأ: يوم الفتح', fr: 'Lis : le jour de la conquête', en: 'Read: the day of the conquest' },
      intro: { ar: 'عشرة أيّامٍ من السير في رمضان… ثمّ صباحٌ عظيم.', fr: 'Dix jours de marche en Ramadan… puis un matin immense.', en: 'Ten days of marching in Ramadan… then a great morning.' },
      image: `${IMG}/road.png`,
      imageAlt: { ar: 'طريقٌ صحراويّ بين جبالٍ داكنة تحت شمسٍ قويّة، وجِمالٌ باركة', fr: 'Une piste du désert entre des montagnes sombres sous un soleil ardent, des chameaux agenouillés', en: 'A desert track between dark mountains under a strong sun, with kneeling camels' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'السير في رمضان', fr: 'En marche pendant Ramadan', en: 'Marching in Ramadan' },
          text: {
            ar: 'غادر المسلمون المدينة المنوّرة يوم العاشر من رمضان سنة 8 هـ قاصدين مكّة المكرّمة، وكانت بعض أيّام السفر شاقّة. ولمّا اقتربوا من مكّة تفاجأت قريش ولم تستطع فعل شيء.',
            fr: 'Les musulmans quittèrent Médine le 10 Ramadan de l’an 8 de l’Hégire pour la Mecque. Certains jours du voyage furent éprouvants. Quand ils approchèrent, Quraysh fut prise de court et ne put rien faire.',
            en: 'The Muslims left Madinah on 10 Ramadan 8 AH, heading for Makkah. Some days of the journey were hard. When they drew near, Quraysh was taken by surprise and could do nothing.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'أبو سفيان والأمان', fr: 'Abū Sufyān et la sécurité', en: 'Abū Sufyān and safety' },
          text: {
            ar: 'في ليلة العشرين من رمضان استعدّوا لدخول مكّة صباحًا. وقدم أبو سفيان للتفاوض دون جدوى، فعرض عليه الرسول ﷺ الإسلام فأسلم، وأعطاه الأمان: «من دخل دار أبي سفيان فهو آمن، ومن أغلق عليه بابه فهو آمن، ومن دخل المسجد الحرام فهو آمن».',
            fr: 'La nuit du 20 Ramadan, ils se préparèrent à entrer au matin. Abū Sufyān vint négocier, en vain ; le Prophète ﷺ lui proposa l’islam et il l’accepta. Il ﷺ accorda alors la sécurité : « Qui entre dans la maison d’Abū Sufyān est en sécurité ; qui ferme sa porte est en sécurité ; qui entre dans la Mosquée sacrée est en sécurité. »',
            en: 'On the night of 20 Ramadan they made ready to enter in the morning. Abū Sufyān came to negotiate, without success; the Prophet ﷺ offered him Islam and he accepted. Then he ﷺ granted safety: “Whoever enters Abū Sufyān’s house is safe, whoever closes his own door is safe, and whoever enters the Sacred Mosque is safe.”',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'من جميع الجهات', fr: 'De tous les côtés', en: 'From every side' },
          text: {
            ar: 'دخل المسلمون مكّة من جميع الجهات، بعد أن قسّمهم الرسول ﷺ على خمس مجموعات، وأوصاهم ألّا يقاتلوا إلّا من قاتلهم، حتّى اجتمعوا أمام الكعبة.',
            fr: 'Les musulmans entrèrent de tous les côtés : le Prophète ﷺ les avait répartis en cinq groupes et leur avait recommandé de ne combattre que ceux qui les attaqueraient. Ils se rejoignirent devant la Kaaba.',
            en: 'The Muslims entered from every side. The Prophet ﷺ had divided them into five groups and told them to fight only those who fought them. They came together in front of the Kaaba.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'جاء الحقّ', fr: 'La vérité est venue', en: 'Truth has come' },
          text: {
            ar: 'وكان حول الكعبة ثلاثمائةٍ وستّون صنمًا، فراح الرسول ﷺ يشير إليها بقوسه وهو يتلو: ﴿جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ إِنَّ الْبَاطِلَ كَانَ زَهُوقًا﴾، وأصحابه يحطّمون الأصنام الواحد تلو الآخر بالمعاول والفؤوس.',
            fr: 'Autour de la Kaaba se dressaient 360 idoles. Le Prophète ﷺ les désignait de son arc en récitant : « La vérité est venue et le faux a disparu ; le faux est voué à disparaître », et ses Compagnons les brisaient l’une après l’autre à coups de pioches et de haches.',
            en: 'Around the Kaaba stood 360 idols. The Prophet ﷺ pointed at them with his bow, reciting: “Truth has come and falsehood has vanished; falsehood is bound to vanish,” while his Companions broke the idols one after another with picks and axes.',
          },
        },
      ],
    },

    // 06 — Sorting (page 4)
    {
      kind: 'sorting',
      id: 'fath-order',
      title: { ar: 'رتّب أحداث الفتح', fr: 'Remets la conquête en ordre', en: 'Put the conquest in order' },
      intro: { ar: 'من الخروج من المدينة إلى تطهير البيت الحرام.', fr: 'Du départ de Médine à la purification de la Maison sacrée.', en: 'From leaving Madinah to cleansing the Sacred House.' },
      image: `${IMG}/rubble.png`,
      imageAlt: { ar: 'كومةٌ من الحجارة المحطّمة وفأسٌ في شعاع الشمس', fr: 'Un tas de pierres brisées et une hache dans un rayon de soleil', en: 'A heap of broken stone and an axe in a ray of sunlight' },
      items: [
        { id: 'o1', label: { ar: 'الخروج من المدينة يوم 10 رمضان', fr: 'Départ de Médine, le 10 Ramadan', en: 'Leaving Madinah on 10 Ramadan' } },
        { id: 'o2', label: { ar: 'أبو سفيان يأتي ثمّ يُسلم', fr: 'Abū Sufyān vient, puis embrasse l’islam', en: 'Abū Sufyān comes, then accepts Islam' } },
        { id: 'o3', label: { ar: 'خمس مجموعات تدخل مكّة', fr: 'Cinq groupes entrent à la Mecque', en: 'Five groups enter Makkah' } },
        { id: 'o4', label: { ar: 'الاجتماع أمام الكعبة', fr: 'Le rassemblement devant la Kaaba', en: 'Gathering in front of the Kaaba' } },
        { id: 'o5', label: { ar: 'تحطيم الأصنام', fr: 'La destruction des idoles', en: 'Breaking the idols' } },
      ],
      explanation: {
        ar: 'خرجوا يوم 10 رمضان سنة 8 هـ، وأسلم أبو سفيان ليلة العشرين، ثمّ دخلوا صباحًا في خمس مجموعات، واجتمعوا أمام الكعبة، وحُطّمت الأصنام.',
        fr: 'Départ le 10 Ramadan an 8 ; Abū Sufyān embrasse l’islam la nuit du 20 ; au matin, cinq groupes entrent, se rejoignent devant la Kaaba, et les idoles sont brisées.',
        en: 'They left on 10 Ramadan 8 AH; Abū Sufyān accepted Islam on the night of the 20th; in the morning five groups entered, met at the Kaaba, and the idols were broken.',
      },
    },

    // 07 — Reading: the greatest victory (page 5)
    {
      kind: 'reading',
      id: 'reading-forgive',
      title: { ar: 'اقرأ: الفتح الأعظم', fr: 'Lis : la plus grande victoire', en: 'Read: the greatest victory' },
      intro: { ar: 'من آذوه سنين طويلة واقفون أمامه الآن. ماذا سيفعل؟', fr: 'Ceux qui l’ont persécuté pendant des années sont là, devant lui. Que va-t-il faire ?', en: 'Those who harmed him for years now stand before him. What will he do?' },
      image: `${IMG}/door.png`,
      imageAlt: { ar: 'بابٌ خشبيّ قديم مفتوح في بيتٍ طينيّ يخرج منه ضوءٌ ذهبيّ', fr: 'Une vieille porte de bois ouverte dans une maison de terre, d’où sort une lumière dorée', en: 'An old wooden door standing open in a mud house, golden light coming out' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: '«ما ترون أنّي فاعلٌ بكم؟»', fr: '« Que pensez-vous que je vais faire de vous ? »', en: '“What do you think I will do with you?”' },
          text: {
            ar: 'أطلّ الرسول ﷺ على حشود المشركين وهو يتذكّر صنوف الأذى التي تعرّض لها هو وأصحابه منهم، فخاطبهم: «يا معشر قريش، ما ترون أنّي فاعلٌ بكم؟» قالوا: «خيرًا، أخٌ كريم وابن أخٍ كريم».',
            fr: 'Le Prophète ﷺ regarda la foule des polythéistes, se souvenant de tout ce que lui et ses Compagnons avaient subi. Il leur dit : « Ô gens de Quraysh, que pensez-vous que je vais faire de vous ? » Ils répondirent : « Du bien : tu es un frère généreux, fils d’un frère généreux. »',
            en: 'The Prophet ﷺ looked out over the crowds of polytheists, remembering all the harm he and his Companions had suffered from them. He said: “People of Quraysh, what do you think I will do with you?” They said: “Good: you are a noble brother, son of a noble brother.”',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'اذهبوا فأنتم الطلقاء', fr: '« Allez, vous êtes libres »', en: '“Go, you are free”' },
          text: {
            ar: 'فقال: «لا تثريب عليكم اليوم، اذهبوا فأنتم الطلقاء». أي: لا لوم عليكم، أنتم أحرار.',
            fr: 'Il dit : « Aucun reproche contre vous aujourd’hui. Allez, vous êtes libres (ṭulaqā’). »',
            en: 'He said: “No blame upon you today. Go, you are free (ṭulaqā’).”',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'أفواجًا أفواجًا', fr: 'En foules', en: 'In crowds' },
          text: {
            ar: 'ثمّ نزل قاصدًا المسجد الحرام، فإذا أغلب أهل مكّة يدخلون في دين الله أفواجًا، لِما رأوا من أخلاق الرسول ﷺ وعظمة جيش المسلمين. فكان صلح الحديبية فتحًا، ودخول مكّة نصرًا، ونزلت سورة النصر.',
            fr: 'Puis il se dirigea vers la Mosquée sacrée, et la plupart des Mecquois entrèrent en foule dans la religion de Dieu, touchés par le caractère du Prophète ﷺ et par la grandeur de l’armée musulmane. La trêve d’al-Ḥudaybiya avait été une ouverture, l’entrée à la Mecque fut une victoire, et la sourate an-Naṣr fut révélée.',
            en: 'Then he went to the Sacred Mosque, and most of the people of Makkah entered God’s religion in crowds, moved by the Prophet’s ﷺ character and the greatness of the Muslim army. The treaty of al-Ḥudaybiya had been an opening, the entry into Makkah a victory, and Sūrat an-Naṣr was revealed.',
          },
        },
      ],
    },

    // 08 — Verses (pages 4–5)
    {
      kind: 'verses',
      id: 'verses-fath',
      title: { ar: 'آيات الفتح', fr: 'Les versets de la conquête', en: 'Verses of the conquest' },
      intro: { ar: 'رتّب كلمات كلّ آية كما نزلت.', fr: 'Remets les mots de chaque verset dans l’ordre.', en: 'Put the words of each verse back in order.' },
      verses: [
        {
          id: 'v-haqq',
          context: { ar: 'تلاها الرسول ﷺ وهو يشير إلى الأصنام:', fr: 'Le Prophète ﷺ le récitait en désignant les idoles :', en: 'The Prophet ﷺ recited it, pointing at the idols:' },
          ref: { ar: 'الإسراء: 81', fr: 'al-Isrā’ 17:81', en: 'al-Isrā’ 17:81' },
          words: ['وَقُلْ', 'جَاءَ', 'الْحَقُّ', 'وَزَهَقَ', 'الْبَاطِلُ', 'إِنَّ', 'الْبَاطِلَ', 'كَانَ', 'زَهُوقًا'],
          meaning: { ar: 'إذا جاء الحقّ زال الباطل، فالباطل لا يدوم.', fr: 'Quand vient la vérité, le faux disparaît : il ne dure pas.', en: 'When truth comes, falsehood vanishes: it does not last.' },
        },
        {
          id: 'v-nasr1',
          context: { ar: 'نزلت بعد الفتح:', fr: 'Révélé après la conquête :', en: 'Revealed after the conquest:' },
          ref: { ar: 'النصر: 1', fr: 'an-Naṣr 110:1', en: 'an-Naṣr 110:1' },
          words: ['إِذَا', 'جَاءَ', 'نَصْرُ', 'اللَّهِ', 'وَالْفَتْحُ'],
          meaning: { ar: 'النصر من الله، والفتح هو فتح مكّة.', fr: 'La victoire vient de Dieu ; l’ouverture, c’est celle de la Mecque.', en: 'Victory comes from God, and the opening is that of Makkah.' },
        },
        {
          id: 'v-nasr2',
          context: { ar: 'عن أهل مكّة وهم يُسلمون:', fr: 'Au sujet des gens qui embrassent l’islam :', en: 'About the people accepting Islam:' },
          ref: { ar: 'النصر: 2', fr: 'an-Naṣr 110:2', en: 'an-Naṣr 110:2' },
          words: ['وَرَأَيْتَ', 'النَّاسَ', 'يَدْخُلُونَ', 'فِي', 'دِينِ', 'اللَّهِ', 'أَفْوَاجًا'],
          meaning: { ar: 'أفواجًا: جماعاتٍ جماعات.', fr: 'Afwājan : en groupes, en foules.', en: 'Afwājan: in groups, in crowds.' },
        },
        {
          id: 'v-nasr3',
          context: { ar: 'وماذا نفعل عند النصر؟', fr: 'Et que faire au moment de la victoire ?', en: 'And what should one do in victory?' },
          ref: { ar: 'النصر: 3', fr: 'an-Naṣr 110:3', en: 'an-Naṣr 110:3' },
          words: ['فَسَبِّحْ', 'بِحَمْدِ', 'رَبِّكَ', 'وَاسْتَغْفِرْهُ', 'إِنَّهُ', 'كَانَ', 'تَوَّابًا'],
          meaning: { ar: 'عند النصر نحمد الله ونستغفره، ولا نغترّ.', fr: 'Dans la victoire, on loue Dieu et on Lui demande pardon, sans orgueil.', en: 'In victory we praise God and ask His forgiveness, without pride.' },
        },
      ],
    },

    // 09 — Reading: Ḥunayn (pages 6–8)
    {
      kind: 'reading',
      id: 'reading-hunayn',
      title: { ar: 'اقرأ: غزوة حنين', fr: 'Lis : la bataille de Ḥunayn', en: 'Read: the battle of Ḥunayn' },
      intro: { ar: 'خطرٌ مفاجئ! كيف سيتعامل معه رسول الله ﷺ؟', fr: 'Un danger soudain ! Comment le Messager de Dieu ﷺ va-t-il y faire face ?', en: 'A sudden danger! How will the Messenger of God ﷺ deal with it?' },
      image: `${IMG}/hunayn.png`,
      imageAlt: { ar: 'وادٍ ضيّق بين منحدراتٍ صخرية عالية فيه أشجار وصخور', fr: 'Une vallée étroite entre de hautes parois rocheuses, avec des arbres et des rochers', en: 'A narrow valley between high rocky slopes, with trees and boulders' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'هوازن وثقيف تتجمّعان', fr: 'Hawāzin et Thaqīf se rassemblent', en: 'Hawāzin and Thaqīf gather' },
          text: {
            ar: 'لم يتحمّل من بقي من المشركين في ضواحي مكّة رؤيتها بين أيدي المسلمين. فتجمّعت قبائل هوازن وثقيف بوادي أوطاس بين الطائف ومكّة، وخرجت برجالها ونسائها وكلّ ما تملك، وبلغ عددهم نحو 25 ألف مقاتل.',
            fr: 'Les polythéistes des environs ne supportaient pas de voir la Mecque aux mains des musulmans. Les tribus de Hawāzin et Thaqīf se rassemblèrent dans la vallée d’Awṭās, entre Ṭā’if et la Mecque, avec hommes, femmes et tous leurs biens : environ 25 000 combattants.',
            en: 'The remaining polytheists around Makkah could not bear to see it in Muslim hands. The tribes of Hawāzin and Thaqīf gathered in the valley of Awṭās, between Ṭā’if and Makkah, bringing men, women and all they owned: about 25,000 fighters.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'الاستعداد', fr: 'Les préparatifs', en: 'Getting ready' },
          text: {
            ar: 'تجهّز الرسول ﷺ لملاقاتهم قبل أن يتحالفوا مع مشركي مكّة. فاستدعى مسلمي الفتح، ونادى في ألفين من الطلقاء، واستعار السلاح من مشركي مكّة، وانطلقوا نحو الطائف.',
            fr: 'Le Prophète ﷺ se prépara à les affronter avant qu’ils ne s’allient aux polythéistes de la Mecque. Il appela les musulmans de la conquête et deux mille des « libérés », emprunta des armes aux polythéistes mecquois, et l’on partit vers Ṭā’if.',
            en: 'The Prophet ﷺ prepared to meet them before they could ally with the polytheists of Makkah. He called up the Muslims of the conquest and two thousand of the “freed ones”, borrowed weapons from Makkah’s polytheists, and they set out towards Ṭā’if.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'العُجب بالكثرة', fr: 'La fierté du nombre', en: 'Pride in numbers' },
          text: {
            ar: 'فرحت الجموع بعددها الكبير وتعجّلت النصر والغنيمة، والرسول ﷺ ينبّههم إلى اليقظة والحذر. وأخذ العُجب والغرور نفوس بعضهم حتّى قالوا: «لن نُغلب اليوم من قلّة»، فنقص الحزم وأبطؤوا المسير، بينما سبقهم المشركون إلى وادي حنين وأخذوا أماكنهم.',
            fr: 'Heureuse d’être si nombreuse, la troupe se voyait déjà victorieuse et chargée de butin, alors que le Prophète ﷺ appelait à la vigilance. L’orgueil gagna certains : « Nous ne serons pas vaincus aujourd’hui à cause du petit nombre ! » On se relâcha, on ralentit… et l’ennemi arriva le premier à Ḥunayn et prit position.',
            en: 'Glad of their great numbers, the crowds already pictured victory and spoils, while the Prophet ﷺ warned them to stay alert. Pride took hold of some: “We will not be beaten today for lack of numbers!” They grew careless and slowed down, while the enemy reached Ḥunayn first and took up position.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'سهامٌ مباغتة', fr: 'Des flèches surprises', en: 'Surprise arrows' },
          text: {
            ar: 'ما إن غاب الجيش وسط الوادي حتّى باغتهم المشركون بالسهام والرماح، ثمّ هجم فرسانهم، ففرّ كثيرٌ من المسلمين وتشتّتت الصفوف. فنادى فيهم الرسول ﷺ، وعمّه العبّاس ينادي: «يا أصحاب الشجرة! يا أيّها الأنصار! الكرّة على نبيّكم!»',
            fr: 'À peine l’armée fut-elle au milieu de la vallée que flèches et lances s’abattirent, puis les cavaliers chargèrent. Beaucoup s’enfuirent et les rangs se défirent. Le Prophète ﷺ les appela, et son oncle al-‘Abbās criait : « Ô gens de l’Arbre ! Ô Anṣār ! Revenez vers votre Prophète ! »',
            en: 'No sooner was the army deep in the valley than arrows and spears rained down, then horsemen charged. Many fled and the ranks scattered. The Prophet ﷺ called out to them, and his uncle al-‘Abbās cried: “People of the Tree! O Anṣār! Come back to your Prophet!”',
          },
        },
        {
          id: 'p5',
          heading: { ar: 'مئةٌ ثابتون', fr: 'Cent hommes fermes', en: 'A steadfast hundred' },
          text: {
            ar: 'فعاد مئةٌ من أصحاب الرضوان واشتعلت الحرب، ورمى الرسول ﷺ حفنة ترابٍ على المشركين فدخلت عيونهم وأنوفهم، فانهزموا وفرّوا في كلّ اتّجاه، ودخل أكثرهم الطائف.',
            fr: 'Cent hommes du serment d’ar-Riḍwān revinrent, et le combat reprit. Le Prophète ﷺ jeta une poignée de terre vers l’ennemi, qui entra dans leurs yeux et leurs narines. Vaincus, ils s’enfuirent de tous côtés, la plupart vers Ṭā’if.',
            en: 'A hundred of the people of the Riḍwān pledge returned and the battle blazed again. The Prophet ﷺ threw a handful of dust at the enemy, which got into their eyes and noses. Defeated, they fled in every direction, most of them into Ṭā’if.',
          },
        },
      ],
    },

    // 10 — Explorer: the valley (pages 7–8)
    {
      kind: 'explorer',
      id: 'hunayn-explorer',
      title: { ar: 'اكتشف وادي حنين', fr: 'Explore la vallée de Ḥunayn', en: 'Explore the valley of Ḥunayn' },
      intro: { ar: 'اضغط على كلّ نقطة لتفهم ما جرى في هذا الوادي.', fr: 'Touche chaque point pour comprendre ce qui s’est passé dans cette vallée.', en: 'Tap each point to understand what happened in this valley.' },
      image: `${IMG}/hunayn.png`,
      imageAlt: { ar: 'وادٍ ضيّق بين منحدراتٍ صخرية عالية فيه أشجار وصخور', fr: 'Une vallée étroite entre de hautes parois rocheuses, avec des arbres et des rochers', en: 'A narrow valley between high rocky slopes, with trees and boulders' },
      hotspots: [
        { id: 'h-entry', x: 48, y: 90, label: { ar: 'مدخل الوادي', fr: 'L’entrée de la vallée', en: 'The valley entrance' }, description: { ar: 'دخل المسلمون دون أن يتحسّسوا الأخطار أو يأخذوا حذرهم من الكمائن.', fr: 'Les musulmans entrèrent sans guetter les dangers ni se méfier des embuscades.', en: 'The Muslims went in without scouting for danger or guarding against ambush.' } },
        { id: 'h-left', x: 17, y: 50, label: { ar: 'مخبأ الرماة', fr: 'La cachette des archers', en: 'The archers’ hiding place' }, description: { ar: 'وصل المشركون أوّلًا وأخذوا أماكنهم، ومنها انهالت السهام والرماح.', fr: 'L’ennemi arriva le premier et prit position : de là partirent flèches et lances.', en: 'The enemy arrived first and took position; from here came the arrows and spears.' } },
        { id: 'h-right', x: 80, y: 45, label: { ar: 'هجوم الفرسان', fr: 'La charge des cavaliers', en: 'The horsemen’s charge' }, description: { ar: 'بعد السهام هجم الفرسان، فتشتّتت الصفوف وفرّ كثيرون إلى الخلف.', fr: 'Après les flèches, les cavaliers chargèrent : les rangs se défirent et beaucoup reculèrent.', en: 'After the arrows the horsemen charged; the ranks scattered and many fell back.' } },
        { id: 'h-tree', x: 49, y: 48, label: { ar: '«يا أصحاب الشجرة!»', fr: '« Ô gens de l’Arbre ! »', en: '“People of the Tree!”' }, description: { ar: 'نادى العبّاس من بايعوا تحت شجرة الرضوان في الحديبية، فعاد منهم مئة وثبتوا.', fr: 'Al-‘Abbās appela ceux qui avaient prêté serment sous l’arbre, à al-Ḥudaybiya : cent d’entre eux revinrent et tinrent bon.', en: 'Al-‘Abbās called those who had pledged under the tree at al-Ḥudaybiya: a hundred came back and stood firm.' } },
        { id: 'h-exit', x: 62, y: 28, label: { ar: 'طريق الطائف', fr: 'La route de Ṭā’if', en: 'The road to Ṭā’if' }, description: { ar: 'انهزم المشركون وفرّوا في كلّ اتّجاه، ودخل أكثرهم حصن الطائف.', fr: 'Vaincus, les ennemis s’enfuirent de tous côtés ; la plupart entrèrent dans la forteresse de Ṭā’if.', en: 'Defeated, the enemy fled in every direction; most entered the fortress of Ṭā’if.' } },
      ],
    },

    // 11 — Balance (pages 7–8)
    {
      kind: 'balance',
      id: 'hunayn-balance',
      title: { ar: 'لماذا تعثّروا؟ ولماذا انتصروا؟', fr: 'Pourquoi ont-ils trébuché ? Pourquoi ont-ils vaincu ?', en: 'Why did they stumble? Why did they win?' },
      intro: { ar: 'ضع كلّ سببٍ في كفّته.', fr: 'Pose chaque cause sur son plateau.', en: 'Place each cause on its pan.' },
      left: { ar: 'سبب التعثّر', fr: 'Cause du revers', en: 'Cause of the setback' },
      right: { ar: 'سبب النصر', fr: 'Cause de la victoire', en: 'Cause of the victory' },
      weights: [
        { id: 'w1', side: 'left', text: { ar: 'العُجب بالكثرة', fr: 'La fierté du nombre', en: 'Pride in numbers' }, explanation: { ar: 'قال بعضهم: لن نُغلب اليوم من قلّة.', fr: 'Certains disaient : « Nous ne serons pas vaincus à cause du petit nombre. »', en: 'Some said: “We will not be beaten for lack of numbers.”' } },
        { id: 'w2', side: 'right', text: { ar: 'ثبات الرسول ﷺ ونداؤه', fr: 'La fermeté et l’appel du Prophète ﷺ', en: 'The Prophet’s ﷺ firmness and call' }, explanation: { ar: 'ثبت ونادى فيهم حتّى عادوا.', fr: 'Il tint bon et les appela jusqu’à leur retour.', en: 'He stood firm and called them until they returned.' } },
        { id: 'w3', side: 'left', text: { ar: 'ترك الحذر من الكمائن', fr: 'L’oubli des embuscades', en: 'Not guarding against ambush' }, explanation: { ar: 'دخلوا الوادي دون أن يتحسّسوا الأخطار.', fr: 'Ils entrèrent dans la vallée sans guetter le danger.', en: 'They entered the valley without scouting for danger.' } },
        { id: 'w4', side: 'right', text: { ar: 'عودة مئةٍ من أصحاب الرضوان', fr: 'Le retour de cent hommes d’ar-Riḍwān', en: 'The return of a hundred of ar-Riḍwān' }, explanation: { ar: 'لبّوا النداء فاشتعلت الحرب من جديد.', fr: 'Ils répondirent à l’appel et le combat reprit.', en: 'They answered the call and the battle blazed again.' } },
        { id: 'w5', side: 'left', text: { ar: 'إبطاء المسير', fr: 'Une marche ralentie', en: 'Slowing the march' }, explanation: { ar: 'فسبقهم المشركون إلى الوادي.', fr: 'L’ennemi arriva donc le premier dans la vallée.', en: 'So the enemy reached the valley first.' } },
        { id: 'w6', side: 'right', text: { ar: 'نداء العبّاس', fr: 'L’appel d’al-‘Abbās', en: 'The call of al-‘Abbās' }, explanation: { ar: '«يا أصحاب الشجرة! يا أيّها الأنصار!»', fr: '« Ô gens de l’Arbre ! Ô Anṣār ! »', en: '“People of the Tree! O Anṣār!”' } },
      ],
    },

    // 12 — Reading: the siege of Ṭā’if (page 8)
    {
      kind: 'reading',
      id: 'reading-taif',
      title: { ar: 'اقرأ: حصار الطائف', fr: 'Lis : le siège de Ṭā’if', en: 'Read: the siege of Ṭā’if' },
      intro: { ar: 'طلبوا منه أن يدعو عليهم… فدعا لهم!', fr: 'On lui demanda de prier contre eux… il pria pour eux !', en: 'They asked him to pray against them… he prayed for them!' },
      image: `${IMG}/taif.png`,
      imageAlt: { ar: 'حصنٌ قديم ببرجٍ مستدير على ربوةٍ خضراء', fr: 'Une forteresse ancienne à tour ronde sur une colline verte', en: 'An old fortress with a round tower on a green hill' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'عشرون يومًا', fr: 'Vingt jours', en: 'Twenty days' },
          text: {
            ar: 'لحق المسلمون الفارّين حتّى حصن الطائف، فحاصروهم عشرين يومًا وحاولوا فتحه، لكنّهم لم يفلحوا لتحصّن المشركين، فتركوه.',
            fr: 'Les musulmans poursuivirent les fuyards jusqu’à la forteresse de Ṭā’if et l’assiégèrent vingt jours, mais, l’ennemi étant bien retranché, ils ne purent la prendre et la laissèrent.',
            en: 'The Muslims followed those fleeing to the fortress of Ṭā’if and besieged it for twenty days, but the enemy was too well fortified, so they left it.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'دعاءٌ لا دعوةٌ عليهم', fr: 'Une prière en leur faveur', en: 'A prayer for them' },
          text: {
            ar: 'قالوا للرسول ﷺ: ادعُ عليهم. فقال: «اللهمّ اهدِ ثقيفًا وأتِ بهم مسلمين».',
            fr: 'On dit au Prophète ﷺ : « Prie contre eux ! » Il dit : « Ô Dieu, guide Thaqīf et amène-les musulmans. »',
            en: 'They said to the Prophet ﷺ: “Pray against them!” He said: “O God, guide Thaqīf and bring them as Muslims.”',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'هوازن تُسلم', fr: 'Hawāzin embrasse l’islam', en: 'Hawāzin accepts Islam' },
          text: {
            ar: 'عاد الرسول ﷺ إلى مكان الغنائم وانتظر أيّامًا قبل أن يوزّعها، فجاءت هوازن مسلمةً فأعاد إليها مالها، وقسّم باقي الغنائم.',
            fr: 'Le Prophète ﷺ revint au lieu du butin et attendit quelques jours avant de le partager. Hawāzin vint, devenue musulmane : il lui rendit ses biens, puis partagea le reste.',
            en: 'The Prophet ﷺ returned to where the spoils were and waited some days before sharing them out. Hawāzin came as Muslims, so he gave back their property and divided the rest.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'العودة إلى المدينة', fr: 'Le retour à Médine', en: 'Back to Madinah' },
          text: {
            ar: 'ثمّ أحرم معتمرًا إلى مكّة، واستعدّ للعودة إلى المدينة في 27 من ذي القعدة سنة 8 هـ. وأنزل الله آياتٍ تذكّر المسلمين بأحداث حنين ليتّعظوا: ﴿وَيَوْمَ حُنَيْنٍ إِذْ أَعْجَبَتْكُمْ كَثْرَتُكُمْ فَلَمْ تُغْنِ عَنكُمْ شَيْئًا﴾ [التوبة: 25].',
            fr: 'Il se mit en état de sacralisation pour une ‘umra à la Mecque, puis s’apprêta à rentrer à Médine le 27 Dhū al-Qa‘da de l’an 8. Dieu révéla des versets rappelant Ḥunayn, pour qu’on en tire la leçon : « …et le jour de Ḥunayn, quand vous étiez fiers de votre grand nombre, qui ne vous servit à rien » [at-Tawba 9:25].',
            en: 'He entered iḥrām for ‘umra in Makkah, then made ready to return to Madinah on 27 Dhū al-Qa‘da 8 AH. God revealed verses recalling Ḥunayn, as a lesson: “…and the day of Ḥunayn, when your great numbers pleased you, but they availed you nothing” [at-Tawba 9:25].',
          },
        },
      ],
    },

    // 13 — Journey (pages 4–8)
    {
      kind: 'journey',
      id: 'journey-year8',
      title: { ar: 'رحلة السنة الثامنة', fr: 'Le voyage de l’an 8', en: 'The journey of year 8' },
      intro: { ar: 'أجب عند كلّ محطّة لتواصل الطريق حتّى المدينة.', fr: 'Réponds à chaque étape pour continuer jusqu’à Médine.', en: 'Answer at each stop to travel on to Madinah.' },
      stops: [
        {
          id: 'makkah',
          name: { ar: 'مكّة', fr: 'La Mecque', en: 'Makkah' },
          image: `${IMG}/hero.png`,
          question: { ar: 'على كم مجموعةٍ قسّم الرسول ﷺ المسلمين لدخول مكّة؟', fr: 'En combien de groupes les musulmans entrèrent-ils à la Mecque ?', en: 'In how many groups did the Muslims enter Makkah?' },
          options: [
            { id: 'a', label: { ar: 'ثلاث', fr: 'Trois', en: 'Three' }, correct: false, hint: { ar: 'أكثر: دخلوا من جميع الجهات.', fr: 'Plus : ils entrèrent de tous les côtés.', en: 'More: they came in from every side.' } },
            { id: 'b', label: { ar: 'خمس', fr: 'Cinq', en: 'Five' }, correct: true },
            { id: 'c', label: { ar: 'عشر', fr: 'Dix', en: 'Ten' }, correct: false, hint: { ar: 'العشرة هي أيّام السير.', fr: 'Dix, c’est le nombre de jours de marche.', en: 'Ten is the number of days they marched.' } },
          ],
          reveal: { ar: 'خمس مجموعات، من جميع الجهات، ولا تقاتل إلّا من قاتلها.', fr: 'Cinq groupes, de tous les côtés, ne combattant que ceux qui les attaquent.', en: 'Five groups, from every side, fighting only those who fought them.' },
        },
        {
          id: 'hunayn',
          name: { ar: 'وادي حنين', fr: 'La vallée de Ḥunayn', en: 'The valley of Ḥunayn' },
          image: `${IMG}/hunayn.png`,
          question: { ar: 'أيّ القبائل حاربت المسلمين في حنين؟', fr: 'Quelles tribus combattirent les musulmans à Ḥunayn ?', en: 'Which tribes fought the Muslims at Ḥunayn?' },
          options: [
            { id: 'a', label: { ar: 'هوازن وثقيف', fr: 'Hawāzin et Thaqīf', en: 'Hawāzin and Thaqīf' }, correct: true },
            { id: 'b', label: { ar: 'الأوس والخزرج', fr: 'Al-Aws et al-Khazraj', en: 'Al-Aws and al-Khazraj' }, correct: false, hint: { ar: 'هؤلاء هم الأنصار في المدينة.', fr: 'Ce sont les Anṣār de Médine.', en: 'Those are the Anṣār of Madinah.' } },
            { id: 'c', label: { ar: 'خزاعة', fr: 'Khuzā‘a', en: 'Khuzā‘a' }, correct: false, hint: { ar: 'خزاعة حليفة المسلمين.', fr: 'Khuzā‘a était alliée des musulmans.', en: 'Khuzā‘a was allied to the Muslims.' } },
          ],
          reveal: { ar: 'تجمّعت هوازن وثقيف بوادي أوطاس، ثمّ كمنوا في حنين.', fr: 'Hawāzin et Thaqīf se rassemblèrent à Awṭās, puis tendirent une embuscade à Ḥunayn.', en: 'Hawāzin and Thaqīf gathered at Awṭās, then lay in ambush at Ḥunayn.' },
        },
        {
          id: 'taif',
          name: { ar: 'الطائف', fr: 'Ṭā’if', en: 'Ṭā’if' },
          image: `${IMG}/taif.png`,
          question: { ar: 'كم دام حصار الطائف؟', fr: 'Combien de temps dura le siège de Ṭā’if ?', en: 'How long did the siege of Ṭā’if last?' },
          options: [
            { id: 'a', label: { ar: 'يومين', fr: 'Deux jours', en: 'Two days' }, correct: false, hint: { ar: 'أطول بكثير.', fr: 'Bien plus long.', en: 'Much longer.' } },
            { id: 'b', label: { ar: 'سنة', fr: 'Un an', en: 'A year' }, correct: false, hint: { ar: 'أقلّ من شهر.', fr: 'Moins d’un mois.', en: 'Less than a month.' } },
            { id: 'c', label: { ar: 'عشرين يومًا', fr: 'Vingt jours', en: 'Twenty days' }, correct: true },
          ],
          reveal: { ar: 'حاصروه عشرين يومًا ثمّ تركوه، ودعا الرسول ﷺ لثقيف بالهداية.', fr: 'Vingt jours de siège, puis on le leva, et le Prophète ﷺ pria pour que Thaqīf soit guidée.', en: 'Twenty days, then they left, and the Prophet ﷺ prayed for Thaqīf to be guided.' },
        },
        {
          id: 'spoils',
          name: { ar: 'مكان الغنائم', fr: 'Le lieu du butin', en: 'Where the spoils were kept' },
          image: `${IMG}/delegations.png`,
          question: { ar: 'ماذا فعل الرسول ﷺ لمّا جاءت هوازن مسلمة؟', fr: 'Que fit le Prophète ﷺ quand Hawāzin vint, musulmane ?', en: 'What did the Prophet ﷺ do when Hawāzin came as Muslims?' },
          options: [
            { id: 'a', label: { ar: 'أعاد إليها مالها', fr: 'Il lui rendit ses biens', en: 'He gave back their property' }, correct: true },
            { id: 'b', label: { ar: 'طردها', fr: 'Il la chassa', en: 'He sent them away' }, correct: false, hint: { ar: 'تذكّر عفوه عن أهل مكّة.', fr: 'Souviens-toi de son pardon aux Mecquois.', en: 'Remember how he forgave the people of Makkah.' } },
            { id: 'c', label: { ar: 'أخذ منها مالًا أكثر', fr: 'Il lui prit davantage', en: 'He took more from them' }, correct: false, hint: { ar: 'بل كان كريمًا معها.', fr: 'Au contraire, il fut généreux.', en: 'On the contrary, he was generous.' } },
          ],
          reveal: { ar: 'انتظرها أيّامًا، ثمّ أعاد إليها مالها وقسّم الباقي.', fr: 'Il l’attendit quelques jours, lui rendit ses biens et partagea le reste.', en: 'He waited for them some days, returned their property and shared out the rest.' },
        },
      ],
      arrival: { ar: 'اعتمر الرسول ﷺ، ثمّ استعدّ للعودة إلى المدينة في 27 ذي القعدة سنة 8 هـ. أحسنت!', fr: 'Le Prophète ﷺ accomplit la ‘umra, puis s’apprêta à rentrer à Médine le 27 Dhū al-Qa‘da an 8. Bravo !', en: 'The Prophet ﷺ performed ‘umra, then made ready to return to Madinah on 27 Dhū al-Qa‘da 8 AH. Well done!' },
    },

    // 14 — Reading: the year of delegations (page 10)
    {
      kind: 'reading',
      id: 'reading-wufud',
      title: { ar: 'اقرأ: عام الوفود وفرض الحجّ', fr: 'Lis : l’année des délégations et le ḥajj', en: 'Read: the Year of Delegations and the ḥajj' },
      intro: { ar: 'في السنة التاسعة، صارت كلّ الطرق تؤدّي إلى المدينة.', fr: 'En l’an 9, tous les chemins mènent à Médine.', en: 'In year 9, every road led to Madinah.' },
      image: `${IMG}/delegations.png`,
      imageAlt: { ar: 'جِمالٌ باركة بسروجٍ ملوّنة قرب بلدةٍ بين النخيل تصل إليها الطرق', fr: 'Des chameaux agenouillés aux selles colorées près d’une cité entre les palmiers', en: 'Kneeling camels with colourful saddles near a town among palms' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'وفودٌ من كلّ مكان', fr: 'Des délégations de partout', en: 'Delegations from everywhere' },
          text: {
            ar: 'بعد عودة رسول الله ﷺ من تبوك صار جميع من في الجزيرة العربية يهابه، فقدمت إليه في المدينة وفودٌ من سادات القبائل وأشرافها وغيرهم. منهم من جاء يستطلع الأمر، أو يطلب الأمان، أو يسأل عن الدين، ومنهم من جاء يعلن إسلامه. فسُمّي هذا العام «عام الوفود».',
            fr: 'Après le retour du Messager de Dieu ﷺ de Tabūk, toute l’Arabie le respectait. Des délégations de chefs et de notables vinrent à Médine : pour s’informer, demander la sécurité, interroger sur la religion ou annoncer leur islam. On appela cette année « l’année des délégations ».',
            en: 'After the Messenger of God ﷺ returned from Tabūk, all of Arabia held him in awe. Delegations of chiefs, nobles and others came to Madinah: to see for themselves, to ask for safety, to ask about the religion, or to announce their Islam. That year was called “the Year of Delegations”.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'وجهٌ بشوش', fr: 'Un visage souriant', en: 'A cheerful face' },
          text: {
            ar: 'قابل الرسول ﷺ الوفود بحفاوة، ورغّبهم في الدين والتزام شرائعه، وبدت على وجهه السماحة والطلاقة والبشاشة. فعرف الناس رحابة الإسلام ودخلوا فيه فرادى وجماعات.',
            fr: 'Le Prophète ﷺ les accueillit chaleureusement et leur fit aimer la religion et ses règles, le visage ouvert, bienveillant et souriant. Les gens découvrirent la largeur de l’islam et y entrèrent, seuls ou en groupes.',
            en: 'The Prophet ﷺ welcomed them warmly and encouraged them in the religion and its laws, his face kind, open and cheerful. People came to know the breadth of Islam and entered it, alone and in groups.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'الله يفرض الحجّ', fr: 'Dieu prescrit le ḥajj', en: 'God prescribes the ḥajj' },
          text: {
            ar: 'شرع الله الحجّ في العام التاسع، فأرسل النبيّ ﷺ أبا بكر رضي الله عنه ليحجّ بالناس. ولم يكن المشركون قد مُنعوا بعدُ من حجّهم، فكره الرسول ﷺ أن يحجّ معهم وهم يطوفون عراةً، ولم يكن يأمن شرّ القبائل بعد.',
            fr: 'Dieu prescrivit le ḥajj en l’an 9, et le Prophète ﷺ envoya Abū Bakr (qu’Allah l’agrée) diriger les pèlerins. Les polythéistes n’en étaient pas encore exclus : il ﷺ n’aimait pas accomplir le ḥajj avec eux, car ils tournaient dévêtus autour de la Kaaba, et il redoutait encore l’hostilité de certaines tribus.',
            en: 'God prescribed the ḥajj in year 9, and the Prophet ﷺ sent Abū Bakr (may God be pleased with him) to lead the pilgrims. The polytheists had not yet been barred; he ﷺ disliked making the ḥajj alongside them, as they circled the Kaaba unclothed, and the tribes’ hostility was not yet over.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'عليّ يلحق بالركب', fr: '‘Alī rejoint la caravane', en: '‘Alī catches up with the caravan' },
          text: {
            ar: 'وبينما كان الحجيج في الطريق لحق بهم عليّ بن أبي طالب رضي الله عنه، ليُعلم أبا بكر بما نزل من الوحي: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّمَا الْمُشْرِكُونَ نَجَسٌ فَلَا يَقْرَبُوا الْمَسْجِدَ الْحَرَامَ بَعْدَ عَامِهِمْ هَٰذَا﴾ [التوبة: 28]. فكان آخر موسمٍ يحجّ فيه المشركون.',
            fr: 'En chemin, ‘Alī ibn Abī Ṭālib (qu’Allah l’agrée) rejoignit les pèlerins pour informer Abū Bakr de la révélation : les polythéistes ne devaient plus approcher de la Mosquée sacrée après cette année-là [at-Tawba 9:28]. Ce fut leur dernier pèlerinage.',
            en: 'On the way, ‘Alī ibn Abī Ṭālib (may God be pleased with him) caught up with the pilgrims to tell Abū Bakr what had been revealed: the polytheists were not to come near the Sacred Mosque after that year [at-Tawba 9:28]. It was the last season in which they made the pilgrimage.',
          },
        },
      ],
    },

    // 15 — Placement: which year? (pages 2–12)
    {
      kind: 'placement',
      id: 'which-year',
      title: { ar: 'في أيّ سنة؟', fr: 'En quelle année ?', en: 'In which year?' },
      intro: { ar: 'ضع كلّ حدثٍ في سنته: اسحبه، أو اضغط البطاقة ثمّ السنة.', fr: 'Place chaque événement dans son année : glisse-le, ou touche la carte puis l’année.', en: 'Put each event in its year: drag it, or tap the card and then the year.' },
      slots: [
        { id: 'y8', label: { ar: 'سنة 8 هـ', fr: 'An 8 H', en: 'Year 8 AH' } },
        { id: 'y9', label: { ar: 'سنة 9 هـ', fr: 'An 9 H', en: 'Year 9 AH' } },
        { id: 'y10', label: { ar: 'سنة 10 هـ', fr: 'An 10 H', en: 'Year 10 AH' } },
      ],
      cards: [
        { id: 'k1', slotId: 'y8', label: { ar: 'فتح مكّة', fr: 'La conquête de la Mecque', en: 'The conquest of Makkah' }, hint: { ar: 'بعد سنتين من الحديبية (6 هـ).', fr: 'Deux ans après al-Ḥudaybiya (an 6).', en: 'Two years after al-Ḥudaybiya (year 6).' } },
        { id: 'k2', slotId: 'y8', label: { ar: 'غزوة حنين', fr: 'La bataille de Ḥunayn', en: 'The battle of Ḥunayn' }, hint: { ar: 'بعد الفتح مباشرةً.', fr: 'Juste après la conquête.', en: 'Right after the conquest.' } },
        { id: 'k3', slotId: 'y9', label: { ar: 'عام الوفود', fr: 'L’année des délégations', en: 'The Year of Delegations' }, hint: { ar: 'بعد العودة من تبوك.', fr: 'Après le retour de Tabūk.', en: 'After the return from Tabūk.' } },
        { id: 'k4', slotId: 'y9', label: { ar: 'أبو بكر يحجّ بالناس', fr: 'Abū Bakr dirige le ḥajj', en: 'Abū Bakr leads the ḥajj' }, hint: { ar: 'في أوّل عامٍ فُرض فيه الحجّ.', fr: 'La première année où le ḥajj fut prescrit.', en: 'The first year the ḥajj was prescribed.' } },
        { id: 'k5', slotId: 'y10', label: { ar: 'حجّة الوداع', fr: 'Le pèlerinage d’adieu', en: 'The Farewell Pilgrimage' }, hint: { ar: 'في العام الذي بعد حجّ أبي بكر.', fr: 'L’année qui suit le ḥajj d’Abū Bakr.', en: 'The year after Abū Bakr’s ḥajj.' } },
      ],
    },

    // 16 — Reading: the Farewell Pilgrimage (pages 10–12)
    {
      kind: 'reading',
      id: 'reading-hajj',
      title: { ar: 'اقرأ: حجّة الوداع', fr: 'Lis : le pèlerinage d’adieu', en: 'Read: the Farewell Pilgrimage' },
      intro: { ar: 'كيف كانت حجّته ﷺ؟', fr: 'Comment fut son pèlerinage ﷺ ?', en: 'What was his ﷺ pilgrimage like?' },
      image: `${IMG}/arafat.png`,
      imageAlt: { ar: 'جبلٌ صخريّ صغير وسط سهلٍ صحراويّ واسع', fr: 'Une petite colline rocheuse au milieu d’une vaste plaine désertique', en: 'A small rocky hill in the middle of a wide desert plain' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'الأولى والأخيرة', fr: 'Le premier et le dernier', en: 'The first and the last' },
          text: {
            ar: 'أجّل الرسول ﷺ حجّه إلى العام العاشر لِحِكَمٍ أرادها الله تعالى، فكانت حجّته الأولى والأخيرة. وأراد أن يحجّ بالناس ويبيّن لهم مناسكهم وطريقة الحجّ.',
            fr: 'Le Prophète ﷺ reporta son ḥajj à l’an 10, pour des sagesses voulues par Dieu : ce fut le premier et le dernier de sa vie. Il voulait diriger les gens et leur montrer les rites et la manière du ḥajj.',
            en: 'The Prophet ﷺ postponed his ḥajj to year 10, for wise reasons that God willed: it was the first and last of his life. He wanted to lead the people and show them the rites and how to perform the ḥajj.',
          },
        },
        {
          id: 'p2',
          heading: { ar: '«لبّيك اللهمّ لبّيك»', fr: '« Labbayka Allāhumma labbayk »', en: '“Labbayka Allāhumma labbayk”' },
          text: {
            ar: 'خرج ومعه نحو 140 ألف مسلم، فاغتسل وصلّى ركعتين. وفي الطريق أتاه جبريل عليه السلام فقال له: صلِّ هنا ركعتين وقل: «لبّيك اللهمّ حجًّا وعمرة». فكان ﷺ يردّد: «لبّيك اللهمّ لبّيك، لبّيك لا شريك لك لبّيك»، والمسلمون يردّدون خلفه.',
            fr: 'Il partit avec environ 140 000 musulmans, fit le ghusl et pria deux rak‘āt. En chemin, Jibrīl (paix sur lui) vint lui dire : « Prie ici deux rak‘āt et dis : Me voici, ô Dieu, pour un ḥajj et une ‘umra. » Il ﷺ répétait : « Me voici, ô Dieu, me voici. Me voici, Tu n’as pas d’associé, me voici », et les musulmans répétaient après lui.',
            en: 'He set out with about 140,000 Muslims, made ghusl and prayed two rak‘āt. On the way Jibrīl (peace be upon him) came and told him: “Pray two rak‘āt here and say: Here I am, O God, for ḥajj and ‘umra.” He ﷺ kept repeating: “Here I am, O God, here I am. Here I am, You have no partner, here I am,” and the Muslims repeated after him.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'ليقتدي به الناس', fr: 'Pour qu’on suive son exemple', en: 'So that people could follow him' },
          text: {
            ar: 'دخل مكّة وأدّى مناسكه على ناقته ليراه الناس ويقتدوا به فيما يفعل، حتّى أتمّ المناسك كلّها.',
            fr: 'Il entra à la Mecque et accomplit ses rites sur sa chamelle, pour que les gens le voient et l’imitent, jusqu’à terminer tous les rites.',
            en: 'He entered Makkah and performed his rites on his she-camel, so that people could see him and follow what he did, until he had completed them all.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'كلماتٌ نتعرّف عليها', fr: 'Des mots à connaître', en: 'Words to know' },
          text: {
            ar: 'الحجّ: القصد إلى البيت الحرام والتقرّب إلى الله فيه بعباداتٍ معيّنة في وقتٍ معلوم، وهو الركن الخامس في الإسلام. والمناسك: عباداتٌ تؤدّى في موسم الحجّ تقرّبًا إلى الله.',
            fr: 'Le ḥajj : se rendre à la Maison sacrée pour se rapprocher de Dieu par des adorations précises, à un moment fixé ; c’est le cinquième pilier de l’islam. Les manāsik : les adorations accomplies pendant la saison du ḥajj.',
            en: 'Ḥajj: going to the Sacred House to draw near to God through set acts of worship at a known time; it is the fifth pillar of Islam. Manāsik: the acts of worship performed in the ḥajj season.',
          },
        },
      ],
    },

    // 17 — Sorting: the path of the ḥajj (diagram of page 11)
    {
      kind: 'sorting',
      id: 'hajj-order',
      title: { ar: 'طريق الحاجّ', fr: 'Le chemin du pèlerin', en: 'The pilgrim’s path' },
      intro: { ar: 'رتّب محطّات الحجّ كما في مخطّط الكتاب.', fr: 'Remets les étapes du ḥajj dans l’ordre du schéma du manuel.', en: 'Put the ḥajj stops in the order of the textbook diagram.' },
      items: [
        { id: 'h1', label: { ar: 'المسجد الحرام وزمزم', fr: 'La Mosquée sacrée et Zamzam', en: 'The Sacred Mosque and Zamzam' } },
        { id: 'h2', label: { ar: 'الصفا والمروة', fr: 'Aṣ-Ṣafā et al-Marwa', en: 'Aṣ-Ṣafā and al-Marwa' } },
        { id: 'h3', label: { ar: 'منى، قبل عرفات', fr: 'Minā, avant ‘Arafāt', en: 'Minā, before ‘Arafāt' } },
        { id: 'h4', label: { ar: 'عرفات', fr: '‘Arafāt', en: '‘Arafāt' } },
        { id: 'h5', label: { ar: 'مزدلفة', fr: 'Muzdalifa', en: 'Muzdalifa' } },
        { id: 'h6', label: { ar: 'العقبة، بعد العودة إلى منى', fr: 'Al-‘Aqaba, après le retour à Minā', en: 'Al-‘Aqaba, after returning to Minā' } },
        { id: 'h7', label: { ar: 'العودة إلى الكعبة', fr: 'Le retour à la Kaaba', en: 'Back to the Kaaba' } },
      ],
      explanation: {
        ar: 'من المسجد الحرام وزمزم إلى الصفا والمروة، ثمّ منى، فعرفات، فمزدلفة، ثمّ منى والعقبة، وأخيرًا الكعبة.',
        fr: 'De la Mosquée sacrée et Zamzam à aṣ-Ṣafā et al-Marwa, puis Minā, ‘Arafāt, Muzdalifa, de nouveau Minā et al-‘Aqaba, et enfin la Kaaba.',
        en: 'From the Sacred Mosque and Zamzam to aṣ-Ṣafā and al-Marwa, then Minā, ‘Arafāt, Muzdalifa, Minā again and al-‘Aqaba, and finally the Kaaba.',
      },
    },

    // 18 — Reading: the sermon (page 11)
    {
      kind: 'reading',
      id: 'reading-khutba',
      title: { ar: 'اقرأ: خطبة يوم عرفة', fr: 'Lis : le sermon du jour de ‘Arafa', en: 'Read: the sermon of the day of ‘Arafa' },
      intro: { ar: 'اسمع هذه الوصايا كأنّها لك.', fr: 'Écoute ces conseils comme s’ils t’étaient adressés.', en: 'Listen to this advice as if it were meant for you.' },
      image: `${IMG}/arafat.png`,
      imageAlt: { ar: 'جبلٌ صخريّ صغير وسط سهلٍ صحراويّ واسع', fr: 'Une petite colline rocheuse au milieu d’une vaste plaine désertique', en: 'A small rocky hill in the middle of a wide desert plain' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'كأنّه وداع', fr: 'Comme un adieu', en: 'Like a farewell' },
          text: {
            ar: 'لمّا كان الرسول ﷺ بعرفات خطب خطبةً قال فيها: «أيّها الناس، اسمعوا قولي، فإنّي لا أدري لعلّي لا ألقاكم بعد عامي هذا».',
            fr: 'À ‘Arafāt, le Prophète ﷺ prononça un sermon : « Ô gens, écoutez mes paroles, car je ne sais pas si je vous rencontrerai encore après cette année. »',
            en: 'At ‘Arafāt the Prophet ﷺ gave a sermon in which he said: “O people, listen to my words, for I do not know whether I shall meet you again after this year.”',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'الدماء والأموال', fr: 'Les vies et les biens', en: 'Lives and property' },
          text: {
            ar: '«أيّها الناس، إنّ دماءكم وأموالكم حرامٌ عليكم إلى أن تلقوا ربّكم، كحرمة يومكم هذا، في شهركم هذا، في بلدكم هذا. ألا هل بلّغت؟ اللهمّ فاشهد».',
            fr: '« Ô gens, vos vies et vos biens sont sacrés, jusqu’à ce que vous rencontriez votre Seigneur, comme sont sacrés ce jour, ce mois et cette cité. Ai-je transmis ? Ô Dieu, sois témoin. »',
            en: '“O people, your lives and your property are sacred until you meet your Lord, as sacred as this day, this month and this land of yours. Have I conveyed it? O God, bear witness.”',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'احذروا الصغائر', fr: 'Attention aux petites fautes', en: 'Beware of small sins' },
          text: {
            ar: '«إنّ الشيطان قد يئس أن يُعبد في أرضكم هذه، ولكنّه قد رضي أن يُطاع فيما سوى ذلك ممّا تحقرون من أعمالكم، فاحذروه على دينكم». وما تحقرون: صغائر الذنوب، وهي بالكثرة والإصرار تُعدّ من الكبائر.',
            fr: '« Le diable a perdu l’espoir d’être adoré sur votre terre, mais il se contente d’être obéi dans ce que vous méprisez de vos actes : méfiez-vous de lui pour votre religion. » Il s’agit des petits péchés qui, répétés avec obstination, comptent parmi les grands.',
            en: '“Satan has despaired of being worshipped in this land of yours, but he is content to be obeyed in the deeds you think small, so beware of him for your religion.” These are minor sins, which count among the major ones when repeated and insisted upon.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'وصايا كثيرة', fr: 'De nombreux conseils', en: 'Much advice' },
          text: {
            ar: 'ونهى عن قتال المسلمين بعضهم لبعض، وأوصى بإكرام المرأة، ونهى عن أكل مال الغير، وأمر بالالتزام بكتاب الله وسنّته. وبيّن أنّهم سواسية، والأفضل عند الله هو التقيّ الورع: الذي يخاف الله بطاعة أوامره والابتعاد عمّا نهى عنه.',
            fr: 'Il interdit aux musulmans de se combattre, recommanda d’honorer la femme, interdit de s’emparer du bien d’autrui et ordonna de s’attacher au Livre de Dieu et à sa Sunna. Il expliqua que tous sont égaux, et que le meilleur auprès de Dieu est le pieux scrupuleux : celui qui craint Dieu, obéit à Ses ordres et s’éloigne de ce qu’Il a interdit.',
            en: 'He forbade Muslims to fight one another, urged them to honour women, forbade taking others’ property, and ordered them to hold to God’s Book and his Sunna. He made clear that all are equal, and that the best before God is the pious and careful one: who fears God by obeying His commands and staying away from what He forbade.',
          },
        },
      ],
    },

    // 19 — Swipe (page 11)
    {
      kind: 'swipe',
      id: 'khutba-swipe',
      title: { ar: 'أوصى به أم نهى عنه؟', fr: 'Recommandé ou interdit ?', en: 'Advised or forbidden?' },
      intro: { ar: 'ماذا قال الرسول ﷺ في خطبته؟ اسحب كلّ بطاقةٍ إلى جهتها.', fr: 'Qu’a dit le Prophète ﷺ dans son sermon ? Glisse chaque carte du bon côté.', en: 'What did the Prophet ﷺ say in his sermon? Swipe each card to its side.' },
      left: { label: { ar: 'أوصى به', fr: 'Il l’a recommandé', en: 'He advised it' }, tag: { ar: 'أوصى', fr: 'À faire', en: 'Do' } },
      right: { label: { ar: 'نهى عنه', fr: 'Il l’a interdit', en: 'He forbade it' }, tag: { ar: 'نهى', fr: 'À éviter', en: 'Avoid' } },
      cards: [
        { id: 'c1', side: 'left', who: { ar: 'في البيت', fr: 'À la maison', en: 'At home' }, deed: { ar: 'إكرام المرأة', fr: 'Honorer la femme', en: 'Honouring women' }, explanation: { ar: 'أوصى بإكرام المرأة.', fr: 'Il recommanda d’honorer la femme.', en: 'He urged them to honour women.' } },
        { id: 'c2', side: 'right', who: { ar: 'في السوق', fr: 'Au marché', en: 'In the market' }, deed: { ar: 'أكل مال الغير', fr: 'Prendre le bien d’autrui', en: 'Taking other people’s property' }, explanation: { ar: '«إنّ دماءكم وأموالكم حرامٌ عليكم».', fr: '« Vos vies et vos biens sont sacrés. »', en: '“Your lives and your property are sacred.”' } },
        { id: 'c3', side: 'left', who: { ar: 'في الدين', fr: 'Dans la religion', en: 'In religion' }, deed: { ar: 'الالتزام بكتاب الله وسنّة نبيّه', fr: 'S’attacher au Livre de Dieu et à la Sunna', en: 'Holding to God’s Book and the Sunna' }, explanation: { ar: 'أمر بالالتزام بهما.', fr: 'Il ordonna de s’y attacher.', en: 'He ordered them to hold to both.' } },
        { id: 'c4', side: 'right', who: { ar: 'بين المسلمين', fr: 'Entre musulmans', en: 'Among Muslims' }, deed: { ar: 'قتال بعضهم لبعض', fr: 'Se combattre les uns les autres', en: 'Fighting one another' }, explanation: { ar: 'نهى المسلمين أن يقاتل بعضهم بعضًا.', fr: 'Il interdit aux musulmans de se combattre.', en: 'He forbade Muslims to fight each other.' } },
        { id: 'c5', side: 'left', who: { ar: 'مع الناس', fr: 'Avec les gens', en: 'With people' }, deed: { ar: 'معاملتهم سواسيةً', fr: 'Les traiter en égaux', en: 'Treating them as equals' }, explanation: { ar: 'بيّن أنّهم سواسية، والأفضل هو الأتقى.', fr: 'Il expliqua que tous sont égaux ; le meilleur est le plus pieux.', en: 'He made clear all are equal; the best is the most pious.' } },
        { id: 'c6', side: 'right', who: { ar: 'مع النفس', fr: 'Avec soi-même', en: 'With oneself' }, deed: { ar: 'الاستهانة بصغائر الذنوب', fr: 'Mépriser les petits péchés', en: 'Making light of small sins' }, explanation: { ar: 'حذّر من طاعة الشيطان فيما نحقره من أعمالنا.', fr: 'Il mit en garde contre l’obéissance au diable dans ce qu’on croit sans importance.', en: 'He warned against obeying Satan in what we think is small.' } },
      ],
    },

    // 20 — Reading: Usāma's army (pages 11–12)
    {
      kind: 'reading',
      id: 'reading-usama',
      title: { ar: 'اقرأ: قائدٌ شابّ', fr: 'Lis : un jeune commandant', en: 'Read: a young commander' },
      intro: { ar: 'عمره لا يتجاوز الثامنة عشرة… ويقود جيشًا!', fr: 'Il n’a pas plus de dix-huit ans… et il commande une armée !', en: 'No older than eighteen… and leading an army!' },
      image: `${IMG}/usama.png`,
      imageAlt: { ar: 'حصانٌ مسرّج عند نخلة، وبجانبه ترسٌ وخيامٌ مطويّة', fr: 'Un cheval sellé près d’un palmier, à côté d’un bouclier et de tentes roulées', en: 'A saddled horse by a palm tree, with a shield and rolled tents beside it' },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'لماذا هذا الجيش؟', fr: 'Pourquoi cette armée ?', en: 'Why this army?' },
          text: {
            ar: 'لمّا أتمّ الرسول ﷺ والمسلمون مناسكهم عادوا إلى المدينة. وبعدها مباشرةً جهّز جيشًا ليرسله إلى الروم، بعد أن قتلوا ظلمًا وعدوانًا والي معان فروة بن عمرو، حين أعلن هو ومن معه إسلامهم.',
            fr: 'Les rites achevés, le Prophète ﷺ et les musulmans rentrèrent à Médine. Aussitôt, il prépara une armée contre les Byzantins, qui avaient tué injustement le gouverneur de Ma‘ān, Farwa ibn ‘Amr, quand lui et les siens avaient annoncé leur islam.',
            en: 'When the Prophet ﷺ and the Muslims had completed their rites they returned to Madinah. Straight away he prepared an army to send against the Byzantines, who had unjustly killed the governor of Ma‘ān, Farwa ibn ‘Amr, when he and those with him announced their Islam.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'أسامة بن زيد', fr: 'Usāma ibn Zayd', en: 'Usāma ibn Zayd' },
          text: {
            ar: 'جهّز الجيش في صفر سنة 11 هـ، وأمّر عليه أسامة بن زيد رضي الله عنه، وعمره لم يتجاوز الثامنة عشرة.',
            fr: 'L’armée fut prête en Ṣafar de l’an 11, sous le commandement d’Usāma ibn Zayd (qu’Allah l’agrée), qui n’avait pas plus de dix-huit ans.',
            en: 'The army was made ready in Ṣafar 11 AH under the command of Usāma ibn Zayd (may God be pleased with him), who was no more than eighteen.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'رحلةٌ من شهرين', fr: 'Un voyage de deux mois', en: 'A two-month journey' },
          text: {
            ar: 'خرج الجيش صوب الشام في رحلةٍ ستستغرق شهرين ذهابًا وإيابًا، من دون رسول الله ﷺ، لحمّى أصابته فأقعدته الفراش.',
            fr: 'L’armée partit vers le Shām pour un voyage de deux mois aller-retour, sans le Messager de Dieu ﷺ, qu’une fièvre retenait au lit.',
            en: 'The army set out for Shām on a journey of two months there and back, without the Messenger of God ﷺ, whom a fever had confined to bed.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'أين معان؟', fr: 'Où est Ma‘ān ?', en: 'Where is Ma‘ān?' },
          text: {
            ar: 'معان مدينةٌ أردنية قديمة، كانت عاصمةً لمملكةٍ قديمة ثمّ مدينةً هامّة للغساسنة تحت سلطة الروم، وتبعد عن المدينة المنوّرة نحو 1100 كيلومتر.',
            fr: 'Ma‘ān est une ancienne ville de Jordanie : capitale d’un royaume antique, puis ville importante des Ghassanides sous l’autorité byzantine, à environ 1 100 km de Médine.',
            en: 'Ma‘ān is an old city in Jordan: once the capital of an ancient kingdom, then an important city of the Ghassanids under Byzantine rule, about 1,100 km from Madinah.',
          },
        },
      ],
    },

    // 21 — Memory (whole lesson)
    {
      kind: 'memory',
      id: 'people-memory',
      title: { ar: 'من هؤلاء؟', fr: 'Qui sont-ils ?', en: 'Who are they?' },
      intro: { ar: 'احفظ كلّ اسمٍ ودوره قبل أن تنقلب البطاقات!', fr: 'Mémorise chaque nom et son rôle avant que les cartes ne se retournent !', en: 'Memorise each name and role before the cards flip!' },
      cards: [
        { id: 'budayl', label: { ar: 'بُديل بن ورقاء', fr: 'Budayl ibn Warqā’', en: 'Budayl ibn Warqā’' }, category: { ar: 'رسول خزاعة', fr: 'Envoyé de Khuzā‘a', en: 'Khuzā‘a’s envoy' } },
        { id: 'abbas', label: { ar: 'العبّاس', fr: 'Al-‘Abbās', en: 'Al-‘Abbās' }, category: { ar: 'المنادي في حنين', fr: 'La voix de Ḥunayn', en: 'The caller at Ḥunayn' } },
        { id: 'abubakr', label: { ar: 'أبو بكر', fr: 'Abū Bakr', en: 'Abū Bakr' }, category: { ar: 'أمير حجّ السنة 9', fr: 'Chef du ḥajj, an 9', en: 'Leader of the ḥajj, year 9' } },
        { id: 'ali', label: { ar: 'عليّ بن أبي طالب', fr: '‘Alī ibn Abī Ṭālib', en: '‘Alī ibn Abī Ṭālib' }, category: { ar: 'لحق بالحجيج بالوحي', fr: 'Apporta la révélation', en: 'Brought the revelation' } },
        { id: 'usama', label: { ar: 'أسامة بن زيد', fr: 'Usāma ibn Zayd', en: 'Usāma ibn Zayd' }, category: { ar: 'القائد الشابّ', fr: 'Le jeune commandant', en: 'The young commander' } },
        { id: 'farwa', label: { ar: 'فروة بن عمرو', fr: 'Farwa ibn ‘Amr', en: 'Farwa ibn ‘Amr' }, category: { ar: 'والي معان', fr: 'Gouverneur de Ma‘ān', en: 'Governor of Ma‘ān' } },
      ],
      rounds: [
        { id: 'r1', question: { ar: 'أين بطاقتا من ارتبط اسمهما بحجّ السنة التاسعة؟', fr: 'Où sont les deux hommes liés au ḥajj de l’an 9 ?', en: 'Where are the two men linked to the ḥajj of year 9?' }, correctIds: ['abubakr', 'ali'] },
        { id: 'r2', question: { ar: 'أين القائد الذي لم يتجاوز الثامنة عشرة؟', fr: 'Où est le commandant qui n’avait pas plus de 18 ans ?', en: 'Where is the commander who was no more than 18?' }, correctIds: ['usama'] },
        { id: 'r3', question: { ar: 'أين الذي نادى: «يا أصحاب الشجرة»؟', fr: 'Où est celui qui cria : « Ô gens de l’Arbre » ?', en: 'Where is the one who cried “People of the Tree”?' }, correctIds: ['abbas'] },
      ],
    },

    // 22 — Timeline
    {
      kind: 'timeline',
      id: 'timeline',
      title: { ar: 'من الفتح إلى الوداع', fr: 'De la conquête à l’adieu', en: 'From the conquest to the farewell' },
      intro: { ar: 'اضغط على كلّ محطّة لتراجع ما حدث.', fr: 'Touche chaque étape pour revoir ce qui s’est passé.', en: 'Tap each stop to review what happened.' },
      steps: [
        { id: 't1', period: { ar: 'رمضان 8 هـ', fr: 'Ramadan an 8', en: 'Ramadan 8 AH' }, label: { ar: 'فتح مكّة', fr: 'La conquête de la Mecque', en: 'The conquest of Makkah' }, detail: { ar: 'خرجوا يوم 10 رمضان، ودخلوا مكّة بعد عشرة أيّام، وعفا الرسول ﷺ عن أهلها.', fr: 'Départ le 10 Ramadan, entrée dix jours plus tard ; le Prophète ﷺ pardonna aux habitants.', en: 'They left on 10 Ramadan and entered ten days later; the Prophet ﷺ forgave its people.' } },
        { id: 't2', period: { ar: 'بعد الفتح', fr: 'Après la conquête', en: 'After the conquest' }, label: { ar: 'حنين والطائف', fr: 'Ḥunayn et Ṭā’if', en: 'Ḥunayn and Ṭā’if' }, detail: { ar: 'كمينٌ ثمّ نصر، ثمّ حصار الطائف عشرين يومًا.', fr: 'Une embuscade, puis la victoire, puis vingt jours de siège à Ṭā’if.', en: 'An ambush, then victory, then a twenty-day siege of Ṭā’if.' } },
        { id: 't3', period: { ar: '27 ذو القعدة 8 هـ', fr: '27 Dhū al-Qa‘da an 8', en: '27 Dhū al-Qa‘da 8 AH' }, label: { ar: 'العودة إلى المدينة', fr: 'Le retour à Médine', en: 'Return to Madinah' }, detail: { ar: 'بعد عمرةٍ في مكّة وإعادة مال هوازن إليها.', fr: 'Après une ‘umra et la restitution des biens de Hawāzin.', en: 'After an ‘umra and returning Hawāzin’s property.' } },
        { id: 't4', period: { ar: '9 هـ', fr: 'An 9', en: '9 AH' }, label: { ar: 'عام الوفود وفرض الحجّ', fr: 'Les délégations et le ḥajj prescrit', en: 'Delegations and the ḥajj prescribed' }, detail: { ar: 'القبائل تأتي إلى المدينة، وأبو بكر رضي الله عنه يحجّ بالناس.', fr: 'Les tribus viennent à Médine ; Abū Bakr (qu’Allah l’agrée) dirige le ḥajj.', en: 'The tribes come to Madinah; Abū Bakr (may God be pleased with him) leads the ḥajj.' } },
        { id: 't5', period: { ar: '10 هـ', fr: 'An 10', en: '10 AH' }, label: { ar: 'حجّة الوداع', fr: 'Le pèlerinage d’adieu', en: 'The Farewell Pilgrimage' }, detail: { ar: 'الحجّة الأولى والأخيرة للرسول ﷺ، وخطبة يوم عرفة.', fr: 'Le premier et dernier ḥajj du Prophète ﷺ, et le sermon de ‘Arafa.', en: 'The Prophet’s ﷺ first and last ḥajj, and the sermon of ‘Arafa.' } },
        { id: 't6', period: { ar: 'صفر 11 هـ', fr: 'Ṣafar an 11', en: 'Ṣafar 11 AH' }, label: { ar: 'جيش أسامة', fr: 'L’armée d’Usāma', en: 'Usāma’s army' }, detail: { ar: 'يخرج نحو الشام، والرسول ﷺ مريضٌ بالحمّى.', fr: 'Elle part vers le Shām, tandis que le Prophète ﷺ est retenu par la fièvre.', en: 'It sets out for Shām while the Prophet ﷺ is ill with fever.' } },
      ],
    },

    // 23 — Blitz
    {
      kind: 'blitz',
      id: 'blitz',
      title: { ar: 'جولة سريعة', fr: 'Manche éclair', en: 'Speed round' },
      intro: { ar: 'اثنتا عشرة ثانية لكلّ عبارة — صحيحة أم خاطئة؟', fr: 'Douze secondes par affirmation — vrai ou faux ?', en: 'Twelve seconds per statement — true or false?' },
      secondsPerCard: 12,
      statements: [
        { id: 'b1', answer: true, text: { ar: 'كانت خزاعة حليفة المسلمين.', fr: 'Khuzā‘a était alliée des musulmans.', en: 'Khuzā‘a was allied to the Muslims.' }, explanation: { ar: 'نعم، وبنو بكر حلفاء قريش.', fr: 'Oui, et Banū Bakr était alliée de Quraysh.', en: 'Yes, and Banū Bakr was allied to Quraysh.' } },
        { id: 'b2', answer: false, text: { ar: 'المسلمون هم من نقض صلح الحديبية.', fr: 'Ce sont les musulmans qui rompirent la trêve.', en: 'It was the Muslims who broke the treaty.' }, explanation: { ar: 'نقضته قريش حين غدرت بخزاعة.', fr: 'C’est Quraysh, en trahissant Khuzā‘a.', en: 'Quraysh did, by betraying Khuzā‘a.' } },
        { id: 'b3', answer: true, text: { ar: 'فُتحت مكّة في شهر رمضان.', fr: 'La Mecque fut conquise pendant le Ramadan.', en: 'Makkah was conquered in Ramadan.' }, explanation: { ar: 'في رمضان سنة 8 هـ.', fr: 'Pendant le Ramadan de l’an 8.', en: 'In Ramadan 8 AH.' } },
        { id: 'b4', answer: false, text: { ar: 'انتقم الرسول ﷺ من أهل مكّة.', fr: 'Le Prophète ﷺ se vengea des Mecquois.', en: 'The Prophet ﷺ took revenge on the people of Makkah.' }, explanation: { ar: 'قال: «اذهبوا فأنتم الطلقاء».', fr: 'Il dit : « Allez, vous êtes libres. »', en: 'He said: “Go, you are free.”' } },
        { id: 'b5', answer: false, text: { ar: 'فتح المسلمون حصن الطائف بعد يومين.', fr: 'Les musulmans prirent Ṭā’if en deux jours.', en: 'The Muslims took Ṭā’if’s fortress in two days.' }, explanation: { ar: 'حاصروه عشرين يومًا ثمّ تركوه.', fr: 'Ils l’assiégèrent vingt jours, puis la laissèrent.', en: 'They besieged it for twenty days, then left it.' } },
        { id: 'b6', answer: true, text: { ar: 'السنة التاسعة للهجرة هي عام الوفود.', fr: 'L’an 9 de l’Hégire est l’année des délégations.', en: 'Year 9 AH is the Year of Delegations.' }, explanation: { ar: 'قدمت فيها وفود القبائل إلى المدينة.', fr: 'Les délégations des tribus vinrent à Médine.', en: 'Tribal delegations came to Madinah that year.' } },
        { id: 'b7', answer: false, text: { ar: 'حجّ الرسول ﷺ مرّاتٍ كثيرة بعد فرض الحجّ.', fr: 'Le Prophète ﷺ fit de nombreux ḥajj une fois celui-ci prescrit.', en: 'The Prophet ﷺ made many ḥajj after it was prescribed.' }, explanation: { ar: 'حجّ مرّةً واحدة، في السنة العاشرة.', fr: 'Un seul, en l’an 10.', en: 'Only once, in year 10.' } },
        { id: 'b8', answer: true, text: { ar: 'الحجّ هو الركن الخامس في الإسلام.', fr: 'Le ḥajj est le cinquième pilier de l’islam.', en: 'Ḥajj is the fifth pillar of Islam.' }, explanation: { ar: 'نعم، ويؤدّى في وقتٍ معلوم.', fr: 'Oui, et il a lieu à un moment fixé.', en: 'Yes, and it is performed at a set time.' } },
      ],
    },

    // 24 — Quiz (textbook questions of page 12 included)
    {
      kind: 'quiz',
      id: 'quiz',
      title: { ar: 'اختبر معلوماتك', fr: 'Teste tes connaissances', en: 'Test your knowledge' },
      intro: { ar: 'أسئلةٌ تجمع الدرس كلّه، ومنها أسئلة الكتاب.', fr: 'Des questions sur toute la leçon, dont celles du manuel.', en: 'Questions on the whole lesson, including those in the textbook.' },
      questions: [
        {
          id: 'q-wufud', type: 'mcq',
          question: { ar: 'لماذا سُمّي العام التاسع للهجرة «عام الوفود»؟', fr: 'Pourquoi l’an 9 s’appelle-t-il « l’année des délégations » ?', en: 'Why was year 9 AH called the “Year of Delegations”?' },
          options: [
            { id: 'a', label: { ar: 'لقدوم وفود القبائل إلى المدينة', fr: 'Les délégations des tribus vinrent à Médine', en: 'Tribal delegations came to Madinah' } },
            { id: 'b', label: { ar: 'لسفر المسلمين إلى الحبشة', fr: 'Les musulmans partirent en Abyssinie', en: 'The Muslims travelled to Abyssinia' } },
            { id: 'c', label: { ar: 'لوصول قوافل التجارة', fr: 'Des caravanes de commerce arrivèrent', en: 'Trade caravans arrived' } },
          ],
          correctId: 'a',
          explanation: { ar: 'جاءت الوفود تسأل عن الدين أو تطلب الأمان أو تعلن إسلامها.', fr: 'Elles venaient s’informer sur la religion, demander la sécurité ou annoncer leur islam.', en: 'They came to ask about the religion, seek safety or announce their Islam.' },
        },
        {
          id: 'q-times', type: 'mcq',
          question: { ar: 'كم مرّةً حجّ الرسول ﷺ بعد فرض الحجّ؟', fr: 'Combien de fois le Prophète ﷺ fit-il le ḥajj prescrit ?', en: 'How many times did the Prophet ﷺ perform the prescribed ḥajj?' },
          options: [
            { id: 'a', label: { ar: 'مرّةً واحدة', fr: 'Une fois', en: 'Once' } },
            { id: 'b', label: { ar: 'ثلاث مرّات', fr: 'Trois fois', en: 'Three times' } },
            { id: 'c', label: { ar: 'عشر مرّات', fr: 'Dix fois', en: 'Ten times' } },
          ],
          correctId: 'a',
          explanation: { ar: 'حجّة الوداع سنة 10 هـ كانت الأولى والأخيرة.', fr: 'Le pèlerinage d’adieu, en l’an 10, fut le premier et le dernier.', en: 'The Farewell Pilgrimage in 10 AH was the first and last.' },
        },
        {
          id: 'q-army', type: 'mcq',
          question: { ar: 'لماذا جهّز الرسول ﷺ جيشًا بعد حجّه؟', fr: 'Pourquoi le Prophète ﷺ prépara-t-il une armée après son ḥajj ?', en: 'Why did the Prophet ﷺ prepare an army after his ḥajj?' },
          options: [
            { id: 'a', label: { ar: 'لأنّ الروم قتلوا والي معان ظلمًا', fr: 'Les Byzantins avaient tué le gouverneur de Ma‘ān', en: 'The Byzantines unjustly killed Ma‘ān’s governor' } },
            { id: 'b', label: { ar: 'لفتح مكّة من جديد', fr: 'Pour reprendre la Mecque', en: 'To conquer Makkah again' } },
            { id: 'c', label: { ar: 'لحماية قافلة تجارة', fr: 'Pour protéger une caravane', en: 'To protect a trade caravan' } },
          ],
          correctId: 'a',
          explanation: { ar: 'قتلوا فروة بن عمرو ظلمًا حين أعلن إسلامه، فأمّر الرسول ﷺ أسامة على الجيش.', fr: 'Farwa ibn ‘Amr fut tué injustement pour avoir annoncé son islam ; Usāma reçut le commandement.', en: 'Farwa ibn ‘Amr was killed for announcing his Islam; Usāma was given command.' },
        },
        {
          id: 'q-best', type: 'mcq',
          question: { ar: 'من الأفضل عند الله كما بيّن الرسول ﷺ في خطبته؟', fr: 'Selon le sermon, qui est le meilleur auprès de Dieu ?', en: 'According to the sermon, who is best before God?' },
          options: [
            { id: 'a', label: { ar: 'التقيّ الورع', fr: 'Le pieux scrupuleux', en: 'The pious and careful one' } },
            { id: 'b', label: { ar: 'الأغنى', fr: 'Le plus riche', en: 'The richest' } },
            { id: 'c', label: { ar: 'الأقوى', fr: 'Le plus fort', en: 'The strongest' } },
          ],
          correctId: 'a',
          explanation: { ar: 'الناس سواسية، والأفضل هو من يطيع الله ويبتعد عن المعاصي.', fr: 'Tous sont égaux ; le meilleur obéit à Dieu et s’éloigne des péchés.', en: 'All are equal; the best obeys God and keeps away from sin.' },
        },
        {
          id: 'q-match', type: 'matching',
          question: { ar: 'صِل كلّ مكانٍ بما حدث فيه', fr: 'Relie chaque lieu à ce qui s’y passa', en: 'Match each place to what happened there' },
          pairs: [
            { id: 'pm', left: { ar: 'مكّة', fr: 'La Mecque', en: 'Makkah' }, right: { ar: '«اذهبوا فأنتم الطلقاء»', fr: '« Allez, vous êtes libres »', en: '“Go, you are free”' } },
            { id: 'ph', left: { ar: 'حنين', fr: 'Ḥunayn', en: 'Ḥunayn' }, right: { ar: 'سهامٌ مباغتة في الوادي', fr: 'Des flèches surprises dans la vallée', en: 'Surprise arrows in the valley' } },
            { id: 'pt', left: { ar: 'الطائف', fr: 'Ṭā’if', en: 'Ṭā’if' }, right: { ar: 'حصارٌ دام عشرين يومًا', fr: 'Un siège de vingt jours', en: 'A twenty-day siege' } },
            { id: 'pa', left: { ar: 'عرفات', fr: '‘Arafāt', en: '‘Arafāt' }, right: { ar: 'خطبة حجّة الوداع', fr: 'Le sermon d’adieu', en: 'The farewell sermon' } },
          ],
          explanation: { ar: 'عفوٌ في مكّة، وكمينٌ في حنين، وحصارٌ في الطائف، وخطبةٌ في عرفات.', fr: 'Pardon à la Mecque, embuscade à Ḥunayn, siège à Ṭā’if, sermon à ‘Arafāt.', en: 'Forgiveness in Makkah, ambush at Ḥunayn, siege at Ṭā’if, sermon at ‘Arafāt.' },
        },
        {
          id: 'q-order', type: 'ordering',
          question: { ar: 'رتّب الأحداث من الأقدم إلى الأحدث', fr: 'Range les événements du plus ancien au plus récent', en: 'Put the events in order, oldest first' },
          items: [
            { id: 'e1', label: { ar: 'فتح مكّة', fr: 'La conquête de la Mecque', en: 'The conquest of Makkah' } },
            { id: 'e2', label: { ar: 'غزوة حنين', fr: 'La bataille de Ḥunayn', en: 'The battle of Ḥunayn' } },
            { id: 'e3', label: { ar: 'عام الوفود', fr: 'L’année des délégations', en: 'The Year of Delegations' } },
            { id: 'e4', label: { ar: 'حجّة الوداع', fr: 'Le pèlerinage d’adieu', en: 'The Farewell Pilgrimage' } },
            { id: 'e5', label: { ar: 'تجهيز جيش أسامة', fr: 'La préparation de l’armée d’Usāma', en: 'Preparing Usāma’s army' } },
          ],
          explanation: { ar: 'الفتح وحنين سنة 8، والوفود سنة 9، وحجّة الوداع سنة 10، وجيش أسامة سنة 11 هـ.', fr: 'Conquête et Ḥunayn en l’an 8, délégations en 9, adieu en 10, armée d’Usāma en 11.', en: 'Conquest and Ḥunayn in year 8, delegations in 9, farewell in 10, Usāma’s army in 11.' },
        },
      ],
    },

    // 25 — Values
    {
      kind: 'value',
      id: 'values',
      title: { ar: 'ماذا نتعلّم من هذا الدرس؟', fr: 'Que retenir de cette leçon ?', en: 'What do we learn from this lesson?' },
      prompt: { ar: 'زميلٌ آذاك كثيرًا، ثمّ صرت أقوى منه وجاء معتذرًا. ماذا تفعل اقتداءً بالرسول ﷺ يوم الفتح؟', fr: 'Un camarade t’a beaucoup blessé. Aujourd’hui tu es le plus fort et il s’excuse. Que fais-tu, en suivant l’exemple du Prophète ﷺ ?', en: 'A classmate hurt you a lot. Now you are the stronger one and he apologises. What do you do, following the Prophet’s ﷺ example?' },
      choices: [
        { id: 'revenge', isCorrect: false, label: { ar: 'أردّ له الأذى', fr: 'Je lui rends le mal', en: 'I hurt him back' }, feedback: { ar: 'فكّر ثانيةً: ماذا قال الرسول ﷺ لقريش وهو قادرٌ عليهم؟', fr: 'Réfléchis encore : que dit le Prophète ﷺ à Quraysh alors qu’il avait le pouvoir ?', en: 'Think again: what did the Prophet ﷺ say to Quraysh when he had power over them?' } },
        { id: 'forgive', isCorrect: true, label: { ar: 'أعفو عنه', fr: 'Je lui pardonne', en: 'I forgive him' }, feedback: { ar: 'أحسنت! العفو عند القدرة من أعظم الأخلاق: «لا تثريب عليكم اليوم».', fr: 'Bravo ! Pardonner quand on est fort est l’un des plus beaux caractères : « Aucun reproche aujourd’hui. »', en: 'Well done! Forgiving when you are strong is among the finest qualities: “No blame upon you today.”' } },
        { id: 'boast', isCorrect: false, label: { ar: 'أفتخر عليه أمام الجميع', fr: 'Je me vante devant tout le monde', en: 'I boast in front of everyone' }, feedback: { ar: 'تذكّر حنين: العُجب بالقوّة أوقع الجيش في الكمين.', fr: 'Souviens-toi de Ḥunayn : l’orgueil mena l’armée dans l’embuscade.', en: 'Remember Ḥunayn: pride led the army into the ambush.' } },
      ],
      valuesTitle: { ar: 'قيمٌ من الدرس — اقلب كلّ بطاقة', fr: 'Des valeurs de la leçon — retourne chaque carte', en: 'Values from the lesson — flip each card' },
      values: [
        { id: 'v1', value: { ar: 'العفو عند القدرة', fr: 'Pardonner quand on est fort', en: 'Forgiving when strong' }, evidence: { ar: 'عفا الرسول ﷺ عن أهل مكّة: «اذهبوا فأنتم الطلقاء».', fr: 'Le Prophète ﷺ pardonna aux Mecquois : « Allez, vous êtes libres. »', en: 'The Prophet ﷺ forgave the people of Makkah: “Go, you are free.”' } },
        { id: 'v2', value: { ar: 'الوفاء بالعهد', fr: 'Tenir sa parole', en: 'Keeping one’s word' }, evidence: { ar: 'نقضت قريش عهدها، ونصر الرسول ﷺ حليفته خزاعة كما وعد.', fr: 'Quraysh trahit son pacte ; le Prophète ﷺ défendit son alliée Khuzā‘a.', en: 'Quraysh broke its pact; the Prophet ﷺ stood by his ally Khuzā‘a.' } },
        { id: 'v3', value: { ar: 'التواضع والحذر من الغرور', fr: 'L’humilité face à l’orgueil', en: 'Humility, not pride' }, evidence: { ar: 'في حنين لم تنفع الكثرة لمّا أُعجبوا بها.', fr: 'À Ḥunayn, le nombre ne servit à rien quand on s’en vanta.', en: 'At Ḥunayn, great numbers were no help once they were proud of them.' } },
        { id: 'v4', value: { ar: 'الدعاء بالهداية', fr: 'Prier pour les autres', en: 'Praying for others' }, evidence: { ar: '«اللهمّ اهدِ ثقيفًا وأتِ بهم مسلمين».', fr: '« Ô Dieu, guide Thaqīf et amène-les musulmans. »', en: '“O God, guide Thaqīf and bring them as Muslims.”' } },
        { id: 'v5', value: { ar: 'المساواة بين الناس', fr: 'L’égalité entre les gens', en: 'Equality between people' }, evidence: { ar: 'بيّن الرسول ﷺ في عرفات أنّ الناس سواسية، والأفضل هو التقيّ.', fr: 'À ‘Arafāt, le Prophète ﷺ expliqua que tous sont égaux ; le meilleur est le pieux.', en: 'At ‘Arafāt the Prophet ﷺ explained that all are equal; the best is the pious.' } },
        { id: 'v6', value: { ar: 'الثقة بالشباب', fr: 'Faire confiance aux jeunes', en: 'Trusting the young' }, evidence: { ar: 'قاد أسامة بن زيد الجيش وعمره لا يتجاوز الثامنة عشرة.', fr: 'Usāma ibn Zayd commanda l’armée à dix-huit ans au plus.', en: 'Usāma ibn Zayd led the army at no more than eighteen.' } },
      ],
    },

    // 26 — Completion
    {
      kind: 'completion',
      id: 'completion',
      keyTakeaway: {
        ar: 'واجه الرسول ﷺ خيانة قريش بالحزم ثمّ بالعفو، ففُتحت القلوب مع مكّة. وعلّمنا يوم حنين أنّ الكثرة لا تكفي، وترك لنا في عرفات وصايا العدل والتقوى.',
        fr: 'Face à la trahison de Quraysh, le Prophète ﷺ répondit par la fermeté puis le pardon : les cœurs s’ouvrirent avec la Mecque. Ḥunayn montra que le nombre ne suffit pas, et ‘Arafāt nous laissa des conseils de justice et de piété.',
        en: 'The Prophet ﷺ met Quraysh’s betrayal with firmness, then forgiveness, and hearts opened along with Makkah. Ḥunayn taught that numbers are not enough, and ‘Arafāt left us advice of justice and piety.',
      },
      learned: [
        { ar: 'نقضت قريش صلح الحديبية بعد سنتين حين غدرت بخزاعة، حليفة المسلمين.', fr: 'Quraysh rompit la trêve au bout de deux ans en trahissant Khuzā‘a, alliée des musulmans.', en: 'Quraysh broke the treaty after two years by betraying Khuzā‘a, the Muslims’ ally.' },
        { ar: 'فُتحت مكّة في رمضان سنة 8 هـ، وحُطّم 360 صنمًا، وعفا الرسول ﷺ عن أهلها.', fr: 'La Mecque fut conquise en Ramadan an 8 ; 360 idoles furent brisées, et le Prophète ﷺ pardonna à ses habitants.', en: 'Makkah was conquered in Ramadan 8 AH; 360 idols were broken and the Prophet ﷺ forgave its people.' },
        { ar: 'في حنين باغتت هوازن وثقيف المسلمين، ثمّ انتصروا بالثبات، وحاصروا الطائف عشرين يومًا.', fr: 'À Ḥunayn, Hawāzin et Thaqīf surprirent les musulmans, qui vainquirent par leur fermeté, puis assiégèrent Ṭā’if vingt jours.', en: 'At Ḥunayn, Hawāzin and Thaqīf surprised the Muslims, who won by standing firm, then besieged Ṭā’if for twenty days.' },
        { ar: 'السنة التاسعة عام الوفود، وفيها فُرض الحجّ وحجّ أبو بكر رضي الله عنه بالناس.', fr: 'L’an 9 est l’année des délégations ; le ḥajj fut prescrit et Abū Bakr (qu’Allah l’agrée) le dirigea.', en: 'Year 9 was the Year of Delegations; the ḥajj was prescribed and Abū Bakr (may God be pleased with him) led it.' },
        { ar: 'حجّ الرسول ﷺ حجّة الوداع سنة 10 هـ، وأوصى بحرمة الدماء والأموال، وإكرام المرأة، والالتزام بالكتاب والسنّة.', fr: 'En l’an 10, lors du pèlerinage d’adieu, le Prophète ﷺ rappela le caractère sacré des vies et des biens, l’honneur dû à la femme, et l’attachement au Livre et à la Sunna.', en: 'In 10 AH, on the Farewell Pilgrimage, the Prophet ﷺ stressed the sanctity of life and property, honouring women, and holding to the Book and the Sunna.' },
        { ar: 'في صفر سنة 11 هـ أمّر أسامة بن زيد على جيشٍ نحو الشام.', fr: 'En Ṣafar an 11, il confia à Usāma ibn Zayd une armée en route vers le Shām.', en: 'In Ṣafar 11 AH he put Usāma ibn Zayd in command of an army bound for Shām.' },
      ],
    },
  ],
}
