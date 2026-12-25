// Batch 2026-12-25 02:52 run — new Taiwanese Indigenous tradition, 60 new documents, 1 new parallel
(function(){
function D(id,t,name,yr,date,copy,lang,what,context,scholars,who,flag){var o={id:id,t:t,name:name,yr:yr,date:date,copy:copy,lang:lang,what:what,context:context,scholars:scholars,who:who};if(flag)o.flag=flag;MS.texts.push(o);}
function add(pid, ids){ var p=MS.parallels.find(function(x){return x.id===pid}); if(p) ids.forEach(function(i){ if(p.texts.indexOf(i)<0) p.texts.push(i); }); }

MS.traditions.push(
 { id:"taiwanese", name:"Taiwanese Indigenous", region:"Taiwan and Orchid Island (Lanyu)", span:"recorded 1603 – present",
   intro:"Before Chinese settlement, Taiwan belonged to Austronesian-speaking peoples — the Atayal, Seediq, Saisiyat, Bunun, Tsou, Paiwan, Rukai, Puyuma, Amis, Tao (Yami), the lowland Siraya and others. Linguists regard Taiwan as the homeland from which the Austronesian languages spread across the Pacific and Indian Oceans. Their myths tell of ancestors born from a split rock, from bamboo or from the sun's eggs, of expeditions to shoot down one of two suns, of floods survived in a wooden mortar, and of the little dark people the Saisiyat still placate in the paSta'ay.",
   evidence:"A Ming eyewitness account (1603) and a Dutch missionary report (1628); then the great Japanese colonial surveys (1913–1921) and the texts recorded in the original languages by Ogawa Naoyoshi and Asai Erin (1935). Communities continue to tell and perform these traditions today.",
   caveat:"Almost everything was written down by outsiders in the 17th and 20th centuries; each people, and often each village, has its own version, and the Japanese surveys were made for colonial administration.",
   read:[["Council of Indigenous Peoples, Taiwan","https://www.cip.gov.tw/"],["William Campbell, Formosa under the Dutch (Internet Archive)","https://archive.org/search?query=Formosa+under+the+Dutch+Campbell"]] }
);

// ---- Taiwanese Indigenous (new) ----
D("candidius","taiwanese","Georgius Candidius, Discourse on the Island of Formosa",1628,"1628","Dutch manuscript report among the records of the Dutch East India Company (VOC), Nationaal Archief, The Hague; English translation by William Campbell, Formosa under the Dutch (1903).","Dutch",
 "The first Protestant missionary on Taiwan, stationed at the Siraya village of Sinkan, describes the lowland Siraya: their villages and councils, the priestesses (inibs) who make offerings and fall into trance, the gods they honour, and their belief that the souls of the dead must cross a narrow bamboo bridge over a pit of filth, from which the wicked fall.",
 "Written for the Dutch East India Company a few years after it built Fort Zeelandia (1624) on the southwest coast.",
 "The oldest detailed description of an Austronesian religion of Taiwan, made before missions and Chinese settlement transformed Siraya life.",
 "William Campbell (translation, 1903); Leonard Blussé and Natalie Everts (The Formosan Encounter, 1999–2010)");
D("dongfanji","taiwanese","Chen Di, Record of the Eastern Barbarians (Dongfan ji)",1603,"1603","Preserved in the anthology Minhai zengyan compiled for the Ming admiral Shen Yourong; translated by Laurence G. Thompson (1964).","Classical Chinese",
 "A Ming scholar who sailed with Shen Yourong's 1603 expedition against Japanese pirates describes the people of southwestern Taiwan: villages without chiefs, age-grades of young men, deer hunts, headhunting, tattooing and marriage customs.",
 "Written on Chen Di's return to Fujian after a short stay on the coast of Taiwan in the winter of 1602–1603.",
 "The earliest eyewitness account of Taiwan's indigenous peoples; it says little of myth but fixes the world in which the later-recorded stories were told.",
 "Laurence G. Thompson (translation, 1964)");
D("banzokuchosa","taiwanese","Banzoku chōsa hōkokusho (Reports on the Investigation of the Aboriginal Tribes)",1913,"1913–1921","Printed in eight volumes in Taipei by the Temporary Commission for the Investigation of Old Customs of Taiwan; copies in Taiwanese and Japanese libraries.","Japanese",
 "Ethnographic reports, people by people, compiled by Sayama Yūkichi, Kojima Yoshimichi and others for the Japanese colonial government, with origin stories, flood myths, sun-shooting tales, ritual songs and genealogies from the Amis, Tsou, Bunun, Paiwan, Saisiyat and other peoples.",
 "Commissioned after Japan took Taiwan in 1895, as part of a programme to understand and govern the mountain peoples.",
 "Still the largest early record of Taiwanese indigenous oral tradition, though shaped by colonial administrative aims.",
 "Sayama Yūkichi; Kojima Yoshimichi; Paul D. Barclay (Outcasts of Empire, 2018)");
D("ogawaasai","taiwanese","Ogawa Naoyoshi and Asai Erin, Myths and Legends of the Formosan Native Tribes in Their Own Languages (Gengo ni yoru Taiwan Takasagozoku densetsushū)",1935,"1935","Published by the Institute of Linguistics, Taihoku Imperial University (now National Taiwan University), Taipei.","Formosan languages with Japanese translation",
 "Hundreds of texts dictated in their own languages by Atayal, Saisiyat, Bunun, Tsou, Rukai, Paiwan, Puyuma, Amis and Yami speakers, with interlinear Japanese translation: creation, flood, the shooting of the sun, origins of millet and of rituals.",
 "The two linguists spent years recording each Formosan language to compare them with the Austronesian languages of the Philippines and Indonesia.",
 "The first large corpus of Formosan myths in the original languages and a foundation of Austronesian linguistics.",
 "Ogawa Naoyoshi; Asai Erin; Paul Jen-kuei Li");
D("moribanzoku","taiwanese","Mori Ushinosuke, Taiwan banzokushi (Ethnography of the Taiwan Aborigines), volume 1",1917,"1917","Published in Taipei by the Temporary Commission for the Investigation of Old Customs of Taiwan.","Japanese",
 "Mori, who walked the mountains of Taiwan for over twenty years, describes the Atayal: their origin from a rock that split open, the expedition to shoot down one of the two suns, facial tattooing, headhunting and the rules of the ancestral law (gaga).",
 "Part of the colonial survey; Mori was also the first to photograph many mountain villages.",
 "A detailed early ethnography of the Atayal, written by an observer who was unusually sympathetic to the peoples he studied.",
 "Mori Ushinosuke; Paul D. Barclay");

// ---- African diaspora ----
D("drumsshadows","afrodiaspora","Drums and Shadows: Survival Studies among the Georgia Coastal Negroes",1940,"1940","Published by the University of Georgia Press (1940); compiled by the Savannah Unit of the Georgia Writers' Project, Works Progress Administration.","English",
 "Interviews with elderly Black residents of Savannah and the Georgia Sea Islands about conjure, spirits, drums, burial customs and the memory of Africans who flew home to Africa or walked into the water at Ibo Landing.",
 "Collected in the late 1930s by a New Deal writers' project looking for African 'survivals' in the Gullah-Geechee coast.",
 "A principal source for the Flying African tradition, though the interviewers' framing and leading questions have been criticised.",
 "Mary Granger (supervisor); Charles Joyner (introduction, 1986); Michael A. Gomez");
D("uncleremus","afrodiaspora","Joel Chandler Harris, Uncle Remus: His Songs and His Sayings",1880,"1880","First edition New York: D. Appleton, 1880 (dated 1881).","English (Georgia dialect)",
 "Animal tales that a white Atlanta journalist heard from Black storytellers in Georgia, put in the mouth of the fictional Uncle Remus: Brer Rabbit outwits Brer Fox and Brer Wolf, sticks to the Tar-Baby and escapes by begging not to be thrown into the briar patch.",
 "Published in the Reconstruction-era South, first as newspaper columns in the Atlanta Constitution.",
 "Preserves African American trickster tales with close West and Central African parallels, but in a plantation-nostalgia frame that is now widely criticised.",
 "Alan Dundes; John W. Roberts (From Trickster to Badman, 1989)");
D("hurstonmules","afrodiaspora","Zora Neale Hurston, Mules and Men",1935,"1935","First edition Philadelphia: J. B. Lippincott, 1935.","English",
 "An anthropologist trained by Franz Boas records folktales in her home town of Eatonville and the labour camps of Polk County, Florida, and describes her apprenticeship to hoodoo doctors in New Orleans, including the legend of Marie Laveau.",
 "Based on fieldwork of 1927–1932, funded in part by a private patron.",
 "The first collection of African American folklore by a Black scholar, and a classic of participant ethnography.",
 "Robert E. Hemenway; Carla Kaplan");
D("beckwithroadways","afrodiaspora","Martha Warren Beckwith, Black Roadways: A Study of Jamaican Folk Life",1929,"1929","First edition Chapel Hill: University of North Carolina Press, 1929.","English",
 "Fieldwork among rural Jamaicans on obeah and myal, Revival, wakes and the 'nine-night', and the duppy, the shadow of the dead that haunts the silk-cotton tree, with spectres such as the rolling calf.",
 "Written by the folklorist who also published Jamaica Anansi Stories (1924) and later Hawaiian Mythology (1940).",
 "An early systematic description of Jamaican belief, valuable for its many quoted informants.",
 "Martha Warren Beckwith; Diane J. Austin-Broos");

// ---- Amazigh ----
D("albakri","amazigh","al-Bakrī, Book of Routes and Realms (Kitāb al-masālik wa-l-mamālik)",1068,"1068 CE","Medieval manuscripts; the North African section was edited by William MacGuckin de Slane (Algiers, 1857).","Arabic",
 "An Andalusian geographer describes North and West Africa, including the Barghawāṭa of the Atlantic coast of Morocco, whose prophet Ṣāliḥ ibn Ṭarīf gave them a scripture of eighty sūras in their own Berber language and promised to return as the Mahdi, and the kingdom of Ghana.",
 "Compiled in Córdoba from earlier written reports and travellers' accounts; al-Bakrī himself never visited Africa.",
 "The fullest account of the Barghawāṭa religion, a Berber revealed faith that lasted from the 8th to the 11th century.",
 "William MacGuckin de Slane; Nehemia Levtzion and J. F. P. Hopkins (Corpus of Early Arabic Sources for West African History, 1981)");
D("frobeniuskabyle","amazigh","Leo Frobenius, Volksmärchen der Kabylen",1921,"1921–1922","Published in three volumes in the Atlantis series, Jena: Eugen Diederichs.","German (from Kabyle)",
 "Myths, tales and legends collected among the Kabyle Berbers of Algeria before the First World War, including the first man and woman under the earth, the primeval buffalo Itherther and heifer Thamuatz from whom the wild animals descend, and the ant that taught people to grind grain.",
 "Part of Frobenius' huge Atlantis series of African folk literature.",
 "The most-cited source for Kabyle cosmogony; Frobenius' methods and free editing have been questioned.",
 "Leo Frobenius; Douglas C. Fox (African Genesis, 1937)");
D("laoust","amazigh","Émile Laoust, Mots et choses berbères",1920,"1920","First edition Paris: Augustin Challamel, 1920.","French (with Berber texts)",
 "A study of Moroccan Berber vocabulary and the customs behind it — farming, the house, the seasons — recording rain processions in which women carry a ladle dressed as a bride, Taghonja, the bride of Anzar the rain.",
 "Written by a French linguist working in the Protectorate of Morocco.",
 "A foundational record of Amazigh agrarian ritual; later studies of the Anzar rites build on it.",
 "Émile Laoust");

// ---- Basque ----
D("altabiskar","basque","The Song of Altabiskar (Altabiskarko kantua)",1834,"published 1834","First published in Paris in 1834 by Eugène Garay de Monglave.","Basque (with French)",
 "A 'war song' presented as an ancient Basque poem about the destruction of Charlemagne's rearguard at Roncesvalles in 778: the Basques gather on the heights of Altabiskar and roll rocks down on the invaders.",
 "Written in French by Garay de Monglave and put into Basque by Louis Duhalde, in the fashion created by Macpherson's Ossian.",
 "Shown to be a modern composition by Jean-François Bladé (1866) and others, though it was long printed as genuine.",
 "Jean-François Bladé; Jon Juaristi","forgery");
D("chahoaitor","basque","Augustin Chaho, Aitor: A Cantabrian Legend (Aitor, légende cantabre)",1845,"1845","Published in French by Chaho in 1845.","French",
 "Chaho tells of Aitor, the patriarch of the Basques, who survived the Flood in the mountains and from whom all Basques descend, and of the primeval faith of his people.",
 "A romantic writer from Soule, Chaho presented his own invention as recovered national tradition.",
 "No such legend existed before Chaho, but 'the sons of Aitor' became a common phrase in Basque nationalism; Jon Juaristi traced the invention.",
 "Jon Juaristi (El linaje de Aitor, 1987)","forgery");

// ---- Etruscan ----
D("tombbulls","etruscan","Tomb of the Bulls, Tarquinia",-540,"c. 540–530 BCE","Painted chamber tomb in the Monterozzi necropolis, Tarquinia, in place.","Etruscan (painted inscription)",
 "The oldest of the painted tombs of Tarquinia with a Greek myth: Achilles waits in ambush behind a fountain as the Trojan prince Troilus rides up on his horse; above are bulls and erotic scenes.",
 "Made for a leading family of Tarquinia when Greek painted pottery and stories were pouring into Etruria.",
 "Shows that the Trojan cycle had been adopted into Etruscan funerary art by the 6th century BCE.",
 "Stephan Steingräber; Jean-René Jannot");
D("censorinus","etruscan","Censorinus, On the Birthday (De die natali)",238,"238 CE","Carolingian manuscripts, the oldest of the 8th–9th century.","Latin",
 "A treatise on time written as a birthday gift, which reports from Varro and the 'Tuscan histories' that the Etruscan nation had been allotted ten saecula, each lasting as long as the longest life of anyone born at its start, and that the gods marked the end of each with portents.",
 "Written in Rome in the reign of Gordian III.",
 "Our clearest statement of the Etruscan doctrine of ages, which Romans linked to the end of Etruria.",
 "Jean-René Jannot; Nancy Thomson de Grummond");

// ---- Greek ----
D("strabo","greek","Strabo, Geography",20,"c. 7 BCE – 23 CE","Medieval Greek manuscripts (the oldest for books 1–9 is Paris, Bibliothèque nationale, gr. 1397, 10th century) and fragments of a 5th-century palimpsest.","Greek",
 "A Greek geographer from Amaseia in Pontus describes the known world region by region, with local legends: the Colchians who catch gold dust in fleeces, Prometheus' chains in the Caucasus, the Amazons and Gargarians, the Thessalian Armenus who gave Armenia its name, and the island near the Loire where women re-roof their temple in a single day.",
 "Written under Augustus and Tiberius, drawing on Eratosthenes, Posidonius and earlier historians.",
 "A treasury of rationalised myth and local tradition from the Atlantic to India.",
 "Duane W. Roller (translation, 2014); Daniela Dueck");
D("callimachusfrag","greek","Callimachus, Aetia and Hecale (papyrus fragments)",-245,"c. 270–245 BCE","Known from papyri from Oxyrhynchus and elsewhere in Egypt (1st–7th century CE), a wooden tablet in Vienna with part of the Hecale, and quotations; Catullus 66 translates the Lock of Berenice.","Greek",
 "Callimachus' learned poems on the 'causes' of cults and customs, ending with the lock of Queen Berenice that became a constellation, and the Hecale, on the old woman who sheltered Theseus on his way to fight the bull of Marathon.",
 "Composed in Ptolemaic Alexandria by the scholar-poet of the Museum.",
 "Reconstructed piece by piece from papyri over the last century; it shaped Roman poetry from Catullus to Ovid.",
 "Rudolf Pfeiffer (edition, 1949–1953); Adrian S. Hollis (Hecale, 1990); Annette Harder (Aetia, 2012)");

// ---- Roman ----
D("livy2","roman","Livy, History of Rome, books 2–5",-25,"c. 27–20 BCE","Medieval manuscripts of the first ten books, descended from a late-antique edition corrected by the Nicomachi around 400 CE.","Latin",
 "The early Republic from the expulsion of the kings to the Gallic sack: Horatius at the bridge, Mucius Scaevola, Cloelia, Coriolanus and his mother, Camillus and the geese of Juno.",
 "Written under Augustus as patriotic history, from older annalists.",
 "The classic form of the legends of the early Republic, which Livy himself says belong more to poetry than to reliable records.",
 "R. M. Ogilvie (commentary, 1965); T. J. Cornell");

// ---- Mesopotamia ----
D("esarhaddonbabylon","mesopotamia","Black Stone of Esarhaddon and Babylon inscriptions",-679,"c. 680–676 BCE","The 'Black Stone' (British Museum) and clay prisms and cylinders of Esarhaddon from Babylon and elsewhere.","Akkadian",
 "Esarhaddon explains why Babylon had been destroyed by his father Sennacherib: Marduk was angry and wrote seventy years as the term of its desolation, but then relented and turned the tablet over, so that seventy became eleven and the king could rebuild the city.",
 "Written as Esarhaddon began rebuilding Babylon to win over its people after the sack of 689 BCE.",
 "A famous case of a divine decree reinterpreted, compared with the seventy years of Jeremiah.",
 "Erle Leichty (RINAP 4, 2011); Barbara Nevling Porter");

// ---- Hittite ----

// ---- Hittite ----
D("mursiliaphasia","hittite","Muršili's Aphasia (CTH 486)",-1300,"c. 1300 BCE (Muršili II); tablet 13th century","Clay tablet from Ḫattuša (KBo 4.2).","Hittite",
 "King Muršili II tells how, travelling in a storm, he was frightened by the thunder and his speech 'became small' and his mouth went askew; years later oracles blamed the Storm-god, and an ox was adorned and sent to the god's temple at Kummanni as a substitute to carry the illness away.",
 "A royal ritual record kept in the archives of the Hittite capital.",
 "Often cited as the earliest description of a stroke, and a vivid example of Hittite substitution ritual.",
 "Albrecht Goetze and Holger Pedersen (1934)");

// ---- Armenian / Caucasian ----
D("shatberdi","caucasian","Shatberdi Collection (with the Conversion of Kartli)",973,"copied 973–976 CE","Manuscript S-1141 of the Korneli Kekelidze National Centre of Manuscripts, Tbilisi.","Old Georgian",
 "A great miscellany copied at the monastery of Shatberdi in Tao-Klarjeti, which preserves the oldest version of the Conversion of Kartli (Mokʻcevay Kʻartʻlisay): how the captive woman Nino came to Mtskheta, healed Queen Nana and converted King Mirian.",
 "Copied in the Georgian monasteries of the southwest under the Bagrationi princes.",
 "The earliest form of the Nino legend, older than the version in the Georgian Chronicles.",
 "Stephen H. Rapp Jr.; Constantine B. Lerner");

// ---- Turkic ----
D("alpamysh","turkic","Alpamysh (Uzbek version of Fozil Yo'ldosh)",1922,"recorded 1922; published 1939","Recorded from the bard Fozil Yo'ldosh o'g'li in 1922 and first printed in Tashkent in 1939.","Uzbek",
 "The hero Alpamysh rides to the land of the Kalmyks to win his betrothed Barchin, is later imprisoned in a pit for seven years, escapes and returns home in disguise just as a rival is about to marry his wife.",
 "Sung by professional bards (bakhshi); the epic is also known in Kazakh, Karakalpak, Bashkir and Altai versions.",
 "A central Turkic epic often compared with the return of Odysseus.",
 "Karl Reichl; H. B. Paksoy");
D("radloffproben","turkic","Wilhelm Radloff, Proben der Volkslitteratur der türkischen Stämme",1866,"1866–1904","Ten volumes, St Petersburg: Imperial Academy of Sciences.","Turkic languages with German translation",
 "Texts recorded by Radloff from Altai, Kazakh, Kyrgyz and other Turkic singers, including Kyrgyz epics of Manas and Er Töshtük, the hero who journeys through the underworld.",
 "Collected during Radloff's travels in Siberia and Central Asia from the 1860s.",
 "The foundation of the study of Turkic oral epic.",
 "Wilhelm Radloff; Karl Reichl");

// ---- Siberian ----
D("lehtisalo","siberian","Toivo Lehtisalo, Entwurf einer Mythologie der Jurak-Samojeden",1924,"1924","Helsinki: Société Finno-Ougrienne (Mémoires 53), 1924.","German",
 "A survey of the religion of the Nenets (Yurak Samoyeds) of the tundra: the sky god Num, the death-bringing Nga, the earth-diving bird, the sacred stones and idols, and the shaman's journeys.",
 "Based on Lehtisalo's fieldwork among the Nenets in 1911–1912 and 1914.",
 "Still a principal source for Nenets myth.",
 "Toivo Lehtisalo; Juha Pentikäinen");
D("holmbergsiberian","siberian","Uno Holmberg, Finno-Ugric and Siberian Mythology (The Mythology of All Races, vol. 4)",1927,"1927","Boston: Archaeological Institute of America and Marshall Jones, 1927.","English",
 "A survey of the myths of the Finno-Ugric and Siberian peoples — earth-diver creation, the world pillar and the tree, the swan maiden ancestress, the first shaman, the bear cult and the land of the dead — drawn from Russian, Finnish and Hungarian field reports.",
 "Written by the Finnish scholar (later Uno Harva) for a series covering the world's mythologies.",
 "Dated in method, but still the most-used overview of Siberian and Uralic myth in English.",
 "Uno Harva (Holmberg)");

// ---- Tibetan ----
D("manikabum","tibetan","The Collected Works on the Maṇi (Maṇi bka' 'bum)",1200,"compiled 12th–13th century","Tibetan block prints and manuscripts; the collection is attributed to Songtsen Gampo and was revealed by treasure-finders.","Tibetan",
 "Teachings and stories centred on Avalokiteśvara and the mantra oṃ maṇi padme hūṃ, including how the bodhisattva's head shattered from grief at the endless suffering of beings and was remade with eleven faces and a thousand arms.",
 "Assembled by several treasure-revealers to present Tibet as the special field of Avalokiteśvara.",
 "Central to the cult of Avalokiteśvara, embodied in the Dalai Lamas.",
 "Matthew T. Kapstein");
D("bardothodol","tibetan","Liberation through Hearing in the Intermediate State (Bar do thos grol, 'Tibetan Book of the Dead')",1350,"revealed 14th century","Treasure text revealed by Karma Lingpa; known from later manuscripts and block prints; English version by Kazi Dawa Samdup and W. Y. Evans-Wentz (1927).","Tibetan",
 "A text read aloud to the dying and dead, guiding the consciousness through the forty-nine days of the bardo: the clear light, the peaceful and wrathful deities, and the lights that lead to rebirth.",
 "Part of a larger cycle of the Nyingma school, the Peaceful and Wrathful Deities.",
 "Made famous in the West by Evans-Wentz; scholars stress that it was one ritual text among many.",
 "Bryan J. Cuevas; Donald S. Lopez Jr.");
D("kalachakra","tibetan","Kālacakra Tantra and its commentary the Vimalaprabhā",1027,"early 11th century (Tibetan era begins 1027)","Sanskrit manuscripts in Nepal and translations in the Tibetan canon.","Sanskrit and Tibetan",
 "A tantra said to have been taught by the Buddha to King Sucandra of Śambhala, with astronomy, medicine and a prophecy: the twenty-fifth Kalkī king of Śambhala, Raudra Cakrin, will defeat the barbarians in a final war and restore the dharma.",
 "Appeared in northern India shortly before the Muslim conquests; brought to Tibet in the 11th century.",
 "The source of the Shambhala legend; its calendar still governs Tibetan reckoning.",
 "John Newman; Vesna A. Wallace");

// ---- Southeast Asian ----
D("calonarang","southeastasian","Calon Arang",1540,"manuscript dated 1540 CE","Palm-leaf (lontar) manuscript in the Leiden University Library; edited by R. M. Ng. Poerbatjaraka (1926).","Old Javanese",
 "The widow Calon Arang of Girah, a witch whose daughter no man dares to marry, sends plague over King Erlangga's land until the holy man Mpu Bharadah takes her magic book and defeats her.",
 "Set in the reign of the East Javanese king Erlangga (11th century); still performed in Balinese dance-drama.",
 "The source of the Balinese Rangda and Barong drama of witch and healer.",
 "R. M. Ng. Poerbatjaraka");
D("vietdienulinh","southeastasian","Việt điện u linh tập (Collection of the Departed Spirits of the Viet Realm)",1329,"preface dated 1329","Later manuscripts and printed editions in classical Chinese.","Classical Chinese",
 "Biographies of the spirits and heroes worshipped in Vietnamese temples, compiled by Lý Tế Xuyên: the Trưng sisters, the giant Lý Ông Trọng, King Lý Phật Tử and many mountain and river gods.",
 "Compiled under the Trần dynasty, when Vietnam had just repelled the Mongol invasions.",
 "With the Lĩnh Nam chích quái, the foundation of Vietnamese sacred history.",
 "Keith W. Taylor; Liam C. Kelley");
D("bartonifugao","southeastasian","R. F. Barton, The Mythology of the Ifugaos",1955,"1955","Philadelphia: American Folklore Society (Memoirs 46), 1955.","English (from Ifugao)",
 "Myths recited by Ifugao priests of the rice terraces of northern Luzon: the flood that left only the brother and sister Wigan and Bugan, the origins of rice and of the rituals, and the deities of the sky and underworld.",
 "Based on Barton's decades of fieldwork among the Ifugao from 1906.",
 "The main collection of Ifugao myth; the recited myths form part of the rituals themselves.",
 "R. F. Barton");

// ---- South American ----
D("kochgrunberg","southamerican","Theodor Koch-Grünberg, Vom Roroima zum Orinoco, vol. 2: Mythen und Legenden der Taulipang und Arekuna-Indianer",1924,"1924","Stuttgart: Strecker und Schröder, 1924 (volume 2 of 5, 1916–1928).","German (from Pemon)",
 "Myths of the Pemon peoples of the Roraima region told by Akuli and Mayuluaípu: the trickster hero Makunaima and his brothers, the felling of the world tree Wazaká and the flood, and the origin of the stars.",
 "Recorded during Koch-Grünberg's expedition of 1911–1913.",
 "The source used by Mário de Andrade for his novel Macunaíma (1928).",
 "Theodor Koch-Grünberg; Lúcia Sá (Rain Forest Literatures, 2004)");
D("colbacchini","southamerican","Antonio Colbacchini and César Albisetti, Os Boróros Orientais",1942,"1942","São Paulo: Companhia Editora Nacional (Brasiliana), 1942.","Portuguese",
 "Salesian missionaries' ethnography of the Bororo of Mato Grosso, with myths including the bird-nester abandoned on a cliff by his father, who returns with the rain that puts out every fire but one.",
 "Based on decades of mission work among the Bororo.",
 "The bird-nester myth became 'M1', the key myth of Lévi-Strauss' Mythologiques (1964).",
 "César Albisetti; Claude Lévi-Strauss");
D("nimuendajuapinaye","southamerican","Curt Nimuendajú, The Apinayé",1939,"1939","Washington: Catholic University of America (Anthropological Series 8), 1939; translated by Robert Lowie.","English (from Portuguese)",
 "An ethnography of the Gê-speaking Apinayé of central Brazil, with the myths of Sun and Moon and of the boy stranded on a cliff who is rescued by the jaguar and brings home cooking fire.",
 "Based on Nimuendajú's fieldwork of the 1920s–1930s.",
 "Its jaguar-fire myth is one of the core myths of Lévi-Strauss' The Raw and the Cooked.",
 "Curt Nimuendajú; Terence Turner");

// ---- Scythian ----
D("luciantoxaris","scythian","Lucian, Toxaris, or Friendship",163,"c. 160s CE","Medieval Greek manuscripts of Lucian's works.","Greek",
 "A Greek and a Scythian each tell five stories of true friendship; the Scythian Toxaris says his people honour Orestes and Pylades as gods of friendship, swear by the wind and the sword, and seal brotherhood by drinking each other's blood.",
 "Written by the Syrian satirist for Greek readers of the Roman Empire.",
 "A literary dialogue, but it preserves Greek ideas of Scythian oath and friendship customs, some of which Herodotus also describes.",
 "A. M. Harmon (Loeb, 1936)");

// ---- Melanesian ----
D("lawrencecargo","melanesian","Peter Lawrence, Road Belong Cargo",1964,"1964","Manchester: Manchester University Press, 1964.","English",
 "A study of the cargo movements of the southern Madang district of New Guinea, with the myth of the brothers Manup and Kilibob, which local prophets reinterpreted to explain the wealth of the Europeans.",
 "Based on fieldwork of 1949–1953 and the life of the prophet Yali.",
 "The classic study of how myth and new religion interacted under colonial rule.",
 "Peter Lawrence; Kenelm Burridge");
D("kramernevermann","melanesian","Augustin Krämer and Hans Nevermann, Ralik-Ratak (Marshall-Inseln)",1938,"1938","Hamburg: Friederichsen, de Gruyter (Ergebnisse der Südsee-Expedition 1908–1910), 1938.","German",
 "Ethnography of the Marshall Islands with myths and navigational lore, including the mother Loktanur and her sons, the canoe race won by the youngest, Jebro, who took his mother aboard and was given the first sail.",
 "Part of the German South Seas Expedition reports.",
 "The main early source for Marshallese myth.",
 "Augustin Krämer");

// ---- Korean / Chinese ----
D("gujinzhu","chinese","Cui Bao, Notes on Things Old and New (Gujin zhu)",300,"c. 300 CE","Transmitted text in Chinese collectanea.","Classical Chinese",
 "A Jin-dynasty glossary of names and things, which tells the origin of the song Konghou yin: a Korean ferryman saw a white-haired madman walk into the river and drown while his wife sang and followed him.",
 "Written by a Jin official; the story is set in the Chinese commandery of Lelang in Korea.",
 "Preserves the oldest Korean song known by name, Gongmudoha ('Do not cross the river').",
 "Peter H. Lee");
D("lienuzhuan","chinese","Liu Xiang, Biographies of Exemplary Women (Lienü zhuan)",-18,"c. 18 BCE","Transmitted text (with later additions); illustrated printings from the Song dynasty.","Classical Chinese",
 "Over a hundred stories of virtuous, wise or wicked women of early China, among them the wife of Qi Liang, whose weeping at the city wall where her husband had fallen made the wall collapse.",
 "Compiled by the Han imperial librarian as moral instruction for the court.",
 "The earliest written form of what became the Meng Jiangnü legend of the Great Wall.",
 "Anne Behnke Kinney (translation, 2014); Wilt L. Idema");
D("miaoshanstele","chinese","Jiang Zhiqi's stele of Princess Miaoshan at Xiangshan",1100,"1100 CE","Composed for the Xiangshan monastery in Henan; the text survives in part through later steles and copies.","Classical Chinese",
 "The life of Princess Miaoshan, who refused to marry, was persecuted by her father, and gave her own eyes and arms to heal him, revealing herself as the thousand-armed, thousand-eyed Guanyin.",
 "Composed by the prefect Jiang Zhiqi from a story given to him by a monk at the Xiangshan monastery.",
 "Glen Dudbridge showed that this is the earliest form of the legend that made Guanyin a Chinese princess.",
 "Glen Dudbridge (The Legend of Miaoshan, 1978)");

// ---- Arabian ----
D("azraqi","arabian","al-Azraqī, Reports about Mecca (Akhbār Makka)",865,"9th century (al-Azraqī died c. 865)","Medieval manuscripts; edited by Ferdinand Wüstenfeld (1858).","Arabic",
 "A history of Mecca and the Kaʿba from Adam to the author's own day: the Black Stone that came down from Paradise white and was blackened by human sins, the standing-place of Abraham with his footprints, Isāf and Nāʾila, and the idols of the Kaʿba.",
 "Compiled by a Meccan family of scholars from earlier oral and written reports.",
 "The main early source for the sacred history and pre-Islamic cults of Mecca.",
 "G. R. Hawting; Uri Rubin");
D("masudi","arabian","al-Masʿūdī, The Meadows of Gold (Murūj al-dhahab)",947,"947 CE (revised 956)","Medieval manuscripts; edited by Barbier de Meynard and Pavet de Courteille (1861–1877).","Arabic",
 "A universal history and geography that tells of the vanished peoples of Arabia — ʿĀd, Thamūd, the many-columned city of Iram built by Shaddād ibn ʿĀd — and of jinn, ghouls and the half-men called nasnās.",
 "Written by a widely travelled Baghdadi scholar who visited India, East Africa and the Caspian.",
 "A rich anthology of the legends Muslims told about pre-Islamic Arabia, which al-Masʿūdī often reports with scepticism.",
 "Tarif Khalidi; Paul Lunde and Caroline Stone (translation, 1989)");
D("aghani","arabian","Abū l-Faraj al-Iṣfahānī, The Book of Songs (Kitāb al-Aghānī)",960,"10th century (author died c. 967)","Medieval manuscripts; printed at Būlāq, Cairo (1868).","Arabic",
 "A vast anthology of songs and the lives of poets, with the pre-Islamic outlaw poets such as Taʾabbaṭa Sharran, who boasted of wrestling a ghoul in the desert and carrying it home.",
 "Compiled at the Buyid and Umayyad courts from earlier transmitters.",
 "Indispensable for pre-Islamic poetry and the beliefs it reflects.",
 "Hilary Kilpatrick");
D("jahiz","arabian","al-Jāḥiẓ, The Book of Animals (Kitāb al-Ḥayawān)",850,"9th century (author died 868–869)","Medieval manuscripts; edited by ʿAbd al-Salām Hārūn (1938–1945).","Arabic",
 "A vast work on animals that also discusses the jinn, ghouls and siʿlāt, and the Arab tales of men who married them, such as the clan said to descend from a siʿlāt who fled at the sight of lightning.",
 "Written by the great prose stylist of Basra, a Muʿtazilite rationalist who often mocks the beliefs he records.",
 "A key source for Arabic lore about the jinn.",
 "Charles Pellat; Amira El-Zein");

// ---- Finnish, Baltic & Uralic ----
D("grunau","finnish","Simon Grunau, Prussian Chronicle (Preussische Chronik)",1526,"c. 1517–1529","Manuscripts in German libraries; edited by Max Perlbach and others (1876–1896).","German",
 "A Dominican friar's history of Prussia, which tells how the brothers Widewuto and Bruteno founded the Prussian kingdom and its religion, and describes the oak at Romowe with the images of the gods Patollo, Potrimpo and Perkuno.",
 "Written after the Teutonic Order's state had become a Polish fief, from a mixture of older chronicles and Grunau's invention.",
 "Famous and influential but largely unreliable; scholars use it with great caution.",
 "Norbertas Vėlius; Wilhelm Mannhardt");
D("aeneassilvius","finnish","Aeneas Silvius Piccolomini, Europe (De Europa)",1458,"c. 1458","Manuscripts and early printings of the works of Pope Pius II.","Latin",
 "A description of Europe by the future Pope Pius II, who repeats what Jerome of Prague told him of the Lithuanians: their sacred groves and household snakes, and a huge iron hammer they honoured because with it the signs of the zodiac had freed the sun from the tower where a mighty king had shut it up.",
 "Written by a humanist at the papal court, from the report of the Czech reformer who had preached in Lithuania.",
 "One of the few medieval accounts of Lithuanian religion, much discussed for the sun-hammer myth.",
 "Algirdas Julien Greimas; Norbertas Vėlius");
D("qvigstad","finnish","Just Qvigstad, Lappiske eventyr og sagn (Sámi Tales and Legends)",1927,"1927–1929","Four volumes, Oslo: Instituttet for sammenlignende kulturforskning, 1927–1929.","Norwegian (from Sámi)",
 "Hundreds of Sámi tales and legends from northern Norway, among them many of the cannibal giant Stallo and the clever Sámi who trick him.",
 "Collected over decades by a Norwegian philologist and school principal in Tromsø.",
 "The largest collection of Sámi oral narrative.",
 "Just Qvigstad; Thomas A. DuBois");

// ---- Australian ----
D("howittnative","australian","A. W. Howitt, The Native Tribes of South-East Australia",1904,"1904","London: Macmillan, 1904.","English",
 "A survey of the peoples of Victoria and New South Wales: kinship, initiation, magic and beliefs, including the sky-being Daramulun of the Yuin, the eaglehawk and crow moieties, and the initiation ground.",
 "Based on Howitt's own observations from the 1870s and a network of correspondents.",
 "A major record of southeastern traditions, many soon disrupted.",
 "A. W. Howitt; Lorimer Fison");
D("mountfordayers","australian","Charles P. Mountford, Ayers Rock: Its People, Their Beliefs and Their Art",1965,"1965","Sydney: Angus and Robertson, 1965.","English",
 "An account of the Anangu traditions of Uluru, recorded with Pitjantjatjara and Yankunytjatjara men: the python woman Kuniya and the poisonous snake Liru, the hare-wallaby men and others whose deeds shaped the rock.",
 "Based on Mountford's visits of the 1930s–1950s.",
 "An early record of Uluru's Tjukurpa, now presented by the Anangu themselves.",
 "Charles P. Mountford");

// ---- Polynesian ----
D("metrauxeaster","polynesian","Alfred Métraux, Ethnology of Easter Island",1940,"1940","Honolulu: Bishop Museum (Bulletin 160), 1940.","English",
 "Ethnography of Rapa Nui with the traditions of the first king Hotu Matuʻa, the spirit voyage of Hau Maka, the god Makemake and the birdman cult.",
 "Based on the Franco-Belgian expedition of 1934–1935.",
 "The standard ethnography of Easter Island.",
 "Alfred Métraux; Steven Roger Fischer");
D("shandmoriori","polynesian","Alexander Shand, The Moriori People of the Chatham Islands",1911,"1911","New Plymouth: Polynesian Society (Memoirs 2), 1911.","English (with Moriori texts)",
 "Traditions and genealogies of the Moriori recorded from the last speakers, including Nunuku's law that forbade killing and allowed only fights with sticks until first blood.",
 "Collected from the 1860s by a resident of the Chathams.",
 "The main record of Moriori tradition.",
 "Alexander Shand; Michael King");

// ---- Slavic ----
D("afanasyev","slavic","Alexander Afanasyev, Russian Folk Tales (Narodnye russkie skazki)",1855,"1855–1863","Eight parts, Moscow, 1855–1863.","Russian",
 "About six hundred tales from the archives of the Russian Geographical Society and other collectors: Baba Yaga, Koshchei the Deathless, Vasilisa the Beautiful, the Firebird, the Frog Princess and Morozko.",
 "Compiled by a Moscow archivist on the model of the brothers Grimm.",
 "The classic collection of Russian wonder tales and the basis of Propp's Morphology of the Folktale.",
 "Jack V. Haney (translation, 2014–2015); Andreas Johns");
D("wielkopolska","slavic","Greater Poland Chronicle (Chronica Poloniae maioris)",1295,"late 13th or 14th century","Manuscripts in Polish libraries; edited in Monumenta Poloniae Historica.","Latin",
 "A chronicle that begins with the descent of the Slavs from Pannonia and the brothers Lech and Czech, and tells how Lech founded Gniezno where he found a white eagle's nest.",
 "Written in Greater Poland; its date and author are debated.",
 "The oldest source for the Lech and Czech legend and the white eagle of Poland.",
 "Brygida Kürbis");

// ---- Andean ----
D("gomara","andean","Francisco López de Gómara, General History of the Indies (Historia general de las Indias)",1552,"1552","First edition Zaragoza, 1552; banned in 1553 but widely reprinted.","Spanish",
 "A history of the conquest of the Americas by Cortés' chaplain, which reports Peruvian beliefs that the boneless god Con made the first people and was driven away by Pachacamac, who changed them into animals.",
 "Written in Spain from the reports of conquistadors; Gómara never went to the Americas.",
 "One of the first printed accounts of Andean creation myth.",
 "Sabine MacCormack");

// ---- African ----
D("littmannsheba","african","Enno Littmann, The Legend of the Queen of Sheba in the Tradition of Axum",1904,"1904","Leiden: Brill; Princeton: University Library, 1904.","Tigrinya and English",
 "A Tigrinya tradition from Aksum: a dragon named Arwe ruled the land and demanded maidens; a stranger killed it, and the girl who should have been sacrificed, Makeda, became queen and went to Solomon.",
 "Recorded by the German Semitist during the Princeton expedition to Abyssinia.",
 "A local Ethiopian complement to the Kebra Nagast's story of Makeda and Solomon.",
 "Enno Littmann");
D("hollismasai","african","A. C. Hollis, The Masai: Their Language and Folklore",1905,"1905","Oxford: Clarendon Press, 1905.","English (with Maa texts)",
 "Maasai grammar, tales and beliefs, including how God (Enkai) let cattle down from the sky to the Maasai on a leather thong, which a jealous Dorobo cut.",
 "Recorded by a British colonial official in Kenya.",
 "The first major collection of Maasai oral literature.",
 "A. C. Hollis");
D("tordaybushongo","african","Emil Torday and T. A. Joyce, Notes ethnographiques ... Les Bushongo",1910,"1910","Brussels: Musée du Congo belge, 1910.","French",
 "An ethnography of the Kuba kingdom of the Kasai, with the royal tradition that the creator Bumba, sick in his stomach, vomited the sun, moon, stars, animals and people.",
 "Based on Torday's expedition of 1907–1909, during which he collected the Kuba royal statues now in the British Museum.",
 "A key record of the Kuba kingdom and its oral history.",
 "Emil Torday; Jan Vansina");

// ---- Native American ----
D("cusick","nativeamerican","David Cusick, Sketches of Ancient History of the Six Nations",1827,"1827","Printed at Lewiston, New York, 1827; later editions 1828 and 1848.","English",
 "A Tuscarora physician's history of the Iroquois from creation: the twin brothers, the Stone Giants, the Flying Heads and the founding of the League.",
 "One of the first books written and published by a Native American.",
 "An unusual early Haudenosaunee self-account, with woodcut illustrations.",
 "William N. Fenton");
D("phinney","nativeamerican","Archie Phinney, Nez Percé Texts",1934,"1934","New York: Columbia University Press (Contributions to Anthropology 25), 1934.","Nez Perce and English",
 "Tales recorded by a Nez Perce anthropologist from his mother, Wayi'latpu: Coyote and the monster that swallowed the animals, from whose body Coyote made the peoples of the Plateau.",
 "Recorded in 1929–1930 as Phinney studied with Franz Boas.",
 "A rare early collection by a Native scholar in his own language.",
 "Archie Phinney");

// ---- New parallel ----
MS.parallels.push(
 { id:"iram", title:"Iram of the pillars: from a Qur'anic phrase to a lost city", v:"debated",
   bible:"—", quran:"Qur'an 89:6–8", texts:["masudi","tabarihistory"],
   same:"The Qur'an asks whether the hearer has seen how God dealt with ʿĀd, with 'Iram of the pillars, the like of which was never created in the lands'. Later Arabic writers such as al-Masʿūdī tell of Shaddād ibn ʿĀd building Iram as a rival to Paradise, with palaces of gold and jewels, which was destroyed before he could enter it.",
   diff:"The Qur'an gives only the name and the pillars; the story of Shaddād's garden city belongs to later storytellers and commentators, who disagreed whether Iram was a city, a tribe or a person.",
   view:"Scholars regard the Shaddād legend as post-Qur'anic elaboration. The 1990s claim that the oasis of Shisr in Oman was the lost city of 'Ubar' or Iram was widely publicised but is disputed by archaeologists." }
);
add("flood",["bartonifugao","kochgrunberg"]);
add("creation",["tordaybushongo","lehtisalo","holmbergsiberian","frobeniuskabyle"]);
add("dragon",["littmannsheba"]);
add("serpentfight",["littmannsheba"]);
add("underworld",["bardothodol"]);
add("heavenhell",["bardothodol","candidius"]);
add("hoaxes",["altabiskar","chahoaitor"]);
add("sacredgrove",["aeneassilvius"]);
add("sheba",["littmannsheba"]);
})();
