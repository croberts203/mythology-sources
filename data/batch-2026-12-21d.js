// Batch 2026-12-21d — Near East for biblical context
MS.texts.push(
 { id:"elqom", t:"canaan", name:"Khirbet el-Qom inscription", yr:-750, date:"c. 750 BCE",
   copy:"Inscription in a tomb near Hebron, found in 1967 (Israel Museum).", lang:"Hebrew",
   what:"A blessing for a man named Uriyahu 'by YHWH … and by his asherah', above a carved hand.",
   context:"A Judean family tomb, in the time of the prophets Amos and Isaiah.",
   scholars:"Together with Kuntillet ʿAjrud, it shows that some Israelites and Judeans linked YHWH with Asherah (as a goddess or a cult symbol) in everyday religion.",
   who:"William Dever; Judith Hadley (2000)" },
 { id:"elephantine", t:"canaan", name:"Elephantine papyri", yr:-410, date:"5th century BCE",
   copy:"Aramaic papyri from a Jewish garrison on Elephantine Island, Egypt (Brooklyn Museum, Berlin, Cairo and elsewhere).", lang:"Aramaic",
   what:"Letters and contracts of a Jewish community with its own temple to YHW (Yahu); one list of temple funds includes Yahu, Eshembethel and Anat-bethel, and a legal oath mentions Anat-Yahu.",
   context:"Jews serving the Persian empire on Egypt's southern frontier; they wrote to Jerusalem and Samaria for help rebuilding their temple after it was destroyed in 410 BCE.",
   scholars:"Shows a form of Judaism with a temple outside Jerusalem and other divine names alongside YHWH, at the same time as the biblical books were being edited.",
   who:"Bezalel Porten (1968); Gard Granerød (2016)" },
 { id:"teldan", t:"canaan", name:"Tel Dan stele ('House of David')", yr:-840, date:"c. 840–800 BCE",
   copy:"Basalt fragments found at Tel Dan, northern Israel, in 1993–94 (Israel Museum).", lang:"Aramaic",
   what:"An Aramean king, probably Hazael of Damascus, boasts of killing a king of Israel and a king of the 'House of David', with the help of the god Hadad.",
   context:"A victory monument erected in a captured Israelite city.",
   scholars:"The earliest widely accepted mention of the Davidic dynasty outside the Bible; it says nothing about David's own life.",
   who:"Avraham Biran & Joseph Naveh (1993, 1995)" },
 { id:"ugariticpantheon", t:"canaan", name:"Ugaritic god lists and ritual texts", yr:-1250, date:"c. 1300–1185 BCE",
   copy:"Tablets from Ugarit, including god lists (KTU 1.47, 1.118) with Akkadian equivalents.", lang:"Ugaritic; Akkadian",
   what:"Lists of the city's gods in order for sacrifices: El, Dagan, Baal, Asherah (Athirat), Anat, Shapsh (the sun goddess), Yarikh (the moon), Reshef and others.",
   context:"The working religion of Ugarit's temples and palace.",
   scholars:"Shows the divine council that the Bible echoes: the aged father El, his consort Asherah, and the active storm god Baal.",
   who:"Dennis Pardee (2002)" }
);

MS.parallels.push(
 { id:"psalm29", title:"Psalm 29: a storm-god hymn turned to YHWH", v:"strong",
   bible:"Psalm 29; Psalm 68:4, 33; Psalm 18:7–15", quran:"—", texts:["baal","ugariticpantheon"],
   same:"The voice of the deity thunders over the waters, breaks the cedars of Lebanon, shakes the wilderness; the god sits enthroned over the flood; the 'sons of God' are called to give glory.",
   diff:"The hymn is addressed to YHWH alone and ends with blessing for his people.",
   view:"Since H. L. Ginsberg (1935) and Frank Moore Cross, many scholars have seen Psalm 29 as an adapted Canaanite hymn to the storm god; others think it simply uses shared storm imagery." },
 { id:"daniel7", title:"Daniel 7: the Ancient of Days and the one who comes with the clouds", v:"debated",
   bible:"Daniel 7:9–14; Mark 14:62", quran:"—", texts:["baal","aqhat","ugariticpantheon"],
   same:"An aged, white-haired divine judge on a throne gives everlasting rule to a younger figure who 'comes with the clouds' after beasts rise from the sea — matching El, the grey-bearded father, and Baal, 'rider of the clouds', who defeats Sea.",
   diff:"In Daniel the younger figure is 'one like a son of man', interpreted as the holy people or (later, in the Gospels) the Messiah.",
   view:"J. A. Emerton (1958) and John J. Collins argue the imagery descends from the Canaanite El–Baal pattern; others see Daniel drawing on biblical poetry alone." },
 { id:"asherah", title:"Asherah and the 'Queen of Heaven'", v:"history",
   bible:"2 Kings 23:4–7; 1 Kings 18:19; Jeremiah 7:18; 44:15–19", quran:"—", texts:["ajrud","elqom","elephantine"],
   same:"The Bible condemns asherah poles, prophets of Asherah, and women baking cakes for the Queen of Heaven; inscriptions show people blessing 'by YHWH and his asherah'.",
   diff:"The inscriptions treat this as normal piety; the biblical writers treat it as apostasy.",
   view:"Most historians conclude that worship of a goddess alongside YHWH was part of popular religion in Israel and Judah before the reforms the Bible describes; whether 'his asherah' was a goddess or a cult object is debated." }
);

MS.scholars.push(
 ["Israel and its neighbours",[
   ["Mark S. Smith","The Early History of God (2nd ed. 2002); The Origins of Biblical Monotheism (2001)"],
   ["William G. Dever","Did God Have a Wife? Archaeology and Folk Religion in Ancient Israel (2005)"],
   ["Judith M. Hadley","The Cult of Asherah in Ancient Israel and Judah (2000)"],
   ["John J. Collins","Daniel (Hermeneia, 1993)"],
   ["Dennis Pardee","Ritual and Cult at Ugarit (2002)"],
   ["Bezalel Porten","Archives from Elephantine (1968)"]]]
);
