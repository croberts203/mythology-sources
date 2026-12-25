// Batch 2026-12-25 04:52 run — new Hmong & Miao tradition, 60 new documents, 1 new parallel
(function(){
function D(id,t,name,yr,date,copy,lang,what,context,scholars,who,flag){var o={id:id,t:t,name:name,yr:yr,date:date,copy:copy,lang:lang,what:what,context:context,scholars:scholars,who:who};if(flag)o.flag=flag;MS.texts.push(o);}
function add(pid, ids){ var p=MS.parallels.find(function(x){return x.id===pid}); if(p) ids.forEach(function(i){ if(p.texts.indexOf(i)<0) p.texts.push(i); }); }

MS.traditions.push(
 { id:"hmong", name:"Hmong & Miao", region:"Southern China (Guizhou, Sichuan, Yunnan), northern Vietnam, Laos, Thailand and the Hmong diaspora", span:"recorded 1920s – present",
   intro:"The Hmong of Laos, Vietnam and Thailand and the related Miao-speaking peoples of southern China share a tradition of sung epics, funeral chants and shamanic lore. In Guizhou the Miao ancient songs tell how the sky was propped up on pillars, how a maple tree gave birth to Butterfly Mother, whose twelve eggs hatched the first man and his brother Thunder, and how a flood left only a brother and sister to repeople the earth. Across the Hmong world the funeral chant guides every soul back along the road of its life to the ancestors, and the first shaman, Siv Yis, is remembered as the one who learned to fight the spirits of sickness.",
   evidence:"Accounts by missionaries and ethnographers from the 1920s (F. M. Savina, D. C. Graham), Chinese collections of Miao epics made from the 1950s, chants and stories recorded among Hmong in Laos, Thailand and the refugee communities of the United States, and the work of Hmong scholars since the 1980s.",
   caveat:"An oral tradition written down only in the 20th century, mostly by outsiders. Versions differ from clan to clan and region to region, and the Hmong of Southeast Asia and the many Miao groups of China are related but not identical peoples.",
   read:[["D. C. Graham, Songs and Stories of the Ch'uan Miao (Internet Archive)","https://archive.org/search?query=Songs+and+Stories+of+the+Ch%27uan+Miao"],["F. M. Savina, Histoire des Miao (Internet Archive)","https://archive.org/search?query=Histoire+des+Miao+Savina"]] }
);

// ---- Hmong & Miao (new) ----
D("savinamiao","hmong","F. M. Savina, Histoire des Miao",1924,"1924 (2nd edition 1930)","Printed in Hong Kong by the press of the Société des Missions-Étrangères de Paris.","French",
 "A Catholic missionary who lived among the Hmong of Tonkin and Laos describes their history, clans, customs and beliefs, including the flood survived by a brother and sister whose child was cut into pieces that became the clans, and the Hmong sense of having once lived far to the north before migrating south.",
 "Written by a priest of the Paris Foreign Missions Society who worked in northern Vietnam and Laos from the early 1900s and also compiled Hmong dictionaries.",
 "An early and much-quoted source for Hmong tradition; its theory of a far-northern (even Siberian) origin of the Hmong is not accepted by modern historians.",
 "Nicholas Tapp; Jean Michaud");
D("grahamchuanmiao","hmong","David Crockett Graham, Songs and Stories of the Ch'uan Miao",1954,"1954 (recorded 1920s–1940s)","Published as Smithsonian Miscellaneous Collections vol. 123, no. 1, Washington, D.C.","English translation from Chuan Miao (Sichuan Hmong)",
 "Hundreds of songs and stories recorded among the Miao of southern Sichuan: the making of heaven and earth, the great flood and the brother and sister who repeopled the world, origin stories of customs, and tales of orphans, animals and spirits.",
 "Graham, an American missionary, naturalist and curator of the museum of West China Union University in Chengdu, recorded them with the help of Miao assistants over many years.",
 "One of the largest early collections of Hmong-Miao oral literature and a key source for comparing the traditions of China with those of the Hmong of Southeast Asia.",
 "David Crockett Graham; Nicholas Tapp");
D("butterflymother","hmong","Miao ancient songs of Guizhou (Butterfly Mother: Miao Creation Epics)",1955,"Sung for centuries; recorded from the 1950s; English translation 2006","Chinese editions of Hmub (Eastern Miao) songs collected in southeast Guizhou, notably by Jin Dan and Ma Xueliang; translated by Mark Bender, Butterfly Mother (Indianapolis: Hackett, 2006).","Hmub (Eastern Miao), with Chinese translation",
 "Long songs sung in question-and-answer form by pairs of singers at festivals and funerals: the forging of the sky and the pillars that hold it up, the casting of too many suns and moons and the shooting of the extra ones, the maple tree from whose heart Butterfly Mother is born, her twelve eggs, the quarrel of the first man Jang Vang with his brother Thunder, the flood, and the journey of the ancestors westward up the rivers.",
 "Sung by the Miao of the Qiandongnan region of Guizhou, often over several nights, and closely tied to their landscape and rice farming.",
 "Bender's translation made these epics available in English; scholars compare them with the creation and flood songs of neighbouring peoples of southern China.",
 "Mark Bender; Jin Dan; Ma Xueliang");
D("dabneeghmoob","hmong","Charles Johnson (ed.), Dab Neeg Hmoob: Myths, Legends and Folk Tales from the Hmong of Laos",1985,"1985","Published by the Linguistics Department, Macalester College, St. Paul, Minnesota; printed bilingually.","White Hmong (in the RPA alphabet) and English",
 "Stories told by Hmong refugees in Minnesota, with English translations and cultural notes: the flood and the origin of the clans, tales of orphans and tigers, of spirits (dab) and of Shee Yee (Siv Yis), the first shaman.",
 "Recorded in the early 1980s, soon after thousands of Hmong reached the United States from Laos and the refugee camps of Thailand.",
 "One of the first bilingual collections of Hmong storytelling, made with Hmong narrators and translators and widely used in schools.",
 "Charles Johnson");
D("kruake","hmong","Jacques Lemoine, Kr'ua Ke (Showing the Way): A Hmong Initiation of the Dead",1983,"1983","Published in Bangkok.","Hmong, with English translation",
 "Text and translation of the Qhuab Ke, the chant sung by a specialist at a Hmong funeral to instruct the soul of the dead: how to rise, take its shoes and walk back through every place it lived to its birthplace, put on again the placenta-jacket buried there, and then go on past dangers to the land of the ancestors.",
 "Recorded among Hmong of Laos and Thailand by a French anthropologist of the CNRS who worked for decades on the Hmong and Yao.",
 "The funeral chant is the heart of Hmong religion; it shows the soul retracing the family's life and migrations in reverse.",
 "Jacques Lemoine; Nicholas Tapp");
D("iamashaman","hmong","Dwight Conquergood and Paja Thao, I Am a Shaman: A Hmong Life Story with Ethnographic Commentary",1989,"1989","Published in the Southeast Asian Refugee Studies occasional papers, Center for Urban and Regional Affairs, University of Minnesota.","English (translated from Hmong)",
 "A Hmong shaman (txiv neeb) living in Minneapolis tells how illness called him to his vocation, how he travels on his spirit horse to recover lost souls, and how the first shaman, Siv Yis, fought the evil spirits that bring sickness and death and left his power to humans.",
 "Recorded in the 1980s, when Hmong shamanism was meeting American medicine in the refugee communities.",
 "A first-person account of Hmong shamanism with commentary by a performance ethnographer.",
 "Dwight Conquergood; Paja Thao");
D("motherwriting","hmong","William A. Smalley, Chia Koua Vang and Gnia Yee Yang, Mother of Writing: The Origin and Development of a Hmong Messianic Script",1990,"1990","Published by the University of Chicago Press.","English",
 "The story of Shong Lue Yang, a Hmong farmer in Laos who from 1959 taught a script (Pahawh Hmong) that he said had been revealed to him, set against the Hmong legends of a writing their ancestors once had and lost.",
 "Written by a missionary linguist together with two of Shong Lue Yang's followers.",
 "A detailed study of a modern messianic movement and of the old Hmong belief that they had books before they lost them.",
 "William A. Smalley; Chia Koua Vang; Gnia Yee Yang");

// ---- Afro-Caribbean & Afro-Brazilian ----
D("vergerorisa","afrodiaspora","Pierre Verger, Notes sur le culte des Orisa et Vodun",1957,"1957","Published in Dakar as a memoir of the Institut Français d'Afrique Noire (IFAN).","French, with Yoruba and Portuguese texts",
 "A comparison of the cults of the orisha in Bahia (Brazil) and in Yoruba and Fon country (Nigeria and Benin), with the praise songs, rituals and myths of each god: Oxalá's journey and imprisonment, the rivalry of Xangô's wives, Ossaim and the leaves.",
 "Written by a French photographer who became a babalawo and spent decades travelling between Bahia and West Africa.",
 "A founding work for the study of how West African religion survived and changed in Brazil.",
 "Pierre Verger; J. Lorand Matory");
D("bastidecandomble","afrodiaspora","Roger Bastide, Le Candomblé de Bahia (rite nagô)",1958,"1958","Published in Paris and The Hague by Mouton.","French",
 "A study of the Nagô (Yoruba-derived) candomblé houses of Salvador: the orixás, their myths, initiation, possession, and the cycle of festivals such as the Waters of Oxalá.",
 "Written by a French sociologist who taught at the University of São Paulo from 1938 to 1954.",
 "A classic sociological interpretation of Afro-Brazilian religion, now criticised for treating the 'pure' Nagô houses as the norm.",
 "Roger Bastide; Stefania Capone");

// ---- Amazigh ----
D("sallustjugurtha","amazigh","Sallust, The War with Jugurtha (Bellum Iugurthinum)",-41,"c. 41 BCE","Carolingian manuscripts of the 9th–10th centuries and many later copies.","Latin",
 "A Roman history of the war against the Numidian king Jugurtha (112–105 BCE), with a digression on the peoples of Africa that reports, from the Punic books of King Hiempsal, how Hercules' army of Medes, Persians and Armenians crossed into Africa and became the Numidians and the Moors.",
 "Written by a Roman politician who had governed the province of Africa Nova.",
 "The Hiempsal passage is the earliest surviving account the North Africans were said to give of their own origins, though filtered through Greek legend.",
 "Ronald Syme (Sallust, 1964); D. C. Earl");
D("procopiusvandal","amazigh","Procopius, The Vandalic War (History of the Wars, books 3–4)",550,"c. 550 CE","Medieval Greek manuscripts, the oldest from the 13th–14th centuries.","Greek",
 "The Byzantine historian of Justinian's reconquest of Africa from the Vandals describes the Moors, and reports that they descend from Canaanites who fled before Joshua, citing two pillars at Tigisis in Numidia with a Phoenician inscription.",
 "Procopius served as secretary to the general Belisarius on the African campaign of 533–534.",
 "A key source for 6th-century North Africa; the Joshua inscription is widely doubted but shows how biblical history was applied to the Amazigh.",
 "Averil Cameron (Procopius and the Sixth Century, 1985); Anthony Kaldellis");

// ---- Basque ----
D("azkueyakintza","basque","Resurrección María de Azkue, Euskalerriaren yakintza (Literatura popular del País Vasco)",1935,"1935–1947","Printed in four volumes in Madrid.","Basque, with Spanish translation",
 "A great collection of Basque popular lore gathered across the seven provinces: beliefs about Mari, the lamiak and the jentilak, customs of the year such as Olentzero at Christmas, proverbs, riddles, songs and tales.",
 "Compiled by the priest and linguist who founded the Royal Academy of the Basque Language (Euskaltzaindia) in 1919.",
 "With Barandiarán's work, the main early record of Basque folk belief.",
 "Resurrección María de Azkue; Juan Madariaga Orbea");

// ---- Malagasy ----
D("ellismadagascar","malagasy","William Ellis, History of Madagascar",1838,"1838","Printed in London in two volumes.","English",
 "A history of the island compiled from the papers of the London Missionary Society's missionaries in Imerina, describing the royal talismans (sampy) such as Kelimalaza, ordeals, divination, burial and beliefs about the dead.",
 "Written in London after Queen Ranavalona I had expelled the missionaries and begun persecuting Malagasy Christians.",
 "A hostile missionary source but one of the earliest detailed descriptions of the Merina royal cults.",
 "Gwyn Campbell; Pier Larson");

// ---- Turkic & Mongol ----
D("juvaini","turkic","ʿAṭā-Malik Juvaynī, History of the World-Conqueror (Tārīkh-i Jahāngushāy)",1260,"completed c. 1260","Persian manuscripts from the late 13th century onward; edited by Mīrzā Muḥammad Qazvīnī (1912–1937); translated by J. A. Boyle (1958).","Persian",
 "A history of Chinggis Khan and his successors written by a Persian official in Mongol service, which includes the Uyghurs' own account of their origin from a mound between two trees at the meeting of two rivers in Mongolia.",
 "Juvaynī served the Mongol governors of Iran and travelled to Karakorum.",
 "A principal Persian source for the Mongol conquests and for Uyghur tradition.",
 "J. A. Boyle; Mīrzā Muḥammad Qazvīnī");
D("weishu","turkic","Wei Shou, Book of Wei (Wei shu)",554,"completed 554","Chinese dynastic history; printed editions from the Song dynasty.","Classical Chinese",
 "The official history of the Northern Wei dynasty; its chapter on the Gaoche (High Carts) people records their origin from a Xiongnu ruler's daughter and a wolf.",
 "Compiled for the Northern Qi court, which succeeded the Northern Wei.",
 "One of the oldest sources for the wolf-ancestor myths of the steppe peoples.",
 "Peter B. Golden; Denis Sinor");

// ---- Siberian ----
D("anisimov","siberian","A. F. Anisimov, Cosmological Concepts of the Peoples of the North",1959,"1959 (English translation 1963)","Russian original published in Moscow; English translation in Henry N. Michael (ed.), Studies in Siberian Shamanism (Toronto: Arctic Institute of North America, 1963).","Russian",
 "A study of Evenk (Tungus) ideas of the universe based on fieldwork: the upper, middle and lower worlds, the clan river of the shamans, and the cosmic elk that carries off the sun and is hunted down each night.",
 "Written by a Soviet ethnographer who worked among the Evenk from the 1920s.",
 "An important source for Evenk cosmology, read today with attention to its Marxist framework.",
 "Henry N. Michael; Anna-Leena Siikala");

// ---- Tibetan ----
D("sbabzhed","tibetan","The Testimony of Ba (sBa bzhed)",1100,"versions from the 11th–12th century onward","Several Tibetan manuscript versions; one was published in Beijing (1980) and translated by Pasang Wangdu and Hildegard Diemberger (2000).","Tibetan",
 "An account of the coming of Buddhism to Tibet under King Trisong Detsen: the building of Samye monastery, the work of Śāntarakṣita and Padmasambhava, and the debate between the Indian Kamalaśīla and the Chinese master Moheyan.",
 "Attributed to the Ba clan, whose ancestors took part in these events.",
 "One of the earliest Tibetan histories of the conversion, with many layers of later rewriting.",
 "Pasang Wangdu; Hildegard Diemberger");
D("thangtongnamthar","tibetan","Gyurme Dechen, Biography of Thangtong Gyalpo",1609,"1609","Tibetan block prints and manuscripts; translated by Cyrus Stearns, King of the Empty Plain (2007).","Tibetan",
 "The life of Thangtong Gyalpo (traditionally 1361–1485), the mad yogin who built iron-chain bridges across Tibet's rivers, raised stupas and is credited with founding Tibetan opera (Ache Lhamo).",
 "Written in the early 17th century by a follower of his lineage, using older biographies.",
 "The fullest biography of one of Tibet's most famous saints and engineers.",
 "Cyrus Stearns; Janet Gyatso");

// ---- Southeast Asian ----
D("khunborom","southeastasian","The Story of Khun Borom (Nithan Khun Borom)",1503,"set down c. 1503; later palm-leaf copies","Lao palm-leaf manuscripts in monastery collections; printed editions in Vientiane in the 20th century.","Lao",
 "The Lao origin story: the sky king Phaya Thaen sends his son Khun Borom to rule the earth; peoples emerge from a giant gourd; Khun Borom's seven sons found the Tai kingdoms of Luang Prabang, Xieng Khouang and others.",
 "Said to have been written down under King Visoun of Lan Xang (r. 1501–1520) as part of the royal chronicle.",
 "The founding myth of the Lao and other Tai peoples, linking the royal house to heaven.",
 "Martin Stuart-Fox; Souneth Phothisane");
D("templenats","southeastasian","R. C. Temple, The Thirty-Seven Nats",1906,"1906","Printed in London by W. Griggs, with colour plates of the nat images.","English (from Burmese sources)",
 "A description of the official pantheon of thirty-seven Burmese nats, spirits of people who died violent deaths: the Mahagiri brother and sister, the Shwe Hpyin brothers of Taungbyone, Byatta and the flower-eating ogress Me Wunna of Mount Popa.",
 "Written by a British officer and orientalist from Burmese texts and from shrines and festivals.",
 "Still the standard English introduction to the nat pantheon.",
 "Richard Carnac Temple; Melford Spiro (Burmese Supernaturalism, 1967); Bénédicte Brac de la Perrière");
D("hangtuah","southeastasian","Hikayat Hang Tuah",1700,"compiled 17th–18th century","Malay manuscripts in Jawi script; edited by Kassim Ahmad (1964) and translated by Muhammad Haji Salleh (The Epic of Hang Tuah, 2010).","Malay",
 "The prose epic of Hang Tuah, the admiral of the sultans of Melaka, and his four companions: his loyalty to the sultan, his magic kris Taming Sari, his duel with his friend Hang Jebat, and his voyages to Majapahit, China and beyond.",
 "Written after the fall of Melaka to the Portuguese (1511), looking back to its golden age.",
 "The great Malay heroic narrative, and the centre of a long modern debate about loyalty and rebellion.",
 "Kassim Ahmad; Muhammad Haji Salleh; Sulastin Sutrisno");
D("loarca","southeastasian","Miguel de Loarca, Relación de las Yslas Filipinas",1582,"1582","Spanish manuscript in the Archivo General de Indias, Seville; translated in Blair and Robertson, The Philippine Islands, vol. 5 (1903).","Spanish",
 "An early Spanish report on the Visayan islands that records the people's own story of how the first man and woman came out of a bamboo after a quarrel between sky and sea, and their beliefs about the dead.",
 "Written by a conquistador who settled on Panay, a few years after the Spanish conquest.",
 "One of the oldest records of Visayan myth; later Filipino retellings of Malakas and Maganda derive from stories like this.",
 "William Henry Scott (Barangay, 1994)");
D("lagaligo","southeastasian","The Bugis epic I La Galigo (Sureq Galigo)",1850,"oral tradition; manuscripts mostly 19th century","Bugis manuscripts in South Sulawesi and Leiden; the largest, NBG 188 in Leiden University Library, was copied for the missionary B. F. Matthes by the Bugis noblewoman Colliq Pujié in the mid-19th century.","Old Bugis",
 "A vast verse epic of the gods of the upper and under worlds who send Batara Guru down to fill the middle world, and of his descendants, above all Sawérigading, who falls in love with his twin sister, is forbidden to marry her, and sails to China (Cina) to win her double, We Cudai.",
 "Recited at Bugis rituals; parts of it were sacred and could be read only on certain occasions.",
 "Often called one of the longest works of world literature; editing of the full text is still in progress.",
 "R. A. Kern; Sirtjo Koolhof; Roger Tol; Christian Pelras");

// ---- Taíno & South American lowlands ----
D("wilbertwarao","southamerican","Johannes Wilbert, Folk Literature of the Warao Indians",1970,"1970","Published by the UCLA Latin American Center, Los Angeles.","English (from Warao)",
 "Over two hundred narratives of the Warao of the Orinoco delta in Venezuela: the descent of the first people from the sky, the culture heroes, the origin of the moriche palm and of the shaman's rattle.",
 "Based on Wilbert's fieldwork from the 1950s; the first volume of his series on South American folk literature.",
 "A large, carefully annotated corpus of a single Amazonian people's narratives.",
 "Johannes Wilbert");
D("karstenheadhunters","southamerican","Rafael Karsten, The Head-Hunters of Western Amazonas",1935,"1935","Published in Helsinki (Societas Scientiarum Fennica, Commentationes Humanarum Litterarum 7.1).","English",
 "A detailed ethnography of the Shuar (then called Jívaro) of Ecuador and Peru: their head-hunting and the tsantsa, their ideas of the soul, the hallucinogen natem, and the myths of Nunkui, the spirit woman of the gardens, and of Etsa the sun.",
 "Written by a Finnish anthropologist after fieldwork in the 1910s and 1920s.",
 "The fullest early source on Shuar religion.",
 "Rafael Karsten; Michael J. Harner; Philippe Descola");
D("murphymundurucu","southamerican","Robert F. Murphy, Mundurucú Religion",1958,"1958","Published in Berkeley by the University of California Press (Publications in American Archaeology and Ethnology 49.1).","English",
 "A study of the Mundurucú of the Tapajós river in Brazil, including the myth of the sacred trumpets that the women first found and played until the men took them away, the culture hero Karusakaibe, and the spirits of game animals.",
 "Based on fieldwork made with Yolanda Murphy in 1952–1953.",
 "A classic case study of myths in which women once held power that men later seized.",
 "Robert F. Murphy; Yolanda Murphy");
D("nobrega","southamerican","Manuel da Nóbrega, letters from Brazil (including the Informação das terras do Brasil)",1549,"1549 and after","Copies preserved in Jesuit archives in Rome and Portugal; edited by Serafim Leite (Cartas do Brasil, 1955).","Portuguese",
 "Letters by the first Jesuit superior in Brazil describing the coastal Tupi: their shamans, cannibal feasts and their story of a figure called Zomé (Sumé), whose footprints were shown in rocks and whom the Jesuits identified with the apostle Thomas.",
 "Written from Bahia in the first years of the Jesuit mission.",
 "Among the earliest European reports of Tupi belief.",
 "Serafim Leite; Carlos Fausto");

// ---- Scythian & Thracian ----
D("herodotus5","scythian","Herodotus, Histories book 5 (Thrace and the Ionian Revolt)",-430,"c. 430 BCE","Medieval manuscripts, the oldest the 10th-century Codex Laurentianus 70.3 in Florence.","Greek",
 "Opens with the Thracians, the most numerous people after the Indians, and their customs: the Trausi who weep at a birth and rejoice at a death, the northern Thracians whose widows compete to be killed on their husband's grave, and the kings who worship Hermes as their ancestor; then turns to the Ionian Revolt.",
 "Written by the Greek historian of the Persian Wars.",
 "Herodotus' Thracian chapters remain one of the main written sources on Thracian religion.",
 "Simon Hornblower (Herodotus: Histories Book V, 2013)");

// ---- Melanesian & Micronesian ----
D("malinowskisexual","melanesian","Bronisław Malinowski, The Sexual Life of Savages in North-Western Melanesia",1929,"1929","Published in London by Routledge.","English (with Kiriwinan texts)",
 "An ethnography of love, marriage and kinship in the Trobriand Islands, which includes the myth of the brother and sister of Kumilabwaga whose death gave the islanders their love magic.",
 "Based on Malinowski's fieldwork of 1915–1918.",
 "A classic of anthropology, now read with attention to its title and colonial assumptions.",
 "Bronisław Malinowski; Annette Weiner");
D("kramerpalau","melanesian","Augustin Krämer, Palau",1917,"1917–1929","Published in Hamburg in five parts as part of the results of the Hamburg South Seas Expedition (1908–1910).","German",
 "A comprehensive ethnography of Palau in western Micronesia, with the island's myths: the giant child Chuab whose fallen body became the islands, the woman Milad who survived the flood and bore the first villages, and the gods of each district.",
 "Krämer led the Micronesian part of the expedition, with his wife Elisabeth Krämer-Bannow.",
 "Still the basic source for traditional Palauan religion.",
 "Augustin Krämer; Richard Parmentier (The Sacred Remains, 1987)");
D("meiertolai","melanesian","Joseph Meier, Myths and Tales of the Coastal People of the Gazelle Peninsula (Mythen und Erzählungen der Küstenbewohner der Gazelle-Halbinsel)",1909,"1909","Published in Münster as a volume of the Anthropos Bibliothek.","Tolai (Kuanua) with German translation",
 "Texts dictated by Tolai speakers of New Britain about the two brothers To Kabinana, the clever one who makes good things, and To Karvuvu, the foolish one who spoils them and brings death and the shark into the world.",
 "Collected by a Catholic missionary of the Sacred Heart mission in the German colony of New Guinea.",
 "The main source for the Tolai 'wise and foolish brother' cycle.",
 "Joseph Meier; Klaus Neumann");
D("haddontorres","melanesian","Reports of the Cambridge Anthropological Expedition to Torres Straits",1901,"1901–1935","Published in six volumes by Cambridge University Press, edited by A. C. Haddon; volume 5 (1904) covers the western islands.","English (with island-language texts)",
 "The results of the 1898 expedition to the islands between New Guinea and Australia: kinship, magic, the turtle and dugong cults, and the hero stories of the islands, such as Kwoiam of Mabuiag and Malu-Bomai of Mer.",
 "One of the first modern anthropological field expeditions, led by Haddon with W. H. R. Rivers, C. G. Seligman and others.",
 "A landmark of anthropology and a lasting record used by Torres Strait Islander communities today.",
 "A. C. Haddon; Anita Herle; Jude Philp");

// ---- Finnish, Baltic & Uralic ----
D("egle","finnish","Eglė, Queen of Serpents (Eglė žalčių karalienė)",1850,"recorded from the 19th century; more than a hundred variants","Variants held in the Lithuanian Folklore Archives, Institute of Lithuanian Literature and Folklore, Vilnius, and printed in 19th- and 20th-century collections.","Lithuanian",
 "The best-known Lithuanian tale: a grass snake hides in a girl's clothes while she bathes and will only leave if she promises to marry him; she lives with him under the sea, and when her brothers kill him she turns herself and her children into trees.",
 "Told across Lithuania; it became a national symbol and the subject of poems, plays and a ballet.",
 "Folklorists class it as a form of the 'snake husband' tale; some have read in it traces of old Baltic beliefs about grass snakes and trees.",
 "Bronislava Kerbelytė; Marija Gimbutas");

// ---- Aboriginal Australian ----
D("broughsmyth","australian","R. Brough Smyth, The Aborigines of Victoria",1878,"1878","Printed in two volumes by the Government Printer, Melbourne.","English",
 "A large compilation of reports from settlers, missionaries and officials on the Aboriginal peoples of Victoria: languages, customs, tools, and the stories of Bunjil (Pundjel), his brother Pallian, and animal ancestors.",
 "Compiled by the secretary of the Board for the Protection of the Aborigines.",
 "A rich but uneven colonial source, gathered at second hand at a time of catastrophic population loss.",
 "Bain Attwood; Diane Barwick");

// ---- Polynesian ----
D("nakuinawindgourd","polynesian","Moses K. Nakuina, The Wind Gourd of Laʻamaomao (Moolelo Hawaii o Pakaa a me Ku-a-Pakaa)",1902,"1902","Printed in Honolulu in Hawaiian; English translation by Esther T. Mookini and Sarah Nākoa (1990).","Hawaiian",
 "The story of Pākaʻa, the chief's attendant who held a calabash containing the winds of the islands, inherited from his grandmother Laʻamaomao, and of his son Kūapākaʻa, who uses it to take revenge on the men who had his father dismissed.",
 "Published by a Hawaiian writer from older oral and written versions.",
 "A major work of Hawaiian literature, valuable for its long chants naming the winds of every district.",
 "Esther T. Mookini; Sarah Nākoa");
D("routledgeeaster","polynesian","Katherine Routledge, The Mystery of Easter Island",1919,"1919","Published in London by Sifton, Praed and Co.; Routledge's field notes are in the Royal Geographical Society and the British Museum.","English",
 "The account of the Mana expedition (1913–1915) to Rapa Nui: the quarries and statues, the birdman cult of Orongo, and the islanders' traditions of Hotu Matuʻa and of the war between the Long-ears and Short-ears.",
 "Routledge interviewed the oldest islanders, some of whom had known the island before the slave raids of the 1860s.",
 "A vital record made while people who remembered the old religion were still alive.",
 "Jo Anne Van Tilburg (Among Stone Giants, 2003)");

// ---- Slavic ----
D("hajekkronika","slavic","Václav Hájek z Libočan, Czech Chronicle (Kronika česká)",1541,"1541","Printed in Prague, 1541.","Czech",
 "A long and colourful chronicle of Bohemia from the coming of Father Čech, full of legends that are not found in earlier sources, among them the story of Horymír and his horse Šemík.",
 "Written by a Catholic priest; it was hugely popular for centuries.",
 "Historians regard much of it as invention, but its legends became part of Czech national culture.",
 "František Palacký; Jaroslav Kolár");

// ---- Andean ----
D("arriaga","andean","Pablo José de Arriaga, The Extirpation of Idolatry in Peru (La extirpación de la idolatría en el Pirú)",1621,"1621","Printed in Lima, 1621; translated by L. Clark Keating (1968).","Spanish",
 "A Jesuit's handbook for priests searching out Andean religion in the villages: the huacas and mallquis (mummified ancestors), the household conopas, the maize-mothers made of cobs (saramama), and the specialists who served them.",
 "Written after Arriaga took part in the campaigns against idolatry in the archdiocese of Lima from 1610.",
 "A hostile but detailed description of Andean village religion a century after the conquest.",
 "Pierre Duviols; Kenneth Mills");

// ---- African ----
D("abimbolaifa","african","Wande Abimbola, Ifá: An Exposition of Ifá Literary Corpus",1976,"1976","Published in Ibadan by Oxford University Press Nigeria.","English, with Yoruba texts",
 "A study of the verses (ese) of Ifá divination, with texts and translations, including the verses about the sixteen principal odù and the story of how the orisha who came to earth failed until they honoured Ọ̀ṣun.",
 "Written by a Yoruba scholar and later Awise (spokesman) of Ifá.",
 "A foundational work on Ifá as a literary corpus.",
 "Wande Abimbola; Rowland Abiodun");
D("nuerreligion","african","E. E. Evans-Pritchard, Nuer Religion",1956,"1956","Published by the Clarendon Press, Oxford.","English",
 "A study of the religion of the Nuer of South Sudan: God (Kwoth) as spirit of the sky, the lesser spirits, sacrifice of cattle, and the stories of how humans came from a tamarind tree and how the rope joining heaven and earth was cut.",
 "Based on fieldwork of 1930–1936.",
 "One of the most influential works in the anthropology of religion.",
 "E. E. Evans-Pritchard; Sharon Hutchinson");
D("palmersudanese","african","H. R. Palmer, Sudanese Memoirs",1928,"1928","Printed in three volumes in Lagos.","English translations from Arabic and Hausa",
 "Translations of Arabic and Hausa chronicles of Bornu and the Hausa states, among them the Daura legend of Bayajidda, the stranger from the east who killed the snake in the town well and married the queen.",
 "Compiled by a British colonial officer in Northern Nigeria.",
 "Still a standard source for the Hausa and Kanem-Bornu chronicles.",
 "H. R. Palmer; Murray Last");

// ---- Native North American ----
D("swantontlingit","nativeamerican","John R. Swanton, Tlingit Myths and Texts",1909,"1909","Bureau of American Ethnology Bulletin 39, Washington.","English, with Tlingit texts",
 "Stories recorded at Sitka and Wrangell in 1904: the Raven cycle, the origins of the clans and their crests, and stories such as that of Kats, the hunter who married a grizzly bear.",
 "Recorded by Swanton for the Bureau of American Ethnology.",
 "A major record of Tlingit oral literature tied to clan property.",
 "John R. Swanton; Nora Marks Dauenhauer; Richard Dauenhauer");
D("dorseykroeber","nativeamerican","George A. Dorsey and Alfred L. Kroeber, Traditions of the Arapaho",1903,"1903","Field Columbian Museum Anthropological Series vol. 5, Chicago.","English",
 "Nearly 150 Arapaho narratives: the creation from mud brought up by a turtle, Nih'ancan the trickster, and the story of the Sun and Moon who quarrel about wives, the Moon taking a human woman to the sky.",
 "Collected in Oklahoma and Wyoming in 1899–1901.",
 "A key source for Plains mythology.",
 "George A. Dorsey; Alfred L. Kroeber");
D("dorseyskidi","nativeamerican","George A. Dorsey, Traditions of the Skidi Pawnee",1904,"1904","Memoirs of the American Folk-Lore Society vol. 8, Boston.","English",
 "Myths of the Skidi band of the Pawnee, told by priests: the creation by Tirawahat, the marriage of the Morning Star and the Evening Star from which the first human came, and the origins of the sacred bundles.",
 "Recorded with the help of the Pawnee interpreter James R. Murie.",
 "Shows the star-centred cosmology behind the Skidi bundles and the Morning Star ceremony.",
 "George A. Dorsey; James R. Murie; Douglas R. Parks");
D("dixonmaidu","nativeamerican","Roland B. Dixon, Maidu Myths",1902,"1902","Bulletin of the American Museum of Natural History vol. 17, New York.","English",
 "The creation myths of the Maidu of northern California: Turtle dives for mud while Earth-Initiate comes down from the sky on a rope of feathers, and Coyote spoils the easy life by bringing death.",
 "Recorded in 1899–1900 for the American Museum's California survey.",
 "The classic source for the Maidu creation account.",
 "Roland B. Dixon; William Shipley");
D("grinnellcheyenne","nativeamerican","George Bird Grinnell, The Cheyenne Indians: Their History and Ways of Life",1923,"1923","Published in two volumes by Yale University Press.","English",
 "A comprehensive account of Cheyenne life based on forty years of acquaintance, including the story of Sweet Medicine, who brought the four sacred arrows from inside the holy mountain and gave the people their laws.",
 "Written by a naturalist and editor who first visited the Cheyenne in the 1870s.",
 "A standard source, though shaped by Grinnell's informants and his own romantic view of the Plains.",
 "George Bird Grinnell; John H. Moore");

// ---- Albanian & Balkan ----
D("alecsandri","albanian","Vasile Alecsandri, Popular Poems: Ballads (Poezii poporale. Balade)",1852,"1852–1853","Printed in Iași in two parts.","Romanian",
 "The first great collection of Romanian folk ballads, which made famous Miorița, the shepherd who learns he will be murdered, and Master Manole, the builder who walls his wife into the monastery of Curtea de Argeș.",
 "Collected and, by his own description, 'corrected' by the poet Alecsandri, who reworked many texts.",
 "Foundational for Romanian literature; folklorists compare his versions with the hundreds of variants recorded later.",
 "Mircea Eliade (De Zalmoxis à Gengis-Khan, 1970); Adrian Fochi");
D("ispirescu","albanian","Petre Ispirescu, Legends or Tales of the Romanians (Legende sau basmele românilor)",1862,"tales published from 1862; collected edition 1882","Printed in Bucharest.","Romanian",
 "Romanian fairy tales written down by a Bucharest printer from storytellers he had heard, among them 'Youth without Age and Life without Death', in which a prince seeks a land where no one grows old.",
 "Ispirescu published the tales in newspapers and then in book form.",
 "The classic collection of Romanian wonder tales.",
 "Lazăr Șăineanu; Mircea Eliade");

// ---- Greek ----
D("phaedrus","greek","Plato, Phaedrus",-370,"c. 370 BCE","Medieval manuscripts, the oldest the Codex Clarkianus of 895 CE (Oxford, Bodleian Library, MS E. D. Clarke 39).","Greek",
 "A dialogue on love and rhetoric set by the river Ilissus outside Athens, containing several myths told by Socrates: the charioteer of the soul, the cicadas who were once men, and the Egyptian god Theuth offering writing to King Thamus.",
 "Written in Plato's middle period.",
 "Its myth of writing is central to modern debates about memory, orality and literacy.",
 "Harvey Yunis; G. R. F. Ferrari (Listening to the Cicadas, 1987)");

// ---- Egyptian ----
D("herodotus3","egypt","Herodotus, Histories book 3 (Cambyses in Egypt)",-430,"c. 430 BCE","Medieval manuscripts, the oldest the 10th-century Codex Laurentianus 70.3 in Florence.","Greek",
 "Tells of the Persian conquest of Egypt by Cambyses in 525 BCE, his madness and his wounding of the Apis bull, the story of Polycrates' ring, and the accession of Darius.",
 "Herodotus visited Egypt after the Persian conquest.",
 "Much of the Cambyses story reflects hostile Egyptian tradition; contemporary Egyptian records show an Apis bull buried with honour under Cambyses.",
 "David Asheri; Alan B. Lloyd");
D("pkrall","egypt","The Contest for the Armour of Inaros (Papyrus Krall)",150,"copied in the Roman period (2nd century CE)","Papyrus Krall, Austrian National Library, Vienna.","Demotic Egyptian",
 "A long Demotic story from the Inaros cycle: after the death of Inaros, prince of Heliopolis, his armour is seized by a rival, and the heroes of the Egyptian nomes fight a Homeric-style war to win it back.",
 "Set in the time of the Assyrian conquest of Egypt in the 7th century BCE, when local princes ruled the delta.",
 "Scholars debate how far these heroic tales were influenced by Greek epic.",
 "Friedhelm Hoffmann; Kim Ryholt");

// ---- Mesopotamian ----
D("ninkasihymn","mesopotamia","Hymn to Ninkasi",-1800,"Old Babylonian copies, c. 1800 BCE","School tablets from Nippur and elsewhere; edited by Miguel Civil (1964).","Sumerian",
 "A praise song to Ninkasi, goddess of beer, describing step by step how she bakes the bappir bread, soaks the malt and pours the filtered beer 'like the onrush of the Tigris and Euphrates'.",
 "Probably sung at drinking occasions; it is followed on the tablet by a drinking song.",
 "Famous as one of the oldest descriptions of brewing; scholars debate how literally it can be used as a recipe.",
 "Miguel Civil");
D("suntablet","mesopotamia","Sun God Tablet of Nabû-apla-iddina",-860,"c. 860–850 BCE","Found at Sippar by Hormuzd Rassam in 1881, packed in a clay box with clay impressions of its relief; British Museum, BM 91000.","Akkadian",
 "A stone tablet with a relief of the sun god Shamash enthroned, and an inscription telling how the god's ancient image was lost when enemies sacked Sippar, how the temple went for generations without it, and how a clay model found by the river allowed a new image to be made.",
 "Set up by King Nabû-apla-iddina of Babylon in the Ebabbar temple of Sippar.",
 "A key text for how Mesopotamians thought about divine statues; the relief may be a deliberate archaising work.",
 "Christopher Woods");

// ---- Canaanite ----
D("josephusapion","canaan","Josephus, Against Apion",95,"c. 95 CE","Greek manuscripts from the 11th century (Florence, Laurentian Library) and a Latin translation made for Cassiodorus in the 6th century.","Greek",
 "A defence of the antiquity of the Jews that quotes the lost Phoenician histories of Menander of Ephesus and Dius on the kings of Tyre: Hiram's building works, his riddle contest with Solomon, and the first celebration of the awakening of Heracles.",
 "Written in Rome by the Jewish historian against Greek and Egyptian critics.",
 "Our main window into the Tyrian king-list and its legends.",
 "John M. G. Barclay");

// ---- Celtic ----
D("echtrafergusa","celtic","The Adventure of Fergus mac Léti (Echtra Fergusa maic Léti)",750,"composed 8th century","Preserved within the Old Irish law collection Senchas Már, in later legal manuscripts in Dublin and London; edited by D. A. Binchy (1952).","Old Irish",
 "A tale used to illustrate a point of law: the king Fergus mac Léti, carried towards the sea by water-sprites, wins the power to travel under water, but must never enter Loch Rudraige; there a monster turns his face awry, and his blemish must be hidden for him to remain king.",
 "Embedded in a legal text on distraint; it tells how this procedure came to Ireland.",
 "Shows the rule that a blemished man cannot be king, and contains one of the earliest Irish references to leprechaun-like water beings (lúchorpáin).",
 "D. A. Binchy; Fergus Kelly");
D("lucianheracles","celtic","Lucian, Heracles (Ogmios)",165,"c. 165 CE","Medieval Greek manuscripts of Lucian's works.","Greek",
 "A short speech in which Lucian describes a painting he saw in Gaul of Ogmios, the Gaulish Heracles, an old man with lion-skin and club who draws a crowd of willing men by thin chains running from his tongue to their ears, which a Gaul explains as the power of eloquence.",
 "A prologue to one of Lucian's public lectures, written when he was no longer young.",
 "The only ancient description of the god Ogmios; scholars compare him with the Irish Ogma, inventor of ogham.",
 "Bernhard Maier; Miranda Green");

// ---- Mesoamerican ----
D("landa","mesoamerica","Diego de Landa, Account of the Things of Yucatán (Relación de las cosas de Yucatán)",1566,"written c. 1566","An abridged copy made c. 1660, in the Real Academia de la Historia, Madrid, found and published by Brasseur de Bourbourg (1864); edited by Alfred M. Tozzer (1941).","Spanish",
 "A Franciscan bishop's description of the Yucatec Maya: their calendar and writing, the Bacabs who hold up the sky, the coming of Kukulcan to Chichén Itzá, the sacred cenote into which offerings and people were thrown, and the ceremonies of the year.",
 "Written in Spain while Landa answered charges over his violent campaign against Maya religion, including the burning of books at Maní in 1562.",
 "Indispensable for the decipherment of Maya writing and calendar, though written by the man who destroyed many Maya books.",
 "Alfred M. Tozzer; Inga Clendinnen (Ambivalent Conquests, 1987)");

// ---- Japanese ----
D("hearnkwaidan","japanese","Lafcadio Hearn, Kwaidan: Stories and Studies of Strange Things",1904,"1904","Published in Boston by Houghton Mifflin.","English",
 "Japanese ghost stories retold in English from older books and from what Hearn heard: Mimi-nashi Hōichi, the blind biwa player whose ears are torn off by the ghosts of the Heike, Yuki-onna the snow woman, and others.",
 "Written in the last year of Hearn's life, with the help of his Japanese wife Koizumi Setsu, who told him many of the stories.",
 "The most famous Western retelling of Japanese supernatural lore; Hearn's sources for some stories are known, others are not.",
 "Sukehiro Hirakawa; Roger Keyes");

// ---- Jewish pseudepigrapha ----
D("threebaruch","pseudepigrapha","3 Baruch (Greek Apocalypse of Baruch)",150,"1st–3rd century CE","Greek manuscripts (one in the British Library, Add. 10073) and a Slavonic version.","Greek",
 "Baruch, weeping for Jerusalem, is led by an angel through five heavens: he sees the builders of the Tower punished, the serpent that drinks the sea, the phoenix that shields the earth from the sun's rays, and Michael receiving the prayers of the righteous.",
 "A Jewish work reworked by Christians, written after the destruction of the Temple in 70 CE.",
 "Scholars debate how much of the text is Jewish and how much Christian.",
 "H. E. Gaylord; Daniel C. Harlow");

// ---- Gnostic ----
D("zostrianos","gnostic","Zostrianos (Nag Hammadi VIII,1)",350,"Greek original 3rd century; Coptic copy 4th century","Nag Hammadi Codex VIII, Coptic Museum, Cairo; badly damaged.","Coptic (translated from Greek)",
 "The longest Sethian revelation: the seer Zostrianos, despairing, is carried up by an angel of knowledge through the aeons, baptised in each, and taught the structure of the heavenly world before returning to preach.",
 "Plotinus' student Porphyry says that a book of Zostrianos circulated among Gnostics in Rome and was refuted in Plotinus' circle.",
 "Important for the relation between Gnostic and Platonist thought in the 3rd century.",
 "John D. Turner; Bentley Layton");

// ---- parallels ----
MS.parallels.push(
 { id:"manysuns", title:"Too many suns: the archers of East and Southeast Asia", v:"shared",
   bible:"—", quran:"—", texts:["huainanzi","cheonjiwang","moribanzoku","butterflymother"],
   same:"Across China, Korea, Taiwan and the Hmong-Miao world, stories tell of a time when several suns (and often several moons) scorched the earth, until an archer shot down all but one. In Chinese texts the archer is Yi; in the Jeju shaman song the twins Daebyeol and Sobyeol shoot the extra sun and moon; Atayal and Bunun stories send a party or a father to shoot one sun; in Miao songs the last sun hides and must be coaxed back.",
   diff:"The number of suns, the archer and the outcome differ: in China ten suns become one, in Taiwan the wounded sun becomes the moon, and the Hmong-Miao versions add the rooster who calls the frightened sun out again.",
   view:"Scholars generally treat this as a regional motif spread among neighbouring peoples over a long time, perhaps tied to rice-growing cultures; attempts to link it to real astronomical events are speculative." }
);
add("flood",["savinamiao","butterflymother","grahamchuanmiao"]);
add("walledwife",["alecsandri"]);
add("timelost",["ispirescu"]);
add("heavenhell",["threebaruch","kruake"]);
add("babel",["threebaruch"]);
add("phoenix",["threebaruch"]);
})();
