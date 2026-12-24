// Library: renowned authors and their key works.
// Format: a line "@id|Name|dates|role|tags (comma-separated tradition ids, or theory, bible, quran)|why they matter"
// followed by work lines "year|title|kind" (kind: B book, A article or essay, T translation or edition, R reference work, E edited volume).
MS.lib = (MS.lib||"") + `
@frazer|James George Frazer|1854–1941|Anthropologist (Cambridge)|theory,bible|His comparative study of magic, sacrifice and dying gods shaped the early study of myth; many of its theories are now rejected.
1890|The Golden Bough|B
1906|Adonis, Attis, Osiris|B
1910|Totemism and Exogamy|B
1918|Folk-Lore in the Old Testament|B
1921|Apollodorus: The Library (Loeb Classical Library)|T
@tylor|Edward Burnett Tylor|1832–1917|Anthropologist (Oxford)|theory|Founder of cultural anthropology; explained myth and religion through 'animism'.
1865|Researches into the Early History of Mankind|B
1871|Primitive Culture|B
1881|Anthropology|B
@muller|Friedrich Max Müller|1823–1900|Philologist and Sanskritist (Oxford)|theory,indian|Pioneer of comparative mythology and religion; edited the Sacred Books of the East.
1856|Comparative Mythology|A
1861|Lectures on the Science of Language|B
1873|Introduction to the Science of Religion|B
1879|The Sacred Books of the East (editor, 50 vols., 1879–1910)|E
@lang|Andrew Lang|1844–1912|Folklorist and writer|theory|Critic of Max Müller who argued for an anthropological approach to myth.
1884|Custom and Myth|B
1887|Myth, Ritual and Religion|B
1898|The Making of Religion|B
@harrison|Jane Ellen Harrison|1850–1928|Classicist (Cambridge)|theory,greek|Leader of the Cambridge 'myth and ritual' school.
1903|Prolegomena to the Study of Greek Religion|B
1912|Themis: A Study of the Social Origins of Greek Religion|B
1913|Ancient Art and Ritual|B
@durkheim|Émile Durkheim|1858–1917|Sociologist (Paris)|theory|Saw religion and myth as the way a society represents itself.
1912|The Elementary Forms of Religious Life|B
@malinowski|Bronisław Malinowski|1884–1942|Anthropologist (London)|theory,polynesian|Argued that myth is a 'charter' that justifies social institutions.
1922|Argonauts of the Western Pacific|B
1926|Myth in Primitive Psychology|B
1948|Magic, Science and Religion and Other Essays|B
@freud|Sigmund Freud|1856–1939|Founder of psychoanalysis|theory,egypt|Read myth as an expression of unconscious wishes; his Moses theory is rejected by historians.
1899|The Interpretation of Dreams|B
1913|Totem and Taboo|B
1939|Moses and Monotheism|B
@jung|Carl Gustav Jung|1875–1961|Psychiatrist (Zürich)|theory|Saw recurring mythic images as archetypes of a collective unconscious.
1912|Symbols of Transformation (Wandlungen und Symbole der Libido)|B
1941|Essays on a Science of Mythology (with Károly Kerényi)|B
1944|Psychology and Alchemy|B
1959|The Archetypes and the Collective Unconscious (Collected Works 9.i)|B
1964|Man and His Symbols (editor)|E
@rank|Otto Rank|1884–1939|Psychoanalyst|theory|Compared the birth legends of heroes from Sargon and Moses to Jesus.
1909|The Myth of the Birth of the Hero|B
@raglan|FitzRoy Somerset, Lord Raglan|1885–1964|Folklorist|theory|Listed 22 traits shared by traditional heroes.
1936|The Hero: A Study in Tradition, Myth and Drama|B
@vangennep|Arnold van Gennep|1873–1957|Ethnographer and folklorist|theory|Defined the three stages of 'rites of passage'.
1909|The Rites of Passage (Les Rites de passage)|B
@otto|Rudolf Otto|1869–1937|Theologian (Marburg)|theory|Described the experience of the holy as 'numinous'.
1917|The Idea of the Holy (Das Heilige)|B
@cassirer|Ernst Cassirer|1874–1945|Philosopher|theory|Treated myth as a 'symbolic form' with its own logic.
1925|Language and Myth|B
1925|The Philosophy of Symbolic Forms, vol. 2: Mythical Thought|B
1946|The Myth of the State|B
@propp|Vladimir Propp|1895–1970|Folklorist (Leningrad)|theory,slavic|Showed that Russian wonder tales follow a fixed sequence of 31 functions.
1928|Morphology of the Folktale|B
1946|The Historical Roots of the Wonder Tale|B
@sthompson|Stith Thompson|1885–1976|Folklorist (Indiana)|theory,nativeamerican|Created the standard index of folk-tale motifs.
1929|Tales of the North American Indians|B
1932|Motif-Index of Folk-Literature (6 vols., 1932–36; rev. 1955–58)|R
1946|The Folktale|B
@aarneuther|Antti Aarne and Hans-Jörg Uther|1867–1925|Folklorists|theory,finnish|Creators of the international tale-type index (ATU).
1910|Verzeichnis der Märchentypen (Aarne)|R
2004|The Types of International Folktales (Uther)|R
@levistrauss|Claude Lévi-Strauss|1908–2009|Anthropologist (Collège de France)|theory,nativeamerican|Founder of structuralism; analysed myths as systems of oppositions.
1955|The Structural Study of Myth|A
1958|Structural Anthropology|B
1962|The Savage Mind|B
1964|Mythologiques I: The Raw and the Cooked|B
1966|Mythologiques II: From Honey to Ashes|B
1968|Mythologiques III: The Origin of Table Manners|B
1971|Mythologiques IV: The Naked Man|B
1978|Myth and Meaning|B
@eliade|Mircea Eliade|1907–1986|Historian of religions (Chicago)|theory,indian|Most influential 20th-century historian of religions; myth as a return to sacred time.
1949|The Myth of the Eternal Return|B
1949|Patterns in Comparative Religion|B
1951|Shamanism: Archaic Techniques of Ecstasy|B
1954|Yoga: Immortality and Freedom|B
1956|The Forge and the Crucible|B
1957|The Sacred and the Profane|B
1963|Myth and Reality|B
1976|A History of Religious Ideas (3 vols., 1976–83)|B
1987|The Encyclopedia of Religion (editor-in-chief, 16 vols.)|R
@campbell|Joseph Campbell|1904–1987|Comparative mythologist|theory|Popularised the 'hero's journey'; widely read but criticised by specialists.
1949|The Hero with a Thousand Faces|B
1959|The Masks of God (4 vols., 1959–68)|B
1969|The Flight of the Wild Gander|B
1986|The Inner Reaches of Outer Space|B
1988|The Power of Myth (with Bill Moyers)|B
@dumezil|Georges Dumézil|1898–1986|Comparative philologist (Collège de France)|theory,norse,indian,roman,celtic|Proposed the 'three functions' of Indo-European myth: sovereignty, force and fertility.
1940|Mitra-Varuna|B
1948|Loki|B
1958|L'Idéologie tripartie des Indo-Européens|B
1959|Les Dieux des Germains (Eng. Gods of the Ancient Northmen, 1973)|B
1966|La Religion romaine archaïque (Eng. Archaic Roman Religion, 1970)|B
1968|Mythe et épopée (3 vols., 1968–73)|B
1969|The Destiny of the Warrior|B
@barthes|Roland Barthes|1915–1980|Literary theorist|theory|Showed how modern culture makes 'myths' that seem natural.
1957|Mythologies|B
@vturner|Victor Turner|1920–1983|Anthropologist|theory,african|Studied ritual, symbol and 'liminality' among the Ndembu of Zambia.
1967|The Forest of Symbols|B
1969|The Ritual Process|B
@douglas|Mary Douglas|1921–2007|Anthropologist (London)|theory,bible|Explained purity rules, including those of Leviticus, as systems of order.
1966|Purity and Danger|B
1999|Leviticus as Literature|B
@geertz|Clifford Geertz|1926–2006|Anthropologist (Princeton)|theory|Defined religion as a cultural system of symbols.
1973|The Interpretation of Cultures|B
@kirk|Geoffrey S. Kirk|1921–2003|Classicist (Cambridge)|theory,greek|Critical survey of theories of myth, using Greek and Near Eastern examples.
1957|The Presocratic Philosophers (with J. E. Raven)|B
1970|Myth: Its Meaning and Functions in Ancient and Other Cultures|B
1974|The Nature of Greek Myths|B
@segal|Robert A. Segal||Theorist of religion (Aberdeen)|theory|Leading surveyor of theories of myth.
1999|Theorizing about Myth|B
2004|Myth: A Very Short Introduction|B
@lincoln|Bruce Lincoln||Historian of religions (Chicago)|theory,persian|Analyses myth as ideology in narrative form.
1986|Myth, Cosmos, and Society: Indo-European Themes of Creation and Destruction|B
1989|Discourse and the Construction of Society|B
1991|Death, War, and Sacrifice|B
1999|Theorizing Myth: Narrative, Ideology, and Scholarship|B
@jzsmith|Jonathan Z. Smith|1938–2017|Historian of religions (Chicago)|theory|Critic of loose comparison; dismantled the category of 'dying and rising gods'.
1978|Map Is Not Territory|B
1982|Imagining Religion: From Babylon to Jonestown|B
1987|Dying and Rising Gods (Encyclopedia of Religion)|A
1987|To Take Place: Toward Theory in Ritual|B
1990|Drudgery Divine: On the Comparison of Early Christianities and the Religions of Late Antiquity|B
2004|Relating Religion|B
@doniger|Wendy Doniger||Historian of religions and Sanskritist (Chicago)|theory,indian|Leading scholar of Hindu mythology and comparative myth.
1973|Asceticism and Eroticism in the Mythology of Śiva|B
1975|Hindu Myths: A Sourcebook (Penguin)|T
1980|Women, Androgynes, and Other Mythical Beasts|B
1981|The Rig Veda: An Anthology (Penguin)|T
1988|Other Peoples' Myths|B
1998|The Implied Spider: Politics and Theology in Myth|B
2009|The Hindus: An Alternative History|B
@witzel|Michael Witzel||Indologist (Harvard)|theory,indian|Proposed a deep-history reconstruction of the world's mythologies.
2012|The Origins of the World's Mythologies|B
@puhvel|Jaan Puhvel||Indo-Europeanist (UCLA)|theory,hittite|Standard survey of Indo-European comparative myth; author of the Hittite Etymological Dictionary.
1984|Hittite Etymological Dictionary (1984– )|R
1987|Comparative Mythology|B
@mallory|J. P. Mallory||Archaeologist (Belfast)|theory|Leading authority on the Indo-European homeland problem.
1989|In Search of the Indo-Europeans|B
1997|Encyclopedia of Indo-European Culture (with D. Q. Adams)|R
2006|The Oxford Introduction to Proto-Indo-European and the Proto-Indo-European World (with D. Q. Adams)|B
@mlwest|Martin L. West|1937–2015|Classicist (Oxford)|theory,greek|Showed the deep Near Eastern and Indo-European roots of Greek poetry.
1966|Hesiod: Theogony (edition and commentary)|T
1971|Early Greek Philosophy and the Orient|B
1978|Hesiod: Works and Days (edition and commentary)|T
1983|The Orphic Poems|B
1997|The East Face of Helicon|B
2007|Indo-European Poetry and Myth|B
@watkins|Calvert Watkins|1933–2013|Indo-Europeanist (Harvard, UCLA)|theory,hittite|Traced the Indo-European formula of the hero who 'slays the serpent'.
1995|How to Kill a Dragon: Aspects of Indo-European Poetics|B
@armstrong|Karen Armstrong||Historian of religion|theory|Widely read general histories of religion and myth.
1993|A History of God|B
2005|A Short History of Myth|B
@girard|René Girard|1923–2015|Literary theorist and anthropologist|theory,bible|Saw myth as concealing violence against a scapegoat.
1972|Violence and the Sacred|B
1982|The Scapegoat|B
@frye|Northrop Frye|1912–1991|Literary critic (Toronto)|theory,bible|Analysed literature and the Bible through archetypal myth.
1957|Anatomy of Criticism|B
1982|The Great Code: The Bible and Literature|B
@blumenberg|Hans Blumenberg|1920–1996|Philosopher|theory|Philosophical study of why myths persist.
1979|Work on Myth (Arbeit am Mythos)|B
@dundes|Alan Dundes|1934–2005|Folklorist (Berkeley)|theory|Collected the classic readings on theory of myth and on flood stories.
1980|Interpreting Folklore|B
1984|Sacred Narrative: Readings in the Theory of Myth (editor)|E
1988|The Flood Myth (editor)|E
@warner|Marina Warner||Mythographer and novelist|theory|Studies of fairy tales, female figures and monsters.
1976|Alone of All Her Sex: The Myth and the Cult of the Virgin Mary|B
1994|From the Beast to the Blonde: On Fairy Tales and Their Tellers|B
1994|Managing Monsters: Six Myths of Our Time|B
@evanspritchard|E. E. Evans-Pritchard|1902–1973|Anthropologist (Oxford)|theory,african|Classic studies of African religion and a critique of early theories.
1937|Witchcraft, Oracles and Magic among the Azande|B
1956|Nuer Religion|B
1965|Theories of Primitive Religion|B
@smart|Ninian Smart|1927–2001|Historian of religions|theory|Defined the 'dimensions' of religion, including the mythic.
1989|The World's Religions|B
1996|Dimensions of the Sacred|B
@kerenyi|Károly Kerényi|1897–1973|Classicist and mythologist|theory,greek|Influential retellings and studies of Greek gods and heroes.
1951|The Gods of the Greeks|B
1959|The Heroes of the Greeks|B
1967|Eleusis: Archetypal Image of Mother and Daughter|B
1976|Dionysos: Archetypal Image of Indestructible Life|B
@gimbutas|Marija Gimbutas|1921–1994|Archaeologist (UCLA)|theory,slavic|Proposed the Kurgan hypothesis and an 'Old Europe' goddess culture; the goddess theory is widely contested.
1963|The Balts|B
1971|The Slavs|B
1974|The Goddesses and Gods of Old Europe|B
1989|The Language of the Goddess|B
1991|The Civilization of the Goddess|B
@cohn|Norman Cohn|1915–2007|Historian|theory,persian,bible|Traced apocalyptic and dualistic ideas from Persia to Europe.
1957|The Pursuit of the Millennium|B
1975|Europe's Inner Demons|B
1993|Cosmos, Chaos and the World to Come|B
1996|Noah's Flood: The Genesis Story in Western Thought|B
@hutton|Ronald Hutton||Historian (Bristol)|theory,celtic|Leading historian of paganism, folklore and its modern revival.
1991|The Pagan Religions of the Ancient British Isles|B
1996|The Stations of the Sun: A History of the Ritual Year in Britain|B
1999|The Triumph of the Moon: A History of Modern Pagan Witchcraft|B
2007|The Druids|B
2009|Blood and Mistletoe: The History of the Druids in Britain|B
2013|Pagan Britain|B
2017|The Witch: A History of Fear|B
@eliadeEnc|Lindsay Jones (editor)|—|Editor|theory|Second edition of the standard encyclopedia of religion.
2005|Encyclopedia of Religion, 2nd ed. (15 vols.)|R
`;
