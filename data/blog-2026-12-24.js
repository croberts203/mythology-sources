// Blog posts. Body blocks: ["p",text] ["h",heading] ["ul",[items]] ["q",quote] ["myths",[ids]] ["docs",[ids]]
// Inline links: [[myth:id|label]] [[text:id|label]] [[parallel:id|label]] [[feature:id|label]] [[t:id|label]]
MS.posts = (MS.posts||[]).concat([
{ id:"welcome", date:"2026-12-24", kicker:"About this site", title:"Welcome to the Mythology Sources blog", tags:[],
  summary:"What this site is for, how to find your way around it, and what the blog will cover.",
  body:[
   ["p","Most books and websites retell myths. Mythology Sources does something different: for every story it shows **the oldest document that actually survives** — a clay tablet, a papyrus, a medieval manuscript, a carved stone — with its date, where it was found, where it is kept now, and what academic scholars say about it."],
   ["p","The site now covers 34 mythologies, from Sumer and Egypt to the Norse, the Inca, the Pacific and the steppe. You can follow each one as a guided path: start with where the evidence comes from, read the main stories in order, then go through the documents oldest first. The [[library:all|Library]] lists the scholars and translators worth reading next."],
   ["h","What the blog is for"],
   ["p","Here we will write about the questions people actually ask: Is the Flood story older than the Bible? Which 'ancient' texts are forgeries? Why do so many cultures have a dragon-slaying god? Every post links to the documents on the site so you can check the claims for yourself."],
   ["p","If you'd like one myth a week in your inbox, with its source and what scholars say, sign up below. Subscribers also get a free Starter Guide to download straight away."]
  ] },
{ id:"flood-before-noah", date:"2026-12-24", kicker:"Mesopotamia & the Bible", title:"The flood before Noah: what the Mesopotamian tablets actually say", tags:["mesopotamia"],
  summary:"Three Mesopotamian flood stories are older than any surviving copy of Genesis. Here is what each tablet says, how they differ from Noah, and what scholars conclude.",
  body:[
   ["p","On 3 December 1872, George Smith, a self-taught assistant at the British Museum, told a packed meeting in London that he had found a Babylonian account of the Flood on a tablet from Nineveh. The tablet was part of what we now call [[text:gilgamesh|the Epic of Gilgamesh]], and it caused a sensation: here was a story with a flood hero, a boat, animals and birds sent out to find land, written down centuries before the earliest surviving copies of Genesis."],
   ["h","Three Mesopotamian versions"],
   ["ul",[
     "**The Sumerian Flood Story** ([[text:eridu|Eridu Genesis]]), on a tablet from Nippur of about 1600 BCE: the pious king Ziusudra is warned, survives seven days and nights in a boat, and is given eternal life.",
     "**[[text:atrahasis|Atrahasis]]** (about 1700 BCE): the gods, annoyed by the noise of humans, try plague and famine before sending the flood; the god Enki warns Atrahasis to build a boat.",
     "**Gilgamesh, Tablet XI** (copy from the 7th century BCE): Utnapishtim tells Gilgamesh how he survived, landed on a mountain, and sent out a dove, a swallow and a raven."
   ]],
   ["p","In 2014 Irving Finkel of the British Museum published the [[text:arktablet|Ark Tablet]], an Old Babylonian tablet with instructions for building the boat — not a box, as in Genesis, but a giant round coracle of rope and bitumen."],
   ["h","How they differ from Noah"],
   ["p","The overlap is striking, but so are the differences. In Mesopotamia many gods argue, one of them breaks ranks to warn the hero, and the gods later regret the flood when they go hungry without sacrifices. In Genesis one God sends the flood because of human wickedness, chooses Noah for his righteousness, and makes a covenant afterwards."],
   ["h","What scholars conclude"],
   ["p","Almost all scholars accept that the biblical writers knew a Mesopotamian flood tradition: the details of the birds, the mountain landing and the sacrifice are too close for coincidence. Where they differ is on how the story travelled — through Israel's long contact with Babylon and Assyria, or through older shared traditions of the Near East. The site rates this parallel [[parallel:flood|as strong]]."],
   ["myths",["me-ziusudra","me-atrahasis","me-utnapishtim"]]
  ],
  sources:["Andrew George, The Babylonian Gilgamesh Epic (2003)","W. G. Lambert and A. R. Millard, Atra-hasis: The Babylonian Story of the Flood (1969)","Irving Finkel, The Ark Before Noah (2014)","David Damrosch, The Buried Book (2007)"] },
{ id:"myths-that-never-were", date:"2026-12-24", kicker:"Forgeries", title:"Myths that never were: five famous forgeries", tags:["slavic","japanese","nativeamerican"],
  summary:"Some 'ancient' mythologies were invented in the 19th and 20th centuries. Here are five of the most famous, and how scholars exposed them.",
  body:[
   ["p","Every mythology has gaps, and gaps tempt people to fill them. Over the last two centuries several 'lost' sacred texts have appeared that turned out to be modern. They are worth knowing, because they are still quoted online as genuine."],
   ["h","1. The Walam Olum"],
   ["p","Published in 1836 by the naturalist Constantine Rafinesque as a Lenape (Delaware) migration chronicle painted on sticks. Nobody else ever saw the sticks. In the 1990s David Oestreicher showed that the Lenape words were assembled from dictionaries. See [[text:walamolum|the Walam Olum]]."],
   ["h","2. The Czech manuscripts of Václav Hanka"],
   ["p","In 1817–18 Hanka 'found' poems that gave the Czechs an ancient epic literature, and added fake glosses naming Slavic gods to a real medieval dictionary. Scholars including Jan Gebauer and Tomáš Masaryk proved the forgery in the 1880s. See [[text:rukopiskralo|the Manuscripts of Dvůr Králové and Zelená Hora]] and [[text:materverborum|the Mater Verborum]]."],
   ["h","3. The Book of Veles"],
   ["p","Said to be wooden boards with a pre-Christian Slavic chronicle, found in 1919 and then lost. Only copies made by the émigré writers who published it exist, and linguists find its language impossible for any real period. See [[text:velesbook|the Book of Veles]]."],
   ["h","4. Veda Slovena"],
   ["p","Songs about Orpheus and a Slavic religion published in 1874 and 1881 as the oral tradition of Bulgarian Pomaks. They were most likely composed by the schoolteacher who 'collected' them. See [[text:vedaslovena|Veda Slovena]]."],
   ["h","5. Hotsuma Tsutae"],
   ["p","Presented from 1966 as a Japanese history older than the Kojiki, written in a native script. Japan had no writing before Chinese characters, and historians date the text to the Edo period or later. See [[text:hotsuma|Hotsuma Tsutae]]."],
   ["h","How forgeries are caught"],
   ["p","The same tests come up again and again: nobody can examine the original, the language mixes periods, the content answers exactly what its discoverer's generation wanted to hear, and the 'finder' had the skills to make it. Genuine documents, by contrast, are usually puzzling, incomplete and inconvenient."]
  ],
  sources:["David M. Oestreicher, 'Unmasking the Walam Olum' (1994)","Leszek Słupecki, Slavonic Pagan Sanctuaries (1994)","John R. Bentley, The Authenticity of Sendai Kuji Hongi (2006)"] },
{ id:"codex-regius", date:"2026-12-24", kicker:"Norse", title:"How the Viking gods survived: the story of the Codex Regius", tags:["norse"],
  summary:"Almost everything we know about Odin, Thor and Ragnarök in poetry comes from one small, battered book written in Iceland around 1270.",
  body:[
   ["p","If one manuscript had burned, we would not have the poem of the end of the world, the sayings of Odin, or the story of Thor dressing as a bride to get his hammer back. That manuscript is the **Codex Regius** of the [[text:poeticedda|Poetic Edda]], 45 vellum leaves written in Iceland around 1270."],
   ["h","From an Icelandic farm to the Danish king"],
   ["p","Nothing is known of the book until 1643, when Bishop Brynjólfur Sveinsson of Skálholt acquired it. In 1662 he sent it as a gift to King Frederick III of Denmark — hence the name, 'the king's book'. A gap in the middle shows that eight leaves had already been lost, taking much of the Sigurd story with them."],
   ["h","The return"],
   ["p","After Icelandic independence, the return of the medieval manuscripts from Copenhagen became a national cause. On 21 April 1971 a Danish naval ship brought the Codex Regius and Flateyjarbók to Reykjavík, watched by crowds at the harbour. It is now kept by the Árni Magnússon Institute."],
   ["h","What is inside"],
   ["p","The book opens with [[text:voluspa|Völuspá]], the prophecy of a seeress about the creation and end of the world, then [[text:havamal|Hávamál]], the words of Odin, and moves on to the heroic poems of Sigurd and Brynhild. Snorri Sturluson knew many of these poems and quoted them in his [[text:proseedda|Prose Edda]], written a few decades earlier."],
   ["p","Scholars still argue how old the poems are. Some may go back to the Viking Age; others were shaped by Christian Iceland. That debate is the subject of the [[t:norse|Norse path]] on this site."],
   ["myths",["no-ragnarok","no-odinrunes","no-thrym"]]
  ],
  sources:["Carolyne Larrington, The Poetic Edda (2014)","Terry Gunnell, The Origins of Drama in Scandinavia (1995)","Heather O'Donoghue, From Asgard to Valhalla (2007)"] },
{ id:"dying-rising-gods", date:"2026-12-24", kicker:"Comparative religion", title:"Dying and rising gods: what scholars think now", tags:["canaan","mesopotamia","egypt"],
  summary:"James Frazer grouped Osiris, Adonis, Attis and others as 'dying and rising gods'. The idea was later rejected, then partly revived. Here is where the debate stands.",
  body:[
   ["p","In The Golden Bough (1890 onward) James Frazer argued that many ancient peoples worshipped a god who died each year and came back to life with the crops. His list included Osiris, Adonis, Attis, Tammuz and Baal, and many later writers used it to say that the resurrection of Jesus was borrowed from paganism."],
   ["h","The case against"],
   ["p","In 1987 Jonathan Z. Smith wrote that the category was a 'misnomer'. Looked at document by document, most of Frazer's gods die but do not clearly return: [[myth:eg-osiris|Osiris]] becomes king of the dead rather than coming back to earth, and the evidence for Adonis or Attis rising is late and thin."],
   ["h","The partial revival"],
   ["p","In 2001 Tryggve Mettinger argued in The Riddle of Resurrection that a few Near Eastern gods really were believed to die and return — notably [[myth:ca-mot|Baal in the Ugaritic texts]] and Dumuzi, who in the Sumerian [[myth:me-inanna|Descent of Inanna]] spends half the year in the underworld. But he also concluded that there is no evidence that these myths shaped the earliest Christian belief in the resurrection."],
   ["h","Where that leaves us"],
   ["p","Most scholars today accept that some ancient gods died and returned, deny that they formed a single universal pattern, and see no direct line from them to the Gospels. The site rates the claim of borrowing as [[parallel:dyingrising|debated]] and explains each case separately."],
   ["myths",["ca-mot","me-inanna","eg-osiris"]]
  ],
  sources:["James George Frazer, The Golden Bough (1890; 3rd ed. 1906–15)","Jonathan Z. Smith, 'Dying and Rising Gods', Encyclopedia of Religion (1987)","Tryggve N. D. Mettinger, The Riddle of Resurrection (2001)","Mark S. Smith, 'The Death of Dying and Rising Gods', Scandinavian Journal of the Old Testament (1998)"] },
{ id:"ten-new-mythologies", date:"2026-12-24", kicker:"New on the site", title:"Ten new mythologies added", tags:["etruscan","armenian","caucasian","turkic","siberian","tibetan","southeastasian","southamerican","scythian","melanesian"],
  summary:"Etruscan, Armenian, Caucasian, Turkic and Mongol, Siberian, Tibetan, Southeast Asian, Taíno and South American, Scythian and Thracian, and Melanesian and Micronesian traditions now have their own paths.",
  body:[
   ["p","The site now covers 34 mythologies. Today's additions fill some of the biggest gaps:"],
   ["ul",[
     "[[t:etruscan|Etruscan]]: the linen book reused as mummy wrappings, the bronze liver of Piacenza, and the child Tages who rose from a furrow.",
     "[[t:armenian|Armenian]]: Hayk the archer, Vahagn born from a burning reed, and the Daredevils of Sassoun.",
     "[[t:caucasian|Caucasian]]: the Nart sagas and Amirani, the giant chained in the Caucasus like Prometheus.",
     "[[t:turkic|Turkic & Mongol]]: Tengri in the Orkhon inscriptions, the wolf and the doe, Dede Korkut and Manas.",
     "[[t:siberian|Siberian & Arctic]]: the first picture of a shaman, the Sakha olonkho, and the sacred bear.",
     "[[t:tibetan|Tibetan & Bon]]: the kings' sky-cord, the pinned demoness, and King Gesar.",
     "[[t:southeastasian|Southeast Asian]]: the churning of the ocean at Angkor, Vietnam's hundred eggs, and the Malay Annals.",
     "[[t:southamerican|Taíno & South American lowlands]]: the first myths ever written down in the Americas (1498), the Guaraní, and the Yanomami.",
     "[[t:scythian|Scythian & Thracian]]: the golden gifts from the sky and the frozen tombs of the Altai.",
     "[[t:melanesian|Melanesian & Micronesian]]: mana, the Kula and Nan Madol."
   ]],
   ["p","Hungarian origin legends — the turul bird and the white stag — have joined the Finnish, Baltic and Uralic path. Each new tradition will grow every night."]
  ] }
]);
