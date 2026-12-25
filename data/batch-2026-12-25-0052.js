// Batch 2026-12-25 00:52 run — new Albanian & Balkan tradition, 60 new documents
(function(){
function D(id,t,name,yr,date,copy,lang,what,context,scholars,who,flag){var o={id:id,t:t,name:name,yr:yr,date:date,copy:copy,lang:lang,what:what,context:context,scholars:scholars,who:who};if(flag)o.flag=flag;MS.texts.push(o);}
function add(pid, ids){ var p=MS.parallels.find(function(x){return x.id===pid}); if(p) ids.forEach(function(i){ if(p.texts.indexOf(i)<0) p.texts.push(i); }); }

MS.traditions.push(
 { id:"albanian", name:"Albanian & Balkan", region:"Albania, Kosovo and the Albanian communities of the Balkans and southern Italy", span:"recorded 15th c. – present",
   intro:"The Albanians kept a rich oral tradition: heroic songs of Mujo and Halili sung to the one-stringed lahuta, mountain fairies called zanas, the female dragon kulshedra and her enemy the winged drangue, and the legend of Rozafa walled into the castle of Shkodra. The sworn word, the besa, binds even the dead.",
   evidence:"Folklore collected from the 1850s by J. G. von Hahn, Thimi Mitko, Maximilian Lambertz and Albanian Franciscans, the customary law (Kanun) written down by Shtjefën Gjeçovi, and the heroic songs published in 1937.",
   caveat:"Almost everything was written down in the 19th and 20th centuries; claims that these beliefs go back unchanged to the ancient Illyrians cannot be proven.",
   read:[["Robert Elsie, Albanian Folktales and Legends (Internet Archive)","https://archive.org/search?query=Elsie+Albanian+Folktales"],["Hahn, Griechische und albanesische Märchen (Internet Archive)","https://archive.org/search?query=Griechische+und+albanesische+M%C3%A4rchen"]] }
);

D("damascius","mesopotamia","Damascius, Problems and Solutions concerning First Principles",530,"c. 520–530 CE","The Byzantine manuscript Venice, Biblioteca Nazionale Marciana, Marc. gr. 246 (9th century), the source of all later copies.","Greek",
 "The last head of the Platonic school at Athens surveys the 'first principles' of the Babylonians, Persian Magi, Sidonians, Phoenicians and Egyptians, quoting Eudemus of Rhodes and the Phoenician writer Mochus. His Babylonian list of first gods (Tauthe and Apason, Moymis, Lache and Lachos, Kissare and Assoros, Anos, Illinos, Aos, Belos) closely matches the opening of Enūma Eliš.",
 "Written by a Neoplatonist philosopher shortly before Justinian closed the Athenian school in 529 CE.",
 "Shows that the names of the Babylonian creation epic were still known in Greek a thousand years after Enūma Eliš was copied.",
 "L. G. Westerink and J. Combès (Budé edition, 1986–1991); Sara Ahbel-Rappe (translation, 2010)");
D("theodorekonai","gnostic","Theodore bar Konai, Book of Scholia (Manichaean excerpt)",792,"791–792 CE","East Syriac manuscripts of the Liber Scholiorum; edited by Addai Scher (1910–1912).","Syriac",
 "A Nestorian schoolbook whose eleventh chapter, on heresies, quotes Mani's account of creation at length: the Living Spirit builds the world from the bodies of defeated demons, the Messenger seduces the archons to free the trapped light, and Jesus the Splendour wakes Adam.",
 "Written in Iraq by a teacher of the Church of the East, quoting a Manichaean book in Syriac, Mani's own language.",
 "The fullest connected summary of the Manichaean myth in Mani's own language.",
 "Franz Cumont (1908); Iain Gardner and Samuel N. C. Lieu (translation, 2004); John C. Reeves");
D("saa3","mesopotamia","Neo-Assyrian court poetry and cultic commentaries (State Archives of Assyria 3)",-650,"7th century BCE","Clay tablets from the libraries of Nineveh (Kuyunjik) and Assur, now chiefly in the British Museum, London.","Akkadian",
 "Hymns, prayers, royal dialogues and mythological commentaries written for the Assyrian kings: among them the love lyrics of Nabû and Tašmētu, Assurbanipal's dialogue with Nabû, and the 'Marduk Ordeal', which explains festival rites as episodes in the god's captivity.",
 "Composed by scholars at the courts of Sennacherib, Esarhaddon and Assurbanipal.",
 "The main collection of Assyrian court poetry and of Assyrian mythological explanations of ritual.",
 "Alasdair Livingstone (edition, 1989); Simo Parpola");
D("tabarihistory","arabian","al-Ṭabarī, History of Prophets and Kings",915,"completed c. 915 CE","No complete medieval manuscript survives; the Leiden edition by M. J. de Goeje and colleagues (1879–1901) combined partial copies held in Istanbul, Oxford, Berlin and other libraries.","Arabic",
 "A universal history from Creation to 915 CE. Its early volumes gather the legends of the vanished Arab peoples (ʿĀd, Ṭasm and Jadīs), the Lakhmid kings of al-Ḥīra and their rival Queen al-Zabbāʾ, and the Persian kings from Kayūmarth to the Sasanians.",
 "Written in Baghdad by a scholar who quotes his sources by chain of transmitters, often giving conflicting versions side by side.",
 "The richest Arabic collection of pre-Islamic Arabian and Persian legend.",
 "Theodor Nöldeke (German translation of the Sasanian section, 1879); Moshe Perlmann, William M. Brinner and C. E. Bosworth (SUNY translation, 1985–2007)");
D("herodotus1","greek","Herodotus, Histories book 1 (Lydia and Persia)",-430,"c. 440–425 BCE","About sixty medieval manuscripts; the oldest complete copy is Florence, Biblioteca Medicea Laurenziana, Laur. plut. 70.3 (10th century), with papyrus fragments from Roman Egypt.","Ancient Greek",
 "Herodotus opens his inquiry with the Persian account of the abductions of Io, Europa, Medea and Helen, then tells the stories of the Lydian kings: Gyges and the wife of Candaules, Croesus and Solon, Cleobis and Biton, and Croesus' son Atys.",
 "Written by a Greek from Halicarnassus to explain the wars between Greeks and Persians.",
 "The first book of Western history, full of moral tales about the gods' envy and the turning of fortune.",
 "David Asheri (commentary, 2007); W. W. How and J. Wells (1912); John Marincola");
D("rhesusplay","scythian","Rhesus (tragedy attributed to Euripides)",-400,"5th or 4th century BCE (authorship and date debated)","Transmitted with the select plays of Euripides and their ancient scholia in Byzantine manuscripts, among them Vatican, Vat. gr. 909 (13th century).","Ancient Greek",
 "A dramatisation of the night raid of Iliad 10: the Thracian king Rhesus arrives at Troy with his white horses and is killed in his sleep by Odysseus and Diomedes. His mother, a Muse, carries off his body and foretells that he will live on as a man-god in the caves of Mount Pangaion.",
 "Athenian tragedy on a Thracian hero.",
 "The only surviving tragedy on an Iliad episode, and a key text for the Thracian cult of heroes who live on beneath the earth.",
 "Vayos Liapis (commentary, 2012); Almut Fries (edition and commentary, 2014); William Ritchie (1964)");
D("vegoia","etruscan","The Prophecy of Vegoia",-91,"Latin version perhaps of the early 1st century BCE (Jacques Heurgon proposed 91 BCE)","Preserved among the writings of the Roman land surveyors (Corpus Agrimensorum Romanorum); standard text in Karl Lachmann, Die Schriften der römischen Feldmesser (1848), pp. 350–351.","Latin (from an Etruscan original)",
 "The nymph Vegoia tells Arruns Veltymnus that Jupiter, claiming the land of Etruria, ordered fields to be measured and marked with boundary stones; whoever moves them out of greed will be struck with disease, storms and ruin.",
 "Etruscan sacred law on boundaries, preserved because Roman surveyors valued it.",
 "One of the very few Etruscan religious texts to survive in more than a few words, even in translation.",
 "Jacques Heurgon ('The Date of Vegoia's Prophecy', 1959); Dominique Briquel; Nancy de Grummond");
D("plinynh","roman","Pliny the Elder, Natural History: portents and Etruscan lore",77,"completed 77 CE","Some two hundred medieval manuscripts; the oldest fragments are a 5th-century palimpsest at the abbey of St Paul im Lavanttal, Austria.","Latin",
 "An encyclopedia in 37 books. Book 2 records Etruscan teaching on lightning and the legend that Porsenna called down a bolt on a monster; book 28 tells how an Etruscan seer tried to steal the omen of the head found on the Capitol.",
 "Written by a Roman equestrian officer who died in the eruption of Vesuvius in 79 CE.",
 "A storehouse of Roman and Etruscan beliefs that survive nowhere else.",
 "Mary Beagon; Trevor Murphy; H. Rackham (Loeb translation)");
D("buzand","armenian","Pʻawstos Buzand, Epic Histories (Buzandaran Patmutʻiwnkʻ)",470,"c. 470s CE","Medieval Armenian manuscripts, chiefly in the Matenadaran, Yerevan; first printed in Constantinople in 1730.","Classical Armenian",
 "A history of Armenia from about 330 to 387 CE, told in the style of oral epic, which keeps old beliefs such as the aralez spirits who lick the wounds of fallen heroes to bring them back to life.",
 "Written in the generation after the invention of the Armenian alphabet, drawing on the songs of the great noble houses.",
 "The richest source for pre-Christian survivals in Armenian noble culture.",
 "Nina Garsoïan (translation and commentary, 1989); James R. Russell");
D("corippus","amazigh","Corippus, Iohannis (The War in Libya)",550,"c. 549–550 CE","A single surviving manuscript: Milan, Biblioteca Trivulziana, Cod. Triv. 686 (late medieval).","Latin",
 "A Latin epic on the Byzantine general John Troglita's wars against the Moorish (Amazigh) tribes of Libya, describing their gods, among them Gurzil, son of Ammon and a cow, whose bull image they carried into battle.",
 "Written in Carthage by an African Latin poet after Byzantium reconquered North Africa.",
 "The best ancient source for the gods of the Amazigh tribes of Late Antiquity.",
 "Yves Modéran (Les Maures et l'Afrique romaine, 2003); George W. Shea (translation, 1998)");
D("abreugalindo","amazigh","Juan de Abreu Galindo, History of the Conquest of the Seven Canary Islands",1632,"completed 1632","Manuscript copies; translated into English by George Glas (London, 1764).","Spanish",
 "A Franciscan's history of the Canaries and their native peoples, describing the gods Eraoranzan and Moneiba of El Hierro, the island's rain-giving tree Garoé, and the rock Idafe venerated on La Palma.",
 "Compiled from earlier conquest chronicles and island tradition more than a century after the conquest.",
 "With Espinosa, the main source for the religion of the islands other than Tenerife.",
 "George Glas (translation, 1764)");
D("njala","norse","Njáls saga",1280,"c. 1270–1290","About sixty manuscripts; the oldest, Reykjabók (AM 468 4to, c. 1300), is in the Árni Magnússon Institute, Reykjavík.","Old Norse (Icelandic)",
 "The longest Icelandic family saga: the friendship of Gunnarr of Hlíðarendi and Njáll, Gunnarr's last stand, and the burning of Njáll in his house. It includes dreams, omens, a dead man singing in his mound, the valkyrie poem Darraðarljóð and the conversion of Iceland.",
 "Written anonymously in southern Iceland about events of c. 960–1016.",
 "A major source for what thirteenth-century Icelanders believed about the dead, fate and the old gods.",
 "Einar Ól. Sveinsson (Íslenzk fornrit 12, 1954); Robert Cook (trans., 2001)");
D("heimskringla","norse","Snorri Sturluson, Heimskringla: sagas of the kings of Norway",1230,"c. 1230","The medieval codex Kringla burned in Copenhagen in 1728 except for one leaf, now in the National Library of Iceland, Reykjavík; the text survives in 17th-century copies and in other medieval manuscripts such as Codex Frisianus (AM 45 fol.).","Old Norse (Icelandic)",
 "History of the kings of Norway from the legendary Ynglings to 1177. The sagas of Hákon the Good and Óláfr Tryggvason describe sacrificial feasts, land-spirits and the conversion of Norway.",
 "Written in Iceland by Snorri, author of the Prose Edda.",
 "Our main narrative of the Norwegian conversion, though written two centuries after it.",
 "Bjarni Aðalbjarnarson (Íslenzk fornrit 26–28, 1941–51); Alison Finlay and Anthony Faulkes (trans., 2011–15)");
D("aidedcc","celtic","Aided Con Culainn (The Death of Cú Chulainn)",1160,"earliest version in the Book of Leinster, c. 1160; the tale is older","Book of Leinster (Trinity College Dublin, MS 1339); a later Early Modern Irish version, Oidheadh Chon Culainn, survives in later manuscripts.","Middle Irish",
 "The last fight of Cú Chulainn on the plain of Muirthemne: his enemies trap him, he is mortally wounded, binds himself to a standing stone and is beheaded by Lugaid son of Cú Roí, and Conall Cernach avenges him.",
 "Part of the Ulster Cycle.",
 "The classic death of the Irish hero; the image of him bound to the pillar became a symbol of the 1916 Rising.",
 "Whitley Stokes (Revue Celtique 3, 1876–78); Bettina Kimpton (ed., 2009)");
D("vukkaradzic","slavic","Vuk Karadžić, Serbian Folk Songs (Srpske narodne pjesme)",1814,"1814–1862 (several editions)","Printed in Vienna and Leipzig.","Serbian",
 "Epic and lyric songs collected by Vuk Stefanović Karadžić from singers such as Filip Višnjić and Tešan Podrugović: the battle of Kosovo, Prince Marko and the vilas, and the building of Skadar with a wife walled into its foundations.",
 "Gathered during the Serbian uprisings against Ottoman rule.",
 "The collection that made South Slavic oral epic famous in Europe; Goethe and Jacob Grimm admired it.",
 "Svetozar Koljević (The Epic in the Making, 1980); Albert B. Lord; Alan Dundes (The Walled-Up Wife, 1996)");
D("salazar","basque","Lope García de Salazar, Bienandanzas e fortunas",1475,"written 1471–1476","Manuscript copies; edited by Ángel Rodríguez Herrero (Bilbao, 1967).","Castilian Spanish",
 "A history of the world ending with the feuds of the Basque lineages, written by a Biscayan noble while held prisoner by his own sons. It gives the legend of Jaun Zuria, first lord of Biscay.",
 "Late medieval Biscay, a land of feuding lineages.",
 "The earliest full telling of the Jaun Zuria legend.",
 "Ángel Rodríguez Herrero (ed.); Jon Juaristi (El linaje de Aitor, 1987)");
D("livrolinhagens","basque","Count Pedro of Barcelos, Livro de Linhagens",1340,"c. 1340–1344, later revised","Medieval and later copies; edited by José Mattoso (Portugaliae Monumenta Historica, Nova Série, 1980).","Galician-Portuguese",
 "A Portuguese book of noble genealogies that includes family legends, among them the tale of Diego López, lord of Biscay, and his wife the lady with a goat's foot.",
 "Compiled by an illegitimate son of King Dinis of Portugal.",
 "Barandiarán and others compared the goat-footed lady with the Basque goddess Mari.",
 "José Mattoso (ed.); Jon Juaristi");
D("hahnalb","albanian","Johann Georg von Hahn, Greek and Albanian Folktales",1864,"1864","Printed in Leipzig, 2 vols.","German",
 "Tales collected by the Austrian consul in Janina and later Syros from Greek and Albanian speakers; among the first collections of Albanian folktales.",
 "Hahn was the founder of Albanian studies (Albanesische Studien, 1854).",
 "A founding collection for comparative study of Balkan tales; Hahn also proposed an early pattern of the hero's life.",
 "Robert Elsie");
D("kanun","albanian","The Kanun of Lekë Dukagjini",1913,"oral customary law; written down by Shtjefën Gjeçovi, published in the journal Hylli i Dritës from 1913 and as a book in 1933","Printed in Shkodër (1933).","Albanian (Gheg)",
 "The unwritten law of the northern Albanian highlands as recorded by a Franciscan priest: the besa or sworn word, the sanctity of the guest, the blood feud and the rules of house and family.",
 "Traditionally attributed to the 15th-century prince Lekë Dukagjini.",
 "The key source for traditional northern Albanian ideas of honour and hospitality.",
 "Leonard Fox (trans., 1989); Margaret Hasluck (The Unwritten Law in Albania, 1954)");
D("visaret","albanian","Këngë kreshnike (Songs of the Frontier Warriors), Visaret e Kombit II",1937,"recorded early 20th century; published 1937","Printed in Tirana, edited by the Franciscans Bernardin Palaj and Donat Kurti.","Albanian (Gheg)",
 "Heroic songs of the northern highlands, sung to the one-stringed lahuta, about Mujo and Halili of Jutbina and their wars with the Slavic kings, helped by the zanas, the fairies of the mountains.",
 "A living oral tradition shared, in part, with the Bosnian Muslim epic.",
 "The main Albanian oral epic, studied alongside the South Slavic songs recorded by Parry and Lord.",
 "Robert Elsie and Janice Mathie-Heck (trans., 2004); Stavro Skendi");
D("elsiedict","albanian","Robert Elsie, A Dictionary of Albanian Religion, Mythology and Folk Culture",2001,"2001","Printed in London and New York.","English",
 "Short articles on Albanian gods, spirits, rites and beliefs drawn from the older folklore collections: the kulshedra and the drangue, the zana, the shtriga, the fates, and the Beauty of the Earth.",
 "A modern reference work.",
 "The most convenient guide in English to Albanian mythology.",
 "Robert Elsie");
D("elsiefolk","albanian","Robert Elsie, Albanian Folktales and Legends",1994,"1994; enlarged edition 2001","Printed in Tirana (1994) and Peja (2001).","English",
 "English translations of traditional Albanian tales and legends, among them the legend of Rozafa and the castle of Shkodra.",
 "Translated from older Albanian collections.",
 "The standard English anthology of Albanian folktales.",
 "Robert Elsie");
D("milarepanamthar","tibetan","Tsangnyön Heruka, The Life of Milarepa",1488,"completed 1488","Block prints from the late 15th century onward, and many later xylograph editions and manuscripts.","Tibetan",
 "The life of the yogin Milarepa (c. 1040–1123). Cheated of his inheritance, he learns sorcery and kills his relatives by bringing down a house on a feast and destroys their crops with hail; repentant, he serves the translator Marpa, who makes him build and tear down towers before teaching him, and he wins awakening by meditating in mountain caves.",
 "Written by the 'madman of Tsang', a Kagyu yogin, who reworked earlier biographies.",
 "The most widely read work of Tibetan literature.",
 "Andrew Quintman (trans. 2010; The Yogin and the Madman, 2014); Lobsang P. Lhalungpa (trans. 1977)");
D("milagurbum","tibetan","The Hundred Thousand Songs of Milarepa (Mila Gurbum)",1488,"compiled by Tsangnyön Heruka, c. 1488","Block prints and manuscripts from the late 15th century onward.","Tibetan",
 "Episodes of Milarepa's wandering life told through his songs: his encounters with demons, hunters, disciples and patrons, and his contest of magic with the Bon priest Naro Bönchung for Mount Kailash.",
 "Compiled as a companion to the Life of Milarepa.",
 "A main source of Tibetan religious poetry and of the sacred geography of Kailash.",
 "Garma C. C. Chang (trans. 1962); Christopher Stagg (trans. 2016)");
D("segyeong","korean","Segyeong bon-puri (Jeju song of the farming goddess Jacheongbi)",1960,"oral; recorded in the 20th century","Recorded from Jeju shamans; the standard collection is Hyun Yong-jun, Jeju-do musok jaryo sajeon (1980).","Korean (Jeju dialect)",
 "The shaman song of Jacheongbi, a girl who goes to study disguised as a boy, falls in love with the heavenly youth Mun Doryeong, and after many trials brings the seeds of grain down from heaven to become the goddess of farming.",
 "Sung in the great shaman rituals (keut) of Jeju island.",
 "A rare Korean myth in which a heroine founds agriculture.",
 "Hyun Yong-jun; Boudewijn Walraven");
D("zhoushu","turkic","Zhou shu (Book of Zhou): the wolf ancestry of the Türks",636,"compiled 636 CE","Printed editions of the Chinese dynastic histories; the account of the Türks is in chapter 50.","Classical Chinese",
 "The official history of the Northern Zhou dynasty, compiled under Linghu Defen. Its chapter on the Türks says that their Ashina ancestor was a boy, the only survivor of a massacre, whose feet had been cut off; a she-wolf fed him, and in a cave in the mountains north of Gaochang she bore him ten sons.",
 "Written at the early Tang court, soon after the fall of the First Türk Khaganate.",
 "The oldest written form of the Türk wolf-ancestor myth; the same chapter gives a second version linked to the land of Suo.",
 "Liu Mau-tsai (German trans. of the Chinese sources, 1958); Peter B. Golden; Denis Sinor");
D("jangar","turkic","Jangar (Kalmyk and Oirat epic)",1804,"fragments printed 1804; full songs recorded from 1908","Benjamin Bergmann, Nomadische Streifereien unter den Kalmüken (1804–05); songs of the bard Eelyan Ovla recorded in 1908 and published by Władysław Kotwicz in 1910.","Kalmyk (Oirat Mongolian)",
 "The heroic epic of Jangar, an orphan who becomes khan of the paradise land of Bumba, where everyone stays twenty-five years old, and of his warriors who defend it against monstrous enemies.",
 "Sung by bards (jangarchi) among the Kalmyks of the Volga and the Oirats of Xinjiang and western Mongolia.",
 "One of the great Mongolian heroic epics.",
 "Nicholas Poppe; Walther Heissig");
D("radloffsibirien","turkic","Wilhelm Radloff, Aus Sibirien",1884,"1884","Printed in Leipzig in two volumes.","German (from Altai Turkic)",
 "Travel notes and ethnography of the Turkic peoples of the Altai and southern Siberia, including the Altaian creation story in which God and the first man fly over the primeval water as black geese, and the man who steals earth from the bottom becomes Erlik, lord of the underworld.",
 "Radloff worked in the Altai for many years as a schoolteacher and linguist.",
 "A classic description of Altaian shamanism and a main source for the earth-diver myth in Siberia.",
 "Mircea Eliade; Anna-Leena Siikala");
D("rinktales","siberian","Hinrich Rink, Tales and Traditions of the Eskimo",1875,"Danish 1866–71; English 1875","Printed in Copenhagen (Eskimoiske Eventyr og Sagn) and in Edinburgh and London.","Greenlandic (in translation)",
 "Hundreds of Greenlandic Inuit tales gathered by a Danish administrator, many of them written down by Greenlanders themselves, among them the blind boy who regains his sight through a loon and the sister and brother who became the sun and the moon.",
 "Collected in Greenland in the 1850s and 1860s; some were illustrated by the Greenlandic artist Aron of Kangeq.",
 "The first large collection of Inuit oral literature.",
 "Kirsten Thisted; Knud Rasmussen");
D("jochelsonkoryak","siberian","Waldemar Jochelson, The Koryak",1905,"1905–08","Published by the American Museum of Natural History as volume 6 of the Jesup North Pacific Expedition.","English (from Koryak)",
 "An ethnography of the Koryak of Kamchatka with a large collection of myths about Big Raven (Quikinn.aqu), the first man and ancestor of the Koryak, his wife Miti and their children.",
 "Recorded in 1900–01 on the Jesup Expedition organized by Franz Boas.",
 "A classic source for the Raven myths shared on both sides of the Bering Strait.",
 "Igor Krupnik; William W. Fitzhugh");
D("munkacsivogul","siberian","Bernát Munkácsi, Vogul Folk Poetry Collection (Vogul népköltési gyűjtemény)",1892,"recorded 1888–89; published 1892–1921","Published by the Hungarian Academy of Sciences, Budapest, in four volumes.","Mansi (with Hungarian translation)",
 "Mansi (Vogul) myths, prayers, bear-feast songs and heroic songs: the sky god Numi-Torem, the making of the earth, and his youngest son, the World-Watching Man (Mir-susne-hum), who rides a white horse around the world.",
 "Munkácsi travelled among the Mansi of the northern Urals and the Ob in 1888–89.",
 "The foundational record of Mansi mythology.",
 "Éva Schmidt; Anna-Leena Siikala");
D("liangshu","southeastasian","Liang shu (Book of Liang): the founding of Funan",636,"compiled 629–636 CE","Printed editions of the Chinese dynastic histories; the account of Funan is in chapter 54.","Classical Chinese",
 "The history of the Liang dynasty, compiled by Yao Silian, describes Funan in the lower Mekong. Its founding story says that the queen Liuye ('Willow Leaf') attacked a merchant ship, and the foreigner Hun Tian shot an arrow through her boat, then married her and ruled the land.",
 "Based in part on the reports of the 3rd-century Chinese envoys Kang Tai and Zhu Ying.",
 "The oldest account of the founding legend later told of Kaundinya and the nāga princess in Cambodia.",
 "Paul Pelliot (1903); George Cœdès; Michael Vickery");
D("glasspalace","southeastasian","The Glass Palace Chronicle (Hmannan Yazawin)",1832,"compiled 1829–32","Compiled at the court of King Bagyidaw in Ava; printed editions from the 1880s.","Burmese",
 "The official chronicle of the Burmese kings, compiled by a royal commission. Its opening chapters tell of the founding of Tagaung, of Pyusawhti, who freed Pagan from a giant bird, a boar, a tiger, a flying squirrel and a gourd vine, and of the blacksmith Nga Tin De, burned to death in a tree by a jealous king, who became the Mahagiri nat.",
 "Built on earlier chronicles such as U Kala's Mahayazawin (c. 1724).",
 "The standard Burmese royal history and a main source for the cult of the Thirty-Seven Nats.",
 "Pe Maung Tin & G. H. Luce (trans. 1923); Michael Aung-Thwin");
D("ibalongepic","southeastasian","Ibalong (Bikol epic fragment)",1895,"published 1895","Printed in the Spanish friar José Castaño's Breve noticia acerca del origen, religión, creencias y supersticiones de los antiguos indios del Bicol (1895).","Spanish (from Bikol)",
 "Fragments of an epic of the land of Ibalong in southern Luzon: the hero Baltog kills the giant boar Tandayag, Handyong clears the land of monsters and serpents and gives the people laws, and Bantong defeats the half-human Rabot.",
 "Castaño says it came from a poem sung by a bard called Cadugnung.",
 "The only record of a Bikol epic; how much of it is folk tradition and how much the friar's reworking is debated.",
 "Merito B. Espinas; Damiana L. Eugenio");
D("darangen","southeastasian","Darangen (Maranao epic)",1986,"oral; full transcription published 1986–95","Transcribed with English translation by the Folklore Division of Mindanao State University, Marawi.","Maranao",
 "The sung epic of the Maranao of Lake Lanao, in some 17 cycles and over 72,000 lines, centred on the kingdom of Bembaran and its hero, Prince Bantugan.",
 "Performed over several nights at weddings and festivals; proclaimed by UNESCO in 2005 a Masterpiece of the Oral and Intangible Heritage of Humanity.",
 "The longest Philippine epic.",
 "E. Arsenio Manuel (survey of Philippine folk epics, 1963)");
D("pararaton","southeastasian","Pararaton (Book of Kings)",1500,"compiled late 15th–16th century; oldest dated manuscript 1613","Palm-leaf manuscripts from Bali; edited by J. L. A. Brandes (1896).","Middle Javanese",
 "A Javanese chronicle of the kings of Singhasari and Majapahit that opens with the legend of Ken Arok: a robber who is secretly the son of the god Brahmā kills the ruler of Tumapel with a kris and takes his wife Ken Dedes, founding a dynasty, while the kris-maker's curse claims him and his heirs.",
 "Prose; the opening part reads as legend, the later part as annals.",
 "The founding legend of the Singhasari and Majapahit royal line.",
 "J. L. A. Brandes (1896); I. Gusti Putu Phalgunadi (trans. 1996)");
D("babadtanahjawi","southeastasian","Babad Tanah Jawi (Chronicle of the Land of Java)",1750,"18th century, from older material; many versions","Javanese manuscripts from the courts of Kartasura, Surakarta and Yogyakarta; prose edition by J. J. Meinsma (1874–77).","Javanese",
 "The court chronicle of Mataram, which leads from the prophets and Javanese heroes to Senopati, founder of Mataram, who meditates by the southern sea and is received by Ratu Kidul, Queen of the Southern Ocean, who promises to help him and his descendants.",
 "Written to legitimize the Mataram dynasty.",
 "The source of the bond between the rulers of Yogyakarta and Surakarta and the sea goddess.",
 "M. C. Ricklefs; H. J. de Graaf; J. J. Ras");
D("callawaytales","african","Henry Callaway, Nursery Tales, Traditions, and Histories of the Zulus",1868,"1866–1868 (issued in parts); vol. 1 1868","Printed in Natal (Springvale) and London; Zulu text with English translation.","Zulu",
 "Folktales told to the missionary Henry Callaway by Zulu narrators, printed in Zulu with a facing translation: the trickster Uthlakanyana, the mother Unanana who is swallowed by an elephant, cannibal and ogre tales, and historical traditions.",
 "Collected at the Springvale mission in Natal in the 1850s–60s, before the Zulu kingdom's defeat in 1879.",
 "One of the earliest large collections of African oral narrative published in the original language.",
 "Henry Callaway; Harold Scheub (on Nguni oral narrative)");
D("prandiorixas","afrodiaspora","Reginaldo Prandi, Mitologia dos Orixás",2001,"2001","Printed in São Paulo (Companhia das Letras).","Portuguese",
 "A large compilation of myths of the orixás gathered from Brazilian Candomblé and Cuban sources and from earlier collections in Africa and the Americas, arranged by deity.",
 "Compiled by a Brazilian sociologist of religion.",
 "The standard Portuguese anthology of orixá myths.",
 "Reginaldo Prandi; Pierre Verger; Roger Bastide");
D("dahle","malagasy","Lars Dahle, Specimens of Malagasy Folk-lore",1877,"1877","Printed in Antananarivo.","Malagasy",
 "A Norwegian missionary's collection of Malagasy proverbs, tales, songs and kabary (oratory), printed in Malagasy, including the story of the first people's choice between death like the moon and death like the banana.",
 "Gathered from the Merina of the central highlands.",
 "The first large printed collection of Malagasy oral literature; later re-edited by John Sims (Anganon'ny Ntaolo, 1908).",
 "Lars Dahle; Lee Haring");
D("beckwithmyth","polynesian","Martha Warren Beckwith, Hawaiian Mythology",1940,"1940","Printed in New Haven (Yale University Press for Vassar College).","English",
 "A survey of Hawaiian gods, heroes and tales drawn from Hawaiian-language newspapers, manuscripts and earlier collections such as Fornander's: Kāne and Kanaloa, Lono, Hina, the menehune and many others, with their Polynesian parallels.",
 "Compiled by a folklorist who worked with Hawaiian scholars including Mary Kawena Pukui.",
 "Still the standard reference work on Hawaiian mythology.",
 "Martha Warren Beckwith; Katharine Luomala (introduction to the 1970 reprint)");
D("malo","polynesian","David Malo, Moʻolelo Hawaiʻi (Hawaiian Antiquities)",1840,"written c. 1835–1853; English 1903","Manuscript in the Bishop Museum Archives, Honolulu; translated by N. B. Emerson (1903); new edition and translation by Charles Langlas and Jeffrey Lyon (2020).","Hawaiian",
 "A Native Hawaiian scholar's description of the old religion, kapu system, genealogies and customs, including Wākea and Papa and the origin of the eating kapu.",
 "Written by a pupil of the Lahainaluna mission school after the abolition of the kapu in 1819.",
 "One of the few accounts of pre-Christian Hawaii written by a Hawaiian who grew up in it.",
 "Malcolm Naea Chun; Charles Langlas and Jeffrey Lyon");
D("jensenhainuwele","melanesian","Adolf E. Jensen and Hermann Niggemeyer, Hainuwele",1939,"1939","Printed in Frankfurt (Frobenius Institute).","German",
 "Myths of the Wemale and Alune of western Seram (Ceram) in the Moluccas, recorded on the Frobenius Institute expedition of 1937–1938, including the murdered girl Hainuwele from whose buried body tubers grow.",
 "The islands lie between Melanesia and Indonesia; the tellers were hill peoples of West Seram.",
 "Jensen built his theory of the 'dema' deity, killed at the beginning so that food plants may live, on this myth.",
 "Adolf E. Jensen; Jonathan Z. Smith ('A Pearl of Great Price', 1976)");
D("landtmankiwai","melanesian","Gunnar Landtman, The Folk-Tales of the Kiwai Papuans",1917,"1917","Printed in Helsinki (Acta Societatis Scientiarum Fennicae 47).","English",
 "Several hundred tales recorded by a Finnish anthropologist among the Kiwai of the Fly River delta, Papua, including the cycle of Sido, the first man to die, whose spirit opened the road to the land of the dead.",
 "Fieldwork of 1910–1912.",
 "The main source for Kiwai mythology.",
 "Gunnar Landtman; A. C. Haddon (foreword)");
D("grimblegilbert","melanesian","Arthur Grimble, Gilbertese myths",1922,"1922; collected writings 1989","'Myths from the Gilbert Islands', Folk-Lore 33 (1922); Tungaru Traditions, ed. H. E. Maude (1989).","English",
 "Myths of Kiribati recorded by a British colonial officer, above all the creation of the world by the spider Nareau, who pries apart sky and earth in the darkness.",
 "Grimble served in the Gilbert Islands from 1914 to 1933.",
 "The main source for the Nareau cycle of Micronesia.",
 "Arthur Grimble; H. E. Maude");
D("garciasanvitores","melanesian","Francisco García, Life of Diego Luis de Sanvitores",1683,"1683","Printed in Madrid; English translation published by the Micronesian Area Research Center, University of Guam (2004).","Spanish",
 "A Jesuit biography of the missionary to Guam killed in 1672, with the earliest report of Chamorro belief: the world made from the body of Puntan by his sister, and the spirits of ancestors (aniti).",
 "Written after the first Spanish mission to the Mariana Islands.",
 "The oldest written source for the Chamorro creation myth.",
 "Francisco García SJ; Francis X. Hezel");
D("spencergillen","australian","Baldwin Spencer and F. J. Gillen, The Native Tribes of Central Australia",1899,"1899","Printed in London (Macmillan); Spencer's field notes, photographs and collections are in Museums Victoria, Melbourne.","English",
 "The first detailed ethnography of the Arrernte (Arunta) of the Alice Springs region, describing the Alcheringa (Dreaming) ancestors, totemic centres, tjurunga and initiation, with myths such as the Ungambikula who cut the first people free and the wanderings of the Achilpa.",
 "Gillen was the telegraph stationmaster at Alice Springs; Spencer a biology professor at Melbourne. The great ceremonies of 1896 were staged for them.",
 "Hugely influential on Durkheim, Freud and Frazer; its methods and some of its interpretations were criticised by Carl and T. G. H. Strehlow.",
 "D. J. Mulvaney and J. H. Calaby (biography of Spencer, 1985); Howard Morphy");
D("leland","nativeamerican","Charles G. Leland, The Algonquin Legends of New England",1884,"1884","Printed in Boston by Houghton, Mifflin.","English",
 "Tales of the Wabanaki peoples (Passamaquoddy, Penobscot and Mi'kmaq) centred on the culture hero Glooskap, his deeds, his defeat by a baby and his departure from the world.",
 "Collected in Maine and the Maritime provinces, partly through the missionary Silas Rand's Mi'kmaq records and the collector Abby Alger.",
 "The best-known 19th-century collection of Wabanaki tales; Leland's comparisons with Norse myth are now rejected.",
 "Ruth Holmes Whitehead (Stories from the Six Worlds, 1988); Frank G. Speck");
D("algic","nativeamerican","Henry Rowe Schoolcraft, Algic Researches",1839,"1839","Printed in New York by Harper & Brothers (2 vols.).","English",
 "Ojibwe and other Algonquian tales, including the cycle of the trickster and culture hero Manabozho (Nanabozho).",
 "Gathered at Sault Ste. Marie, much of it through Schoolcraft's Ojibwe wife Jane Johnston Schoolcraft and her family.",
 "The first large printed collection of Native American stories; Longfellow drew on it for The Song of Hiawatha.",
 "Robert Dale Parker (ed. of Jane Johnston Schoolcraft, 2007); Stith Thompson");
D("ojibwatexts","nativeamerican","William Jones, Ojibwa Texts",1917,"recorded 1903–1905; published 1917–1919","Publications of the American Ethnological Society 7 (2 vols.), edited by Truman Michelson.","Ojibwe, with English translation",
 "Stories told by Ojibwe narrators north and west of Lake Superior, including a long Nanabushu cycle: the death of his brother, the flood and the remaking of the earth.",
 "Recorded in the original language by the Meskwaki-descended anthropologist William Jones.",
 "The fullest early Ojibwe-language record of the Nanabozho cycle.",
 "Truman Michelson (ed.); Basil Johnston");
D("walkerlakota","nativeamerican","James R. Walker's Lakota manuscripts",1900,"recorded 1896–1914; published 1980–1983","Walker papers, History Colorado (Denver) and the American Museum of Natural History; edited as Lakota Belief and Ritual (1980) and Lakota Myth (1983).","Lakota and English",
 "Accounts of the Lakota cosmos given by Oglala holy men at Pine Ridge, and Walker's own literary arrangement of them: Inyan the Rock, Maka the Earth, Skan the Sky, Wi the Sun, Tate the Wind and the trickster Iktomi.",
 "Walker was agency physician at Pine Ridge and was taught by holy men such as George Sword and Finger.",
 "Indispensable but contested: some of the systematic cosmogony may be Walker's own reconstruction.",
 "Raymond J. DeMallie and Elaine A. Jahner (editors)");
D("blackfootlodge","nativeamerican","George Bird Grinnell, Blackfoot Lodge Tales",1892,"1892","Printed in New York by Charles Scribner's Sons.","English",
 "Stories of the Blackfoot (Siksika, Kainai and Piikani), among them Scarface's journey to the Sun, the trickster Old Man (Napi) and the origin of the Sun Dance.",
 "Recorded on the northern Plains in the 1880s.",
 "A standard early collection of Blackfoot narrative.",
 "Clark Wissler and D. C. Duvall (Mythology of the Blackfoot Indians, 1908)");
D("inkarri","andean","The Inkarrí myths",1956,"recorded 1955–1956 and later","Published by José María Arguedas in 'Puquio, una cultura en proceso de cambio' (Revista del Museo Nacional, Lima, 1956); further versions edited by Juan M. Ossio (1973).","Quechua and Spanish",
 "Modern Quechua stories of Inkarrí, the Inca king killed by the Spanish king, whose buried head is growing a new body; when it is whole he will return.",
 "Recorded in Puquio (Ayacucho) and other highland villages by Arguedas, Josafat Roel Pineda and others.",
 "The main evidence for an Andean messianic tradition about the return of the Inca.",
 "Juan M. Ossio; Alberto Flores Galindo; Henrique Urbano");
D("rosales","southamerican","Diego de Rosales, General History of the Kingdom of Chile",1674,"completed 1674","Manuscript rediscovered in the 19th century; first printed in Valparaíso, 1877–1878, edited by Benjamín Vicuña Mackenna.","Spanish",
 "A Jesuit's history of Chile, with chapters on Mapuche beliefs, including the flood from which people escaped on a three-peaked hill called Thegtheg.",
 "Rosales spent decades as a missionary among the Mapuche.",
 "The earliest substantial source for the Mapuche flood story.",
 "Louis C. Faron; Ana Mariella Bacigalupo");
D("nimuendaju","southamerican","Curt Nimuendajú, The Apapocúva-Guaraní myths of creation and destruction",1914,"1914","Zeitschrift für Ethnologie 46 (Berlin, 1914).","German, with Guaraní",
 "Apapocúva Guaraní accounts of Our Great Father, the death of Our Mother among the jaguars, the twin Sun and Moon, the coming destruction of the earth and the Land Without Evil.",
 "Nimuendajú lived with the Apapocúva in São Paulo state from 1905 and was adopted by them.",
 "The foundation text for the study of Guaraní prophetism.",
 "Hélène Clastres; Pierre Clastres; Egon Schaden");
D("kogi","southamerican","Gerardo Reichel-Dolmatoff, Los Kogi",1950,"1950–1951","Revista del Instituto Etnológico Nacional 4 (Bogotá, 2 vols.).","Spanish",
 "An ethnography of the Kogi of the Sierra Nevada de Santa Marta, Colombia, including the creation chant of the Mother and the priests (mamas).",
 "Fieldwork in 1946–1950.",
 "The classic study of the Kogi.",
 "Alan Ereira; Gerardo Reichel-Dolmatoff");
D("simonnoticias","southamerican","Pedro Simón, Noticias historiales",1627,"first part printed 1627","Printed in Cuenca (Spain), 1627; later parts first printed in the 19th century.","Spanish",
 "A Franciscan history of the conquest of Venezuela and New Granada, with the Muisca stories of Bachué from Lake Iguaque, the teacher Bochica and the flood of the Bogotá plain.",
 "Simón worked in Bogotá from 1604.",
 "The main early source for Muisca myth.",
 "Juan Rodríguez Freyle; Carl Henrik Langebaek");
D("elcarnero","southamerican","Juan Rodríguez Freyle, El Carnero",1636,"written 1636–1638; printed 1859","Manuscript copies; first printed in Bogotá, 1859.","Spanish",
 "A chronicle of colonial Bogotá that includes the description of the Muisca ceremony at Lake Guatavita, the origin of the legend of El Dorado.",
 "Freyle says he had the account from a nephew of the last independent ruler of Guatavita.",
 "The classic description of the El Dorado rite; gold rafts found in the region support its general picture.",
 "Carl Henrik Langebaek; John Hemming (The Search for El Dorado, 1978)");
D("jurupari","southamerican","Ermanno Stradelli, The legend of Jurupari",1890,"1890","Bollettino della Società Geografica Italiana (Rome, 1890).","Italian (from Nheengatu)",
 "The legend of Jurupari, a lawgiver born of a virgin, who gives men their laws and the sacred flutes that women may not see.",
 "Written down in the Rio Negro region by the Indigenous scholar Maximiano José Roberto and translated by the explorer Stradelli.",
 "The fullest early text of the Jurupari tradition of the north-west Amazon.",
 "Stephen Hugh-Jones; Gerardo Reichel-Dolmatoff");
D("oselvagem","southamerican","José Vieira Couto de Magalhães, O Selvagem",1876,"1876","Printed in Rio de Janeiro.","Portuguese and Tupi (Nheengatu)",
 "A grammar of the Tupi lingua franca with a collection of Amazonian legends, including the origin of manioc from the grave of the child Mani.",
 "Written for the Brazilian government by a general and provincial governor.",
 "A founding work of Brazilian folklore studies.",
 "Luís da Câmara Cascudo");

MS.parallels.push(
 { id:"walledwife", title:"The wife walled into the foundations: Rozafa, Skadar and Hiel's sons", v:"debated",
   bible:"Joshua 6:26; 1 Kings 16:34", quran:"—", texts:["elsiefolk","elsiedict","vukkaradzic"],
   same:"A building will not stand until a human life is built into it: in the Albanian legend of Rozafa and the Serbian song of Skadar a young wife is walled into the foundations. In the Bible, Joshua curses whoever rebuilds Jericho to lay its foundation at the cost of his firstborn, and Hiel of Bethel later loses his sons Abiram and Segub when he rebuilds it.",
   diff:"The Balkan songs tell the sacrifice from the victim's side, with the mother asking to nurse her child through the wall; the biblical verses record a curse fulfilled and do not say how the sons died.",
   view:"Folklorists such as Alan Dundes treat the walled-up wife as a Balkan ballad type found in Albanian, Serbian, Greek, Romanian, Bulgarian and Hungarian versions. Whether 1 Kings 16:34 describes a real foundation sacrifice or simply the deaths foretold by the curse is debated." }
);
add("creation",["damascius"]);
add("creation",["radloffsibirien"]);
add("births",["zhoushu"]);
add("underworld",["darangen"]);
add("heavenhell",["milarepanamthar"]);
add("cosmicbody",["garciasanvitores"]);
add("flood",["rosales","simonnoticias"]);
add("births",["jurupari","oselvagem"]);
add("darkness",["kogi"]);
add("whitegods",["simonnoticias"]);
})();
