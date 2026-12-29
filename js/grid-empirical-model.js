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
    ]
  },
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
  "champions": [
    {
      "id": "xin_zhao",
      "name": "Xin Zhao",
      "ddKey": "XinZhao",
      "roles": [
        "JGL",
        "MID"
      ],
      "flex": true,
      "theta": 0.00398,
      "gamesPlayed": 487,
      "winRate": 0.5031
    },
    {
      "id": "rumble",
      "name": "Rumble",
      "ddKey": "Rumble",
      "roles": [
        "TOP",
        "ADC",
        "MID"
      ],
      "flex": true,
      "theta": 0.10607,
      "gamesPlayed": 467,
      "winRate": 0.5353
    },
    {
      "id": "ezreal",
      "name": "Ezreal",
      "ddKey": "Ezreal",
      "roles": [
        "ADC",
        "JGL"
      ],
      "flex": true,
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
        "MID",
        "JGL"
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
        "MID",
        "TOP"
      ],
      "flex": true,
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
        "TOP",
        "ADC"
      ],
      "flex": true,
      "theta": 0.01479,
      "gamesPlayed": 370,
      "winRate": 0.4838
    },
    {
      "id": "taliyah",
      "name": "Taliyah",
      "ddKey": "Taliyah",
      "roles": [
        "MID",
        "SUP"
      ],
      "flex": true,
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
        "MID",
        "SUP",
        "TOP",
        "JGL"
      ],
      "flex": true,
      "theta": 0.04969,
      "gamesPlayed": 308,
      "winRate": 0.4968
    },
    {
      "id": "k_sante",
      "name": "K'Sante",
      "ddKey": "KSante",
      "roles": [
        "TOP",
        "ADC"
      ],
      "flex": true,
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
        "TOP",
        "ADC"
      ],
      "flex": true,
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
        "TOP",
        "MID"
      ],
      "flex": true,
      "theta": -0.18177,
      "gamesPlayed": 272,
      "winRate": 0.4485
    },
    {
      "id": "ahri",
      "name": "Ahri",
      "ddKey": "Ahri",
      "roles": [
        "MID",
        "JGL"
      ],
      "flex": true,
      "theta": -0.10767,
      "gamesPlayed": 265,
      "winRate": 0.4528
    },
    {
      "id": "jhin",
      "name": "Jhin",
      "ddKey": "Jhin",
      "roles": [
        "ADC",
        "SUP",
        "JGL"
      ],
      "flex": true,
      "theta": -0.23227,
      "gamesPlayed": 264,
      "winRate": 0.4356
    },
    {
      "id": "neeko",
      "name": "Neeko",
      "ddKey": "Neeko",
      "roles": [
        "SUP",
        "MID"
      ],
      "flex": true,
      "theta": 0.06594,
      "gamesPlayed": 264,
      "winRate": 0.5341
    },
    {
      "id": "viktor",
      "name": "Viktor",
      "ddKey": "Viktor",
      "roles": [
        "MID",
        "SUP"
      ],
      "flex": true,
      "theta": -0.16528,
      "gamesPlayed": 262,
      "winRate": 0.4466
    },
    {
      "id": "orianna",
      "name": "Orianna",
      "ddKey": "Orianna",
      "roles": [
        "MID",
        "SUP",
        "TOP"
      ],
      "flex": true,
      "theta": 0.07642,
      "gamesPlayed": 248,
      "winRate": 0.5282
    },
    {
      "id": "renekton",
      "name": "Renekton",
      "ddKey": "Renekton",
      "roles": [
        "TOP",
        "ADC"
      ],
      "flex": true,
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
        "JGL",
        "MID"
      ],
      "flex": true,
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
        "TOP",
        "SUP",
        "ADC"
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
        "JGL",
        "MID",
        "TOP",
        "ADC"
      ],
      "flex": true,
      "theta": -0.0102,
      "gamesPlayed": 206,
      "winRate": 0.5049
    },
    {
      "id": "gnar",
      "name": "Gnar",
      "ddKey": "Gnar",
      "roles": [
        "TOP",
        "ADC"
      ],
      "flex": true,
      "theta": 0.09629,
      "gamesPlayed": 205,
      "winRate": 0.5366
    },
    {
      "id": "bard",
      "name": "Bard",
      "ddKey": "Bard",
      "roles": [
        "SUP",
        "ADC",
        "MID",
        "TOP"
      ],
      "flex": true,
      "theta": -0.02405,
      "gamesPlayed": 203,
      "winRate": 0.4828
    },
    {
      "id": "lucian",
      "name": "Lucian",
      "ddKey": "Lucian",
      "roles": [
        "ADC",
        "JGL",
        "MID",
        "SUP"
      ],
      "flex": true,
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
        "ADC",
        "JGL"
      ],
      "flex": true,
      "theta": 0.13142,
      "gamesPlayed": 187,
      "winRate": 0.5561
    },
    {
      "id": "xayah",
      "name": "Xayah",
      "ddKey": "Xayah",
      "roles": [
        "ADC",
        "JGL"
      ],
      "flex": true,
      "theta": 0.08774,
      "gamesPlayed": 180,
      "winRate": 0.5667
    },
    {
      "id": "yunara",
      "name": "Yunara",
      "ddKey": "Yunara",
      "roles": [
        "JGL",
        "TOP",
        "ADC",
        "SUP",
        "MID"
      ],
      "flex": true,
      "theta": 0.02401,
      "gamesPlayed": 175,
      "winRate": 0.52
    },
    {
      "id": "annie",
      "name": "Annie",
      "ddKey": "Annie",
      "roles": [
        "MID",
        "SUP",
        "TOP",
        "JGL"
      ],
      "flex": true,
      "theta": -0.01655,
      "gamesPlayed": 165,
      "winRate": 0.503
    },
    {
      "id": "maokai",
      "name": "Maokai",
      "ddKey": "Maokai",
      "roles": [
        "JGL",
        "MID"
      ],
      "flex": true,
      "theta": 0.14513,
      "gamesPlayed": 161,
      "winRate": 0.5652
    },
    {
      "id": "jax",
      "name": "Jax",
      "ddKey": "Jax",
      "roles": [
        "TOP",
        "ADC"
      ],
      "flex": true,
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
        "JGL",
        "MID"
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
        "ADC",
        "SUP",
        "JGL",
        "TOP"
      ],
      "flex": true,
      "theta": 0.10527,
      "gamesPlayed": 156,
      "winRate": 0.5513
    },
    {
      "id": "trundle",
      "name": "Trundle",
      "ddKey": "Trundle",
      "roles": [
        "JGL",
        "TOP",
        "ADC",
        "MID"
      ],
      "flex": true,
      "theta": -0.01526,
      "gamesPlayed": 151,
      "winRate": 0.457
    },
    {
      "id": "nocturne",
      "name": "Nocturne",
      "ddKey": "Nocturne",
      "roles": [
        "JGL",
        "ADC",
        "MID",
        "TOP"
      ],
      "flex": true,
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
        "SUP",
        "TOP",
        "ADC"
      ],
      "flex": true,
      "theta": -0.09127,
      "gamesPlayed": 138,
      "winRate": 0.4855
    },
    {
      "id": "karma",
      "name": "Karma",
      "ddKey": "Karma",
      "roles": [
        "SUP",
        "MID",
        "TOP",
        "ADC"
      ],
      "flex": true,
      "theta": -0.0691,
      "gamesPlayed": 135,
      "winRate": 0.4667
    },
    {
      "id": "nami",
      "name": "Nami",
      "ddKey": "Nami",
      "roles": [
        "SUP",
        "ADC",
        "TOP",
        "MID"
      ],
      "flex": true,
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
        "ADC",
        "JGL",
        "MID"
      ],
      "flex": true,
      "theta": 0.14848,
      "gamesPlayed": 116,
      "winRate": 0.5776
    },
    {
      "id": "akali",
      "name": "Akali",
      "ddKey": "Akali",
      "roles": [
        "MID",
        "SUP",
        "TOP"
      ],
      "flex": true,
      "theta": -0.10944,
      "gamesPlayed": 115,
      "winRate": 0.4348
    },
    {
      "id": "ornn",
      "name": "Ornn",
      "ddKey": "Ornn",
      "roles": [
        "TOP",
        "ADC"
      ],
      "flex": true,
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
        "TOP",
        "ADC"
      ],
      "flex": true,
      "theta": -0.14436,
      "gamesPlayed": 97,
      "winRate": 0.4021
    },
    {
      "id": "seraphine",
      "name": "Seraphine",
      "ddKey": "Seraphine",
      "roles": [
        "SUP",
        "ADC",
        "TOP"
      ],
      "flex": true,
      "theta": 0.02869,
      "gamesPlayed": 91,
      "winRate": 0.5604
    },
    {
      "id": "senna",
      "name": "Senna",
      "ddKey": "Senna",
      "roles": [
        "ADC",
        "SUP",
        "JGL",
        "MID"
      ],
      "flex": true,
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
        "TOP",
        "JGL",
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
        "TOP",
        "MID",
        "SUP",
        "JGL"
      ],
      "flex": true,
      "theta": -0.02336,
      "gamesPlayed": 77,
      "winRate": 0.4935
    },
    {
      "id": "lee_sin",
      "name": "Lee Sin",
      "ddKey": "LeeSin",
      "roles": [
        "JGL",
        "TOP",
        "MID"
      ],
      "flex": true,
      "theta": -0.02569,
      "gamesPlayed": 69,
      "winRate": 0.5072
    },
    {
      "id": "aphelios",
      "name": "Aphelios",
      "ddKey": "Aphelios",
      "roles": [
        "JGL",
        "ADC",
        "TOP",
        "MID"
      ],
      "flex": true,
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
        "SUP",
        "ADC"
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
        "TOP",
        "SUP",
        "ADC"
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
        "MID",
        "SUP"
      ],
      "flex": true,
      "theta": -0.10307,
      "gamesPlayed": 58,
      "winRate": 0.4655
    },
    {
      "id": "viego",
      "name": "Viego",
      "ddKey": "Viego",
      "roles": [
        "JGL",
        "ADC"
      ],
      "flex": true,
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
        "ADC",
        "SUP",
        "TOP"
      ],
      "flex": true,
      "theta": 0.02689,
      "gamesPlayed": 56,
      "winRate": 0.4821
    },
    {
      "id": "milio",
      "name": "Milio",
      "ddKey": "Milio",
      "roles": [
        "SUP",
        "ADC",
        "MID"
      ],
      "flex": true,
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
        "JGL",
        "MID"
      ],
      "flex": true,
      "theta": 0.05928,
      "gamesPlayed": 48,
      "winRate": 0.5208
    },
    {
      "id": "smolder",
      "name": "Smolder",
      "ddKey": "Smolder",
      "roles": [
        "MID",
        "SUP",
        "ADC",
        "JGL"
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
        "SUP",
        "MID",
        "TOP"
      ],
      "flex": true,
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
        "ADC",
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
        "SUP",
        "MID",
        "TOP",
        "ADC"
      ],
      "flex": true,
      "theta": -0.03806,
      "gamesPlayed": 40,
      "winRate": 0.475
    },
    {
      "id": "cho_gath",
      "name": "Cho'Gath",
      "ddKey": "Chogath",
      "roles": [
        "TOP",
        "ADC"
      ],
      "flex": true,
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
        "SUP",
        "MID"
      ],
      "flex": true,
      "theta": 0.00406,
      "gamesPlayed": 32,
      "winRate": 0.5312
    },
    {
      "id": "zaahen",
      "name": "Zaahen",
      "ddKey": "Zaahen",
      "roles": [
        "ADC",
        "MID",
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
        "MID",
        "ADC"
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
        "TOP",
        "MID",
        "JGL"
      ],
      "flex": true,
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
        "JGL",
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
        "TOP",
        "ADC"
      ],
      "flex": true,
      "theta": 0.03656,
      "gamesPlayed": 22,
      "winRate": 0.5455
    },
    {
      "id": "thresh",
      "name": "Thresh",
      "ddKey": "Thresh",
      "roles": [
        "SUP",
        "MID",
        "ADC"
      ],
      "flex": true,
      "theta": -0.071,
      "gamesPlayed": 21,
      "winRate": 0.381
    },
    {
      "id": "rek_sai",
      "name": "Rek'Sai",
      "ddKey": "RekSai",
      "roles": [
        "MID",
        "SUP",
        "ADC",
        "TOP"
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
        "ADC",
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
        "SUP",
        "MID",
        "JGL"
      ],
      "flex": true,
      "theta": 0.08434,
      "gamesPlayed": 19,
      "winRate": 0.5789
    },
    {
      "id": "qiyana",
      "name": "Qiyana",
      "ddKey": "Qiyana",
      "roles": [
        "JGL",
        "TOP"
      ],
      "flex": true,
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
        "ADC",
        "TOP",
        "MID"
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
        "TOP",
        "JGL"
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
        "MID",
        "SUP"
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
        "ADC"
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
        "SUP",
        "MID"
      ],
      "flex": true,
      "theta": -0.04793,
      "gamesPlayed": 14,
      "winRate": 0.3571
    },
    {
      "id": "zoe",
      "name": "Zoe",
      "ddKey": "Zoe",
      "roles": [
        "MID",
        "TOP",
        "JGL",
        "ADC"
      ],
      "flex": true,
      "theta": 0.05835,
      "gamesPlayed": 14,
      "winRate": 0.5714
    },
    {
      "id": "kled",
      "name": "Kled",
      "ddKey": "Kled",
      "roles": [
        "ADC",
        "MID",
        "JGL",
        "TOP"
      ],
      "flex": true,
      "theta": 0.0495,
      "gamesPlayed": 14,
      "winRate": 0.5714
    },
    {
      "id": "aurelion_sol",
      "name": "Aurelion Sol",
      "ddKey": "AurelionSol",
      "roles": [
        "MID",
        "TOP"
      ],
      "flex": true,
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
        "TOP",
        "MID",
        "ADC"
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
        "JGL",
        "SUP"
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
        "MID",
        "SUP",
        "ADC"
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
        "TOP",
        "SUP"
      ],
      "flex": true,
      "theta": -0.01928,
      "gamesPlayed": 8,
      "winRate": 0.375
    },
    {
      "id": "lissandra",
      "name": "Lissandra",
      "ddKey": "Lissandra",
      "roles": [
        "JGL",
        "ADC",
        "SUP"
      ],
      "flex": true,
      "theta": 0.06118,
      "gamesPlayed": 8,
      "winRate": 0.625
    },
    {
      "id": "shyvana",
      "name": "Shyvana",
      "ddKey": "Shyvana",
      "roles": [
        "ADC",
        "TOP",
        "MID"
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
        "MID",
        "SUP"
      ],
      "flex": true,
      "theta": -0.01399,
      "gamesPlayed": 7,
      "winRate": 0.4286
    },
    {
      "id": "urgot",
      "name": "Urgot",
      "ddKey": "Urgot",
      "roles": [
        "TOP",
        "ADC"
      ],
      "flex": true,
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
        "MID",
        "SUP",
        "JGL",
        "ADC"
      ],
      "flex": true,
      "theta": 0.05054,
      "gamesPlayed": 7,
      "winRate": 0.7143
    },
    {
      "id": "kog_maw",
      "name": "Kog'Maw",
      "ddKey": "KogMaw",
      "roles": [
        "ADC",
        "MID",
        "JGL"
      ],
      "flex": true,
      "theta": -0.04261,
      "gamesPlayed": 6,
      "winRate": 0.3333
    }
  ],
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
          "alistar": 0.266,
          "nautilus": 0.221,
          "annie": 0.221,
          "neeko": 0.242,
          "rakan": 0.195,
          "bard": 0.145,
          "karma": 0.245,
          "renata_glasc": 0.22,
          "taliyah": 0.22,
          "cassiopeia": 0.195
        },
        "JGL": {
          "ezreal": 0.267,
          "nami": 0.242,
          "corki": 0.196,
          "senna": 0.219,
          "nautilus": 0.174,
          "seraphine": 0.242,
          "sejuani": 0.195,
          "vi": 0.22,
          "lucian": 0.12,
          "varus": 0.197
        },
        "MID": {
          "skarner": 0.237,
          "corki": 0.28,
          "vi": 0.244,
          "yunara": 0.179,
          "wukong": 0.219,
          "trundle": 0.195,
          "poppy": 0.22,
          "jarvan_iv": 0.17,
          "xin_zhao": 0.141,
          "maokai": 0.169
        },
        "ADC": {
          "ambessa": 0.272,
          "rumble": 0.261,
          "gnar": 0.248,
          "renekton": 0.266,
          "k_sante": 0.17,
          "jarvan_iv": 0.195,
          "nocturne": 0.145,
          "sejuani": 0.195,
          "ezreal": 0.169,
          "wukong": 0.169
        },
        "SUP": {
          "orianna": 0.272,
          "aurora": 0.248,
          "sylas": 0.263,
          "renekton": 0.221,
          "yone": 0.196,
          "taliyah": 0.196,
          "ryze": 0.128,
          "k_sante": 0.196,
          "gnar": 0.265,
          "azir": 0.22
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
          "sion": 0.205,
          "rumble": 0.222,
          "k_sante": 0.263,
          "alistar": 0.221,
          "jayce": 0.219,
          "neeko": 0.224,
          "bard": 0.197,
          "rakan": 0.197,
          "ambessa": 0.203,
          "braum": 0.171
        },
        "JGL": {
          "xin_zhao": 0.28,
          "sejuani": 0.28,
          "ezreal": 0.244,
          "jhin": 0.151,
          "vi": 0.224,
          "wukong": 0.224,
          "ivern": 0.14,
          "maokai": 0.171,
          "pantheon": 0.171,
          "trundle": 0.171
        },
        "MID": {
          "karma": 0.219,
          "lucian": 0.195,
          "lulu": 0.17,
          "bard": 0.17,
          "corki": 0.224,
          "ezreal": 0.141,
          "varus": 0.197,
          "cassiopeia": 0.203,
          "azir": 0.203,
          "senna": 0.14
        },
        "ADC": {
          "ambessa": 0.242,
          "varus": 0.22,
          "renekton": 0.22,
          "shen": 0.169,
          "jhin": 0.171,
          "corki": 0.203,
          "sion": 0.14,
          "nocturne": 0.14,
          "xin_zhao": 0.078,
          "pantheon": 0.171
        },
        "SUP": {
          "taliyah": 0.277,
          "viktor": 0.238,
          "annie": 0.266,
          "orianna": 0.263,
          "ryze": 0.2,
          "azir": 0.196,
          "hwei": 0.219,
          "cassiopeia": 0.195,
          "neeko": 0.203,
          "syndra": 0.14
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
          "rumble": 0.28,
          "xin_zhao": 0.244,
          "jarvan_iv": 0.221,
          "jayce": 0.219,
          "gwen": 0.219,
          "nocturne": 0.219,
          "trundle": 0.22,
          "wukong": 0.245,
          "pantheon": 0.141,
          "jax": 0.14
        },
        "JGL": {
          "xin_zhao": 0.28,
          "jhin": 0.263,
          "sivir": 0.28,
          "skarner": 0.196,
          "pantheon": 0.219,
          "xayah": 0.219,
          "corki": 0.145,
          "lucian": 0.195,
          "sejuani": 0.113,
          "varus": 0.169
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
          "miss_fortune": 0.221,
          "gwen": 0.242,
          "jhin": 0.219,
          "xayah": 0.242,
          "ambessa": 0.219,
          "rumble": 0.17,
          "kai_sa": 0.197,
          "lucian": 0.169,
          "jax": 0.169,
          "ashe": 0.109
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
          "elise": 0.171,
          "lulu": 0.203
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
          "bard": 0.28,
          "lulu": 0.266,
          "alistar": 0.28,
          "rakan": 0.195,
          "neeko": 0.22,
          "k_sante": 0.197,
          "jax": 0.224,
          "seraphine": 0.197,
          "renekton": 0.14,
          "rell": 0.109
        },
        "JGL": {
          "xin_zhao": 0.248,
          "orianna": 0.28,
          "maokai": 0.265,
          "vi": 0.17,
          "pantheon": 0.22,
          "leblanc": 0.195,
          "ryze": 0.195,
          "azir": 0.195,
          "ahri": 0.195,
          "taliyah": 0.197
        },
        "MID": {
          "xin_zhao": 0.267,
          "taliyah": 0.242,
          "pantheon": 0.219,
          "aurora": 0.17,
          "jarvan_iv": 0.22,
          "skarner": 0.195,
          "ahri": 0.197,
          "wukong": 0.197,
          "orianna": 0.14,
          "hwei": 0.14
        },
        "ADC": {
          "k_sante": 0.28,
          "ezreal": 0.266,
          "varus": 0.263,
          "kai_sa": 0.196,
          "caitlyn": 0.195,
          "sion": 0.22,
          "kled": 0.197,
          "gnar": 0.197,
          "rumble": 0.14,
          "yasuo": 0.171
        },
        "SUP": {
          "yunara": 0.248,
          "leona": 0.263,
          "sivir": 0.28,
          "ezreal": 0.225,
          "alistar": 0.242,
          "rell": 0.174,
          "caitlyn": 0.219,
          "braum": 0.195,
          "kai_sa": 0.22,
          "ashe": 0.245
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
          "jayce": 0.225,
          "k_sante": 0.174,
          "gnar": 0.219,
          "gwen": 0.22,
          "corki": 0.17,
          "lucian": 0.145,
          "aatrox": 0.169,
          "kai_sa": 0.224,
          "rumble": 0.14,
          "jax": 0.203
        },
        "JGL": {
          "xin_zhao": 0.263,
          "sejuani": 0.272,
          "orianna": 0.219,
          "maokai": 0.245,
          "nidalee": 0.22,
          "taliyah": 0.197,
          "zyra": 0.078,
          "wukong": 0.203,
          "skarner": 0.14,
          "azir": 0.171
        },
        "MID": {
          "azir": 0.267,
          "rumble": 0.225,
          "ambessa": 0.244,
          "aurora": 0.2,
          "yone": 0.28,
          "taliyah": 0.28,
          "ahri": 0.242,
          "sylas": 0.195,
          "galio": 0.17,
          "viktor": 0.169
        },
        "ADC": {
          "xayah": 0.244,
          "ezreal": 0.225,
          "varus": 0.244,
          "jhin": 0.242,
          "rell": 0.179,
          "alistar": 0.242,
          "ashe": 0.196,
          "kalista": 0.265,
          "rakan": 0.169,
          "braum": 0.169
        },
        "SUP": {
          "poppy": 0.248,
          "rakan": 0.244,
          "rell": 0.263,
          "jarvan_iv": 0.242,
          "xin_zhao": 0.196,
          "wukong": 0.219,
          "alistar": 0.195,
          "pantheon": 0.197,
          "leona": 0.169,
          "renata_glasc": 0.224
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
          "ryze": 0.238,
          "wukong": 0.248,
          "taliyah": 0.194,
          "xin_zhao": 0.225,
          "nidalee": 0.221,
          "annie": 0.179,
          "viego": 0.12,
          "ahri": 0.145,
          "trundle": 0.224,
          "lillia": 0.14
        },
        "MID": {
          "yone": 0.244,
          "trundle": 0.167,
          "ahri": 0.2,
          "ryze": 0.263,
          "azir": 0.174,
          "jarvan_iv": 0.196,
          "xin_zhao": 0.196,
          "taliyah": 0.195,
          "wukong": 0.22,
          "sylas": 0.14
        },
        "ADC": {
          "ezreal": 0.244,
          "jhin": 0.216,
          "varus": 0.214,
          "ashe": 0.219,
          "ziggs": 0.174,
          "kalista": 0.219,
          "xayah": 0.196,
          "kai_sa": 0.113,
          "corki": 0.169,
          "caitlyn": 0.171
        },
        "SUP": {
          "alistar": 0.246,
          "leona": 0.207,
          "rakan": 0.255,
          "rell": 0.167,
          "nautilus": 0.205,
          "neeko": 0.263,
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
          "yunara": 0.23,
          "rumble": 0.266,
          "ambessa": 0.221,
          "gwen": 0.245,
          "sion": 0.195,
          "corki": 0.145,
          "gragas": 0.197,
          "ezreal": 0.169,
          "jayce": 0.171,
          "gnar": 0.171
        },
        "JGL": {
          "vi": 0.272,
          "pantheon": 0.263,
          "skarner": 0.219,
          "maokai": 0.196,
          "taliyah": 0.151,
          "azir": 0.17,
          "wukong": 0.169,
          "orianna": 0.141,
          "aurora": 0.141,
          "zyra": 0.203
        },
        "MID": {
          "k_sante": 0.194,
          "yone": 0.244,
          "azir": 0.221,
          "taliyah": 0.242,
          "rumble": 0.263,
          "sion": 0.179,
          "viktor": 0.141,
          "aurelion_sol": 0.224,
          "corki": 0.203,
          "ambessa": 0.14
        },
        "ADC": {
          "kai_sa": 0.28,
          "ezreal": 0.244,
          "varus": 0.242,
          "wukong": 0.221,
          "jarvan_iv": 0.221,
          "vi": 0.174,
          "pantheon": 0.151,
          "kalista": 0.195,
          "xayah": 0.195,
          "xin_zhao": 0.145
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
          "ambessa": 0.261,
          "jayce": 0.186,
          "trundle": 0.263,
          "rumble": 0.221,
          "jarvan_iv": 0.263,
          "gwen": 0.219,
          "wukong": 0.196,
          "gnar": 0.169,
          "xin_zhao": 0.141,
          "vi": 0.141
        },
        "JGL": {
          "wukong": 0.138,
          "pantheon": 0.2,
          "skarner": 0.2,
          "xin_zhao": 0.242,
          "ahri": 0.2,
          "naafiri": 0.174,
          "orianna": 0.219,
          "sejuani": 0.145,
          "viego": 0.22,
          "ryze": 0.195
        },
        "MID": {
          "ahri": 0.237,
          "ryze": 0.2,
          "azir": 0.174,
          "nautilus": 0.219,
          "bard": 0.196,
          "taliyah": 0.195,
          "karma": 0.197,
          "braum": 0.141,
          "neeko": 0.169,
          "viktor": 0.109
        },
        "ADC": {
          "miss_fortune": 0.214,
          "ezreal": 0.248,
          "varus": 0.248,
          "aurora": 0.28,
          "kai_sa": 0.158,
          "ambessa": 0.174,
          "rumble": 0.195,
          "gwen": 0.195,
          "ornn": 0.141,
          "sion": 0.169
        },
        "SUP": {
          "jhin": 0.266,
          "leona": 0.225,
          "braum": 0.263,
          "rakan": 0.158,
          "alistar": 0.242,
          "poppy": 0.219,
          "rell": 0.174,
          "corki": 0.22,
          "ezreal": 0.169,
          "neeko": 0.113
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
          "ambessa": 0.277,
          "nami": 0.246,
          "rumble": 0.28,
          "gnar": 0.238,
          "jayce": 0.28,
          "seraphine": 0.28,
          "lulu": 0.28,
          "bard": 0.219,
          "alistar": 0.196,
          "rakan": 0.242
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
          "rumble": 0.28,
          "viktor": 0.28,
          "azir": 0.246,
          "taliyah": 0.263,
          "yone": 0.263,
          "sion": 0.242,
          "gnar": 0.28,
          "corki": 0.219,
          "aurora": 0.174,
          "ryze": 0.195
        },
        "ADC": {
          "ezreal": 0.272,
          "varus": 0.258,
          "ashe": 0.272,
          "corki": 0.23,
          "jhin": 0.23,
          "miss_fortune": 0.248,
          "yunara": 0.28,
          "kalista": 0.28,
          "xayah": 0.263,
          "sivir": 0.221
        },
        "SUP": {
          "azir": 0.28,
          "leona": 0.261,
          "alistar": 0.28,
          "rakan": 0.263,
          "rell": 0.196,
          "braum": 0.219,
          "ryze": 0.196,
          "annie": 0.219,
          "galio": 0.17,
          "taliyah": 0.17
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
          "ambessa": 0.277,
          "yunara": 0.248,
          "k_sante": 0.2,
          "ezreal": 0.2,
          "rumble": 0.242,
          "corki": 0.174,
          "aurora": 0.145,
          "kai_sa": 0.195,
          "caitlyn": 0.17,
          "gwen": 0.141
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
          "rumble": 0.267,
          "azir": 0.238,
          "yone": 0.272,
          "taliyah": 0.28,
          "ahri": 0.2,
          "k_sante": 0.174,
          "sion": 0.17,
          "renekton": 0.22,
          "ambessa": 0.197,
          "aurora": 0.109
        },
        "ADC": {
          "azir": 0.208,
          "ezreal": 0.238,
          "kai_sa": 0.244,
          "ryze": 0.2,
          "taliyah": 0.242,
          "corki": 0.22,
          "varus": 0.169,
          "xayah": 0.169,
          "yone": 0.169,
          "akali": 0.169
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
