'use strict';
// Vollständige Präsensformen für die Grammatikbibliothek.
const DP_PRESENT = {
  "tense": "Präsens",
  "persons": [
    "ich",
    "du",
    "er/sie/es",
    "wir",
    "ihr",
    "sie/Sie"
  ],
  "groups": [
    {
      "id": "regular",
      "label": "Regelmäßige Verben im Präsens",
      "verbs": [
        {
          "infinitive": "antworten",
          "forms": [
            "antworte",
            "antwortest",
            "antwortet",
            "antworten",
            "antwortet",
            "antworten"
          ]
        },
        {
          "infinitive": "arbeiten",
          "forms": [
            "arbeite",
            "arbeitest",
            "arbeitet",
            "arbeiten",
            "arbeitet",
            "arbeiten"
          ]
        },
        {
          "infinitive": "basteln",
          "forms": [
            "bastle / bastele",
            "bastelst",
            "bastelt",
            "basteln",
            "bastelt",
            "basteln"
          ]
        },
        {
          "infinitive": "beginnen",
          "forms": [
            "beginne",
            "beginnst",
            "beginnt",
            "beginnen",
            "beginnt",
            "beginnen"
          ]
        },
        {
          "infinitive": "benutzen",
          "forms": [
            "benutze",
            "benutzt",
            "benutzt",
            "benutzen",
            "benutzt",
            "benutzen"
          ]
        },
        {
          "infinitive": "bestellen",
          "forms": [
            "bestelle",
            "bestellst",
            "bestellt",
            "bestellen",
            "bestellt",
            "bestellen"
          ]
        },
        {
          "infinitive": "besuchen",
          "forms": [
            "besuche",
            "besuchst",
            "besucht",
            "besuchen",
            "besucht",
            "besuchen"
          ]
        },
        {
          "infinitive": "bezahlen",
          "forms": [
            "bezahle",
            "bezahlst",
            "bezahlt",
            "bezahlen",
            "bezahlt",
            "bezahlen"
          ]
        },
        {
          "infinitive": "bleiben",
          "forms": [
            "bleibe",
            "bleibst",
            "bleibt",
            "bleiben",
            "bleibt",
            "bleiben"
          ]
        },
        {
          "infinitive": "buchstabieren",
          "forms": [
            "buchstabiere",
            "buchstabierst",
            "buchstabiert",
            "buchstabieren",
            "buchstabiert",
            "buchstabieren"
          ]
        },
        {
          "infinitive": "duschen",
          "forms": [
            "dusche",
            "duschst",
            "duscht",
            "duschen",
            "duscht",
            "duschen"
          ]
        },
        {
          "infinitive": "erklären",
          "forms": [
            "erkläre",
            "erklärst",
            "erklärt",
            "erklären",
            "erklärt",
            "erklären"
          ]
        },
        {
          "infinitive": "erzählen",
          "forms": [
            "erzähle",
            "erzählst",
            "erzählt",
            "erzählen",
            "erzählt",
            "erzählen"
          ]
        },
        {
          "infinitive": "feiern",
          "forms": [
            "feiere",
            "feierst",
            "feiert",
            "feiern",
            "feiert",
            "feiern"
          ]
        },
        {
          "infinitive": "finden",
          "forms": [
            "finde",
            "findest",
            "findet",
            "finden",
            "findet",
            "finden"
          ]
        },
        {
          "infinitive": "fliegen",
          "forms": [
            "fliege",
            "fliegst",
            "fliegt",
            "fliegen",
            "fliegt",
            "fliegen"
          ]
        },
        {
          "infinitive": "fotografieren",
          "forms": [
            "fotografiere",
            "fotografierst",
            "fotografiert",
            "fotografieren",
            "fotografiert",
            "fotografieren"
          ]
        },
        {
          "infinitive": "fragen",
          "forms": [
            "frage",
            "fragst",
            "fragt",
            "fragen",
            "fragt",
            "fragen"
          ]
        },
        {
          "infinitive": "gehen",
          "forms": [
            "gehe",
            "gehst",
            "geht",
            "gehen",
            "geht",
            "gehen"
          ]
        },
        {
          "infinitive": "gewinnen",
          "forms": [
            "gewinne",
            "gewinnst",
            "gewinnt",
            "gewinnen",
            "gewinnt",
            "gewinnen"
          ]
        },
        {
          "infinitive": "glauben",
          "forms": [
            "glaube",
            "glaubst",
            "glaubt",
            "glauben",
            "glaubt",
            "glauben"
          ]
        },
        {
          "infinitive": "heißen",
          "forms": [
            "heiße",
            "heißt",
            "heißt",
            "heißen",
            "heißt",
            "heißen"
          ]
        },
        {
          "infinitive": "hoffen",
          "forms": [
            "hoffe",
            "hoffst",
            "hofft",
            "hoffen",
            "hofft",
            "hoffen"
          ]
        },
        {
          "infinitive": "hören",
          "forms": [
            "höre",
            "hörst",
            "hört",
            "hören",
            "hört",
            "hören"
          ]
        },
        {
          "infinitive": "kaufen",
          "forms": [
            "kaufe",
            "kaufst",
            "kauft",
            "kaufen",
            "kauft",
            "kaufen"
          ]
        },
        {
          "infinitive": "kochen",
          "forms": [
            "koche",
            "kochst",
            "kocht",
            "kochen",
            "kocht",
            "kochen"
          ]
        },
        {
          "infinitive": "kommen",
          "forms": [
            "komme",
            "kommst",
            "kommt",
            "kommen",
            "kommt",
            "kommen"
          ]
        },
        {
          "infinitive": "kosten",
          "forms": [
            "koste",
            "kostest",
            "kostet",
            "kosten",
            "kostet",
            "kosten"
          ]
        },
        {
          "infinitive": "lachen",
          "forms": [
            "lache",
            "lachst",
            "lacht",
            "lachen",
            "lacht",
            "lachen"
          ]
        },
        {
          "infinitive": "leben",
          "forms": [
            "lebe",
            "lebst",
            "lebt",
            "leben",
            "lebt",
            "leben"
          ]
        },
        {
          "infinitive": "lernen",
          "forms": [
            "lerne",
            "lernst",
            "lernt",
            "lernen",
            "lernt",
            "lernen"
          ]
        },
        {
          "infinitive": "lieben",
          "forms": [
            "liebe",
            "liebst",
            "liebt",
            "lieben",
            "liebt",
            "lieben"
          ]
        },
        {
          "infinitive": "machen",
          "forms": [
            "mache",
            "machst",
            "macht",
            "machen",
            "macht",
            "machen"
          ]
        },
        {
          "infinitive": "malen",
          "forms": [
            "male",
            "malst",
            "malt",
            "malen",
            "malt",
            "malen"
          ]
        },
        {
          "infinitive": "öffnen",
          "forms": [
            "öffne",
            "öffnest",
            "öffnet",
            "öffnen",
            "öffnet",
            "öffnen"
          ]
        },
        {
          "infinitive": "packen",
          "forms": [
            "packe",
            "packst",
            "packt",
            "packen",
            "packt",
            "packen"
          ]
        },
        {
          "infinitive": "planen",
          "forms": [
            "plane",
            "planst",
            "plant",
            "planen",
            "plant",
            "planen"
          ]
        },
        {
          "infinitive": "putzen",
          "forms": [
            "putze",
            "putzt",
            "putzt",
            "putzen",
            "putzt",
            "putzen"
          ]
        },
        {
          "infinitive": "rechnen",
          "forms": [
            "rechne",
            "rechnest",
            "rechnet",
            "rechnen",
            "rechnet",
            "rechnen"
          ]
        },
        {
          "infinitive": "reisen",
          "forms": [
            "reise",
            "reist",
            "reist",
            "reisen",
            "reist",
            "reisen"
          ]
        },
        {
          "infinitive": "reparieren",
          "forms": [
            "repariere",
            "reparierst",
            "repariert",
            "reparieren",
            "repariert",
            "reparieren"
          ]
        },
        {
          "infinitive": "rufen",
          "forms": [
            "rufe",
            "rufst",
            "ruft",
            "rufen",
            "ruft",
            "rufen"
          ]
        },
        {
          "infinitive": "sagen",
          "forms": [
            "sage",
            "sagst",
            "sagt",
            "sagen",
            "sagt",
            "sagen"
          ]
        },
        {
          "infinitive": "schenken",
          "forms": [
            "schenke",
            "schenkst",
            "schenkt",
            "schenken",
            "schenkt",
            "schenken"
          ]
        },
        {
          "infinitive": "schließen",
          "forms": [
            "schließe",
            "schließt",
            "schließt",
            "schließen",
            "schließt",
            "schließen"
          ]
        },
        {
          "infinitive": "schreiben",
          "forms": [
            "schreibe",
            "schreibst",
            "schreibt",
            "schreiben",
            "schreibt",
            "schreiben"
          ]
        },
        {
          "infinitive": "schwimmen",
          "forms": [
            "schwimme",
            "schwimmst",
            "schwimmt",
            "schwimmen",
            "schwimmt",
            "schwimmen"
          ]
        },
        {
          "infinitive": "singen",
          "forms": [
            "singe",
            "singst",
            "singt",
            "singen",
            "singt",
            "singen"
          ]
        },
        {
          "infinitive": "sitzen",
          "forms": [
            "sitze",
            "sitzt",
            "sitzt",
            "sitzen",
            "sitzt",
            "sitzen"
          ]
        },
        {
          "infinitive": "spielen",
          "forms": [
            "spiele",
            "spielst",
            "spielt",
            "spielen",
            "spielt",
            "spielen"
          ]
        },
        {
          "infinitive": "stehen",
          "forms": [
            "stehe",
            "stehst",
            "steht",
            "stehen",
            "steht",
            "stehen"
          ]
        },
        {
          "infinitive": "steigen",
          "forms": [
            "steige",
            "steigst",
            "steigt",
            "steigen",
            "steigt",
            "steigen"
          ]
        },
        {
          "infinitive": "suchen",
          "forms": [
            "suche",
            "suchst",
            "sucht",
            "suchen",
            "sucht",
            "suchen"
          ]
        },
        {
          "infinitive": "tanzen",
          "forms": [
            "tanze",
            "tanzt",
            "tanzt",
            "tanzen",
            "tanzt",
            "tanzen"
          ]
        },
        {
          "infinitive": "telefonieren",
          "forms": [
            "telefoniere",
            "telefonierst",
            "telefoniert",
            "telefonieren",
            "telefoniert",
            "telefonieren"
          ]
        },
        {
          "infinitive": "trinken",
          "forms": [
            "trinke",
            "trinkst",
            "trinkt",
            "trinken",
            "trinkt",
            "trinken"
          ]
        },
        {
          "infinitive": "üben",
          "forms": [
            "übe",
            "übst",
            "übt",
            "üben",
            "übt",
            "üben"
          ]
        },
        {
          "infinitive": "verdienen",
          "forms": [
            "verdiene",
            "verdienst",
            "verdient",
            "verdienen",
            "verdient",
            "verdienen"
          ]
        },
        {
          "infinitive": "verlieren",
          "forms": [
            "verliere",
            "verlierst",
            "verliert",
            "verlieren",
            "verliert",
            "verlieren"
          ]
        },
        {
          "infinitive": "vermissen",
          "forms": [
            "vermisse",
            "vermisst",
            "vermisst",
            "vermissen",
            "vermisst",
            "vermissen"
          ]
        },
        {
          "infinitive": "warten",
          "forms": [
            "warte",
            "wartest",
            "wartet",
            "warten",
            "wartet",
            "warten"
          ]
        },
        {
          "infinitive": "wechseln",
          "forms": [
            "wechsle / wechsele",
            "wechselst",
            "wechselt",
            "wechseln",
            "wechselt",
            "wechseln"
          ]
        },
        {
          "infinitive": "wiederholen",
          "forms": [
            "wiederhole",
            "wiederholst",
            "wiederholt",
            "wiederholen",
            "wiederholt",
            "wiederholen"
          ]
        },
        {
          "infinitive": "wohnen",
          "forms": [
            "wohne",
            "wohnst",
            "wohnt",
            "wohnen",
            "wohnt",
            "wohnen"
          ]
        },
        {
          "infinitive": "wünschen",
          "forms": [
            "wünsche",
            "wünschst",
            "wünscht",
            "wünschen",
            "wünscht",
            "wünschen"
          ]
        },
        {
          "infinitive": "zeigen",
          "forms": [
            "zeige",
            "zeigst",
            "zeigt",
            "zeigen",
            "zeigt",
            "zeigen"
          ]
        },
        {
          "infinitive": "ziehen",
          "forms": [
            "ziehe",
            "ziehst",
            "zieht",
            "ziehen",
            "zieht",
            "ziehen"
          ]
        }
      ],
      "description": "Auch starke Verben ohne Stammvokalwechsel im Präsens."
    },
    {
      "id": "stem",
      "label": "Verben mit Stammvokalwechsel",
      "verbs": [],
      "children": [
        "stem-e-i",
        "stem-e-ie",
        "stem-a-ae",
        "stem-au-aeu",
        "stem-o-oe"
      ]
    },
    {
      "id": "stem-e-i",
      "label": "e → i",
      "verbs": [
        {
          "infinitive": "brechen",
          "forms": [
            "breche",
            "brichst",
            "bricht",
            "brechen",
            "brecht",
            "brechen"
          ]
        },
        {
          "infinitive": "essen",
          "forms": [
            "esse",
            "isst",
            "isst",
            "essen",
            "esst",
            "essen"
          ]
        },
        {
          "infinitive": "geben",
          "forms": [
            "gebe",
            "gibst",
            "gibt",
            "geben",
            "gebt",
            "geben"
          ]
        },
        {
          "infinitive": "helfen",
          "forms": [
            "helfe",
            "hilfst",
            "hilft",
            "helfen",
            "helft",
            "helfen"
          ]
        },
        {
          "infinitive": "messen",
          "forms": [
            "messe",
            "misst",
            "misst",
            "messen",
            "messt",
            "messen"
          ]
        },
        {
          "infinitive": "nehmen",
          "forms": [
            "nehme",
            "nimmst",
            "nimmt",
            "nehmen",
            "nehmt",
            "nehmen"
          ]
        },
        {
          "infinitive": "sprechen",
          "forms": [
            "spreche",
            "sprichst",
            "spricht",
            "sprechen",
            "sprecht",
            "sprechen"
          ]
        },
        {
          "infinitive": "sterben",
          "forms": [
            "sterbe",
            "stirbst",
            "stirbt",
            "sterben",
            "sterbt",
            "sterben"
          ]
        },
        {
          "infinitive": "treffen",
          "forms": [
            "treffe",
            "triffst",
            "trifft",
            "treffen",
            "trefft",
            "treffen"
          ]
        },
        {
          "infinitive": "treten",
          "forms": [
            "trete",
            "trittst",
            "tritt",
            "treten",
            "tretet",
            "treten"
          ]
        },
        {
          "infinitive": "vergessen",
          "forms": [
            "vergesse",
            "vergisst",
            "vergisst",
            "vergessen",
            "vergesst",
            "vergessen"
          ]
        },
        {
          "infinitive": "werfen",
          "forms": [
            "werfe",
            "wirfst",
            "wirft",
            "werfen",
            "werft",
            "werfen"
          ]
        }
      ],
      "parent": "stem"
    },
    {
      "id": "stem-e-ie",
      "label": "e → ie",
      "verbs": [
        {
          "infinitive": "empfehlen",
          "forms": [
            "empfehle",
            "empfiehlst",
            "empfiehlt",
            "empfehlen",
            "empfehlt",
            "empfehlen"
          ]
        },
        {
          "infinitive": "lesen",
          "forms": [
            "lese",
            "liest",
            "liest",
            "lesen",
            "lest",
            "lesen"
          ]
        },
        {
          "infinitive": "sehen",
          "forms": [
            "sehe",
            "siehst",
            "sieht",
            "sehen",
            "seht",
            "sehen"
          ]
        },
        {
          "infinitive": "stehlen",
          "forms": [
            "stehle",
            "stiehlst",
            "stiehlt",
            "stehlen",
            "stehlt",
            "stehlen"
          ]
        }
      ],
      "parent": "stem"
    },
    {
      "id": "stem-a-ae",
      "label": "a → ä",
      "verbs": [
        {
          "infinitive": "backen",
          "forms": [
            "backe",
            "backst / bäckst",
            "backt / bäckt",
            "backen",
            "backt",
            "backen"
          ],
          "note": "Im Präsens sind beide Formen möglich."
        },
        {
          "infinitive": "braten",
          "forms": [
            "brate",
            "brätst",
            "brät",
            "braten",
            "bratet",
            "braten"
          ]
        },
        {
          "infinitive": "fahren",
          "forms": [
            "fahre",
            "fährst",
            "fährt",
            "fahren",
            "fahrt",
            "fahren"
          ]
        },
        {
          "infinitive": "fallen",
          "forms": [
            "falle",
            "fällst",
            "fällt",
            "fallen",
            "fallt",
            "fallen"
          ]
        },
        {
          "infinitive": "fangen",
          "forms": [
            "fange",
            "fängst",
            "fängt",
            "fangen",
            "fangt",
            "fangen"
          ]
        },
        {
          "infinitive": "halten",
          "forms": [
            "halte",
            "hältst",
            "hält",
            "halten",
            "haltet",
            "halten"
          ]
        },
        {
          "infinitive": "lassen",
          "forms": [
            "lasse",
            "lässt",
            "lässt",
            "lassen",
            "lasst",
            "lassen"
          ]
        },
        {
          "infinitive": "raten",
          "forms": [
            "rate",
            "rätst",
            "rät",
            "raten",
            "ratet",
            "raten"
          ]
        },
        {
          "infinitive": "schlafen",
          "forms": [
            "schlafe",
            "schläfst",
            "schläft",
            "schlafen",
            "schlaft",
            "schlafen"
          ]
        },
        {
          "infinitive": "schlagen",
          "forms": [
            "schlage",
            "schlägst",
            "schlägt",
            "schlagen",
            "schlagt",
            "schlagen"
          ]
        },
        {
          "infinitive": "tragen",
          "forms": [
            "trage",
            "trägst",
            "trägt",
            "tragen",
            "tragt",
            "tragen"
          ]
        },
        {
          "infinitive": "wachsen",
          "forms": [
            "wachse",
            "wächst",
            "wächst",
            "wachsen",
            "wachst",
            "wachsen"
          ]
        },
        {
          "infinitive": "waschen",
          "forms": [
            "wasche",
            "wäschst",
            "wäscht",
            "waschen",
            "wascht",
            "waschen"
          ]
        }
      ],
      "parent": "stem"
    },
    {
      "id": "stem-au-aeu",
      "label": "au → äu",
      "verbs": [
        {
          "infinitive": "laufen",
          "forms": [
            "laufe",
            "läufst",
            "läuft",
            "laufen",
            "lauft",
            "laufen"
          ]
        }
      ],
      "parent": "stem"
    },
    {
      "id": "stem-o-oe",
      "label": "o → ö",
      "verbs": [
        {
          "infinitive": "stoßen",
          "forms": [
            "stoße",
            "stößt",
            "stößt",
            "stoßen",
            "stoßt",
            "stoßen"
          ]
        }
      ],
      "parent": "stem"
    },
    {
      "id": "aux-modal",
      "label": "Hilfs- und Modalverben",
      "children": [
        "aux",
        "modal"
      ],
      "verbs": [],
      "hideChildren": true
    },
    {
      "id": "aux",
      "label": "Hilfsverben",
      "verbs": [
        {
          "infinitive": "sein",
          "forms": [
            "bin",
            "bist",
            "ist",
            "sind",
            "seid",
            "sind"
          ]
        },
        {
          "infinitive": "haben",
          "forms": [
            "habe",
            "hast",
            "hat",
            "haben",
            "habt",
            "haben"
          ]
        },
        {
          "infinitive": "werden",
          "forms": [
            "werde",
            "wirst",
            "wird",
            "werden",
            "werdet",
            "werden"
          ]
        }
      ],
      "parent": "aux-modal",
      "legacy": true
    },
    {
      "id": "modal",
      "label": "Modalverben",
      "verbs": [
        {
          "infinitive": "dürfen",
          "forms": [
            "darf",
            "darfst",
            "darf",
            "dürfen",
            "dürft",
            "dürfen"
          ]
        },
        {
          "infinitive": "können",
          "forms": [
            "kann",
            "kannst",
            "kann",
            "können",
            "könnt",
            "können"
          ]
        },
        {
          "infinitive": "mögen",
          "forms": [
            "mag",
            "magst",
            "mag",
            "mögen",
            "mögt",
            "mögen"
          ]
        },
        {
          "infinitive": "müssen",
          "forms": [
            "muss",
            "musst",
            "muss",
            "müssen",
            "müsst",
            "müssen"
          ]
        },
        {
          "infinitive": "sollen",
          "forms": [
            "soll",
            "sollst",
            "soll",
            "sollen",
            "sollt",
            "sollen"
          ]
        },
        {
          "infinitive": "wollen",
          "forms": [
            "will",
            "willst",
            "will",
            "wollen",
            "wollt",
            "wollen"
          ]
        },
        {
          "infinitive": "möchten",
          "forms": [
            "möchte",
            "möchtest",
            "möchte",
            "möchten",
            "möchtet",
            "möchten"
          ],
          "note": "Höflichkeitsform (Konjunktiv II von mögen), keine eigene Infinitivform."
        }
      ],
      "parent": "aux-modal",
      "legacy": true
    },
    {
      "id": "separable",
      "label": "Trennbare Verben",
      "verbs": [
        {
          "infinitive": "abbiegen",
          "forms": [
            "biege ab",
            "biegst ab",
            "biegt ab",
            "biegen ab",
            "biegt ab",
            "biegen ab"
          ]
        },
        {
          "infinitive": "abfahren",
          "forms": [
            "fahre ab",
            "fährst ab",
            "fährt ab",
            "fahren ab",
            "fahrt ab",
            "fahren ab"
          ]
        },
        {
          "infinitive": "abholen",
          "forms": [
            "hole ab",
            "holst ab",
            "holt ab",
            "holen ab",
            "holt ab",
            "holen ab"
          ]
        },
        {
          "infinitive": "abschreiben",
          "forms": [
            "schreibe ab",
            "schreibst ab",
            "schreibt ab",
            "schreiben ab",
            "schreibt ab",
            "schreiben ab"
          ]
        },
        {
          "infinitive": "anfangen",
          "forms": [
            "fange an",
            "fängst an",
            "fängt an",
            "fangen an",
            "fangt an",
            "fangen an"
          ]
        },
        {
          "infinitive": "ankommen",
          "forms": [
            "komme an",
            "kommst an",
            "kommt an",
            "kommen an",
            "kommt an",
            "kommen an"
          ]
        },
        {
          "infinitive": "ankreuzen",
          "forms": [
            "kreuze an",
            "kreuzt an",
            "kreuzt an",
            "kreuzen an",
            "kreuzt an",
            "kreuzen an"
          ]
        },
        {
          "infinitive": "anrufen",
          "forms": [
            "rufe an",
            "rufst an",
            "ruft an",
            "rufen an",
            "ruft an",
            "rufen an"
          ]
        },
        {
          "infinitive": "ansehen",
          "forms": [
            "sehe an",
            "siehst an",
            "sieht an",
            "sehen an",
            "seht an",
            "sehen an"
          ]
        },
        {
          "infinitive": "aufhören",
          "forms": [
            "höre auf",
            "hörst auf",
            "hört auf",
            "hören auf",
            "hört auf",
            "hören auf"
          ]
        },
        {
          "infinitive": "aufmachen",
          "forms": [
            "mache auf",
            "machst auf",
            "macht auf",
            "machen auf",
            "macht auf",
            "machen auf"
          ]
        },
        {
          "infinitive": "aufräumen",
          "forms": [
            "räume auf",
            "räumst auf",
            "räumt auf",
            "räumen auf",
            "räumt auf",
            "räumen auf"
          ]
        },
        {
          "infinitive": "aufstehen",
          "forms": [
            "stehe auf",
            "stehst auf",
            "steht auf",
            "stehen auf",
            "steht auf",
            "stehen auf"
          ]
        },
        {
          "infinitive": "aufwachen",
          "forms": [
            "wache auf",
            "wachst auf",
            "wacht auf",
            "wachen auf",
            "wacht auf",
            "wachen auf"
          ]
        },
        {
          "infinitive": "ausfüllen",
          "forms": [
            "fülle aus",
            "füllst aus",
            "füllt aus",
            "füllen aus",
            "füllt aus",
            "füllen aus"
          ]
        },
        {
          "infinitive": "ausgehen",
          "forms": [
            "gehe aus",
            "gehst aus",
            "geht aus",
            "gehen aus",
            "geht aus",
            "gehen aus"
          ]
        },
        {
          "infinitive": "aussehen",
          "forms": [
            "sehe aus",
            "siehst aus",
            "sieht aus",
            "sehen aus",
            "seht aus",
            "sehen aus"
          ]
        },
        {
          "infinitive": "ausschalten",
          "forms": [
            "schalte aus",
            "schaltest aus",
            "schaltet aus",
            "schalten aus",
            "schaltet aus",
            "schalten aus"
          ]
        },
        {
          "infinitive": "aussteigen",
          "forms": [
            "steige aus",
            "steigst aus",
            "steigt aus",
            "steigen aus",
            "steigt aus",
            "steigen aus"
          ]
        },
        {
          "infinitive": "durchlesen",
          "forms": [
            "lese durch",
            "liest durch",
            "liest durch",
            "lesen durch",
            "lest durch",
            "lesen durch"
          ]
        },
        {
          "infinitive": "einkaufen",
          "forms": [
            "kaufe ein",
            "kaufst ein",
            "kauft ein",
            "kaufen ein",
            "kauft ein",
            "kaufen ein"
          ]
        },
        {
          "infinitive": "einladen",
          "forms": [
            "lade ein",
            "lädst ein",
            "lädt ein",
            "laden ein",
            "ladet ein",
            "laden ein"
          ]
        },
        {
          "infinitive": "einschalten",
          "forms": [
            "schalte ein",
            "schaltest ein",
            "schaltet ein",
            "schalten ein",
            "schaltet ein",
            "schalten ein"
          ]
        },
        {
          "infinitive": "einschlafen",
          "forms": [
            "schlafe ein",
            "schläfst ein",
            "schläft ein",
            "schlafen ein",
            "schlaft ein",
            "schlafen ein"
          ]
        },
        {
          "infinitive": "einsteigen",
          "forms": [
            "steige ein",
            "steigst ein",
            "steigt ein",
            "steigen ein",
            "steigt ein",
            "steigen ein"
          ]
        },
        {
          "infinitive": "fernsehen",
          "forms": [
            "sehe fern",
            "siehst fern",
            "sieht fern",
            "sehen fern",
            "seht fern",
            "sehen fern"
          ]
        },
        {
          "infinitive": "mitbringen",
          "forms": [
            "bringe mit",
            "bringst mit",
            "bringt mit",
            "bringen mit",
            "bringt mit",
            "bringen mit"
          ]
        },
        {
          "infinitive": "mitkommen",
          "forms": [
            "komme mit",
            "kommst mit",
            "kommt mit",
            "kommen mit",
            "kommt mit",
            "kommen mit"
          ]
        },
        {
          "infinitive": "mitnehmen",
          "forms": [
            "nehme mit",
            "nimmst mit",
            "nimmt mit",
            "nehmen mit",
            "nehmt mit",
            "nehmen mit"
          ]
        },
        {
          "infinitive": "nachfragen",
          "forms": [
            "frage nach",
            "fragst nach",
            "fragt nach",
            "fragen nach",
            "fragt nach",
            "fragen nach"
          ]
        },
        {
          "infinitive": "nachschauen",
          "forms": [
            "schaue nach",
            "schaust nach",
            "schaut nach",
            "schauen nach",
            "schaut nach",
            "schauen nach"
          ]
        },
        {
          "infinitive": "stattfinden",
          "forms": [
            "finde statt",
            "findest statt",
            "findet statt",
            "finden statt",
            "findet statt",
            "finden statt"
          ]
        },
        {
          "infinitive": "umsteigen",
          "forms": [
            "steige um",
            "steigst um",
            "steigt um",
            "steigen um",
            "steigt um",
            "steigen um"
          ]
        },
        {
          "infinitive": "vorbereiten",
          "forms": [
            "bereite vor",
            "bereitest vor",
            "bereitet vor",
            "bereiten vor",
            "bereitet vor",
            "bereiten vor"
          ]
        },
        {
          "infinitive": "vorlesen",
          "forms": [
            "lese vor",
            "liest vor",
            "liest vor",
            "lesen vor",
            "lest vor",
            "lesen vor"
          ]
        },
        {
          "infinitive": "weggehen",
          "forms": [
            "gehe weg",
            "gehst weg",
            "geht weg",
            "gehen weg",
            "geht weg",
            "gehen weg"
          ]
        },
        {
          "infinitive": "zuhören",
          "forms": [
            "höre zu",
            "hörst zu",
            "hört zu",
            "hören zu",
            "hört zu",
            "hören zu"
          ]
        },
        {
          "infinitive": "zumachen",
          "forms": [
            "mache zu",
            "machst zu",
            "macht zu",
            "machen zu",
            "macht zu",
            "machen zu"
          ]
        },
        {
          "infinitive": "zurückkommen",
          "forms": [
            "komme zurück",
            "kommst zurück",
            "kommt zurück",
            "kommen zurück",
            "kommt zurück",
            "kommen zurück"
          ]
        },
        {
          "infinitive": "zurückgeben",
          "forms": [
            "gebe zurück",
            "gibst zurück",
            "gibt zurück",
            "geben zurück",
            "gebt zurück",
            "geben zurück"
          ]
        },
        {
          "infinitive": "zurückbringen",
          "forms": [
            "bringe zurück",
            "bringst zurück",
            "bringt zurück",
            "bringen zurück",
            "bringt zurück",
            "bringen zurück"
          ]
        }
      ]
    },
    {
      "id": "reflexive",
      "label": "Reflexive Verben",
      "verbs": [
        {
          "infinitive": "sich ärgern",
          "forms": [
            "ärgere mich",
            "ärgerst dich",
            "ärgert sich",
            "ärgern uns",
            "ärgert euch",
            "ärgern sich"
          ]
        },
        {
          "infinitive": "sich beeilen",
          "forms": [
            "beeile mich",
            "beeilst dich",
            "beeilt sich",
            "beeilen uns",
            "beeilt euch",
            "beeilen sich"
          ]
        },
        {
          "infinitive": "sich bewegen",
          "forms": [
            "bewege mich",
            "bewegst dich",
            "bewegt sich",
            "bewegen uns",
            "bewegt euch",
            "bewegen sich"
          ]
        },
        {
          "infinitive": "sich entschuldigen",
          "forms": [
            "entschuldige mich",
            "entschuldigst dich",
            "entschuldigt sich",
            "entschuldigen uns",
            "entschuldigt euch",
            "entschuldigen sich"
          ]
        },
        {
          "infinitive": "sich erinnern",
          "forms": [
            "erinnere mich",
            "erinnerst dich",
            "erinnert sich",
            "erinnern uns",
            "erinnert euch",
            "erinnern sich"
          ]
        },
        {
          "infinitive": "sich freuen",
          "forms": [
            "freue mich",
            "freust dich",
            "freut sich",
            "freuen uns",
            "freut euch",
            "freuen sich"
          ]
        },
        {
          "infinitive": "sich fühlen",
          "forms": [
            "fühle mich",
            "fühlst dich",
            "fühlt sich",
            "fühlen uns",
            "fühlt euch",
            "fühlen sich"
          ]
        },
        {
          "infinitive": "sich interessieren",
          "forms": [
            "interessiere mich",
            "interessierst dich",
            "interessiert sich",
            "interessieren uns",
            "interessiert euch",
            "interessieren sich"
          ]
        },
        {
          "infinitive": "sich kämmen",
          "forms": [
            "kämme mich",
            "kämmst dich",
            "kämmt sich",
            "kämmen uns",
            "kämmt euch",
            "kämmen sich"
          ]
        },
        {
          "infinitive": "sich langweilen",
          "forms": [
            "langweile mich",
            "langweilst dich",
            "langweilt sich",
            "langweilen uns",
            "langweilt euch",
            "langweilen sich"
          ]
        },
        {
          "infinitive": "sich rasieren",
          "forms": [
            "rasiere mich",
            "rasierst dich",
            "rasiert sich",
            "rasieren uns",
            "rasiert euch",
            "rasieren sich"
          ]
        },
        {
          "infinitive": "sich setzen",
          "forms": [
            "setze mich",
            "setzt dich",
            "setzt sich",
            "setzen uns",
            "setzt euch",
            "setzen sich"
          ]
        },
        {
          "infinitive": "sich treffen",
          "forms": [
            "treffe mich",
            "triffst dich",
            "trifft sich",
            "treffen uns",
            "trefft euch",
            "treffen sich"
          ]
        },
        {
          "infinitive": "sich verabreden",
          "forms": [
            "verabrede mich",
            "verabredest dich",
            "verabredet sich",
            "verabreden uns",
            "verabredet euch",
            "verabreden sich"
          ]
        },
        {
          "infinitive": "sich verletzen",
          "forms": [
            "verletze mich",
            "verletzt dich",
            "verletzt sich",
            "verletzen uns",
            "verletzt euch",
            "verletzen sich"
          ]
        },
        {
          "infinitive": "sich waschen",
          "forms": [
            "wasche mich",
            "wäschst dich",
            "wäscht sich",
            "waschen uns",
            "wascht euch",
            "waschen sich"
          ]
        }
      ]
    },
    {
      "id": "reflexive-separable",
      "label": "Reflexive und trennbare Verben",
      "verbs": [
        {
          "infinitive": "sich abmelden",
          "forms": [
            "melde mich ab",
            "meldest dich ab",
            "meldet sich ab",
            "melden uns ab",
            "meldet euch ab",
            "melden sich ab"
          ]
        },
        {
          "infinitive": "sich anmelden",
          "forms": [
            "melde mich an",
            "meldest dich an",
            "meldet sich an",
            "melden uns an",
            "meldet euch an",
            "melden sich an"
          ]
        },
        {
          "infinitive": "sich anziehen",
          "forms": [
            "ziehe mich an",
            "ziehst dich an",
            "zieht sich an",
            "ziehen uns an",
            "zieht euch an",
            "ziehen sich an"
          ]
        },
        {
          "infinitive": "sich aufregen",
          "forms": [
            "rege mich auf",
            "regst dich auf",
            "regt sich auf",
            "regen uns auf",
            "regt euch auf",
            "regen sich auf"
          ]
        },
        {
          "infinitive": "sich ausruhen",
          "forms": [
            "ruhe mich aus",
            "ruhst dich aus",
            "ruht sich aus",
            "ruhen uns aus",
            "ruht euch aus",
            "ruhen sich aus"
          ]
        },
        {
          "infinitive": "sich ausziehen",
          "forms": [
            "ziehe mich aus",
            "ziehst dich aus",
            "zieht sich aus",
            "ziehen uns aus",
            "zieht euch aus",
            "ziehen sich aus"
          ]
        },
        {
          "infinitive": "sich hinsetzen",
          "forms": [
            "setze mich hin",
            "setzt dich hin",
            "setzt sich hin",
            "setzen uns hin",
            "setzt euch hin",
            "setzen sich hin"
          ]
        },
        {
          "infinitive": "sich umsehen",
          "forms": [
            "sehe mich um",
            "siehst dich um",
            "sieht sich um",
            "sehen uns um",
            "seht euch um",
            "sehen sich um"
          ]
        },
        {
          "infinitive": "sich umziehen",
          "forms": [
            "ziehe mich um",
            "ziehst dich um",
            "zieht sich um",
            "ziehen uns um",
            "zieht euch um",
            "ziehen sich um"
          ]
        },
        {
          "infinitive": "sich vorbereiten",
          "forms": [
            "bereite mich vor",
            "bereitest dich vor",
            "bereitet sich vor",
            "bereiten uns vor",
            "bereitet euch vor",
            "bereiten sich vor"
          ]
        },
        {
          "infinitive": "sich vorstellen",
          "forms": [
            "stelle mich vor",
            "stellst dich vor",
            "stellt sich vor",
            "stellen uns vor",
            "stellt euch vor",
            "stellen sich vor"
          ]
        }
      ]
    },
    {
      "id": "other",
      "label": "Sonstige unregelmäßige Verben",
      "verbs": [
        {
          "infinitive": "wissen",
          "forms": [
            "weiß",
            "weißt",
            "weiß",
            "wissen",
            "wisst",
            "wissen"
          ]
        },
        {
          "infinitive": "tun",
          "forms": [
            "tue",
            "tust",
            "tut",
            "tun",
            "tut",
            "tun"
          ]
        }
      ]
    }
  ]
};
// Imperativ: drei Anredeformen, mit zulässigen Varianten für die du-Form.
const DP_IMPERATIVE = {
  tense: 'Imperativ',
  persons: ['du', 'ihr', 'Sie'],
  groups: [
    ['imp-regular','Regelmäßige Imperativbildung', [
      ['machen','mach / mache','macht','machen Sie'],
      ['spielen','spiel / spiele','spielt','spielen Sie'],
      ['lernen','lern / lerne','lernt','lernen Sie'],
      ['kaufen','kauf / kaufe','kauft','kaufen Sie'],
      ['sagen','sag / sage','sagt','sagen Sie'],
      ['fragen','frag / frage','fragt','fragen Sie'],
      ['hören','hör / höre','hört','hören Sie'],
      ['zeigen','zeig / zeige','zeigt','zeigen Sie'],
      ['suchen','such / suche','sucht','suchen Sie'],
      ['wohnen','wohn / wohne','wohnt','wohnen Sie'],
      ['zahlen','zahl / zahle','zahlt','zahlen Sie'],
      ['bezahlen','bezahl / bezahle','bezahlt','bezahlen Sie'],
      ['besuchen','besuch / besuche','besucht','besuchen Sie'],
      ['holen','hol / hole','holt','holen Sie'],
      ['kochen','koch / koche','kocht','kochen Sie'],
      ['backen','back / backe','backt','backen Sie'],
      ['lachen','lach / lache','lacht','lachen Sie'],
      ['weinen','wein / weine','weint','weinen Sie'],
      ['tanzen','tanz / tanze','tanzt','tanzen Sie'],
      ['malen','mal / male','malt','malen Sie'],
      ['schreiben','schreib / schreibe','schreibt','schreiben Sie'],
      ['bleiben','bleib / bleibe','bleibt','bleiben Sie'],
      ['kommen','komm / komme','kommt','kommen Sie'],
      ['gehen','geh / gehe','geht','gehen Sie'],
      ['stehen','steh / stehe','steht','stehen Sie'],
      ['sitzen','sitz / sitze','sitzt','sitzen Sie'],
      ['trinken','trink / trinke','trinkt','trinken Sie'],
      ['schwimmen','schwimm / schwimme','schwimmt','schwimmen Sie'],
      ['singen','sing / singe','singt','singen Sie'],
      ['bringen','bring / bringe','bringt','bringen Sie'],
      ['probieren','probier / probiere','probiert','probieren Sie'],
      ['erklären','erklär / erkläre','erklärt','erklären Sie'],
      ['wiederholen','wiederhol / wiederhole','wiederholt','wiederholen Sie'],
      ['verstehen','versteh / verstehe','versteht','verstehen Sie'],
      ['schließen','schließ / schließe','schließt','schließen Sie'],
      ['putzen','putz / putze','putzt','putzen Sie'],
      ['üben','üb / übe','übt','üben Sie']
    ]],
    ['imp-e-ending','Imperativ mit Endung -e', [
      ['arbeiten','arbeite','arbeitet','arbeiten Sie'],
      ['warten','warte','wartet','warten Sie'],
      ['antworten','antworte','antwortet','antworten Sie'],
      ['öffnen','öffne','öffnet','öffnen Sie'],
      ['rechnen','rechne','rechnet','rechnen Sie'],
      ['zeichnen','zeichne','zeichnet','zeichnen Sie'],
      ['atmen','atme','atmet','atmen Sie'],
      ['reden','rede','redet','reden Sie'],
      ['baden','bade','badet','baden Sie'],
      ['bitten','bitte','bittet','bitten Sie'],
      ['finden','finde','findet','finden Sie'],
      ['melden','melde','meldet','melden Sie'],
      ['retten','rette','rettet','retten Sie'],
      ['basteln','bastle / bastele','bastelt','basteln Sie'],
      ['sammeln','sammle / sammele','sammelt','sammeln Sie'],
      ['lächeln','lächle / lächele','lächelt','lächeln Sie']
    ]],
    ['imp-e-i','Stammvokalwechsel e → i', [
      ['nehmen','nimm','nehmt','nehmen Sie'],
      ['geben','gib','gebt','geben Sie'],
      ['essen','iss','esst','essen Sie'],
      ['sprechen','sprich','sprecht','sprechen Sie'],
      ['helfen','hilf','helft','helfen Sie'],
      ['treffen','triff','trefft','treffen Sie'],
      ['werfen','wirf','werft','werfen Sie'],
      ['treten','tritt','tretet','treten Sie'],
      ['brechen','brich','brecht','brechen Sie'],
      ['vergessen','vergiss','vergesst','vergessen Sie'],
      ['messen','miss','messt','messen Sie']
    ]],
    ['imp-e-ie','Stammvokalwechsel e → ie', [
      ['lesen','lies','lest','lesen Sie'],
      ['sehen','sieh','seht','sehen Sie'],
      ['empfehlen','empfiehl','empfehlt','empfehlen Sie']
    ]],
    ['imp-no-umlaut','Verben ohne Umlaut im Imperativ', [
      ['fahren','fahr / fahre','fahrt','fahren Sie'],
      ['schlafen','schlaf / schlafe','schlaft','schlafen Sie'],
      ['laufen','lauf / laufe','lauft','laufen Sie'],
      ['tragen','trag / trage','tragt','tragen Sie'],
      ['waschen','wasch / wasche','wascht','waschen Sie'],
      ['fangen','fang / fange','fangt','fangen Sie'],
      ['halten','halt / halte','haltet','halten Sie'],
      ['lassen','lass / lasse','lasst','lassen Sie'],
      ['fallen','fall / falle','fallt','fallen Sie'],
      ['raten','rate','ratet','raten Sie'],
      ['schlagen','schlag / schlage','schlagt','schlagen Sie']
    ]],
    ['imp-special','Hilfsverben und Sonderformen', [
      ['sein','sei','seid','seien Sie'],
      ['haben','hab / habe','habt','haben Sie'],
      ['werden','werde','werdet','werden Sie'],
      ['tun','tu / tue','tut','tun Sie']
    ]],
    ['imp-separable','Trennbare Verben', [
      ['aufstehen','steh auf / stehe auf','steht auf','stehen Sie auf'],
      ['einkaufen','kauf ein / kaufe ein','kauft ein','kaufen Sie ein'],
      ['aufräumen','räum auf / räume auf','räumt auf','räumen Sie auf'],
      ['abholen','hol ab / hole ab','holt ab','holen Sie ab'],
      ['abbiegen','bieg ab / biege ab','biegt ab','biegen Sie ab'],
      ['anfangen','fang an / fange an','fangt an','fangen Sie an'],
      ['anrufen','ruf an / rufe an','ruft an','rufen Sie an'],
      ['ankommen','komm an / komme an','kommt an','kommen Sie an'],
      ['aufhören','hör auf / höre auf','hört auf','hören Sie auf'],
      ['aufmachen','mach auf / mache auf','macht auf','machen Sie auf'],
      ['zumachen','mach zu / mache zu','macht zu','machen Sie zu'],
      ['ausmachen','mach aus / mache aus','macht aus','machen Sie aus'],
      ['anmachen','mach an / mache an','macht an','machen Sie an'],
      ['einsteigen','steig ein / steige ein','steigt ein','steigen Sie ein'],
      ['aussteigen','steig aus / steige aus','steigt aus','steigen Sie aus'],
      ['umsteigen','steig um / steige um','steigt um','steigen Sie um'],
      ['mitkommen','komm mit / komme mit','kommt mit','kommen Sie mit'],
      ['mitbringen','bring mit / bringe mit','bringt mit','bringen Sie mit'],
      ['mitnehmen','nimm mit','nehmt mit','nehmen Sie mit'],
      ['abgeben','gib ab','gebt ab','geben Sie ab'],
      ['vorlesen','lies vor','lest vor','lesen Sie vor'],
      ['zuhören','hör zu / höre zu','hört zu','hören Sie zu'],
      ['nachsprechen','sprich nach','sprecht nach','sprechen Sie nach'],
      ['abschreiben','schreib ab / schreibe ab','schreibt ab','schreiben Sie ab'],
      ['aufschreiben','schreib auf / schreibe auf','schreibt auf','schreiben Sie auf'],
      ['fernsehen','sieh fern','seht fern','sehen Sie fern'],
      ['einpacken','pack ein / packe ein','packt ein','packen Sie ein'],
      ['auspacken','pack aus / packe aus','packt aus','packen Sie aus']
    ]],
    ['imp-reflexive','Reflexive Verben', [
      ['sich setzen','setz dich / setze dich','setzt euch','setzen Sie sich'],
      ['sich beeilen','beeil dich / beeile dich','beeilt euch','beeilen Sie sich'],
      ['sich waschen','wasch dich / wasche dich','wascht euch','waschen Sie sich'],
      ['sich duschen','dusch dich / dusche dich','duscht euch','duschen Sie sich'],
      ['sich kämmen','kämm dich / kämme dich','kämmt euch','kämmen Sie sich'],
      ['sich freuen','freu dich / freue dich','freut euch','freuen Sie sich'],
      ['sich entschuldigen','entschuldige dich','entschuldigt euch','entschuldigen Sie sich'],
      ['sich bedanken','bedank dich / bedanke dich','bedankt euch','bedanken Sie sich'],
      ['sich beruhigen','beruhige dich','beruhigt euch','beruhigen Sie sich'],
      ['sich konzentrieren','konzentrier dich / konzentriere dich','konzentriert euch','konzentrieren Sie sich'],
      ['sich erinnern','erinnere dich','erinnert euch','erinnern Sie sich'],
      ['sich bewegen','beweg dich / bewege dich','bewegt euch','bewegen Sie sich'],
      ['sich melden','melde dich','meldet euch','melden Sie sich'],
      ['sich treffen','triff dich','trefft euch','treffen Sie sich']
    ]],
    ['imp-reflexive-separable','Reflexive und trennbare Verben', [
      ['sich anziehen','zieh dich an / ziehe dich an','zieht euch an','ziehen Sie sich an'],
      ['sich ausziehen','zieh dich aus / ziehe dich aus','zieht euch aus','ziehen Sie sich aus'],
      ['sich umziehen','zieh dich um / ziehe dich um','zieht euch um','ziehen Sie sich um'],
      ['sich ausruhen','ruh dich aus / ruhe dich aus','ruht euch aus','ruhen Sie sich aus'],
      ['sich anmelden','melde dich an','meldet euch an','melden Sie sich an'],
      ['sich abmelden','melde dich ab','meldet euch ab','melden Sie sich ab'],
      ['sich vorstellen','stell dich vor / stelle dich vor','stellt euch vor','stellen Sie sich vor'],
      ['sich hinsetzen','setz dich hin / setze dich hin','setzt euch hin','setzen Sie sich hin'],
      ['sich umdrehen','dreh dich um / drehe dich um','dreht euch um','drehen Sie sich um'],
      ['sich vorbereiten','bereite dich vor','bereitet euch vor','bereiten Sie sich vor']
    ]]
  ].map(([id,label,rows])=>({id,label,tense:'Imperativ',verbs:rows.map(([infinitive,...forms])=>({infinitive,forms}))}))
};
const DP_GRAMMAR_GROUPS=[...DP_PRESENT.groups,...DP_IMPERATIVE.groups,{id:'imp-all',label:'Alle Verben',tense:'Imperativ',children:DP_IMPERATIVE.groups.map(g=>g.id),hideChildren:true}];
const dpGrammarPersons=tense=>tense==='Imperativ'?DP_IMPERATIVE.persons:DP_PRESENT.persons;
const dpGrammarForm=(v,i,tense)=>tense==='Imperativ'?v.forms[i].split(' / ').map(f=>f[0].toUpperCase()+f.slice(1)+'!').join(' / '):v.forms[i];
const dpGrammarSpeech=(v,i,tense)=>v.forms[i].split(' / ').map(f=>tense==='Imperativ'?f:['ich','du','er','wir','ihr','sie'][i]+' '+f).join(' oder ');
function dpGrammarAnswer(v,i,answer,tense){
  const imperative=tense==='Imperativ',person=dpGrammarPersons(tense)[i];
  const norm=s=>{let a=String(s??'').normalize('NFC').trim().replace(/\s+/g,' ');if(imperative)a=a.replace(/[!.]+$/,'').trim();return a.toLowerCase()};
  return v.forms[i].split(' / ').flatMap(f=>imperative?[f]:[f,person+' '+f,...person.split('/').map(p=>p+' '+f)]).some(f=>norm(f)===norm(answer));
}
