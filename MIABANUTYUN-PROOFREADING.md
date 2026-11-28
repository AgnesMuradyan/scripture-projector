# Miabanutyun Armenian proofreading report

Scanned all 66 source books (1,189 chapters and 31,090 verses). Applied 467 corrections in 48 books. The table gives the verse, source file and line, and changed fragment for each correction. The symbol `␠` marks a leading or trailing space, and `U+0060` denotes the ASCII grave accent.

| Correction | Count |
| --- | ---: |
| Armenian characters | 58 |
| Punctuation spacing | 37 |
| Spelling | 5 |
| Word spacing | 367 |

The audit used corpus-wide character and spacing checks, word-frequency comparisons, and the hyspell Armenian dictionary to identify candidates for review. [Hyspell](https://github.com/martakert/hyspell)

Biblical names, older Armenian forms, and translation choices were treated as part of the edition. This was a targeted proofreading pass, and ambiguous readings and possible real-word errors still need comparison with an authoritative copy of the same edition.

The build still reports its existing source notes for nine verse-number gaps and the repeated heading in Book 25. The app displays Book 25 as Ողբ Երեմիայի. See [build validation](resources/bibles/validation.json).

| Verse | Source | Correction | Before | After |
| --- | --- | --- | --- | --- |
| Ծննդոց 2:9 | [Book1.html](resources/source/miabanutyun/Book1.html) · 46 | Word spacing | `պտուղներովբոլոր` | `պտուղներով բոլոր` |
| Ծննդոց 2:23 | [Book1.html](resources/source/miabanutyun/Book1.html) · 60 | Word spacing | `իրտղամարդուց` | `իր տղամարդուց` |
| Ծննդոց 13:1 | [Book1.html](resources/source/miabanutyun/Book1.html) · 337 | Word spacing | `Քանանիհարավային` | `Քանանի հարավային` |
| Ծննդոց 15:13 | [Book1.html](resources/source/miabanutyun/Book1.html) · 393 | Word spacing | `այնտեղչորս` | `այնտեղ չորս` |
| Ծննդոց 17:13 | [Book1.html](resources/source/miabanutyun/Book1.html) · 432 | Word spacing | `հավիտենականուխտ` | `հավիտենական ուխտ` |
| Ծննդոց 18:18 | [Book1.html](resources/source/miabanutyun/Book1.html) · 465 | Word spacing | `էլինելու` | `է լինելու` |
| Ծննդոց 18:21 | [Book1.html](resources/source/miabanutyun/Book1.html) · 468 | Armenian characters | `U+0060` | `՝` |
| Ծննդոց 18:24 | [Book1.html](resources/source/miabanutyun/Book1.html) · 471 | Armenian characters | `U+0060` | `՝` |
| Ծննդոց 21:3 | [Book1.html](resources/source/miabanutyun/Book1.html) · 542 | Word spacing | `անունըԻսահակ` | `անունը Իսահակ` |
| Ծննդոց 24:24 | [Book1.html](resources/source/miabanutyun/Book1.html) · 644 | Word spacing | `որդիԲաթուելի` | `որդի Բաթուելի` |
| Ծննդոց 24:52 | [Book1.html](resources/source/miabanutyun/Book1.html) · 672 | Punctuation spacing | `վ՝` | `վ՝␠` |
| Ծննդոց 25:14 | [Book1.html](resources/source/miabanutyun/Book1.html) · 702 | Punctuation spacing | `ե,` | `ե,␠` |
| Ծննդոց 27:41 | [Book1.html](resources/source/miabanutyun/Book1.html) · 800 | Word spacing | `Եսավնատեց` | `Եսավն ատեց` |
| Ծննդոց 32:11 | [Book1.html](resources/source/miabanutyun/Book1.html) · 976 | Word spacing | `ումորը` | `ու մորը` |
| Ծննդոց 33:15 | [Book1.html](resources/source/miabanutyun/Book1.html) · 1013 | Punctuation spacing | `է.` | `է.␠` |
| Ծննդոց 37:27 | [Book1.html](resources/source/miabanutyun/Book1.html) · 1152 | Word spacing | `ումեր` | `ու մեր` |
| Ծննդոց 39:8 | [Book1.html](resources/source/miabanutyun/Book1.html) · 1201 | Word spacing | `մոտինչ` | `մոտ ինչ` |
| Ծննդոց 43:29 | [Book1.html](resources/source/miabanutyun/Book1.html) · 1367 | Word spacing | `տեսավիր` | `տեսավ իր` |
| Ծննդոց 44:20 | [Book1.html](resources/source/miabanutyun/Book1.html) · 1393 | Word spacing | `իրծերության` | `իր ծերության` |
| Ելից 4:22 | [Book2.html](resources/source/miabanutyun/Book2.html) · 99 | Punctuation spacing | `ը.` | `ը.␠` |
| Ելից 6:12 | [Book2.html](resources/source/miabanutyun/Book2.html) · 145 | Word spacing | `որդիներնինձ` | `որդիներն ինձ` |
| Ելից 7:10 | [Book2.html](resources/source/miabanutyun/Book2.html) · 174 | Word spacing | `այնվիշապ` | `այն վիշապ` |
| Ելից 8:20 | [Book2.html](resources/source/miabanutyun/Book2.html) · 210 | Armenian characters | `U+0060` | `՝` |
| Ելից 8:24 | [Book2.html](resources/source/miabanutyun/Book2.html) · 214 | Word spacing | `վրաշատ` | `վրա շատ` |
| Ելից 10:7 | [Book2.html](resources/source/miabanutyun/Book2.html) · 266 | Word spacing | `մարդըմեզ` | `մարդը մեզ` |
| Ելից 10:8 | [Book2.html](resources/source/miabanutyun/Book2.html) · 267 | Word spacing | `բայցովքե՞ր` | `բայց ովքե՞ր` |
| Ելից 14:20 | [Book2.html](resources/source/miabanutyun/Book2.html) · 395 | Word spacing | `եգիպտացիներինամպ` | `եգիպտացիներին ամպ` |
| Ելից 15:13 | [Book2.html](resources/source/miabanutyun/Book2.html) · 420 | Word spacing | `նրանցՔո` | `նրանց Քո` |
| Ելից 18:19 | [Book2.html](resources/source/miabanutyun/Book2.html) · 508 | Punctuation spacing | `ի։` | `ի։␠` |
| Ելից 18:21 | [Book2.html](resources/source/miabanutyun/Book2.html) · 510 | Word spacing | `ուագահությունը` | `ու ագահությունը` |
| Ելից 19:4 | [Book2.html](resources/source/miabanutyun/Book2.html) · 521 | Word spacing | `ինչպեսձեզ` | `ինչպես ձեզ` |
| Ելից 20:6 | [Book2.html](resources/source/miabanutyun/Book2.html) · 549 | Word spacing | `Եվկողորմեմ` | `Եվ կողորմեմ` |
| Ելից 21:1 | [Book2.html](resources/source/miabanutyun/Book2.html) · 571 | Word spacing | `առջևդնելու` | `առջև դնելու` |
| Ելից 21:1 | [Book2.html](resources/source/miabanutyun/Book2.html) · 571 | Word spacing | `դատաստաններըսրանք` | `դատաստանները սրանք` |
| Ելից 26:37 | [Book2.html](resources/source/miabanutyun/Book2.html) · 770 | Word spacing | `փայտիցհինգ` | `փայտից հինգ` |
| Ելից 27:12 | [Book2.html](resources/source/miabanutyun/Book2.html) · 783 | Spelling | `նորանց` | `նրանց` |
| Ելից 29:43 | [Book2.html](resources/source/miabanutyun/Book2.html) · 880 | Word spacing | `խորանըԻմ` | `խորանը Իմ` |
| Ելից 30:23 | [Book2.html](resources/source/miabanutyun/Book2.html) · 907 | Word spacing | `սիկղանուշահոտ` | `սիկղ անուշահոտ` |
| Ելից 33:9 | [Book2.html](resources/source/miabanutyun/Book2.html) · 987 | Word spacing | `ՏերըՄովսեսի` | `Տերը Մովսեսի` |
| Ելից 34:16 | [Book2.html](resources/source/miabanutyun/Book2.html) · 1018 | Word spacing | `թենրանց` | `թե նրանց` |
| Ելից 35:26 | [Book2.html](resources/source/miabanutyun/Book2.html) · 1064 | Armenian characters | `h` | `հ` |
| Ելից 40:17 | [Book2.html](resources/source/miabanutyun/Book2.html) · 1236 | Punctuation spacing | `ը,` | `ը,␠` |
| Ղևտացոց 1:9 | [Book3.html](resources/source/miabanutyun/Book3.html) · 14 | Word spacing | `ուՏիրոջը` | `ու Տիրոջը` |
| Ղևտացոց 2:2 | [Book3.html](resources/source/miabanutyun/Book3.html) · 25 | Word spacing | `վերցնիդրանից` | `վերցնի դրանից` |
| Ղևտացոց 4:7 | [Book3.html](resources/source/miabanutyun/Book3.html) · 65 | Word spacing | `քիչքսի` | `քիչ քսի` |
| Ղևտացոց 4:7 | [Book3.html](resources/source/miabanutyun/Book3.html) · 65 | Word spacing | `մնացածամբողջ` | `մնացած ամբողջ` |
| Ղևտացոց 6:26 | [Book3.html](resources/source/miabanutyun/Book3.html) · 140 | Word spacing | `ուտվիսուրբ` | `ուտվի սուրբ` |
| Ղևտացոց 7:6 | [Book3.html](resources/source/miabanutyun/Book3.html) · 151 | Word spacing | `քանզիամենասուրբ` | `քանզի ամենասուրբ` |
| Ղևտացոց 7:24 | [Book3.html](resources/source/miabanutyun/Book3.html) · 169 | Word spacing | `Եվմեռած` | `Եվ մեռած` |
| Ղևտացոց 14:14 | [Book3.html](resources/source/miabanutyun/Book3.html) · 398 | Word spacing | `քսիմաքրվող` | `քսի մաքրվող` |
| Ղևտացոց 14:57 | [Book3.html](resources/source/miabanutyun/Book3.html) · 441 | Punctuation spacing | `ւ,` | `ւ,␠` |
| Ղևտացոց 16:3 | [Book3.html](resources/source/miabanutyun/Book3.html) · 479 | Word spacing | `բաներովմտնի` | `բաներով մտնի` |
| Ղևտացոց 16:17 | [Book3.html](resources/source/miabanutyun/Book3.html) · 493 | Punctuation spacing | `ի,` | `ի,␠` |
| Ղևտացոց 16:18 | [Book3.html](resources/source/miabanutyun/Book3.html) · 494 | Word spacing | `ունրա` | `ու նրա` |
| Ղևտացոց 18:30 | [Book3.html](resources/source/miabanutyun/Book3.html) · 558 | Word spacing | `ոչմեկը` | `ոչ մեկը` |
| Ղևտացոց 19:26 | [Book3.html](resources/source/miabanutyun/Book3.html) · 585 | Word spacing | `Միսըարյունով` | `Միսը արյունով` |
| Ղևտացոց 20:10 | [Book3.html](resources/source/miabanutyun/Book3.html) · 607 | Word spacing | `մեկուրիշ` | `մեկ ուրիշ` |
| Ղևտացոց 21:18 | [Book3.html](resources/source/miabanutyun/Book3.html) · 643 | Word spacing | `մեջավելորդ` | `մեջ ավելորդ` |
| Ղևտացոց 22:9 | [Book3.html](resources/source/miabanutyun/Book3.html) · 659 | Punctuation spacing | `ն,` | `ն,␠` |
| Ղևտացոց 22:13 | [Book3.html](resources/source/miabanutyun/Book3.html) · 663 | Word spacing | `ժամանակիր` | `ժամանակ իր` |
| Ղևտացոց 23:36 | [Book3.html](resources/source/miabanutyun/Book3.html) · 720 | Word spacing | `ևութերորդ` | `և ութերորդ` |
| Ղևտացոց 25:47 | [Book3.html](resources/source/miabanutyun/Book3.html) · 800 | Word spacing | `բնակվողքո` | `բնակվող քո` |
| Ղևտացոց 26:43 | [Book3.html](resources/source/miabanutyun/Book3.html) · 852 | Word spacing | `հիրավիայն` | `հիրավի այն` |
| Թվոց 1:1 | [Book4.html](resources/source/miabanutyun/Book4.html) · 6 | Word spacing | `խոսեցՍինայի` | `խոսեց Սինայի` |
| Թվոց 2:29 | [Book4.html](resources/source/miabanutyun/Book4.html) · 89 | Punctuation spacing | `և՝` | `և՝␠` |
| Թվոց 3:2 | [Book4.html](resources/source/miabanutyun/Book4.html) · 97 | Punctuation spacing | `ն.` | `ն.␠` |
| Թվոց 3:38 | [Book4.html](resources/source/miabanutyun/Book4.html) · 133 | Word spacing | `ումոտեցող` | `ու մոտեցող` |
| Թվոց 3:38 | [Book4.html](resources/source/miabanutyun/Book4.html) · 133 | Armenian characters | `U+0060` | `՝` |
| Թվոց 5:2 | [Book4.html](resources/source/miabanutyun/Book4.html) · 199 | Word spacing | `ամենբորոտի` | `ամեն բորոտի` |
| Թվոց 5:13 | [Book4.html](resources/source/miabanutyun/Book4.html) · 210 | Punctuation spacing | `ը,` | `ը,␠` |
| Թվոց 5:21 | [Book4.html](resources/source/miabanutyun/Book4.html) · 218 | Word spacing | `այնկնոջը` | `այն կնոջը` |
| Թվոց 6:2 | [Book4.html](resources/source/miabanutyun/Book4.html) · 231 | Word spacing | `կինիր` | `կին իր` |
| Թվոց 6:11 | [Book4.html](resources/source/miabanutyun/Book4.html) · 240 | Armenian characters | `U+0060` | `՝` |
| Թվոց 6:16 | [Book4.html](resources/source/miabanutyun/Book4.html) · 245 | Armenian characters | `U+0060` | `՝` |
| Թվոց 6:23 | [Book4.html](resources/source/miabanutyun/Book4.html) · 252 | Word spacing | `Այսպե՛սօրհնեք` | `Այսպե՛ս օրհնեք` |
| Թվոց 7:1 | [Book4.html](resources/source/miabanutyun/Book4.html) · 258 | Word spacing | `Մովսեսըվերջացրեց` | `Մովսեսը վերջացրեց` |
| Թվոց 7:84 | [Book4.html](resources/source/miabanutyun/Book4.html) · 341 | Word spacing | `նվիրվածընծաները` | `նվիրված ընծաները` |
| Թվոց 8:2 | [Book4.html](resources/source/miabanutyun/Book4.html) · 349 | Word spacing | `Երբճրագները` | `Երբ ճրագները` |
| Թվոց 9:2 | [Book4.html](resources/source/miabanutyun/Book4.html) · 376 | Word spacing | `որդիներըորոշված` | `որդիները որոշված` |
| Թվոց 9:22 | [Book4.html](resources/source/miabanutyun/Book4.html) · 396 | Word spacing | `որդիներըիջևան` | `որդիները իջևան` |
| Թվոց 10:2 | [Book4.html](resources/source/miabanutyun/Book4.html) · 400 | Word spacing | `որժողովը` | `որ ժողովը` |
| Թվոց 10:11 | [Book4.html](resources/source/miabanutyun/Book4.html) · 409 | Punctuation spacing | `ը,` | `ը,␠` |
| Թվոց 10:13 | [Book4.html](resources/source/miabanutyun/Book4.html) · 411 | Word spacing | `տրվածՏիրոջ` | `տրված Տիրոջ` |
| Թվոց 11:1 | [Book4.html](resources/source/miabanutyun/Book4.html) · 436 | Word spacing | `Եվժողովուրդը` | `Եվ ժողովուրդը` |
| Թվոց 11:26 | [Book4.html](resources/source/miabanutyun/Book4.html) · 461 | Word spacing | `բայցխորան` | `բայց խորան` |
| Թվոց 12:1 | [Book4.html](resources/source/miabanutyun/Book4.html) · 472 | Word spacing | `որովհետևնա` | `որովհետև նա` |
| Թվոց 12:6 | [Book4.html](resources/source/miabanutyun/Book4.html) · 477 | Word spacing | `կամերազի` | `կամ երազի` |
| Թվոց 13:1 | [Book4.html](resources/source/miabanutyun/Book4.html) · 488 | Word spacing | `ժողովուրդըԱսերովթից` | `ժողովուրդը Ասերովթից` |
| Թվոց 13:23 | [Book4.html](resources/source/miabanutyun/Book4.html) · 510 | Word spacing | `բնակվումԵնակի` | `բնակվում Ենակի` |
| Թվոց 16:2 | [Book4.html](resources/source/miabanutyun/Book4.html) · 612 | Punctuation spacing | `ց,` | `ց,␠` |
| Թվոց 16:3 | [Book4.html](resources/source/miabanutyun/Book4.html) · 613 | Word spacing | `ձերարածները` | `ձեր արածները` |
| Թվոց 16:7 | [Book4.html](resources/source/miabanutyun/Book4.html) · 617 | Word spacing | `ձերարածները` | `ձեր արածները` |
| Թվոց 16:42 | [Book4.html](resources/source/miabanutyun/Book4.html) · 652 | Word spacing | `ահաամպը` | `ահա ամպը` |
| Թվոց 17:2 | [Book4.html](resources/source/miabanutyun/Book4.html) · 663 | Punctuation spacing | `ց,` | `ց,␠` |
| Թվոց 17:4 | [Book4.html](resources/source/miabanutyun/Book4.html) · 665 | Punctuation spacing | `և,` | `և,␠` |
| Թվոց 19:2 | [Book4.html](resources/source/miabanutyun/Book4.html) · 710 | Armenian characters | `O` | `Օ` |
| Թվոց 20:18 | [Book4.html](resources/source/miabanutyun/Book4.html) · 749 | Punctuation spacing | `ն.` | `ն.␠` |
| Թվոց 21:2 | [Book4.html](resources/source/miabanutyun/Book4.html) · 763 | Word spacing | `ամբողջովինկկորցնեմ` | `ամբողջովին կկորցնեմ` |
| Թվոց 29:6 | [Book4.html](resources/source/miabanutyun/Book4.html) · 1043 | Punctuation spacing | `ք՝` | `ք՝␠` |
| Թվոց 29:11 | [Book4.html](resources/source/miabanutyun/Book4.html) · 1048 | Word spacing | `մատուցածմեղքի` | `մատուցած մեղքի` |
| Թվոց 29:11 | [Book4.html](resources/source/miabanutyun/Book4.html) · 1048 | Punctuation spacing | `ք՝` | `ք՝␠` |
| Թվոց 32:39 | [Book4.html](resources/source/miabanutyun/Book4.html) · 1189 | Word spacing | `ԵվՄանասյան` | `Եվ Մանասյան` |
| Թվոց 34:2 | [Book4.html](resources/source/miabanutyun/Book4.html) · 1252 | Word spacing | `դուքՔանանի` | `դուք Քանանի` |
| Երկրորդ Օրինաց 2:8 | [Book5.html](resources/source/miabanutyun/Book5.html) · 60 | Word spacing | `այնտեղիցշրջվելով` | `այնտեղից շրջվելով` |
| Երկրորդ Օրինաց 2:24 | [Book5.html](resources/source/miabanutyun/Book5.html) · 76 | Word spacing | `այնժառանգել` | `այն ժառանգել` |
| Երկրորդ Օրինաց 3:18 | [Book5.html](resources/source/miabanutyun/Book5.html) · 108 | Word spacing | `ուստիդուք` | `ուստի դուք` |
| Երկրորդ Օրինաց 3:21 | [Book5.html](resources/source/miabanutyun/Book5.html) · 111 | Word spacing | `էլանելու` | `էլ անելու` |
| Երկրորդ Օրինաց 4:7 | [Book5.html](resources/source/miabanutyun/Book5.html) · 127 | Word spacing | `մոտէ` | `մոտ է` |
| Երկրորդ Օրինաց 4:15 | [Book5.html](resources/source/miabanutyun/Book5.html) · 135 | Word spacing | `վրակրակի` | `վրա կրակի` |
| Երկրորդ Օրինաց 4:17 | [Book5.html](resources/source/miabanutyun/Book5.html) · 137 | Word spacing | `կամօդի` | `կամ օդի` |
| Երկրորդ Օրինաց 4:19 | [Book5.html](resources/source/miabanutyun/Book5.html) · 139 | Word spacing | `ուերկնքի` | `ու երկնքի` |
| Երկրորդ Օրինաց 5:14 | [Book5.html](resources/source/miabanutyun/Book5.html) · 184 | Word spacing | `օրըոչ` | `օրը ոչ` |
| Երկրորդ Օրինաց 5:24 | [Book5.html](resources/source/miabanutyun/Book5.html) · 194 | Word spacing | `մարդըողջ` | `մարդը ողջ` |
| Երկրորդ Օրինաց 6:3 | [Book5.html](resources/source/miabanutyun/Book5.html) · 207 | Word spacing | `դրանքկատարելու` | `դրանք կատարելու` |
| Երկրորդ Օրինաց 7:6 | [Book5.html](resources/source/miabanutyun/Book5.html) · 236 | Word spacing | `ևքո` | `և քո` |
| Երկրորդ Օրինաց 7:18 | [Book5.html](resources/source/miabanutyun/Book5.html) · 248 | Word spacing | `այլմիշտ` | `այլ միշտ` |
| Երկրորդ Օրինաց 7:23 | [Book5.html](resources/source/miabanutyun/Book5.html) · 253 | Word spacing | `բոլորըբնաջինջ` | `բոլորը բնաջինջ` |
| Երկրորդ Օրինաց 9:10 | [Book5.html](resources/source/miabanutyun/Book5.html) · 288 | Word spacing | `էինբոլոր` | `էին բոլոր` |
| Երկրորդ Օրինաց 12:15 | [Book5.html](resources/source/miabanutyun/Book5.html) · 379 | Word spacing | `եղջերուուտելու` | `եղջերու ուտելու` |
| Երկրորդ Օրինաց 16:9 | [Book5.html](resources/source/miabanutyun/Book5.html) · 479 | Word spacing | `այսյոթ` | `այս յոթ` |
| Երկրորդ Օրինաց 16:16 | [Book5.html](resources/source/miabanutyun/Book5.html) · 486 | Word spacing | `մեկըՏիրոջ` | `մեկը Տիրոջ` |
| Երկրորդ Օրինաց 17:14 | [Book5.html](resources/source/miabanutyun/Book5.html) · 507 | Punctuation spacing | `ս՝` | `ս՝␠` |
| Երկրորդ Օրինաց 18:16 | [Book5.html](resources/source/miabanutyun/Book5.html) · 530 | Word spacing | `վրաժողովի` | `վրա ժողովի` |
| Երկրորդ Օրինաց 20:15 | [Book5.html](resources/source/miabanutyun/Book5.html) · 574 | Word spacing | `Ահաայսպես` | `Ահա այսպես` |
| Երկրորդ Օրինաց 21:2 | [Book5.html](resources/source/miabanutyun/Book5.html) · 582 | Word spacing | `տեղիցմինչև` | `տեղից մինչև` |
| Երկրորդ Օրինաց 22:8 | [Book5.html](resources/source/miabanutyun/Book5.html) · 612 | Word spacing | `կողմըշրջանակ` | `կողմը շրջանակ` |
| Երկրորդ Օրինաց 22:17 | [Book5.html](resources/source/miabanutyun/Book5.html) · 621 | Word spacing | `վրազրպարտության` | `վրա զրպարտության` |
| Երկրորդ Օրինաց 23:4 | [Book5.html](resources/source/miabanutyun/Book5.html) · 639 | Word spacing | `քաղաքիցԲեովրի` | `քաղաքից Բեովրի` |
| Երկրորդ Օրինաց 23:16 | [Book5.html](resources/source/miabanutyun/Book5.html) · 651 | Word spacing | `ևնրան` | `և նրան` |
| Երկրորդ Օրինաց 24:6 | [Book5.html](resources/source/miabanutyun/Book5.html) · 667 | Word spacing | `ընկերոջկյանքն` | `ընկերոջ կյանքն` |
| Երկրորդ Օրինաց 24:13 | [Book5.html](resources/source/miabanutyun/Book5.html) · 674 | Word spacing | `բանըքեզ` | `բանը քեզ` |
| Երկրորդ Օրինաց 26:12 | [Book5.html](resources/source/miabanutyun/Book5.html) · 716 | Word spacing | `նրանքէլքո` | `նրանք էլ քո` |
| Երկրորդ Օրինաց 29:23 | [Book5.html](resources/source/miabanutyun/Book5.html) · 843 | Word spacing | `թեայն` | `թե այն` |
| Երկրորդ Օրինաց 29:25 | [Book5.html](resources/source/miabanutyun/Book5.html) · 845 | Word spacing | `նրանցկասեն` | `նրանց կասեն` |
| Երկրորդ Օրինաց 31:3 | [Book5.html](resources/source/miabanutyun/Book5.html) · 874 | Word spacing | `ուՏիրոջ` | `ու Տիրոջ` |
| Երկրորդ Օրինաց 31:11 | [Book5.html](resources/source/miabanutyun/Book5.html) · 882 | Word spacing | `ժամանակամբողջ` | `ժամանակ ամբողջ` |
| Երկրորդ Օրինաց 32:10 | [Book5.html](resources/source/miabanutyun/Book5.html) · 912 | Word spacing | `ՈւԻր` | `Ու Իր` |
| Երկրորդ Օրինաց 32:10 | [Book5.html](resources/source/miabanutyun/Book5.html) · 912 | Word spacing | `ուահագին` | `ու ահագին` |
| Երկրորդ Օրինաց 32:21 | [Book5.html](resources/source/miabanutyun/Book5.html) · 923 | Word spacing | `Ուիրենց` | `Ու իրենց` |
| Երկրորդ Օրինաց 32:29 | [Book5.html](resources/source/miabanutyun/Book5.html) · 931 | Word spacing | `Եվիրենց` | `Եվ իրենց` |
| Երկրորդ Օրինաց 32:43 | [Book5.html](resources/source/miabanutyun/Book5.html) · 945 | Word spacing | `ուժողովրդին` | `ու ժողովրդին` |
| Երկրորդ Օրինաց 33:16 | [Book5.html](resources/source/miabanutyun/Book5.html) · 971 | Word spacing | `ՍրանքՀովսեփի` | `Սրանք Հովսեփի` |
| Երկրորդ Օրինաց 33:27 | [Book5.html](resources/source/miabanutyun/Book5.html) · 982 | Word spacing | `քեզապավեն` | `քեզ ապավեն` |
| Երկրորդ Օրինաց 33:27 | [Book5.html](resources/source/miabanutyun/Book5.html) · 982 | Word spacing | `Նրանցկոտորի՛ր` | `Նրանց կոտորի՛ր` |
| Երկրորդ Օրինաց 33:29 | [Book5.html](resources/source/miabanutyun/Book5.html) · 984 | Word spacing | `Որովհետևքո` | `Որովհետև քո` |
| Երկրորդ Օրինաց 34:3 | [Book5.html](resources/source/miabanutyun/Book5.html) · 988 | Word spacing | `ևԱրմավենյաց` | `և Արմավենյաց` |
| Հեսու 3:15 | [Book6.html](resources/source/miabanutyun/Book6.html) · 64 | Word spacing | `ևտապանակը` | `և տապանակը` |
| Հեսու 4:6 | [Book6.html](resources/source/miabanutyun/Book6.html) · 73 | Word spacing | `ուերբ` | `ու երբ` |
| Հեսու 7:1 | [Book6.html](resources/source/miabanutyun/Book6.html) · 137 | Armenian characters | `h` | `հ` |
| Հեսու 9:27 | [Book6.html](resources/source/miabanutyun/Book6.html) · 226 | Word spacing | `որՏիրոջ` | `որ Տիրոջ` |
| Հեսու 12:7 | [Book6.html](resources/source/miabanutyun/Book6.html) · 302 | Word spacing | `երկրներըԻսրայելի` | `երկրները Իսրայելի` |
| Հեսու 12:8 | [Book6.html](resources/source/miabanutyun/Book6.html) · 303 | Word spacing | `բնակվողքետացիներին` | `բնակվող քետացիներին` |
| Հեսու 15:8 | [Book6.html](resources/source/miabanutyun/Book6.html) · 378 | Armenian characters | `U+0060` | `՝` |
| Հեսու 17:14 | [Book6.html](resources/source/miabanutyun/Book6.html) · 459 | Word spacing | `միայնմեկ` | `միայն մեկ` |
| Հեսու 21:13 | [Book6.html](resources/source/miabanutyun/Book6.html) · 568 | Word spacing | `որոշվածՔեբրոնն` | `որոշված Քեբրոնն` |
| Հեսու 21:21 | [Book6.html](resources/source/miabanutyun/Book6.html) · 576 | Word spacing | `որոշվածՍյուքեմը` | `որոշված Սյուքեմը` |
| Դատավորաց 3:14 | [Book7.html](resources/source/miabanutyun/Book7.html) · 80 | Word spacing | `տարիծառայություն` | `տարի ծառայություն` |
| Դատավորաց 4:7 | [Book7.html](resources/source/miabanutyun/Book7.html) · 105 | Word spacing | `զորքերիբազմությունը` | `զորքերի բազմությունը` |
| Դատավորաց 7:13 | [Book7.html](resources/source/miabanutyun/Book7.html) · 209 | Word spacing | `այնտեղգնալով` | `այնտեղ գնալով` |
| Դատավորաց 8:10 | [Book7.html](resources/source/miabanutyun/Book7.html) · 232 | Word spacing | `ուարևելքի` | `ու արևելքի` |
| Դատավորաց 10:11 | [Book7.html](resources/source/miabanutyun/Book7.html) · 327 | Word spacing | `ազատեցիեգիպտացիներից` | `ազատեցի եգիպտացիներից` |
| Դատավորաց 11:24 | [Book7.html](resources/source/miabanutyun/Book7.html) · 359 | Word spacing | `ազգերիերկիրն` | `ազգերի երկիրն` |
| Դատավորաց 12:1 | [Book7.html](resources/source/miabanutyun/Book7.html) · 377 | Word spacing | `էլքո` | `էլ քո` |
| Դատավորաց 13:5 | [Book7.html](resources/source/miabanutyun/Book7.html) · 397 | Word spacing | `մորարգանդից` | `մոր արգանդից` |
| Դատավորաց 14:2 | [Book7.html](resources/source/miabanutyun/Book7.html) · 420 | Word spacing | `տունըելավ` | `տունը ելավ` |
| Դատավորաց 16:4 | [Book7.html](resources/source/miabanutyun/Book7.html) · 464 | Word spacing | `բնակվողմի` | `բնակվող մի` |
| Դատավորաց 16:5 | [Book7.html](resources/source/miabanutyun/Book7.html) · 465 | Word spacing | `նրանիցհասկացի՛ր` | `նրանից հասկացի՛ր` |
| Դատավորաց 16:15 | [Book7.html](resources/source/miabanutyun/Book7.html) · 475 | Word spacing | `Դալիլաննրան` | `Դալիլան նրան` |
| Դատավորաց 17:3 | [Book7.html](resources/source/miabanutyun/Book7.html) · 495 | Word spacing | `կտորարծաթը` | `կտոր արծաթը` |
| Դատավորաց 17:7 | [Book7.html](resources/source/miabanutyun/Book7.html) · 499 | Word spacing | `ուՀուդայի` | `ու Հուդայի` |
| Դատավորաց 17:13 | [Book7.html](resources/source/miabanutyun/Book7.html) · 505 | Word spacing | `լավգիտեմ` | `լավ գիտեմ` |
| Դատավորաց 18:4 | [Book7.html](resources/source/miabanutyun/Book7.html) · 510 | Word spacing | `ևայսպես` | `և այսպես` |
| Դատավորաց 18:8 | [Book7.html](resources/source/miabanutyun/Book7.html) · 514 | Word spacing | `մարդիկՍարաա` | `մարդիկ Սարաա` |
| Դատավորաց 18:17 | [Book7.html](resources/source/miabanutyun/Book7.html) · 523 | Word spacing | `ևքանդակած` | `և քանդակած` |
| Դատավորաց 19:11 | [Book7.html](resources/source/miabanutyun/Book7.html) · 549 | Word spacing | `այսհեբուսացիների` | `այս հեբուսացիների` |
| Դատավորաց 19:18 | [Book7.html](resources/source/miabanutyun/Book7.html) · 556 | Word spacing | `հիմաՏիրոջ` | `հիմա Տիրոջ` |
| Դատավորաց 19:26 | [Book7.html](resources/source/miabanutyun/Book7.html) · 564 | Word spacing | `ումինչև` | `ու մինչև` |
| Դատավորաց 20:15 | [Book7.html](resources/source/miabanutyun/Book7.html) · 584 | Punctuation spacing | `ց՝` | `ց՝␠` |
| Դատավորաց 20:37 | [Book7.html](resources/source/miabanutyun/Book7.html) · 606 | Word spacing | `կողմըտարածվեցին` | `կողմը տարածվեցին` |
| Դատավորաց 20:45 | [Book7.html](resources/source/miabanutyun/Book7.html) · 614 | Word spacing | `մնացածներըդարձան` | `մնացածները դարձան` |
| Դատավորաց 21:7 | [Book7.html](resources/source/miabanutyun/Book7.html) · 625 | Punctuation spacing | `ք,` | `ք,␠` |
| Դատավորաց 21:19 | [Book7.html](resources/source/miabanutyun/Book7.html) · 637 | Punctuation spacing | `մ,` | `մ,␠` |
| Առաջին Թագավորաց 2:29 | [Book9.html](resources/source/miabanutyun/Book9.html) · 63 | Word spacing | `համարպատվիրած` | `համար պատվիրած` |
| Առաջին Թագավորաց 7:17 | [Book9.html](resources/source/miabanutyun/Book9.html) · 168 | Word spacing | `այնտեղիցՌամա` | `այնտեղից Ռամա` |
| Առաջին Թագավորաց 9:1 | [Book9.html](resources/source/miabanutyun/Book9.html) · 193 | Word spacing | `որդիներիցԿիս` | `որդիներից Կիս` |
| Առաջին Թագավորաց 11:7 | [Book9.html](resources/source/miabanutyun/Book9.html) · 255 | Word spacing | `բոլորըմեկ` | `բոլորը մեկ` |
| Առաջին Թագավորաց 11:8 | [Book9.html](resources/source/miabanutyun/Book9.html) · 256 | Word spacing | `ՍավուղըԲեզեկի` | `Սավուղը Բեզեկի` |
| Առաջին Թագավորաց 16:19 | [Book9.html](resources/source/miabanutyun/Book9.html) · 422 | Punctuation spacing | `ց.` | `ց.␠` |
| Առաջին Թագավորաց 17:32 | [Book9.html](resources/source/miabanutyun/Book9.html) · 459 | Punctuation spacing | `ց.` | `ց.␠` |
| Առաջին Թագավորաց 17:33 | [Book9.html](resources/source/miabanutyun/Book9.html) · 460 | Punctuation spacing | `ց.` | `ց.␠` |
| Առաջին Թագավորաց 17:37 | [Book9.html](resources/source/miabanutyun/Book9.html) · 464 | Punctuation spacing | `ց.` | `ց.␠` |
| Առաջին Թագավորաց 19:24 | [Book9.html](resources/source/miabanutyun/Book9.html) · 541 | Punctuation spacing | `ե՝` | `ե՝␠` |
| Առաջին Թագավորաց 20:13 | [Book9.html](resources/source/miabanutyun/Book9.html) · 555 | Word spacing | `ևդա` | `և դա` |
| Առաջին Թագավորաց 25:29 | [Book9.html](resources/source/miabanutyun/Book9.html) · 708 | Word spacing | `պեսպիտի` | `պես պիտի` |
| Երկրորդ Թագավորաց 1:21 | [Book10.html](resources/source/miabanutyun/Book10.html) · 26 | Word spacing | `թեյուղով` | `թե յուղով` |
| Երկրորդ Թագավորաց 3:3 | [Book10.html](resources/source/miabanutyun/Book10.html) · 69 | Word spacing | `ծնվածՔիլաբն` | `ծնված Քիլաբն` |
| Երկրորդ Թագավորաց 3:19 | [Book10.html](resources/source/miabanutyun/Book10.html) · 85 | Word spacing | `խոսքերըԲենիամինի` | `խոսքերը Բենիամինի` |
| Երկրորդ Թագավորաց 4:6 | [Book10.html](resources/source/miabanutyun/Book10.html) · 112 | Word spacing | `թեցորեն` | `թե ցորեն` |
| Երկրորդ Թագավորաց 6:10 | [Book10.html](resources/source/miabanutyun/Book10.html) · 155 | Word spacing | `դեպիգեթացի` | `դեպի գեթացի` |
| Երկրորդ Թագավորաց 11:13 | [Book10.html](resources/source/miabanutyun/Book10.html) · 265 | Word spacing | `Դավիթընրան` | `Դավիթը նրան` |
| Երկրորդ Թագավորաց 13:11 | [Book10.html](resources/source/miabanutyun/Book10.html) · 323 | Word spacing | `Ամնոնընրան` | `Ամնոնը նրան` |
| Երկրորդ Թագավորաց 16:1 | [Book10.html](resources/source/miabanutyun/Book10.html) · 425 | Armenian characters | `U+0060` | `՝` |
| Երկրորդ Թագավորաց 20:10 | [Book10.html](resources/source/miabanutyun/Book10.html) · 566 | Word spacing | `Հովաբըփորից` | `Հովաբը փորից` |
| Երկրորդ Թագավորաց 22:49 | [Book10.html](resources/source/miabanutyun/Book10.html) · 654 | Word spacing | `Ուբռնավոր` | `Ու բռնավոր` |
| Երրորդ Թագավորաց 4:13 | [Book11.html](resources/source/miabanutyun/Book11.html) · 147 | Armenian characters | `U+0060` | `՝` |
| Երրորդ Թագավորաց 6:1 | [Book11.html](resources/source/miabanutyun/Book11.html) · 189 | Word spacing | `նաՏիրոջ` | `նա Տիրոջ` |
| Երրորդ Թագավորաց 7:48 | [Book11.html](resources/source/miabanutyun/Book11.html) · 275 | Word spacing | `համարոսկե` | `համար ոսկե` |
| Երրորդ Թագավորաց 8:6 | [Book11.html](resources/source/miabanutyun/Book11.html) · 285 | Word spacing | `դրեցինիր` | `դրեցին իր` |
| Երրորդ Թագավորաց 8:6 | [Book11.html](resources/source/miabanutyun/Book11.html) · 285 | Word spacing | `ուքերովբեների` | `ու քերովբեների` |
| Երրորդ Թագավորաց 9:11 | [Book11.html](resources/source/miabanutyun/Book11.html) · 357 | Word spacing | `որՏյուրոսի` | `որ Տյուրոսի` |
| Երրորդ Թագավորաց 18:45 | [Book11.html](resources/source/miabanutyun/Book11.html) · 690 | Word spacing | `այսկողմ` | `այս կողմ` |
| Երրորդ Թագավորաց 18:45 | [Book11.html](resources/source/miabanutyun/Book11.html) · 690 | Word spacing | `այնկողմ` | `այն կողմ` |
| Երրորդ Թագավորաց 20:20 | [Book11.html](resources/source/miabanutyun/Book11.html) · 734 | Word spacing | `միքանի` | `մի քանի` |
| Երրորդ Թագավորաց 22:28 | [Book11.html](resources/source/miabanutyun/Book11.html) · 816 | Word spacing | `ուրեմնՏերն` | `ուրեմն Տերն` |
| Երրորդ Թագավորաց 22:40 | [Book11.html](resources/source/miabanutyun/Book11.html) · 828 | Armenian characters | `U+0060` | `՝` |
| Չորրորդ Թագավորաց 9:27 | [Book12.html](resources/source/miabanutyun/Book12.html) · 263 | Word spacing | `ՈքոզիանՄակեդդով` | `Ոքոզիան Մակեդդով` |
| Չորրորդ Թագավորաց 10:31 | [Book12.html](resources/source/miabanutyun/Book12.html) · 305 | Word spacing | `ուԻսրայելին` | `ու Իսրայելին` |
| Չորրորդ Թագավորաց 15:16 | [Book12.html](resources/source/miabanutyun/Book12.html) · 427 | Word spacing | `ուայնտեղ` | `ու այնտեղ` |
| Չորրորդ Թագավորաց 23:29 | [Book12.html](resources/source/miabanutyun/Book12.html) · 688 | Word spacing | `Հովսիայինտեսնելուն` | `Հովսիային տեսնելուն` |
| Առաջին Մնացորդաց 3:22 | [Book13.html](resources/source/miabanutyun/Book13.html) · 136 | Armenian characters | `U+0060` | `՝` |
| Առաջին Մնացորդաց 3:24 | [Book13.html](resources/source/miabanutyun/Book13.html) · 138 | Armenian characters | `U+0060` | `՝` |
| Առաջին Մնացորդաց 20:1 | [Book13.html](resources/source/miabanutyun/Book13.html) · 697 | Word spacing | `բոլորգնդերը` | `բոլոր գնդերը` |
| Առաջին Մնացորդաց 23:1 | [Book13.html](resources/source/miabanutyun/Book13.html) · 757 | Word spacing | `ևիր` | `և իր` |
| Առաջին Մնացորդաց 27:15 | [Book13.html](resources/source/miabanutyun/Book13.html) · 901 | Word spacing | `սերնդիցնետոփաթացի` | `սերնդից նետոփաթացի` |
| Առաջին Մնացորդաց 28:18 | [Book13.html](resources/source/miabanutyun/Book13.html) · 939 | Word spacing | `իրենցթևերը` | `իրենց թևերը` |
| Առաջին Մնացորդաց 29:2 | [Book13.html](resources/source/miabanutyun/Book13.html) · 945 | Word spacing | `ուեղնգնաքարեր` | `ու եղնգնաքարեր` |
| Երկրորդ Մնացորդաց 6:22 | [Book14.html](resources/source/miabanutyun/Book14.html) · 120 | Word spacing | `տալուհամար` | `տալու համար` |
| Երկրորդ Մնացորդաց 6:42 | [Book14.html](resources/source/miabanutyun/Book14.html) · 140 | Word spacing | `այլՔո` | `այլ Քո` |
| Երկրորդ Մնացորդաց 12:1 | [Book14.html](resources/source/miabanutyun/Book14.html) · 260 | Armenian characters | `O` | `Օ` |
| Երկրորդ Մնացորդաց 14:4 | [Book14.html](resources/source/miabanutyun/Book14.html) · 303 | Armenian characters | `O` | `Օ` |
| Երկրորդ Մնացորդաց 24:9 | [Book14.html](resources/source/miabanutyun/Book14.html) · 520 | Word spacing | `պատվիրածտուրքը` | `պատվիրած տուրքը` |
| Երկրորդ Մնացորդաց 24:16 | [Book14.html](resources/source/miabanutyun/Book14.html) · 527 | Word spacing | `հետթաղեցին` | `հետ թաղեցին` |
| Երկրորդ Մնացորդաց 24:24 | [Book14.html](resources/source/miabanutyun/Book14.html) · 535 | Word spacing | `ասորիներըԱստծո` | `ասորիները Աստծո` |
| Երկրորդ Մնացորդաց 25:19 | [Book14.html](resources/source/miabanutyun/Book14.html) · 558 | Punctuation spacing | `ր՝` | `ր՝␠` |
| Երկրորդ Մնացորդաց 26:2 | [Book14.html](resources/source/miabanutyun/Book14.html) · 570 | Word spacing | `մոտննջելուց` | `մոտ ննջելուց` |
| Երկրորդ Մնացորդաց 29:35 | [Book14.html](resources/source/miabanutyun/Book14.html) · 665 | Word spacing | `հեղելունվերներով` | `հեղելու նվերներով` |
| Երկրորդ Մնացորդաց 30:1 | [Book14.html](resources/source/miabanutyun/Book14.html) · 668 | Word spacing | `Հուդայինմարդ` | `Հուդային մարդ` |
| Երկրորդ Մնացորդաց 30:27 | [Book14.html](resources/source/miabanutyun/Book14.html) · 694 | Word spacing | `Աստծոսուրբ` | `Աստծո սուրբ` |
| Երկրորդ Մնացորդաց 32:32 | [Book14.html](resources/source/miabanutyun/Book14.html) · 749 | Word spacing | `ևՀուդայի` | `և Հուդայի` |
| Երկրորդ Մնացորդաց 33:13 | [Book14.html](resources/source/miabanutyun/Book14.html) · 764 | Word spacing | `Տերընրա` | `Տերը նրա` |
| Երկրորդ Մնացորդաց 34:14 | [Book14.html](resources/source/miabanutyun/Book14.html) · 791 | Word spacing | `տրվածՏիրոջ` | `տրված Տիրոջ` |
| Եզրաս 6:6 | [Book15.html](resources/source/miabanutyun/Book15.html) · 151 | Word spacing | `Եվհիմա` | `Եվ հիմա` |
| Եզրաս 10:11 | [Book15.html](resources/source/miabanutyun/Book15.html) · 262 | Word spacing | `առջևձեր` | `առջև ձեր` |
| Նեեմիա 3:26 | [Book16.html](resources/source/miabanutyun/Book16.html) · 64 | Word spacing | `որոնքՈփաղում` | `որոնք Ոփաղում` |
| Նեեմիա 4:13 | [Book16.html](resources/source/miabanutyun/Book16.html) · 84 | Word spacing | `ուբարձր` | `ու բարձր` |
| Նեեմիա 4:15 | [Book16.html](resources/source/miabanutyun/Book16.html) · 86 | Word spacing | `շինելուգործին` | `շինելու գործին` |
| Նեեմիա 11:35 | [Book16.html](resources/source/miabanutyun/Book16.html) · 342 | Word spacing | `ուԳեքարասիմում` | `ու Գեքարասիմում` |
| Նեեմիա 12:26 | [Book16.html](resources/source/miabanutyun/Book16.html) · 370 | Word spacing | `ուդպիրի` | `ու դպիրի` |
| Եսթեր 4:1 | [Book17.html](resources/source/miabanutyun/Book17.html) · 69 | Word spacing | `վրամոխիր` | `վրա մոխիր` |
| Եսթեր 6:9 | [Book17.html](resources/source/miabanutyun/Book17.html) · 110 | Word spacing | `անցնենու` | `անցնեն ու` |
| Եսթեր 7:1 | [Book17.html](resources/source/miabanutyun/Book17.html) · 117 | Word spacing | `մոտհրավերքի` | `մոտ հրավերքի` |
| Եսթեր 7:9 | [Book17.html](resources/source/miabanutyun/Book17.html) · 125 | Word spacing | `բարերարությունանող` | `բարերարություն անող` |
| Եսթեր 8:9 | [Book17.html](resources/source/miabanutyun/Book17.html) · 136 | Word spacing | `օրըթագավորի` | `օրը թագավորի` |
| Հոբ 1:11 | [Book18.html](resources/source/miabanutyun/Book18.html) · 16 | Word spacing | `Քեզկանպատվի` | `Քեզ կանպատվի` |
| Հոբ 1:18 | [Book18.html](resources/source/miabanutyun/Book18.html) · 23 | Word spacing | `երբտղաներդ` | `երբ տղաներդ` |
| Հոբ 6:21 | [Book18.html](resources/source/miabanutyun/Book18.html) · 139 | Word spacing | `համարանօգուտ` | `համար անօգուտ` |
| Հոբ 7:9 | [Book18.html](resources/source/miabanutyun/Book18.html) · 158 | Word spacing | `էլգերեզման` | `էլ գերեզման` |
| Հոբ 9:21 | [Book18.html](resources/source/miabanutyun/Book18.html) · 214 | Word spacing | `ցույցտամ` | `ցույց տամ` |
| Հոբ 14:4 | [Book18.html](resources/source/miabanutyun/Book18.html) · 332 | Word spacing | `չիկարող` | `չի կարող` |
| Հոբ 17:5 | [Book18.html](resources/source/miabanutyun/Book18.html) · 415 | Word spacing | `իրբարեկամներին` | `իր բարեկամներին` |
| Հոբ 21:17 | [Book18.html](resources/source/miabanutyun/Book18.html) · 526 | Word spacing | `ԱստվածԻր` | `Աստված Իր` |
| Հոբ 22:11 | [Book18.html](resources/source/miabanutyun/Book18.html) · 555 | Word spacing | `էքեզ` | `է քեզ` |
| Հոբ 23:8 | [Book18.html](resources/source/miabanutyun/Book18.html) · 583 | Word spacing | `Բայցահա` | `Բայց ահա` |
| Հոբ 24:2 | [Book18.html](resources/source/miabanutyun/Book18.html) · 595 | Word spacing | `Չարերըսահմանները` | `Չարերը սահմանները` |
| Հոբ 24:15 | [Book18.html](resources/source/miabanutyun/Book18.html) · 608 | Punctuation spacing | `␠՝` | `՝` |
| Հոբ 33:27 | [Book18.html](resources/source/miabanutyun/Book18.html) · 843 | Word spacing | `մեկնասի` | `մեկն ասի` |
| Հոբ 33:28 | [Book18.html](resources/source/miabanutyun/Book18.html) · 844 | Word spacing | `ժամանակնրա` | `ժամանակ նրա` |
| Հոբ 34:15 | [Book18.html](resources/source/miabanutyun/Book18.html) · 865 | Word spacing | `ժամանակբոլոր` | `ժամանակ բոլոր` |
| Հոբ 34:24 | [Book18.html](resources/source/miabanutyun/Book18.html) · 874 | Word spacing | `կերպովզորավորներին` | `կերպով զորավորներին` |
| Հոբ 36:13 | [Book18.html](resources/source/miabanutyun/Book18.html) · 917 | Word spacing | `վրաբարկություն` | `վրա բարկություն` |
| Հոբ 37:23 | [Book18.html](resources/source/miabanutyun/Book18.html) · 961 | Word spacing | `մեկի՛նզրկանք` | `մեկի՛ն զրկանք` |
| Հոբ 39:24 | [Book18.html](resources/source/miabanutyun/Book18.html) · 1029 | Word spacing | `պեսչի` | `պես չի` |
| Սաղմոսներ 4:3 | [Book19.html](resources/source/miabanutyun/Book19.html) · 37 | Word spacing | `մարդունորոշեց` | `մարդուն որոշեց` |
| Սաղմոսներ 14:4 | [Book19.html](resources/source/miabanutyun/Book19.html) · 162 | Word spacing | `պեսիմ` | `պես իմ` |
| Սաղմոսներ 19:4 | [Book19.html](resources/source/miabanutyun/Book19.html) · 255 | Word spacing | `Բայցնրանց` | `Բայց նրանց` |
| Սաղմոսներ 19:12 | [Book19.html](resources/source/miabanutyun/Book19.html) · 263 | Word spacing | `մեղքերիցինձ` | `մեղքերից ինձ` |
| Սաղմոսներ 25:7 | [Book19.html](resources/source/miabanutyun/Book19.html) · 347 | Word spacing | `այլՔո` | `այլ Քո` |
| Սաղմոսներ 25:12 | [Book19.html](resources/source/miabanutyun/Book19.html) · 352 | Word spacing | `ահանրան` | `ահա նրան` |
| Սաղմոսներ 30:5 | [Book19.html](resources/source/miabanutyun/Book19.html) · 418 | Word spacing | `բայցԻր` | `բայց Իր` |
| Սաղմոսներ 32:9 | [Book19.html](resources/source/miabanutyun/Book19.html) · 460 | Word spacing | `որոնքմիտք` | `որոնք միտք` |
| Սաղմոսներ 32:9 | [Book19.html](resources/source/miabanutyun/Book19.html) · 460 | Word spacing | `որոնցսանձով` | `որոնց սանձով` |
| Սաղմոսներ 33:12 | [Book19.html](resources/source/miabanutyun/Book19.html) · 475 | Word spacing | `որինԻր` | `որին Իր` |
| Սաղմոսներ 35:4 | [Book19.html](resources/source/miabanutyun/Book19.html) · 513 | Word spacing | `թողամաչեն` | `թող ամաչեն` |
| Սաղմոսներ 35:4 | [Book19.html](resources/source/miabanutyun/Book19.html) · 513 | Word spacing | `թողհետ` | `թող հետ` |
| Սաղմոսներ 35:23 | [Book19.html](resources/source/miabanutyun/Book19.html) · 532 | Punctuation spacing | `␠։` | `։` |
| Սաղմոսներ 38:18 | [Book19.html](resources/source/miabanutyun/Book19.html) · 610 | Word spacing | `ումեղքիս` | `ու մեղքիս` |
| Սաղմոսներ 42:6 | [Book19.html](resources/source/miabanutyun/Book19.html) · 667 | Word spacing | `ուՓոքր` | `ու Փոքր` |
| Սաղմոսներ 45:12 | [Book19.html](resources/source/miabanutyun/Book19.html) · 718 | Word spacing | `ուժողովրդի` | `ու ժողովրդի` |
| Սաղմոսներ 49:7 | [Book19.html](resources/source/miabanutyun/Book19.html) · 768 | Word spacing | `էլնրա` | `էլ նրա` |
| Սաղմոսներ 49:19 | [Book19.html](resources/source/miabanutyun/Book19.html) · 780 | Word spacing | `սակայնիր` | `սակայն իր` |
| Սաղմոսներ 50:21 | [Book19.html](resources/source/miabanutyun/Book19.html) · 803 | Word spacing | `բայցքեզ` | `բայց քեզ` |
| Սաղմոսներ 58:9 | [Book19.html](resources/source/miabanutyun/Book19.html) · 910 | Word spacing | `փշերըփոթորիկով` | `փշերը փոթորիկով` |
| Սաղմոսներ 62:3 | [Book19.html](resources/source/miabanutyun/Book19.html) · 956 | Word spacing | `նրանծռված` | `նրան ծռված` |
| Սաղմոսներ 74:1 | [Book19.html](resources/source/miabanutyun/Book19.html) · 1187 | Word spacing | `ուբարկությունդ` | `ու բարկությունդ` |
| Սաղմոսներ 78:30 | [Book19.html](resources/source/miabanutyun/Book19.html) · 1285 | Word spacing | `ևքանի` | `և քանի` |
| Սաղմոսներ 89:49 | [Book19.html](resources/source/miabanutyun/Book19.html) · 1528 | Word spacing | `որերդվեցիր` | `որ երդվեցիր` |
| Սաղմոսներ 102:13 | [Book19.html](resources/source/miabanutyun/Book19.html) · 1700 | Word spacing | `ուՍիոնին` | `ու Սիոնին` |
| Սաղմոսներ 103:12 | [Book19.html](resources/source/miabanutyun/Book19.html) · 1728 | Word spacing | `այնքանհեռացրեց` | `այնքան հեռացրեց` |
| Սաղմոսներ 104:15 | [Book19.html](resources/source/miabanutyun/Book19.html) · 1753 | Word spacing | `ևյուղ` | `և յուղ` |
| Սաղմոսներ 104:29 | [Book19.html](resources/source/miabanutyun/Book19.html) · 1767 | Word spacing | `երբնրանց` | `երբ նրանց` |
| Սաղմոսներ 105:17 | [Book19.html](resources/source/miabanutyun/Book19.html) · 1791 | Word spacing | `ործառայության` | `որ ծառայության` |
| Սաղմոսներ 105:26 | [Book19.html](resources/source/miabanutyun/Book19.html) · 1800 | Word spacing | `ևԻր` | `և Իր` |
| Սաղմոսներ 112:7 | [Book19.html](resources/source/miabanutyun/Book19.html) · 1985 | Word spacing | `ուՏիրոջն` | `ու Տիրոջն` |
| Սաղմոսներ 119:70 | [Book19.html](resources/source/miabanutyun/Book19.html) · 2150 | Word spacing | `բայցես` | `բայց ես` |
| Սաղմոսներ 119:91 | [Book19.html](resources/source/miabanutyun/Book19.html) · 2171 | Word spacing | `ՍրանքՔո` | `Սրանք Քո` |
| Սաղմոսներ 119:142 | [Book19.html](resources/source/miabanutyun/Book19.html) · 2222 | Spelling | `արդարություւն` | `արդարություն` |
| Սաղմոսներ 147:1 | [Book19.html](resources/source/miabanutyun/Book19.html) · 2562 | Word spacing | `ուվայելուչ` | `ու վայելուչ` |
| Սաղմոսներ 147:9 | [Book19.html](resources/source/miabanutyun/Book19.html) · 2570 | Word spacing | `ուագռավի` | `ու ագռավի` |
| Առակաց 7:21 | [Book20.html](resources/source/miabanutyun/Book20.html) · 207 | Word spacing | `Այսպեսիր` | `Այսպես իր` |
| Առակաց 31:4 | [Book20.html](resources/source/miabanutyun/Book20.html) · 923 | Punctuation spacing | `ն՝` | `ն՝␠` |
| Ժողովող 3:12 | [Book21.html](resources/source/miabanutyun/Book21.html) · 63 | Word spacing | `Սաեմ` | `Սա եմ` |
| Ժողովող 10:1 | [Book21.html](resources/source/miabanutyun/Book21.html) · 193 | Word spacing | `էլիմաստությամբ` | `էլ իմաստությամբ` |
| Ժողովող 12:14 | [Book21.html](resources/source/miabanutyun/Book21.html) · 238 | Armenian characters | `U+0060` | `՝` |
| Եսայի 1:13 | [Book23.html](resources/source/miabanutyun/Book23.html) · 18 | Word spacing | `Ինձունայն` | `Ինձ ունայն` |
| Եսայի 5:24 | [Book23.html](resources/source/miabanutyun/Book23.html) · 118 | Word spacing | `էլնրանց` | `էլ նրանց` |
| Եսայի 6:13 | [Book23.html](resources/source/miabanutyun/Book23.html) · 138 | Word spacing | `այնպեսսուրբ` | `այնպես սուրբ` |
| Եսայի 9:1 | [Book23.html](resources/source/miabanutyun/Book23.html) · 189 | Word spacing | `այնպեսխավար` | `այնպես խավար` |
| Եսայի 10:25 | [Book23.html](resources/source/miabanutyun/Book23.html) · 235 | Word spacing | `Իմբարկությունը` | `Իմ բարկությունը` |
| Եսայի 14:15 | [Book23.html](resources/source/miabanutyun/Book23.html) · 307 | Word spacing | `ահադժոխք` | `ահա դժոխք` |
| Եսայի 17:6 | [Book23.html](resources/source/miabanutyun/Book23.html) · 356 | Word spacing | `ողկույզպիտի` | `ողկույզ պիտի` |
| Եսայի 22:4 | [Book23.html](resources/source/miabanutyun/Book23.html) · 428 | Word spacing | `որդառնապես` | `որ դառնապես` |
| Եսայի 26:6 | [Book23.html](resources/source/miabanutyun/Book23.html) · 512 | Word spacing | `տրորիաղքատի` | `տրորի աղքատի` |
| Եսայի 27:8 | [Book23.html](resources/source/miabanutyun/Book23.html) · 536 | Word spacing | `թեևարևելյան` | `թեև արևելյան` |
| Եսայի 28:2 | [Book23.html](resources/source/miabanutyun/Book23.html) · 544 | Word spacing | `թշնամիկարկուտի` | `թշնամի կարկուտի` |
| Եսայի 28:25 | [Book23.html](resources/source/miabanutyun/Book23.html) · 567 | Armenian characters | `U+0060` | `՝` |
| Եսայի 29:21 | [Book23.html](resources/source/miabanutyun/Book23.html) · 593 | Word spacing | `քաղաքիմոտ` | `քաղաքի մոտ` |
| Եսայի 31:7 | [Book23.html](resources/source/miabanutyun/Book23.html) · 638 | Word spacing | `որպեսմեղք` | `որպես մեղք` |
| Եսայի 38:11 | [Book23.html](resources/source/miabanutyun/Book23.html) · 789 | Word spacing | `տեսնելուողջերի` | `տեսնելու ողջերի` |
| Եսայի 40:22 | [Book23.html](resources/source/miabanutyun/Book23.html) · 832 | Word spacing | `էերկինքը` | `է երկինքը` |
| Եսայի 40:23 | [Book23.html](resources/source/miabanutyun/Book23.html) · 833 | Word spacing | `էիշխաններին` | `է իշխաններին` |
| Եսայի 44:20 | [Book23.html](resources/source/miabanutyun/Book23.html) · 947 | Word spacing | `նրախաբված` | `նրա խաբված` |
| Եսայի 45:3 | [Book23.html](resources/source/miabanutyun/Book23.html) · 959 | Word spacing | `մեջծածկված` | `մեջ ծածկված` |
| Եսայի 46:9 | [Book23.html](resources/source/miabanutyun/Book23.html) · 991 | Word spacing | `Ինձնիցբացի` | `Ինձնից բացի` |
| Եսայի 49:6 | [Book23.html](resources/source/miabanutyun/Book23.html) · 1041 | Punctuation spacing | `մ.` | `մ.␠` |
| Եսայի 60:18 | [Book23.html](resources/source/miabanutyun/Book23.html) · 1249 | Punctuation spacing | `ը՝` | `ը՝␠` |
| Եսայի 61:3 | [Book23.html](resources/source/miabanutyun/Book23.html) · 1257 | Word spacing | `որնրանց` | `որ նրանց` |
| Եսայի 62:5 | [Book23.html](resources/source/miabanutyun/Book23.html) · 1271 | Word spacing | `այնպեսքո` | `այնպես քո` |
| Եսայի 62:12 | [Book23.html](resources/source/miabanutyun/Book23.html) · 1278 | Word spacing | `ուՉթողնված` | `ու Չթողնված` |
| Երեմիա 5:24 | [Book24.html](resources/source/miabanutyun/Book24.html) · 145 | Armenian characters | `U+0060` | `՝` |
| Երեմիա 5:27 | [Book24.html](resources/source/miabanutyun/Book24.html) · 148 | Spelling | `այյնպես` | `այնպես` |
| Երեմիա 6:27 | [Book24.html](resources/source/miabanutyun/Book24.html) · 180 | Word spacing | `ուբերդ` | `ու բերդ` |
| Երեմիա 10:2 | [Book24.html](resources/source/miabanutyun/Book24.html) · 271 | Spelling | `ասպես` | `այսպես` |
| Երեմիա 12:5 | [Book24.html](resources/source/miabanutyun/Book24.html) · 324 | Armenian characters | `h` | `հ` |
| Երեմիա 14:9 | [Book24.html](resources/source/miabanutyun/Book24.html) · 374 | Word spacing | `կամազատելու` | `կամ ազատելու` |
| Երեմիա 15:6 | [Book24.html](resources/source/miabanutyun/Book24.html) · 394 | Word spacing | `ուհետ` | `ու հետ` |
| Երեմիա 15:7 | [Book24.html](resources/source/miabanutyun/Book24.html) · 395 | Word spacing | `որովհետևնրանք` | `որովհետև նրանք` |
| Երեմիա 20:11 | [Book24.html](resources/source/miabanutyun/Book24.html) · 511 | Word spacing | `կրելուանարգանքը` | `կրելու անարգանքը` |
| Երեմիա 29:11 | [Book24.html](resources/source/miabanutyun/Book24.html) · 733 | Word spacing | `դրանքձեր` | `դրանք ձեր` |
| Երեմիա 32:18 | [Book24.html](resources/source/miabanutyun/Book24.html) · 839 | Word spacing | `ևՔո` | `և Քո` |
| Երեմիա 32:25 | [Book24.html](resources/source/miabanutyun/Book24.html) · 846 | Word spacing | `ահաքաղաքը` | `ահա քաղաքը` |
| Երեմիա 37:12 | [Book24.html](resources/source/miabanutyun/Book24.html) · 981 | Word spacing | `իրկալվածքի` | `իր կալվածքի` |
| Երեմիա 38:9 | [Book24.html](resources/source/miabanutyun/Book24.html) · 1000 | Word spacing | `սովածությունիցկմեռնի` | `սովածությունից կմեռնի` |
| Երեմիա 40:5 | [Book24.html](resources/source/miabanutyun/Book24.html) · 1044 | Word spacing | `կա՛մԲաբելոնի` | `կա՛մ Բաբելոնի` |
| Երեմիա 44:4 | [Book24.html](resources/source/miabanutyun/Book24.html) · 1116 | Punctuation spacing | `ի.` | `ի.␠` |
| Երեմիա 46:10 | [Book24.html](resources/source/miabanutyun/Book24.html) · 1159 | Word spacing | `գինովնա` | `գինով նա` |
| Երեմիա 46:13 | [Book24.html](resources/source/miabanutyun/Book24.html) · 1162 | Word spacing | `ուԵգիպտոսի` | `ու Եգիպտոսի` |
| Երեմիա 50:28 | [Book24.html](resources/source/miabanutyun/Book24.html) · 1302 | Word spacing | `գալիսէ` | `գալիս է` |
| Ողբ Երեմիայի 2:7 | [Book25.html](resources/source/miabanutyun/Book25.html) · 35 | Word spacing | `դրանքՏիրոջ` | `դրանք Տիրոջ` |
| Ողբ Երեմիայի 3:38 | [Book25.html](resources/source/miabanutyun/Book25.html) · 89 | Word spacing | `Մի՞թեբարիքներն` | `Մի՞թե բարիքներն` |
| Եզեկիել 1:12 | [Book26.html](resources/source/miabanutyun/Book26.html) · 17 | Word spacing | `ուհոգին` | `ու հոգին` |
| Եզեկիել 18:7 | [Book26.html](resources/source/miabanutyun/Book26.html) · 414 | Word spacing | `ևիր` | `և իր` |
| Եզեկիել 18:8 | [Book26.html](resources/source/miabanutyun/Book26.html) · 415 | Word spacing | `փողըվաշխով` | `փողը վաշխով` |
| Եզեկիել 18:10 | [Book26.html](resources/source/miabanutyun/Book26.html) · 417 | Word spacing | `ուարյունահեղ` | `ու արյունահեղ` |
| Եզեկիել 23:17 | [Book26.html](resources/source/miabanutyun/Book26.html) · 587 | Word spacing | `հետոնրա` | `հետո նրա` |
| Եզեկիել 23:20 | [Book26.html](resources/source/miabanutyun/Book26.html) · 590 | Word spacing | `զորությանպես` | `զորության պես` |
| Եզեկիել 25:17 | [Book26.html](resources/source/miabanutyun/Book26.html) · 665 | Word spacing | `Իմսրտմտության` | `Իմ սրտմտության` |
| Եզեկիել 28:14 | [Book26.html](resources/source/miabanutyun/Book26.html) · 739 | Word spacing | `ուծածկող` | `ու ծածկող` |
| Եզեկիել 29:5 | [Book26.html](resources/source/miabanutyun/Book26.html) · 757 | Word spacing | `ուչպիտի` | `ու չպիտի` |
| Եզեկիել 31:1 | [Book26.html](resources/source/miabanutyun/Book26.html) · 802 | Armenian characters | `U+0060` | `՝` |
| Եզեկիել 33:31 | [Book26.html](resources/source/miabanutyun/Book26.html) · 884 | Word spacing | `բայցնրանց` | `բայց նրանց` |
| Եզեկիել 35:9 | [Book26.html](resources/source/miabanutyun/Book26.html) · 928 | Word spacing | `այլևսչպիտի` | `այլևս չպիտի` |
| Եզեկիել 38:6 | [Book26.html](resources/source/miabanutyun/Book26.html) · 1009 | Word spacing | `նաևԳոմերին` | `նաև Գոմերին` |
| Եզեկիել 41:18 | [Book26.html](resources/source/miabanutyun/Book26.html) · 1125 | Word spacing | `վրաքերովբեներ` | `վրա քերովբեներ` |
| Եզեկիել 42:20 | [Book26.html](resources/source/miabanutyun/Book26.html) · 1154 | Word spacing | `ուպարիսպ` | `ու պարիսպ` |
| Եզեկիել 47:8 | [Book26.html](resources/source/miabanutyun/Book26.html) · 1274 | Armenian characters | `U+0060` | `՝` |
| Եզեկիել 48:28 | [Book26.html](resources/source/miabanutyun/Book26.html) · 1318 | Word spacing | `մինչևՎիճաբանության` | `մինչև Վիճաբանության` |
| Դանիել 5:26 | [Book27.html](resources/source/miabanutyun/Book27.html) · 172 | Punctuation spacing | `␠՝` | `՝` |
| Դանիել 6:24 | [Book27.html](resources/source/miabanutyun/Book27.html) · 202 | Word spacing | `ունրանց` | `ու նրանց` |
| Դանիել 8:16 | [Book27.html](resources/source/miabanutyun/Book27.html) · 252 | Spelling | `տեսլիքը` | `տեսիլքը` |
| Դանիել 11:33 | [Book27.html](resources/source/miabanutyun/Book27.html) · 347 | Word spacing | `այսբաներին` | `այս բաներին` |
| Օվսեե 3:1 | [Book28.html](resources/source/miabanutyun/Book28.html) · 42 | Word spacing | `իրբարեկամից` | `իր բարեկամից` |
| Օվսեե 6:5 | [Book28.html](resources/source/miabanutyun/Book28.html) · 88 | Word spacing | `նրանցկոտրեցի` | `նրանց կոտրեցի` |
| Օվսեե 6:9 | [Book28.html](resources/source/miabanutyun/Book28.html) · 92 | Word spacing | `այնպեսքահանաների` | `այնպես քահանաների` |
| Օվսեե 10:14 | [Book28.html](resources/source/miabanutyun/Book28.html) · 159 | Word spacing | `որտեղմայրն` | `որտեղ մայրն` |
| Հովել 2:20 | [Book29.html](resources/source/miabanutyun/Book29.html) · 46 | Word spacing | `զորքըձեր` | `զորքը ձեր` |
| Հովել 2:32 | [Book29.html](resources/source/miabanutyun/Book29.html) · 58 | Word spacing | `նաևայն` | `նաև այն` |
| Հովել 3:14 | [Book29.html](resources/source/miabanutyun/Book29.html) · 73 | Word spacing | `ժողովվումՎճռի` | `ժողովվում Վճռի` |
| Միքիա 6:5 | [Book33.html](resources/source/miabanutyun/Book33.html) · 84 | Word spacing | `եղավՍատիմից` | `եղավ Սատիմից` |
| Նաում 2:7 | [Book34.html](resources/source/miabanutyun/Book34.html) · 28 | Word spacing | `ուաղավնու` | `ու աղավնու` |
| Սոփոնիա 2:15 | [Book36.html](resources/source/miabanutyun/Book36.html) · 39 | Word spacing | `ուձեռքը` | `ու ձեռքը` |
| Անգե 2:17 | [Book37.html](resources/source/miabanutyun/Book37.html) · 38 | Word spacing | `ուձեր` | `ու ձեր` |
| Զաքարիա 6:7 | [Book38.html](resources/source/miabanutyun/Book38.html) · 86 | Word spacing | `ուերկրի` | `ու երկրի` |
| Զաքարիա 7:13 | [Book38.html](resources/source/miabanutyun/Book38.html) · 108 | Word spacing | `էլնրանք` | `էլ նրանք` |
| Զաքարիա 14:11 | [Book38.html](resources/source/miabanutyun/Book38.html) · 219 | Word spacing | `այնտեղայլևս` | `այնտեղ այլևս` |
| Մատթեոս 5:18 | [Book40.html](resources/source/miabanutyun/Book40.html) · 117 | Armenian characters | `O` | `Օ` |
| Մատթեոս 6:30 | [Book40.html](resources/source/miabanutyun/Book40.html) · 178 | Armenian characters | `¯` | `՜` |
| Մարկոս 11:3 | [Book41.html](resources/source/miabanutyun/Book41.html) · 442 | Armenian characters | `U+0060` | `՝` |
| Մարկոս 14:36 | [Book41.html](resources/source/miabanutyun/Book41.html) · 592 | Word spacing | `համարամեն` | `համար ամեն` |
| Ղուկաս 7:12 | [Book42.html](resources/source/miabanutyun/Book42.html) · 326 | Armenian characters | `U+0060` | `՝` |
| Ղուկաս 10:31 | [Book42.html](resources/source/miabanutyun/Book42.html) · 516 | Word spacing | `թողեցանցավ` | `թողեց անցավ` |
| Ղուկաս 11:41 | [Book42.html](resources/source/miabanutyun/Book42.html) · 569 | Word spacing | `էլմաքուր` | `էլ մաքուր` |
| Ղուկաս 14:5 | [Book42.html](resources/source/miabanutyun/Book42.html) · 684 | Word spacing | `որդինկամ` | `որդին կամ` |
| Ղուկաս 21:34 | [Book42.html](resources/source/miabanutyun/Book42.html) · 993 | Armenian characters | `h` | `հ` |
| Ղուկաս 23:56 | [Book42.html](resources/source/miabanutyun/Book42.html) · 1126 | Word spacing | `անուշահոտություններու` | `անուշահոտություններ ու` |
| Հովհաննես 1:41 | [Book43.html](resources/source/miabanutyun/Book43.html) · 46 | Armenian characters | `U+0060` | `՝` |
| Հովհաննես 7:40 | [Book43.html](resources/source/miabanutyun/Book43.html) · 335 | Word spacing | `այնՄարգարեն` | `այն Մարգարեն` |
| Հովհաննես 10:18 | [Book43.html](resources/source/miabanutyun/Book43.html) · 468 | Word spacing | `դնելուև` | `դնելու և` |
| Հովհաննես 13:13 | [Book43.html](resources/source/miabanutyun/Book43.html) · 615 | Word spacing | `հենցայդ` | `հենց այդ` |
| Հովհաննես 19:13 | [Book43.html](resources/source/miabanutyun/Book43.html) · 816 | Armenian characters | `U+0060` | `՝` |
| Հովհաննես 20:1 | [Book43.html](resources/source/miabanutyun/Book43.html) · 847 | Armenian characters | `U+0060` | `՝` |
| Հովհաննես 21:17 | [Book43.html](resources/source/miabanutyun/Book43.html) · 895 | Armenian characters | `U+0060` | `՝` |
| Գործք Առաքելոց 7:20 | [Book44.html](resources/source/miabanutyun/Book44.html) · 224 | Word spacing | `նագեղեցիկ` | `նա գեղեցիկ` |
| Գործք Առաքելոց 9:15 | [Book44.html](resources/source/miabanutyun/Book44.html) · 320 | Armenian characters | `U+0060` | `՝` |
| Գործք Առաքելոց 10:1 | [Book44.html](resources/source/miabanutyun/Book44.html) · 350 | Armenian characters | `U+0060` | `՝` |
| Գործք Առաքելոց 14:15 | [Book44.html](resources/source/miabanutyun/Book44.html) · 523 | Armenian characters | `U+0060` | `՝` |
| Գործք Առաքելոց 17:15 | [Book44.html](resources/source/miabanutyun/Book44.html) · 634 | Armenian characters | `U+0060` | `՝` |
| Գործք Առաքելոց 19:19 | [Book44.html](resources/source/miabanutyun/Book44.html) · 702 | Armenian characters | `U+0060` | `՝` |
| Գործք Առաքելոց 19:23 | [Book44.html](resources/source/miabanutyun/Book44.html) · 706 | Word spacing | `Տիրոջճանապարհի` | `Տիրոջ ճանապարհի` |
| Գործք Առաքելոց 21:28 | [Book44.html](resources/source/miabanutyun/Book44.html) · 791 | Armenian characters | `O` | `Օ` |
| Գործք Առաքելոց 23:29 | [Book44.html](resources/source/miabanutyun/Book44.html) · 864 | Armenian characters | `O` | `Օ` |
| Գործք Առաքելոց 26:11 | [Book44.html](resources/source/miabanutyun/Book44.html) · 938 | Armenian characters | `U+0060` | `՝` |
| Հռոմեացիներին 1:16 | [Book45.html](resources/source/miabanutyun/Book45.html) · 21 | Word spacing | `այնԱստծո` | `այն Աստծո` |
| Հռոմեացիներին 9:5 | [Book45.html](resources/source/miabanutyun/Book45.html) · 243 | Armenian characters | `U+0060` | `՝` |
| Հռոմեացիներին 9:20 | [Book45.html](resources/source/miabanutyun/Book45.html) · 258 | Armenian characters | `U+0060` | `՝` |
| Հռոմեացիներին 10:6 | [Book45.html](resources/source/miabanutyun/Book45.html) · 278 | Armenian characters | `U+0060` | `՝` |
| Հռոմեացիներին 10:7 | [Book45.html](resources/source/miabanutyun/Book45.html) · 279 | Armenian characters | `U+0060` | `՝` |
| Ա Կորնթացիներին 1:18 | [Book46.html](resources/source/miabanutyun/Book46.html) · 23 | Word spacing | `համարհիմարություն` | `համար հիմարություն` |
| Ա Կորնթացիներին 1:18 | [Book46.html](resources/source/miabanutyun/Book46.html) · 23 | Word spacing | `համարԱստծո` | `համար Աստծո` |
| Ա Կորնթացիներին 7:8 | [Book46.html](resources/source/miabanutyun/Book46.html) · 143 | Word spacing | `թելավ` | `թե լավ` |
| Ա Կորնթացիներին 7:34 | [Book46.html](resources/source/miabanutyun/Book46.html) · 169 | Word spacing | `էլկույսը` | `էլ կույսը` |
| Ա Կորնթացիներին 8:13 | [Book46.html](resources/source/miabanutyun/Book46.html) · 189 | Armenian characters | `h` | `հ` |
| Ա Կորնթացիներին 10:10 | [Book46.html](resources/source/miabanutyun/Book46.html) · 228 | Word spacing | `ձեռքովմեռան` | `ձեռքով մեռան` |
| Ա Կորնթացիներին 11:16 | [Book46.html](resources/source/miabanutyun/Book46.html) · 268 | Word spacing | `ևոչ` | `և ոչ` |
| Ա Կորնթացիներին 12:26 | [Book46.html](resources/source/miabanutyun/Book46.html) · 313 | Word spacing | `էլնրա` | `էլ նրա` |
| Ա Կորնթացիներին 14:37 | [Book46.html](resources/source/miabanutyun/Book46.html) · 370 | Word spacing | `Բայցեթե` | `Բայց եթե` |
| Ա Կորնթացիներին 15:24 | [Book46.html](resources/source/miabanutyun/Book46.html) · 398 | Armenian characters | `U+0060` | `՝` |
| Ա Կորնթացիներին 15:52 | [Book46.html](resources/source/miabanutyun/Book46.html) · 426 | Armenian characters | `h` | `հ` |
| Բ Կորնթացիներին 4:4 | [Book47.html](resources/source/miabanutyun/Book47.html) · 71 | Word spacing | `այդանհավատների` | `այդ անհավատների` |
| Բ Կորնթացիներին 7:6 | [Book47.html](resources/source/miabanutyun/Book47.html) · 133 | Word spacing | `Աստվածըմխիթարեց` | `Աստվածը մխիթարեց` |
| Բ Կորնթացիներին 8:4 | [Book47.html](resources/source/miabanutyun/Book47.html) · 148 | Word spacing | `ընդունենքսուրբերի` | `ընդունենք սուրբերի` |
| Բ Կորնթացիներին 8:13 | [Book47.html](resources/source/miabanutyun/Book47.html) · 157 | Punctuation spacing | `մ,` | `մ,␠` |
| Բ Կորնթացիներին 11:10 | [Book47.html](resources/source/miabanutyun/Book47.html) · 214 | Word spacing | `եմՔրիստոսի` | `եմ Քրիստոսի` |
| Կողոսացիներին 3:14 | [Book51.html](resources/source/miabanutyun/Book51.html) · 73 | Word spacing | `հագեքսե՛րը` | `հագեք սե՛րը` |
| Ա Թեսաղոնիկեցիներին 4:4 | [Book52.html](resources/source/miabanutyun/Book52.html) · 55 | Word spacing | `մարմինըպահել` | `մարմինը պահել` |
| Բ Թեսաղոնիկեցիներին 2:3 | [Book53.html](resources/source/miabanutyun/Book53.html) · 21 | Word spacing | `ապստամբությունըչգա` | `ապստամբությունը չգա` |
| Ա Տիմոթեոսին 2:5 | [Book54.html](resources/source/miabanutyun/Book54.html) · 31 | Word spacing | `կաև` | `կա և` |
| Եբրայեցիներին 8:6 | [Book58.html](resources/source/miabanutyun/Book58.html) · 147 | Word spacing | `Հիսուսըգերազանց` | `Հիսուսը գերազանց` |
| Եբրայեցիներին 9:6 | [Book58.html](resources/source/miabanutyun/Book58.html) · 161 | Word spacing | `ևքահանաներն` | `և քահանաներն` |
| Եբրայեցիներին 9:7 | [Book58.html](resources/source/miabanutyun/Book58.html) · 162 | Word spacing | `Բայցերկրորդի` | `Բայց երկրորդի` |
| Եբրայեցիներին 10:1 | [Book58.html](resources/source/miabanutyun/Book58.html) · 185 | Word spacing | `այնբաների` | `այն բաների` |
| Ա Պետրոս 1:14 | [Book60.html](resources/source/miabanutyun/Book60.html) · 19 | Word spacing | `եղողցանկությունների` | `եղող ցանկությունների` |
| Ա Պետրոս 2:11 | [Book60.html](resources/source/miabanutyun/Book60.html) · 42 | Word spacing | `ձեզինչպես` | `ձեզ ինչպես` |
| Բ Հովհաննես 1:3 | [Book63.html](resources/source/miabanutyun/Book63.html) · 8 | Armenian characters | `¯` | `՜` |
| Բ Հովհաննես 1:3 | [Book63.html](resources/source/miabanutyun/Book63.html) · 8 | Armenian characters | `¯` | `՜` |
| Հայտնություն 2:20 | [Book66.html](resources/source/miabanutyun/Book66.html) · 46 | Word spacing | `նրանքպոռնկության` | `նրանք պոռնկության` |
| Հայտնություն 3:18 | [Book66.html](resources/source/miabanutyun/Book66.html) · 74 | Word spacing | `որԻնձնից` | `որ Ինձնից` |
| Հայտնություն 7:12 | [Book66.html](resources/source/miabanutyun/Book66.html) · 136 | Armenian characters | `¯` | `՜` |
| Հայտնություն 7:12 | [Book66.html](resources/source/miabanutyun/Book66.html) · 136 | Armenian characters | `¯` | `՜` |
| Հայտնություն 7:12 | [Book66.html](resources/source/miabanutyun/Book66.html) · 136 | Armenian characters | `¯` | `՜` |
| Հայտնություն 7:12 | [Book66.html](resources/source/miabanutyun/Book66.html) · 136 | Armenian characters | `¯` | `՜` |
| Հայտնություն 7:12 | [Book66.html](resources/source/miabanutyun/Book66.html) · 136 | Armenian characters | `¯` | `՜` |
| Հայտնություն 7:12 | [Book66.html](resources/source/miabanutyun/Book66.html) · 136 | Armenian characters | `¯` | `՜` |
| Հայտնություն 7:12 | [Book66.html](resources/source/miabanutyun/Book66.html) · 136 | Armenian characters | `¯` | `՜` |
| Հայտնություն 11:7 | [Book66.html](resources/source/miabanutyun/Book66.html) · 197 | Word spacing | `ժամանականդունդից` | `ժամանակ անդունդից` |
| Հայտնություն 13:2 | [Book66.html](resources/source/miabanutyun/Book66.html) · 231 | Armenian characters | `U+0060` | `՝` |
| Հայտնություն 14:10 | [Book66.html](resources/source/miabanutyun/Book66.html) · 258 | Word spacing | `էՆրա` | `է Նրա` |
| Հայտնություն 21:13 | [Book66.html](resources/source/miabanutyun/Book66.html) · 395 | Armenian characters | `U+0060` | `՝` |
