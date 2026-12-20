import type { QuizQuestion } from './types'

// The grades the train is open for. Add a grade's id to open it; the others show "coming soon".
export const REVISION_GRADES: readonly string[] = ['history-ibadi-g1', 'history-ibadi-g2', 'history-ibadi-g3']

// Extra questions for the revision train, by lesson id. The train builds its questions from the lessons'
// own activities; these only top up lessons that have few true/false or multiple-choice ones.
// Every fact comes from the lesson it is listed under.
export const REVISION_EXTRAS: Record<string, QuizQuestion[]> = {
  'prophet-birth-youth': [
    {
      id: 'x-elephant',
      type: 'truefalse',
      answer: true,
      question: { ar: 'وُلد محمد ﷺ في عام الفيل.', fr: 'Muhammad ﷺ est né l’Année de l’Éléphant.', en: 'Muhammad ﷺ was born in the Year of the Elephant.' },
      explanation: { ar: 'وُلد ﷺ بمكة في 12 ربيع الأول من عام الفيل، نحو سنة 571م.', fr: 'Il ﷺ est né à la Mecque le 12 Rabī‘ al-Awwal de l’Année de l’Éléphant, vers 571.', en: 'He ﷺ was born in Makkah on 12 Rabī‘ al-Awwal in the Year of the Elephant, about 571 CE.' },
    },
    {
      id: 'x-halima',
      type: 'truefalse',
      answer: true,
      question: { ar: 'أرضعته ﷺ حليمة السعدية في بادية بني سعد.', fr: 'Ḥalīma as-Sa‘diyya l’allaita ﷺ dans le désert des Banū Sa‘d.', en: 'Ḥalīma as-Sa‘diyya nursed him ﷺ in the desert of Banū Sa‘d.' },
      explanation: { ar: 'قضى سنواته الأولى عندها، حيث الهواء النقي واللغة العربية الفصيحة.', fr: 'Il passa auprès d’elle ses premières années : air pur et arabe éloquent.', en: 'He spent his first years with her, with pure air and eloquent Arabic.' },
    },
    {
      id: 'x-uncle',
      type: 'truefalse',
      answer: false,
      question: { ar: 'بعد وفاة جدّه كفله ﷺ عمّه أبو لهب.', fr: 'Après la mort de son grand-père, son oncle Abū Lahab prit soin de lui ﷺ.', en: 'After his grandfather died, his uncle Abū Lahab took care of him ﷺ.' },
      explanation: { ar: 'بل كفله عمّه أبو طالب، وكان به رفيقًا عطوفًا.', fr: 'C’est son oncle Abū Ṭālib, doux et tendre avec lui.', en: 'It was his uncle Abū Ṭālib, who was gentle and kind to him.' },
    },
    {
      id: 'x-stone',
      type: 'truefalse',
      answer: true,
      question: { ar: 'وضع ﷺ الحجر الأسود في رداءٍ أمسكت كلّ قبيلةٍ بطرفه.', fr: 'Il ﷺ posa la Pierre Noire sur un manteau dont chaque tribu tint un bord.', en: 'He ﷺ placed the Black Stone in a cloak, with each tribe holding an edge.' },
      explanation: { ar: 'تقاسمت القبائل شرف حمله، فوقاها بحكمته من حرب.', fr: 'Les tribus partagèrent l’honneur : sa sagesse leur évita une guerre.', en: 'The tribes shared the honour, and his wisdom spared them a war.' },
    },
    {
      id: 'x-name',
      type: 'mcq',
      question: { ar: 'بماذا لقّبت قريشٌ محمدًا ﷺ قبل البعثة؟', fr: 'Quel surnom Quraysh donnait-elle à Muhammad ﷺ avant sa mission ?', en: 'What did Quraysh call Muhammad ﷺ before his mission?' },
      options: [
        { id: 'a', label: { ar: 'الصادق الأمين', fr: 'Le véridique, le digne de confiance', en: 'The truthful, the trustworthy' } },
        { id: 'b', label: { ar: 'الملك', fr: 'Le roi', en: 'The king' } },
        { id: 'c', label: { ar: 'الشاعر', fr: 'Le poète', en: 'The poet' } },
      ],
      correctId: 'a',
      explanation: { ar: 'لُقّب بالصادق الأمين لصدقه وحفظه للأمانات.', fr: 'On l’appelait ainsi pour sa sincérité et parce qu’il gardait fidèlement les dépôts.', en: 'He was called this for his truthfulness and for keeping what people entrusted to him.' },
    },
    {
      id: 'x-fudul',
      type: 'mcq',
      question: { ar: 'على ماذا تعاهد رجال حلف الفضول؟', fr: 'À quoi s’engagèrent les hommes du pacte des Vertueux (Ḥilf al-Fuḍūl) ?', en: 'What did the men of Ḥilf al-Fuḍūl pledge to do?' },
      options: [
        { id: 'a', label: { ar: 'نصرة المظلوم', fr: 'Défendre l’opprimé', en: 'Defend the oppressed' } },
        { id: 'b', label: { ar: 'التجارة مع الشام', fr: 'Commercer avec le Shām', en: 'Trade with Shām' } },
        { id: 'c', label: { ar: 'إعادة بناء الكعبة', fr: 'Reconstruire la Kaaba', en: 'Rebuild the Kaaba' } },
      ],
      correctId: 'a',
      explanation: { ar: 'تعاهدوا أن يكونوا مع المظلوم على الظالم حتى يؤدّى إليه حقّه.', fr: 'Ils s’engagèrent à soutenir l’opprimé jusqu’à ce qu’il recouvre son droit.', en: 'They pledged to stand with the oppressed until their rights were restored.' },
    },
    {
      id: 'x-trade',
      type: 'mcq',
      question: { ar: 'إلى أين خرج ﷺ بتجارة خديجة رضي الله عنها؟', fr: 'Où conduisit-il ﷺ la caravane de Khadīja (qu’Allah l’agrée) ?', en: 'Where did he ﷺ take the trade of Khadīja (may God be pleased with her)?' },
      options: [
        { id: 'a', label: { ar: 'الشام', fr: 'Le Shām', en: 'Shām' } },
        { id: 'b', label: { ar: 'اليمن', fr: 'Le Yémen', en: 'Yemen' } },
        { id: 'c', label: { ar: 'الحبشة', fr: 'L’Abyssinie', en: 'Abyssinia' } },
      ],
      correctId: 'a',
      explanation: { ar: 'خرج بمالها تاجرًا إلى الشام، فنمت تجارتها لأمانته.', fr: 'Il partit commercer pour elle au Shām, et son commerce prospéra grâce à son honnêteté.', en: 'He traded for her in Shām, and her business grew thanks to his honesty.' },
    },
  ],
  'history-ibadi-g2-s1-l1': [
    {
      id: 'x-dumat',
      type: 'mcq',
      question: { ar: 'أين اجتمع الحكَمان؟', fr: 'Où les deux arbitres se réunirent-ils ?', en: 'Where did the two arbiters meet?' },
      options: [
        { id: 'a', label: { ar: 'دومة الجندل', fr: 'Dūmat al-Jandal', en: 'Dūmat al-Jandal' } },
        { id: 'b', label: { ar: 'البصرة', fr: 'Baṣra', en: 'Baṣra' } },
        { id: 'c', label: { ar: 'الكوفة', fr: 'Kūfa', en: 'Kūfa' } },
      ],
      correctId: 'a',
      explanation: { ar: 'اجتمعا في رمضان سنة 37 هـ.', fr: 'Ils se réunirent en Ramaḍān 37 H.', en: 'They met in Ramaḍān 37 AH.' },
    },
    {
      id: 'x-musa',
      type: 'mcq',
      question: { ar: 'من مثّل الإمام عليًّا في التحكيم؟', fr: 'Qui représenta l’imam ‘Alī lors de l’arbitrage ?', en: 'Who represented Imam ‘Alī in the arbitration?' },
      options: [
        { id: 'a', label: { ar: 'أبو موسى الأشعريّ', fr: 'Abū Mūsā al-Ash‘arī', en: 'Abū Mūsā al-Ash‘arī' } },
        { id: 'b', label: { ar: 'عمرو بن العاص', fr: '‘Amr ibn al-‘Āṣ', en: '‘Amr ibn al-‘Āṣ' } },
        { id: 'c', label: { ar: 'الزبير بن العوّام', fr: 'az-Zubayr ibn al-‘Awwām', en: 'az-Zubayr ibn al-‘Awwām' } },
      ],
      correctId: 'a',
      explanation: { ar: 'مثّل أبو موسى عليًّا، ومثّل عمرو بن العاص معاوية.', fr: 'Abū Mūsā représentait ‘Alī, et ‘Amr ibn al-‘Āṣ représentait Mu‘āwiya.', en: 'Abū Mūsā represented ‘Alī, and ‘Amr ibn al-‘Āṣ represented Mu‘āwiya.' },
    },
    {
      id: 'x-basra',
      type: 'truefalse',
      answer: true,
      question: { ar: 'جرت وقعة الجمل قرب مدينة البصرة بالعراق.', fr: 'La bataille du Chameau eut lieu près de Baṣra, en Irak.', en: 'The Battle of the Camel took place near Baṣra in Iraq.' },
      explanation: { ar: 'جرت في الخُرَيبة قرب البصرة.', fr: 'Elle eut lieu à al-Khurayba, près de Baṣra.', en: 'It took place at al-Khurayba, near Baṣra.' },
    },
    {
      id: 'x-kufa',
      type: 'truefalse',
      answer: true,
      question: { ar: 'اتّخذ الإمام عليٌّ الكوفةَ عاصمةً له بعد يوم الجمل.', fr: 'Après le jour du Chameau, l’imam ‘Alī fit de Kūfa sa capitale.', en: 'After the day of the Camel, Imam ‘Alī made Kūfa his capital.' },
      explanation: { ar: 'بايعه أهل العراق، واتّخذ الكوفة عاصمةً له.', fr: 'Les gens d’Irak lui prêtèrent allégeance et il fit de Kūfa sa capitale.', en: 'The people of Iraq pledged allegiance to him and he made Kūfa his capital.' },
    },
    {
      id: 'x-arbiters',
      type: 'truefalse',
      answer: false,
      question: { ar: 'اجتمع الحكَمان في مكّة.', fr: 'Les deux arbitres se réunirent à la Mecque.', en: 'The two arbiters met in Makkah.' },
      explanation: { ar: 'اجتمعا في دومة الجندل، في رمضان سنة 37 هـ.', fr: 'Ils se réunirent à Dūmat al-Jandal, en Ramaḍān 37 H.', en: 'They met at Dūmat al-Jandal, in Ramaḍān 37 AH.' },
    },
    {
      id: 'x-amr',
      type: 'truefalse',
      answer: false,
      question: { ar: 'مثّل عمرو بن العاص الإمامَ عليًّا في التحكيم.', fr: '‘Amr ibn al-‘Āṣ représentait l’imam ‘Alī lors de l’arbitrage.', en: '‘Amr ibn al-‘Āṣ represented Imam ‘Alī in the arbitration.' },
      explanation: { ar: 'مثّل عمرٌو معاوية، ومثّل أبو موسى الأشعريّ عليًّا.', fr: '‘Amr représentait Mu‘āwiya ; Abū Mūsā al-Ash‘arī représentait ‘Alī.', en: '‘Amr represented Mu‘āwiya; Abū Mūsā al-Ash‘arī represented ‘Alī.' },
    },
  ],
  'history-ibadi-g3-s1-l1': [
    {
      id: 'x-paper',
      type: 'truefalse',
      answer: true,
      question: { ar: 'أحضر الرستميون الورق من الأندلس.', fr: 'Les Rustamides faisaient venir le papier d’Andalousie.', en: 'The Rustamids brought paper from al-Andalus.' },
      explanation: { ar: 'أحضروا الورق والكتان من الأندلس.', fr: 'Ils faisaient venir papier et lin d’Andalousie.', en: 'They brought paper and linen from al-Andalus.' },
    },
    {
      id: 'x-gold',
      type: 'truefalse',
      answer: false,
      question: { ar: 'كان الذهب والعطور يُجلبان من الأندلس.', fr: 'L’or et les parfums venaient d’Andalousie.', en: 'Gold and perfumes were brought from al-Andalus.' },
      explanation: { ar: 'كانا يُجلبان من الصحراء.', fr: 'Ils venaient du Sahara.', en: 'They came from the Sahara.' },
    },
    {
      id: 'x-cattle',
      type: 'truefalse',
      answer: false,
      question: { ar: 'كانت الأنعام قليلةً حول تاهرت فارتفعت أثمانها.', fr: 'Le bétail était rare autour de Tāhert, donc cher.', en: 'Livestock was scarce around Tāhert, so prices were high.' },
      explanation: { ar: 'بل كثرت الأنعام حتى رخصت أثمانها.', fr: 'Au contraire, il était si abondant que les prix baissèrent.', en: 'On the contrary, it was so plentiful that prices fell.' },
    },
    {
      id: 'x-ships',
      type: 'truefalse',
      answer: true,
      question: { ar: 'أنشأ البحّارة على السواحل ورشاتٍ لصناعة السفن.', fr: 'Les marins installèrent sur les côtes des ateliers de construction de navires.', en: 'Sailors set up shipbuilding workshops on the coasts.' },
      explanation: { ar: 'كانت لصناعة السفن وتصليحها، للإبحار نحو الأندلس.', fr: 'On y construisait et réparait des navires pour aller vers l’Andalousie.', en: 'Ships were built and repaired there to sail to al-Andalus.' },
    },
  ],
  'history-ibadi-g1-s1-l2': [
    {
      id: 'x-cave',
      type: 'mcq',
      question: { ar: 'أين نزل الوحي على محمد ﷺ أوّل مرّة؟', fr: 'Où la Révélation descendit-elle pour la première fois sur Muhammad ﷺ ?', en: 'Where did the Revelation first come to Muhammad ﷺ?' },
      options: [
        { id: 'a', label: { ar: 'غار حراء', fr: 'La grotte de Ḥirā’', en: 'The cave of Ḥirā’' } },
        { id: 'b', label: { ar: 'غار ثور', fr: 'La grotte de Thawr', en: 'The cave of Thawr' } },
        { id: 'c', label: { ar: 'دار الأرقم', fr: 'La maison d’al-Arqam', en: 'The house of al-Arqam' } },
      ],
      correctId: 'a',
      explanation: { ar: 'نزل عليه الوحي في غار حراء وعمره أربعون سنة.', fr: 'La Révélation descendit dans la grotte de Ḥirā’ ; il avait quarante ans.', en: 'The Revelation came in the cave of Ḥirā’, when he was forty.' },
    },
    {
      id: 'x-arqam',
      type: 'mcq',
      question: { ar: 'أين كان المسلمون الأوائل يجتمعون سرًّا؟', fr: 'Où les premiers musulmans se réunissaient-ils en secret ?', en: 'Where did the first Muslims meet in secret?' },
      options: [
        { id: 'a', label: { ar: 'دار الأرقم', fr: 'La maison d’al-Arqam', en: 'The house of al-Arqam' } },
        { id: 'b', label: { ar: 'ساحة الكعبة', fr: 'L’esplanade de la Kaaba', en: 'The courtyard of the Kaaba' } },
        { id: 'c', label: { ar: 'غار حراء', fr: 'La grotte de Ḥirā’', en: 'The cave of Ḥirā’' } },
      ],
      correctId: 'a',
      explanation: { ar: 'كانت دار الأرقم بن أبي الأرقم مكانًا للدعوة السرّية.', fr: 'La maison d’al-Arqam ibn Abī al-Arqam servait à l’appel secret.', en: 'The house of al-Arqam ibn Abī al-Arqam was used for the secret call.' },
    },
  ],
  'history-ibadi-g1-s1-l4': [
    {
      id: 'x-bilal',
      type: 'mcq',
      question: { ar: 'من رفع أوّل أذانٍ في المدينة؟', fr: 'Qui lança le premier appel à la prière à Médine ?', en: 'Who gave the first call to prayer in Madinah?' },
      options: [
        { id: 'a', label: { ar: 'بلال بن رباح', fr: 'Bilāl ibn Rabāḥ', en: 'Bilāl ibn Rabāḥ' } },
        { id: 'b', label: { ar: 'عمر بن الخطّاب', fr: '‘Umar ibn al-Khaṭṭāb', en: '‘Umar ibn al-Khaṭṭāb' } },
        { id: 'c', label: { ar: 'عبد الله بن زيد', fr: '‘Abdullāh ibn Zayd', en: '‘Abdullāh ibn Zayd' } },
      ],
      correctId: 'a',
      explanation: { ar: 'اختاره الرسول ﷺ لينادي على الناس.', fr: 'Le Prophète ﷺ le choisit pour appeler les gens.', en: 'The Prophet ﷺ chose him to call the people.' },
    },
    {
      id: 'x-qibla',
      type: 'mcq',
      question: { ar: 'إلى أين كان المسلمون يتوجّهون في صلاتهم قبل تغيير القبلة؟', fr: 'Vers où les musulmans priaient-ils avant le changement de qibla ?', en: 'Which way did Muslims pray before the qibla changed?' },
      options: [
        { id: 'a', label: { ar: 'المسجد الأقصى', fr: 'La mosquée al-Aqṣā', en: 'Al-Aqṣā Mosque' } },
        { id: 'b', label: { ar: 'المسجد الحرام', fr: 'La Mosquée sacrée', en: 'The Sacred Mosque' } },
        { id: 'c', label: { ar: 'مسجد القبلتين', fr: 'La mosquée des deux Qiblas', en: 'The Mosque of the Two Qiblas' } },
      ],
      correctId: 'a',
      explanation: { ar: 'كانت القبلة الأولى المسجد الأقصى، ثمّ تحوّلت إلى المسجد الحرام.', fr: 'La première qibla était al-Aqṣā, puis elle changea vers la Mosquée sacrée.', en: 'The first qibla was al-Aqṣā, then it changed to the Sacred Mosque.' },
    },
  ],
  'history-ibadi-g2-s1-l2': [
    {
      id: 'x-rasibi',
      type: 'mcq',
      question: { ar: 'من بايعته المحكّمة إمامًا لها؟', fr: 'À qui les Muḥakkima prêtèrent-ils allégeance comme imam ?', en: 'Whom did the Muḥakkima choose as their imam?' },
      options: [
        { id: 'a', label: { ar: 'عبد الله بن وهب الراسبيّ', fr: '‘Abdullāh ibn Wahb ar-Rāsibī', en: '‘Abdullāh ibn Wahb ar-Rāsibī' } },
        { id: 'b', label: { ar: 'أبو موسى الأشعريّ', fr: 'Abū Mūsā al-Ash‘arī', en: 'Abū Mūsā al-Ash‘arī' } },
        { id: 'c', label: { ar: 'عمرو بن العاص', fr: '‘Amr ibn al-‘Āṣ', en: '‘Amr ibn al-‘Āṣ' } },
      ],
      correctId: 'a',
      explanation: { ar: 'بايعت المحكّمة عبد الله بن وهب الراسبيّ إمامًا لها.', fr: 'Les Muḥakkima prêtèrent allégeance à ‘Abdullāh ibn Wahb ar-Rāsibī.', en: 'The Muḥakkima pledged allegiance to ‘Abdullāh ibn Wahb ar-Rāsibī.' },
    },
    {
      id: 'x-hasan',
      type: 'mcq',
      question: { ar: 'لمن تنازل الحسن عن الإمامة؟', fr: 'À qui al-Ḥasan céda-t-il l’imamat ?', en: 'To whom did al-Ḥasan give up the imamate?' },
      options: [
        { id: 'a', label: { ar: 'معاوية', fr: 'Mu‘āwiya', en: 'Mu‘āwiya' } },
        { id: 'b', label: { ar: 'عمرو بن العاص', fr: '‘Amr ibn al-‘Āṣ', en: '‘Amr ibn al-‘Āṣ' } },
        { id: 'c', label: { ar: 'عبد الله بن وهب', fr: '‘Abdullāh ibn Wahb', en: '‘Abdullāh ibn Wahb' } },
      ],
      correctId: 'a',
      explanation: { ar: 'واشترط أن تعود الإمامة إلى المسلمين بعد وفاة معاوية.', fr: 'Il posa comme condition que l’imamat revienne aux musulmans après la mort de Mu‘āwiya.', en: 'He set the condition that the imamate return to the Muslims after Mu‘āwiya’s death.' },
    },
    {
      id: 'x-damascus',
      type: 'mcq',
      question: { ar: 'أيّ مدينةٍ جعلها معاوية عاصمةً له؟', fr: 'De quelle ville Mu‘āwiya fit-il sa capitale ?', en: 'Which city did Mu‘āwiya make his capital?' },
      options: [
        { id: 'a', label: { ar: 'دمشق', fr: 'Damas', en: 'Damascus' } },
        { id: 'b', label: { ar: 'الكوفة', fr: 'Kūfa', en: 'Kūfa' } },
        { id: 'c', label: { ar: 'البصرة', fr: 'Baṣra', en: 'Baṣra' } },
      ],
      correctId: 'a',
      explanation: { ar: 'جعل دمشق عاصمةً له، وأبقى الحكم لأسرته بني أميّة.', fr: 'Il fit de Damas sa capitale et garda le pouvoir dans sa famille, les Banū Umayya.', en: 'He made Damascus his capital and kept power within his family, Banū Umayya.' },
    },
    {
      id: 'x-year41',
      type: 'mcq',
      question: { ar: 'في أيّ سنةٍ تسلّم معاوية الحكم؟', fr: 'En quelle année Mu‘āwiya prit-il le pouvoir ?', en: 'In which year did Mu‘āwiya take power?' },
      options: [
        { id: 'a', label: { ar: '41 هـ', fr: '41 H', en: '41 AH' } },
        { id: 'b', label: { ar: '37 هـ', fr: '37 H', en: '37 AH' } },
        { id: 'c', label: { ar: '64 هـ', fr: '64 H', en: '64 AH' } },
      ],
      correctId: 'a',
      explanation: { ar: 'تسلّم الحكم في 1 محرّم 41 هـ، بعد تنازل الحسن حقنًا للدماء.', fr: 'Il prit le pouvoir le 1er Muḥarram 41 H, al-Ḥasan ayant cédé l’imamat pour épargner le sang.', en: 'He took power on 1 Muḥarram 41 AH, after al-Ḥasan stepped down to spare bloodshed.' },
    },
  ],
  'history-ibadi-g2-s1-l4': [
    {
      id: 'x-tamim',
      type: 'mcq',
      question: { ar: 'أيّ قبيلةٍ كانت تحمي ابن إباض من مكر الحجّاج؟', fr: 'Quelle tribu protégeait Ibn Ibāḍ des ruses d’al-Ḥajjāj ?', en: 'Which tribe protected Ibn Ibāḍ from al-Ḥajjāj’s schemes?' },
      options: [
        { id: 'a', label: { ar: 'بنو تميم', fr: 'Banū Tamīm', en: 'Banū Tamīm' } },
        { id: 'b', label: { ar: 'قريش', fr: 'Quraysh', en: 'Quraysh' } },
        { id: 'c', label: { ar: 'خزاعة', fr: 'Khuzā‘a', en: 'Khuzā‘a' } },
      ],
      correctId: 'a',
      explanation: { ar: 'كانت قبيلة بني تميم تحميه.', fr: 'La tribu des Banū Tamīm le protégeait.', en: 'The tribe of Banū Tamīm protected him.' },
    },
    {
      id: 'x-letters',
      type: 'mcq',
      question: { ar: 'إلى من كان ابن إباض يكتب رسائله؟', fr: 'À qui Ibn Ibāḍ écrivait-il ses lettres ?', en: 'To whom did Ibn Ibāḍ write his letters?' },
      options: [
        { id: 'a', label: { ar: 'عبد الملك بن مروان', fr: '‘Abd al-Malik ibn Marwān', en: '‘Abd al-Malik ibn Marwān' } },
        { id: 'b', label: { ar: 'نافع بن الأزرق', fr: 'Nāfi‘ ibn al-Azraq', en: 'Nāfi‘ ibn al-Azraq' } },
        { id: 'c', label: { ar: 'عمّار بن ياسر', fr: '‘Ammār ibn Yāsir', en: '‘Ammār ibn Yāsir' } },
      ],
      correctId: 'a',
      explanation: { ar: 'وكان يكتبها عن مشورة الإمام جابر بن زيد.', fr: 'Il les écrivait en consultant l’imam Jābir ibn Zayd.', en: 'He wrote them in consultation with Imam Jābir ibn Zayd.' },
    },
    {
      id: 'x-teacher',
      type: 'mcq',
      question: { ar: 'من كان أستاذ ابن إباض في العلم، مع أنّه أصغر منه سنًّا؟', fr: 'Qui fut le maître d’Ibn Ibāḍ, bien que plus jeune que lui ?', en: 'Who was Ibn Ibāḍ’s teacher, although younger than him?' },
      options: [
        { id: 'a', label: { ar: 'جابر بن زيد', fr: 'Jābir ibn Zayd', en: 'Jābir ibn Zayd' } },
        { id: 'b', label: { ar: 'نافع بن الأزرق', fr: 'Nāfi‘ ibn al-Azraq', en: 'Nāfi‘ ibn al-Azraq' } },
        { id: 'c', label: { ar: 'عبد الله بن الزبير', fr: '‘Abd Allāh ibn al-Zubayr', en: '‘Abd Allāh ibn al-Zubayr' } },
      ],
      correctId: 'a',
      explanation: { ar: 'كان ابن إباض تلميذًا للإمام جابر، ويصدر عن مشورته.', fr: 'Ibn Ibāḍ était l’élève de l’imam Jābir et agissait sur son conseil.', en: 'Ibn Ibāḍ was Imam Jābir’s student and acted on his advice.' },
    },
    {
      id: 'x-makka63',
      type: 'mcq',
      question: { ar: 'في أيّ سنةٍ شارك ابن إباض في الدفاع عن مكّة؟', fr: 'En quelle année Ibn Ibāḍ participa-t-il à la défense de La Mecque ?', en: 'In which year did Ibn Ibāḍ help defend Makkah?' },
      options: [
        { id: 'a', label: { ar: '63 هـ', fr: '63 H', en: '63 AH' } },
        { id: 'b', label: { ar: '37 هـ', fr: '37 H', en: '37 AH' } },
        { id: 'c', label: { ar: '86 هـ', fr: '86 H', en: '86 AH' } },
      ],
      correctId: 'a',
      explanation: { ar: 'شارك في الدفاع عنها سنة 63 هـ، حين هاجمها الأمويون.', fr: 'Il participa à sa défense en 63 H, quand les Omeyyades l’attaquèrent.', en: 'He helped defend it in 63 AH, when the Umayyads attacked it.' },
    },
  ],
  'history-ibadi-g3-s1-l2': [
    {
      id: 'x-manu',
      type: 'mcq',
      question: { ar: 'في أيّ واقعةٍ انهزمت نفوسة أمام الجيش الأغلبيّ؟', fr: 'Dans quelle bataille Nafūsa fut-elle vaincue par l’armée aghlabide ?', en: 'In which battle was Nafūsa defeated by the Aghlabid army?' },
      options: [
        { id: 'a', label: { ar: 'مانو', fr: 'Mānū', en: 'Mānū' } },
        { id: 'b', label: { ar: 'صفّين', fr: 'Ṣiffīn', en: 'Ṣiffīn' } },
        { id: 'c', label: { ar: 'النهروان', fr: 'Nahrawān', en: 'Nahrawān' } },
      ],
      correctId: 'a',
      explanation: { ar: 'وقعت سنة 283 هـ، وكانت نفوسة مصدر قوّة الدولة الرستمية.', fr: 'Elle eut lieu en 283 H ; Nafūsa faisait la force de l’État rustamide.', en: 'It took place in 283 AH; Nafūsa was the source of the Rustamid state’s strength.' },
    },
    {
      id: 'x-hatim',
      type: 'mcq',
      question: { ar: 'من قتل الإمام أبا حاتم يوسف؟', fr: 'Qui tua l’imam Abū Ḥātim Yūsuf ?', en: 'Who killed Imam Abū Ḥātim Yūsuf?' },
      options: [
        { id: 'a', label: { ar: 'أبناء أخيه', fr: 'Ses neveux', en: 'His nephews' } },
        { id: 'b', label: { ar: 'جنود الأغالبة', fr: 'Les soldats aghlabides', en: 'Aghlabid soldiers' } },
        { id: 'c', label: { ar: 'جنود العبيديين', fr: 'Les soldats ‘ubaydites', en: 'Ubaydid soldiers' } },
      ],
      correctId: 'a',
      explanation: { ar: 'قتله أبناء أخيه اليقظان سنة 294 هـ.', fr: 'Les fils de son frère al-Yaqẓān le tuèrent en 294 H.', en: 'The sons of his brother al-Yaqẓān killed him in 294 AH.' },
    },
    {
      id: 'x-force',
      type: 'mcq',
      question: { ar: 'على من اعتمدت الدولة الرستمية في قوّتها العسكرية؟', fr: 'Sur qui reposait la force militaire de l’État rustamide ?', en: 'On whom did the Rustamid state’s military strength rest?' },
      options: [
        { id: 'a', label: { ar: 'نفوسة', fr: 'Nafūsa', en: 'Nafūsa' } },
        { id: 'b', label: { ar: 'الأغالبة', fr: 'Les Aghlabides', en: 'The Aghlabids' } },
        { id: 'c', label: { ar: 'العبيديون', fr: 'Les Ubaydides', en: 'The Ubaydids' } },
      ],
      correctId: 'a',
      explanation: { ar: 'كانت قوّتها من نفوسة، ولهذا أضعفتها هزيمة مانو.', fr: 'Sa force venait de Nafūsa ; la défaite de Mānū l’affaiblit donc beaucoup.', en: 'Its strength came from Nafūsa, so the defeat at Mānū weakened it badly.' },
    },
    {
      id: 'x-year294',
      type: 'mcq',
      question: { ar: 'في أيّ سنةٍ قُتل الإمام أبو حاتم يوسف؟', fr: 'En quelle année l’imam Abū Ḥātim Yūsuf fut-il tué ?', en: 'In which year was Imam Abū Ḥātim Yūsuf killed?' },
      options: [
        { id: 'a', label: { ar: '294 هـ', fr: '294 H', en: '294 AH' } },
        { id: 'b', label: { ar: '283 هـ', fr: '283 H', en: '283 AH' } },
        { id: 'c', label: { ar: '331 هـ', fr: '331 H', en: '331 AH' } },
      ],
      correctId: 'a',
      explanation: { ar: 'قتله أبناء أخيه اليقظان سنة 294 هـ.', fr: 'Les fils de son frère al-Yaqẓān le tuèrent en 294 H.', en: 'The sons of his brother al-Yaqẓān killed him in 294 AH.' },
    },
  ],
  'history-ibadi-g3-s1-l3': [
    {
      id: 'x-tozeur',
      type: 'mcq',
      question: { ar: 'من أين انطلقت ثورة أبي يزيد؟', fr: 'D’où partit la révolte d’Abū Yazīd ?', en: 'Where did Abū Yazīd’s revolt begin?' },
      options: [
        { id: 'a', label: { ar: 'توزر', fr: 'Tozeur', en: 'Tozeur' } },
        { id: 'b', label: { ar: 'المهدية', fr: 'Mahdia', en: 'Mahdia' } },
        { id: 'c', label: { ar: 'وارجلان', fr: 'Wārjlān', en: 'Wārjlān' } },
      ],
      correctId: 'a',
      explanation: { ar: 'انطلق من توزر سنة 331 هـ.', fr: 'Il partit de Tozeur en 331 H.', en: 'He set out from Tozeur in 331 AH.' },
    },
    {
      id: 'x-mahdia',
      type: 'mcq',
      question: { ar: 'أيّ مدينةٍ حاصرها أبو يزيد ولم يستطع إسقاطها؟', fr: 'Quelle ville Abū Yazīd assiégea-t-il sans pouvoir la prendre ?', en: 'Which city did Abū Yazīd besiege but fail to take?' },
      options: [
        { id: 'a', label: { ar: 'المهدية', fr: 'Mahdia', en: 'Mahdia' } },
        { id: 'b', label: { ar: 'تاهرت', fr: 'Tāhert', en: 'Tāhert' } },
        { id: 'c', label: { ar: 'وارجلان', fr: 'Ouargla', en: 'Ouargla' } },
      ],
      correctId: 'a',
      explanation: { ar: 'حاصرها أيّامًا لكنّه انهزم سنة 334 هـ.', fr: 'Il l’assiégea plusieurs jours, mais fut vaincu en 334 H.', en: 'He besieged it for days but was defeated in 334 AH.' },
    },
    {
      id: 'x-nuh',
      type: 'mcq',
      question: { ar: 'إلى أين انتقل أبو نوح بعد رحيل العبيديّين إلى مصر؟', fr: 'Où alla Abū Nūḥ après le départ des Ubaydides pour l’Égypte ?', en: 'Where did Abū Nūḥ go after the Ubaydids left for Egypt?' },
      options: [
        { id: 'a', label: { ar: 'وارجلان', fr: 'Ouargla', en: 'Ouargla' } },
        { id: 'b', label: { ar: 'مصر', fr: 'L’Égypte', en: 'Egypt' } },
        { id: 'c', label: { ar: 'المهدية', fr: 'Mahdia', en: 'Mahdia' } },
      ],
      correctId: 'a',
      explanation: { ar: 'انتقل إلى وارجلان لإحياء الحلقات العلمية، ورافق أبو خزر العبيديّين إلى مصر.', fr: 'Il gagna Ouargla pour raviver les cercles d’étude ; Abū Khazar, lui, accompagna les Ubaydides en Égypte.', en: 'He went to Ouargla to revive the study circles, while Abū Khazar went with the Ubaydids to Egypt.' },
    },
  ],
}

// Simple questions to begin with, by lesson id. A lesson that has some opens with them (the easy round), and its
// true/false statements, which are longer, move to the medium round.
export const REVISION_EASY: Record<string, QuizQuestion[]> = {
  'history-ibadi-g3-s1-l1': [
    {
      id: 'e-capital',
      type: 'mcq',
      question: { ar: 'ما هي عاصمة الدولة الرستمية؟', fr: 'Quelle est la capitale de l’État rustamide ?', en: 'What is the capital of the Rustamid state?' },
      options: [
        { id: 'a', label: { ar: 'تاهرت', fr: 'Tāhert', en: 'Tāhert' } },
        { id: 'b', label: { ar: 'المهدية', fr: 'Mahdia', en: 'Mahdia' } },
        { id: 'c', label: { ar: 'سدراتة', fr: 'Sedrata', en: 'Sedrata' } },
      ],
      correctId: 'a',
      explanation: { ar: 'تاهرت عاصمة الدولة الرستمية، ومنها تنطلق القوافل.', fr: 'Tāhert est la capitale de l’État rustamide ; les caravanes en partaient.', en: 'Tāhert is the capital of the Rustamid state; caravans set out from it.' },
    },
    {
      id: 'e-founder',
      type: 'mcq',
      question: { ar: 'من هو مؤسّس الدولة الرستمية؟', fr: 'Qui a fondé l’État rustamide ?', en: 'Who founded the Rustamid state?' },
      options: [
        { id: 'a', label: { ar: 'عبد الرحمن بن رستم', fr: '‘Abd al-Raḥmān ibn Rustam', en: '‘Abd al-Raḥmān ibn Rustam' } },
        { id: 'b', label: { ar: 'جابر بن زيد', fr: 'Jābir ibn Zayd', en: 'Jābir ibn Zayd' } },
        { id: 'c', label: { ar: 'أبو يزيد مخلد', fr: 'Abū Yazīd Makhlad', en: 'Abū Yazīd Makhlad' } },
      ],
      correctId: 'a',
      explanation: { ar: 'أسّسها عبد الرحمن بن رستم، وهي تحمل اسم أبيه رستم.', fr: '‘Abd al-Raḥmān ibn Rustam la fonda ; elle porte le nom de son père, Rustam.', en: '‘Abd al-Raḥmān ibn Rustam founded it; it bears the name of his father, Rustam.' },
    },
    {
      id: 'e-gold',
      type: 'mcq',
      question: { ar: 'من أين كان الرستميون يجلبون الذهب؟', fr: 'D’où les Rustamides faisaient-ils venir l’or ?', en: 'Where did the Rustamids bring gold from?' },
      options: [
        { id: 'a', label: { ar: 'الصحراء', fr: 'Le Sahara', en: 'The Sahara' } },
        { id: 'b', label: { ar: 'الأندلس', fr: 'L’Andalousie', en: 'Andalusia' } },
        { id: 'c', label: { ar: 'الحجاز', fr: 'Le Hedjaz', en: 'The Hejaz' } },
      ],
      correctId: 'a',
      explanation: { ar: 'كان الذهب والعطور يُجلبان من الصحراء.', fr: 'L’or et les parfums venaient du Sahara.', en: 'Gold and perfumes came from the Sahara.' },
    },
    {
      id: 'e-paper',
      type: 'mcq',
      question: { ar: 'من أين أحضر الرستميون الورق؟', fr: 'D’où les Rustamides faisaient-ils venir le papier ?', en: 'Where did the Rustamids bring paper from?' },
      options: [
        { id: 'a', label: { ar: 'الأندلس', fr: 'L’Andalousie', en: 'Andalusia' } },
        { id: 'b', label: { ar: 'الصحراء', fr: 'Le Sahara', en: 'The Sahara' } },
        { id: 'c', label: { ar: 'مصر', fr: 'L’Égypte', en: 'Egypt' } },
      ],
      correctId: 'a',
      explanation: { ar: 'أحضروا الورق والكتان من الأندلس.', fr: 'Le papier et le lin venaient d’Andalousie.', en: 'Paper and linen came from Andalusia.' },
    },
  ],
  'history-ibadi-g3-s1-l2': [
    {
      id: 'e-who',
      type: 'mcq',
      question: { ar: 'من أسقط الدولة الرستمية؟', fr: 'Qui fit tomber l’État rustamide ?', en: 'Who brought down the Rustamid state?' },
      options: [
        { id: 'a', label: { ar: 'العبيديون', fr: 'Les Ubaydides', en: 'The Ubaydids' } },
        { id: 'b', label: { ar: 'الزيريون', fr: 'Les Zirides', en: 'The Zirids' } },
        { id: 'c', label: { ar: 'الأمويون', fr: 'Les Omeyyades', en: 'The Umayyads' } },
      ],
      correctId: 'a',
      explanation: { ar: 'دخل العبيديون (الفاطميون) تاهرت دون مقاومة.', fr: 'Les Ubaydides (Fatimides) entrèrent à Tāhert sans résistance.', en: 'The Ubaydids (Fatimids) entered Tāhert without resistance.' },
    },
    {
      id: 'e-years',
      type: 'mcq',
      question: { ar: 'كم سنةً دامت الدولة الرستمية تقريبًا؟', fr: 'Combien d’années dura environ l’État rustamide ?', en: 'About how many years did the Rustamid state last?' },
      options: [
        { id: 'a', label: { ar: '136 سنة', fr: '136 ans', en: '136 years' } },
        { id: 'b', label: { ar: '40 سنة', fr: '40 ans', en: '40 years' } },
        { id: 'c', label: { ar: '300 سنة', fr: '300 ans', en: '300 years' } },
      ],
      correctId: 'a',
      explanation: { ar: 'سقطت بعد حوالي 136 سنة من قيامها.', fr: 'Il tomba après environ 136 ans.', en: 'It fell after about 136 years.' },
    },
    {
      id: 'e-flee',
      type: 'mcq',
      question: { ar: 'إلى أين فرّ الناجون من الأسرة الرستمية؟', fr: 'Où se réfugièrent les survivants de la famille rustamide ?', en: 'Where did the survivors of the Rustamid family flee?' },
      options: [
        { id: 'a', label: { ar: 'وارجلان', fr: 'Ouargla', en: 'Ouargla' } },
        { id: 'b', label: { ar: 'الأندلس', fr: 'L’Andalousie', en: 'Andalusia' } },
        { id: 'c', label: { ar: 'المهدية', fr: 'Mahdia', en: 'Mahdia' } },
      ],
      correctId: 'a',
      explanation: { ar: 'فرّوا إلى وارجلان وتخفّوا فيها.', fr: 'Ils fuirent à Ouargla et s’y cachèrent.', en: 'They fled to Ouargla and hid there.' },
    },
  ],
  'history-ibadi-g3-s1-l3': [
    {
      id: 'e-donkey',
      type: 'mcq',
      question: { ar: 'ماذا كان أبو يزيد يركب حين انطلقت ثورته؟', fr: 'Que montait Abū Yazīd au départ de sa révolte ?', en: 'What was Abū Yazīd riding when his revolt began?' },
      options: [
        { id: 'a', label: { ar: 'حمارًا', fr: 'Un âne', en: 'A donkey' } },
        { id: 'b', label: { ar: 'جملًا', fr: 'Un chameau', en: 'A camel' } },
        { id: 'c', label: { ar: 'حصانًا', fr: 'Un cheval', en: 'A horse' } },
      ],
      correctId: 'a',
      explanation: { ar: 'انطلق من توزر على حماره سنة 331 هـ.', fr: 'Il partit de Tozeur sur son âne en 331 H.', en: 'He set out from Tozeur on his donkey in 331 AH.' },
    },
    {
      id: 'e-mahdia',
      type: 'mcq',
      question: { ar: 'ما هي عاصمة العبيديين في بلاد المغرب؟', fr: 'Quelle était la capitale des Ubaydides au Maghreb ?', en: 'What was the Ubaydids’ capital in the Maghreb?' },
      options: [
        { id: 'a', label: { ar: 'المهدية', fr: 'Mahdia', en: 'Mahdia' } },
        { id: 'b', label: { ar: 'تاهرت', fr: 'Tāhert', en: 'Tāhert' } },
        { id: 'c', label: { ar: 'وارجلان', fr: 'Ouargla', en: 'Ouargla' } },
      ],
      correctId: 'a',
      explanation: { ar: 'المهدية، وهي في تونس اليوم.', fr: 'Mahdia, dans la Tunisie d’aujourd’hui.', en: 'Mahdia, in today’s Tunisia.' },
    },
    {
      id: 'e-egypt',
      type: 'mcq',
      question: { ar: 'إلى أين رحل العبيديون سنة 361 هـ؟', fr: 'Où partirent les Ubaydides en 361 H ?', en: 'Where did the Ubaydids move in 361 AH?' },
      options: [
        { id: 'a', label: { ar: 'مصر', fr: 'L’Égypte', en: 'Egypt' } },
        { id: 'b', label: { ar: 'الأندلس', fr: 'L’Andalousie', en: 'Andalusia' } },
        { id: 'c', label: { ar: 'العراق', fr: 'L’Irak', en: 'Iraq' } },
      ],
      correctId: 'a',
      explanation: { ar: 'رحلوا إلى مصر، واستخلفوا الزيريين على المغرب.', fr: 'Ils partirent en Égypte et laissèrent le Maghreb aux Zirides.', en: 'They moved to Egypt and left the Maghreb to the Zirids.' },
    },
  ],
  'history-ibadi-g3-s1-l4': [
    {
      id: 'e-sand',
      type: 'mcq',
      question: { ar: 'أيّ مدينةٍ تُعرف اليوم بأنّها «مدينةٌ تحت الرمال»؟', fr: 'Quelle ville est dite aujourd’hui « la ville sous les sables » ?', en: 'Which city is known today as “the city under the sands”?' },
      options: [
        { id: 'a', label: { ar: 'سدراتة', fr: 'Sedrata', en: 'Sedrata' } },
        { id: 'b', label: { ar: 'وارجلان', fr: 'Ouargla', en: 'Ouargla' } },
        { id: 'c', label: { ar: 'تاهرت', fr: 'Tāhert', en: 'Tāhert' } },
      ],
      correctId: 'a',
      explanation: { ar: 'سدراتة، وتقع آثارها جنوب وارجلان.', fr: 'Sedrata ; ses ruines se trouvent au sud de Ouargla.', en: 'Sedrata; its ruins lie south of Ouargla.' },
    },
    {
      id: 'e-mali',
      type: 'mcq',
      question: { ar: 'أيّ مملكةٍ أسلمت على يد أهل الاستقامة؟', fr: 'Quel royaume se convertit grâce aux gens de la Rectitude ?', en: 'Which kingdom became Muslim through the people of Rectitude?' },
      options: [
        { id: 'a', label: { ar: 'مملكة مالي', fr: 'Le Mali', en: 'Mali' } },
        { id: 'b', label: { ar: 'مملكة فارس', fr: 'La Perse', en: 'Persia' } },
        { id: 'c', label: { ar: 'مملكة الروم', fr: 'Byzance', en: 'Byzantium' } },
      ],
      correctId: 'a',
      explanation: { ar: 'أسلم الأفراد كما أسلمت الممالك، مثل مملكة مالي.', fr: 'Des individus et des royaumes se convertirent, comme le Mali.', en: 'Individuals and kingdoms became Muslim, such as Mali.' },
    },
    {
      id: 'e-caravans',
      type: 'mcq',
      question: { ar: 'إلى أين كانت تتّجه القوافل المارّة بوارجلان؟', fr: 'Où allaient les caravanes qui passaient par Ouargla ?', en: 'Where were the caravans passing through Ouargla heading?' },
      options: [
        { id: 'a', label: { ar: 'بلاد السودان', fr: 'Le Soudan occidental', en: 'Western Sudan' } },
        { id: 'b', label: { ar: 'بلاد الشام', fr: 'Le Shām', en: 'The Levant' } },
        { id: 'c', label: { ar: 'بلاد فارس', fr: 'La Perse', en: 'Persia' } },
      ],
      correctId: 'a',
      explanation: { ar: 'كانت متّجهةً نحو بلاد السودان الغربي.', fr: 'Elles allaient vers le Soudan occidental.', en: 'They were heading for Western Sudan.' },
    },
  ],
  'history-ibadi-g3-s1-l5': [
    {
      id: 'e-libya',
      type: 'mcq',
      question: { ar: 'في أيّ بلدٍ يقع جبل نفوسة؟', fr: 'Dans quel pays se trouve le djebel Nafūsa ?', en: 'In which country is Mount Nafūsa?' },
      options: [
        { id: 'a', label: { ar: 'ليبيا', fr: 'La Libye', en: 'Libya' } },
        { id: 'b', label: { ar: 'تونس', fr: 'La Tunisie', en: 'Tunisia' } },
        { id: 'c', label: { ar: 'مصر', fr: 'L’Égypte', en: 'Egypt' } },
      ],
      correctId: 'a',
      explanation: { ar: 'جبل نفوسة سلسلة جبالٍ في شمال غرب ليبيا.', fr: 'C’est une chaîne de montagnes au nord-ouest de la Libye.', en: 'It is a mountain range in north-west Libya.' },
    },
    {
      id: 'e-tunisia',
      type: 'mcq',
      question: { ar: 'في أيّ بلدٍ تقع جربة؟', fr: 'Dans quel pays se trouve Djerba ?', en: 'In which country is Djerba?' },
      options: [
        { id: 'a', label: { ar: 'تونس', fr: 'La Tunisie', en: 'Tunisia' } },
        { id: 'b', label: { ar: 'ليبيا', fr: 'La Libye', en: 'Libya' } },
        { id: 'c', label: { ar: 'الجزائر', fr: 'L’Algérie', en: 'Algeria' } },
      ],
      correctId: 'a',
      explanation: { ar: 'جربة جزيرةٌ تقع جنوب شرق تونس.', fr: 'Djerba est une île au sud-est de la Tunisie.', en: 'Djerba is an island in the south-east of Tunisia.' },
    },
    {
      id: 'e-island',
      type: 'mcq',
      question: { ar: 'ما هي جربة؟', fr: 'Qu’est-ce que Djerba ?', en: 'What is Djerba?' },
      options: [
        { id: 'a', label: { ar: 'جزيرة', fr: 'Une île', en: 'An island' } },
        { id: 'b', label: { ar: 'جبل', fr: 'Une montagne', en: 'A mountain' } },
        { id: 'c', label: { ar: 'واحة', fr: 'Une oasis', en: 'An oasis' } },
      ],
      correctId: 'a',
      explanation: { ar: 'جربة جزيرة، وسُمّيت «جزيرة المساجد».', fr: 'Djerba est une île, surnommée « l’île des mosquées ».', en: 'Djerba is an island, called “the island of mosques”.' },
    },
  ],
  'history-ibadi-g3-s1-l6': [
    {
      id: 'e-founder',
      type: 'mcq',
      question: { ar: 'من وضع نظام الحلقة؟', fr: 'Qui a établi le système de la ḥalqa ?', en: 'Who set up the ḥalqa system?' },
      options: [
        { id: 'a', label: { ar: 'أبو عبد الله محمد بن بكر', fr: 'Abū ‘Abd Allāh Muḥammad ibn Bakr', en: 'Abū ‘Abd Allāh Muḥammad ibn Bakr' } },
        { id: 'b', label: { ar: 'أبو يزيد مخلد', fr: 'Abū Yazīd Makhlad', en: 'Abū Yazīd Makhlad' } },
        { id: 'c', label: { ar: 'عبد الرحمن بن رستم', fr: '‘Abd al-Raḥmān ibn Rustam', en: '‘Abd al-Raḥmān ibn Rustam' } },
      ],
      correctId: 'a',
      explanation: { ar: 'هو الشيخ أبو عبد الله محمد بن بكر الفرسطائي.', fr: 'C’est le cheikh Abū ‘Abd Allāh Muḥammad ibn Bakr al-Fursuṭā’ī.', en: 'It was Sheikh Abū ‘Abd Allāh Muḥammad ibn Bakr al-Fursuṭā’ī.' },
    },
    {
      id: 'e-system',
      type: 'mcq',
      question: { ar: 'أيّ نظامٍ جاء بعد نظام الإمامة؟', fr: 'Quel système vint après celui de l’imamat ?', en: 'Which system came after the imamate?' },
      options: [
        { id: 'a', label: { ar: 'نظام الحلقة', fr: 'La ḥalqa', en: 'The ḥalqa' } },
        { id: 'b', label: { ar: 'نظام الولاة', fr: 'Les gouverneurs', en: 'Governors' } },
        { id: 'c', label: { ar: 'نظام الوراثة', fr: 'L’hérédité', en: 'Hereditary rule' } },
      ],
      correctId: 'a',
      explanation: { ar: 'نظام الحلقة: يحفظ الدين والمجتمع بالعلم.', fr: 'La ḥalqa : elle préserve la religion et la société par le savoir.', en: 'The ḥalqa: it protects religion and society through knowledge.' },
    },
    {
      id: 'e-cave',
      type: 'mcq',
      question: { ar: 'أين عُقدت أوّل حلقةٍ متنقّلة؟', fr: 'Où se tint la première ḥalqa itinérante ?', en: 'Where was the first travelling ḥalqa held?' },
      options: [
        { id: 'a', label: { ar: 'في غار', fr: 'Dans une grotte', en: 'In a cave' } },
        { id: 'b', label: { ar: 'في قصر', fr: 'Dans un palais', en: 'In a palace' } },
        { id: 'c', label: { ar: 'في سوق', fr: 'Dans un marché', en: 'In a market' } },
      ],
      correctId: 'a',
      explanation: { ar: 'في غارٍ بتين إسلي بوادي ريغ، سنة 409 هـ.', fr: 'Dans une grotte à Tīn Islī, dans l’oued Righ, en 409 H.', en: 'In a cave at Tīn Islī, in Wādī Rīgh, in 409 AH.' },
    },
  ],
}

// Questions left out of the train: those that only make sense next to the others of their activity ("In which
// month?"), and matching pairs whose wording gives the answer away ("Why…?" with a single "Because…").
export const REVISION_SKIP = new Set([
  'history-ibadi-g1-s1-l5/f2',
  'history-ibadi-g1-s1-l5/f3',
  'history-ibadi-g2-s1-l5/q-life:g-origin',
  'history-ibadi-g2-s1-l5/q-life:g-prison',
  'history-ibadi-g2-s1-l5/q-life:g-cellar',
  'history-ibadi-g2-s1-l5/q-life:g-chains',
  'history-ibadi-g2-s1-l5/q-words:w-rustam',
])
