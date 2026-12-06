import type { Lesson } from '../../types'

// Curriculum title: «صلح الحديبية ونشر الإسلام» (grade 1, semester 1, lesson 6).
//
// ⚠ NO TEXTBOOK SLIDES EXIST FOR THIS LESSON: Other ressources/Ibadite_History_S1.pdf stops at lesson 5
//   (pages 63–67 are scans of the Khandaq chapter). This lesson is therefore built only from well-established
//   sīra reports, kept deliberately conservative, and MUST BE REVIEWED BY A QUALIFIED TEACHER before release.
//
// Sources used (nothing beyond them):
//   • Ṣaḥīḥ al-Bukhārī, Kitāb al-Shurūṭ, ḥadīth of al-Miswar ibn Makhrama and Marwān (no. 2731–2732):
//     setting out for ‘umra in Dhū al-Qa‘da 6 AH; avoiding Khālid ibn al-Walīd's cavalry by another route;
//     al-Qaṣwā’ kneeling — «ما خلأت القصواء… ولكن حبسها حابس الفيل» and «لا يسألونني خطّةً يعظّمون فيها حرمات الله
//     إلا أعطيتهم إيّاها»; the well with little water and the arrow; Budayl ibn Warqā’ al-Khuzā‘ī; ‘Urwa ibn Mas‘ūd
//     al-Thaqafī and his report on the Companions' reverence; Suhayl ibn ‘Amr («قد سهُل لكم من أمركم»);
//     «باسمك اللهمّ» and «محمد بن عبد الله»; entering next year; returning those who come from Quraysh; Abū Jandal;
//     ‘Umar's questions; the order to sacrifice and shave and Umm Salama's advice; Sūrat al-Fatḥ.
//   • al-Bukhārī (al-Barā’ ibn ‘Āzib, no. 2698–2699): ‘Alī as scribe; three days; swords in their sheaths.
//   • al-Bukhārī (Jābir, no. 4154): «كنّا ألفًا وأربعمائة» (other reports say 1500 → marked "about").
//   • al-Bukhārī (Anas, no. 5872/5875): the silver ring engraved «محمد رسول الله», made because kings read only sealed letters;
//     al-Bukhārī (no. 64): Kisrā tore the letter.
//   • Qur'an al-Fatḥ 48:1 and 48:18 (Bay‘at al-Riḍwān under the tree).
//   • Ibn Hishām, al-Sīra: ‘Uthmān sent to Makkah and the rumour of his death; the ten-year truce; Khuzā‘a joining the
//     Muslims and Banū Bakr joining Quraysh; al-Zuhrī: more people entered Islam in the two years after than before,
//     1400 at al-Ḥudaybiya vs 10 000 at the conquest of Makkah two years later; the envoys of the letters
//     (Diḥya → Heraclius, ‘Abd Allāh ibn Ḥudhāfa → Kisrā, Ḥāṭib → al-Muqawqis, ‘Amr ibn Umayya → al-Najāshī,
//     ‘Amr ibn al-‘Āṣ → Jayfar and ‘Abd, sons of al-Julandā, in Oman).
// Deliberately left out (debated or too detailed for this age): the exact number of sacrificial camels, the Abū Baṣīr
//   episode, which kings accepted Islam beyond al-Najāshī and the two kings of Oman, and exact dates of the letters.
// No human figure is ever illustrated (see CONTENT_GUIDELINES.md): the Prophet ﷺ and the Companions were present in
//   every scene, so the story is told through the plain, the kneeling camel, the well, the tree, parchment and letters.
// The Prophet ﷺ never speaks in a chat bubble: the narrator reports his words.

const IMG = '/images/lessons/hudaybiya'

const HERO_ALT = {
  ar: 'سهلٌ صحراويّ عند الفجر بين جبالٍ صخرية، وإبلٌ باركة على الرمل، وأشجار سَمُرٍ وخيمتان، وطريقٌ من آثار الأقدام نحو الجبال',
  fr: 'Une plaine désertique à l’aube entre des montagnes rocheuses, des chameaux agenouillés sur le sable, des acacias, deux tentes et une piste de traces vers les montagnes',
  en: 'A desert plain at dawn between rocky mountains, camels kneeling on the sand, acacia trees, two tents and a trail of footprints toward the mountains',
}

export const hudaybiya: Lesson = {
  id: 'history-ibadi-g1-s1-l6',
  gradeId: 'history-ibadi-g1',
  moduleId: 'history-ibadi-g1',
  semesterId: 'history-ibadi-g1-s1',
  order: 6,
  status: 'published',
  estimatedMinutes: 40,
  cover: `${IMG}/hero.png`,
  coverAlt: HERO_ALT,
  title: {
    ar: 'صلح الحديبية ونشر الإسلام',
    fr: 'La trêve d’al-Ḥudaybiya et la diffusion de l’islam',
    en: 'The Treaty of al-Ḥudaybiya and the Spread of Islam',
  },
  description: {
    ar: 'خرجوا معتمرين لا محاربين، فمُنعوا من مكّة… فكيف صار صلحٌ بدا قاسيًا «فتحًا مبينًا»؟ تابع الناقة، واحضر كتابة الصلح، واحمل رسائل النبيّ ﷺ إلى الملوك!',
    fr: 'Partis pour la ‘umra et non pour la guerre, ils furent arrêtés devant La Mecque… Comment une trêve qui semblait dure devint-elle une « victoire éclatante » ? Suis la chamelle, assiste à la rédaction du traité et porte les lettres du Prophète ﷺ aux rois !',
    en: 'They set out for ‘umra, not for war, and were stopped outside Makkah… So how did a treaty that seemed harsh become “a clear victory”? Follow the camel, watch the treaty being written, and carry the Prophet’s ﷺ letters to the kings!',
  },

  sections: [
    // 01 — Hero
    {
      kind: 'hero',
      id: 'hero',
      image: `${IMG}/hero.png`,
      imageAlt: HERO_ALT,
      title: { ar: 'إشكالية الدرس', fr: 'La question du cours', en: 'The lesson’s question' },
      question: {
        ar: 'كيف صار صلحٌ بدا في ظاهره قاسيًا على المسلمين فتحًا مبينًا وسببًا لانتشار الإسلام؟',
        fr: 'Comment une trêve qui semblait dure pour les musulmans devint-elle une victoire éclatante et une cause de la diffusion de l’islam ?',
        en: 'How did a treaty that looked harsh on the Muslims become a clear victory and a cause of Islam’s spread?',
      },
      intro: {
        ar: 'في شهر ذي القعدة من السنة السادسة للهجرة، خرج النبيّ ﷺ وأصحابه من المدينة قاصدين مكّة لأداء العمرة، لا يريدون حربًا. لكنّ قريشًا عزمت على منعهم من دخولها…',
        fr: 'Au mois de Dhū al-Qa‘da de l’an 6 de l’Hégire, le Prophète ﷺ et ses Compagnons quittèrent Médine vers La Mecque pour accomplir la ‘umra, sans vouloir la guerre. Mais Quraysh décida de les empêcher d’y entrer…',
        en: 'In the month of Dhū al-Qa‘da, 6 AH, the Prophet ﷺ and his Companions left Madina for Makkah to perform ‘umra, with no wish for war. But Quraysh resolved to keep them out…',
      },
    },

    // 02 — Mission map
    {
      kind: 'missions',
      id: 'missions',
      title: { ar: 'أربع مهمّات في الطريق', fr: 'Quatre missions en chemin', en: 'Four missions on the road' },
      intro: {
        ar: 'اضغط على أيّ سؤال لتنتقل إلى محطّته في الدرس.',
        fr: 'Touche une question pour aller directement à l’étape qui y répond.',
        en: 'Tap any question to jump straight to the step that answers it.',
      },
      missions: [
        {
          id: 'm1',
          question: { ar: 'لماذا بركت الناقة؟', fr: 'Pourquoi la chamelle s’agenouilla-t-elle ?', en: 'Why did the camel kneel?' },
          target: 'reading-road',
          teaser: { ar: 'ناقةٌ تتوقّف… وبئرٌ تفيض.', fr: 'Une chamelle s’arrête… un puits déborde.', en: 'A camel stops… a well overflows.' },
        },
        {
          id: 'm2',
          question: { ar: 'ماذا حدث تحت الشجرة؟', fr: 'Que se passa-t-il sous l’arbre ?', en: 'What happened under the tree?' },
          target: 'reading-envoys',
          teaser: { ar: 'رسلٌ يذهبون ويجيئون.', fr: 'Des envoyés vont et viennent.', en: 'Envoys come and go.' },
        },
        {
          id: 'm3',
          question: { ar: 'ما شروط الصلح؟', fr: 'Quelles sont les clauses de la trêve ?', en: 'What were the terms of the treaty?' },
          target: 'reading-treaty',
          teaser: { ar: 'احضر كتابة الصلح بنفسك.', fr: 'Assiste toi-même à la rédaction.', en: 'Watch the treaty being written.' },
        },
        {
          id: 'm4',
          question: { ar: 'كيف انتشر الإسلام بعد الصلح؟', fr: 'Comment l’islam se répandit-il après la trêve ?', en: 'How did Islam spread after the treaty?' },
          target: 'reading-spread',
          teaser: { ar: 'رسائل مختومة إلى الملوك.', fr: 'Des lettres scellées pour les rois.', en: 'Sealed letters for the kings.' },
        },
      ],
    },

    // 03 — Reading: the road to al-Ḥudaybiya
    {
      kind: 'reading',
      id: 'reading-road',
      title: { ar: 'اقرأ: الطريق إلى الحديبية', fr: 'Lis : la route d’al-Ḥudaybiya', en: 'Read: the road to al-Ḥudaybiya' },
      intro: {
        ar: 'خمس بطاقاتٍ قصيرة. انتبه للترتيب: ستعيش الرحلة خطوةً خطوة بعدها!',
        fr: 'Cinq courtes cartes. Attention à l’ordre : tu revivras le voyage pas à pas juste après !',
        en: 'Five short cards. Watch the order: you will relive the journey step by step right after!',
      },
      image: `${IMG}/qaswa.png`,
      imageAlt: {
        ar: 'ناقةٌ عليها رحلٌ فارغ باركةٌ على الرمل في ممرٍّ بين جبالٍ صخرية',
        fr: 'Une chamelle portant une selle vide, agenouillée sur le sable dans un passage entre des montagnes rocheuses',
        en: 'A camel with an empty saddle kneeling on the sand in a pass between rocky mountains',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'معتمرون لا محاربون', fr: 'Pèlerins, non guerriers', en: 'Pilgrims, not fighters' },
          text: {
            ar: 'في ذي القعدة سنة 6 هـ خرج النبيّ ﷺ مع نحو ألفٍ وأربعمائة من أصحابه لأداء العمرة. أحرموا، وساقوا الهدي من الإبل ليُذبح عند البيت، ولم يحملوا من السلاح إلا سيوفهم في أغمادها.',
            fr: 'En Dhū al-Qa‘da de l’an 6 H, le Prophète ﷺ partit avec environ mille quatre cents Compagnons pour la ‘umra. Ils se mirent en état de sacralisation (iḥrām) et menèrent les chameaux de l’offrande (hady) à sacrifier près de la Kaaba ; ils ne portaient que leurs sabres dans leurs fourreaux.',
            en: 'In Dhū al-Qa‘da 6 AH, the Prophet ﷺ set out with about one thousand four hundred Companions to perform ‘umra. They entered iḥrām and drove the sacrificial camels (hady) to be offered at the Kaaba, carrying no weapons but their swords in their sheaths.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'طريقٌ آخر', fr: 'Un autre chemin', en: 'Another road' },
          text: {
            ar: 'علمت قريش بخروجهم فعزمت على منعهم، وأرسلت خيلًا بقيادة خالد بن الوليد تعترض الطريق. فسلك النبيّ ﷺ طريقًا آخر تجنّبًا للقتال.',
            fr: 'Quraysh l’apprit et résolut de les arrêter ; elle envoya des cavaliers menés par Khālid ibn al-Walīd barrer la route. Le Prophète ﷺ prit alors un autre chemin pour éviter le combat.',
            en: 'Quraysh heard of it and resolved to stop them, sending horsemen led by Khālid ibn al-Walīd to block the road. So the Prophet ﷺ took another route to avoid fighting.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'حبسها حابس الفيل', fr: 'Retenue par Celui qui retint l’éléphant', en: 'Held back by the One who held back the elephant' },
          text: {
            ar: 'فلمّا اقتربوا من مكّة بركت ناقته القصواء، فقال الناس: «خلأت القصواء» أي حرنت. فقال ﷺ: «ما خلأت القصواء، وما ذاك لها بخُلُق، ولكن حبسها حابس الفيل». ثمّ قال: «والذي نفسي بيده، لا يسألونني خطّةً يعظّمون فيها حرمات الله إلا أعطيتهم إيّاها».',
            fr: 'Près de La Mecque, sa chamelle al-Qaṣwā’ s’agenouilla. Les gens dirent : « Al-Qaṣwā’ s’entête ! » Il ﷺ dit : « Al-Qaṣwā’ ne s’entête pas, ce n’est pas dans sa nature ; mais Celui qui retint l’éléphant l’a retenue. » Puis : « Par Celui qui tient mon âme dans Sa main, toute proposition qu’ils me feront pour honorer ce que Dieu a rendu sacré, je l’accepterai. »',
            en: 'Near Makkah, his camel al-Qaṣwā’ knelt down. People said, “Al-Qaṣwā’ has turned stubborn!” He ﷺ said: “Al-Qaṣwā’ has not turned stubborn — that is not her nature — but the One who held back the elephant has held her back.” Then: “By the One in whose hand is my soul, any plan they ask of me that honours what God has made sacred, I will grant it.”',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'بئرٌ قليلة الماء', fr: 'Un puits presque à sec', en: 'A well with little water' },
          text: {
            ar: 'نزلوا بأقصى الحديبية على بئرٍ قليلة الماء، فنزحها الناس سريعًا وشكوا العطش. فأخرج النبيّ ﷺ سهمًا من كنانته وأمرهم أن يجعلوه فيها، فما زال الماء يفيض حتى ارتووا جميعًا.',
            fr: 'Ils campèrent au bout d’al-Ḥudaybiya près d’un puits presque à sec ; les gens le vidèrent vite et se plaignirent de la soif. Le Prophète ﷺ sortit une flèche de son carquois et leur ordonna de la placer dans le puits : l’eau ne cessa de jaillir jusqu’à ce que tous fussent désaltérés.',
            en: 'They camped at the far end of al-Ḥudaybiya by a well with little water; people soon drained it and complained of thirst. The Prophet ﷺ took an arrow from his quiver and told them to place it in the well — and the water kept welling up until everyone had drunk their fill.',
          },
        },
        {
          id: 'p5',
          heading: { ar: 'سلامٌ قبل كلّ شيء', fr: 'La paix avant tout', en: 'Peace above all' },
          text: {
            ar: 'كلّ شيءٍ في هذه الرحلة يقول: جئنا معظّمين للبيت لا مقاتلين — الإحرام، والهدي، والسيوف في أغمادها، وتغيير الطريق تجنّبًا للقتال.',
            fr: 'Tout dans ce voyage disait : nous venons honorer la Maison, non combattre — l’iḥrām, l’offrande, les sabres au fourreau et le changement de route pour éviter la bataille.',
            en: 'Everything about this journey said: we come to honour the House, not to fight — the iḥrām, the offering, the sheathed swords, and the change of route to avoid battle.',
          },
        },
      ],
    },

    // 04 — Chain: relive the road
    {
      kind: 'chain',
      id: 'road-chain',
      title: { ar: 'خطوةً خطوة نحو الحديبية', fr: 'Pas à pas vers al-Ḥudaybiya', en: 'Step by step to al-Ḥudaybiya' },
      intro: {
        ar: 'عِش الرحلة من جديد: اختر في كلّ مرّة ما حدث فعلًا.',
        fr: 'Revis le voyage : choisis à chaque fois ce qui s’est vraiment passé.',
        en: 'Relive the journey: each time, choose what really happened.',
      },
      image: `${IMG}/hero.png`,
      imageAlt: HERO_ALT,
      start: {
        ar: 'خرج النبيّ ﷺ وأصحابه من المدينة في ذي القعدة سنة 6 هـ.',
        fr: 'Le Prophète ﷺ et ses Compagnons quittent Médine en Dhū al-Qa‘da de l’an 6 H.',
        en: 'The Prophet ﷺ and his Companions leave Madina in Dhū al-Qa‘da, 6 AH.',
      },
      steps: [
        {
          id: 's1',
          prompt: { ar: 'لماذا خرجوا؟', fr: 'Pourquoi partent-ils ?', en: 'Why do they set out?' },
          correct: { ar: 'لأداء العمرة', fr: 'Pour accomplir la ‘umra', en: 'To perform ‘umra' },
          distractors: [
            {
              label: { ar: 'لغزو مكّة', fr: 'Pour attaquer La Mecque', en: 'To attack Makkah' },
              hint: { ar: 'تذكّر: لم يحملوا إلا السيوف في أغمادها، وساقوا الهدي.', fr: 'Souviens-toi : sabres au fourreau et chameaux de l’offrande.', en: 'Remember: only sheathed swords, and sacrificial camels.' },
            },
            {
              label: { ar: 'للتجارة في الشام', fr: 'Pour commercer en Syrie', en: 'To trade in Syria' },
              hint: { ar: 'كانت وجهتهم مكّة، وكانوا محرمين.', fr: 'Ils allaient à La Mecque, en état d’iḥrām.', en: 'They were heading to Makkah, in iḥrām.' },
            },
          ],
        },
        {
          id: 's2',
          prompt: { ar: 'خيل قريش بقيادة خالد بن الوليد تعترض الطريق. فماذا فعل النبيّ ﷺ؟', fr: 'Les cavaliers de Quraysh, menés par Khālid, barrent la route. Que fait le Prophète ﷺ ?', en: 'Quraysh’s horsemen under Khālid block the road. What does the Prophet ﷺ do?' },
          correct: { ar: 'سلك طريقًا آخر تجنّبًا للقتال', fr: 'Il prend un autre chemin pour éviter le combat', en: 'He takes another route to avoid fighting' },
          distractors: [
            {
              label: { ar: 'هاجمهم فورًا', fr: 'Il les attaque aussitôt', en: 'He attacks them at once' },
              hint: { ar: 'لم يأتوا للقتال: فكّر في طريقٍ يجنّبهم الحرب.', fr: 'Ils ne venaient pas combattre : pense à un chemin qui évite la guerre.', en: 'They had not come to fight: think of a road that avoids war.' },
            },
            {
              label: { ar: 'عاد إلى المدينة', fr: 'Il rentre à Médine', en: 'He returns to Madina' },
              hint: { ar: 'واصلوا الطريق نحو مكّة، لكن من جهةٍ أخرى.', fr: 'Ils continuèrent vers La Mecque, par un autre côté.', en: 'They kept going toward Makkah, by another way.' },
            },
          ],
        },
        {
          id: 's3',
          image: `${IMG}/qaswa.png`,
          prompt: { ar: 'قرب مكّة بركت القصواء. ماذا قال النبيّ ﷺ؟', fr: 'Près de La Mecque, al-Qaṣwā’ s’agenouille. Que dit le Prophète ﷺ ?', en: 'Near Makkah, al-Qaṣwā’ kneels. What does the Prophet ﷺ say?' },
          correct: { ar: '«حبسها حابس الفيل»', fr: '« Celui qui retint l’éléphant l’a retenue »', en: '“The One who held back the elephant held her back”' },
          distractors: [
            {
              label: { ar: '«إنّها ناقةٌ عنيدة»', fr: '« C’est une chamelle têtue »', en: '“She is a stubborn camel”' },
              hint: { ar: 'هذا ما ظنّه الناس، لكنّه ﷺ قال: «ما ذاك لها بخُلُق».', fr: 'C’est ce que pensaient les gens ; lui ﷺ dit : « ce n’est pas dans sa nature ».', en: 'That is what people thought; he ﷺ said, “that is not her nature.”' },
            },
            {
              label: { ar: '«بدّلوا الناقة»', fr: '« Changez de chamelle »', en: '“Change the camel”' },
              hint: { ar: 'تذكّر قصّة الفيل الذي حُبس عن مكّة عام مولده ﷺ.', fr: 'Pense à l’éléphant retenu loin de La Mecque l’année de sa naissance ﷺ.', en: 'Think of the elephant held back from Makkah in the year of his ﷺ birth.' },
            },
          ],
        },
        {
          id: 's4',
          image: `${IMG}/well.png`,
          prompt: { ar: 'نزلوا على بئرٍ قليلة الماء، وشكا الناس العطش. ثمّ…', fr: 'Ils campent près d’un puits presque vide ; on se plaint de la soif. Alors…', en: 'They camp by a well with little water; people complain of thirst. Then…' },
          correct: { ar: 'وُضع فيها سهمٌ ففاض الماء حتى ارتووا', fr: 'On y place une flèche, et l’eau jaillit jusqu’à les désaltérer', en: 'An arrow is placed in it, and water wells up until all have drunk' },
          distractors: [
            {
              label: { ar: 'رحلوا بحثًا عن الماء', fr: 'Ils partent chercher de l’eau', en: 'They leave to look for water' },
              hint: { ar: 'بقوا في الحديبية: تذكّر السهم.', fr: 'Ils restèrent à al-Ḥudaybiya : souviens-toi de la flèche.', en: 'They stayed at al-Ḥudaybiya: remember the arrow.' },
            },
            {
              label: { ar: 'طلبوا الماء من قريش', fr: 'Ils demandent de l’eau à Quraysh', en: 'They ask Quraysh for water' },
              hint: { ar: 'جاء الماء من البئر نفسها، بعد أن وُضع فيها سهم.', fr: 'L’eau vint du puits lui-même, une fois la flèche placée.', en: 'The water came from the well itself, once the arrow was placed.' },
            },
          ],
        },
      ],
      ending: {
        ar: 'وهكذا خيّم المسلمون في الحديبية، على أبواب مكّة… والآن تبدأ الرسل في الذهاب والمجيء.',
        fr: 'Ainsi les musulmans campèrent à al-Ḥudaybiya, aux portes de La Mecque… Et maintenant, les envoyés vont commencer à aller et venir.',
        en: 'So the Muslims camped at al-Ḥudaybiya, at the gates of Makkah… And now the envoys begin to come and go.',
      },
    },

    // 05 — Explorer: the plain of al-Ḥudaybiya (square, uncropped)
    {
      kind: 'explorer',
      id: 'plain-explorer',
      title: { ar: 'سهل الحديبية', fr: 'La plaine d’al-Ḥudaybiya', en: 'The plain of al-Ḥudaybiya' },
      intro: {
        ar: 'اضغط على كلّ نقطةٍ لتكتشف ما يحكيه هذا المكان.',
        fr: 'Touche chaque point pour découvrir ce que raconte ce lieu.',
        en: 'Tap each point to discover what this place tells.',
      },
      image: `${IMG}/plain.png`,
      imageAlt: {
        ar: 'منظرٌ من الأعلى لسهلٍ رمليّ: شجرةٌ في الوسط، وبئرٌ حجرية صغيرة، وخيامٌ على اليمين، وناقةٌ، وصخورٌ في الأطراف',
        fr: 'Vue d’en haut d’une plaine de sable : un arbre au centre, un petit puits de pierre, des tentes à droite, une chamelle et des rochers sur les bords',
        en: 'Top-down view of a sandy plain: a tree in the centre, a small stone well, tents on the right, a camel and rocks at the edges',
      },
      hotspots: [
        {
          id: 'h-tree',
          x: 47,
          y: 47,
          label: { ar: 'الشجرة', fr: 'L’arbre', en: 'The tree' },
          description: {
            ar: 'تحت شجرةٍ في الحديبية بايع الصحابة النبيّ ﷺ «بيعة الرضوان»، وفيها نزل قوله تعالى: ﴿لَقَدْ رَضِيَ اللَّهُ عَنِ الْمُؤْمِنِينَ إِذْ يُبَايِعُونَكَ تَحْتَ الشَّجَرَةِ﴾.',
            fr: 'Sous un arbre d’al-Ḥudaybiya, les Compagnons prêtèrent au Prophète ﷺ le « serment de l’Agrément » (bay‘at al-Riḍwān) ; Dieu dit : « Dieu a agréé les croyants quand ils te prêtaient serment sous l’arbre. »',
            en: 'Under a tree at al-Ḥudaybiya, the Companions gave the Prophet ﷺ the “Pledge of Good Pleasure” (bay‘at al-Riḍwān); God said: “God was pleased with the believers when they pledged to you under the tree.”',
          },
        },
        {
          id: 'h-well',
          x: 38,
          y: 67,
          label: { ar: 'البئر', fr: 'Le puits', en: 'The well' },
          description: {
            ar: 'بئرٌ قليلة الماء نزحها الناس سريعًا، فلمّا وُضع فيها سهم النبيّ ﷺ فاض ماؤها حتى ارتووا جميعًا.',
            fr: 'Un puits presque à sec que les gens vidèrent vite ; quand la flèche du Prophète ﷺ y fut placée, l’eau jaillit jusqu’à désaltérer tout le monde.',
            en: 'A well with little water that people soon drained; when the Prophet’s ﷺ arrow was placed in it, water welled up until everyone had drunk.',
          },
        },
        {
          id: 'h-camp',
          x: 70,
          y: 62,
          label: { ar: 'المخيّم', fr: 'Le camp', en: 'The camp' },
          description: {
            ar: 'هنا خيّم نحو ألفٍ وأربعمائة مسلمٍ محرمين، على أبواب مكّة، ينتظرون ما تقرّره قريش.',
            fr: 'Ici campaient environ mille quatre cents musulmans en iḥrām, aux portes de La Mecque, attendant la décision de Quraysh.',
            en: 'Here about one thousand four hundred Muslims in iḥrām camped at the gates of Makkah, waiting for Quraysh’s decision.',
          },
        },
        {
          id: 'h-hady',
          x: 85,
          y: 77,
          label: { ar: 'الهدي', fr: 'L’offrande', en: 'The offering' },
          description: {
            ar: 'ساق المسلمون الإبل هديًا ليُذبح عند البيت: علامةٌ واضحة على أنّهم جاؤوا معظّمين لا محاربين.',
            fr: 'Les musulmans menaient des chameaux en offrande, à sacrifier près de la Maison : signe clair qu’ils venaient honorer, non combattre.',
            en: 'The Muslims drove camels as an offering to be sacrificed at the House: a clear sign they came to honour it, not to fight.',
          },
        },
        {
          id: 'h-road',
          x: 7,
          y: 25,
          label: { ar: 'طريق مكّة', fr: 'La route de La Mecque', en: 'The road to Makkah' },
          description: {
            ar: 'وراء هذه الجبال مكّة. منعت قريش المسلمين من دخولها، فبدأت الرسل تذهب وتجيء بين الفريقين.',
            fr: 'Derrière ces montagnes, La Mecque. Quraysh en interdit l’entrée aux musulmans, et les envoyés commencèrent à aller et venir entre les deux camps.',
            en: 'Behind these mountains lies Makkah. Quraysh barred the Muslims from entering, and envoys began to go back and forth between the two sides.',
          },
        },
      ],
    },

    // 06 — Reading: envoys, ‘Uthmān and the Pledge
    {
      kind: 'reading',
      id: 'reading-envoys',
      title: { ar: 'اقرأ: رسلٌ وبيعة', fr: 'Lis : des envoyés et un serment', en: 'Read: envoys and a pledge' },
      intro: {
        ar: 'من جاء إلى المخيّم؟ ومن ذهب إلى مكّة؟ اقرأ، ثمّ امشِ في طريق الرسل.',
        fr: 'Qui vint au camp ? Qui alla à La Mecque ? Lis, puis suis le chemin des envoyés.',
        en: 'Who came to the camp? Who went to Makkah? Read, then walk the envoys’ path.',
      },
      image: `${IMG}/tree.png`,
      imageAlt: {
        ar: 'شجرةٌ وحيدة وارفة في سهلٍ رمليّ عند الغروب',
        fr: 'Un arbre solitaire et touffu dans une plaine de sable au coucher du soleil',
        en: 'A lone leafy tree on a sandy plain at sunset',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'بُديل بن ورقاء', fr: 'Budayl ibn Warqā’', en: 'Budayl ibn Warqā’' },
          text: {
            ar: 'جاء بُديل بن ورقاء الخزاعي، فقال له النبيّ ﷺ: إنّا لم نجئ لقتال أحد، ولكن جئنا معتمرين؛ وإنّ قريشًا قد أنهكتها الحرب، فإن شاؤوا جعلتُ بيني وبينهم مدّةً من الصلح.',
            fr: 'Budayl ibn Warqā’ al-Khuzā‘ī vint ; le Prophète ﷺ lui dit : nous ne sommes pas venus combattre qui que ce soit, mais pour la ‘umra ; la guerre a épuisé Quraysh ; s’ils le veulent, je leur accorderai une période de trêve.',
            en: 'Budayl ibn Warqā’ al-Khuzā‘ī came, and the Prophet ﷺ told him: we have not come to fight anyone, but to perform ‘umra; war has worn Quraysh out, and if they wish, I will agree a period of truce with them.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'عروة بن مسعود', fr: '‘Urwa ibn Mas‘ūd', en: '‘Urwa ibn Mas‘ūd' },
          text: {
            ar: 'ثمّ جاء عروة بن مسعود الثقفي، فرأى كيف يعظّم الصحابة نبيّهم ﷺ. فرجع إلى قريش وقال: لقد وفدتُ على الملوك، على قيصر وكسرى والنجاشي، فما رأيتُ ملكًا يعظّمه أصحابه كما يعظّم أصحابُ محمّدٍ محمّدًا. ونصحهم بقبول ما عرضه.',
            fr: 'Puis vint ‘Urwa ibn Mas‘ūd al-Thaqafī ; il vit combien les Compagnons honoraient leur Prophète ﷺ. De retour auprès de Quraysh, il dit : j’ai visité des rois — César, Kisrā, le Négus — et je n’ai vu aucun roi honoré par les siens comme Muḥammad l’est par ses compagnons. Il leur conseilla d’accepter son offre.',
            en: 'Then came ‘Urwa ibn Mas‘ūd al-Thaqafī, who saw how the Companions honoured their Prophet ﷺ. Back with Quraysh he said: I have visited kings — Caesar, Kisrā and the Negus — and never saw a king honoured by his followers as Muḥammad is honoured by his companions. He advised them to accept his offer.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'عثمان في مكّة', fr: '‘Uthmān à La Mecque', en: '‘Uthmān in Makkah' },
          text: {
            ar: 'وأرسل النبيّ ﷺ عثمان بن عفّان رضي الله عنه إلى مكّة يخبر قريشًا أنّهم جاؤوا معتمرين. فاحتبسته قريش، وشاع بين المسلمين أنّه قُتل.',
            fr: 'Le Prophète ﷺ envoya ‘Uthmān ibn ‘Affān (qu’Allah l’agrée) à La Mecque dire à Quraysh qu’ils venaient pour la ‘umra. Quraysh le retint, et le bruit courut parmi les musulmans qu’il avait été tué.',
            en: 'The Prophet ﷺ sent ‘Uthmān ibn ‘Affān (may God be pleased with him) to Makkah to tell Quraysh they had come for ‘umra. Quraysh held him back, and a rumour spread among the Muslims that he had been killed.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'بيعة الرضوان', fr: 'Le serment de l’Agrément', en: 'The Pledge of Good Pleasure' },
          text: {
            ar: 'فدعا النبيّ ﷺ أصحابه إلى البيعة، فبايعوه تحت الشجرة. ثمّ تبيّن أنّ خبر مقتل عثمان غير صحيح. وفيهم نزل قوله تعالى: ﴿لَقَدْ رَضِيَ اللَّهُ عَنِ الْمُؤْمِنِينَ إِذْ يُبَايِعُونَكَ تَحْتَ الشَّجَرَةِ﴾ [الفتح: 18].',
            fr: 'Le Prophète ﷺ appela alors ses Compagnons à lui prêter serment, et ils le firent sous l’arbre. Puis l’on sut que la nouvelle de la mort de ‘Uthmān était fausse. C’est à leur sujet que Dieu révéla : « Dieu a agréé les croyants quand ils te prêtaient serment sous l’arbre » (al-Fatḥ 48:18).',
            en: 'The Prophet ﷺ then called his Companions to a pledge, and they pledged to him under the tree. Later it became clear that the news of ‘Uthmān’s death was false. About them God revealed: “God was pleased with the believers when they pledged to you under the tree” (al-Fatḥ 48:18).',
          },
        },
        {
          id: 'p5',
          heading: { ar: 'سُهيل بن عمرو', fr: 'Suhayl ibn ‘Amr', en: 'Suhayl ibn ‘Amr' },
          text: {
            ar: 'وأخيرًا أرسلت قريش سُهيل بن عمرو ليعقد الصلح. فلمّا رآه النبيّ ﷺ مقبلًا قال: «قد سهُل لكم من أمركم».',
            fr: 'Enfin Quraysh envoya Suhayl ibn ‘Amr conclure la trêve. En le voyant arriver, le Prophète ﷺ dit : « Votre affaire s’est facilitée » (un jeu sur son nom, Suhayl, « facile »).',
            en: 'At last Quraysh sent Suhayl ibn ‘Amr to make the treaty. Seeing him approach, the Prophet ﷺ said: “Your matter has been made easy for you” (a play on his name, Suhayl, “easy”).',
          },
        },
      ],
    },

    // 07 — Journey: the envoys
    {
      kind: 'journey',
      id: 'envoys-journey',
      title: { ar: 'في طريق الرسل', fr: 'Sur le chemin des envoyés', en: 'On the envoys’ path' },
      intro: {
        ar: 'خمس محطّات بين المخيّم ومكّة. أجب عند كلّ محطّة لتتقدّم.',
        fr: 'Cinq étapes entre le camp et La Mecque. Réponds à chaque étape pour avancer.',
        en: 'Five stops between the camp and Makkah. Answer at each stop to move on.',
      },
      stops: [
        {
          id: 'budayl',
          name: { ar: 'زيارة بُديل', fr: 'La visite de Budayl', en: 'Budayl’s visit' },
          question: { ar: 'ماذا أخبره النبيّ ﷺ؟', fr: 'Que lui dit le Prophète ﷺ ?', en: 'What did the Prophet ﷺ tell him?' },
          options: [
            { id: 'a', label: { ar: 'جئنا معتمرين لا مقاتلين', fr: 'Nous venons pour la ‘umra, non pour combattre', en: 'We came for ‘umra, not to fight' }, correct: true },
            { id: 'b', label: { ar: 'جئنا لنفتح مكّة', fr: 'Nous venons prendre La Mecque', en: 'We came to take Makkah' }, correct: false, hint: { ar: 'تذكّر الإحرام والهدي.', fr: 'Pense à l’iḥrām et à l’offrande.', en: 'Think of the iḥrām and the offering.' } },
            { id: 'c', label: { ar: 'سنرجع ولن نعود أبدًا', fr: 'Nous partirons pour toujours', en: 'We will leave and never come back' }, correct: false, hint: { ar: 'بل عرض عليهم مدّةً من الصلح.', fr: 'Il leur proposa plutôt une période de trêve.', en: 'Rather, he offered them a period of truce.' } },
          ],
          reveal: {
            ar: 'قال ﷺ: إنّا لم نجئ لقتال أحد، ولكن جئنا معتمرين؛ فإن شاءت قريشٌ جعلتُ بيني وبينهم مدّة.',
            fr: 'Il ﷺ dit : nous ne sommes pas venus combattre, mais pour la ‘umra ; si Quraysh le veut, je lui accorderai une trêve.',
            en: 'He ﷺ said: we have not come to fight anyone but to perform ‘umra; if Quraysh wishes, I will agree a truce with them.',
          },
        },
        {
          id: 'urwa',
          name: { ar: 'عيون عروة', fr: 'Les yeux de ‘Urwa', en: '‘Urwa’s eyes' },
          question: { ar: 'ما الذي أدهش عروة بن مسعود في المخيّم؟', fr: 'Qu’est-ce qui étonna ‘Urwa ibn Mas‘ūd au camp ?', en: 'What amazed ‘Urwa ibn Mas‘ūd in the camp?' },
          options: [
            { id: 'a', label: { ar: 'كثرة السلاح', fr: 'L’abondance des armes', en: 'The great number of weapons' }, correct: false, hint: { ar: 'لم يحملوا إلا السيوف في أغمادها.', fr: 'Ils n’avaient que leurs sabres au fourreau.', en: 'They had only sheathed swords.' } },
            { id: 'b', label: { ar: 'تعظيم الصحابة لنبيّهم ﷺ', fr: 'Le respect des Compagnons pour leur Prophète ﷺ', en: 'The Companions’ reverence for their Prophet ﷺ' }, correct: true },
            { id: 'c', label: { ar: 'غنى المسلمين', fr: 'La richesse des musulmans', en: 'The Muslims’ wealth' }, correct: false, hint: { ar: 'قارنهم بالملوك في شيءٍ آخر غير المال.', fr: 'Il les compara aux rois pour autre chose que l’argent.', en: 'He compared them to kings in something other than money.' } },
          ],
          reveal: {
            ar: 'قال لقريش: وفدتُ على قيصر وكسرى والنجاشي، فما رأيتُ ملكًا يعظّمه أصحابه كما يعظّم أصحابُ محمّدٍ محمّدًا ﷺ.',
            fr: 'Il dit à Quraysh : j’ai visité César, Kisrā et le Négus ; jamais roi ne fut honoré par les siens comme Muḥammad ﷺ par ses compagnons.',
            en: 'He told Quraysh: I have visited Caesar, Kisrā and the Negus, and never saw a king honoured by his men as Muḥammad ﷺ is by his companions.',
          },
        },
        {
          id: 'uthman',
          name: { ar: 'عثمان في مكّة', fr: '‘Uthmān à La Mecque', en: '‘Uthmān in Makkah' },
          question: { ar: 'أيّ خبرٍ شاع بين المسلمين بعد ذهاب عثمان رضي الله عنه؟', fr: 'Quelle rumeur courut après le départ de ‘Uthmān ?', en: 'What rumour spread after ‘Uthmān left?' },
          options: [
            { id: 'a', label: { ar: 'أنّه قُتل', fr: 'Qu’il avait été tué', en: 'That he had been killed' }, correct: true },
            { id: 'b', label: { ar: 'أنّ قريشًا فتحت الأبواب', fr: 'Que Quraysh ouvrait les portes', en: 'That Quraysh had opened the gates' }, correct: false, hint: { ar: 'بل احتبسته قريش… فخاف عليه المسلمون.', fr: 'Au contraire, Quraysh le retint… et les musulmans craignirent pour lui.', en: 'No — Quraysh held him back… and the Muslims feared for him.' } },
            { id: 'c', label: { ar: 'أنّه رجع إلى المدينة', fr: 'Qu’il était rentré à Médine', en: 'That he had gone back to Madina' }, correct: false, hint: { ar: 'كان خبرًا مخيفًا دفعهم إلى البيعة.', fr: 'C’était une nouvelle effrayante qui les poussa au serment.', en: 'It was frightening news that led them to the pledge.' } },
          ],
          reveal: {
            ar: 'احتبسته قريش، وشاع أنّه قُتل، ثمّ تبيّن أنّ الخبر غير صحيح.',
            fr: 'Quraysh le retint et l’on crut qu’il avait été tué ; puis il s’avéra que la nouvelle était fausse.',
            en: 'Quraysh held him back and people believed he had been killed; later the news proved false.',
          },
        },
        {
          id: 'tree',
          name: { ar: 'تحت الشجرة', fr: 'Sous l’arbre', en: 'Under the tree' },
          image: `${IMG}/tree.png`,
          question: { ar: 'ماذا سُمّيت البيعة تحت الشجرة؟', fr: 'Comment s’appelle le serment sous l’arbre ?', en: 'What is the pledge under the tree called?' },
          options: [
            { id: 'a', label: { ar: 'بيعة العقبة', fr: 'Le serment d’al-‘Aqaba', en: 'The Pledge of al-‘Aqaba' }, correct: false, hint: { ar: 'العقبة كانت قبل الهجرة. هذه في الحديبية.', fr: 'Al-‘Aqaba eut lieu avant l’Hégire. Celle-ci est à al-Ḥudaybiya.', en: 'Al-‘Aqaba was before the Hijra. This one is at al-Ḥudaybiya.' } },
            { id: 'b', label: { ar: 'بيعة الرضوان', fr: 'Le serment de l’Agrément (al-Riḍwān)', en: 'The Pledge of Good Pleasure (al-Riḍwān)' }, correct: true },
            { id: 'c', label: { ar: 'حلف الفضول', fr: 'Le pacte des Vertueux', en: 'The Pact of the Virtuous' }, correct: false, hint: { ar: 'حلف الفضول كان قبل البعثة. فكّر في رضا الله.', fr: 'Ce pacte date d’avant la Révélation. Pense à l’agrément de Dieu.', en: 'That pact was before the Revelation. Think of God’s good pleasure.' } },
          ],
          reveal: {
            ar: 'بيعة الرضوان، لأنّ الله أخبر أنّه رضي عن المؤمنين إذ يبايعون تحت الشجرة.',
            fr: 'Le serment de l’Agrément, car Dieu annonça qu’Il avait agréé les croyants qui prêtaient serment sous l’arbre.',
            en: 'The Pledge of Good Pleasure, because God declared He was pleased with the believers who pledged under the tree.',
          },
        },
        {
          id: 'suhayl',
          name: { ar: 'مقدم سُهيل', fr: 'L’arrivée de Suhayl', en: 'Suhayl arrives' },
          question: { ar: 'لماذا قال النبيّ ﷺ: «قد سهُل لكم من أمركم»؟', fr: 'Pourquoi le Prophète ﷺ dit-il : « Votre affaire s’est facilitée » ?', en: 'Why did the Prophet ﷺ say, “Your matter has been made easy”?' },
          options: [
            { id: 'a', label: { ar: 'لأنّ سُهيلًا جاء ليعقد الصلح', fr: 'Parce que Suhayl venait conclure la trêve', en: 'Because Suhayl came to make the treaty' }, correct: true },
            { id: 'b', label: { ar: 'لأنّ قريشًا استسلمت', fr: 'Parce que Quraysh se rendait', en: 'Because Quraysh surrendered' }, correct: false, hint: { ar: 'لم تستسلم، لكنّها رضيت بالتفاوض.', fr: 'Elle ne se rendit pas, mais accepta de négocier.', en: 'It did not surrender, but agreed to negotiate.' } },
            { id: 'c', label: { ar: 'لأنّ عثمان رجع', fr: 'Parce que ‘Uthmān était revenu', en: 'Because ‘Uthmān had returned' }, correct: false, hint: { ar: 'انظر إلى اسم الرجل القادم: سُهيل.', fr: 'Regarde le nom de l’homme qui arrive : Suhayl.', en: 'Look at the arriving man’s name: Suhayl.' } },
          ],
          reveal: {
            ar: 'أرسلت قريش سُهيل بن عمرو ليعقد الصلح، فتفاءل النبيّ ﷺ باسمه.',
            fr: 'Quraysh envoya Suhayl ibn ‘Amr conclure la trêve, et le Prophète ﷺ vit dans son nom un bon présage.',
            en: 'Quraysh sent Suhayl ibn ‘Amr to make the treaty, and the Prophet ﷺ took his name as a good omen.',
          },
        },
      ],
      arrival: {
        ar: 'وصلتَ إلى خيمة الصلح! سُهيل جالس، والكاتب يستعدّ… فلنحضر الكتابة.',
        fr: 'Te voici à la tente de la trêve ! Suhayl est assis, le scribe se prépare… Assistons à la rédaction.',
        en: 'You have reached the treaty tent! Suhayl is seated, the scribe is getting ready… Let us watch the writing.',
      },
    },

    // 08 — Verses: al-Fatḥ 48:18 and 48:1
    {
      kind: 'verses',
      id: 'verses-fath',
      title: { ar: 'آياتٌ من سورة الفتح', fr: 'Des versets de la sourate al-Fatḥ', en: 'Verses from Sūrat al-Fatḥ' },
      intro: {
        ar: 'رتّب كلمات كلّ آية كما نزلت.',
        fr: 'Remets les mots de chaque verset dans l’ordre.',
        en: 'Put the words of each verse back in order.',
      },
      verses: [
        {
          id: 'v18',
          context: { ar: 'عن الذين بايعوا تحت الشجرة:', fr: 'Au sujet de ceux qui prêtèrent serment sous l’arbre :', en: 'About those who pledged under the tree:' },
          ref: { ar: 'الفتح: 18', fr: 'al-Fatḥ 48:18', en: 'al-Fatḥ 48:18' },
          words: ['لَقَدْ', 'رَضِيَ', 'اللَّهُ', 'عَنِ', 'الْمُؤْمِنِينَ', 'إِذْ', 'يُبَايِعُونَكَ', 'تَحْتَ', 'الشَّجَرَةِ'],
          meaning: {
            ar: 'رضي الله عن المؤمنين حين بايعوا نبيّه ﷺ تحت الشجرة في الحديبية.',
            fr: 'Dieu a agréé les croyants quand ils prêtèrent serment à Son Prophète ﷺ sous l’arbre d’al-Ḥudaybiya.',
            en: 'God was pleased with the believers when they pledged to His Prophet ﷺ under the tree at al-Ḥudaybiya.',
          },
        },
        {
          id: 'v1',
          context: { ar: 'نزلت في طريق العودة من الحديبية:', fr: 'Révélé sur le chemin du retour d’al-Ḥudaybiya :', en: 'Revealed on the way back from al-Ḥudaybiya:' },
          ref: { ar: 'الفتح: 1', fr: 'al-Fatḥ 48:1', en: 'al-Fatḥ 48:1' },
          words: ['إِنَّا', 'فَتَحْنَا', 'لَكَ', 'فَتْحًا', 'مُبِينًا'],
          meaning: {
            ar: 'سمّى الله الصلح «فتحًا مبينًا»، وإن بدا في ظاهره قاسيًا.',
            fr: 'Dieu appela la trêve « une victoire éclatante », même si elle semblait dure.',
            en: 'God called the treaty “a clear victory”, even though it looked harsh.',
          },
        },
      ],
    },

    // 09 — Reading: writing the treaty and its terms
    {
      kind: 'reading',
      id: 'reading-treaty',
      title: { ar: 'اقرأ: كتابة الصلح وشروطه', fr: 'Lis : la rédaction et les clauses', en: 'Read: writing the treaty and its terms' },
      intro: {
        ar: 'اقرأ بانتباه: بعدها ستحضر الكتابة، ثمّ ترتّب الشروط بنفسك.',
        fr: 'Lis attentivement : ensuite tu assisteras à la rédaction, puis tu classeras toi-même les clauses.',
        en: 'Read carefully: next you will watch the writing, then sort the terms yourself.',
      },
      image: `${IMG}/treaty.png`,
      imageAlt: {
        ar: 'رقٌّ أبيض مبسوط على حصيرٍ داخل خيمة، بجانبه قلمٌ ودواةٌ ومصباحٌ مضيء',
        fr: 'Un parchemin vierge déroulé sur une natte dans une tente, à côté d’un calame, d’un encrier et d’une lampe allumée',
        en: 'A blank parchment spread on a mat inside a tent, beside a reed pen, an inkwell and a lit lamp',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: '«باسمك اللهمّ»', fr: '« En Ton nom, ô Dieu »', en: '“In Your name, O God”' },
          text: {
            ar: 'دعا النبيّ ﷺ الكاتب عليّ بن أبي طالب رضي الله عنه، فأملى: «بسم الله الرحمن الرحيم». فقال سُهيل: أمّا الرحمن فما أدري ما هو، ولكن اكتب: «باسمك اللهمّ». فوافق النبيّ ﷺ.',
            fr: 'Le Prophète ﷺ appela le scribe, ‘Alī ibn Abī Ṭālib (qu’Allah l’agrée), et dicta : « Au nom de Dieu, le Tout-Miséricordieux, le Très-Miséricordieux. » Suhayl dit : « Le Tout-Miséricordieux, je ne sais ce que c’est ; écris : “En Ton nom, ô Dieu”. » Le Prophète ﷺ accepta.',
            en: 'The Prophet ﷺ called the scribe, ‘Alī ibn Abī Ṭālib (may God be pleased with him), and dictated: “In the name of God, the Most Merciful, the Most Compassionate.” Suhayl said: “As for ‘the Most Merciful’, I do not know what that is; write: ‘In Your name, O God.’” The Prophet ﷺ agreed.',
          },
        },
        {
          id: 'p2',
          heading: { ar: '«محمد بن عبد الله»', fr: '« Muḥammad fils de ‘Abd Allāh »', en: '“Muḥammad son of ‘Abdullāh”' },
          text: {
            ar: 'ثمّ أملى: «هذا ما قاضى عليه محمّدٌ رسول الله». فقال سُهيل: لو كنّا نعلم أنّك رسول الله ما صددناك عن البيت، اكتب: «محمد بن عبد الله». فقال ﷺ: «والله إنّي لرسول الله وإن كذّبتموني، اكتب: محمد بن عبد الله».',
            fr: 'Puis il dicta : « Voici ce qu’a conclu Muḥammad, Messager de Dieu. » Suhayl dit : « Si nous savions que tu es le Messager de Dieu, nous ne t’aurions pas écarté de la Maison ; écris : Muḥammad fils de ‘Abd Allāh. » Il ﷺ dit : « Par Dieu, je suis le Messager de Dieu même si vous me démentez ; écris : Muḥammad fils de ‘Abd Allāh. »',
            en: 'Then he dictated: “This is what Muḥammad, the Messenger of God, has agreed.” Suhayl said: “If we knew you were God’s Messenger, we would not have barred you from the House; write: Muḥammad son of ‘Abdullāh.” He ﷺ said: “By God, I am the Messenger of God even if you deny me; write: Muḥammad son of ‘Abdullāh.”',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'الحرب والعمرة', fr: 'La guerre et la ‘umra', en: 'War and ‘umra' },
          text: {
            ar: 'اتّفقوا على وضع الحرب بين الفريقين عشر سنين. وأن يرجع المسلمون هذا العام دون أن يدخلوا مكّة، ثمّ يأتوا في العام القادم فيقيموا بها ثلاثة أيّام، وليس معهم من السلاح إلا السيوف في أغمادها.',
            fr: 'Ils convinrent d’arrêter la guerre entre les deux camps pendant dix ans ; que les musulmans rentrent cette année sans entrer à La Mecque, puis reviennent l’an prochain y rester trois jours, sans autre arme que leurs sabres au fourreau.',
            en: 'They agreed to lay down war between the two sides for ten years; that the Muslims go back this year without entering Makkah, then come next year and stay three days, with no weapons but their swords in their sheaths.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'الناس والقبائل', fr: 'Les personnes et les tribus', en: 'People and tribes' },
          text: {
            ar: 'ومن جاء من قريشٍ إلى المسلمين دون إذن وليّه ردّوه إليهم، ومن جاء من المسلمين إلى قريش لم تردّه. ومن أراد من القبائل أن يدخل في عهد محمّدٍ ﷺ دخل، ومن أراد أن يدخل في عهد قريشٍ دخل: فدخلت خزاعة في عهد المسلمين، ودخلت بنو بكرٍ في عهد قريش.',
            fr: 'Toute personne de Quraysh venant aux musulmans sans la permission de son tuteur serait rendue, mais celui des musulmans qui irait à Quraysh ne serait pas rendu. Chaque tribu pouvait entrer dans le pacte de Muḥammad ﷺ ou dans celui de Quraysh : Khuzā‘a rejoignit les musulmans, et Banū Bakr rejoignit Quraysh.',
            en: 'Anyone from Quraysh who came to the Muslims without his guardian’s permission would be sent back, but anyone from the Muslims who went to Quraysh would not be. Any tribe could join the pact of Muḥammad ﷺ or the pact of Quraysh: Khuzā‘a joined the Muslims, and Banū Bakr joined Quraysh.',
          },
        },
      ],
    },

    // 10 — Chat: writing the treaty (the Prophet ﷺ speaks only through the narrator)
    {
      kind: 'chat',
      id: 'chat-writing',
      title: { ar: 'في خيمة الصلح', fr: 'Sous la tente de la trêve', en: 'In the treaty tent' },
      intro: {
        ar: 'أنت تختار ما قيل. كلّ اختيارٍ صحيح يصير رسالة.',
        fr: 'C’est toi qui choisis ce qui fut dit. Chaque bon choix devient un message.',
        en: 'You choose what was said. Each right choice becomes a message.',
      },
      image: `${IMG}/treaty.png`,
      imageAlt: {
        ar: 'رقٌّ أبيض مبسوط على حصيرٍ داخل خيمة، بجانبه قلمٌ ودواةٌ ومصباح',
        fr: 'Un parchemin vierge sur une natte dans une tente, avec un calame, un encrier et une lampe',
        en: 'A blank parchment on a mat inside a tent, with a reed pen, an inkwell and a lamp',
      },
      speakers: [
        { id: 'rawi', name: { ar: 'الراوي', fr: 'Le narrateur', en: 'Narrator' }, avatar: '📜', side: 'start', tone: 'night' },
        { id: 'suhayl', name: { ar: 'سُهيل بن عمرو', fr: 'Suhayl ibn ‘Amr', en: 'Suhayl ibn ‘Amr' }, avatar: '🐪', side: 'end', tone: 'clay' },
      ],
      steps: [
        {
          type: 'msg',
          id: 's1',
          who: 'rawi',
          text: {
            ar: 'دعا النبيّ ﷺ الكاتب، وأملى عليه: «بسم الله الرحمن الرحيم».',
            fr: 'Le Prophète ﷺ appela le scribe et dicta : « Au nom de Dieu, le Tout-Miséricordieux, le Très-Miséricordieux. »',
            en: 'The Prophet ﷺ called the scribe and dictated: “In the name of God, the Most Merciful, the Most Compassionate.”',
          },
        },
        {
          type: 'reply',
          id: 's2',
          who: 'suhayl',
          prompt: { ar: 'ماذا قال سُهيل؟', fr: 'Que dit Suhayl ?', en: 'What did Suhayl say?' },
          options: [
            {
              id: 'a',
              label: { ar: 'أمّا الرحمن فما أدري ما هو، اكتب: «باسمك اللهمّ».', fr: '« Le Tout-Miséricordieux, je ne sais ce que c’est ; écris : “En Ton nom, ô Dieu”. »', en: '“‘The Most Merciful’ — I do not know what that is; write: ‘In Your name, O God.’”' },
              correct: true,
              hint: { ar: 'نعم، هذا ما قاله.', fr: 'Oui, c’est ce qu’il dit.', en: 'Yes, that is what he said.' },
            },
            {
              id: 'b',
              label: { ar: 'لا نكتب شيئًا أبدًا.', fr: '« N’écrivons rien du tout. »', en: '“Let us write nothing at all.”' },
              correct: false,
              hint: { ar: 'جاء سُهيل ليعقد الصلح، لكنّه اعترض على كلمة.', fr: 'Suhayl venait conclure la trêve, mais il contesta un mot.', en: 'Suhayl came to make the treaty, but he objected to one word.' },
            },
            {
              id: 'c',
              label: { ar: 'اكتب ما شئت، لا اعتراض.', fr: '« Écris ce que tu veux. »', en: '“Write whatever you like.”' },
              correct: false,
              hint: { ar: 'اعترض سُهيل على كلمة «الرحمن».', fr: 'Suhayl contesta le mot « le Tout-Miséricordieux ».', en: 'Suhayl objected to the word “the Most Merciful”.' },
            },
          ],
        },
        {
          type: 'msg',
          id: 's3',
          who: 'rawi',
          text: {
            ar: 'فوافق النبيّ ﷺ، وأملى: «هذا ما قاضى عليه محمّدٌ رسول الله».',
            fr: 'Le Prophète ﷺ accepta et dicta : « Voici ce qu’a conclu Muḥammad, Messager de Dieu. »',
            en: 'The Prophet ﷺ agreed, and dictated: “This is what Muḥammad, the Messenger of God, has agreed.”',
          },
        },
        {
          type: 'reply',
          id: 's4',
          who: 'suhayl',
          prompt: { ar: 'وعلى ماذا اعترض سُهيل هذه المرّة؟', fr: 'Et que contesta Suhayl cette fois ?', en: 'And what did Suhayl object to this time?' },
          options: [
            {
              id: 'a',
              label: { ar: 'على عدد سنوات الصلح.', fr: 'Le nombre d’années de la trêve.', en: 'The number of years of the truce.' },
              correct: false,
              hint: { ar: 'اعترض على وصفٍ في الجملة نفسها.', fr: 'Il contesta un titre dans la même phrase.', en: 'He objected to a title in that same sentence.' },
            },
            {
              id: 'b',
              label: { ar: 'لو نعلم أنّك رسول الله ما صددناك، اكتب: «محمد بن عبد الله».', fr: '« Si nous savions que tu es le Messager de Dieu, nous ne t’aurions pas écarté ; écris : Muḥammad fils de ‘Abd Allāh. »', en: '“If we knew you were God’s Messenger we would not have barred you; write: Muḥammad son of ‘Abdullāh.”' },
              correct: true,
              hint: { ar: 'صحيح.', fr: 'Exact.', en: 'Correct.' },
            },
          ],
        },
        {
          type: 'msg',
          id: 's5',
          who: 'rawi',
          text: {
            ar: 'فقال النبيّ ﷺ: «والله إنّي لرسول الله وإن كذّبتموني، اكتب: محمد بن عبد الله». لقد قبل الكلمة ليتمّ الصلح، ولم يتنازل عن الحقّ.',
            fr: 'Le Prophète ﷺ dit : « Par Dieu, je suis le Messager de Dieu même si vous me démentez ; écris : Muḥammad fils de ‘Abd Allāh. » Il accepta le mot pour que la trêve se fasse, sans renoncer à la vérité.',
            en: 'The Prophet ﷺ said: “By God, I am the Messenger of God even if you deny me; write: Muḥammad son of ‘Abdullāh.” He accepted the wording so the treaty could happen, without giving up the truth.',
          },
        },
        {
          type: 'reply',
          id: 's6',
          who: 'suhayl',
          prompt: { ar: 'ثمّ طلب سُهيل شرطًا في العمرة. ما هو؟', fr: 'Puis Suhayl posa une condition sur la ‘umra. Laquelle ?', en: 'Then Suhayl set a condition on the ‘umra. Which?' },
          options: [
            {
              id: 'a',
              label: { ar: 'ترجعون هذا العام، وتأتون العام القادم ثلاثة أيّام.', fr: '« Vous rentrez cette année et revenez l’an prochain pour trois jours. »', en: '“You go back this year, and come next year for three days.”' },
              correct: true,
              hint: { ar: 'صحيح.', fr: 'Exact.', en: 'Correct.' },
            },
            {
              id: 'b',
              label: { ar: 'لا تأتون مكّة أبدًا.', fr: '« Vous ne viendrez jamais à La Mecque. »', en: '“You will never come to Makkah.”' },
              correct: false,
              hint: { ar: 'بل سُمح لهم بالعمرة، لكن في العام القادم.', fr: 'La ‘umra leur fut permise, mais l’année suivante.', en: 'The ‘umra was allowed — but the following year.' },
            },
          ],
        },
        {
          type: 'msg',
          id: 's7',
          who: 'rawi',
          text: {
            ar: 'وكُتب الصلح. لكنّ قصّةً مؤلمة كانت تنتظر المسلمين قبل أن يجفّ الحبر…',
            fr: 'Le traité fut écrit. Mais une histoire douloureuse attendait les musulmans avant même que l’encre ne sèche…',
            en: 'The treaty was written. But a painful moment awaited the Muslims before the ink was even dry…',
          },
        },
      ],
    },

    // 11 — Placement: the terms
    {
      kind: 'placement',
      id: 'terms-placement',
      title: { ar: 'رتّب شروط الصلح', fr: 'Classe les clauses de la trêve', en: 'Sort the terms of the treaty' },
      intro: {
        ar: 'ضع كلّ شرطٍ في بابه: اسحبه، أو اضغط البطاقة ثمّ الباب.',
        fr: 'Place chaque clause dans sa rubrique : glisse-la, ou touche la carte puis la rubrique.',
        en: 'Put each term under its heading: drag it, or tap the card then the heading.',
      },
      slots: [
        { id: 'war', label: { ar: 'الحرب', fr: 'La guerre', en: 'War' } },
        { id: 'umra', label: { ar: 'العمرة', fr: 'La ‘umra', en: 'The ‘umra' } },
        { id: 'people', label: { ar: 'من يأتي من الطرفين', fr: 'Ceux qui passent d’un camp à l’autre', en: 'People crossing sides' } },
        { id: 'tribes', label: { ar: 'القبائل', fr: 'Les tribus', en: 'The tribes' } },
      ],
      cards: [
        {
          id: 'k1',
          slotId: 'war',
          label: { ar: 'توضع الحرب عشر سنين', fr: 'Pas de guerre pendant dix ans', en: 'No war for ten years' },
          hint: { ar: 'هذا عن القتال بين الفريقين.', fr: 'Cela concerne le combat entre les deux camps.', en: 'This is about fighting between the two sides.' },
        },
        {
          id: 'k2',
          slotId: 'umra',
          label: { ar: 'يرجع المسلمون هذا العام', fr: 'Les musulmans rentrent cette année', en: 'The Muslims go back this year' },
          hint: { ar: 'هذا عن زيارة البيت.', fr: 'Cela concerne la visite de la Maison.', en: 'This is about visiting the House.' },
        },
        {
          id: 'k3',
          slotId: 'umra',
          label: { ar: 'ثلاثة أيّام في العام القادم', fr: 'Trois jours l’an prochain', en: 'Three days next year' },
          hint: { ar: 'متى يعتمرون؟ وكم يبقون؟', fr: 'Quand font-ils la ‘umra ? Combien de temps ?', en: 'When do they do ‘umra? For how long?' },
        },
        {
          id: 'k4',
          slotId: 'umra',
          label: { ar: 'السيوف في أغمادها فقط', fr: 'Seulement les sabres au fourreau', en: 'Only sheathed swords' },
          hint: { ar: 'هذا عن دخولهم مكّة في العام القادم.', fr: 'Cela concerne leur entrée à La Mecque l’an prochain.', en: 'This is about their entry into Makkah next year.' },
        },
        {
          id: 'k5',
          slotId: 'people',
          label: { ar: 'من جاء من قريش يُردّ إليها', fr: 'Celui qui vient de Quraysh lui est rendu', en: 'Whoever comes from Quraysh is sent back' },
          hint: { ar: 'هذا عن الأشخاص الذين ينتقلون.', fr: 'Cela concerne les personnes qui passent d’un camp à l’autre.', en: 'This is about individuals who cross over.' },
        },
        {
          id: 'k6',
          slotId: 'people',
          label: { ar: 'من ذهب إلى قريش لا تردّه', fr: 'Celui qui va à Quraysh n’est pas rendu', en: 'Whoever goes to Quraysh is not returned' },
          hint: { ar: 'هذا هو الوجه الآخر للشرط نفسه.', fr: 'C’est l’autre face de la même clause.', en: 'This is the other side of the same term.' },
        },
        {
          id: 'k7',
          slotId: 'tribes',
          label: { ar: 'خزاعة في عهد المسلمين', fr: 'Khuzā‘a dans le pacte des musulmans', en: 'Khuzā‘a in the Muslims’ pact' },
          hint: { ar: 'خزاعة قبيلة، لا شخص.', fr: 'Khuzā‘a est une tribu, pas une personne.', en: 'Khuzā‘a is a tribe, not a person.' },
        },
        {
          id: 'k8',
          slotId: 'tribes',
          label: { ar: 'بنو بكر في عهد قريش', fr: 'Banū Bakr dans le pacte de Quraysh', en: 'Banū Bakr in Quraysh’s pact' },
          hint: { ar: 'بنو بكر قبيلة اختارت حليفها.', fr: 'Banū Bakr est une tribu qui choisit son allié.', en: 'Banū Bakr is a tribe that chose its ally.' },
        },
      ],
    },

    // 12 — Reading: after the treaty
    {
      kind: 'reading',
      id: 'reading-after',
      title: { ar: 'اقرأ: صبرٌ… ثمّ فتح', fr: 'Lis : patience… puis victoire', en: 'Read: patience… then victory' },
      intro: {
        ar: 'لحظاتٌ صعبة عاشها المسلمون بعد الصلح. اقرأها، ثمّ افرز ما وقع ممّا لم يقع.',
        fr: 'Des moments difficiles après la trêve. Lis-les, puis trie ce qui s’est passé et ce qui ne s’est pas passé.',
        en: 'Hard moments after the treaty. Read them, then sort what happened from what did not.',
      },
      image: `${IMG}/hero.png`,
      imageAlt: HERO_ALT,
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'أبو جندل', fr: 'Abū Jandal', en: 'Abū Jandal' },
          text: {
            ar: 'جاء أبو جندل بن سُهيل بن عمرو مسلمًا يرسف في قيوده، فقال أبوه سُهيل: هذا أوّل ما أقاضيك عليه أن تردّه إليّ. فرُدّ، وأوصاه النبيّ ﷺ بالصبر، وأخبره أنّ الله جاعلٌ له ولمن معه من المستضعفين فرجًا ومخرجًا.',
            fr: 'Abū Jandal, fils de Suhayl ibn ‘Amr, arriva musulman, traînant ses chaînes. Son père Suhayl dit : « C’est le premier que tu dois me rendre selon notre accord. » Il fut rendu ; le Prophète ﷺ lui recommanda la patience et lui annonça que Dieu lui accorderait, à lui et aux opprimés avec lui, une issue.',
            en: 'Abū Jandal, son of Suhayl ibn ‘Amr, arrived as a Muslim, dragging his shackles. His father Suhayl said: “He is the first you must return to me under our terms.” He was returned; the Prophet ﷺ urged him to be patient and told him God would grant him and the oppressed with him relief and a way out.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'حزن الصحابة', fr: 'La peine des Compagnons', en: 'The Companions’ sorrow' },
          text: {
            ar: 'شقّ ذلك على المسلمين، حتى سأل عمر بن الخطّاب رضي الله عنه: ألسنا على الحقّ؟ فلِمَ نُعطي الدنيّة في ديننا؟ فأجابه النبيّ ﷺ: «إنّي رسول الله، ولستُ أعصيه، وهو ناصري».',
            fr: 'Ce fut dur pour les musulmans ; ‘Umar ibn al-Khaṭṭāb (qu’Allah l’agrée) demanda : « Ne sommes-nous pas dans le vrai ? Pourquoi céder ainsi dans notre religion ? » Le Prophète ﷺ répondit : « Je suis le Messager de Dieu, je ne Lui désobéis pas, et c’est Lui qui me secourt. »',
            en: 'It was hard on the Muslims; ‘Umar ibn al-Khaṭṭāb (may God be pleased with him) asked: “Are we not in the right? Why accept humiliation in our religion?” The Prophet ﷺ answered: “I am the Messenger of God; I do not disobey Him, and He is my helper.”',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'مشورة أمّ سلمة', fr: 'Le conseil d’Umm Salama', en: 'Umm Salama’s advice' },
          text: {
            ar: 'أمرهم النبيّ ﷺ أن ينحروا هديهم ويحلقوا رؤوسهم، فلم يقم منهم أحد من شدّة حزنهم. فدخل على زوجه أمّ سلمة رضي الله عنها، فأشارت عليه أن يخرج فينحر بُدنه ويدعو حالقه دون أن يكلّم أحدًا. ففعل، فلمّا رأوه قاموا فنحروا وحلق بعضهم لبعض.',
            fr: 'Le Prophète ﷺ leur ordonna de sacrifier leurs offrandes et de se raser la tête, mais nul ne se leva, tant leur peine était grande. Il alla voir son épouse Umm Salama (qu’Allah l’agrée), qui lui conseilla de sortir sacrifier sa bête et d’appeler son barbier sans parler à personne. Il le fit ; en le voyant, ils se levèrent, sacrifièrent et se rasèrent les uns les autres.',
            en: 'The Prophet ﷺ told them to sacrifice their offerings and shave their heads, but no one rose, so great was their sorrow. He went in to his wife Umm Salama (may God be pleased with her), who advised him to go out, sacrifice his camel and call his barber without speaking to anyone. He did so; when they saw him, they rose, sacrificed and shaved one another’s heads.',
          },
        },
        {
          id: 'p4',
          heading: { ar: '﴿إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا﴾', fr: '« Nous t’avons accordé une victoire éclatante »', en: '“We have granted you a clear victory”' },
          text: {
            ar: 'وفي طريق العودة إلى المدينة نزلت سورة الفتح: ﴿إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا﴾. فسأل عمر: أوَفتحٌ هو يا رسول الله؟ قال ﷺ: «نعم».',
            fr: 'Sur le chemin du retour à Médine fut révélée la sourate al-Fatḥ : « Nous t’avons accordé une victoire éclatante. » ‘Umar demanda : « Est-ce donc une victoire, ô Messager de Dieu ? » Il ﷺ répondit : « Oui. »',
            en: 'On the way back to Madina, Sūrat al-Fatḥ was revealed: “We have granted you a clear victory.” ‘Umar asked: “Is it really a victory, O Messenger of God?” He ﷺ said: “Yes.”',
          },
        },
      ],
    },

    // 13 — Swipe: did it happen?
    {
      kind: 'swipe',
      id: 'swipe-after',
      title: { ar: 'وقع أم لم يقع؟', fr: 'Vrai ou piège ?', en: 'Did it happen?' },
      intro: {
        ar: 'بعض البطاقات تحمل ما وقع فعلًا في الحديبية، وبعضها يخدعك. اسحب كلّ بطاقة إلى جهتها.',
        fr: 'Certaines cartes disent ce qui s’est vraiment passé à al-Ḥudaybiya, d’autres te piègent. Glisse chaque carte du bon côté.',
        en: 'Some cards tell what really happened at al-Ḥudaybiya, others try to trick you. Swipe each card to its side.',
      },
      left: {
        label: { ar: 'لم يقع', fr: 'Ne s’est pas passé', en: 'Did not happen' },
        tag: { ar: 'لم يقع', fr: 'Piège', en: 'Did not happen' },
      },
      right: {
        label: { ar: 'وقع فعلًا', fr: 'S’est vraiment passé', en: 'Really happened' },
        tag: { ar: 'وقع', fr: 'Vrai', en: 'Happened' },
      },
      cards: [
        {
          id: 'c1',
          who: { ar: 'أبو جندل', fr: 'Abū Jandal', en: 'Abū Jandal' },
          deed: { ar: 'رُدّ إلى قريش وفق الصلح', fr: 'Il fut rendu à Quraysh selon la trêve', en: 'He was returned to Quraysh under the treaty' },
          side: 'right',
          explanation: { ar: 'نعم، وأوصاه النبيّ ﷺ بالصبر وبشّره بالفرج.', fr: 'Oui ; le Prophète ﷺ lui recommanda la patience et lui annonça une issue.', en: 'Yes; the Prophet ﷺ urged him to be patient and promised relief.' },
        },
        {
          id: 'c2',
          who: { ar: 'المسلمون', fr: 'Les musulmans', en: 'The Muslims' },
          deed: { ar: 'دخلوا مكّة واعتمروا ذلك العام', fr: 'Ils entrèrent à La Mecque cette année-là', en: 'They entered Makkah that year' },
          side: 'left',
          explanation: { ar: 'لا، رجعوا ذلك العام، على أن يأتوا في العام القادم.', fr: 'Non : ils rentrèrent, pour revenir l’année suivante.', en: 'No — they went back, to return the following year.' },
        },
        {
          id: 'c3',
          who: { ar: 'أمّ سلمة', fr: 'Umm Salama', en: 'Umm Salama' },
          deed: { ar: 'أشارت عليه أن ينحر ويحلق أوّلًا', fr: 'Lui conseilla de sacrifier et se raser d’abord', en: 'Advised him to sacrifice and shave first' },
          side: 'right',
          explanation: { ar: 'نعم، ففعل، فاقتدى به الصحابة جميعًا.', fr: 'Oui ; il le fit, et tous les Compagnons suivirent son exemple.', en: 'Yes; he did, and all the Companions followed his example.' },
        },
        {
          id: 'c4',
          who: { ar: 'عروة بن مسعود', fr: '‘Urwa ibn Mas‘ūd', en: '‘Urwa ibn Mas‘ūd' },
          deed: { ar: 'نصح قريشًا بالحرب', fr: 'Conseilla la guerre à Quraysh', en: 'Advised Quraysh to go to war' },
          side: 'left',
          explanation: { ar: 'بل نصحهم بقبول ما عرضه النبيّ ﷺ، بعد ما رأى من تعظيم أصحابه له.', fr: 'Au contraire : il leur conseilla d’accepter l’offre du Prophète ﷺ.', en: 'The opposite: he advised them to accept the Prophet’s ﷺ offer.' },
        },
        {
          id: 'c5',
          who: { ar: 'عثمان رضي الله عنه', fr: '‘Uthmān', en: '‘Uthmān' },
          deed: { ar: 'قُتل في مكّة', fr: 'Fut tué à La Mecque', en: 'Was killed in Makkah' },
          side: 'left',
          explanation: { ar: 'كان ذلك إشاعة؛ احتبسته قريش ثمّ تبيّن أنّ الخبر غير صحيح.', fr: 'Ce n’était qu’une rumeur : Quraysh le retint, puis la nouvelle s’avéra fausse.', en: 'It was only a rumour: Quraysh held him, then the news proved false.' },
        },
        {
          id: 'c6',
          who: { ar: 'سورة الفتح', fr: 'La sourate al-Fatḥ', en: 'Sūrat al-Fatḥ' },
          deed: { ar: 'نزلت في طريق العودة', fr: 'Révélée sur le chemin du retour', en: 'Revealed on the way back' },
          side: 'right',
          explanation: { ar: 'نعم، وسمّت الصلح «فتحًا مبينًا».', fr: 'Oui ; elle appela la trêve « une victoire éclatante ».', en: 'Yes; it called the treaty “a clear victory”.' },
        },
        {
          id: 'c7',
          who: { ar: 'الكاتب', fr: 'Le scribe', en: 'The scribe' },
          deed: { ar: 'كتب في الصلح «محمد بن عبد الله»', fr: 'Écrivit « Muḥammad fils de ‘Abd Allāh »', en: 'Wrote “Muḥammad son of ‘Abdullāh”' },
          side: 'right',
          explanation: { ar: 'نعم، بطلب سُهيل، وقال النبيّ ﷺ: «والله إنّي لرسول الله وإن كذّبتموني».', fr: 'Oui, à la demande de Suhayl ; et le Prophète ﷺ dit : « Par Dieu, je suis le Messager de Dieu même si vous me démentez. »', en: 'Yes, at Suhayl’s request; and the Prophet ﷺ said: “By God, I am the Messenger of God even if you deny me.”' },
        },
        {
          id: 'c8',
          who: { ar: 'الصحابة', fr: 'Les Compagnons', en: 'The Companions' },
          deed: { ar: 'فرحوا بالشروط فور كتابتها', fr: 'Se réjouirent des clauses dès leur écriture', en: 'Rejoiced at the terms as soon as they were written' },
          side: 'left',
          explanation: { ar: 'بل شقّت عليهم، حتى سأل عمر: ألسنا على الحقّ؟', fr: 'Au contraire, elles leur pesèrent, au point que ‘Umar demanda : « Ne sommes-nous pas dans le vrai ? »', en: 'No — the terms weighed on them, so much that ‘Umar asked: “Are we not in the right?”' },
        },
      ],
    },

    // 14 — Reading: spreading Islam and the letters to kings
    {
      kind: 'reading',
      id: 'reading-spread',
      title: { ar: 'اقرأ: الصلح يفتح الأبواب', fr: 'Lis : la trêve ouvre les portes', en: 'Read: the treaty opens doors' },
      intro: {
        ar: 'لماذا كان الصلح فتحًا؟ اقرأ، واحفظ أسماء الملوك وبلادهم: ستحتاجها حالًا!',
        fr: 'Pourquoi la trêve fut-elle une victoire ? Lis, et retiens les rois et leurs pays : tu en auras besoin tout de suite !',
        en: 'Why was the treaty a victory? Read, and remember the kings and their lands — you will need them right away!',
      },
      image: `${IMG}/letters.png`,
      imageAlt: {
        ar: 'رسائل ملفوفة مربوطة بخيوط ومختومة، في حقيبةٍ جلدية على حصير',
        fr: 'Des lettres roulées, nouées et scellées, dans une sacoche de cuir sur une natte',
        en: 'Rolled letters, tied and sealed, in a leather satchel on a mat',
      },
      paragraphs: [
        {
          id: 'p1',
          heading: { ar: 'أمانٌ يفتح القلوب', fr: 'Une paix qui ouvre les cœurs', en: 'Peace that opens hearts' },
          text: {
            ar: 'لمّا وُضعت الحرب أمن الناس، فاختلطوا وتحدّثوا، وسمعوا عن الإسلام دون خوف. فدخل في الإسلام في السنتين بعد الصلح مثلُ من كان دخل فيه قبل ذلك أو أكثر.',
            fr: 'La guerre arrêtée, les gens furent en sécurité : ils se rencontrèrent, se parlèrent et entendirent parler de l’islam sans crainte. En deux ans après la trêve, autant de gens entrèrent dans l’islam qu’avant, ou davantage.',
            en: 'With war laid down, people felt safe: they mixed, talked and heard about Islam without fear. In the two years after the treaty, as many people entered Islam as had before it, or more.',
          },
        },
        {
          id: 'p2',
          heading: { ar: 'من 1400 إلى 10 000', fr: 'De 1 400 à 10 000', en: 'From 1,400 to 10,000' },
          text: {
            ar: 'خرج إلى الحديبية نحو ألفٍ وأربعمائة، ثمّ خرج النبيّ ﷺ بعد سنتين لفتح مكّة في نحو عشرة آلاف.',
            fr: 'Environ mille quatre cents hommes partirent à al-Ḥudaybiya ; deux ans plus tard, le Prophète ﷺ partit pour la conquête de La Mecque avec environ dix mille.',
            en: 'About one thousand four hundred set out to al-Ḥudaybiya; two years later the Prophet ﷺ set out to open Makkah with about ten thousand.',
          },
        },
        {
          id: 'p3',
          heading: { ar: 'خاتمٌ من فضّة', fr: 'Une bague d’argent', en: 'A silver ring' },
          text: {
            ar: 'وأراد النبيّ ﷺ أن يدعو الملوك إلى الإسلام، فقيل له إنّهم لا يقرؤون كتابًا إلا مختومًا. فاتّخذ خاتمًا من فضّة نُقش عليه: «محمد رسول الله»، يختم به رسائله.',
            fr: 'Le Prophète ﷺ voulut appeler les rois à l’islam ; on lui dit qu’ils ne lisaient que des lettres scellées. Il fit faire une bague d’argent gravée « Muḥammad Messager de Dieu », pour sceller ses lettres.',
            en: 'The Prophet ﷺ wished to invite the kings to Islam; he was told they read only sealed letters. So he had a silver ring made, engraved “Muḥammad, Messenger of God”, to seal his letters.',
          },
        },
        {
          id: 'p4',
          heading: { ar: 'رسائل إلى الملوك', fr: 'Des lettres aux rois', en: 'Letters to the kings' },
          text: {
            ar: 'فأرسل كتبه: إلى هرقل ملك الروم مع دحية الكلبي، وإلى كسرى ملك الفرس مع عبد الله بن حذافة السهمي فمزّقه، وإلى المقوقس عظيم مصر مع حاطب بن أبي بلتعة فردّ ردًّا حسنًا وأرسل الهدايا، وإلى النجاشي ملك الحبشة مع عمرو بن أميّة الضمري فأسلم.',
            fr: 'Il envoya ses lettres : à Héraclius, roi des Byzantins, par Diḥya al-Kalbī ; à Kisrā, roi des Perses, par ‘Abd Allāh ibn Ḥudhāfa al-Sahmī — il la déchira ; à al-Muqawqis, grand d’Égypte, par Ḥāṭib ibn Abī Balta‘a — il répondit avec courtoisie et envoya des présents ; au Négus, roi d’Abyssinie, par ‘Amr ibn Umayya al-Ḍamrī — il embrassa l’islam.',
            en: 'He sent his letters: to Heraclius, king of the Byzantines, with Diḥya al-Kalbī; to Kisrā, king of Persia, with ‘Abdullāh ibn Ḥudhāfa al-Sahmī — he tore it up; to al-Muqawqis, ruler of Egypt, with Ḥāṭib ibn Abī Balta‘a — he replied kindly and sent gifts; to the Negus, king of Abyssinia, with ‘Amr ibn Umayya al-Ḍamrī — he accepted Islam.',
          },
        },
        {
          id: 'p5',
          heading: { ar: 'وإلى عُمان', fr: 'Et à Oman', en: 'And to Oman' },
          text: {
            ar: 'وأرسل عمرو بن العاص إلى ملكَي عُمان، جيفر وعبد ابنَي الجُلَندى، فأسلما. وستلتقي بعُمان من جديد في دروسٍ قادمة!',
            fr: 'Il envoya ‘Amr ibn al-‘Āṣ aux deux rois d’Oman, Jayfar et ‘Abd, fils d’al-Julandā, qui embrassèrent l’islam. Tu retrouveras Oman dans de prochaines leçons !',
            en: 'He sent ‘Amr ibn al-‘Āṣ to the two kings of Oman, Jayfar and ‘Abd, sons of al-Julandā, who accepted Islam. You will meet Oman again in later lessons!',
          },
        },
      ],
    },

    // 15 — Memory: kings and their lands
    {
      kind: 'memory',
      id: 'kings-memory',
      title: { ar: 'إلى أيّ بلد؟', fr: 'Vers quel pays ?', en: 'To which land?' },
      intro: {
        ar: 'احفظ كلّ ملكٍ وبلده قبل أن تنقلب البطاقات!',
        fr: 'Mémorise chaque roi et son pays avant que les cartes ne se retournent !',
        en: 'Memorise each king and his land before the cards flip!',
      },
      image: `${IMG}/letters.png`,
      cards: [
        { id: 'heraclius', label: { ar: 'هرقل', fr: 'Héraclius', en: 'Heraclius' }, category: { ar: 'ملك الروم', fr: 'Roi des Byzantins', en: 'King of the Byzantines' } },
        { id: 'kisra', label: { ar: 'كسرى', fr: 'Kisrā', en: 'Kisrā' }, category: { ar: 'ملك الفرس', fr: 'Roi des Perses', en: 'King of Persia' } },
        { id: 'muqawqis', label: { ar: 'المقوقس', fr: 'Al-Muqawqis', en: 'Al-Muqawqis' }, category: { ar: 'عظيم مصر', fr: 'Grand d’Égypte', en: 'Ruler of Egypt' } },
        { id: 'najashi', label: { ar: 'النجاشي', fr: 'Le Négus', en: 'The Negus' }, category: { ar: 'ملك الحبشة', fr: 'Roi d’Abyssinie', en: 'King of Abyssinia' } },
        { id: 'jayfar', label: { ar: 'جيفر', fr: 'Jayfar', en: 'Jayfar' }, category: { ar: 'ملك عُمان', fr: 'Roi d’Oman', en: 'King of Oman' } },
        { id: 'abd', label: { ar: 'عبد', fr: '‘Abd', en: '‘Abd' }, category: { ar: 'ملك عُمان', fr: 'Roi d’Oman', en: 'King of Oman' } },
      ],
      rounds: [
        {
          id: 'oman',
          question: { ar: 'أين بطاقتا ابنَي الجُلَندى ملكَي عُمان؟', fr: 'Où sont les deux fils d’al-Julandā, rois d’Oman ?', en: 'Where are the two sons of al-Julandā, kings of Oman?' },
          correctIds: ['jayfar', 'abd'],
        },
        {
          id: 'egypt',
          question: { ar: 'أين بطاقة عظيم مصر؟', fr: 'Où est le grand d’Égypte ?', en: 'Where is the ruler of Egypt?' },
          correctIds: ['muqawqis'],
        },
        {
          id: 'empires',
          question: { ar: 'أين ملكا الإمبراطوريّتين الكبيرتين: الروم والفرس؟', fr: 'Où sont les rois des deux grands empires, byzantin et perse ?', en: 'Where are the kings of the two great empires, Byzantine and Persian?' },
          correctIds: ['heraclius', 'kisra'],
        },
      ],
    },

    // 16 — Sorting: the whole story in order
    {
      kind: 'sorting',
      id: 'story-order',
      title: { ar: 'رتّب القصّة', fr: 'Remets l’histoire en ordre', en: 'Put the story in order' },
      intro: {
        ar: 'رتّب الأحداث من الأوّل إلى الأخير، بالسحب أو بالأسهم.',
        fr: 'Range les événements du premier au dernier, en glissant ou avec les flèches.',
        en: 'Put the events in order from first to last, by dragging or with the arrows.',
      },
      image: `${IMG}/plain.png`,
      imageAlt: {
        ar: 'منظرٌ من الأعلى لسهل الحديبية: شجرة وبئر وخيام',
        fr: 'Vue d’en haut de la plaine d’al-Ḥudaybiya : un arbre, un puits, des tentes',
        en: 'Top-down view of the plain of al-Ḥudaybiya: a tree, a well, tents',
      },
      items: [
        { id: 'o1', label: { ar: 'الخروج للعمرة في ذي القعدة سنة 6 هـ', fr: 'Départ pour la ‘umra, Dhū al-Qa‘da 6 H', en: 'Setting out for ‘umra, Dhū al-Qa‘da 6 AH' } },
        { id: 'o2', label: { ar: 'بروك القصواء قرب مكّة', fr: 'Al-Qaṣwā’ s’agenouille près de La Mecque', en: 'Al-Qaṣwā’ kneels near Makkah' } },
        { id: 'o3', label: { ar: 'إرسال عثمان إلى مكّة', fr: '‘Uthmān est envoyé à La Mecque', en: '‘Uthmān is sent to Makkah' } },
        { id: 'o4', label: { ar: 'بيعة الرضوان تحت الشجرة', fr: 'Le serment de l’Agrément sous l’arbre', en: 'The Pledge of Good Pleasure under the tree' } },
        { id: 'o5', label: { ar: 'كتابة الصلح مع سُهيل', fr: 'Rédaction de la trêve avec Suhayl', en: 'Writing the treaty with Suhayl' } },
        { id: 'o6', label: { ar: 'نزول سورة الفتح في طريق العودة', fr: 'Révélation d’al-Fatḥ au retour', en: 'Sūrat al-Fatḥ revealed on the way back' } },
        { id: 'o7', label: { ar: 'رسائل النبيّ ﷺ إلى الملوك', fr: 'Les lettres du Prophète ﷺ aux rois', en: 'The Prophet’s ﷺ letters to the kings' } },
      ],
      explanation: {
        ar: 'خرجوا معتمرين، فبركت القصواء، ثمّ أُرسل عثمان فشاع خبر مقتله فكانت البيعة، ثمّ جاء سُهيل فكُتب الصلح، ونزلت سورة الفتح في طريق العودة، ثمّ أرسل النبيّ ﷺ رسائله إلى الملوك.',
        fr: 'Départ pour la ‘umra ; al-Qaṣwā’ s’agenouille ; ‘Uthmān est envoyé, la rumeur de sa mort mène au serment ; Suhayl arrive et la trêve est écrite ; al-Fatḥ est révélée au retour ; puis le Prophète ﷺ envoie ses lettres aux rois.',
        en: 'They set out for ‘umra; al-Qaṣwā’ knelt; ‘Uthmān was sent, and the rumour of his death led to the pledge; Suhayl came and the treaty was written; al-Fatḥ was revealed on the way back; then the Prophet ﷺ sent his letters to the kings.',
      },
    },

    // 17 — Blitz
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
          text: { ar: 'كان صلح الحديبية سنة 6 هـ.', fr: 'La trêve d’al-Ḥudaybiya eut lieu en 6 H.', en: 'The Treaty of al-Ḥudaybiya was in 6 AH.' },
          answer: true,
          explanation: { ar: 'نعم، في ذي القعدة سنة 6 هـ.', fr: 'Oui, en Dhū al-Qa‘da 6 H.', en: 'Yes, in Dhū al-Qa‘da 6 AH.' },
        },
        {
          id: 'b2',
          text: { ar: 'خرج المسلمون إلى الحديبية مدجّجين بالسلاح للقتال.', fr: 'Les musulmans partirent armés jusqu’aux dents pour combattre.', en: 'The Muslims set out heavily armed to fight.' },
          answer: false,
          explanation: { ar: 'خرجوا معتمرين، ليس معهم إلا السيوف في أغمادها.', fr: 'Ils partaient pour la ‘umra, avec leurs seuls sabres au fourreau.', en: 'They set out for ‘umra, with only sheathed swords.' },
        },
        {
          id: 'b3',
          text: { ar: 'مدّة الصلح عشر سنين.', fr: 'La trêve devait durer dix ans.', en: 'The truce was to last ten years.' },
          answer: true,
          explanation: { ar: 'نعم، وُضعت الحرب بين الفريقين عشر سنين.', fr: 'Oui : pas de guerre entre les deux camps pendant dix ans.', en: 'Yes: no war between the two sides for ten years.' },
        },
        {
          id: 'b4',
          text: { ar: 'دخلت خزاعة في عهد قريش.', fr: 'Khuzā‘a rejoignit le pacte de Quraysh.', en: 'Khuzā‘a joined Quraysh’s pact.' },
          answer: false,
          explanation: { ar: 'دخلت خزاعة في عهد المسلمين، وبنو بكر في عهد قريش.', fr: 'Khuzā‘a rejoignit les musulmans ; Banū Bakr, Quraysh.', en: 'Khuzā‘a joined the Muslims; Banū Bakr joined Quraysh.' },
        },
        {
          id: 'b5',
          text: { ar: 'نُقش على خاتم النبيّ ﷺ: «محمد رسول الله».', fr: 'La bague du Prophète ﷺ portait « Muḥammad Messager de Dieu ».', en: 'The Prophet’s ﷺ ring was engraved “Muḥammad, Messenger of God”.' },
          answer: true,
          explanation: { ar: 'نعم، خاتمٌ من فضّة يختم به رسائله إلى الملوك.', fr: 'Oui : une bague d’argent pour sceller ses lettres aux rois.', en: 'Yes: a silver ring to seal his letters to the kings.' },
        },
        {
          id: 'b6',
          text: { ar: 'أسلم كسرى ملك الفرس لمّا قرأ الرسالة.', fr: 'Kisrā, roi de Perse, embrassa l’islam en lisant la lettre.', en: 'Kisrā, king of Persia, accepted Islam on reading the letter.' },
          answer: false,
          explanation: { ar: 'بل مزّق الرسالة. أمّا النجاشي فأسلم.', fr: 'Il déchira la lettre. C’est le Négus qui embrassa l’islam.', en: 'He tore the letter up. It was the Negus who accepted Islam.' },
        },
        {
          id: 'b7',
          text: { ar: 'أشارت أمّ سلمة رضي الله عنها على النبيّ ﷺ أن ينحر ويحلق أوّلًا.', fr: 'Umm Salama conseilla au Prophète ﷺ de sacrifier et se raser d’abord.', en: 'Umm Salama advised the Prophet ﷺ to sacrifice and shave first.' },
          answer: true,
          explanation: { ar: 'نعم، فلمّا رأوه فعل ذلك اقتدوا به.', fr: 'Oui ; en le voyant faire, ils suivirent son exemple.', en: 'Yes; when they saw him do it, they followed.' },
        },
        {
          id: 'b8',
          text: { ar: 'أُرسل عمرو بن العاص إلى ملكَي عُمان.', fr: '‘Amr ibn al-‘Āṣ fut envoyé aux rois d’Oman.', en: '‘Amr ibn al-‘Āṣ was sent to the kings of Oman.' },
          answer: true,
          explanation: { ar: 'نعم، إلى جيفر وعبد ابنَي الجُلَندى، فأسلما.', fr: 'Oui, à Jayfar et ‘Abd, fils d’al-Julandā, qui embrassèrent l’islam.', en: 'Yes, to Jayfar and ‘Abd, sons of al-Julandā, who accepted Islam.' },
        },
      ],
    },

    // 18 — Quiz: whole-lesson review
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
          id: 'q-messengers',
          type: 'matching',
          question: { ar: 'صِل كلّ ملكٍ بالصحابيّ الذي حمل إليه الرسالة', fr: 'Relie chaque roi au Compagnon qui lui porta la lettre', en: 'Match each king to the Companion who carried his letter' },
          pairs: [
            { id: 'm-her', left: { ar: 'هرقل ملك الروم', fr: 'Héraclius, roi des Byzantins', en: 'Heraclius, king of the Byzantines' }, right: { ar: 'دحية الكلبي', fr: 'Diḥya al-Kalbī', en: 'Diḥya al-Kalbī' } },
            { id: 'm-kis', left: { ar: 'كسرى ملك الفرس', fr: 'Kisrā, roi de Perse', en: 'Kisrā, king of Persia' }, right: { ar: 'عبد الله بن حذافة', fr: '‘Abd Allāh ibn Ḥudhāfa', en: '‘Abdullāh ibn Ḥudhāfa' } },
            { id: 'm-muq', left: { ar: 'المقوقس عظيم مصر', fr: 'Al-Muqawqis, grand d’Égypte', en: 'Al-Muqawqis, ruler of Egypt' }, right: { ar: 'حاطب بن أبي بلتعة', fr: 'Ḥāṭib ibn Abī Balta‘a', en: 'Ḥāṭib ibn Abī Balta‘a' } },
            { id: 'm-oman', left: { ar: 'ملكا عُمان', fr: 'Les rois d’Oman', en: 'The kings of Oman' }, right: { ar: 'عمرو بن العاص', fr: '‘Amr ibn al-‘Āṣ', en: '‘Amr ibn al-‘Āṣ' } },
          ],
          explanation: {
            ar: 'دحية الكلبي إلى هرقل، وعبد الله بن حذافة السهمي إلى كسرى، وحاطب بن أبي بلتعة إلى المقوقس، وعمرو بن العاص إلى جيفر وعبد ابنَي الجُلَندى. وحمل عمرو بن أميّة الضمري الرسالة إلى النجاشي.',
            fr: 'Diḥya al-Kalbī vers Héraclius, ‘Abd Allāh ibn Ḥudhāfa al-Sahmī vers Kisrā, Ḥāṭib ibn Abī Balta‘a vers al-Muqawqis, ‘Amr ibn al-‘Āṣ vers Jayfar et ‘Abd ; ‘Amr ibn Umayya al-Ḍamrī porta la lettre au Négus.',
            en: 'Diḥya al-Kalbī to Heraclius, ‘Abdullāh ibn Ḥudhāfa al-Sahmī to Kisrā, Ḥāṭib ibn Abī Balta‘a to al-Muqawqis, ‘Amr ibn al-‘Āṣ to Jayfar and ‘Abd; ‘Amr ibn Umayya al-Ḍamrī carried the letter to the Negus.',
          },
        },
        {
          id: 'q-purpose',
          type: 'mcq',
          question: { ar: 'ما الذي يدلّ على أنّ المسلمين خرجوا معتمرين لا محاربين؟', fr: 'Qu’est-ce qui montre que les musulmans venaient pour la ‘umra et non pour la guerre ?', en: 'What shows the Muslims came for ‘umra, not war?' },
          options: [
            { id: 'a', label: { ar: 'الإحرام والهدي والسيوف في أغمادها', fr: 'L’iḥrām, l’offrande et les sabres au fourreau', en: 'Iḥrām, the offering and sheathed swords' } },
            { id: 'b', label: { ar: 'كثرة الخيل والدروع', fr: 'Beaucoup de chevaux et de cuirasses', en: 'Many horses and armour' } },
            { id: 'c', label: { ar: 'أنّهم خرجوا ليلًا', fr: 'Ils partirent de nuit', en: 'They left at night' } },
          ],
          correctId: 'a',
          explanation: {
            ar: 'أحرموا، وساقوا الهدي، ولم يحملوا إلا السيوف في أغمادها، وغيّروا الطريق تجنّبًا للقتال.',
            fr: 'Ils étaient en iḥrām, menaient l’offrande, n’avaient que leurs sabres au fourreau et changèrent de route pour éviter le combat.',
            en: 'They were in iḥrām, drove the offering, carried only sheathed swords, and changed route to avoid fighting.',
          },
        },
        {
          id: 'q-tf-letter',
          type: 'truefalse',
          question: { ar: 'قبل النبيّ ﷺ أن يُكتب «محمد بن عبد الله» ليتمّ الصلح، مع أنّه رسول الله حقًّا.', fr: 'Le Prophète ﷺ accepta qu’on écrive « Muḥammad fils de ‘Abd Allāh » pour conclure la trêve, bien qu’il soit vraiment le Messager de Dieu.', en: 'The Prophet ﷺ accepted “Muḥammad son of ‘Abdullāh” being written so the treaty could be made, though he truly is God’s Messenger.' },
          answer: true,
          explanation: {
            ar: 'صحيح. قال ﷺ: «والله إنّي لرسول الله وإن كذّبتموني، اكتب: محمد بن عبد الله».',
            fr: 'Vrai. Il ﷺ dit : « Par Dieu, je suis le Messager de Dieu même si vous me démentez ; écris : Muḥammad fils de ‘Abd Allāh. »',
            en: 'True. He ﷺ said: “By God, I am the Messenger of God even if you deny me; write: Muḥammad son of ‘Abdullāh.”',
          },
        },
        {
          id: 'q-fath',
          type: 'mcq',
          question: { ar: 'بماذا وصف الله صلح الحديبية؟', fr: 'Comment Dieu a-t-Il qualifié la trêve d’al-Ḥudaybiya ?', en: 'How did God describe the Treaty of al-Ḥudaybiya?' },
          options: [
            { id: 'a', label: { ar: 'هزيمةٌ مؤقّتة', fr: 'Une défaite passagère', en: 'A temporary defeat' } },
            { id: 'b', label: { ar: 'فتحٌ مبين', fr: 'Une victoire éclatante', en: 'A clear victory' } },
            { id: 'c', label: { ar: 'تجارةٌ رابحة', fr: 'Un commerce fructueux', en: 'A profitable trade' } },
          ],
          correctId: 'b',
          explanation: {
            ar: '﴿إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا﴾، نزلت في طريق العودة من الحديبية.',
            fr: '« Nous t’avons accordé une victoire éclatante », révélé au retour d’al-Ḥudaybiya.',
            en: '“We have granted you a clear victory”, revealed on the way back from al-Ḥudaybiya.',
          },
        },
        {
          id: 'q-spread',
          type: 'mcq',
          question: { ar: 'كم كان عدد المسلمين في فتح مكّة بعد سنتين من الحديبية تقريبًا؟', fr: 'Combien de musulmans environ à la conquête de La Mecque, deux ans après ?', en: 'About how many Muslims were at the opening of Makkah, two years later?' },
          options: [
            { id: 'a', label: { ar: 'نحو 1400', fr: 'Environ 1 400', en: 'About 1,400' } },
            { id: 'b', label: { ar: 'نحو 3000', fr: 'Environ 3 000', en: 'About 3,000' } },
            { id: 'c', label: { ar: 'نحو 10 000', fr: 'Environ 10 000', en: 'About 10,000' } },
          ],
          correctId: 'c',
          explanation: {
            ar: 'نحو عشرة آلاف، بعد أن كانوا في الحديبية نحو ألفٍ وأربعمائة: دليلٌ على انتشار الإسلام بعد الصلح.',
            fr: 'Environ dix mille, contre environ mille quatre cents à al-Ḥudaybiya : la preuve de la diffusion de l’islam après la trêve.',
            en: 'About ten thousand, compared with about one thousand four hundred at al-Ḥudaybiya: proof of how Islam spread after the treaty.',
          },
        },
        {
          id: 'q-tree',
          type: 'visual',
          question: { ar: 'أيّ صورةٍ تذكّرك ببيعة الرضوان؟', fr: 'Quelle image te rappelle le serment de l’Agrément ?', en: 'Which picture reminds you of the Pledge of Good Pleasure?' },
          options: [
            { id: 'tree', image: `${IMG}/tree.png`, label: { ar: 'الشجرة', fr: 'L’arbre', en: 'The tree' } },
            { id: 'well', image: `${IMG}/well.png`, label: { ar: 'البئر', fr: 'Le puits', en: 'The well' } },
            { id: 'letters', image: `${IMG}/letters.png`, label: { ar: 'الرسائل', fr: 'Les lettres', en: 'The letters' } },
          ],
          correctId: 'tree',
          explanation: {
            ar: 'بايع الصحابة النبيّ ﷺ تحت الشجرة. أمّا البئر فقصّة الماء، والرسائل ما بعد الصلح.',
            fr: 'Les Compagnons prêtèrent serment sous l’arbre. Le puits raconte l’eau ; les lettres, l’après-trêve.',
            en: 'The Companions pledged under the tree. The well is the water story; the letters come after the treaty.',
          },
        },
      ],
    },

    // 19 — Values
    {
      kind: 'value',
      id: 'values',
      title: { ar: 'ماذا نتعلّم من هذا الدرس؟', fr: 'Que retenir de cette leçon ?', en: 'What do we learn from this lesson?' },
      prompt: {
        ar: 'اعترض سُهيل على كلماتٍ في الصلح. كيف تصرّف النبيّ ﷺ؟',
        fr: 'Suhayl contesta des mots du traité. Comment réagit le Prophète ﷺ ?',
        en: 'Suhayl objected to words in the treaty. How did the Prophet ﷺ respond?',
      },
      choices: [
        {
          id: 'leave',
          isCorrect: false,
          label: { ar: 'غضب وترك الصلح', fr: 'Il se fâcha et abandonna la trêve', en: 'He grew angry and abandoned the treaty' },
          feedback: { ar: 'فكّر ثانيةً: لقد قال «لا يسألونني خطّةً يعظّمون فيها حرمات الله إلا أعطيتهم إيّاها».', fr: 'Réfléchis encore : il avait dit qu’il accepterait toute proposition honorant ce que Dieu a rendu sacré.', en: 'Think again: he had said he would grant any plan that honoured what God made sacred.' },
        },
        {
          id: 'wise',
          isCorrect: true,
          label: { ar: 'قبل الكلمة ليتمّ السلام، وثبت على الحقّ', fr: 'Il accepta le mot pour la paix, en restant ferme sur la vérité', en: 'He accepted the wording for peace, while holding to the truth' },
          feedback: { ar: 'صحيح — قبل «محمد بن عبد الله» وقال: «والله إنّي لرسول الله وإن كذّبتموني».', fr: 'Exact — il accepta « Muḥammad fils de ‘Abd Allāh » et dit : « Par Dieu, je suis le Messager de Dieu même si vous me démentez. »', en: 'Correct — he accepted “Muḥammad son of ‘Abdullāh” and said: “By God, I am the Messenger of God even if you deny me.”' },
        },
        {
          id: 'deny',
          isCorrect: false,
          label: { ar: 'تخلّى عن رسالته', fr: 'Il renonça à sa mission', en: 'He gave up his mission' },
          feedback: { ar: 'أبدًا: غيّر الكلمة في الورقة، لا الحقّ في القلب.', fr: 'Jamais : il changea le mot sur la feuille, pas la vérité du cœur.', en: 'Never: he changed the word on the page, not the truth in his heart.' },
        },
      ],
      valuesTitle: { ar: 'قيمٌ من صلح الحديبية — اقلب كلّ بطاقة', fr: 'Des valeurs de la trêve d’al-Ḥudaybiya — retourne chaque carte', en: 'Values from al-Ḥudaybiya — flip each card' },
      values: [
        {
          id: 'peace',
          value: { ar: 'حبّ السلام وتجنّب القتال', fr: 'Aimer la paix et éviter le combat', en: 'Loving peace and avoiding fighting' },
          evidence: { ar: 'خرجوا معتمرين، والسيوف في أغمادها، وغيّروا الطريق تجنّبًا للقتال.', fr: 'Partis pour la ‘umra, sabres au fourreau, ils changèrent de route pour éviter la bataille.', en: 'They set out for ‘umra with sheathed swords, and changed route to avoid battle.' },
        },
        {
          id: 'sacred',
          value: { ar: 'تعظيم حرمات الله', fr: 'Honorer ce que Dieu a rendu sacré', en: 'Honouring what God made sacred' },
          evidence: { ar: '«لا يسألونني خطّةً يعظّمون فيها حرمات الله إلا أعطيتهم إيّاها».', fr: '« Toute proposition qui honore ce que Dieu a rendu sacré, je l’accepterai. »', en: '“Any plan that honours what God made sacred, I will grant it.”' },
        },
        {
          id: 'patience',
          value: { ar: 'الصبر والثقة بوعد الله', fr: 'La patience et la confiance en Dieu', en: 'Patience and trust in God’s promise' },
          evidence: { ar: 'صبر أبو جندل، وبشّره النبيّ ﷺ بالفرج؛ ثمّ سمّى الله الصلح «فتحًا مبينًا».', fr: 'Abū Jandal patienta, le Prophète ﷺ lui annonça une issue ; puis Dieu appela la trêve « une victoire éclatante ».', en: 'Abū Jandal was patient and the Prophet ﷺ promised him relief; then God called the treaty “a clear victory”.' },
        },
        {
          id: 'shura',
          value: { ar: 'الأخذ بالمشورة الحسنة', fr: 'Écouter le bon conseil', en: 'Taking good advice' },
          evidence: { ar: 'أخذ النبيّ ﷺ بمشورة أمّ سلمة، فنحر وحلق، فاقتدى به الصحابة.', fr: 'Le Prophète ﷺ suivit le conseil d’Umm Salama : il sacrifia, se rasa, et les Compagnons l’imitèrent.', en: 'The Prophet ﷺ followed Umm Salama’s advice: he sacrificed and shaved, and the Companions followed.' },
        },
        {
          id: 'example',
          value: { ar: 'القدوة بالفعل قبل القول', fr: 'Montrer l’exemple par l’action', en: 'Leading by example' },
          evidence: { ar: 'لمّا رأوه ينحر ويحلق، قاموا جميعًا ففعلوا مثله.', fr: 'En le voyant sacrifier et se raser, tous se levèrent et firent de même.', en: 'Seeing him sacrifice and shave, they all rose and did the same.' },
        },
        {
          id: 'dawa',
          value: { ar: 'الدعوة بالحكمة', fr: 'Appeler avec sagesse', en: 'Inviting with wisdom' },
          evidence: { ar: 'رسائل مختومة بخاتم «محمد رسول الله» إلى الملوك، بعد أن أمن الناس.', fr: 'Des lettres scellées « Muḥammad Messager de Dieu », envoyées aux rois une fois la paix revenue.', en: 'Letters sealed “Muḥammad, Messenger of God”, sent to kings once people were safe.' },
        },
      ],
    },

    // 20 — Completion
    {
      kind: 'completion',
      id: 'completion',
      keyTakeaway: {
        ar: 'صلح الحديبية بدا في ظاهره قاسيًا، لكنّه كان فتحًا مبينًا: وضع الحرب عشر سنين، فأمن الناس وسمعوا عن الإسلام، فدخلوا فيه أفواجًا، وأرسل النبيّ ﷺ رسائله إلى الملوك يدعوهم إلى الإسلام.',
        fr: 'La trêve d’al-Ḥudaybiya semblait dure, mais ce fut une victoire éclatante : la guerre arrêtée pour dix ans, les gens en sécurité entendirent parler de l’islam et y entrèrent en foule, et le Prophète ﷺ envoya ses lettres aux rois pour les appeler à l’islam.',
        en: 'The Treaty of al-Ḥudaybiya looked harsh, but it was a clear victory: with war laid down for ten years, people felt safe, heard about Islam and entered it in crowds, and the Prophet ﷺ sent his letters inviting the kings to Islam.',
      },
      learned: [
        {
          ar: 'في ذي القعدة سنة 6 هـ خرج النبيّ ﷺ مع نحو 1400 من أصحابه معتمرين، محرمين، يسوقون الهدي.',
          fr: 'En Dhū al-Qa‘da 6 H, le Prophète ﷺ partit avec environ 1 400 Compagnons pour la ‘umra, en iḥrām, menant l’offrande.',
          en: 'In Dhū al-Qa‘da 6 AH, the Prophet ﷺ set out with about 1,400 Companions for ‘umra, in iḥrām, driving the offering.',
        },
        {
          ar: 'بركت القصواء قرب مكّة، وفاضت البئر بعد السهم، وجاء الرسل: بُديل ثمّ عروة ثمّ سُهيل.',
          fr: 'Al-Qaṣwā’ s’agenouilla près de La Mecque, le puits déborda grâce à la flèche, et vinrent les envoyés : Budayl, ‘Urwa, puis Suhayl.',
          en: 'Al-Qaṣwā’ knelt near Makkah, the well overflowed after the arrow, and the envoys came: Budayl, ‘Urwa, then Suhayl.',
        },
        {
          ar: 'لمّا شاع خبر مقتل عثمان بايع الصحابة تحت الشجرة: بيعة الرضوان (الفتح: 18).',
          fr: 'À la rumeur de la mort de ‘Uthmān, les Compagnons prêtèrent serment sous l’arbre : le serment de l’Agrément (al-Fatḥ 48:18).',
          en: 'When the rumour of ‘Uthmān’s death spread, the Companions pledged under the tree: the Pledge of Good Pleasure (al-Fatḥ 48:18).',
        },
        {
          ar: 'الشروط: لا حرب عشر سنين؛ العمرة في العام القادم ثلاثة أيّام؛ ردّ من جاء من قريش؛ حرّية القبائل في التحالف.',
          fr: 'Les clauses : pas de guerre pendant dix ans ; la ‘umra l’an prochain, trois jours ; rendre celui qui vient de Quraysh ; liberté d’alliance des tribus.',
          en: 'The terms: no war for ten years; ‘umra next year for three days; return whoever comes from Quraysh; tribes free to choose their ally.',
        },
        {
          ar: 'شقّ الصلح على الصحابة، فأخذ النبيّ ﷺ بمشورة أمّ سلمة، ونزلت سورة الفتح في طريق العودة.',
          fr: 'La trêve pesa aux Compagnons ; le Prophète ﷺ suivit le conseil d’Umm Salama, et al-Fatḥ fut révélée au retour.',
          en: 'The treaty weighed on the Companions; the Prophet ﷺ followed Umm Salama’s advice, and al-Fatḥ was revealed on the way back.',
        },
        {
          ar: 'بعد الصلح انتشر الإسلام، وأرسل النبيّ ﷺ رسائله المختومة إلى هرقل وكسرى والمقوقس والنجاشي وملكَي عُمان.',
          fr: 'Après la trêve, l’islam se répandit, et le Prophète ﷺ envoya ses lettres scellées à Héraclius, Kisrā, al-Muqawqis, au Négus et aux rois d’Oman.',
          en: 'After the treaty Islam spread, and the Prophet ﷺ sent his sealed letters to Heraclius, Kisrā, al-Muqawqis, the Negus and the kings of Oman.',
        },
      ],
    },
  ],
}
