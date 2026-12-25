// Batch 2026-12-25 06:52 run — new Ainu tradition, 47 new documents, 1 new parallel
(function(){
function D(id,t,name,yr,date,copy,lang,what,context,scholars,who,flag){var o={id:id,t:t,name:name,yr:yr,date:date,copy:copy,lang:lang,what:what,context:context,scholars:scholars,who:who};if(flag)o.flag=flag;MS.texts.push(o);}
function add(pid, ids){ var p=MS.parallels.find(function(x){return x.id===pid}); if(p) ids.forEach(function(i){ if(p.texts.indexOf(i)<0) p.texts.push(i); }); }

MS.traditions.push(
 { id:"ainu", name:"Ainu", region:"Hokkaido, southern Sakhalin and the Kuril Islands (northern Japan and the Russian Far East)", span:"recorded 1880s – present",
   intro:"The Ainu, the indigenous people of Hokkaido, Sakhalin and the Kurils, kept a rich sung tradition. In the kamuy yukar the gods themselves (the owl, the bear, the fox, the killer whale, even the frog) tell their own adventures in the first person, usually with a refrain. In the long heroic yukar a young warrior fights and wins treasure and brides across the sea. Behind both stands the culture hero Okikurmi (also called Aeoina kamuy), who came down from the sky to teach people how to live, and the idea that gods visit the human world dressed as animals and must be sent home with honour, above all in the bear ceremony, iyomante.",
   evidence:"Chiri Yukie's Ainu Shin'yōshū (1923), the first book of Ainu songs written down by an Ainu; the recordings of the linguists Kindaichi Kyōsuke and Kubodera Itsuhiko; the missionary John Batchelor's books; Bronisław Piłsudski's Sakhalin texts and wax cylinders; and the work of Ainu writers such as Kayano Shigeru.",
   caveat:"An oral tradition written down only from the late 19th century, often by Japanese and European outsiders at a time of colonisation and forced assimilation. Hokkaido and Sakhalin traditions differ, the names of the gods vary from district to district, and early missionary accounts sometimes read Christian ideas into Ainu religion.",
   read:[["John Batchelor, The Ainu and Their Folk-Lore (Internet Archive)","https://archive.org/search?query=Batchelor+Ainu+and+their+folk-lore"],["B. H. Chamberlain, Aino Folk-Tales (Internet Archive)","https://archive.org/search?query=Aino+Folk-Tales+Chamberlain"]] }
);

// ---- Ainu (new) ----
D("batchelorainu","ainu","John Batchelor, The Ainu and Their Folk-Lore",1901,"1901","Printed in London by the Religious Tract Society.","English",
 "A long account of Ainu religion and lore: the creation of Hokkaido, the wagtail that trod the mud firm, the culture hero Aeoina (Okikurmi), the fire goddess, the gods of sea and mountain, the bear festival, the carved inau offerings, demons and charms, and the tradition of the Koropok-guru, the little people who lived before the Ainu.",
 "Batchelor, an Anglican missionary, lived among the Ainu of Hokkaido from 1877 until 1941 and also compiled the first large Ainu–English–Japanese dictionary.",
 "An indispensable early record, but filtered through a missionary's eyes; later Ainu and Japanese scholars corrected many of his translations and interpretations.",
 "Kirsten Refsing (ed., Early European Writings on the Ainu, 2000)");
D("chamberlainaino","ainu","Basil Hall Chamberlain, Aino Folk-Tales",1888,"1888","Privately printed for the Folk-Lore Society, London.","English",
 "About fifty short tales and myths taken down in Hokkaido in 1886: stories of the creation, of gods and demons, of animals that speak, of the culture hero and of foolish Ainu and clever Japanese.",
 "Chamberlain, the leading British Japanologist of his day, collected the tales on a visit to Ainu villages and published them for subscribers only, because some were coarse.",
 "Brief and literal, it is one of the first collections of Ainu oral literature in any European language.",
 "Basil Hall Chamberlain; Kirsten Refsing");
D("philippiainu","ainu","Donald L. Philippi, Songs of Gods, Songs of Humans: The Epic Tradition of the Ainu",1979,"1979","Published by the University of Tokyo Press and Princeton University Press.","English (translated from Ainu)",
 "English translations of thirty-four kamuy yukar and heroic songs, many from the recordings of Kubodera Itsuhiko, with an introduction to Ainu religion, the role of the gods as visitors, and the techniques of the singers.",
 "Philippi, who had translated the Kojiki and the norito, worked from Ainu texts rather than Japanese versions.",
 "The fullest English anthology of Ainu sung myth.",
 "Donald L. Philippi; Kubodera Itsuhiko");
D("kindaichiyukar","ainu","Kindaichi Kyōsuke, Ainu jojishi Yūkara no kenkyū (Studies of the Ainu Epic Yukar)",1931,"1931 (2 vols.)","Published in Tokyo by the Tōyō Bunko.","Japanese (with Ainu texts)",
 "Ainu texts and Japanese translations of heroic yukar, above all the epic of the hero who wins the golden sea otter, named after his sword Kutune Shirka, which Kindaichi took down in 1913 from the reciter Wakarpa.",
 "Kindaichi, a Tokyo linguist, worked with Ainu reciters from 1906 onwards; Chiri Yukie lived in his house while she prepared her Ainu Shin'yōshū.",
 "The founding work of Ainu epic scholarship in Japan; his reading of the yukar as an ancient 'Ainu Homer' has been criticised, but his texts remain basic.",
 "Kindaichi Kyōsuke; Arthur Waley (Kutune Shirka, 1951)");
D("pilsudskiainu","ainu","Bronisław Piłsudski, Materials for the Study of the Ainu Language and Folklore",1912,"1912","Printed in Cracow by the Imperial Academy of Sciences.","English (with Ainu texts)",
 "Twenty-seven Sakhalin Ainu tales and songs with English translations and notes, collected between 1902 and 1905; Piłsudski also recorded Ainu singers on wax cylinders.",
 "Piłsudski, a Polish exile on Sakhalin (and brother of the later Polish leader Józef Piłsudski), lived among the Ainu and married an Ainu woman.",
 "The main early source for Sakhalin Ainu tradition; his cylinders were rediscovered and deciphered in Poland and Japan in the 1980s.",
 "Alfred F. Majewicz (ed., The Collected Works of Bronisław Piłsudski)");
D("kayanoainu","ainu","Kayano Shigeru, Ainu no ishibumi (Our Land Was a Forest)",1980,"1980 (English translation 1994)","Published in Tokyo by Asahi Shimbunsha; English translation by Kyoko and Lili Selden (Westview, 1994).","Japanese",
 "The memoir of an Ainu man from Nibutani in Hokkaido: his grandfather's forced labour, his own childhood in the 1930s, the bear ceremony, prayers to the fire goddess, and his work to record Ainu tales and save the language.",
 "Kayano (1926–2006) collected and published hundreds of Ainu stories, founded a museum and became the first Ainu member of the Japanese Diet in 1994.",
 "A rare account of Ainu tradition by an Ainu tradition-bearer rather than an outside observer.",
 "Kayano Shigeru; Kyoko Selden");

// ---- Caucasian ----
D("dumezilnartes","caucasian","Georges Dumézil, Légendes sur les Nartes",1930,"1930","Published in Paris by the Institut d'études slaves.","French (translated from Ossetian)",
 "French translations of Ossetian legends of the Narts (Uryzmæg, Satana, Soslan, Batraz, Syrdon) with a commentary comparing them with what Greek writers tell of the Scythians.",
 "The first of Dumézil's many books on the Ossetians, whose language descends from that of the ancient Scythians and Alans.",
 "Dumézil's Scythian thesis is still debated, but his translations made the Nart sagas known to Western scholarship.",
 "Georges Dumézil; John Colarusso");
D("colarussonart","caucasian","John Colarusso, Nart Sagas from the Caucasus",2002,"2002","Published by Princeton University Press.","English (translated from Circassian, Abaza, Abkhaz and Ubykh)",
 "Ninety-two Nart sagas from the north-west Caucasus: the hero Sosruquo born from a stone, the smith-god Tlepsh, the wise mother Satanaya, Pataraz, and the Narts' last choice of glory over long life.",
 "Translated from published Soviet-era collections and from Colarusso's own fieldwork with Circassian and Abkhaz speakers.",
 "The fullest English collection; Colarusso's notes compare the sagas with Indo-European and other myths.",
 "John Colarusso");
D("rustaveli","caucasian","Shota Rustaveli, The Knight in the Panther's Skin (Vepkhistkaosani)",1200,"c. 1190–1210; oldest manuscripts 17th century","Many manuscripts in the Korneli Kekelidze National Centre of Manuscripts, Tbilisi; first printed in Tbilisi in 1712 under King Vakhtang VI.","Georgian",
 "A long verse romance: the Arabian knight Avtandil searches the world for a mysterious weeping knight dressed in a panther's skin, Tariel of India, and helps him rescue his beloved Nestan-Darejan from a fortress of sorcerers.",
 "Written in the golden age of Queen Tamar, it became Georgia's national epic.",
 "Its sources and its 'Persian' setting are debated; the poem is literary, not folk myth, but it shaped Georgian legend.",
 "Marjory Wardrop (translation, 1912); Donald Rayfield");
D("svanhunting","caucasian","Svan hymns and legends of Dali, goddess of the hunt",1890,"recorded from the late 19th century","Collected by Georgian and Russian ethnographers in Svaneti; texts in the archives of the Georgian Academy of Sciences, Tbilisi.","Svan and Georgian",
 "Songs and stories about Dali, the golden-haired goddess who owns the wild goats and ibex of the high mountains, who gives game to hunters who keep her rules, takes lovers among them and destroys those who break faith.",
 "Svaneti, a high valley in north-west Georgia, kept a mixed Christian and pre-Christian religion into the 20th century.",
 "A main source for the pre-Christian goddesses of the Caucasus; Dali has been compared with the Greek Artemis and with hunting goddesses across the region.",
 "Kevin Tuite");

// ---- Armenian ----
D("zenobglak","armenian","History of Taron attributed to Zenob Glak",700,"claims the 4th century; written c. 7th–8th century","Medieval Armenian manuscripts in the Matenadaran, Yerevan, together with the continuation attributed to Yovhannēs Mamikonean.","Classical Armenian",
 "A history of the Taron region that claims to be written by a Syrian companion of Saint Gregory the Illuminator. It tells how two Indian princes, Gisane and Demeter, fled to Armenia and set up idols at Ashtishat, and how Gregory overthrew them while demons fought for the shrine.",
 "The Mamikonean family promoted the cult of their saints at the monastery of Glak (Surb Karapet) in Taron.",
 "Scholars agree the author is not a 4th-century eyewitness; the work is a later legendary history, though it may keep memories of real pagan shrines.",
 "Levon Avdoyan (translation, 1993); Robert W. Thomson");
D("vishapakar","armenian","Vishapakar (dragon stones) of the Armenian highlands",-2000,"prehistoric; probably erected between the 5th and 2nd millennia BCE (dating debated)","About 150 known, most still standing near springs and on mountain pastures of Geghama and Aragats; others outside the History Museum of Armenia and at Garni.","none (uninscribed, except one with a later Urartian inscription at Garni)",
 "Tall standing stones carved as fish or with the hide of a bull draped over them, often near springs and irrigation channels. Armenians later called them vishap, 'dragon', the word for the serpent-monsters of their myths.",
 "The stones stand where water rises on high summer pastures; their name links them with Armenian tales of dragons who hold back water and are slain by Vahagn.",
 "Recent excavations by Armenian and German teams are dating them and studying their ritual setting; the link with later dragon myths is a hypothesis.",
 "Arsen Bobokhyan; Alessandra Gilibert; Pavol Hnila");

// ---- Taiwanese ----
D("campbellformosa","taiwanese","William Campbell, Formosa under the Dutch",1903,"1903","Printed in London by Kegan Paul, Trench, Trübner.","English (translated from Dutch)",
 "English translations of the 17th-century Dutch records of Taiwan, including the missionary Georgius Candidius' account of the Siraya, their priestesses, their gods of the south and east, and their festivals.",
 "Campbell was a Scottish Presbyterian missionary in southern Taiwan from 1871 to 1917.",
 "The standard English access to the Dutch sources for the lowland peoples of Taiwan, whose own traditions were later largely lost.",
 "William Campbell; Leonard Blussé");
D("seibandensetsu","taiwanese","Sayama Yūkichi and Ōnishi Yoshihisa, Seiban densetsushū (Legends of the Formosan Aborigines)",1923,"1923","Published in Taipei.","Japanese",
 "A collection of myths and legends of the Indigenous peoples of Taiwan arranged by people and theme: origins from stones, bamboo and pots, floods, the shooting of the suns, tattooing, headhunting, and the little people of the forests.",
 "Compiled from the reports of the Japanese colonial survey of Taiwanese 'aboriginal customs' (1913–1921).",
 "A colonial work, but it preserves texts from peoples whose traditions changed quickly afterwards.",
 "Sayama Yūkichi; Ōnishi Yoshihisa");

// ---- Tibetan ----
D("blueannals","tibetan","The Blue Annals (Deb ther sngon po) of Gö Lotsāwa",1478,"1476–1478","Tibetan block prints and manuscripts; translated by George Roerich (Calcutta, 1949–53).","Tibetan",
 "A great history of Buddhism in Tibet arranged by teaching lineage: the early kings, the persecution under Langdarma, the later spread of the teaching, and lives of masters such as Marpa, Machig Labdrön and the founders of the Kagyü schools.",
 "Written by the translator Gö Lotsāwa Zhönnu Pel, who used older lineage records now lost.",
 "Prized for its careful chronology; its stories of saints mix history and hagiography.",
 "George N. Roerich (translation, 1949); Leonard van der Kuijp");
D("dalailama5","tibetan","The Fifth Dalai Lama, History of Tibet (Song of the Spring Queen)",1643,"1643","Tibetan block prints from Lhasa; translated by Zahiruddin Ahmad (2008).","Tibetan",
 "A history of Tibet's kings from the first descent of Nyatri Tsenpo to the 17th century, written by the Fifth Dalai Lama soon after he became ruler of Tibet, including the monkey and ogress, the coming of Buddhism and the murder of Langdarma.",
 "Written to give the new Ganden Phodrang government a history linking it to the ancient kings and to Avalokiteśvara.",
 "A political as well as religious history, valuable for showing how the old legends were read in the 17th century.",
 "Zahiruddin Ahmad (translation, 2008)");

// ---- Siberian & Arctic ----
D("rasmusseniglulik","siberian","Knud Rasmussen, Intellectual Culture of the Iglulik Eskimos",1929,"1929","Report of the Fifth Thule Expedition 1921–24, vol. 7 no. 1, Copenhagen.","English (translated from Danish and Inuktitut)",
 "Myths, shamanic lore and the testimony of Inuit thinkers such as the shaman Aua, recorded around Igloolik in Arctic Canada: the sea woman, the moon man, the origin of death and daylight, the wanderer Kiviuq, and the rules of life that keep the souls of animals content.",
 "Rasmussen, who was part Greenlandic Inuit and spoke the language, travelled by dog sled from Greenland to Alaska in 1921–24.",
 "One of the richest records of Inuit religion, taken down in Inuit words before missionary influence became strong in the region.",
 "Knud Rasmussen; Bernard Saladin d'Anglure");
D("nelsoneskimo","siberian","Edward W. Nelson, The Eskimo about Bering Strait",1899,"1899","18th Annual Report of the Bureau of American Ethnology, Washington.","English",
 "The material culture and lore of the Yup'ik and Iñupiaq peoples of western Alaska, including a long cycle of Raven myths: how Raven met the first man as he stepped out of a beach-pea pod and made the animals, the plants and the first woman.",
 "Nelson was a naturalist for the US Signal Service at St Michael in 1877–81 and collected thousands of objects for the Smithsonian.",
 "A basic source for Alaskan Inuit and Yup'ik myth, though many of his translations are loose.",
 "Edward W. Nelson; Ann Fienup-Riordan");

// ---- Turkic ----
D("koroglu","turkic","The Köroğlu epic (Alexander Chodzko's version and later texts)",1842,"oral, 16th–17th century onwards; first published 1842","Alexander Chodzko, Specimens of the Popular Poetry of Persia (London, 1842), taken from Azerbaijani reciters; many later Turkish, Turkmen, Uzbek and Kazakh versions.","Azerbaijani Turkish (and many Turkic languages)",
 "The story of the outlaw-singer Köroğlu, 'son of the blind man', whose father was blinded by a cruel lord and who rides the wonderful horse Kırat to take revenge, living with his companions in the mountain fortress of Çamlıbel.",
 "Sung by ashiks across Anatolia, the Caucasus, Iran and Central Asia; it may echo the rebellions of the late 16th century in Anatolia.",
 "One of the most widely spread Turkic epics, with very different versions from place to place.",
 "Alexander Chodzko; Karl Reichl");
D("abulghazi","turkic","Abu al-Ghazi Bahadur, Shajara-i Tarākima (Genealogy of the Turkmens)",1659,"1659–1661","Manuscripts in St Petersburg and Tashkent; edited and translated into Russian by A. N. Kononov (1958).","Chagatai Turkic",
 "The khan of Khiva's history of the Turkmens from Oghuz Khan through the twenty-four Oghuz tribes, with the legends of Oghuz's sons and of the Turkmen clans, written from the oral genealogies of Turkmen elders.",
 "Abu al-Ghazi also wrote the Shajara-i Türk, a history of the Mongols and Uzbeks that tells the Ergenekon legend.",
 "A late source, but it preserves the Turkmen form of the Oghuz traditions.",
 "A. N. Kononov (1958)");

// ---- Southeast Asian ----
D("hikayatpasai","southeastasian","Hikayat Raja-Raja Pasai (Chronicle of the Kings of Pasai)",1390,"14th–15th century; only manuscript copied 1797","Raffles Malay MS 67, Royal Asiatic Society, London.","Malay (Jawi script)",
 "The oldest Malay chronicle, about the sultanate of Samudra-Pasai in northern Sumatra: a princess found in a bamboo, a boy found with an elephant, the conversion of Merah Silu after a dream of the Prophet, and the wars of the kingdom.",
 "Pasai was one of the first Muslim kingdoms in Southeast Asia; its chronicle was a model for the later Malay Annals.",
 "Its legends of origin are mythical, its later parts closer to history.",
 "A. H. Hill (edition and translation, 1960); Russell Jones");
D("nagarakrtagama","southeastasian","Mpu Prapañca, Deśawarṇana (Nāgarakṛtāgama)",1365,"1365","Palm-leaf manuscript found at Cakranegara, Lombok, in 1894; returned from Leiden in 1973, now in the National Library of Indonesia, Jakarta.","Old Javanese",
 "A long court poem praising King Hayam Wuruk of Majapahit and describing his royal progresses through East Java, his ancestors, the temples of the realm and the lands said to pay tribute to it.",
 "Written by a Buddhist court official at the height of Majapahit's power.",
 "A key source for Majapahit; its list of tributary lands is debated and probably boastful.",
 "Theodore G. Th. Pigeaud (1960–63); Stuart Robson (translation, 1995)");
D("jinakalamali","southeastasian","Ratanapañña, Jinakālamālī (The Sheaf of Garlands of the Epochs of the Conqueror)",1517,"1516–1527","Pali manuscripts from northern Thailand; translated by N. A. Jayawickrama (1968).","Pali",
 "A Buddhist chronicle written at Chiang Mai: the history of the Buddha's teaching, the coming of relics and images to the Tai kingdoms, Queen Cāmadevī of Haripuñjaya, and the travels of the Emerald Buddha and other sacred statues.",
 "Written by a monk of the Mahāvihāra school in the reign of King Tilokarāja's successors in Lan Na.",
 "One of the main sources for the history and legends of the northern Thai kingdom of Lan Na.",
 "N. A. Jayawickrama (1968); Donald K. Swearer");
D("lamang","southeastasian","Biag ni Lam-ang (The Life of Lam-ang)",1889,"oral; first printed 1889","Text published by Isabelo de los Reyes in El Folk-lore filipino (Manila, 1889), from a version attributed to the blind singer Pedro Bukaneg.","Ilocano",
 "The Ilocano epic of Lam-ang, who speaks at birth, avenges his father killed by headhunters, woos the beautiful Ines Kannoyan with the help of his magic rooster and dog, is swallowed by a giant fish and is brought back to life from his bones.",
 "Sung in the Ilocos region of northern Luzon; the written text shows Christian and Spanish influence.",
 "The oldest-recorded Philippine lowland epic; the attribution to Bukaneg (17th century) is traditional and uncertain.",
 "Damiana L. Eugenio (Philippine Folk Literature: The Epics, 2001)");
D("hudhud","southeastasian","The Hudhud of the Ifugao (Hudhud hi Aliguyon)",1952,"oral; recorded in the 20th century","Recorded and translated by Amador T. Daguio (1952); proclaimed a Masterpiece of the Oral and Intangible Heritage of Humanity by UNESCO in 2001.","Ifugao",
 "Long chanted narratives sung by Ifugao women during the rice harvest and at funerals, above all the tale of Aliguyon, who fights his enemy Pumbakhayon for years until the two become friends and marry each other's sisters.",
 "Sung in the rice-terrace country of northern Luzon; the lead singer is usually an older woman.",
 "A living tradition now in danger, recorded by Filipino scholars since the 1930s.",
 "Amador T. Daguio; Damiana L. Eugenio");
D("truyenky","southeastasian","Nguyễn Dữ, Truyền kỳ mạn lục (Collection of Strange Tales)",1547,"16th century","Printed in Vietnam from the 18th century onward; copies in the Institute of Hán-Nôm Studies, Hanoi.","Classical Chinese (as written in Vietnam)",
 "Twenty tales of ghosts, fairies and wronged women set in Vietnam: Từ Thức who goes to the island of the immortals and returns to find centuries gone, the wife of Nam Xương betrayed by her husband's jealousy, and the spirits of trees and temples.",
 "Written by a scholar who withdrew from office during the wars of the Mạc and Lê dynasties, in the manner of Chinese chuanqi tales.",
 "A literary work drawing on local legend; several of its stories became national folk tales.",
 "Nguyễn Dữ (author); Ngô Lập Chi");

// ---- African ----
D("wernerbantu","african","Alice Werner, Myths and Legends of the Bantu",1933,"1933","Printed in London by George G. Harrap.","English",
 "A survey of myths from across Bantu-speaking Africa: the gods who withdrew to the sky (Mulungu of the Yao, Nyambe of the Lozi), the messengers who brought death, tricksters such as the hare, and heroes who climbed to heaven.",
 "Werner, professor of Swahili and Bantu languages at the School of Oriental Studies in London, drew on missionary records and her own work in East Africa.",
 "A pioneering comparative work; its sources are uneven, but it preserves many early-recorded myths.",
 "Alice Werner");
D("iladale","african","Edwin W. Smith and Andrew Murray Dale, The Ila-Speaking Peoples of Northern Rhodesia",1920,"1920 (2 vols.)","Printed in London by Macmillan.","English (with Ila texts)",
 "A two-volume ethnography of the Ila of Zambia, with their religion, proverbs and folk tales, including the old woman who set out to find the high god Leza and ask why he had taken all her family.",
 "Smith was a Methodist missionary and Dale a colonial administrator; both spoke Ila.",
 "A classic of colonial-era ethnography; Smith later became a leading scholar of African religion.",
 "Edwin W. Smith; Andrew Murray Dale");

// ---- Afro-Caribbean & Afro-Brazilian ----
D("courlanderbouqui","afrodiaspora","Harold Courlander, Uncle Bouqui of Haiti",1942,"1942","Printed in New York by William Morrow.","English (from Haitian Creole tellings)",
 "Haitian folk tales of the greedy, foolish Bouqui and his clever little companion Ti Malice, told in Haiti in the 1930s.",
 "Courlander collected the stories on visits to Haiti from 1932; Bouqui and Malice descend from West African trickster pairs.",
 "A popular retelling for general readers, faithful in plot to the Haitian tales.",
 "Harold Courlander");
D("hurstontellmyhorse","afrodiaspora","Zora Neale Hurston, Tell My Horse",1938,"1938","Printed in Philadelphia by J. B. Lippincott.","English",
 "An account of Vodou in Haiti and of religion and folklore in Jamaica based on Hurston's fieldwork in 1936–37, describing the lwa, ceremonies, secret societies and the fear of zombis.",
 "Hurston, an anthropologist trained under Franz Boas, was initiated in Haiti while on a Guggenheim fellowship.",
 "Valued for its vivid testimony, criticised for its sensational passages and its politics.",
 "Zora Neale Hurston; Ishmael Reed (foreword, 1990)");

// ---- Andean ----
D("polo","andean","Polo de Ondegardo, Treatise on the Errors and Superstitions of the Indians",1559,"1559 (report); printed 1585","A summary printed in Lima in 1585 with the Third Council's confession manual; longer reports in Spanish archives.","Spanish",
 "A Spanish lawyer's report on Inca religion: the worship of the sun and the stars, the mummies of the kings (which he found and confiscated), the huacas and their offerings, and the calendar of festivals.",
 "Polo was corregidor of Cuzco and searched out the royal mummies in 1559 to stop their worship.",
 "A hostile but well-informed source, much copied by later chroniclers.",
 "Sabine MacCormack; Gonzalo Lamana");
D("albornoz","andean","Cristóbal de Albornoz, Instruction for Discovering All the Huacas of Peru",1584,"c. 1584","Manuscript in the Archivo General de Indias, Seville; published by Pierre Duviols (1967).","Spanish",
 "A priest's handbook for finding and destroying the sacred places and objects of the Andes, with lists of hundreds of huacas region by region and an account of the Taki Onqoy movement he had helped to suppress.",
 "Albornoz was a visitor of idolatries in the 1560s–80s.",
 "A unique catalogue of local Andean sacred places, written to destroy them.",
 "Pierre Duviols; Luis Millones");

// ---- Arabian ----
D("hamdaniiklil","arabian","Al-Hamdānī, Al-Iklīl (The Crown), book 8",940,"c. 940 CE","Manuscripts in Yemen and European libraries; book 8 translated by Nabih Amin Faris as The Antiquities of South Arabia (1938).","Arabic",
 "The eighth book of a ten-part history of Yemen, describing the ruined palaces and castles of the ancient kings of Ḥimyar and Saba, with the legends attached to them, such as the palace of Ghumdān in Sanaa.",
 "Al-Hamdānī, a Yemeni geographer and genealogist, wished to show the glory of pre-Islamic South Arabia; only books 1, 2, 8 and 10 survive.",
 "A key source for South Arabian antiquities; its legends mix real ruins with poetic exaggeration.",
 "Nabih Amin Faris (1938)");

// ---- Finnish, Baltic, Sámi & Hungarian ----
D("turi","finnish","Johan Turi, Muitalus sámiid birra (An Account of the Sámi)",1910,"1910","Published in Copenhagen in Sámi with a Danish translation by Emilie Demant Hatt.","Northern Sámi",
 "The first book written in Sámi by a Sámi: reindeer herding, the seasons, the noaidi, the underground folk, the stállu giants, the ghosts of the dead, and healing.",
 "Turi, a reindeer herder and wolf hunter from Kautokeino who lived near Kiruna, wrote it with the encouragement of the Danish artist Emilie Demant Hatt.",
 "A foundational work of Sámi literature, describing Sámi life and beliefs from the inside.",
 "Emilie Demant Hatt; Thomas A. DuBois (translation, 2011)");
D("fjellner","finnish","Anders Fjellner, The Sons of the Sun (Päiven pārne)",1849,"composed or collected c. 1840s; published 1849 onwards","Published in Swedish translation in the 19th century, notably by Gustav von Düben in Om Lappland och lapparne (1873).","Southern / Northern Sámi (survives mainly in Swedish)",
 "A Sámi epic poem in which the Son of the Sun sails to the land of the giants, wins the giant's daughter, and escapes with her; their children are the ancestors of the Sámi.",
 "Fjellner (1795–1876) was a Sámi priest who wished to give his people an epic like the Finnish Kalevala.",
 "Scholars debate how much is old Sámi tradition and how much Fjellner's own composition.",
 "Harald Gaski; Thomas A. DuBois");

// ---- Etruscan ----
D("martianus","etruscan","Martianus Capella, The Marriage of Philology and Mercury",450,"5th century CE","Hundreds of medieval manuscripts; widely read as a school text in the Middle Ages.","Latin",
 "An allegorical encyclopedia. In book 1 Jupiter summons the gods from the sixteen regions of the sky to attend the wedding; the list of gods in each region is thought to come from an Etruscan division of heaven like that of the bronze liver of Piacenza.",
 "Written by a North African Latin author, probably at Carthage.",
 "A late and literary source; the link with the Piacenza liver was shown by Stefan Weinstock and others, though details are disputed.",
 "Stefan Weinstock (1946); Nancy de Grummond");
D("apolloveii","etruscan","The Apollo of Veii and the Portonaccio statues",-510,"c. 510–500 BCE","Painted terracotta statues from the roof of the Portonaccio temple at Veii; National Etruscan Museum of Villa Giulia, Rome.","none",
 "Life-size terracotta figures that stood on the ridge of a temple roof: Apollo (Aplu) striding forward, facing Hercules (Hercle) over the Ceryneian hind, with Hermes and a goddess carrying a child.",
 "Found in 1916; often linked with the workshop of Vulca of Veii, the only Etruscan artist named by Roman writers.",
 "The scene shows that Etruscans told Greek myths with their own gods; its exact meaning in the cult is debated.",
 "Massimo Pallottino; Nancy de Grummond");

// ---- Greek ----
D("herodotus689","greek","Herodotus, Histories books 6, 8 and 9 (Marathon, Salamis and Plataea)",-430,"c. 430–425 BCE","Medieval manuscripts, the oldest of the 10th century (Laurentianus 70.3, Florence); papyrus fragments from Egypt.","Greek",
 "The books of the Persian wars against mainland Greece, full of divine signs and stories: Pan meeting the runner Philippides, the heroes who defended Delphi, Athena's olive putting out a new shoot after the Persians burned the Acropolis, and the dead hero Protesilaus taking revenge.",
 "Written in the decades after the wars, from the oral traditions of Greek cities and sanctuaries.",
 "Herodotus tells these stories as what people said, sometimes stating his doubt; they show how Greeks saw the gods at work in recent history.",
 "Robin Waterfield (translation, 1998); Simon Hornblower and Christopher Pelling (commentaries)");
D("xenophonmem","greek","Xenophon, Memorabilia (Memoirs of Socrates)",-370,"c. 370 BCE","Medieval manuscripts.","Greek",
 "Xenophon's recollections of Socrates; in book 2 Socrates retells the sophist Prodicus' fable of Heracles at the crossroads, choosing between Vice and Virtue.",
 "Written by Socrates' pupil after his teacher's execution in 399 BCE.",
 "The fable is Prodicus' (5th century BCE), known only through Xenophon's summary.",
 "Robin Waterfield; Hugh Tredennick");
D("plutarchoracles","greek","Plutarch, On the Obsolescence of Oracles",100,"c. 100 CE","Part of Plutarch's Moralia; medieval manuscripts.","Greek",
 "A dialogue at Delphi about why oracles have fallen silent, with stories of daimones who die, the voice that announced 'Great Pan is dead', and an island near Britain where Kronos lies asleep, guarded by spirits.",
 "Plutarch was a priest at Delphi for many years.",
 "A key text for ancient ideas of daimones; the 'Great Pan' story was later read by Christians as a sign of Christ's coming.",
 "Frank Cole Babbitt (Loeb, 1936); Robert Lamberton");

// ---- South American ----
D("gusinde","southamerican","Martin Gusinde, Die Feuerland-Indianer (The Indians of Tierra del Fuego)",1931,"1931–1974 (3 vols.)","Published in Mödling, near Vienna, by the Anthropos-Bibliothek.","German",
 "A huge ethnography of the Selk'nam, Yamana and Kawésqar, with their myths: the Selk'nam hero Kwanyip who killed the cannibal giant Chaskels, the Yamana brothers Yoalox who decided how hard life would be, and the men's and women's initiations.",
 "Gusinde, a priest of the Society of the Divine Word, made four expeditions in 1918–24 and was initiated in the Selk'nam Hain and the Yamana Kina.",
 "The fullest record of these peoples, made as they were being destroyed by settlers and disease.",
 "Martin Gusinde; Anne Chapman");

// ---- Native American ----
D("clarkpnw","nativeamerican","Ella E. Clark, Indian Legends of the Pacific Northwest",1953,"1953","Published by the University of California Press.","English",
 "More than a hundred myths and legends of the peoples of Washington and Oregon, many from older printed sources and some from Clark's own informants: the Bridge of the Gods, the battle of Llao and Skell at Crater Lake, the mountains as quarrelling lovers, and the coming of the salmon.",
 "Clark, a professor of English at Washington State, worked with tribal elders and published the stories for general readers.",
 "A retelling rather than a scholarly edition, but it records its sources and keeps many local versions.",
 "Ella E. Clark");

// ---- Celtic ----
D("geraldtopographia","celtic","Gerald of Wales, The Topography of Ireland (Topographia Hibernica)",1188,"1188","Many medieval manuscripts, including illustrated copies such as British Library Royal MS 13 B VIII.","Latin",
 "A Cambro-Norman churchman's description of Ireland's land, wonders and people: the werewolves of Ossory, the fire of Saint Brigid at Kildare that never went out, and his hostile claim about how a king of Tír Conaill was inaugurated.",
 "Gerald went to Ireland in 1183 and 1185 with the English conquest and read his book aloud at Oxford.",
 "Lively and widely read, but biased against the Irish; his marvels mix local legend with his own invention.",
 "John J. O'Meara (translation, 1951); Robert Bartlett");
D("geralditinerary","celtic","Gerald of Wales, The Journey through Wales (Itinerarium Kambriae)",1191,"1191","Medieval manuscripts.","Latin",
 "An account of Archbishop Baldwin's preaching tour of Wales in 1188, full of local marvels: the boy Elidorus who visited the land of the little people under the ground, the haunted houses, and Arthur's supposed grave.",
 "Gerald, half-Welsh by birth, accompanied the archbishop and wrote from his own memories and local informants.",
 "A primary source for medieval Welsh legend.",
 "Lewis Thorpe (translation, 1978); Robert Bartlett");
D("aidedconchobuir","celtic","The Death of Conchobar (Aided Chonchobuir)",1160,"text 9th–11th century; earliest copy c. 1160","Book of Leinster (Trinity College Dublin MS 1339) and later manuscripts.","Old and Middle Irish",
 "How Conchobar, king of Ulster, was struck by a sling-ball made from the brain of a dead king, which lodged in his head; years later, hearing of the crucifixion of Christ, he flew into a rage, the ball burst out and he died.",
 "Part of the Ulster Cycle; the Christian ending turns the pagan king into a kind of first Irish believer.",
 "A good example of how Irish monks fitted the old heroes into Christian history.",
 "Kuno Meyer (1906)");
D("macconglinne","celtic","The Vision of Mac Con Glinne (Aislinge Meic Con Glinne)",1100,"text c. 1100; copies 14th–15th century","Leabhar Breac (Royal Irish Academy, Dublin) and a manuscript in Trinity College Dublin.","Middle Irish",
 "A comic tale: the scholar Mac Con Glinne cures King Cathal of Munster of a demon of gluttony living in his throat by telling of a vision of a land made of food, until the demon leaps out towards the smell of meat.",
 "A satire on the church, on monks and on learned visions of the otherworld.",
 "One of the great parodies of medieval Irish literature.",
 "Kuno Meyer (1892); Kenneth Hurlstone Jackson (1990)");

// ---- Chinese ----
D("taipingguangji","chinese","Taiping guangji (Extensive Records of the Taiping Era)",978,"compiled 977–978","Printed in the 16th century from Song manuscripts; standard modern edition Beijing, 1961.","Classical Chinese",
 "An imperial anthology in 500 chapters of nearly seven thousand stories of immortals, ghosts, foxes, dragons, dreams and marvels from the Han to the early Song, including many Tang tales that survive only here.",
 "Compiled by Li Fang and other scholars at the command of Emperor Taizong of Song.",
 "The most important source for early Chinese tales of the strange; each story names the older book it came from.",
 "Glen Dudbridge; Karl S. Y. Kao (1985)");


// ---- Japanese ----
D("tangofudoki","japanese","Fragments of the Tango Fudoki",715,"compiled c. 713–733; fragments quoted in the 13th century","Quoted in the Shaku Nihongi (late 13th century), a commentary on the Nihon shoki by Urabe Kanekata, and in other medieval works.","Classical Chinese (as written in Japan)",
 "Passages from the lost gazetteer of Tango province on the Sea of Japan coast: Urashima's voyage to the land of the immortals, and the eight heavenly maidens who bathed at the spring of Manai, one of whom lost her feather robe and became the goddess Toyōkanome of Nagu shrine.",
 "The fudoki were local reports ordered by the court in 713; only five survive in large part, and the rest, including Tango's, only in quotations.",
 "Short fragments, but among the oldest written versions of Japanese folk legends.",
 "Michiko Y. Aoki (Records of Wind and Earth, 1997)");

// ---- Roman ----
D("livy610","roman","Livy, History of Rome, books 6–10",-20,"c. 25–15 BCE","Medieval manuscripts (the 'Nicomachean' tradition); books 6–10 survive complete.","Latin",
 "Livy's history of Rome from the Gallic sack (390 BCE) to the Third Samnite War (293 BCE), with its patriotic legends: Manlius Torquatus' single combat with a giant Gaul, Valerius Corvus helped by a raven, and the consul Decius Mus devoting himself to the gods of the underworld.",
 "Written under Augustus from older Roman annalists whose works are lost.",
 "Historians treat these stories as legends that grew around real wars, told to teach Roman virtue.",
 "S. P. Oakley (commentary, 1997–2005); B. O. Foster (Loeb)");

// ---- new parallel ----
MS.parallels.push(
 { id:"littlepeople", title:"The little people who lived here first", v:"independent",
   bible:"—", quran:"—", texts:["batchelorainu","geralditinerary","seibandensetsu","fornander"],
   same:"In many lands people told of a small, shy folk who lived in the country before them or lived under the ground beside them: the Ainu Koropokkur under the butterbur leaves, the little dark people whom the Saisiyat of Taiwan honour in the pasta'ay festival, the menehune who built walls and fishponds in Hawaii by night, and the little people under the ground visited by the Welsh boy Elidorus.",
   diff:"The stories differ in what the little people did and why they left: the Koropokkur went away after an insult, the Saisiyat dwarfs were killed and their curse must be appeased, the menehune vanished or were driven out, and Elidorus lost his way back after he tried to steal their gold.",
   view:"These are best seen as independent stories that answer the same questions: who lived here before us, and who built the old ruins. In 1880s Japan the Koropokkur tale even became a scientific theory about the first inhabitants of the islands, now rejected." }
);
add("godwithdrew",["wernerbantu","iladale"]);
add("timelost",["truyenky","taipingguangji"]);
add("heavenhell",["macconglinne"]);
add("dragon",["vishapakar"]);
})();
