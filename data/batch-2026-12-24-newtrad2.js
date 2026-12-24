// More traditions, 24 December 2026 (evening)
MS.traditions.push(
 { id:"afrodiaspora", name:"Afro-Caribbean & Afro-Brazilian", region:"Haiti, Cuba, Brazil and the Atlantic world", span:"c. 1700 – present",
   intro:"Enslaved Africans carried the gods of the Fon, Yoruba and Kongo across the Atlantic, where they became the lwa of Haitian Vodou, the orishas of Cuban Santería (Lucumí) and the orixás of Brazilian Candomblé, often hidden behind Catholic saints.",
   evidence:"Colonial descriptions from the 1790s, the oral traditions of priests and devotees, and ethnographies from the 1930s onward.",
   caveat:"Early descriptions were written by hostile outsiders; these are living religions whose practitioners speak for themselves, and practice varies greatly from house to house.",
   read:[["Maya Deren, Divine Horsemen (Internet Archive)","https://archive.org/search?query=Divine+Horsemen+Deren"]] },
 { id:"amazigh", name:"Amazigh (Berber) & Canary Islands", region:"North Africa, the Sahara and the Canary Islands", span:"c. 500 BCE – 1600 CE (records)",
   intro:"The Amazigh peoples of North Africa appear in Greek myth (Atlas, Antaeus, the oracle of Ammon) and in their own legends of queens such as Tin Hinan and Dihya. The Guanches of the Canary Islands, cut off from the mainland, kept their own gods until the Spanish conquest.",
   evidence:"Greek and Roman writers, medieval Arabic historians such as Ibn Khaldun, archaeology, and Spanish accounts of the Guanches.",
   caveat:"Almost nothing was written down by Amazigh people about their pre-Islamic religion; we depend on outsiders and on later oral tradition.",
   read:[["Ibn Khaldun, History of the Berbers (Internet Archive)","https://archive.org/search?query=Ibn+Khaldoun+Histoire+des+Berb%C3%A8res"]] },
 { id:"basque", name:"Basque", region:"The Basque Country (Spain and France)", span:"recorded 12th – 20th c. CE",
   intro:"The Basques speak a language unrelated to any other in Europe and kept a distinctive folk mythology: the goddess Mari who lives in mountain caves, her consort Sugaar, the wild man Basajaun, and the lamiak with golden combs.",
   evidence:"A 12th-century pilgrim's guide, records of the great witch trials of 1609–1614, and folklore collected in the 20th century, above all by José Miguel de Barandiarán.",
   caveat:"Claims that this is a survival of a prehistoric religion cannot be proven; the witch-trial records are shaped by the persecutors.",
   read:[["Barandiarán, Mitología vasca (Internet Archive)","https://archive.org/search?query=Barandiaran+mitologia+vasca"]] },
 { id:"malagasy", name:"Malagasy", region:"Madagascar", span:"recorded 16th c. – present",
   intro:"Madagascar was settled by people from Borneo and from East Africa, and its myths mix both: the creator Zanahary, the first inhabitants called Vazimba, the hero Ibonia, and the ancestors honoured by turning the bones (famadihana).",
   evidence:"Sorabe manuscripts in Arabic script, a French governor's history of 1658, 19th-century royal histories recorded from Merina elders, and modern ethnography.",
   caveat:"Royal traditions were shaped to support the Merina monarchy; regional traditions differ widely.",
   read:[["Callet, Tantara ny Andriana (Internet Archive)","https://archive.org/search?query=Tantara+ny+Andriana"]] }
);
(function(){
function D(id,t,name,yr,date,copy,lang,what,context,scholars,who,flag){var o={id:id,t:t,name:name,yr:yr,date:date,copy:copy,lang:lang,what:what,context:context,scholars:scholars,who:who};if(flag)o.flag=flag;MS.texts.push(o);}
D("moreau","afrodiaspora","Moreau de Saint-Méry on 'Vaudoux' in Saint-Domingue",1797,"1797","Description de la partie française de l'isle Saint-Domingue, printed in Philadelphia.","French",
 "A colonial lawyer describes a night ceremony in which a snake in a box is consulted through a priest and priestess, and dancers are possessed.","Written just before the Haitian Revolution.","The earliest detailed description of Vodou, hostile and partly hearsay.","Kate Ramsey (The Spirits and the Law, 2011)");
D("boiscaiman","afrodiaspora","The Bois Caïman ceremony",1791,"August 1791 (accounts from 1814)","Antoine Dalmas, Histoire de la révolution de Saint-Domingue (1814), and later accounts.","French",
 "A Vodou ceremony in a forest at which enslaved people swore an oath to rise up, shortly before the revolution began.","The start of the Haitian Revolution.","Its details are debated; historians agree a meeting took place, while much of the story grew later.","David Geggus (Haitian Revolutionary Studies, 2002)");
D("deren","afrodiaspora","Maya Deren, Divine Horsemen",1953,"1953","Printed in London and New York.","English",
 "The lwa of Haitian Vodou — Legba, Damballah, Erzulie, Ogou, the Gede — described by a filmmaker who was initiated.","Fieldwork in Haiti 1947–51.","A classic insider-outsider account.","Maya Deren; Joan Dayan");
D("metrauxvodou","afrodiaspora","Alfred Métraux, Voodoo in Haiti",1958,"1958 (French); 1959 (English)","Printed in Paris.","French",
 "A full ethnography of Haitian Vodou: temples, initiation, possession, the lwa and the dead.","Fieldwork in the 1940s.","The standard scholarly account for decades.","Alfred Métraux");
D("elmonte","afrodiaspora","Lydia Cabrera, El Monte",1954,"1954","Printed in Havana.","Spanish",
 "Afro-Cuban religion told by its practitioners: the orishas Yemayá, Ochún, Changó and Oyá, and the sacred forest (el monte).","Recorded in Cuba from elders.","The 'bible' of Afro-Cuban religion.","Lydia Cabrera; Ivor Miller");
D("landes","afrodiaspora","Ruth Landes, The City of Women",1947,"1947","Printed in New York.","English",
 "Candomblé in Salvador, Bahia, where women lead the houses of the orixás.","Fieldwork 1938–39.","A pioneering, debated study of Candomblé and gender.","Ruth Landes; J. Lorand Matory");
D("tinhinan","amazigh","Tomb of Tin Hinan, Abalessa",400,"4th–5th century CE","Abalessa, Ahaggar, Algeria; excavated 1925; finds in the Bardo Museum, Algiers.","—",
 "The burial of a woman with gold and silver jewellery, identified with Tin Hinan, the legendary ancestress of the Tuareg nobility.","Saharan Hoggar.","Links archaeology and Tuareg founding legend.","Gabriel Camps; Malika Hachid");
D("ibnkhaldun","amazigh","Ibn Khaldun, History of the Berbers (Kitāb al-ʿIbar)",1380,"c. 1377–1382","Medieval manuscripts.","Arabic",
 "The history of the Amazigh peoples, including the queen Dihya (al-Kāhina), a seer who resisted the Arab conquest in the 690s.","Written by the great North African historian.","The main medieval source on Berber history.","William McGuckin de Slane (trans., 1852–56)");
D("espinosa","amazigh","Alonso de Espinosa, The Guanches of Tenerife",1594,"1594","Printed in Seville.","Spanish",
 "The Guanche god Achamán, the demon Guayota who lives in the volcano Teide, and the appearance of the Virgin of Candelaria to shepherds.","Written by a Dominican friar after the conquest.","The main source on Guanche religion.","Clements Markham (trans., 1907)");
D("barandiaran","basque","José Miguel de Barandiarán, Basque Mythology",1960,"1960","Printed in San Sebastián.","Spanish",
 "The goddess Mari, her consort Sugaar, the wild man Basajaun, the lamiak, the cyclops Tartalo and other beings, gathered from villages across the Basque Country.","Fieldwork over decades.","The foundation of Basque mythology studies.","José Miguel de Barandiarán; Roslyn Frank");
D("calixtinus","basque","Codex Calixtinus, Book V (Pilgrim's Guide)",1140,"c. 1140","Cathedral archive, Santiago de Compostela.","Latin",
 "A pilgrim's guide to Santiago describes the Basques and Navarrese, records Basque words, and says they call God 'Urcia'.","For pilgrims to Santiago de Compostela.","Among the earliest records of the Basque language.","Paula Gerson et al. (1998)");
D("lancre","basque","Pierre de Lancre, On the Inconstancy of Evil Angels",1612,"1612","Printed in Paris.","French",
 "A judge's account of his witch-hunt in Labourd (1609): the sabbath, the goat-devil and the akelarre.","French Basque witch trials.","A key text of the European witch panic.","Gerhild Scholz Williams (trans., 2006)");
D("logrono","basque","The Logroño (Zugarramurdi) witch trial",1610,"1609–1614","Records of the Spanish Inquisition; reports of Alonso de Salazar Frías.","Spanish",
 "An auto-da-fé of accused witches from Zugarramurdi in 1610; the inquisitor Salazar then investigated and concluded there was no evidence of witchcraft.","The Spanish Inquisition.","Salazar's scepticism helped end witch-burning in Spain.","Gustav Henningsen (The Witches' Advocate, 1980)");
D("sorabe","malagasy","Sorabe manuscripts",1600,"from the 16th century","Manuscripts of the Antemoro scribes; Bibliothèque nationale de France and elsewhere.","Malagasy in Arabic script",
 "Malagasy texts of astrology, divination, healing and genealogy written in Arabic script by the Antemoro.","South-east Madagascar.","The earliest Malagasy writing.","Ludvig Munthe");
D("flacourt","malagasy","Étienne de Flacourt, History of the Great Island of Madagascar",1658,"1658","Printed in Paris.","French",
 "A French governor's description of Malagasy peoples, their god Zanahary, sacrifices and diviners (ombiasy).","French post at Fort Dauphin.","The first European history of Madagascar.","Claude Allibert (ed., 1995)");
D("callet","malagasy","François Callet, Tantara ny Andriana",1873,"1873–1902","Printed in Antananarivo.","Malagasy",
 "Histories of the Merina kings recorded from elders: the Vazimba first inhabitants, the founding kings and Andrianampoinimerina's unification.","Collected by a Jesuit missionary.","The main source on Merina royal tradition.","G. S. Chapus & E. Ratsimba (French trans., 1953–58)");
D("ibonia","malagasy","The Ibonia epic",1870,"recorded 19th century","Collections by missionaries such as W. E. Cousins and Lars Dahle.","Malagasy",
 "The miraculous hero Ibonia, born after his mother's long pregnancy, wins back his bride from the powerful Raivato.","Malagasy oral epic.","The best-known Malagasy epic.","Lee Haring (Ibonia: Epic of Madagascar, 1994)");
D("famadihana","malagasy","Famadihana (turning of the bones)",1971,"described 19th century – present","Ethnographies, notably Maurice Bloch, Placing the Dead (1971).","Malagasy",
 "Families take the ancestors' bodies from the tomb, rewrap them in new silk shrouds and dance with them before returning them.","Highland Madagascar.","A celebrated example of ancestor ritual.","Maurice Bloch");
})();
