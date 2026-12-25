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
