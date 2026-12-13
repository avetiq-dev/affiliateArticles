INSERT INTO "Article" ("id", "slug", "categoryId", "content", "published", "showImages")
VALUES (
  'casino-facts-article',
  '10-amazing-facts-about-casinos',
  (SELECT "id" FROM "Category" WHERE "slug" = 'finance'),
  $article$
{
  "hy": {
    "title": "10 զարմանալի փաստ, որոնք գուցե չգիտեիք խաղատների մասին",
    "intro": "Խաղատների աշխարհը շատ ավելի հետաքրքիր է, քան կարող է թվալ առաջին հայացքից։ Շքեղ սրահները, գունավոր լույսերը, քարտային խաղերն ու ժամանակակից խաղային ավտոմատները միայն այս աշխարհի մի մասն են։ Դրանց հետևում թաքնված են հետաքրքիր պատմություններ, մաթեմատիկական սկզբունքներ և տեխնոլոգիաներ։\n\nԱյսօր կներկայացնենք 10 զարմանալի փաստ խաղատների մասին, որոնց մասին շատերը գուցե երբեք չեն լսել։",
    "sections": [
      {
        "subtitle": "1. Ռուլետկան ունի ավելի քան 300 տարվա պատմություն",
        "text": "Ռուլետկան աշխարհի ամենահայտնի խաղերից մեկն է։ Դրա պատմությունը սկսվում է 18-րդ դարի Ֆրանսիայից։ Ժամանակի ընթացքում խաղը տարածվեց Եվրոպայում և հետագայում դարձավ խաղատների ամենահայտնի խորհրդանիշներից մեկը։"
      },
      {
        "subtitle": "2. Խաղային ավտոմատները նախկինում ամբողջովին մեխանիկական էին",
        "text": "Առաջին հայտնի մեխանիկական խաղային ավտոմատներից մեկը ստեղծվել է 19-րդ դարի վերջին՝ Չարլզ Ֆեյի կողմից։ Այն ուներ երեք պտտվող գլան և պարզ մեխանիկական համակարգ։ Այսօր խաղային ավտոմատներն օգտագործում են ժամանակակից համակարգիչներ, գրաֆիկա և բարդ ծրագրային լուծումներ։"
      },
      {
        "subtitle": "3. Խաղային ավտոմատներն օգտագործում են պատահական թվերի գեներատոր",
        "text": "Ժամանակակից թվային խաղերում արդյունքները կարող են որոշվել պատահական թվերի գեներատորի՝ RNG-ի միջոցով։ Այս տեխնոլոգիան օգնում է ապահովել արդյունքների պատահականությունը։ Նախորդ պտույտի արդյունքը չի որոշում հաջորդ պտույտի արդյունքը։"
      },
      {
        "subtitle": "4. RTP-ն խաղերի կարևոր մաթեմատիկական ցուցանիշ է",
        "text": "RTP նշանակում է Return to Player։ Այն ցույց է տալիս, թե տեսականորեն խաղի ընթացքում խաղադրույքների ընդհանուր գումարի ինչ մասն է երկարաժամկետ հեռանկարում վերադարձվում խաղացողներին։\n\nՕրինակ՝ 96% RTP-ն չի նշանակում, որ յուրաքանչյուր խաղացող կստանա իր գումարի 96%-ը։ Այն երկարաժամկետ վիճակագրական ցուցանիշ է, ոչ թե անհատական շահույթի երաշխիք։"
      },
      {
        "subtitle": "5. Եվրոպական և ամերիկյան ռուլետկան տարբեր են",
        "text": "Եվրոպական ռուլետկան ունի 37 վանդակ՝ 1-ից 36 թվերով և մեկ զրոյով։ Ամերիկյան ռուլետկան ունի 38 վանդակ՝ ներառյալ մեկ լրացուցիչ՝ 00 վանդակը։\n\nԱյս փոքր տարբերությունը փոխում է խաղի մաթեմատիկական հավանականությունները։"
      },
      {
        "subtitle": "6. Խաղատների դիզայնը մանրակրկիտ մտածված է",
        "text": "Խաղատների ինտերիերում մեծ ուշադրություն է դարձվում լուսավորությանը, գույներին, ձայնային էֆեկտներին և տարածքի կազմակերպմանը։ Այս տարրերը ստեղծում են յուրահատուկ մթնոլորտ և ազդում այցելուների ընդհանուր տպավորության վրա։"
      },
      {
        "subtitle": "7. Պոկերում խաղացողները մրցում են միմյանց դեմ",
        "text": "Ի տարբերություն շատ այլ խաղատնային խաղերի՝ պոկերի որոշ հայտնի տարբերակներում խաղացողները մրցում են միմյանց դեմ, իսկ խաղատունը կարող է ստանալ միջնորդավճար՝ խաղի կազմակերպման համար։\n\nՍա պոկերը դարձնում է առանձնահատուկ խաղային ձևաչափ։"
      },
      {
        "subtitle": "8. Պրոգրեսիվ ջեքփոթները կարող են միավորել տարբեր խաղեր",
        "text": "Որոշ խաղային համակարգերում մի քանի ավտոմատներ միացված են ընդհանուր ջեքփոթի համակարգին։ Խաղադրույքների որոշակի մասը կարող է ավելացվել ընդհանուր մրցանակային ֆոնդին։\n\nԱյդ պատճառով պրոգրեսիվ ջեքփոթը կարող է ժամանակի ընթացքում մեծանալ։"
      },
      {
        "subtitle": "9. Ժամանակակից առցանց խաղատներն օգտագործում են բարդ տեխնոլոգիաներ",
        "text": "Առցանց խաղային հարթակները կարող են օգտագործել տվյալների կոդավորում, սերվերներ, անվտանգության համակարգեր և ավտոմատացված ծրագրային լուծումներ։\n\nԱյս տեխնոլոգիաները կարևոր են օգտատերերի տվյալների պաշտպանության և հարթակների աշխատանքի համար։"
      },
      {
        "subtitle": "10. Ոչ մի ռազմավարություն չի կարող երաշխավորել շահում",
        "text": "Սա ամենակարևոր փաստերից մեկն է։ Պատահականության վրա հիմնված խաղերում հնարավոր չէ վստահորեն կանխատեսել հաջորդ արդյունքը։ Նախորդ հաջողությունները չեն նշանակում, որ հաջորդ խաղում ևս հաջողություն կլինի։\n\nԱյդ պատճառով կարևոր է խաղերին վերաբերվել որպես ժամանցի, սահմանել ժամանակային և ֆինանսական սահմանափակումներ և երբեք չօգտագործել անհրաժեշտ գումարը։"
      },
      {
        "subtitle": "Եզրակացություն",
        "text": "Խաղատների աշխարհը միավորում է պատմությունը, տեխնոլոգիաները, մաթեմատիկան և ժամանցը։ Այս 10 փաստերը ցույց են տալիս, որ նույնիսկ ամենահայտնի խաղերի հետևում կան բազմաթիվ հետաքրքիր մանրամասներ։\n\nՍակայն կարևոր է հիշել, որ ցանկացած խաղ պետք է մնա զվարճանքի ձև, ոչ թե գումար վաստակելու միջոց։ Խաղացեք պատասխանատու կերպով և պահպանեք ձեր անձնական սահմանները։"
      }
    ]
  },
  "ru": {
    "title": "10 удивительных фактов о казино, о которых вы могли не знать",
    "intro": "Мир казино намного интереснее, чем может показаться на первый взгляд. Роскошные залы, яркие огни, карточные игры и современные игровые автоматы — это лишь небольшая часть целой индустрии. За всем этим стоят интересная история, математические принципы и современные технологии.\n\nСегодня мы собрали 10 удивительных фактов о казино, о которых многие, возможно, никогда не задумывались.",
    "sections": [
      {
        "subtitle": "1. Рулетка имеет более чем 300-летнюю историю",
        "text": "Рулетка — одна из самых известных игр в мире. Её история начинается во Франции XVIII века. Со временем игра распространилась по Европе и стала одним из главных символов казино."
      },
      {
        "subtitle": "2. Первые игровые автоматы были полностью механическими",
        "text": "Один из первых известных механических игровых автоматов был создан Чарльзом Феем в конце XIX века. У него было три вращающихся барабана и простой механический механизм.\n\nСовременные игровые автоматы совершенно другие: они используют компьютеры, цифровую графику и сложное программное обеспечение."
      },
      {
        "subtitle": "3. Игровые автоматы используют генератор случайных чисел",
        "text": "Современные цифровые игры могут использовать генератор случайных чисел (RNG). Эта технология помогает обеспечивать случайность результатов.\n\nПредыдущий результат не определяет следующий. Даже если несколько раз подряд выпал один и тот же символ, это не означает, что следующий результат будет другим."
      },
      {
        "subtitle": "4. RTP — важный математический показатель игровых автоматов",
        "text": "RTP расшифровывается как Return to Player. Этот показатель отражает теоретическую долю ставок, которая возвращается игрокам на длительном промежутке времени.\n\nНапример, RTP 96% не означает, что каждый игрок получит обратно 96% своих денег. Это статистический показатель, а не гарантия индивидуального выигрыша."
      },
      {
        "subtitle": "5. Европейская и американская рулетка отличаются",
        "text": "В европейской рулетке 37 секторов: числа от 1 до 36 и один ноль.\n\nВ американской рулетке 38 секторов, поскольку там есть дополнительный сектор с обозначением 00.\n\nЭто небольшое отличие меняет математические вероятности игры."
      },
      {
        "subtitle": "6. Дизайн казино продумывается до мелочей",
        "text": "При оформлении казино большое внимание уделяется освещению, цветам, звуковым эффектам и организации пространства.\n\nВсе эти элементы помогают создавать особую атмосферу и формируют общее впечатление посетителей."
      },
      {
        "subtitle": "7. В покере игроки соревнуются друг с другом",
        "text": "В отличие от многих других казино-игр, в популярных разновидностях покера участники соревнуются между собой.\n\nКазино при этом может получать комиссию за организацию игры. Именно поэтому покер имеет особый формат по сравнению с традиционными играми против заведения."
      },
      {
        "subtitle": "8. Прогрессивные джекпоты могут объединять несколько автоматов",
        "text": "Некоторые игровые системы объединяют несколько автоматов в одну сеть с общим призовым фондом.\n\nЧасть ставок может направляться на увеличение этого фонда. Поэтому прогрессивный джекпот способен со временем становиться всё больше."
      },
      {
        "subtitle": "9. Современные онлайн-казино используют сложные технологии",
        "text": "Онлайн-платформы могут использовать шифрование данных, серверные системы, инструменты безопасности и автоматизированное программное обеспечение.\n\nЭти технологии играют важную роль в защите пользовательских данных и обеспечении работы платформ."
      },
      {
        "subtitle": "10. Ни одна стратегия не гарантирует выигрыш",
        "text": "Это один из самых важных фактов. В играх, основанных на случайности, невозможно достоверно предсказать следующий результат.\n\nПредыдущие успехи не гарантируют повторения результата в будущем. Поэтому азартные игры следует воспринимать исключительно как развлечение, а не как способ заработка.\n\nВажно заранее устанавливать финансовые и временные ограничения и никогда не использовать деньги, необходимые для повседневной жизни."
      },
      {
        "subtitle": "Заключение",
        "text": "Мир казино объединяет историю, технологии, математику и развлечения. Эти десять фактов показывают, что даже за привычными играми скрывается множество интересных деталей.\n\nНо самое главное — помнить, что азартные игры должны оставаться развлечением. Играйте ответственно и соблюдайте личные ограничения."
      }
    ]
  },
  "en": {
    "title": "10 Amazing Facts About Casinos You Probably Didn't Know",
    "intro": "The world of casinos is much more fascinating than it might seem at first glance. Luxurious interiors, colorful lights, card games, and modern slot machines are only a small part of this industry. Behind them are fascinating stories, mathematical principles, and advanced technologies.\n\nToday, we're exploring 10 amazing facts about casinos that you may never have heard before.",
    "sections": [
      {
        "subtitle": "1. Roulette Has a History of More Than 300 Years",
        "text": "Roulette is one of the most recognizable games in the world. Its history dates back to 18th-century France. Over time, the game spread throughout Europe and eventually became one of the most recognizable symbols of casinos."
      },
      {
        "subtitle": "2. The First Slot Machines Were Entirely Mechanical",
        "text": "One of the earliest well-known mechanical slot machines was created by Charles Fey in the late 19th century.\n\nIt featured three spinning reels and a simple mechanical mechanism. Modern slot machines are completely different, using computers, digital graphics, and sophisticated software."
      },
      {
        "subtitle": "3. Slot Machines Use Random Number Generators",
        "text": "Modern digital games can use Random Number Generators, commonly known as RNGs.\n\nThis technology helps produce random game outcomes. Previous spins do not determine future results. Even if the same symbol appears several times, it does not mean that a different result is more likely on the next spin."
      },
      {
        "subtitle": "4. RTP Is an Important Mathematical Concept",
        "text": "RTP stands for Return to Player. It represents the theoretical percentage of total wagers returned to players over a very large number of plays.\n\nFor example, a game with 96% RTP does not mean that every individual player will receive 96% of their money back.\n\nIt is a long-term statistical measure, not a guarantee of personal winnings."
      },
      {
        "subtitle": "5. European and American Roulette Are Different",
        "text": "European roulette has 37 pockets: numbers 1 through 36 and a single zero.\n\nAmerican roulette has 38 pockets because it includes an additional double-zero pocket.\n\nThis small difference changes the mathematical probabilities of the game."
      },
      {
        "subtitle": "6. Casino Interior Design Is Carefully Planned",
        "text": "Casino interiors pay close attention to lighting, colors, sound effects, and spatial organization.\n\nThese elements help create a distinctive atmosphere and influence visitors' overall experience."
      },
      {
        "subtitle": "7. Poker Players Often Compete Against Each Other",
        "text": "Unlike many traditional casino games, popular poker formats involve players competing against one another rather than directly against the casino.\n\nThe casino may collect a fee for organizing the game. This makes poker structurally different from many other casino games."
      },
      {
        "subtitle": "8. Progressive Jackpots Can Connect Multiple Machines",
        "text": "Some gaming systems connect multiple machines to a shared jackpot pool.\n\nA portion of eligible wagers may contribute to the prize pool, allowing a progressive jackpot to grow over time.\n\nThis is one reason why progressive jackpots can sometimes become very large."
      },
      {
        "subtitle": "9. Modern Online Casinos Rely on Advanced Technology",
        "text": "Online gaming platforms can use data encryption, server infrastructure, security systems, and automated software.\n\nThese technologies play an important role in protecting user information and maintaining platform operations."
      },
      {
        "subtitle": "10. No Strategy Can Guarantee a Win",
        "text": "This is perhaps the most important fact of all.\n\nIn games based on chance, future outcomes cannot be reliably predicted. Previous successful results do not guarantee future success.\n\nThat is why gambling should always be treated as entertainment rather than a way to make money.\n\nSetting financial and time limits is important, and essential living expenses should never be used for gambling."
      },
      {
        "subtitle": "Conclusion",
        "text": "The world of casinos combines history, technology, mathematics, and entertainment. These ten facts demonstrate that even familiar games have fascinating stories and interesting details behind them.\n\nHowever, it is important to remember that gambling should remain a form of entertainment, not a source of income. Always play responsibly and respect your personal limits."
      }
    ]
  },
  "images": {
    "cover": "/articles/casino-facts/cover.svg",
    "sections": [
      "/articles/casino-facts/roulette-history.svg",
      "/articles/casino-facts/mechanical-slots.svg",
      "/articles/casino-facts/randomness.svg",
      "/articles/casino-facts/return-to-player.svg",
      "/articles/casino-facts/roulette-variants.svg",
      "/articles/casino-facts/interior.svg",
      "/articles/casino-facts/poker.svg",
      "/articles/casino-facts/shared-pool.svg",
      "/articles/casino-facts/online-security.svg",
      "/articles/casino-facts/limits.svg",
      "/articles/casino-facts/conclusion.svg"
    ]
  }
}
  $article$,
  true,
  true
)
ON CONFLICT ("slug") DO NOTHING;
