// AUTO-GENERATED via SciPy L-BFGS-B Converged MLE (`python3 python/fit_grid_model.py`).
// Exact formula parity between Python held-out calibration and browser win-probability model.
export const GRID_EMPIRICAL_MODEL = {
  "source": "Official Cloud9 x JetBrains GRID Dataset (stl-hackathon-2026-grid-starter)",
  "ddragonVersion": "16.24.1",
  "totalProGames": 1697,
  "trainGames": 1319,
  "blueSideBias": 0.16213,
  "optimizerDiagnostics": {
    "optimizer": "SciPy L-BFGS-B",
    "converged": true,
    "iterations": 39,
    "penalizedNll": 1044.0343,
    "maxAbsGrad": 4.9e-07,
    "l2Team": 10.0,
    "l2Champ": 24.0
  },
  "heldOutCalibration": {
    "splitType": "Strict Chronological Series-Clustered 80/20 (Zero Leakage)",
    "testGames": 378,
    "brierScore": 0.2409,
    "baselineBrier": 0.25,
    "logLoss": 0.6745,
    "baselineLogLoss": 0.6931,
    "accuracy": 0.5899,
    "reliabilityBins": [
      {
        "bin": "0-20%",
        "count": 2,
        "meanPred": 0.1895,
        "empiricalWinRate": 0.0
      },
      {
        "bin": "20-40%",
        "count": 90,
        "meanPred": 0.3282,
        "empiricalWinRate": 0.4556
      },
      {
        "bin": "40-60%",
        "count": 145,
        "meanPred": 0.5016,
        "empiricalWinRate": 0.5241
      },
      {
        "bin": "60-80%",
        "count": 138,
        "meanPred": 0.6747,
        "empiricalWinRate": 0.6667
      },
      {
        "bin": "80-100%",
        "count": 3,
        "meanPred": 0.8312,
        "empiricalWinRate": 1.0
      }
    ],
    "ablationTable": [
      {
        "model": "50/50 Coin Flip",
        "brier": 0.25,
        "logLoss": 0.6931,
        "accuracy": 0.5
      },
      {
        "model": "Blue-Side Bias Only",
        "brier": 0.2482,
        "logLoss": 0.6896,
        "accuracy": 0.5608
      },
      {
        "model": "Team Strength + Side",
        "brier": 0.2405,
        "logLoss": 0.6739,
        "accuracy": 0.5794
      },
      {
        "model": "Full Draft (Team + Side + 154 Champs)",
        "brier": 0.2409,
        "logLoss": 0.6745,
        "accuracy": 0.5899
      }
    ]
  },
  "holdoutParityFixture": [
    {
      "gameId": "27d2d4ed-ee1e-4e22-9922-af1ddb0e4a9a",
      "blueTeamId": "grid_48007",
      "redTeamId": "grid_47376",
      "bluePicks": [
        "pantheon",
        "kai_sa",
        "k_sante",
        "galio",
        "nautilus"
      ],
      "redPicks": [
        "yunara",
        "orianna",
        "rumble",
        "poppy",
        "alistar"
      ],
      "pyBlueWinProb": 0.224359
    },
    {
      "gameId": "6c529515-06cd-48f6-88d0-684b9b398a59",
      "blueTeamId": "grid_353",
      "redTeamId": "grid_53168",
      "bluePicks": [
        "ryze",
        "yone",
        "vi",
        "yunara",
        "taric"
      ],
      "redPicks": [
        "azir",
        "corki",
        "jarvan_iv",
        "rumble",
        "rakan"
      ],
      "pyBlueWinProb": 0.436153
    },
    {
      "gameId": "dd83f874-c107-4021-b1ad-74414127dbd4",
      "blueTeamId": "grid_54398",
      "redTeamId": "grid_55749",
      "bluePicks": [
        "aurelion_sol",
        "caitlyn",
        "k_sante",
        "karma",
        "pantheon"
      ],
      "redPicks": [
        "ryze",
        "xin_zhao",
        "jhin",
        "rumble",
        "bard"
      ],
      "pyBlueWinProb": 0.547554
    },
    {
      "gameId": "06f82b7d-5f8e-4ca6-83a3-d2d8d0cdfdba",
      "blueTeamId": "grid_47380",
      "redTeamId": "grid_47370",
      "bluePicks": [
        "alistar",
        "azir",
        "xin_zhao",
        "k_sante",
        "sivir"
      ],
      "redPicks": [
        "yone",
        "vi",
        "rumble",
        "corki",
        "bard"
      ],
      "pyBlueWinProb": 0.695344
    },
    {
      "gameId": "b4c54849-bb85-4991-85fe-c5b1b1875ab1",
      "blueTeamId": "grid_53165",
      "redTeamId": "grid_52661",
      "bluePicks": [
        "alistar",
        "jayce",
        "rumble",
        "varus",
        "galio"
      ],
      "redPicks": [
        "orianna",
        "sivir",
        "rakan",
        "nocturne",
        "k_sante"
      ],
      "pyBlueWinProb": 0.74212
    }
  ],
  "historicalCloud9Bo5": {
    "seriesId": "2796218",
    "date": "2025-06-07",
    "patch": "15.11",
    "teamA": "FlyQuest",
    "teamB": "Cloud9 Kia",
    "games": [
      {
        "gameNumber": 1,
        "blueTeamId": "grid_340",
        "blueTeamName": "FlyQuest",
        "redTeamId": "grid_47351",
        "redTeamName": "Cloud9 Kia",
        "bluePicks": [
          "alistar",
          "xin_zhao",
          "varus",
          "cho_gath",
          "cassiopeia"
        ],
        "redPicks": [
          "rell",
          "senna",
          "pantheon",
          "yorick",
          "ryze"
        ],
        "winnerSide": "BLUE"
      },
      {
        "gameNumber": 2,
        "blueTeamId": "grid_47351",
        "blueTeamName": "Cloud9 Kia",
        "redTeamId": "grid_340",
        "redTeamName": "FlyQuest",
        "bluePicks": [
          "milio",
          "lucian",
          "maokai",
          "gwen",
          "corki"
        ],
        "redPicks": [
          "renata_glasc",
          "wukong",
          "kalista",
          "sett",
          "annie"
        ],
        "winnerSide": "RED"
      },
      {
        "gameNumber": 3,
        "blueTeamId": "grid_47351",
        "blueTeamName": "Cloud9 Kia",
        "redTeamId": "grid_340",
        "redTeamName": "FlyQuest",
        "bluePicks": [
          "nautilus",
          "kai_sa",
          "trundle",
          "renekton",
          "azir"
        ],
        "redPicks": [
          "bard",
          "poppy",
          "ezreal",
          "nidalee",
          "taliyah"
        ],
        "winnerSide": "BLUE"
      },
      {
        "gameNumber": 4,
        "blueTeamId": "grid_340",
        "blueTeamName": "FlyQuest",
        "redTeamId": "grid_47351",
        "redTeamName": "Cloud9 Kia",
        "bluePicks": [
          "braum",
          "naafiri",
          "kog_maw",
          "shen",
          "viktor"
        ],
        "redPicks": [
          "rakan",
          "sivir",
          "skarner",
          "ambessa",
          "sylas"
        ],
        "winnerSide": "RED"
      },
      {
        "gameNumber": 5,
        "blueTeamId": "grid_340",
        "blueTeamName": "FlyQuest",
        "redTeamId": "grid_47351",
        "redTeamName": "Cloud9 Kia",
        "bluePicks": [
          "leona",
          "lee_sin",
          "ziggs",
          "gragas",
          "tristana"
        ],
        "redPicks": [
          "lulu",
          "zeri",
          "sejuani",
          "gnar",
          "akali"
        ],
        "winnerSide": "BLUE"
      }
    ]
  },
  "cloud9ScoutingBrief": {
    "matchup": "Cloud9 Kia vs FlyQuest",
    "seriesId": "2796218",
    "cutoffDate": "2025-06-07",
    "opponentName": "FlyQuest",
    "opponentGame1Total": 18,
    "opponentTotalPriorGames": 32,
    "c9TotalPriorGames": 30,
    "topGame1Threats": [
      {
        "champId": "varus",
        "picks": 8,
        "total": 18
      },
      {
        "champId": "xin_zhao",
        "picks": 6,
        "total": 18
      },
      {
        "champId": "corki",
        "picks": 5,
        "total": 18
      },
      {
        "champId": "azir",
        "picks": 5,
        "total": 18
      },
      {
        "champId": "cassiopeia",
        "picks": 4,
        "total": 18
      }
    ],
    "c9PriorPickCounts": {
      "renekton": 4,
      "wukong": 3,
      "aurora": 4,
      "ashe": 1,
      "braum": 3,
      "gnar": 6,
      "sejuani": 7,
      "yone": 4,
      "ziggs": 3,
      "leona": 3,
      "jayce": 2,
      "vi": 8,
      "azir": 6,
      "ezreal": 7,
      "rumble": 2,
      "jhin": 2,
      "alistar": 9,
      "camille": 2,
      "taliyah": 5,
      "bard": 2,
      "varus": 3,
      "k_sante": 1,
      "zyra": 1,
      "hwei": 2,
      "corki": 7,
      "rell": 2,
      "ambessa": 6,
      "xayah": 1,
      "poppy": 4,
      "kalista": 1,
      "pantheon": 1,
      "xin_zhao": 2,
      "kai_sa": 2,
      "rakan": 4,
      "aatrox": 1,
      "ahri": 2,
      "gwen": 4,
      "lee_sin": 1,
      "ryze": 1,
      "sylas": 1,
      "tristana": 2,
      "naafiri": 2,
      "viktor": 1,
      "miss_fortune": 2,
      "lillia": 2,
      "sivir": 1,
      "skarner": 2,
      "galio": 1,
      "nautilus": 2,
      "milio": 1,
      "lucian": 1,
      "ornn": 1,
      "senna": 1,
      "maokai": 1
    },
    "oppPriorPickCounts": {
      "urgot": 2,
      "ivern": 3,
      "cassiopeia": 4,
      "ashe": 2,
      "rell": 4,
      "ambessa": 2,
      "sejuani": 6,
      "azir": 6,
      "jhin": 4,
      "neeko": 6,
      "k_sante": 3,
      "zyra": 2,
      "corki": 6,
      "galio": 3,
      "maokai": 1,
      "smolder": 1,
      "kai_sa": 2,
      "rakan": 3,
      "viktor": 3,
      "nautilus": 3,
      "swain": 1,
      "xin_zhao": 7,
      "hwei": 2,
      "varus": 8,
      "poppy": 1,
      "garen": 2,
      "lillia": 2,
      "yone": 3,
      "ezreal": 3,
      "leona": 2,
      "vi": 3,
      "volibear": 2,
      "mel": 1,
      "pyke": 1,
      "braum": 2,
      "sion": 3,
      "pantheon": 4,
      "orianna": 2,
      "bard": 1,
      "vladimir": 1,
      "ryze": 1,
      "yorick": 2,
      "taliyah": 3,
      "aatrox": 1,
      "caitlyn": 1,
      "miss_fortune": 1,
      "rumble": 3,
      "skarner": 2,
      "alistar": 5,
      "lucian": 2,
      "sylas": 2,
      "kalista": 1,
      "renata_glasc": 1,
      "gragas": 1,
      "renekton": 4,
      "xayah": 1,
      "nidalee": 2,
      "janna": 1,
      "nocturne": 1,
      "jinx": 1,
      "sivir": 1,
      "naafiri": 1,
      "annie": 1,
      "ornn": 1,
      "senna": 1,
      "mordekaiser": 1,
      "nami": 1
    }
  },
  "champions": [
    {
      "id": "xin_zhao",
      "name": "Xin Zhao",
      "ddKey": "XinZhao",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.00398,
      "gamesPlayed": 487,
      "winRate": 0.5031
    },
    {
      "id": "rumble",
      "name": "Rumble",
      "ddKey": "Rumble",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.10607,
      "gamesPlayed": 467,
      "winRate": 0.5353
    },
    {
      "id": "ezreal",
      "name": "Ezreal",
      "ddKey": "Ezreal",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.04048,
      "gamesPlayed": 413,
      "winRate": 0.5012
    },
    {
      "id": "corki",
      "name": "Corki",
      "ddKey": "Corki",
      "roles": [
        "ADC",
        "MID"
      ],
      "flex": true,
      "theta": -0.23291,
      "gamesPlayed": 403,
      "winRate": 0.4293
    },
    {
      "id": "azir",
      "name": "Azir",
      "ddKey": "Azir",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.03083,
      "gamesPlayed": 394,
      "winRate": 0.4797
    },
    {
      "id": "alistar",
      "name": "Alistar",
      "ddKey": "Alistar",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.07075,
      "gamesPlayed": 384,
      "winRate": 0.5365
    },
    {
      "id": "rell",
      "name": "Rell",
      "ddKey": "Rell",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.0134,
      "gamesPlayed": 380,
      "winRate": 0.4947
    },
    {
      "id": "rakan",
      "name": "Rakan",
      "ddKey": "Rakan",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.12289,
      "gamesPlayed": 378,
      "winRate": 0.5476
    },
    {
      "id": "ambessa",
      "name": "Ambessa",
      "ddKey": "Ambessa",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.01479,
      "gamesPlayed": 370,
      "winRate": 0.4838
    },
    {
      "id": "taliyah",
      "name": "Taliyah",
      "ddKey": "Taliyah",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.21401,
      "gamesPlayed": 368,
      "winRate": 0.5679
    },
    {
      "id": "varus",
      "name": "Varus",
      "ddKey": "Varus",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.07905,
      "gamesPlayed": 350,
      "winRate": 0.5343
    },
    {
      "id": "vi",
      "name": "Vi",
      "ddKey": "Vi",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.06523,
      "gamesPlayed": 344,
      "winRate": 0.4855
    },
    {
      "id": "wukong",
      "name": "Wukong",
      "ddKey": "MonkeyKing",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.07749,
      "gamesPlayed": 334,
      "winRate": 0.524
    },
    {
      "id": "nautilus",
      "name": "Nautilus",
      "ddKey": "Nautilus",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.10779,
      "gamesPlayed": 308,
      "winRate": 0.4416
    },
    {
      "id": "ryze",
      "name": "Ryze",
      "ddKey": "Ryze",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.04969,
      "gamesPlayed": 308,
      "winRate": 0.4968
    },
    {
      "id": "k_sante",
      "name": "K'Sante",
      "ddKey": "KSante",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": -0.17708,
      "gamesPlayed": 304,
      "winRate": 0.4441
    },
    {
      "id": "pantheon",
      "name": "Pantheon",
      "ddKey": "Pantheon",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.10382,
      "gamesPlayed": 297,
      "winRate": 0.4882
    },
    {
      "id": "sion",
      "name": "Sion",
      "ddKey": "Sion",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": -0.04817,
      "gamesPlayed": 295,
      "winRate": 0.4814
    },
    {
      "id": "aurora",
      "name": "Aurora",
      "ddKey": "Aurora",
      "roles": [
        "MID",
        "TOP"
      ],
      "flex": true,
      "theta": 0.02335,
      "gamesPlayed": 283,
      "winRate": 0.4982
    },
    {
      "id": "kai_sa",
      "name": "Kai'Sa",
      "ddKey": "Kaisa",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.06067,
      "gamesPlayed": 282,
      "winRate": 0.5284
    },
    {
      "id": "sejuani",
      "name": "Sejuani",
      "ddKey": "Sejuani",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.01783,
      "gamesPlayed": 279,
      "winRate": 0.4803
    },
    {
      "id": "jayce",
      "name": "Jayce",
      "ddKey": "Jayce",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": -0.18177,
      "gamesPlayed": 272,
      "winRate": 0.4485
    },
    {
      "id": "ahri",
      "name": "Ahri",
      "ddKey": "Ahri",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.10767,
      "gamesPlayed": 265,
      "winRate": 0.4528
    },
    {
      "id": "jhin",
      "name": "Jhin",
      "ddKey": "Jhin",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": -0.23227,
      "gamesPlayed": 264,
      "winRate": 0.4356
    },
    {
      "id": "neeko",
      "name": "Neeko",
      "ddKey": "Neeko",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.06594,
      "gamesPlayed": 264,
      "winRate": 0.5341
    },
    {
      "id": "viktor",
      "name": "Viktor",
      "ddKey": "Viktor",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.16528,
      "gamesPlayed": 262,
      "winRate": 0.4466
    },
    {
      "id": "orianna",
      "name": "Orianna",
      "ddKey": "Orianna",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.07642,
      "gamesPlayed": 248,
      "winRate": 0.5282
    },
    {
      "id": "renekton",
      "name": "Renekton",
      "ddKey": "Renekton",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.08584,
      "gamesPlayed": 232,
      "winRate": 0.5431
    },
    {
      "id": "leona",
      "name": "Leona",
      "ddKey": "Leona",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.17293,
      "gamesPlayed": 227,
      "winRate": 0.4361
    },
    {
      "id": "gwen",
      "name": "Gwen",
      "ddKey": "Gwen",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": -0.07177,
      "gamesPlayed": 223,
      "winRate": 0.4888
    },
    {
      "id": "braum",
      "name": "Braum",
      "ddKey": "Braum",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.06378,
      "gamesPlayed": 221,
      "winRate": 0.4796
    },
    {
      "id": "yone",
      "name": "Yone",
      "ddKey": "Yone",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.08754,
      "gamesPlayed": 217,
      "winRate": 0.5622
    },
    {
      "id": "poppy",
      "name": "Poppy",
      "ddKey": "Poppy",
      "roles": [
        "SUP",
        "JGL"
      ],
      "flex": true,
      "theta": 0.13899,
      "gamesPlayed": 216,
      "winRate": 0.5694
    },
    {
      "id": "skarner",
      "name": "Skarner",
      "ddKey": "Skarner",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.13114,
      "gamesPlayed": 214,
      "winRate": 0.4579
    },
    {
      "id": "galio",
      "name": "Galio",
      "ddKey": "Galio",
      "roles": [
        "MID",
        "TOP"
      ],
      "flex": true,
      "theta": -0.15366,
      "gamesPlayed": 206,
      "winRate": 0.466
    },
    {
      "id": "jarvan_iv",
      "name": "Jarvan IV",
      "ddKey": "JarvanIV",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.0102,
      "gamesPlayed": 206,
      "winRate": 0.5049
    },
    {
      "id": "gnar",
      "name": "Gnar",
      "ddKey": "Gnar",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.09629,
      "gamesPlayed": 205,
      "winRate": 0.5366
    },
    {
      "id": "bard",
      "name": "Bard",
      "ddKey": "Bard",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.02405,
      "gamesPlayed": 203,
      "winRate": 0.4828
    },
    {
      "id": "lucian",
      "name": "Lucian",
      "ddKey": "Lucian",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": -0.08403,
      "gamesPlayed": 200,
      "winRate": 0.45
    },
    {
      "id": "miss_fortune",
      "name": "Miss Fortune",
      "ddKey": "MissFortune",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": -0.06592,
      "gamesPlayed": 198,
      "winRate": 0.4747
    },
    {
      "id": "ashe",
      "name": "Ashe",
      "ddKey": "Ashe",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.13142,
      "gamesPlayed": 187,
      "winRate": 0.5561
    },
    {
      "id": "xayah",
      "name": "Xayah",
      "ddKey": "Xayah",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.08774,
      "gamesPlayed": 180,
      "winRate": 0.5667
    },
    {
      "id": "yunara",
      "name": "Yunara",
      "ddKey": "Yunara",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.02401,
      "gamesPlayed": 175,
      "winRate": 0.52
    },
    {
      "id": "annie",
      "name": "Annie",
      "ddKey": "Annie",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.01655,
      "gamesPlayed": 165,
      "winRate": 0.503
    },
    {
      "id": "maokai",
      "name": "Maokai",
      "ddKey": "Maokai",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.14513,
      "gamesPlayed": 161,
      "winRate": 0.5652
    },
    {
      "id": "jax",
      "name": "Jax",
      "ddKey": "Jax",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.08968,
      "gamesPlayed": 158,
      "winRate": 0.538
    },
    {
      "id": "aatrox",
      "name": "Aatrox",
      "ddKey": "Aatrox",
      "roles": [
        "TOP",
        "JGL"
      ],
      "flex": true,
      "theta": -0.01225,
      "gamesPlayed": 157,
      "winRate": 0.4904
    },
    {
      "id": "sivir",
      "name": "Sivir",
      "ddKey": "Sivir",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.10527,
      "gamesPlayed": 156,
      "winRate": 0.5513
    },
    {
      "id": "trundle",
      "name": "Trundle",
      "ddKey": "Trundle",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.01526,
      "gamesPlayed": 151,
      "winRate": 0.457
    },
    {
      "id": "nocturne",
      "name": "Nocturne",
      "ddKey": "Nocturne",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.13426,
      "gamesPlayed": 149,
      "winRate": 0.4497
    },
    {
      "id": "naafiri",
      "name": "Naafiri",
      "ddKey": "Naafiri",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.10514,
      "gamesPlayed": 147,
      "winRate": 0.517
    },
    {
      "id": "sylas",
      "name": "Sylas",
      "ddKey": "Sylas",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.00386,
      "gamesPlayed": 141,
      "winRate": 0.5177
    },
    {
      "id": "lulu",
      "name": "Lulu",
      "ddKey": "Lulu",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.09127,
      "gamesPlayed": 138,
      "winRate": 0.4855
    },
    {
      "id": "karma",
      "name": "Karma",
      "ddKey": "Karma",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.0691,
      "gamesPlayed": 135,
      "winRate": 0.4667
    },
    {
      "id": "nami",
      "name": "Nami",
      "ddKey": "Nami",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.08623,
      "gamesPlayed": 124,
      "winRate": 0.5
    },
    {
      "id": "kalista",
      "name": "Kalista",
      "ddKey": "Kalista",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.09175,
      "gamesPlayed": 120,
      "winRate": 0.5667
    },
    {
      "id": "renata_glasc",
      "name": "Renata Glasc",
      "ddKey": "Renata",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.05416,
      "gamesPlayed": 119,
      "winRate": 0.5042
    },
    {
      "id": "caitlyn",
      "name": "Caitlyn",
      "ddKey": "Caitlyn",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.14848,
      "gamesPlayed": 116,
      "winRate": 0.5776
    },
    {
      "id": "akali",
      "name": "Akali",
      "ddKey": "Akali",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.10944,
      "gamesPlayed": 115,
      "winRate": 0.4348
    },
    {
      "id": "ornn",
      "name": "Ornn",
      "ddKey": "Ornn",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.09097,
      "gamesPlayed": 100,
      "winRate": 0.54
    },
    {
      "id": "zeri",
      "name": "Zeri",
      "ddKey": "Zeri",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": -0.07373,
      "gamesPlayed": 98,
      "winRate": 0.4388
    },
    {
      "id": "yorick",
      "name": "Yorick",
      "ddKey": "Yorick",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": -0.14436,
      "gamesPlayed": 97,
      "winRate": 0.4021
    },
    {
      "id": "seraphine",
      "name": "Seraphine",
      "ddKey": "Seraphine",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.02869,
      "gamesPlayed": 91,
      "winRate": 0.5604
    },
    {
      "id": "senna",
      "name": "Senna",
      "ddKey": "Senna",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.06289,
      "gamesPlayed": 91,
      "winRate": 0.5495
    },
    {
      "id": "ziggs",
      "name": "Ziggs",
      "ddKey": "Ziggs",
      "roles": [
        "ADC",
        "MID"
      ],
      "flex": true,
      "theta": 0.10914,
      "gamesPlayed": 84,
      "winRate": 0.5595
    },
    {
      "id": "nidalee",
      "name": "Nidalee",
      "ddKey": "Nidalee",
      "roles": [
        "JGL",
        "TOP"
      ],
      "flex": true,
      "theta": 0.05543,
      "gamesPlayed": 78,
      "winRate": 0.5769
    },
    {
      "id": "cassiopeia",
      "name": "Cassiopeia",
      "ddKey": "Cassiopeia",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.02336,
      "gamesPlayed": 77,
      "winRate": 0.4935
    },
    {
      "id": "lee_sin",
      "name": "Lee Sin",
      "ddKey": "LeeSin",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.02569,
      "gamesPlayed": 69,
      "winRate": 0.5072
    },
    {
      "id": "aphelios",
      "name": "Aphelios",
      "ddKey": "Aphelios",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": -0.082,
      "gamesPlayed": 67,
      "winRate": 0.4328
    },
    {
      "id": "gragas",
      "name": "Gragas",
      "ddKey": "Gragas",
      "roles": [
        "TOP",
        "SUP"
      ],
      "flex": true,
      "theta": -0.01881,
      "gamesPlayed": 63,
      "winRate": 0.4921
    },
    {
      "id": "lillia",
      "name": "Lillia",
      "ddKey": "Lillia",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.07685,
      "gamesPlayed": 63,
      "winRate": 0.5397
    },
    {
      "id": "anivia",
      "name": "Anivia",
      "ddKey": "Anivia",
      "roles": [
        "MID",
        "TOP"
      ],
      "flex": true,
      "theta": 0.12255,
      "gamesPlayed": 62,
      "winRate": 0.5323
    },
    {
      "id": "camille",
      "name": "Camille",
      "ddKey": "Camille",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.11746,
      "gamesPlayed": 61,
      "winRate": 0.6066
    },
    {
      "id": "hwei",
      "name": "Hwei",
      "ddKey": "Hwei",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.10307,
      "gamesPlayed": 58,
      "winRate": 0.4655
    },
    {
      "id": "viego",
      "name": "Viego",
      "ddKey": "Viego",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.15497,
      "gamesPlayed": 57,
      "winRate": 0.4211
    },
    {
      "id": "zyra",
      "name": "Zyra",
      "ddKey": "Zyra",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.03419,
      "gamesPlayed": 56,
      "winRate": 0.4643
    },
    {
      "id": "jinx",
      "name": "Jinx",
      "ddKey": "Jinx",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.02689,
      "gamesPlayed": 56,
      "winRate": 0.4821
    },
    {
      "id": "milio",
      "name": "Milio",
      "ddKey": "Milio",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.05267,
      "gamesPlayed": 55,
      "winRate": 0.4
    },
    {
      "id": "elise",
      "name": "Elise",
      "ddKey": "Elise",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.02917,
      "gamesPlayed": 53,
      "winRate": 0.4906
    },
    {
      "id": "tristana",
      "name": "Tristana",
      "ddKey": "Tristana",
      "roles": [
        "MID",
        "ADC"
      ],
      "flex": true,
      "theta": 0.04607,
      "gamesPlayed": 51,
      "winRate": 0.5098
    },
    {
      "id": "dr_mundo",
      "name": "Dr. Mundo",
      "ddKey": "DrMundo",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.05928,
      "gamesPlayed": 48,
      "winRate": 0.5208
    },
    {
      "id": "smolder",
      "name": "Smolder",
      "ddKey": "Smolder",
      "roles": [
        "ADC",
        "MID"
      ],
      "flex": true,
      "theta": -0.18252,
      "gamesPlayed": 46,
      "winRate": 0.3696
    },
    {
      "id": "syndra",
      "name": "Syndra",
      "ddKey": "Syndra",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.01074,
      "gamesPlayed": 42,
      "winRate": 0.5238
    },
    {
      "id": "shen",
      "name": "Shen",
      "ddKey": "Shen",
      "roles": [
        "SUP",
        "TOP"
      ],
      "flex": true,
      "theta": 0.11212,
      "gamesPlayed": 41,
      "winRate": 0.561
    },
    {
      "id": "twisted_fate",
      "name": "Twisted Fate",
      "ddKey": "TwistedFate",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.03806,
      "gamesPlayed": 40,
      "winRate": 0.475
    },
    {
      "id": "cho_gath",
      "name": "Cho'Gath",
      "ddKey": "Chogath",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.05897,
      "gamesPlayed": 38,
      "winRate": 0.5263
    },
    {
      "id": "ivern",
      "name": "Ivern",
      "ddKey": "Ivern",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.06583,
      "gamesPlayed": 34,
      "winRate": 0.5588
    },
    {
      "id": "blitzcrank",
      "name": "Blitzcrank",
      "ddKey": "Blitzcrank",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.00406,
      "gamesPlayed": 32,
      "winRate": 0.5312
    },
    {
      "id": "zaahen",
      "name": "Zaahen",
      "ddKey": "Zaahen",
      "roles": [
        "TOP",
        "JGL"
      ],
      "flex": true,
      "theta": 0.0558,
      "gamesPlayed": 32,
      "winRate": 0.5312
    },
    {
      "id": "olaf",
      "name": "Olaf",
      "ddKey": "Olaf",
      "roles": [
        "TOP",
        "JGL"
      ],
      "flex": true,
      "theta": 0.03926,
      "gamesPlayed": 31,
      "winRate": 0.5161
    },
    {
      "id": "leblanc",
      "name": "LeBlanc",
      "ddKey": "Leblanc",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.06115,
      "gamesPlayed": 30,
      "winRate": 0.4667
    },
    {
      "id": "mel",
      "name": "Mel",
      "ddKey": "Mel",
      "roles": [
        "MID",
        "ADC"
      ],
      "flex": true,
      "theta": -0.18732,
      "gamesPlayed": 24,
      "winRate": 0.2083
    },
    {
      "id": "kennen",
      "name": "Kennen",
      "ddKey": "Kennen",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.03656,
      "gamesPlayed": 22,
      "winRate": 0.5455
    },
    {
      "id": "thresh",
      "name": "Thresh",
      "ddKey": "Thresh",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.071,
      "gamesPlayed": 21,
      "winRate": 0.381
    },
    {
      "id": "rek_sai",
      "name": "Rek'Sai",
      "ddKey": "RekSai",
      "roles": [
        "TOP",
        "JGL"
      ],
      "flex": true,
      "theta": 0.01962,
      "gamesPlayed": 20,
      "winRate": 0.55
    },
    {
      "id": "yasuo",
      "name": "Yasuo",
      "ddKey": "Yasuo",
      "roles": [
        "TOP",
        "MID"
      ],
      "flex": true,
      "theta": -0.04952,
      "gamesPlayed": 19,
      "winRate": 0.4211
    },
    {
      "id": "pyke",
      "name": "Pyke",
      "ddKey": "Pyke",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.08434,
      "gamesPlayed": 19,
      "winRate": 0.5789
    },
    {
      "id": "qiyana",
      "name": "Qiyana",
      "ddKey": "Qiyana",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.031,
      "gamesPlayed": 19,
      "winRate": 0.4737
    },
    {
      "id": "draven",
      "name": "Draven",
      "ddKey": "Draven",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.03279,
      "gamesPlayed": 18,
      "winRate": 0.5556
    },
    {
      "id": "volibear",
      "name": "Volibear",
      "ddKey": "Volibear",
      "roles": [
        "JGL",
        "TOP"
      ],
      "flex": true,
      "theta": 0.01947,
      "gamesPlayed": 17,
      "winRate": 0.5882
    },
    {
      "id": "zed",
      "name": "Zed",
      "ddKey": "Zed",
      "roles": [
        "JGL",
        "MID"
      ],
      "flex": true,
      "theta": 0.04721,
      "gamesPlayed": 17,
      "winRate": 0.6471
    },
    {
      "id": "vayne",
      "name": "Vayne",
      "ddKey": "Vayne",
      "roles": [
        "TOP",
        "ADC"
      ],
      "flex": true,
      "theta": 0.01692,
      "gamesPlayed": 15,
      "winRate": 0.6
    },
    {
      "id": "malphite",
      "name": "Malphite",
      "ddKey": "Malphite",
      "roles": [
        "JGL",
        "TOP"
      ],
      "flex": true,
      "theta": -0.06698,
      "gamesPlayed": 15,
      "winRate": 0.4
    },
    {
      "id": "tahm_kench",
      "name": "Tahm Kench",
      "ddKey": "TahmKench",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.04793,
      "gamesPlayed": 14,
      "winRate": 0.3571
    },
    {
      "id": "zoe",
      "name": "Zoe",
      "ddKey": "Zoe",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.05835,
      "gamesPlayed": 14,
      "winRate": 0.5714
    },
    {
      "id": "kled",
      "name": "Kled",
      "ddKey": "Kled",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.0495,
      "gamesPlayed": 14,
      "winRate": 0.5714
    },
    {
      "id": "aurelion_sol",
      "name": "Aurelion Sol",
      "ddKey": "AurelionSol",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.10383,
      "gamesPlayed": 13,
      "winRate": 0.6923
    },
    {
      "id": "gangplank",
      "name": "Gangplank",
      "ddKey": "Gangplank",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.00902,
      "gamesPlayed": 12,
      "winRate": 0.5
    },
    {
      "id": "swain",
      "name": "Swain",
      "ddKey": "Swain",
      "roles": [
        "MID",
        "TOP"
      ],
      "flex": true,
      "theta": 0.02251,
      "gamesPlayed": 10,
      "winRate": 0.6
    },
    {
      "id": "brand",
      "name": "Brand",
      "ddKey": "Brand",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.09236,
      "gamesPlayed": 9,
      "winRate": 0.2222
    },
    {
      "id": "vladimir",
      "name": "Vladimir",
      "ddKey": "Vladimir",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": -0.04736,
      "gamesPlayed": 9,
      "winRate": 0.3333
    },
    {
      "id": "irelia",
      "name": "Irelia",
      "ddKey": "Irelia",
      "roles": [
        "TOP",
        "MID"
      ],
      "flex": true,
      "theta": 0.01505,
      "gamesPlayed": 9,
      "winRate": 0.4444
    },
    {
      "id": "sett",
      "name": "Sett",
      "ddKey": "Sett",
      "roles": [
        "TOP",
        "MID"
      ],
      "flex": true,
      "theta": 0.08271,
      "gamesPlayed": 8,
      "winRate": 0.875
    },
    {
      "id": "garen",
      "name": "Garen",
      "ddKey": "Garen",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": -0.01928,
      "gamesPlayed": 8,
      "winRate": 0.375
    },
    {
      "id": "lissandra",
      "name": "Lissandra",
      "ddKey": "Lissandra",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.06118,
      "gamesPlayed": 8,
      "winRate": 0.625
    },
    {
      "id": "shyvana",
      "name": "Shyvana",
      "ddKey": "Shyvana",
      "roles": [
        "JGL",
        "TOP"
      ],
      "flex": true,
      "theta": -0.01064,
      "gamesPlayed": 8,
      "winRate": 0.5
    },
    {
      "id": "xerath",
      "name": "Xerath",
      "ddKey": "Xerath",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.01399,
      "gamesPlayed": 7,
      "winRate": 0.4286
    },
    {
      "id": "urgot",
      "name": "Urgot",
      "ddKey": "Urgot",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": -0.08009,
      "gamesPlayed": 7,
      "winRate": 0.2857
    },
    {
      "id": "kha_zix",
      "name": "Kha'Zix",
      "ddKey": "Khazix",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.06031,
      "gamesPlayed": 7,
      "winRate": 0.7143
    },
    {
      "id": "locke",
      "name": "Locke",
      "ddKey": "Locke",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.05054,
      "gamesPlayed": 7,
      "winRate": 0.7143
    },
    {
      "id": "yuumi",
      "name": "Yuumi",
      "ddKey": "Yuumi",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.04296,
      "gamesPlayed": 6,
      "winRate": 0.3333
    },
    {
      "id": "kog_maw",
      "name": "Kog'Maw",
      "ddKey": "KogMaw",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": -0.04261,
      "gamesPlayed": 6,
      "winRate": 0.3333
    },
    {
      "id": "kindred",
      "name": "Kindred",
      "ddKey": "Kindred",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": -0.01324,
      "gamesPlayed": 6,
      "winRate": 0.3333
    },
    {
      "id": "diana",
      "name": "Diana",
      "ddKey": "Diana",
      "roles": [
        "JGL",
        "TOP",
        "MID"
      ],
      "flex": true,
      "theta": -0.07426,
      "gamesPlayed": 6,
      "winRate": 0.0
    },
    {
      "id": "taric",
      "name": "Taric",
      "ddKey": "Taric",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.01824,
      "gamesPlayed": 6,
      "winRate": 0.5
    },
    {
      "id": "morgana",
      "name": "Morgana",
      "ddKey": "Morgana",
      "roles": [
        "MID",
        "SUP"
      ],
      "flex": true,
      "theta": 0.02738,
      "gamesPlayed": 6,
      "winRate": 0.5
    },
    {
      "id": "amumu",
      "name": "Amumu",
      "ddKey": "Amumu",
      "roles": [
        "JGL",
        "SUP"
      ],
      "flex": true,
      "theta": -0.01052,
      "gamesPlayed": 5,
      "winRate": 0.4
    },
    {
      "id": "soraka",
      "name": "Soraka",
      "ddKey": "Soraka",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.05448,
      "gamesPlayed": 5,
      "winRate": 0.8
    },
    {
      "id": "fiora",
      "name": "Fiora",
      "ddKey": "Fiora",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.00518,
      "gamesPlayed": 5,
      "winRate": 0.6
    },
    {
      "id": "vex",
      "name": "Vex",
      "ddKey": "Vex",
      "roles": [
        "MID",
        "TOP"
      ],
      "flex": true,
      "theta": -0.01361,
      "gamesPlayed": 5,
      "winRate": 0.4
    },
    {
      "id": "lux",
      "name": "Lux",
      "ddKey": "Lux",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.01627,
      "gamesPlayed": 4,
      "winRate": 0.75
    },
    {
      "id": "warwick",
      "name": "Warwick",
      "ddKey": "Warwick",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.02355,
      "gamesPlayed": 4,
      "winRate": 0.75
    },
    {
      "id": "fiddlesticks",
      "name": "Fiddlesticks",
      "ddKey": "Fiddlesticks",
      "roles": [
        "SUP",
        "JGL"
      ],
      "flex": true,
      "theta": 0.02728,
      "gamesPlayed": 4,
      "winRate": 0.75
    },
    {
      "id": "zilean",
      "name": "Zilean",
      "ddKey": "Zilean",
      "roles": [
        "MID",
        "SUP"
      ],
      "flex": true,
      "theta": -0.03033,
      "gamesPlayed": 3,
      "winRate": 0.3333
    },
    {
      "id": "udyr",
      "name": "Udyr",
      "ddKey": "Udyr",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": -0.03198,
      "gamesPlayed": 3,
      "winRate": 0.3333
    },
    {
      "id": "tryndamere",
      "name": "Tryndamere",
      "ddKey": "Tryndamere",
      "roles": [
        "MID",
        "JGL"
      ],
      "flex": true,
      "theta": 0.00361,
      "gamesPlayed": 3,
      "winRate": 0.6667
    },
    {
      "id": "zac",
      "name": "Zac",
      "ddKey": "Zac",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.02084,
      "gamesPlayed": 3,
      "winRate": 0.6667
    },
    {
      "id": "mordekaiser",
      "name": "Mordekaiser",
      "ddKey": "Mordekaiser",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": -0.03045,
      "gamesPlayed": 3,
      "winRate": 0.3333
    },
    {
      "id": "riven",
      "name": "Riven",
      "ddKey": "Riven",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.01715,
      "gamesPlayed": 3,
      "winRate": 0.6667
    },
    {
      "id": "janna",
      "name": "Janna",
      "ddKey": "Janna",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": 0.02015,
      "gamesPlayed": 3,
      "winRate": 0.6667
    },
    {
      "id": "veigar",
      "name": "Veigar",
      "ddKey": "Veigar",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.01025,
      "gamesPlayed": 3,
      "winRate": 0.6667
    },
    {
      "id": "nasus",
      "name": "Nasus",
      "ddKey": "Nasus",
      "roles": [
        "JGL",
        "TOP"
      ],
      "flex": true,
      "theta": 0.0587,
      "gamesPlayed": 3,
      "winRate": 1.0
    },
    {
      "id": "nilah",
      "name": "Nilah",
      "ddKey": "Nilah",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": -0.00068,
      "gamesPlayed": 2,
      "winRate": 0.5
    },
    {
      "id": "karthus",
      "name": "Karthus",
      "ddKey": "Karthus",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.02947,
      "gamesPlayed": 2,
      "winRate": 1.0
    },
    {
      "id": "twitch",
      "name": "Twitch",
      "ddKey": "Twitch",
      "roles": [
        "ADC"
      ],
      "flex": false,
      "theta": 0.00186,
      "gamesPlayed": 2,
      "winRate": 0.5
    },
    {
      "id": "malzahar",
      "name": "Malzahar",
      "ddKey": "Malzahar",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.02768,
      "gamesPlayed": 2,
      "winRate": 0.0
    },
    {
      "id": "ekko",
      "name": "Ekko",
      "ddKey": "Ekko",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": -0.0249,
      "gamesPlayed": 2,
      "winRate": 0.0
    },
    {
      "id": "sona",
      "name": "Sona",
      "ddKey": "Sona",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.04035,
      "gamesPlayed": 2,
      "winRate": 0.0
    },
    {
      "id": "quinn",
      "name": "Quinn",
      "ddKey": "Quinn",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.03656,
      "gamesPlayed": 2,
      "winRate": 1.0
    },
    {
      "id": "talon",
      "name": "Talon",
      "ddKey": "Talon",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.00896,
      "gamesPlayed": 1,
      "winRate": 1.0
    },
    {
      "id": "kassadin",
      "name": "Kassadin",
      "ddKey": "Kassadin",
      "roles": [
        "MID"
      ],
      "flex": false,
      "theta": 0.01868,
      "gamesPlayed": 1,
      "winRate": 1.0
    },
    {
      "id": "hecarim",
      "name": "Hecarim",
      "ddKey": "Hecarim",
      "roles": [
        "JGL"
      ],
      "flex": false,
      "theta": 0.02067,
      "gamesPlayed": 1,
      "winRate": 1.0
    },
    {
      "id": "singed",
      "name": "Singed",
      "ddKey": "Singed",
      "roles": [
        "TOP"
      ],
      "flex": false,
      "theta": 0.01947,
      "gamesPlayed": 1,
      "winRate": 1.0
    },
    {
      "id": "rammus",
      "name": "Rammus",
      "ddKey": "Rammus",
      "roles": [
        "SUP"
      ],
      "flex": false,
      "theta": -0.0168,
      "gamesPlayed": 1,
      "winRate": 0.0
    }
  ],
  "allTeamRatings": {
    "grid_106": -0.49527,
    "grid_20484": 0.03695,
    "grid_3389": 0.08175,
    "grid_340": 0.65309,
    "grid_3483": -0.85281,
    "grid_353": -0.55349,
    "grid_4035": -0.32292,
    "grid_406": 0.55332,
    "grid_407": 0.05402,
    "grid_46113": -0.06117,
    "grid_46230": -0.28861,
    "grid_47351": 0.56582,
    "grid_47363": 0.25813,
    "grid_47370": 0.09045,
    "grid_47376": 0.26837,
    "grid_47380": 0.65286,
    "grid_47389": 0.14919,
    "grid_47435": -0.38987,
    "grid_47494": 0.58392,
    "grid_47497": 0.33654,
    "grid_47499": -0.57678,
    "grid_47558": 0.99507,
    "grid_47619": 0.36247,
    "grid_47757": -0.21405,
    "grid_47960": 0.02012,
    "grid_47961": -0.44153,
    "grid_48007": -0.23628,
    "grid_48070": -0.6577,
    "grid_48173": 0.18771,
    "grid_48179": 0.13794,
    "grid_52416": -0.27329,
    "grid_52573": 0.05887,
    "grid_52661": -0.31139,
    "grid_52747": -0.27916,
    "grid_52817": -0.42786,
    "grid_53073": -0.26902,
    "grid_53165": 0.65629,
    "grid_53168": 0.02465,
    "grid_54198": 0.32011,
    "grid_54284": -0.12221,
    "grid_54398": -0.0195,
    "grid_55749": -0.04929,
    "grid_56389": -0.0668,
    "grid_57774": -0.13866
  },
  "synergies": [],
  "counters": [],
  "teams": [
    {
      "id": "grid_47351",
      "gridTeamId": "47351",
      "name": "Cloud9 Kia",
      "gamesPlayed": 142,
      "teamRating": 0.56582,
      "blueSideBias": 0.16213,
      "signaturePools": {
        "TOP": {
          "renekton": 0.265,
          "gnar": 0.28,
          "ambessa": 0.267,
          "rumble": 0.25,
          "k_sante": 0.244,
          "gwen": 0.219,
          "sion": 0.219,
          "aurora": 0.22,
          "jayce": 0.141,
          "camille": 0.203
        },
        "JGL": {
          "vi": 0.264,
          "wukong": 0.263,
          "sejuani": 0.25,
          "skarner": 0.237,
          "jarvan_iv": 0.246,
          "xin_zhao": 0.23,
          "nocturne": 0.212,
          "poppy": 0.263,
          "maokai": 0.195,
          "trundle": 0.195
        },
        "MID": {
          "taliyah": 0.28,
          "orianna": 0.28,
          "azir": 0.267,
          "yone": 0.248,
          "aurora": 0.225,
          "ryze": 0.148,
          "sylas": 0.28,
          "annie": 0.221,
          "cassiopeia": 0.219,
          "hwei": 0.141
        },
        "ADC": {
          "ezreal": 0.259,
          "corki": 0.28,
          "varus": 0.28,
          "yunara": 0.214,
          "jhin": 0.248,
          "senna": 0.248,
          "ziggs": 0.221,
          "ashe": 0.242,
          "lucian": 0.151,
          "kalista": 0.195
        },
        "SUP": {
          "alistar": 0.28,
          "nautilus": 0.237,
          "bard": 0.252,
          "rakan": 0.28,
          "neeko": 0.28,
          "karma": 0.244,
          "seraphine": 0.263,
          "leona": 0.179,
          "lulu": 0.158,
          "nami": 0.242
        }
      }
    },
    {
      "id": "grid_340",
      "gridTeamId": "340",
      "name": "FlyQuest",
      "gamesPlayed": 113,
      "teamRating": 0.65309,
      "blueSideBias": 0.16213,
      "signaturePools": {
        "TOP": {
          "sion": 0.21,
          "rumble": 0.23,
          "k_sante": 0.28,
          "renekton": 0.242,
          "ambessa": 0.265,
          "jayce": 0.219,
          "aatrox": 0.171,
          "gragas": 0.203,
          "gnar": 0.14,
          "urgot": 0.143
        },
        "JGL": {
          "xin_zhao": 0.264,
          "sejuani": 0.28,
          "pantheon": 0.242,
          "wukong": 0.242,
          "vi": 0.219,
          "trundle": 0.196,
          "nocturne": 0.195,
          "ambessa": 0.169,
          "ivern": 0.14,
          "maokai": 0.171
        },
        "MID": {
          "taliyah": 0.272,
          "viktor": 0.237,
          "azir": 0.272,
          "cassiopeia": 0.28,
          "orianna": 0.266,
          "annie": 0.266,
          "ryze": 0.225,
          "hwei": 0.242,
          "yone": 0.197,
          "sylas": 0.171
        },
        "ADC": {
          "ezreal": 0.242,
          "jhin": 0.237,
          "varus": 0.28,
          "corki": 0.28,
          "lucian": 0.244,
          "senna": 0.22,
          "ashe": 0.113,
          "caitlyn": 0.169,
          "yunara": 0.224,
          "kai_sa": 0.171
        },
        "SUP": {
          "alistar": 0.23,
          "neeko": 0.28,
          "bard": 0.246,
          "karma": 0.266,
          "rell": 0.28,
          "rakan": 0.242,
          "nautilus": 0.221,
          "nami": 0.17,
          "lulu": 0.17,
          "braum": 0.197
        }
      }
    },
    {
      "id": "grid_47494",
      "gridTeamId": "47494",
      "name": "T1",
      "gamesPlayed": 108,
      "teamRating": 0.58392,
      "blueSideBias": 0.16213,
      "signaturePools": {
        "TOP": {
          "rumble": 0.267,
          "gwen": 0.276,
          "jax": 0.225,
          "jayce": 0.244,
          "ambessa": 0.244,
          "sion": 0.158,
          "renekton": 0.245,
          "yorick": 0.141,
          "aurora": 0.141,
          "gragas": 0.14
        },
        "JGL": {
          "xin_zhao": 0.279,
          "pantheon": 0.246,
          "nocturne": 0.28,
          "skarner": 0.23,
          "wukong": 0.28,
          "jarvan_iv": 0.221,
          "vi": 0.17,
          "sejuani": 0.145,
          "trundle": 0.22,
          "lee_sin": 0.171
        },
        "MID": {
          "viktor": 0.268,
          "galio": 0.237,
          "ryze": 0.261,
          "orianna": 0.261,
          "azir": 0.28,
          "ahri": 0.196,
          "taliyah": 0.242,
          "annie": 0.195,
          "sylas": 0.171,
          "yone": 0.071
        },
        "ADC": {
          "jhin": 0.28,
          "xayah": 0.28,
          "lucian": 0.255,
          "miss_fortune": 0.266,
          "sivir": 0.28,
          "varus": 0.2,
          "kai_sa": 0.195,
          "corki": 0.145,
          "ashe": 0.109,
          "ezreal": 0.109
        },
        "SUP": {
          "rakan": 0.272,
          "poppy": 0.28,
          "bard": 0.28,
          "neeko": 0.212,
          "renata_glasc": 0.179,
          "alistar": 0.2,
          "braum": 0.196,
          "rell": 0.22,
          "lulu": 0.197,
          "elise": 0.171
        }
      }
    },
    {
      "id": "grid_47380",
      "gridTeamId": "47380",
      "name": "G2 Esports",
      "gamesPlayed": 117,
      "teamRating": 0.65286,
      "blueSideBias": 0.16213,
      "signaturePools": {
        "TOP": {
          "k_sante": 0.28,
          "sion": 0.28,
          "gnar": 0.263,
          "renekton": 0.151,
          "jax": 0.265,
          "kled": 0.242,
          "ornn": 0.17,
          "yasuo": 0.17,
          "galio": 0.141,
          "poppy": 0.203
        },
        "JGL": {
          "xin_zhao": 0.266,
          "pantheon": 0.28,
          "wukong": 0.263,
          "vi": 0.2,
          "maokai": 0.263,
          "jarvan_iv": 0.219,
          "dr_mundo": 0.195,
          "skarner": 0.195,
          "zyra": 0.14,
          "nocturne": 0.109
        },
        "MID": {
          "orianna": 0.28,
          "taliyah": 0.28,
          "ahri": 0.272,
          "aurora": 0.244,
          "azir": 0.263,
          "ryze": 0.2,
          "annie": 0.242,
          "viktor": 0.195,
          "leblanc": 0.195,
          "anivia": 0.169
        },
        "ADC": {
          "ezreal": 0.257,
          "kai_sa": 0.267,
          "caitlyn": 0.267,
          "varus": 0.28,
          "sivir": 0.28,
          "yunara": 0.255,
          "ashe": 0.263,
          "corki": 0.174,
          "xayah": 0.196,
          "miss_fortune": 0.109
        },
        "SUP": {
          "alistar": 0.28,
          "lulu": 0.277,
          "rell": 0.205,
          "leona": 0.255,
          "rakan": 0.248,
          "bard": 0.28,
          "nautilus": 0.221,
          "braum": 0.219,
          "neeko": 0.242,
          "karma": 0.197
        }
      }
    },
    {
      "id": "grid_406",
      "gridTeamId": "406",
      "name": "Hanwha Life Esports",
      "gamesPlayed": 113,
      "teamRating": 0.55332,
      "blueSideBias": 0.16213,
      "signaturePools": {
        "TOP": {
          "rumble": 0.237,
          "ambessa": 0.23,
          "jayce": 0.238,
          "gnar": 0.23,
          "k_sante": 0.225,
          "aatrox": 0.225,
          "gwen": 0.263,
          "jax": 0.219,
          "ornn": 0.141,
          "aurora": 0.197
        },
        "JGL": {
          "xin_zhao": 0.259,
          "sejuani": 0.267,
          "wukong": 0.28,
          "maokai": 0.244,
          "nidalee": 0.221,
          "jarvan_iv": 0.242,
          "poppy": 0.219,
          "vi": 0.17,
          "skarner": 0.141,
          "pantheon": 0.197
        },
        "MID": {
          "azir": 0.272,
          "taliyah": 0.28,
          "yone": 0.28,
          "ahri": 0.255,
          "galio": 0.194,
          "sylas": 0.244,
          "aurora": 0.221,
          "viktor": 0.174,
          "orianna": 0.219,
          "ryze": 0.169
        },
        "ADC": {
          "varus": 0.252,
          "xayah": 0.261,
          "jhin": 0.23,
          "ezreal": 0.238,
          "kai_sa": 0.28,
          "kalista": 0.28,
          "lucian": 0.179,
          "ashe": 0.196,
          "corki": 0.174,
          "yunara": 0.14
        },
        "SUP": {
          "rell": 0.255,
          "rakan": 0.258,
          "alistar": 0.272,
          "braum": 0.205,
          "leona": 0.225,
          "poppy": 0.242,
          "neeko": 0.22,
          "renata_glasc": 0.245,
          "nautilus": 0.141,
          "bard": 0.109
        }
      }
    },
    {
      "id": "grid_407",
      "gridTeamId": "407",
      "name": "KT Rolster",
      "gamesPlayed": 109,
      "teamRating": 0.05402,
      "blueSideBias": 0.16213,
      "signaturePools": {
        "TOP": {
          "rumble": 0.23,
          "sion": 0.216,
          "jayce": 0.252,
          "renekton": 0.238,
          "ambessa": 0.172,
          "yorick": 0.244,
          "gwen": 0.219,
          "k_sante": 0.12,
          "ornn": 0.169,
          "aatrox": 0.14
        },
        "JGL": {
          "xin_zhao": 0.225,
          "trundle": 0.212,
          "wukong": 0.267,
          "jarvan_iv": 0.244,
          "nidalee": 0.221,
          "pantheon": 0.174,
          "viego": 0.12,
          "vi": 0.113,
          "lillia": 0.14,
          "zyra": 0.143
        },
        "MID": {
          "ryze": 0.268,
          "taliyah": 0.217,
          "ahri": 0.216,
          "annie": 0.212,
          "yone": 0.244,
          "azir": 0.2,
          "viktor": 0.113,
          "aurora": 0.171,
          "sylas": 0.107,
          "syndra": 0.179
        },
        "ADC": {
          "jhin": 0.205,
          "ezreal": 0.244,
          "varus": 0.214,
          "xayah": 0.2,
          "ashe": 0.219,
          "ziggs": 0.174,
          "kalista": 0.219,
          "corki": 0.17,
          "kai_sa": 0.113,
          "sivir": 0.113
        },
        "SUP": {
          "alistar": 0.246,
          "leona": 0.207,
          "rakan": 0.246,
          "rell": 0.172,
          "nautilus": 0.212,
          "neeko": 0.266,
          "poppy": 0.2,
          "braum": 0.17,
          "elise": 0.14,
          "lulu": 0.143
        }
      }
    },
    {
      "id": "grid_47376",
      "gridTeamId": "47376",
      "name": "Fnatic",
      "gamesPlayed": 116,
      "teamRating": 0.26837,
      "blueSideBias": 0.16213,
      "signaturePools": {
        "TOP": {
          "rumble": 0.28,
          "k_sante": 0.188,
          "sion": 0.23,
          "ambessa": 0.246,
          "gnar": 0.2,
          "gwen": 0.263,
          "ornn": 0.219,
          "gragas": 0.195,
          "jax": 0.113,
          "jayce": 0.197
        },
        "JGL": {
          "vi": 0.253,
          "pantheon": 0.242,
          "wukong": 0.252,
          "skarner": 0.248,
          "xin_zhao": 0.212,
          "jarvan_iv": 0.248,
          "maokai": 0.221,
          "naafiri": 0.113,
          "poppy": 0.197,
          "nocturne": 0.141
        },
        "MID": {
          "taliyah": 0.242,
          "azir": 0.25,
          "viktor": 0.222,
          "yone": 0.255,
          "orianna": 0.266,
          "aurora": 0.2,
          "ryze": 0.219,
          "corki": 0.197,
          "ahri": 0.113,
          "aurelion_sol": 0.224
        },
        "ADC": {
          "kai_sa": 0.275,
          "ezreal": 0.255,
          "yunara": 0.25,
          "varus": 0.238,
          "corki": 0.205,
          "xayah": 0.263,
          "jhin": 0.174,
          "kalista": 0.195,
          "miss_fortune": 0.141,
          "lucian": 0.086
        },
        "SUP": {
          "rell": 0.28,
          "alistar": 0.263,
          "rakan": 0.261,
          "nautilus": 0.23,
          "neeko": 0.23,
          "lulu": 0.151,
          "braum": 0.151,
          "renata_glasc": 0.195,
          "leona": 0.197,
          "karma": 0.141
        }
      }
    },
    {
      "id": "grid_48179",
      "gridTeamId": "48179",
      "name": "Dplus KIA",
      "gamesPlayed": 129,
      "teamRating": 0.13794,
      "blueSideBias": 0.16213,
      "signaturePools": {
        "TOP": {
          "ambessa": 0.246,
          "rumble": 0.258,
          "gwen": 0.267,
          "jayce": 0.205,
          "aurora": 0.28,
          "sion": 0.221,
          "gnar": 0.221,
          "ornn": 0.179,
          "jax": 0.196,
          "aatrox": 0.145
        },
        "JGL": {
          "wukong": 0.197,
          "xin_zhao": 0.252,
          "skarner": 0.23,
          "sejuani": 0.194,
          "trundle": 0.266,
          "pantheon": 0.225,
          "naafiri": 0.205,
          "jarvan_iv": 0.263,
          "vi": 0.174,
          "lillia": 0.195
        },
        "MID": {
          "ahri": 0.235,
          "ryze": 0.244,
          "taliyah": 0.255,
          "azir": 0.23,
          "annie": 0.225,
          "orianna": 0.219,
          "viktor": 0.12,
          "yone": 0.169,
          "twisted_fate": 0.141,
          "galio": 0.14
        },
        "ADC": {
          "ezreal": 0.25,
          "miss_fortune": 0.202,
          "varus": 0.237,
          "kai_sa": 0.214,
          "jhin": 0.261,
          "corki": 0.225,
          "lucian": 0.2,
          "zeri": 0.242,
          "senna": 0.196,
          "ziggs": 0.197
        },
        "SUP": {
          "braum": 0.258,
          "leona": 0.252,
          "alistar": 0.246,
          "rell": 0.238,
          "nautilus": 0.238,
          "rakan": 0.212,
          "neeko": 0.212,
          "poppy": 0.244,
          "bard": 0.2,
          "renata_glasc": 0.145
        }
      }
    },
    {
      "id": "grid_53165",
      "gridTeamId": "53165",
      "name": "Karmine Corp",
      "gamesPlayed": 160,
      "teamRating": 0.65629,
      "blueSideBias": 0.16213,
      "signaturePools": {
        "TOP": {
          "rumble": 0.28,
          "gnar": 0.272,
          "ambessa": 0.272,
          "jayce": 0.263,
          "sion": 0.258,
          "renekton": 0.266,
          "k_sante": 0.205,
          "aurora": 0.145,
          "jax": 0.171,
          "aatrox": 0.109
        },
        "JGL": {
          "vi": 0.275,
          "xin_zhao": 0.262,
          "wukong": 0.255,
          "pantheon": 0.244,
          "sejuani": 0.238,
          "jarvan_iv": 0.272,
          "maokai": 0.28,
          "skarner": 0.244,
          "naafiri": 0.174,
          "ivern": 0.171
        },
        "MID": {
          "azir": 0.266,
          "viktor": 0.28,
          "taliyah": 0.263,
          "ryze": 0.244,
          "annie": 0.225,
          "galio": 0.2,
          "aurora": 0.221,
          "ahri": 0.242,
          "orianna": 0.221,
          "corki": 0.219
        },
        "ADC": {
          "ezreal": 0.268,
          "corki": 0.242,
          "varus": 0.25,
          "ashe": 0.272,
          "jhin": 0.223,
          "yunara": 0.272,
          "miss_fortune": 0.248,
          "xayah": 0.263,
          "sivir": 0.244,
          "kalista": 0.28
        },
        "SUP": {
          "alistar": 0.279,
          "rakan": 0.28,
          "leona": 0.267,
          "nami": 0.237,
          "lulu": 0.28,
          "seraphine": 0.272,
          "nautilus": 0.248,
          "braum": 0.244,
          "rell": 0.2,
          "neeko": 0.2
        }
      }
    },
    {
      "id": "grid_47619",
      "gridTeamId": "47619",
      "name": "Movistar KOI",
      "gamesPlayed": 131,
      "teamRating": 0.36247,
      "blueSideBias": 0.16213,
      "signaturePools": {
        "TOP": {
          "rumble": 0.28,
          "ambessa": 0.28,
          "k_sante": 0.223,
          "sion": 0.23,
          "gwen": 0.174,
          "ornn": 0.174,
          "aurora": 0.151,
          "varus": 0.22,
          "renekton": 0.22,
          "jayce": 0.107
        },
        "JGL": {
          "vi": 0.28,
          "xin_zhao": 0.23,
          "pantheon": 0.258,
          "jarvan_iv": 0.248,
          "sejuani": 0.242,
          "skarner": 0.151,
          "wukong": 0.174,
          "trundle": 0.17,
          "naafiri": 0.169,
          "poppy": 0.224
        },
        "MID": {
          "azir": 0.221,
          "taliyah": 0.28,
          "yone": 0.267,
          "ryze": 0.23,
          "ahri": 0.212,
          "viktor": 0.195,
          "akali": 0.17,
          "galio": 0.169,
          "anivia": 0.197,
          "aurora": 0.109
        },
        "ADC": {
          "ezreal": 0.235,
          "kai_sa": 0.263,
          "corki": 0.252,
          "yunara": 0.248,
          "sivir": 0.225,
          "xayah": 0.196,
          "caitlyn": 0.196,
          "aphelios": 0.219,
          "varus": 0.17,
          "kalista": 0.195
        },
        "SUP": {
          "rell": 0.246,
          "rakan": 0.268,
          "neeko": 0.23,
          "alistar": 0.252,
          "nautilus": 0.261,
          "braum": 0.248,
          "lulu": 0.225,
          "karma": 0.174,
          "seraphine": 0.17,
          "renata_glasc": 0.169
        }
      }
    }
  ]
};
