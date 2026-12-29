// Merged duplicate myths (29 December 2026).
// Each pair below told the same story under two ids. The kept entry now carries the sources and references of both;
// the dropped id is listed here so that old #myth- links redirect to the kept entry.
// Format: dropped id → kept id, the file the dropped line came from, and a note on what was combined.
MS.mythAlias=Object.assign(MS.mythAlias||{},{
  // Same Akritic ballad entered under greek (via Lawson) and albanian (via Passow). The songs are Greek, so it stays under greek; the two versions' endings are both kept. (dropped line was in myths-2026-12-27-0852.js)
  "al-digenischaros":"gr-digenischaros",
  // Same anecdote twice, once under the reading Sengyao and once under Sengyou (張僧繇); the name is read both ways, and the kept entry uses Sengyou. (dropped line was in myths-2026-12-26-1852.js)
  "ch-sengyao":"ch-sengyoudragons",
  // Same Castilian legend under iberian (Poema) and roman (Estoria de España). Kept under iberian with both sources. (dropped line was in myths-2026-12-27-0252.js)
  "ro-fernangonzalez":"ib-fernanhorse",
  // Same Mahābhārata episode entered twice with the same reference. (dropped line was in myths-2026-12-26-1852.js)
  "in-sarngaka":"in-mandapala",
  // Same Mont-Saint-Michel miracle from the Golden Legend and from Berceo. Kept as one entry naming both and noting who saves the woman in each. (dropped line was in myths-2026-12-28-2252.js)
  "ib-partomaravilloso":"ro-michaeltide",
  // Same Livy episode under roman and iberian. (dropped line was in myths-2026-12-27-1052.js)
  "ib-allucius":"ro-scipiobride",
  // Same Zhuangzi dialogue entered twice. (dropped line was in myths-2026-12-25-2052.js)
  "ch-fishjoy":"ch-happyfish",
  // Same Macrobius passage entered twice; the detail that the wine is called milk is carried over. (dropped line was in myths-2026-12-28-0052.js)
  "ro-bonadeamyrtle":"ro-bonadea",
  // Same Cicero anecdote entered twice. (dropped line was in myths-2026-12-25-1052.js)
  "gr-simonideshall":"gr-simonides",
  // Same Pausanias passage entered twice. (dropped line was in myths-2026-12-27-1452.js)
  "gr-inachusjudges":"gr-argoscontest",
  // Same Pausanias passage under two spellings. (dropped line was in myths-2026-12-27-1052.js)
  "gr-canathus":"gr-kanathos",
  // Same story under etruscan and roman; kept under etruscan with Cicero and Ovid. (dropped line was in myths-2026-12-24-0252.js)
  "ro-tages":"et-tages",
  // Same Shahnameh episode entered twice. (dropped line was in myths-2026-12-25-2052.js)
  "pe-iskandarwater":"pe-iskandar",
  // Same Pausanias passage under two spellings (Kronos, Cronus). (dropped line was in myths-2026-12-27-1052.js)
  "gr-cronusstone":"gr-kronosstone",
  // Same Westcar tale under two readings of the mother's name; the fuller retelling is kept. (dropped line was in myths-2026-12-26-1452.js)
  "eg-reddjedet":"eg-ruddjedet",
  // Same Propertius elegy entered twice. (dropped line was in myths-2026-12-28-0052.js)
  "ro-herculesbonadea":"ro-aramaxima",
  // Same Herodotus passage under greek and persian. (dropped line was in myths-2026-12-25-0601.js)
  "pe-stolenwomen":"gr-abductions",
  // Same Herodotus episode under kush and egypt. Herodotus' Ethiopians are the kingdom of Kush, so it stays under kush. (dropped line was in myths-2026-12-25-1947.js)
  "eg-ethiopianbow":"ku-kingsbow",
  // Same story from the Sīra entered twice. (dropped line was in myths-2026-12-27-1052.js)
  "ar-abdallahransom":"ar-ransom",
  // Same Njáls saga scene; the line is translated 'slope' or 'hillside'. (dropped line was in myths-2026-12-27-0852.js)
  "no-hillside":"no-fairisthelslope",
  // Same episode under two spellings of the king's name. (dropped line was in myths-2026-12-28-1252.js)
  "cau-pharnavaz":"cau-parnavaz",
  // Same Livy passage under etruscan and roman; Livy's own doubt is kept. (dropped line was in myths-2026-12-27-0852.js)
  "ro-veiientrails":"et-entrails",
  // Same legend from the same book under afrodiaspora and southamerican. (dropped line was in myths-2026-12-26-2052.js)
  "sam-negrinho":"ad-negrinho",
  // Same Herodotus episode entered twice; the Behistun source is kept. (dropped line was in myths-2026-12-26-2252.js)
  "pe-falsesmerdis":"pe-magusears",
  // Same Heimskringla scene under norse and sami; kept under norse, where its source sits. (dropped line was in myths-2026-12-25-2252.js)
  "sa-eyvindr":"no-eyvindr",
  // Same legend from Ibn Isḥāq and from al-Masʿūdī and Yāqūt; all sources kept in one entry. (dropped line was in myths-2026-12-28-1252.js)
  "ar-maribdam":"ar-marib",
  // Same Sīra episode entered twice. (dropped line was in myths-2026-12-27-1052.js)
  "ar-breastopened":"ar-openingchest",
  // Same Diodorus passage under greek and amazigh; kept under amazigh because the story is set in Libya. (dropped line was in myths-2026-12-24-0252.js)
  "gr-libyanamazons":"az-myrina",
  // Same Livy episode under etruscan and roman; Cicero's account is added. (dropped line was in myths-2026-12-27-0852.js)
  "ro-albanlake":"et-albanlake",
  // Same Demotic tale under two spellings of both names. (dropped line was in myths-2026-12-25-1052.js)
  "eg-serpot":"eg-sarpot",
  // Same story under two spellings (Carnus, Karnos). (dropped line was in myths-2026-12-27-1852.js)
  "gr-karnos":"gr-carnus",
  // Same Samguk yusa story entered twice; the short and the full retelling are combined. (dropped line was in myths-2026-12-24-0252.js)
  "ko-heohwangok":"ko-heo",
  // Same tale in two Indian collections. Kept as one entry that names both and their differences. (dropped line was in myths-2026-12-25-2252.js)
  "in-mousemerchant":"in-deadmouse",
  // Same story under two spellings. Its two sources were one document entered twice: historiaanonimatrujillo is removed and anonimotrujillo kept. (dropped line was in myths-2026-12-28-1252.js)
  "an-tacaynamo":"an-taycanamo",
  // Same entry from June Nash twice. (dropped line was in myths-2026-12-27-1652c.js)
  "an-eltio":"an-tio",
  // Same preface entered twice. (dropped line was in myths-2026-12-27-1052.js)
  "fi-mazvydasgods":"fi-mazvydas",
  // Same omen story entered twice. (dropped line was in myths-2026-12-27-1052.js)
  "ja-takehaniyasu":"ja-obiko",
  // The roman entry on Cossus told the second half of this same Livy episode. Combined into one, with the Augustus detail kept. (dropped line was in myths-2026-12-27-0852.js)
  "ro-cossus":"et-tolumnius",
  // Same Malinowski myth entered twice. (dropped line was in myths-2026-12-27-0852.js)
  "mel-obukula":"mel-labai",
  // The entry on Onnes told the second half of the same Diodorus episode. Combined into one. (dropped line was in myths-2026-12-25-1452.js)
  "me-onnes":"me-bactra",
  // Same anecdote under arabian (al-Maqqarī) and iberian (El Conde Lucanor). Both sources are kept, with the difference in what fills the courtyard. (dropped line was in myths-2026-12-28-1452.js)
  "ib-ramaiquia":"ar-itimadmud",
  // Same Phaedrus fable entered twice under the same title. (dropped line was in myths-2026-12-29-0252.js)
  "ro-amphora":"ro-oldwomanjar",
  // Same Pausanias passage under two spellings; Plutarch's account is added. (dropped line was in myths-2026-12-27-1052.js)
  "gr-lycaeumshadow":"gr-lykaion",
  // Same Nihon ryōiki tale under two readings of the monk's name. Both readings are given; check the name against a translation such as Nakamura's. (dropped line was in myths-2026-12-26-0852.js)
  "ja-gugi":"ja-turtles",
  // Same Livy omen under roman and etruscan. (dropped line was in myths-2026-12-28-1452.js)
  "et-tanaquileagle":"ro-tanaquil",
  // Same story under two spellings with the same references. (dropped line was in myths-2026-12-26-1652.js)
  "gr-tityus":"gr-tityos",
  // Same story from Gellius under roman and greek; Aelian's version is added. (dropped line was in myths-2026-12-27-0452.js)
  "gr-androcles":"ro-androclus",
  // Same Phaedrus fable entered twice; the moral is carried over. (dropped line was in myths-2026-12-29-0252.js)
  "ro-bitchpups":"ro-borrowedkennel",
  // Same Herodotus story twice, a one-line early entry and a full one. (dropped line was in myths-2026-12-26-1852b.js)
  "sc-scyles":"sc-skyles",
  // Same Strabo passage under iberian and basque. Kept under iberian, since Strabo names the Celtiberians, with the Basque scholars' suggested link kept in the text. (dropped line was in myths-2026-12-26-1452.js)
  "bq-fullmoongod":"ib-moondance"
});
