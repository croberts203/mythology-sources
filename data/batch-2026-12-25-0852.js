// Batch 2026-12-25-0852 run — new Sámi tradition, new documents for many traditions
(function(){
function D(id,t,name,yr,date,copy,lang,what,context,scholars,who,flag){var o={id:id,t:t,name:name,yr:yr,date:date,copy:copy,lang:lang,what:what,context:context,scholars:scholars,who:who};if(flag)o.flag=flag;MS.texts.push(o);}
function add(pid, ids){ var p=MS.parallels.find(function(x){return x.id===pid}); if(p) ids.forEach(function(i){ if(p.texts.indexOf(i)<0) p.texts.push(i); }); }
// ---- Sámi (new tradition) ----
MS.traditions.push(
 { id:"sami", name:"Sámi", region:"Sápmi: northern Norway, Sweden and Finland and the Kola Peninsula of Russia", span:"recorded c. 1180 – present (mostly 1640s – 1920s)",
   intro:"The Sámi, the reindeer herders, fishers and hunters of the far north of Europe, honoured the Sun (Beaivi), the thunderer Horagalles, the Wind Man, the lord of wild animals, and a family of birth goddesses, the Áhkkát, who placed a soul in every child. Sacred stones (sieidi) stood by lakes and on fells, and the noaidi, the shaman, beat his painted drum to send his soul to the land of the dead and to the holy mountains of the helper spirits.",
   evidence:"A brief notice in the 12th-century Historia Norwegie; Olaus Magnus (1555); the reports that Swedish priests wrote for the Lapponia of Johannes Schefferus (1673); the Danish-Norwegian missionary records of the 1710s–1730s (Isaac Olsen, Hans Skanke, Jens Kildal) and E. J. Jessen's survey printed with Knud Leem in 1767; the surviving drums; and 19th- and 20th-century collections and Sámi writers such as Lars Levi Laestadius and Johan Turi.",
   caveat:"Almost all the old evidence was written by missionaries whose task was to destroy the religion they described, often from the confessions of Sámi forced to give up their drums. Practice differed greatly between the South, Lule, North and East Sámi, and the names of the gods were recorded in many spellings.",
   read:[["Johannes Schefferus, The History of Lapland (Internet Archive)","https://archive.org/search?query=Schefferus+History+of+Lapland"],["J. A. Friis, Lappisk mythologi (Internet Archive)","https://archive.org/search?query=Friis+Lappisk+mythologi"]] }
);
D("olausmagnus","sami","Olaus Magnus, Historia de gentibus septentrionalibus (A Description of the Northern Peoples)",1555,"1555","Printed in Rome in 1555; many later editions and abridgements.","Latin",
 "A vast illustrated description of Scandinavia by the exiled Catholic archbishop of Uppsala, with chapters on the Sámi and Finns: their skis and reindeer, their worship, and the magicians who sold winds to sailors tied up in knots.",
 "Olaus wrote in Rome after the Swedish Reformation, drawing on his own travels in the north in 1518–19 and on older tradition; the woodcuts became the standard picture of the North for two centuries.",
 "A precious early witness, but mixing observation with hearsay and classical commonplaces about the far north.",
 "P. G. Foote (ed., English trans., Hakluyt Society 1996–98); John Granlund");
D("rheenrelation","sami","Samuel Rheen, En kortt Relation om Lapparnes Lefwarne och Sedher (A Short Account of the Lapps' Life and Customs)",1671,"written c. 1671","Manuscript; printed in 1897 by K. B. Wiklund in the series Svenska landsmålen.","Swedish",
 "A priest's account of the Lule Sámi of Jokkmokk: their gods Thor (Horagalles), Storjunkare and the Sun, the sacrifices at sacred stones, the drum and the noaidi's trance, the bear hunt and the burial of the bear's bones.",
 "Rheen served as pastor in Jokkmokk and wrote his report at the request of the Swedish chancellery for the book that became Schefferus' Lapponia.",
 "One of the most valuable of the 'priests' reports' used by Schefferus; a hostile but well-informed witness.",
 "Håkan Rydving; Louise Bäckman; K. B. Wiklund (ed. 1897)");
D("graanrelation","sami","Olof Graan, Relation eller en fullkomblig beskrifning om Lapparnas ursprung (Account of the Origin of the Lapps)",1672,"written c. 1672","Manuscript; printed in 1899 in Svenska landsmålen.","Swedish",
 "A priest's report on the Ume and Pite Sámi, describing their origin, their gods and sacred stones, their sacrifices and the use of the drum.",
 "Graan, pastor in Piteå and later in Skellefteå, wrote for the same Swedish government inquiry that produced Schefferus' Lapponia.",
 "Used alongside Rheen as a primary source for the South and Ume Sámi religion of the 17th century.",
 "Håkan Rydving; Louise Bäckman");
D("isaacolsen","sami","Isaac Olsen, Om lappernes vildfarelser og overtro (On the Errors and Superstitions of the Lapps)",1715,"written c. 1715","Manuscript in the Royal Library, Copenhagen; printed by Just Qvigstad in Kildeskrifter til den lappiske mythologi (1910).","Danish",
 "A detailed account of the religion of the coastal Sámi of Finnmark: the noaidi's helper spirits, the holy Saivo mountains and their spirit animals, the land of the dead, the drum and its figures, and sacrifices.",
 "Olsen was a schoolmaster and catechist who worked among the Sámi for about twenty years before joining Thomas von Westen's Danish-Norwegian mission.",
 "Perhaps the richest single early source on North Sámi religion, written by a man who learned the language well.",
 "Just Qvigstad (ed. 1910); Håkan Rydving; Rune Blix Hagen");
D("skanke","sami","Hans Skanke, Epitomes historiae missionis Lapponicae (with the Nærmere Efterretning om den lappiske Hedendom)",1730,"c. 1728–31","Manuscript; the section on Sámi religion was printed by Just Qvigstad in 1945.","Danish",
 "A history of the Danish-Norwegian mission to the Sámi, with a systematic account of the Sámi gods, the birth goddesses, the dead, the sacrifices and the drum, based on the papers of the missionary Thomas von Westen.",
 "Skanke was a priest and teacher at the mission seminary in Trondheim; much of what von Westen learned survives only through him.",
 "An important but second-hand source, systematised by a theologian.",
 "Just Qvigstad; Håkan Rydving");
D("kildal","sami","Jens Kildal, Afguderiets Dempelse og den sande Lærdoms Fremgang (The Suppression of Idolatry and the Progress of True Doctrine)",1730,"written c. 1730s","Manuscript; printed in 1807 in Skandinavisk Litteraturselskabs Skrifter.","Danish",
 "A missionary priest's account of the Sámi religion of Nordland: the high god Radien and his son, the birth goddesses Madderakka and her daughters, the land of the dead, the noaidi's drum, and sacrifices to the sieidi stones.",
 "Kildal was the missionary priest at Saltdal and Skjerstad; he confiscated drums and questioned Sámi about their beliefs.",
 "A key source for the 'divine family' of the Sámi; scholars debate how far its tidy system reflects Sámi thought rather than the missionaries' questions.",
 "Håkan Rydving; Louise Bäckman; Juha Pentikäinen");
D("leemlapper","sami","Knud Leem, Beskrivelse over Finmarkens Lapper (with E. J. Jessen, Afhandling om de norske Finners og Lappers hedenske Religion)",1767,"1767","Printed in Copenhagen in Danish and Latin, with engravings; Jessen's treatise on the heathen religion was bound with it.","Danish and Latin",
 "Leem's description of the Sámi of Finnmark, followed by Erich Johan Jessen-Schardebøll's survey of their pre-Christian religion compiled from the mission archives: the gods Radien, Beiwe, Horagalles and Bieggolmai, the birth goddesses, Rutu the plague, the holy days, the dead and Saivo.",
 "Leem was a missionary and Sámi linguist; Jessen, a Danish official, summarised the reports of von Westen's mission.",
 "The standard 18th-century compendium, used by every later writer; it repeats the missionaries' systematisation.",
 "Håkan Rydving; Rune Blix Hagen");
D("friislappisk","sami","J. A. Friis, Lappisk mythologi, eventyr og folkesagn (Sámi Mythology, Tales and Legends)",1871,"1871","Printed in Christiania (Oslo).","Norwegian",
 "A collection of Sámi legends and folktales from northern Norway together with a survey of the old religion drawn from the missionary records: stories of Stallo, of the underground people, of noaidi who fought in animal form, and of the sun and thunder.",
 "Friis was professor of Sámi at the University of Christiania and also compiled a Sámi dictionary.",
 "A useful collection, though Friis retold the tales in Norwegian and combined variants.",
 "Just Qvigstad; Håkan Rydving");
D("laestadiusfrag","sami","Lars Levi Laestadius, Fragments of Lappish Mythology (Fragmenter i lappska mythologien)",1845,"written c. 1840–45","Manuscript, written for the French Recherche expedition, long thought lost; edited in Swedish by Juha Pentikäinen (1997), English translation by Börje Vähämäki (2002).","Swedish",
 "A study of Sámi gods, spirits, sacrifices and legends by the famous revivalist preacher, who was of partly Sámi descent and spent his life among them: the Sun, Tiermes, Ruotta the disease spirit, the Saivo, the underground people, and many legends.",
 "Laestadius, pastor at Karesuando and Pajala and a noted botanist, wrote the work for the French scientist Paul Gaimard; it lay unpublished in archives for 150 years.",
 "Valuable because Laestadius knew the language and the people, though he also argued with earlier writers and had his own theological views.",
 "Juha Pentikäinen (ed. 1997); Börje Vähämäki (trans. 2002)");
// ---- Malagasy ----
D("sibree","malagasy","James Sibree, The Great African Island: Chapters on Madagascar",1880,"1880","Printed in London by Trübner.","English",
 "A missionary's survey of Madagascar's geography, peoples, customs, religion and folklore, including burial customs, ancestral beliefs and proverbs.",
 "Sibree, a missionary architect of the London Missionary Society, worked in Madagascar from 1863 and later edited the Antananarivo Annual.",
 "A standard 19th-century source; its views of Malagasy religion are those of a Protestant missionary of his time.",
 "Gwyn Campbell; Maurice Bloch");
// ---- fork B documents ----
D("williamsfiji","melanesian","Thomas Williams and James Calvert, Fiji and the Fijians",1858,"1858 (2 vols.)","Printed in London in 1858; volume 1, by the Wesleyan missionary Thomas Williams, describes the islands, their people and their religion.","English",
 "A missionary's description of Fijian life and religion, written from Williams's years on the islands (1840–1853), with accounts of the serpent god Degei, his bird and the great flood, and of the road the souls of the dead must travel.",
 "Written to support the Methodist mission; Williams saw the old religion as heathenism, but he lived among Fijians for thirteen years and recorded much that is not found elsewhere.",
 "G. C. Henderson (edited Williams's journal, 1931); Basil Thomson (The Fijians, 1908) built on it",
 "Missionary record");
D("deaconmalekula","melanesian","A. Bernard Deacon, Malekula: A Vanishing People in the New Hebrides",1934,"Field notes 1926–1927; published 1934","Published in London by George Routledge in 1934, edited from the notes Deacon left when he died on Malekula in 1927.","English",
 "Deacon's ethnography of Malekula (Vanuatu), with the beliefs about the journey of the dead and the sand drawings a ghost must complete to pass the guardian of the land of the dead.",
 "Deacon died of blackwater fever at 24; Camilla Wedgwood assembled the book from his notebooks, so parts are unfinished.",
 "Camilla H. Wedgwood (editor); John Layard (Stone Men of Malekula, 1942)",
 "Ethnography");
D("lyontablet","etruscan","The Claudian Tablet (Tabula Claudiana), Lyon",48,"48 CE","Bronze tablet found in 1528 on the Croix-Rousse hill at Lyon; kept in the Lugdunum museum (Musée gallo-romain), Lyon. CIL XIII 1668.","Latin",
 "The speech of the emperor Claudius to the Senate in 48 CE urging that Gauls be admitted to it. In passing he says that, according to Etruscan writers, King Servius Tullius was the Etruscan Mastarna, faithful companion of Caelius Vivenna, who settled on the Caelian hill and named it after his leader.",
 "Claudius had written a twenty-book history of the Etruscans, now lost; this tablet preserves a scrap of the Etruscan version of early Roman history. Tacitus gives a reworked version of the speech (Annals 11.24).",
 "Miriam Griffin ('The Lyons Tablet and Tacitean Hindsight', 1982); T. J. Cornell (The Beginnings of Rome, 1995)",
 "Inscription");
D("tacitusannals","roman","Tacitus, Annals",115,"c. 115–120 CE","Books 1–6 survive in a single manuscript, the First Medicean (Florence, Biblioteca Medicea Laurenziana, Plut. 68.1); books 11–16 in the Second Medicean (Plut. 68.2). Books 7–10 and parts of 5, 6, 16 are lost.","Latin",
 "Tacitus' history of Rome from the death of Augustus to Nero. In digressions he records old traditions, such as the Etruscan chief Caeles Vibenna who gave the Caelian hill its name (4.65), and he gives his own version of Claudius' speech on the Gauls (11.24).",
 "Written by a senator under Trajan and Hadrian; the antiquarian notes are asides in a political history.",
 "Ronald Syme (Tacitus, 1958); A. J. Woodman (translation, 2004); F. R. D. Goodyear (commentary on books 1–2)",
 "Historian");
D("plutsulla","roman","Plutarch, Life of Sulla",100,"c. 100–120 CE","Medieval Greek manuscripts of Plutarch's Parallel Lives.","Greek",
 "Plutarch's biography of the dictator Sulla. In chapter 7 he records the portents of 88 BCE, among them a trumpet heard from a clear sky, which Etruscan seers explained as the sign that one age of the world was ending and another beginning.",
 "Plutarch drew on Sulla's own lost memoirs; the Etruscan doctrine of the ages agrees with what Censorinus reports of the Etruscan saecula.",
 "Bernadotte Perrin (Loeb, 1916); Robin Waterfield (Roman Lives, 1999)",
 "Biographer");
D("plutsertorius","roman","Plutarch, Life of Sertorius",100,"c. 100–120 CE","Medieval Greek manuscripts of Plutarch's Parallel Lives.","Greek",
 "Plutarch's biography of the Roman rebel Sertorius, who fought in Spain and Mauretania. In chapter 9 he tells how Sertorius opened the tomb of the giant Antaeus at Tingis (Tangier) and gives the local legend of the city's founding.",
 "One of the few ancient texts to record a local North African tradition about Antaeus, though through Greek eyes; Plutarch ties it to the kings of Mauretania who claimed descent from Heracles.",
 "C. F. Konrad (Plutarch's Sertorius: A Historical Commentary, 1994); Bernadotte Perrin (Loeb)",
 "Biographer");
D("leoafricanus","amazigh","Leo Africanus (al-Ḥasan al-Wazzān), Description of Africa",1526,"Completed in Rome in 1526; printed in 1550","A manuscript dated 1526 is in the Biblioteca Nazionale Centrale, Rome (V.E. 953); first printed in Venice by Giovanni Battista Ramusio in 1550.","Italian",
 "A description of North and West Africa by a diplomat from Fez who was captured by corsairs and baptised in Rome. It reports the peoples, cities and customs of the Maghreb, including the diviners of Fez who claimed to speak with spirits and the traditions about the origin of the Berbers.",
 "Written for Italian readers by a Muslim convert whose own loyalties are debated; Ramusio's printed text alters the manuscript in places.",
 "Natalie Zemon Davis (Trickster Travels, 2006); Dietrich Rauchenberger (edition of the manuscript, 1999); Oumelbanine Zhiri",
 "Geographer");
D("taranathatara","tibetan","Tāranātha, The Origin of the Tārā Tantra (sGrol ma'i rgyud kyi byung khungs)",1604,"1604","Woodblock editions of Tāranātha's collected works; English translation by David Templeman (Library of Tibetan Works and Archives, Dharamsala, 1981).","Tibetan",
 "A history of the goddess Tārā and her tantras by the Jonang scholar Tāranātha, beginning with the story of the princess who vowed, aeons ago, to reach enlightenment in a woman's body.",
 "Tāranātha drew on Indian and Tibetan sources now partly lost; the account is devotional history rather than critical history.",
 "David Templeman (translator); Stephan Beyer (The Cult of Tārā, 1973)",
 "Religious history");
D("bustonchos","tibetan","Bu-ston Rin-chen-grub, History of Buddhism (Chos 'byung)",1322,"1322","Woodblock editions of Bu-ston's collected works; translated into English by E. Obermiller (Heidelberg, 1931–1932).","Tibetan",
 "A history of Buddhism in India and Tibet by the great editor of the Tibetan canon, with the legends of the Indian masters, among them Nāgārjuna's journey to the realm of the nāgas to fetch the Perfection of Wisdom.",
 "Bu-ston wrote as a scholastic who also catalogued the canon; his legends of Indian saints became standard in Tibet.",
 "E. Obermiller (translator); David Seyfort Ruegg",
 "Religious history");
D("plomleyfriendly","australian","N. J. B. Plomley (ed.), Friendly Mission: The Tasmanian Journals and Papers of George Augustus Robinson",1830,"Journals 1829–1834; edited 1966","Robinson's manuscript journals are in the Mitchell Library, State Library of New South Wales, Sydney; edited by Plomley (Hobart: Tasmanian Historical Research Association, 1966).","English (with Tasmanian words)",
 "The journals of George Augustus Robinson, who travelled across Tasmania in 1829–1834 to persuade the surviving Aboriginal people to surrender. He wrote down what his Aboriginal companions, among them Woorrady and Truganini, told him of the creator Moinee, the star being Dromerdene and the first man.",
 "Robinson's mission ended with the removal of the people to Flinders Island, where many died; his journals are among the very few records of Tasmanian Aboriginal belief, filtered through his own understanding.",
 "N. J. B. Plomley (editor); Lyndall Ryan (Tasmanian Aborigines: A History since 1803, 2012)",
 "Colonial journal");
D("abulghaziturk","turkic","Abu al-Ghazi Bahadur, Shajara-i Turk (Genealogical Tree of the Turks)",1665,"Begun c. 1660; completed after the author's death (1663/4) by his son Anusha","Manuscripts in St Petersburg and Tashkent; edited and translated into French by Petr I. Desmaisons (1871–1874).","Chagatai Turkic",
 "The khan of Khiva's history of the Turks and Mongols from Adam to his own day, with the Oghuz legends of how the Turkic tribes got their names: the Kipchak born in a hollow tree, the Qangli who made the first carts, and others.",
 "Abu al-Ghazi used Rashid al-Din and oral tradition; this work is separate from his genealogy of the Turkmens.",
 "Petr I. Desmaisons (edition and translation); Yuri Bregel",
 "Chronicle");
D("villasboasxingu","southamerican","Orlando and Cláudio Villas Boas, Xingu: The Indians, Their Myths",1970,"1970 (Portuguese); English 1973","First published as Xingu: os índios, seus mitos (Rio de Janeiro: Zahar, 1970); English translation (New York: Farrar, Straus and Giroux, 1973).","Portuguese",
 "Myths of the peoples of the Upper Xingu in Brazil, written down by the two brothers who founded the Xingu Indigenous Park: the creator Mavutsinim, the first Kuarup feast for the dead, and the sun and moon brothers Kuat and Iaê who won daylight from the king vulture.",
 "Retold by sympathetic outsiders in their own words rather than transcribed; the Kamaiurá, Kalapalo and other Xingu peoples tell many variants.",
 "Ellen B. Basso (The Kalapalo Indians, 1973); Eduardo Galvão",
 "Ethnography");
D("civrieuxwatunna","southamerican","Marc de Civrieux, Watunna: An Orinoco Creation Cycle",1970,"1970 (Spanish); English 1980","First published as Watunna: mitología makiritare (Caracas, 1970); English edition translated by David M. Guss (San Francisco: North Point Press, 1980).","Spanish (from Ye'kuana)",
 "The sacred creation cycle of the Ye'kuana (Makiritare) of southern Venezuela, told to Civrieux over twenty years: the sky god Wanadi, his evil twin Odosha born from his buried placenta, and the making of the world.",
 "The Watunna is a living oral tradition sung at festivals; Civrieux's text is an arrangement of many tellings.",
 "David M. Guss (To Weave and Sing, 1989)",
 "Ethnography");
D("pricefirsttime","afrodiaspora","Richard Price, First-Time: The Historical Vision of an Afro-American People",1983,"Recorded 1966–1980; published 1983","Published by Johns Hopkins University Press, Baltimore, 1983; Price's field recordings were made with Saramaka elders in Suriname.","English (translated from Saramaccan)",
 "The Saramaka Maroons' own memory of 'First-Time' (c. 1685–1762), when their ancestors escaped Dutch plantations and fought until the peace treaty of 1762, set beside the colonial archives.",
 "First-Time knowledge is guarded and dangerous to speak; Price published only what elders allowed, and compared it with Dutch records.",
 "Richard Price; Sally Price",
 "Oral history");
D("harrisnights","afrodiaspora","Joel Chandler Harris, Nights with Uncle Remus",1883,"1883","Published in Boston (James R. Osgood) in 1883.","English (Black Southern dialect)",
 "Harris's second collection of African American animal tales, told through the fictional Uncle Remus and the Gullah storyteller Daddy Jack: Brer Rabbit, Brer Fox, Brer Terrapin and the other creatures.",
 "The stories came from Black storytellers whom Harris rarely named, framed by a nostalgic plantation setting; folklorists have traced many to West and Central African tales.",
 "Alan Dundes; John Roberts (From Trickster to Badman, 1989); Florence E. Baer (Sources and Analogues of the Uncle Remus Tales, 1980)",
 "Folklore collection");
D("hippocratesairs","scythian","Hippocratic Corpus, Airs, Waters, Places",-420,"late 5th century BCE","Medieval Greek manuscripts and an early medieval Latin translation.","Greek",
 "A medical treatise on how climate shapes bodies and character, with a long section on the Scythians and Sauromatians: the warrior maidens who must kill enemies before they marry, and the Scythian men the Scythians themselves say are struck by a god.",
 "One of the earliest Greek ethnographies, close in date to Herodotus; its explanations are medical theory, but it preserves Scythian customs and beliefs.",
 "Jacques Jouanna (Budé edition, 1996); W. H. S. Jones (Loeb, 1923); Rosalind Thomas (Herodotus in Context, 2000)",
 "Medical treatise");
// ---- fork C documents ----
// Andean
D("murua","andean","Martín de Murúa, Historia general del Piru",1616,"c. 1590 (Galvin manuscript); 1616 (Getty manuscript)","Two illustrated manuscripts: the earlier Galvin manuscript (c. 1590, private collection) and the final version of 1616 in the J. Paul Getty Museum, Los Angeles (Ms. Ludwig XIII 16).","Spanish",
 "A history of the Incas by a Mercedarian friar, with the lives of the Inca kings and queens, Inca laws and customs, and stories told in Cuzco, among them the love of the chosen woman Chuquillanto and the shepherd Acoytapra.",
 "Murúa worked in the southern Andes in the 1580s–1610s; the Andean chronicler Felipe Guaman Poma de Ayala drew some of the pictures in the Galvin manuscript and later quarrelled with him.",
 "Valuable for its Cuzco traditions and its illustrations, though Murúa copied freely from earlier writers and his romance-like tales may owe something to Spanish literary taste.",
 "Thomas B. F. Cummins and Barbara Anderson (Getty facsimile, 2008); Manuel Ballesteros Gaibrois (edition)");
D("cobo","andean","Bernabé Cobo, Historia del Nuevo Mundo",1653,"completed 1653","Part of the work survives in manuscript in Seville; it was first printed by Marcos Jiménez de la Espada (Seville, 1890–1895).","Spanish",
 "A natural and moral history of the Americas by a Jesuit who spent more than forty years in Peru and Mexico. Its books on the Incas describe their origin legends, the gods (Viracocha, the Sun, Thunder, the Moon and the stars), the huacas, the ceque lines of Cuzco and the yearly festivals.",
 "Cobo drew on earlier lost works, notably those of Polo de Ondegardo and Cristóbal de Molina, as well as on his own enquiries.",
 "Late but careful and systematic; it preserves the fullest list of the shrines of Cuzco.",
 "Roland Hamilton (English translations, 1979 and 1990); John H. Rowe; Brian S. Bauer");
D("anonimotrujillo","andean","Anonymous History of Trujillo (Historia anónima de 1604)",1604,"1604","A manuscript account of the city of Trujillo; published by Rubén Vargas Ugarte in 1936.","Spanish",
 "A short history of Trujillo on the north coast of Peru which preserves the native tradition of the kings of Chimor: their founder Taycanamo came by sea on a balsa raft, and his descendants ruled the coast until the Inca conquest.",
 "Written by an unknown author in the early colonial city that grew up near the ruins of Chan Chan, the Chimú capital.",
 "One of very few sources on the Chimú dynasty; John H. Rowe used it to reconstruct the list of the kings of Chimor.",
 "Rubén Vargas Ugarte; John H. Rowe ('The Kingdom of Chimor', 1948)");
// Arabian
D("maydani","arabian","Al-Maydānī, Majmaʿ al-amthāl (The Collection of Proverbs)",1120,"before 1124 CE","Many manuscripts; printed at Būlāq (Cairo) in 1867; Latin edition by G. W. Freytag, Arabum proverbia (1838–1843).","Arabic",
 "More than six thousand Arabic proverbs, each with the story that is said to explain it, among them many tales of pre-Islamic Arabia: Ḥunayn's shoes, the reward of Sinimmār, the boon companions of Jadhīma and the wars of the tribes.",
 "Al-Maydānī of Nishapur (d. 1124) gathered his material from earlier collections going back to the philologists of the 8th and 9th centuries.",
 "The stories are often aetiological, invented or reshaped to explain a saying, but they keep old Bedouin lore.",
 "G. W. Freytag; Rudolf Sellheim (Die klassisch-arabischen Sprichwörtersammlungen, 1954)");
D("thalabiqisas","arabian","Al-Thaʿlabī, ʿArāʾis al-majālis fī qiṣaṣ al-anbiyāʾ (Lives of the Prophets)",1030,"before 1035 CE","Many manuscripts; printed in Cairo in the 19th century; English translation by William M. Brinner (2002).","Arabic",
 "A popular collection of stories of the prophets from Adam to Jesus, rich in legends drawn from Jewish and Christian lore and from Arab storytellers, including the story of Bilqīs, queen of Sheba, and her ancestry among the jinn.",
 "Al-Thaʿlabī (d. 1035) was a Qurʾān commentator of Nishapur.",
 "A literary compilation of 'Isrāʾīliyyāt' and popular legend, not a historical source for the events it describes.",
 "William M. Brinner (translation, 2002); Walid A. Saleh");
// Finnic and Baltic
D("faehlmann","finnish","Friedrich Robert Faehlmann, Estonian myths (Estnische Sagen)",1840,"1840–1852","Published in the Verhandlungen der Gelehrten Estnischen Gesellschaft (Tartu).","German",
 "Short prose myths of the Estonian gods: Vanemuine, the god of song, whose singing taught the creatures their voices; Koit and Hämarik, the lovers of dawn and dusk; the making of the river Emajõgi; and the gods' banishment from the land.",
 "Faehlmann, a Tartu physician and a founder of the Learned Estonian Society, also prepared the first plan of the epic Kalevipoeg.",
 "Most scholars now regard these as literary creations of the national romantic movement, built from a few folk motifs and from Finnish and Greek models rather than genuine folk myths.",
 "Oskar Loorits; Ülo Valk");
D("jucewicz","finnish","Liudvikas Adomas Jucevičius (Ludwik Adam Jucewicz), Wspomnienia Żmudzi (Memories of Samogitia)",1842,"1842","Printed in Vilnius.","Polish",
 "A romantic description of Samogitia (western Lithuania), its customs and legends, which first published the legend of Jūratė, the sea goddess in her amber palace, and the fisherman Kastytis.",
 "Jucevičius was a Lithuanian folklorist of the romantic period who wrote in Polish.",
 "The Jūratė legend is not attested before him and may be partly his own creation; it became a national story through the poem of Maironis (1920).",
 "Norbertas Vėlius; Gintaras Beresnevičius");
// Korean
D("jejubonpuri","korean","Jeju shaman narratives (Chasa, Samseung halmang, Igong and Munjeon bon-puri)",1937,"recorded 1930s – present","Recorded from the simbang (shamans) of Jeju Island; first published by Akamatsu Chijō and Akiba Takashi (Chōsen fuzoku no kenkyū, 1937–1938), later by Jin Seong-gi and Hyeon Yong-jun.","Korean (Jeju dialect)",
 "The bon-puri are the origin songs sung at Jeju rituals: how Gangnim became the messenger who fetches the dead, how the goddess of childbirth won her office, how the boy Hallakkungi brought flowers of life from the western heaven, and how the gods of the house came to the gate, the kitchen and the privy.",
 "Jeju has kept the richest body of Korean shamanic myth, sung in full at the great rituals (keut) by trained shamans.",
 "A living oral tradition whose versions differ from shaman to shaman; the written texts are 20th-century transcriptions.",
 "Hyeon Yong-jun; Jin Seong-gi; Boudewijn Walraven");
// Southeast Asian
D("tantupanggelaran","southeastasian","Tantu Panggelaran",1500,"c. 15th–16th c. CE","Palm-leaf manuscripts in Bali and Java, now in Leiden University Library and elsewhere; edited by Theodoor Pigeaud (1924).","Old Javanese",
 "A prose account of how the gods settled the island of Java: Bhaṭāra Guru has humans made, and the gods carry the top of the cosmic mountain Mahameru from India to Java to stop the island rocking; pieces that fall on the way become the volcanoes of Java. It also tells of hermitages and the origins of crafts.",
 "Written in Java in the last centuries of the Hindu-Buddhist period, it links Indian gods to Javanese mountains and religious communities.",
 "A key source for Javanese Shaiva religion and sacred geography.",
 "Theodoor G. Th. Pigeaud (De Tantu Panggĕlaran, 1924)");
D("khunchang","southeastasian","Khun Chang Khun Phaen",1917,"oral from c. 17th c.; standard text 1917–1918","Sung by professional performers in central Thailand; written down at the Bangkok court in the 19th century; standard edition by Prince Damrong Rajanubhab (1917–1918).","Thai",
 "The great Thai folk epic of the soldier and magician Khun Phaen, the rich ugly Khun Chang, and the woman Wanthong whom they both love. Khun Phaen forges the magic sword Skystorm, buys the horse Color of Mist and makes Kuman Thong, a spirit-son, from his own unborn child.",
 "Based on a tale set in Ayutthaya-period Suphanburi, it grew in performance (sepha) over centuries.",
 "A rich source for Thai beliefs about spirits, amulets and magic.",
 "Chris Baker and Pasuk Phongpaichit (English translation, 2010)");
D("rizalmakiling","southeastasian","José Rizal, Mariang Makiling",1890,"31 December 1890","Published in the Filipino reformist newspaper La Solidaridad (Madrid).","Spanish",
 "A retelling of the Tagalog legend of Mariang Makiling, the beautiful spirit of Mount Makiling in Laguna, who helped the poor with gifts that turned to gold and who vanished from human sight.",
 "Rizal, the Filipino national hero, grew up at Calamba below the mountain and wrote the tale as a record of the legends of his home.",
 "A literary version of a living local legend; many variant tales of Maria Makiling exist.",
 "Damiana L. Eugenio (Philippine Folk Literature: The Legends, 2001)");
// Polynesian
D("thrum","polynesian","Thomas G. Thrum, Hawaiian Folk Tales",1907,"1907","Published in Chicago by A. C. McClurg.","English",
 "A collection of Hawaiian legends translated or retold by Thrum and by Hawaiian and haole contributors: Nanaue the shark-man, Kahalaopuna of Mānoa, the menehune, Pele, the owl war and others.",
 "Thrum, a Honolulu publisher, edited the Hawaiian Annual and gathered tales from Hawaiian-language newspapers and informants.",
 "A popular rather than critical collection, but widely used by Martha Beckwith and later folklorists.",
 "Martha Warren Beckwith (Hawaiian Mythology, 1940)");
// African
D("casalis","african","Eugène Casalis, Les Bassoutos",1859,"1859 (English 1861)","Printed in Paris; English translation, The Basutos, London 1861.","French",
 "An account of the Basotho of Lesotho by a missionary who lived among them from 1833, with their customs, proverbs, praise poems and tales, including the story of the monster Kammapa who swallowed all people and of the hero Litaolane who killed it.",
 "Casalis of the Paris Evangelical Missionary Society worked under King Moshoeshoe I.",
 "An early and sympathetic record, though shaped by its missionary aims.",
 "Eugène Casalis; Daniel P. Kunene");
D("hahntsuni","african","Theophilus Hahn, Tsuni-ǁGoam: The Supreme Being of the Khoi-Khoi",1881,"1881","Published in London by Trübner.","English",
 "A study of the religion of the Khoikhoi (Nama) of southern Africa, with their stories of the god Tsui-ǁGoab who fought the evil Gaunab, and of the hero Heitsi-Eibib who died and rose many times and whose graves are cairns of stones.",
 "Hahn, son of a Rhenish missionary, grew up among the Nama in Namibia and spoke their language.",
 "A pioneering source, though his comparative and philological theories are now outdated.",
 "Alan Barnard (Hunters and Herders of Southern Africa, 1992)");
D("kaidara","african","Amadou Hampâté Bâ, Kaïdara: récit initiatique peul",1969,"1969","Published in Paris by Julliard (Classiques africains), with Lilyan Kesteloot.","Fula (Fulfulde) and French",
 "A Fulani initiatory poem in which three companions, Hammadi, Hamtoudo and Demboubi, descend into the underground land of the god Kaïdara, pass a series of strange symbols, and receive gold; only Hammadi seeks the meaning of what he saw and becomes wise.",
 "Hampâté Bâ, the Malian writer and scholar, transcribed and translated the text from the oral teaching of Fulani masters of knowledge.",
 "An initiatory text of the pastoral Fulani, presented by its editor with his own interpretation.",
 "Amadou Hampâté Bâ; Lilyan Kesteloot");
// Slavic
D("kitezh","slavic","The Kitezh Chronicle (Kitezhskii letopisets)",1700,"late 17th – 18th c. CE","Manuscripts copied among the Old Believers of the Volga region.","Russian (Church Slavonic style)",
 "A pious legend of the town of Great Kitezh, built by Prince Georgii Vsevolodovich, which at the approach of Batu's Mongol army in 1238 was made invisible by God and hidden in the lake Svetloyar, where the righteous may still hear its bells.",
 "Written by Old Believers who hoped for a hidden refuge from a fallen world; pilgrims still gather at Lake Svetloyar.",
 "A late religious legend with no basis in the chronicles of the Mongol invasion.",
 "V. L. Komarovich (Kitezhskaia legenda, 1936)");
D("bruncvik","slavic","Bruncvík (The Old Czech romance of Bruncvík)",1400,"late 14th – 15th c. CE","Old Czech verse and prose versions in several manuscripts and early printed books.","Old Czech",
 "The romance of Bruncvík, prince of Bohemia, who sails seeking adventure, helps a lion fight a seven-headed dragon, and wins a magic sword that cuts off heads by itself; the lion follows him home, and the lion on the Czech coat of arms is said to come from it.",
 "A Czech adaptation of the knightly romance about Duke Ernst and Henry the Lion, made to celebrate the Bohemian kingdom.",
 "A literary romance that became a folk legend: a statue of Bruncvík stands on the Charles Bridge in Prague, where his sword is said to be walled up.",
 "Josef Hrabák (Starší česká literatura)");
D("vukpripovijetke","slavic","Vuk Karadžić, Serbian Folk Tales (Srpske narodne pripovijetke)",1853,"1853","Printed in Vienna.","Serbian",
 "Prose folktales collected by Vuk Stefanović Karadžić and his helpers, among them 'Baš Čelik' (Steel Head), 'The Golden Apple-Tree and the Nine Peahens' and 'The Bear's Son'.",
 "Vuk, the reformer of the Serbian language, collected oral tales as well as epic songs.",
 "A foundational collection; the tales were lightly edited into standard literary Serbian.",
 "Vuk Stefanović Karadžić; Duncan Wilson");
// Native American
D("boascentral","nativeamerican","Franz Boas, The Central Eskimo",1888,"1888","Published in the Sixth Annual Report of the Bureau of Ethnology (Washington).","English",
 "An ethnography of the Inuit of Baffin Island and Hudson Bay, based on Boas's year there in 1883–1884, with their stories of Sedna, of the sun and moon who were sister and brother, of Kiviung and of the spirits of the dead.",
 "The first major work of the founder of American anthropology.",
 "A classic primary source, recorded through interpreters and in Inuit words.",
 "Franz Boas; Ludger Müller-Wille");
D("cheyennecampfires","nativeamerican","George Bird Grinnell, By Cheyenne Campfires",1926,"1926","Published by Yale University Press.","English",
 "Cheyenne stories collected by Grinnell over forty years: war stories, tales of mysteries and medicine, the culture hero Sweet Medicine, the great race between the buffalo and the people, and the trickster Wihio.",
 "Grinnell visited the Northern and Southern Cheyenne from 1890 onwards.",
 "A trusted collection, though retold in Grinnell's English.",
 "George Bird Grinnell; Margot Liberty");
// Gnostic
D("gospelphilip","gnostic","Gospel of Philip (Nag Hammadi Codex II,3)",350,"Coptic copy c. 350 CE; Greek original 3rd c. CE","Nag Hammadi Codex II, Coptic Museum, Cairo.","Coptic (from Greek)",
 "A Valentinian collection of sayings and short teachings on the sacraments, above all the 'bridal chamber', with the teaching that death came when Eve was separated from Adam and that Christ came to reunite them.",
 "Found in 1945 near Nag Hammadi in Upper Egypt.",
 "Not a narrative gospel; its sayings are loosely linked.",
 "Wesley W. Isenberg; Bentley Layton; Hans-Martin Schenke");
D("exegesissoul","gnostic","Exegesis on the Soul (Nag Hammadi Codex II,6)",350,"Coptic copy c. 350 CE; Greek original c. 200 CE","Nag Hammadi Codex II, Coptic Museum, Cairo.","Coptic (from Greek)",
 "A short myth of the soul as a woman who falls from her Father's house into a body, is used and abandoned by lovers, repents, and is cleansed and reunited with her heavenly brother-bridegroom; it quotes Homer and the prophets.",
 "Found at Nag Hammadi; its author used Greek literary education and the Bible.",
 "Often classed as Gnostic, though it lacks the full Gnostic myth of the creator.",
 "William C. Robinson; Madeleine Scopello");
D("harangawaita","gnostic","Haran Gawaita (The Inner Harran)",700,"composed after the Arab conquest (7th c. CE or later); copies of the 19th c.","Mandaean manuscripts; edited and translated by E. S. Drower (1953) from a manuscript in her own collection (now in the Bodleian Library, Oxford).","Mandaic",
 "A Mandaean scroll telling how the Nasoraeans left Jerusalem under the protection of King Ardban and settled in the 'inner Harran' and the Median hills, how Jerusalem was later destroyed, and the history of the Mandaean priesthood down to the Islamic conquest.",
 "The Mandaeans of southern Iraq and Khuzestan keep it as an account of their origins.",
 "Its historical value is disputed: some scholars take it as evidence for a western origin of the Mandaeans, others as late legend.",
 "E. S. Drower; Rudolf Macuch; Jorunn J. Buckley");
D("contracelsum","gnostic","Origen, Against Celsus (Contra Celsum)",248,"c. 248 CE","Vatican manuscript Vat. gr. 386 (13th c.) and others.","Greek",
 "Origen's reply to the pagan Celsus' attack on Christianity, written about seventy years after it; in book 6 Origen describes the 'Ophite diagram', a chart of circles with the seven archons and the passwords the soul must speak to pass them.",
 "Origen wrote at Caesarea in Palestine.",
 "Origen quotes Celsus at length, so the work preserves both Celsus' and Origen's knowledge of Gnostic groups.",
 "Henry Chadwick (translation, 1953); Marcel Borret");
// Pseudepigrapha
D("ladderjacob","pseudepigrapha","Ladder of Jacob",1300,"original 1st–2nd c. CE?; Slavonic copies 14th c. onward","Preserved only in Old Church Slavonic, within the Explanatory Palaea (Tolkovaia Paleia).","Old Church Slavonic (from Greek or Hebrew)",
 "An expansion of Jacob's dream at Bethel: the ladder has twelve steps with faces of kings, the angel Sariel explains that they are the kingdoms that will rule over Israel, and Jacob prays for the meaning.",
 "Probably a Jewish work later reworked by Christians.",
 "Its date and origin are uncertain.",
 "H. G. Lunt (in Charlesworth, Old Testament Pseudepigrapha, 1985)");
D("prayerjoseph","pseudepigrapha","Prayer of Joseph",230,"1st c. CE? (quoted c. 230 CE)","Known only from quotations by Origen (Commentary on John 2.31) and in the Philocalia.","Greek",
 "A lost Jewish writing in which Jacob reveals that he is Israel, an archangel and 'first minister before the face of God', who came down to earth and wrestled with the angel Uriel over their rank.",
 "Origen cites it as a work 'not to be despised'.",
 "Only three fragments survive; it is important for early Jewish angel speculation.",
 "Jonathan Z. Smith");
D("livesprophets","pseudepigrapha","Lives of the Prophets",400,"1st c. CE? (oldest copy 6th c.)","Greek manuscripts, the oldest the 6th-century Codex Marchalianus (Vatican, Vat. gr. 2125).","Greek",
 "Short biographies of the prophets giving their birthplaces, deaths and burial places, with legends: Isaiah's prayer that brought the water of Siloam, Jeremiah hiding the ark in a rock, Ezekiel parting the river Chebar.",
 "Probably a Jewish work from Palestine later expanded by Christians.",
 "Valuable as evidence for the cult of prophets' tombs.",
 "D. R. A. Hare; Anna Maria Schwemer");
D("threemacc","pseudepigrapha","Third Book of Maccabees",50,"1st c. BCE – 1st c. CE","Codex Alexandrinus (British Library) and Codex Venetus; part of the Greek Bible of the Orthodox churches.","Greek",
 "A story set under Ptolemy IV Philopator, who tries to enter the Temple at Jerusalem and is struck down, then orders the Jews of Egypt to be trampled by drunken elephants in the hippodrome; two angels appear and the elephants turn on his own troops.",
 "Written by an Alexandrian Jew, despite its title it has nothing to do with the Maccabees.",
 "A historical romance; Josephus tells a similar elephant story of Ptolemy VIII.",
 "Hugh Anderson; Sara Raup Johnson");
// Egypt
D("nectanebodream","egypt","The Dream of Nectanebo",-160,"Greek copy c. 160 BCE","Greek papyrus Leiden U (UPZ I 81), from the archive of Ptolemaios at the Serapeum of Memphis; Demotic fragments also survive.","Greek (from Egyptian)",
 "King Nectanebo II dreams that Isis sits on her papyrus boat with the gods, and the god Onuris complains that his temple at Sebennytos is unfinished; the king sets the sculptor Petesis to work, but Petesis gets drunk and chases a girl, and the text breaks off.",
 "A tale about the last native pharaoh, copied by a recluse at the Memphis Serapeum.",
 "An Egyptian story translated into Greek, related to prophecies of Egypt's fall to foreigners.",
 "Kim Ryholt; Ludwig Koenen");
D("alexanderromance","egypt","Alexander Romance (Pseudo-Callisthenes)",250,"c. 3rd c. CE (recension A)","Oldest Greek text in Paris, Bibliothèque nationale, Par. gr. 1711 (11th c.); many later versions in Latin, Syriac, Armenian, Ethiopic and other languages.","Greek",
 "A fictional life of Alexander the Great, which makes him the son of the exiled pharaoh Nectanebo II, a magician who seduced Queen Olympias disguised as the god Ammon, and fills his campaigns with wonders.",
 "Probably compiled in Alexandria from older Egyptian and Greek material.",
 "One of the most widely read books of the Middle Ages; it is legend, not history.",
 "Richard Stoneman; Ken Dowden (translation)");
// Mesopotamia
D("earlykings","mesopotamia","Chronicle of Early Kings (ABC 20)",-500,"copies c. 6th–5th c. BCE?","Two Late Babylonian tablets in the British Museum (BM 26472 and BM 96152).","Akkadian",
 "A chronicle of the kings of Akkad and later rulers which includes the story of Erra-imitti of Isin, who set the gardener Enlil-bani on the throne as a substitute king and died while sipping hot broth, so that the gardener kept the throne.",
 "Part of the Babylonian chronicle tradition; its early sections are legendary.",
 "Valuable for the history of the substitute-king custom.",
 "A. K. Grayson (Assyrian and Babylonian Chronicles, 1975); Jean-Jacques Glassner");
D("nabonidussippar","mesopotamia","Sippar Cylinder of Nabonidus",-550,"c. 550 BCE","Clay cylinders from Sippar; the best known copy is in the British Museum (BM 91109).","Akkadian",
 "Nabonidus records that at the start of his reign Marduk and Sin appeared to him in a dream and ordered him to rebuild the temple of Sin at Harran; when he objected that the Medes held it, Marduk foretold that Cyrus would scatter them in the third year.",
 "One of the building inscriptions of the last Babylonian king.",
 "A key text for Nabonidus' devotion to the moon god and for the rise of Cyrus.",
 "Paul-Alain Beaulieu; Hanspeter Schaudig");
D("shittimarduk","mesopotamia","Kudurru of Šitti-Marduk",-1120,"c. 1120 BCE","Limestone boundary stone in the British Museum (BM 90858).","Akkadian",
 "A royal grant to the chariot officer Šitti-Marduk which describes Nebuchadnezzar I's campaign against Elam in the summer heat, when 'the axes burned like fire', the victory at the river Ulaya and the return of Marduk's statue to Babylon.",
 "Set up under Nebuchadnezzar I of the Second Dynasty of Isin.",
 "A vivid near-contemporary witness to the return of Marduk, which later Babylonians remembered in poems.",
 "L. W. King (1912); W. G. Lambert");
// Canaan (Phoenicia and Syria)
D("pollux","canaan","Julius Pollux, Onomasticon",180,"c. 180 CE","Medieval manuscripts of an abridged version (oldest 10th c.).","Greek",
 "A thesaurus of Greek words arranged by subject, dedicated to the emperor Commodus; under the words for purple it tells how Heracles' dog bit a murex shell on the shore of Tyre and stained its mouth, revealing the purple dye.",
 "Pollux taught rhetoric at Athens.",
 "The story is a Tyrian origin legend for the famous purple industry.",
 "Erich Bethe (edition, 1900–1937)");
D("herodian","canaan","Herodian, History of the Empire after Marcus",240,"c. 240 CE","Medieval Greek manuscripts.","Greek",
 "A history of Rome from 180 to 238 CE, which describes the great black conical stone worshipped at Emesa in Syria as the sun god Elagabal, said to have fallen from heaven, and the young emperor Elagabalus who brought it to Rome.",
 "Herodian, a Greek from the eastern provinces, wrote as a contemporary.",
 "A vivid but rhetorical history; his account of Elagabalus is hostile.",
 "C. R. Whittaker (Loeb, 1969–1970)");
D("vitaisidori","canaan","Damascius, Life of Isidore (Philosophical History)",520,"c. 520 CE","Fragments in Photius' Bibliotheca (codex 242, 9th c.) and in the Suda.","Greek",
 "A life of the philosopher Isidore by the last head of the Platonic school at Athens, full of anecdotes and lore, including the Phoenician story of Eshmun of Beirut, the youth loved by the goddess Astronoe who maimed himself to escape her and was revived by her as a god.",
 "Damascius was born in Damascus and knew Syrian traditions.",
 "Late, fragmentary and coloured by Neoplatonism, but one of the few sources on Eshmun.",
 "Polymnia Athanassiadi (edition and translation, 1999)");
// Greek
D("leocrates","greek","Lycurgus, Against Leocrates",-330,"330 BCE","Medieval manuscripts of the Attic orators (Codex Crippsianus, British Library, Burney 95).","Greek",
 "A speech for the prosecution of an Athenian who fled the city after the defeat at Chaeronea; to show what patriotism means, Lycurgus tells how King Codrus gave his life for Athens and quotes Praxithea's speech from Euripides' lost Erechtheus.",
 "Lycurgus was the leading Athenian statesman of the 330s BCE.",
 "The oldest full telling of the Codrus legend.",
 "J. O. Burtt (Loeb, 1954); Johannes Engels");
D("diogeneslaertius","greek","Diogenes Laertius, Lives of the Eminent Philosophers",230,"c. 3rd c. CE","Medieval manuscripts, the oldest the 12th-century Codex Neapolitanus (Naples, III B 29).","Greek",
 "Lives and sayings of the Greek philosophers from Thales to Epicurus, full of legends: the golden tripod passed among the Seven Sages, Epimenides' sleep of fifty-seven years, Pythagoras' golden thigh and Empedocles' leap into Etna.",
 "A compilation from many older biographers whose works are lost.",
 "Indispensable but uncritical; many of its stories are anecdotes invented long after the philosophers' lives.",
 "Tiziano Dorandi (edition, 2013); R. D. Hicks (Loeb, 1925)");
D("platorepublic","greek","Plato, Republic (books 2–3)",-375,"c. 375 BCE","Medieval manuscripts, the oldest Paris, Bibliothèque nationale, gr. 1807 (9th c.).","Greek",
 "In the second and third books of the Republic Plato's brother Glaucon tells the story of the ring of Gyges, and Socrates proposes the 'Phoenician tale' that citizens were born from the earth with gold, silver, bronze or iron mixed into their souls.",
 "Plato's dialogue on justice and the ideal city.",
 "Both are myths composed or adapted by Plato for philosophical purposes.",
 "S. R. Slings (edition, 2003); Christopher Rowe");
// Hittite
D("hattusiliannals","hittite","Annals of Hattusili I (CTH 4)",-1600,"c. 1600 BCE (copies 13th c. BCE)","Akkadian–Hittite bilingual tablets from Hattusa (Boğazköy), now in the Museum of Anatolian Civilizations, Ankara, and the Vorderasiatisches Museum, Berlin.","Hittite and Akkadian",
 "The record of six years of campaigns by the early Hittite king Hattusili I in Anatolia and northern Syria, ending with his crossing of the Euphrates, in which he compares himself to Sargon of Akkad and boasts that he destroyed Hahhum, which Sargon had spared.",
 "One of the oldest Hittite historical texts, known from later copies kept in the royal archives.",
 "The comparison with Sargon shows how the Hittite kings measured themselves against Mesopotamian legend.",
 "Gary Beckman; Theo van den Hout");

add("thunder",["laestadiusfrag","rheenrelation"]);
add("socialclasses",["platorepublic"]);
})();
