INSERT INTO "Article" ("id", "slug", "categoryId", "content", "published", "showImages")
VALUES (
  'test-your-luck-article',
  'why-we-test-our-luck',
  (SELECT "id" FROM "Category" WHERE "slug" = 'health-wellness'),
  $article$
{
  "hy": {
    "title": "Ինչո՞ւ է մարդուն երբեմն գրավում բախտը փորձելու ցանկությունը։",
    "subtitle": "Հոգեբանական հետաքրքիր փաստեր և մարդկային վարքագիծ",
    "intro": "Երբևէ մտածե՞լ եք, թե ինչու են մարդիկ երբեմն ցանկանում փորձել իրենց բախտը, նույնիսկ երբ նախապես չգիտեն, թե ինչ արդյունք է իրենց սպասվում։\n\nՄարդու բնավորության ամենահետաքրքիր կողմերից մեկը նորի հանդեպ հետաքրքրությունն է։ Մենք սիրում ենք բացահայտումներ անել, անսպասելի իրավիճակներում հայտնվել և երբեմն դուրս գալ մեր սովորական առօրյայից։ Հենց այս հետաքրքրությունն է, որ շատ դեպքերում ստիպում է մեզ փորձել ինչ-որ նոր բան։\n\nԲախտի գաղափարը մարդկությանը ուղեկցում է դարեր շարունակ։ Տարբեր ժողովուրդներ ունեցել են իրենց հավատալիքները, խորհրդանիշներն ու ավանդույթները՝ կապված հաջողության և պատահականության հետ։ Բայց ինչո՞ւ է այս թեման շարունակում հետաքրքրել մարդկանց նաև այսօր։\n\nԵկեք ուսումնասիրենք մի քանի հետաքրքիր հոգեբանական փաստ։",
    "sections": [
      {
        "subtitle": "1. Մարդուն գրավում է անհայտը",
        "text": "Մարդու ուղեղը բնական հետաքրքրություն ունի այն ամենի նկատմամբ, ինչի արդյունքը նախապես հայտնի չէ։ Անորոշությունը երբեմն առաջացնում է հետաքրքրություն և ստիպում է մեզ ավելի ուշադիր հետևել իրադարձությունների զարգացմանը։\n\nՀենց այդ պատճառով անակնկալները, նոր փորձառությունները և անսպասելի իրադարձությունները հաճախ ավելի մեծ ուշադրություն են գրավում, քան սովորական իրավիճակները։"
      },
      {
        "subtitle": "2. Սպասումն ինքնին կարող է հաճելի լինել",
        "text": "Հետաքրքիր է, որ մարդիկ երբեմն ավելի շատ հաճույք են ստանում ինչ-որ բանի սպասելուց, քան հենց արդյունքից։\n\nՕրինակ՝ ճանապարհորդությունից առաջ սպասումը, ծննդյան օրվա անակնկալը կամ երկար սպասված հանդիպումը կարող են դրական էմոցիաներ առաջացնել դեռևս իրադարձությունից առաջ։\n\nՀոգեբանության մեջ սա կապված է պարգևատրման սպասման և մոտիվացիայի մեխանիզմների հետ։"
      },
      {
        "subtitle": "3. Մենք սիրում ենք փոքրիկ մարտահրավերներ",
        "text": "Մարդկանց մեծամասնությանը դուր է գալիս զգալ, որ իրենք կարող են հաղթահարել դժվարությունները։ Նույնիսկ փոքր մարտահրավերները կարող են առաջացնել հետաքրքրություն և բարձրացնել մոտիվացիան։\n\nԵրբ մարդը փորձում է նոր զբաղմունք, սովորում է ինչ-որ հմտություն կամ մասնակցում է մրցույթի, նա հնարավորություն է ստանում ստուգելու սեփական կարողությունները։"
      },
      {
        "subtitle": "4. Հաջողության պատմությունները երկար են հիշվում",
        "text": "Երբ լսում ենք որևէ մեկի անսպասելի հաջողության մասին, այդ պատմությունը հաճախ երկար ժամանակ մնում է մեր հիշողության մեջ։\n\nԴրական և զարմանալի իրադարձությունները կարող են ավելի մեծ տպավորություն թողնել, քան սովորական առօրյա դեպքերը։\n\nՍակայն կարևոր է հիշել, որ ուրիշի հաջողությունը չի նշանակում, որ նույն արդյունքը պարտադիր կրկնվելու է նաև մեզ մոտ։"
      },
      {
        "subtitle": "5. Մարդիկ սիրում են զգալ, որ իրենք են որոշում կայացնում",
        "text": "Ընտրության հնարավորությունը կարևոր դեր ունի մարդու հոգեբանության մեջ։\n\nԵրբ մարդն ունի մի քանի տարբերակ և կարող է ինքնուրույն որոշել, թե որն ընտրել, նա հաճախ ավելի մեծ հետաքրքրություն է ցուցաբերում գործընթացի նկատմամբ։\n\nԱնկախության զգացումը կարող է բարձրացնել ներգրավվածությունը և ստեղծել ավելի դրական փորձառություն։"
      },
      {
        "subtitle": "6. Նոր փորձառությունները կյանքը դարձնում են ավելի հետաքրքիր",
        "text": "Նոր վայրեր այցելելը, անծանոթ մարդկանց հետ ծանոթանալը, տարբեր զբաղմունքներ փորձելը և առօրյան փոխելը կարող են օգնել մարդուն ավելի վառ զգալ կյանքը։\n\nՀոգեբանները հաճախ ընդգծում են նոր փորձառությունների կարևորությունը մարդու հետաքրքրությունների և անձնական զարգացման համար։"
      },
      {
        "subtitle": "7. Բախտը և պատահականությունը միշտ չէ, որ նույնն են",
        "text": "Մարդիկ հաճախ փորձում են գտնել օրինաչափություններ նույնիսկ այն իրավիճակներում, որտեղ արդյունքը պատահական է։\n\nՕրինակ՝ եթե որևէ իրադարձություն մի քանի անգամ կրկնվել է, մարդը կարող է մտածել, որ հաջորդ անգամ էլ նույնը տեղի կունենա։ Սակայն պատահական իրադարձությունների դեպքում անցյալի արդյունքները պարտադիր չեն կանխորոշում ապագան։\n\nՍա հոգեբանության հետաքրքիր երևույթներից է, որը ցույց է տալիս, թե ինչպես է մեր ուղեղը փորձում իմաստավորել աշխարհը։"
      },
      {
        "subtitle": "Եզրակացություն",
        "text": "Բախտը փորձելու ցանկությունը կարող է կապված լինել տարբեր հոգեբանական գործոնների հետ՝ հետաքրքրասիրություն, նոր փորձառությունների որոնում, սպասում, մոտիվացիա և անորոշության նկատմամբ վերաբերմունք։\n\nՄարդիկ տարբեր են․ ոմանք նախընտրում են կայունությունն ու կանխատեսելիությունը, իսկ մյուսները հաճույք են ստանում նոր հնարավորություններ ուսումնասիրելուց։\n\nԱմենակարևորը՝ պահպանել հավասարակշռությունը, գնահատել սեփական որոշումները և հիշել, որ ոչ մի պատահական արդյունք երաշխավորված չէ։"
      }
    ]
  },
  "ru": {
    "title": "Почему иногда человеку хочется испытать свою удачу?",
    "subtitle": "Интересные психологические факты и особенности человеческого поведения",
    "intro": "Вы когда-нибудь задумывались, почему людям иногда хочется испытать свою удачу, даже если заранее неизвестно, какой результат их ожидает?\n\nОдна из самых интересных особенностей человеческой натуры — любопытство к новому. Нам нравится делать открытия, сталкиваться с неожиданными ситуациями и иногда выходить за рамки привычной повседневности. Именно это любопытство во многих случаях побуждает нас пробовать что-то новое.\n\nИдея удачи сопровождает человечество на протяжении многих веков. У разных народов существовали свои поверья, символы и традиции, связанные с успехом и случайностью. Но почему эта тема продолжает интересовать людей и сегодня?\n\nДавайте рассмотрим несколько интересных психологических фактов.",
    "sections": [
      {
        "subtitle": "1. Человека привлекает неизвестность",
        "text": "Мозг человека от природы проявляет интерес ко всему, результат чего заранее неизвестен. Неопределённость иногда вызывает любопытство и заставляет нас внимательнее следить за развитием событий.\n\nИменно поэтому сюрпризы, новые впечатления и неожиданные события часто привлекают больше внимания, чем привычные ситуации."
      },
      {
        "subtitle": "2. Само ожидание может приносить удовольствие",
        "text": "Интересно, что иногда люди получают больше положительных эмоций от ожидания чего-либо, чем от самого результата.\n\nНапример, ожидание путешествия, сюрприза на день рождения или долгожданной встречи может вызывать приятные эмоции ещё до того, как событие произойдёт.\n\nВ психологии это связано с механизмами ожидания вознаграждения и мотивации."
      },
      {
        "subtitle": "3. Мы любим небольшие испытания",
        "text": "Большинству людей нравится ощущать, что они способны преодолевать трудности. Даже небольшие вызовы могут вызывать интерес и повышать мотивацию.\n\nКогда человек пробует новое занятие, осваивает навык или участвует в соревновании, он получает возможность проверить собственные способности."
      },
      {
        "subtitle": "4. Истории об успехе надолго остаются в памяти",
        "text": "Когда мы слышим о чьём-то неожиданном успехе, такая история часто надолго остаётся в нашей памяти.\n\nПоложительные и удивительные события могут производить более сильное впечатление, чем обычные повседневные ситуации.\n\nОднако важно помнить: чужой успех не означает, что такой же результат обязательно повторится у нас."
      },
      {
        "subtitle": "5. Людям нравится самостоятельно принимать решения",
        "text": "Возможность выбора играет важную роль в человеческой психологии.\n\nКогда у человека есть несколько вариантов и он может самостоятельно решить, какой из них выбрать, он часто проявляет больший интерес к самому процессу.\n\nОщущение самостоятельности может усиливать вовлечённость и создавать более положительный опыт."
      },
      {
        "subtitle": "6. Новые впечатления делают жизнь интереснее",
        "text": "Посещение новых мест, знакомства с незнакомыми людьми, эксперименты с разными занятиями и изменения в повседневной жизни помогают человеку получать более яркие впечатления.\n\nПсихологи часто подчёркивают важность новых впечатлений для развития интересов и личности."
      },
      {
        "subtitle": "7. Удача и случайность — не всегда одно и то же",
        "text": "Люди часто пытаются находить закономерности даже там, где результат является случайным.\n\nНапример, если какое-то событие повторилось несколько раз, человек может предположить, что в следующий раз произойдёт то же самое. Однако в случайных процессах прошлые результаты не обязательно определяют будущее.\n\nЭто один из интересных психологических феноменов, который показывает, как наш мозг пытается находить смысл в окружающем мире."
      },
      {
        "subtitle": "Заключение",
        "text": "Желание испытать свою удачу может быть связано с разными психологическими факторами: любопытством, поиском новых впечатлений, ожиданием, мотивацией и отношением к неопределённости.\n\nЛюди разные: одни предпочитают стабильность и предсказуемость, другие получают удовольствие от изучения новых возможностей."
      }
    ]
  },
  "en": {
    "title": "Why Do People Sometimes Feel the Urge to Test Their Luck?",
    "subtitle": "Interesting psychological facts and human behavior",
    "intro": "Have you ever wondered why people sometimes feel the urge to test their luck, even when they have no idea what the outcome will be?\n\nOne of the most interesting aspects of human nature is our curiosity about the unknown. We enjoy discovering new things, experiencing unexpected situations, and occasionally stepping outside our everyday routines. In many cases, this curiosity encourages us to try something different.\n\nThe idea of luck has been part of human history for centuries. Different cultures have developed their own beliefs, symbols, and traditions associated with good fortune and chance. But why does this subject continue to fascinate people today?\n\nLet's explore some interesting psychological facts.",
    "sections": [
      {
        "subtitle": "1. People Are Attracted to the Unknown",
        "text": "The human brain naturally shows interest in situations where the outcome is not known in advance. Uncertainty can sometimes create curiosity and encourage us to pay closer attention to how events unfold.\n\nThis is one reason why surprises, new experiences, and unexpected events often attract more attention than familiar situations."
      },
      {
        "subtitle": "2. Anticipation Can Be Enjoyable on Its Own",
        "text": "Interestingly, people sometimes experience more positive emotions while waiting for something than when the actual event takes place.\n\nFor example, looking forward to a vacation, a birthday surprise, or a long-awaited meeting can create excitement before anything has even happened.\n\nIn psychology, this is connected to reward anticipation and motivation."
      },
      {
        "subtitle": "3. We Enjoy Small Challenges",
        "text": "Most people enjoy feeling capable of overcoming difficulties. Even small challenges can create interest and increase motivation.\n\nWhen someone tries a new activity, learns a skill, or participates in a competition, they get an opportunity to test their own abilities."
      },
      {
        "subtitle": "4. Stories of Success Stay in Our Memories",
        "text": "When we hear about someone's unexpected success, the story often stays in our memory for a long time.\n\nPositive and surprising events can make a stronger impression than ordinary everyday experiences.\n\nHowever, it is important to remember that someone else's success does not mean the same outcome will necessarily happen to us."
      },
      {
        "subtitle": "5. People Like Having the Freedom to Make Choices",
        "text": "The ability to choose plays an important role in human psychology.\n\nWhen people have several options and can independently decide which one to choose, they often become more interested in the process itself.\n\nA sense of independence can increase engagement and create a more positive experience."
      },
      {
        "subtitle": "6. New Experiences Make Life More Interesting",
        "text": "Visiting unfamiliar places, meeting new people, trying different activities, and changing everyday routines can help people experience life in a more exciting way.\n\nPsychologists often emphasize the importance of new experiences in developing personal interests and supporting personal growth."
      },
      {
        "subtitle": "7. Luck and Randomness Are Not Always the Same Thing",
        "text": "People often try to find patterns even in situations where outcomes are random.\n\nFor example, if an event has happened several times, someone might assume that the same thing will happen again. However, with random events, previous outcomes do not necessarily determine future results.\n\nThis is an interesting psychological phenomenon that shows how our brains try to make sense of the world around us."
      },
      {
        "subtitle": "Conclusion",
        "text": "The desire to test one's luck can be connected to several psychological factors, including curiosity, the search for new experiences, anticipation, motivation, and our attitude toward uncertainty.\n\nPeople are different: some prefer stability and predictability, while others enjoy exploring new possibilities."
      }
    ]
  },
  "images": {
    "cover": "/articles/why-we-test-our-luck/cover.webp",
    "sections": []
  }
}
  $article$,
  true,
  true
)
ON CONFLICT ("slug") DO NOTHING;
