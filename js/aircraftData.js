(function attachAircraftData(global) {
  const aircraft = [
  {
    "manufacturer": "Aerospatiale",
    "model": "ATR 42-320",
    "price": 122121,
    "capacity": 46,
    "range": 1945,
    "speedKph": 483,
    "fuelPerKm": 9.9,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Aerospatiale",
    "model": "ATR 42-500",
    "price": 122750,
    "capacity": 50,
    "range": 1611,
    "speedKph": 550,
    "fuelPerKm": 14.88,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Aerospatiale",
    "model": "ATR 42-400",
    "price": 133060,
    "capacity": 48,
    "range": 1945,
    "speedKph": 504,
    "fuelPerKm": 14.4,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Aerospatiale",
    "model": "SN-601 Corvette",
    "price": 149020,
    "capacity": 14,
    "range": 2555,
    "speedKph": 684,
    "fuelPerKm": 7.6,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Aerospatiale",
    "model": "ATR 42-600",
    "price": 208303,
    "capacity": 50,
    "range": 2000,
    "speedKph": 559,
    "fuelPerKm": 14.25,
    "co2PerKm": 0.19
  },
  {
    "manufacturer": "Aerospatiale",
    "model": "ATR 72-500",
    "price": 365902,
    "capacity": 64,
    "range": 1650,
    "speedKph": 553,
    "fuelPerKm": 11.44,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Aerospatiale",
    "model": "N262",
    "price": 493000,
    "capacity": 29,
    "range": 1100,
    "speedKph": 346,
    "fuelPerKm": 16.49,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Aerospatiale",
    "model": "ATR 72-200",
    "price": 494675,
    "capacity": 64,
    "range": 2665,
    "speedKph": 456,
    "fuelPerKm": 9.3,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Aerospatiale",
    "model": "ATR 72-210",
    "price": 513873,
    "capacity": 62,
    "range": 2800,
    "speedKph": 485,
    "fuelPerKm": 9.1,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Aerospatiale",
    "model": "ATR 42-300",
    "price": 714000,
    "capacity": 42,
    "range": 1945,
    "speedKph": 524,
    "fuelPerKm": 19.08,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Aerospatiale",
    "model": "ATR 72-600",
    "price": 928466,
    "capacity": 74,
    "range": 2800,
    "speedKph": 613,
    "fuelPerKm": 8.56,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Aerospatiale",
    "model": "Concorde",
    "price": 407808000,
    "capacity": 120,
    "range": 7500,
    "speedKph": 1933,
    "fuelPerKm": 32.9,
    "co2PerKm": 0.35
  },
  {
    "manufacturer": "Airbus",
    "model": "A220-100",
    "price": 3234528,
    "capacity": 135,
    "range": 5750,
    "speedKph": 967,
    "fuelPerKm": 10.6,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Airbus",
    "model": "A318-100",
    "price": 4380431,
    "capacity": 117,
    "range": 6020,
    "speedKph": 835,
    "fuelPerKm": 8.4,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Airbus",
    "model": "A319-200",
    "price": 5093525,
    "capacity": 117,
    "range": 7000,
    "speedKph": 835,
    "fuelPerKm": 8.4,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Airbus",
    "model": "A220-300",
    "price": 5619831,
    "capacity": 160,
    "range": 6110,
    "speedKph": 967,
    "fuelPerKm": 12.72,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Airbus",
    "model": "A320-200",
    "price": 6770196,
    "capacity": 164,
    "range": 5700,
    "speedKph": 881,
    "fuelPerKm": 11.55,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Airbus",
    "model": "A319NEO",
    "price": 6845472,
    "capacity": 160,
    "range": 6950,
    "speedKph": 949,
    "fuelPerKm": 11,
    "co2PerKm": 0.08
  },
  {
    "manufacturer": "Airbus",
    "model": "A321-200",
    "price": 8154432,
    "capacity": 220,
    "range": 6000,
    "speedKph": 835,
    "fuelPerKm": 18.9,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Airbus",
    "model": "A300B2-200",
    "price": 11605297,
    "capacity": 269,
    "range": 3430,
    "speedKph": 864,
    "fuelPerKm": 19.08,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Airbus",
    "model": "A320-NEO",
    "price": 14770196,
    "capacity": 164,
    "range": 7000,
    "speedKph": 893,
    "fuelPerKm": 7.07,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Airbus",
    "model": "A340-200",
    "price": 15688189,
    "capacity": 239,
    "range": 14800,
    "speedKph": 950,
    "fuelPerKm": 18.18,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Airbus",
    "model": "A300B4-200",
    "price": 21315852,
    "capacity": 269,
    "range": 6300,
    "speedKph": 864,
    "fuelPerKm": 19.08,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Airbus",
    "model": "A321-NEO",
    "price": 22760999,
    "capacity": 189,
    "range": 7250,
    "speedKph": 893,
    "fuelPerKm": 10.1,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Airbus",
    "model": "A300-600",
    "price": 24683135,
    "capacity": 267,
    "range": 6670,
    "speedKph": 980,
    "fuelPerKm": 17.17,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Airbus",
    "model": "A310-200",
    "price": 27466560,
    "capacity": 280,
    "range": 6800,
    "speedKph": 935,
    "fuelPerKm": 17.28,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Airbus",
    "model": "A300-600R",
    "price": 27773153,
    "capacity": 267,
    "range": 7505,
    "speedKph": 963,
    "fuelPerKm": 18.02,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Airbus",
    "model": "A321-XLR",
    "price": 29990999,
    "capacity": 220,
    "range": 8900,
    "speedKph": 920,
    "fuelPerKm": 14.14,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Airbus",
    "model": "A310-300",
    "price": 38776320,
    "capacity": 280,
    "range": 9600,
    "speedKph": 935,
    "fuelPerKm": 17.28,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Airbus",
    "model": "A330-300",
    "price": 43330073,
    "capacity": 335,
    "range": 10000,
    "speedKph": 958,
    "fuelPerKm": 19.26,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Airbus",
    "model": "A330-200",
    "price": 43631874,
    "capacity": 253,
    "range": 12500,
    "speedKph": 958,
    "fuelPerKm": 18.19,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Airbus",
    "model": "A340-300",
    "price": 55469568,
    "capacity": 335,
    "range": 14000,
    "speedKph": 1004,
    "fuelPerKm": 21.4,
    "co2PerKm": 0.25
  },
  {
    "manufacturer": "Airbus",
    "model": "A350-800",
    "price": 62240270,
    "capacity": 270,
    "range": 14500,
    "speedKph": 860,
    "fuelPerKm": 15.98,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Airbus",
    "model": "A340-500",
    "price": 66262163,
    "capacity": 313,
    "range": 14500,
    "speedKph": 862,
    "fuelPerKm": 17.1,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "Airbus",
    "model": "A340-600",
    "price": 69887329,
    "capacity": 380,
    "range": 14630,
    "speedKph": 871,
    "fuelPerKm": 20.68,
    "co2PerKm": 0.28
  },
  {
    "manufacturer": "Airbus",
    "model": "A350-900",
    "price": 70503048,
    "capacity": 314,
    "range": 14500,
    "speedKph": 860,
    "fuelPerKm": 15.98,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Airbus",
    "model": "A350-1000",
    "price": 77538384,
    "capacity": 350,
    "range": 14800,
    "speedKph": 860,
    "fuelPerKm": 15.98,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Airbus",
    "model": "A350-900R",
    "price": 82723576,
    "capacity": 314,
    "range": 14500,
    "speedKph": 860,
    "fuelPerKm": 15.98,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Airbus",
    "model": "A330-800neo",
    "price": 85325684,
    "capacity": 406,
    "range": 13900,
    "speedKph": 801,
    "fuelPerKm": 12,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Airbus",
    "model": "A350-900ULR",
    "price": 91723576,
    "capacity": 300,
    "range": 18000,
    "speedKph": 848,
    "fuelPerKm": 13.16,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Airbus",
    "model": "A330-900neo",
    "price": 109315468,
    "capacity": 440,
    "range": 12130,
    "speedKph": 801,
    "fuelPerKm": 13,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Airbus",
    "model": "A380-800",
    "price": 215629503,
    "capacity": 600,
    "range": 14500,
    "speedKph": 1049,
    "fuelPerKm": 22.26,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Antonov",
    "model": "An-74VIP",
    "price": 100722,
    "capacity": 12,
    "range": 3300,
    "speedKph": 539,
    "fuelPerKm": 7.68,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Antonov",
    "model": "An-74-200",
    "price": 134296,
    "capacity": 16,
    "range": 3300,
    "speedKph": 539,
    "fuelPerKm": 10.56,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Antonov",
    "model": "An-140",
    "price": 577938,
    "capacity": 52,
    "range": 2420,
    "speedKph": 446,
    "fuelPerKm": 6.72,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Antonov",
    "model": "An-74TK-100",
    "price": 661308,
    "capacity": 52,
    "range": 2750,
    "speedKph": 539,
    "fuelPerKm": 7.68,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Antonov",
    "model": "An-10",
    "price": 1104705,
    "capacity": 100,
    "range": 4075,
    "speedKph": 728,
    "fuelPerKm": 14.98,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Antonov",
    "model": "An-12",
    "price": 1192364,
    "capacity": 124,
    "range": 3600,
    "speedKph": 663,
    "fuelPerKm": 12.6,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Antonov",
    "model": "An-10A",
    "price": 1215176,
    "capacity": 110,
    "range": 4075,
    "speedKph": 728,
    "fuelPerKm": 14.98,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Antonov",
    "model": "An-74TK-300",
    "price": 1550016,
    "capacity": 60,
    "range": 3600,
    "speedKph": 582,
    "fuelPerKm": 5.7,
    "co2PerKm": 0.08
  },
  {
    "manufacturer": "Beechcraft",
    "model": "1900D",
    "price": 111024,
    "capacity": 19,
    "range": 2776,
    "speedKph": 470,
    "fuelPerKm": 13.65,
    "co2PerKm": 0.19
  },
  {
    "manufacturer": "Beechcraft",
    "model": "1900",
    "price": 119896,
    "capacity": 19,
    "range": 2907,
    "speedKph": 500,
    "fuelPerKm": 9.36,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Beechcraft",
    "model": "King Air 350i",
    "price": 187000,
    "capacity": 11,
    "range": 3340,
    "speedKph": 626,
    "fuelPerKm": 16.16,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Beechcraft",
    "model": "1900C",
    "price": 323000,
    "capacity": 19,
    "range": 2500,
    "speedKph": 553,
    "fuelPerKm": 15.2,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Boeing",
    "model": "B377 Strato",
    "price": 788066,
    "capacity": 117,
    "range": 6760,
    "speedKph": 574,
    "fuelPerKm": 29,
    "co2PerKm": 0.3
  },
  {
    "manufacturer": "Boeing",
    "model": "B727-100",
    "price": 1364217,
    "capacity": 131,
    "range": 3056,
    "speedKph": 1009,
    "fuelPerKm": 13,
    "co2PerKm": 0.17
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-100",
    "price": 1514699,
    "capacity": 118,
    "range": 3440,
    "speedKph": 796,
    "fuelPerKm": 12.12,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-200C",
    "price": 1580983,
    "capacity": 110,
    "range": 4622,
    "speedKph": 772,
    "fuelPerKm": 13.44,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-500",
    "price": 1856353,
    "capacity": 123,
    "range": 4449,
    "speedKph": 718,
    "fuelPerKm": 11.7,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-200Adv",
    "price": 1893733,
    "capacity": 102,
    "range": 5473,
    "speedKph": 858,
    "fuelPerKm": 13.39,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-200",
    "price": 2217362,
    "capacity": 130,
    "range": 4170,
    "speedKph": 958,
    "fuelPerKm": 13.08,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Boeing",
    "model": "B717-200",
    "price": 2238611,
    "capacity": 134,
    "range": 3815,
    "speedKph": 761,
    "fuelPerKm": 8.46,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-600",
    "price": 2460985,
    "capacity": 110,
    "range": 5648,
    "speedKph": 762,
    "fuelPerKm": 11.4,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-300",
    "price": 2464401,
    "capacity": 128,
    "range": 4707,
    "speedKph": 795,
    "fuelPerKm": 12,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-700C",
    "price": 3118288,
    "capacity": 120,
    "range": 5940,
    "speedKph": 831,
    "fuelPerKm": 11.11,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-400",
    "price": 3282313,
    "capacity": 159,
    "range": 4010,
    "speedKph": 733,
    "fuelPerKm": 14,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-700",
    "price": 4085576,
    "capacity": 149,
    "range": 6230,
    "speedKph": 762,
    "fuelPerKm": 10.45,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Boeing",
    "model": "B707",
    "price": 4169974,
    "capacity": 144,
    "range": 9913,
    "speedKph": 1006,
    "fuelPerKm": 18.36,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-800",
    "price": 4407858,
    "capacity": 184,
    "range": 7000,
    "speedKph": 725,
    "fuelPerKm": 9.4,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Boeing",
    "model": "B727-200",
    "price": 4883110,
    "capacity": 189,
    "range": 4450,
    "speedKph": 972,
    "fuelPerKm": 15.15,
    "co2PerKm": 0.19
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-900",
    "price": 5535200,
    "capacity": 177,
    "range": 3815,
    "speedKph": 836,
    "fuelPerKm": 10.1,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-700ER",
    "price": 5656525,
    "capacity": 126,
    "range": 10200,
    "speedKph": 770,
    "fuelPerKm": 10.78,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Boeing",
    "model": "B757-300",
    "price": 7002640,
    "capacity": 243,
    "range": 6421,
    "speedKph": 842,
    "fuelPerKm": 15.81,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Boeing",
    "model": "B767-200",
    "price": 7882711,
    "capacity": 224,
    "range": 7300,
    "speedKph": 1013,
    "fuelPerKm": 18.19,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Boeing",
    "model": "B737-900ER",
    "price": 9225912,
    "capacity": 215,
    "range": 5925,
    "speedKph": 831,
    "fuelPerKm": 11.11,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Boeing",
    "model": "B757-200",
    "price": 9723701,
    "capacity": 200,
    "range": 7222,
    "speedKph": 842,
    "fuelPerKm": 11.16,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Boeing",
    "model": "B767-200ER",
    "price": 14114834,
    "capacity": 224,
    "range": 12200,
    "speedKph": 995,
    "fuelPerKm": 16.32,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Boeing",
    "model": "B737 MAX 7",
    "price": 17346513,
    "capacity": 160,
    "range": 6850,
    "speedKph": 881,
    "fuelPerKm": 7.21,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Boeing",
    "model": "B737 MAX 8",
    "price": 18011300,
    "capacity": 180,
    "range": 6500,
    "speedKph": 881,
    "fuelPerKm": 7.21,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Boeing",
    "model": "B737 MAX 9",
    "price": 18849600,
    "capacity": 200,
    "range": 7000,
    "speedKph": 881,
    "fuelPerKm": 7.21,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Boeing",
    "model": "B787-8",
    "price": 19411920,
    "capacity": 250,
    "range": 14500,
    "speedKph": 813,
    "fuelPerKm": 14.4,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Boeing",
    "model": "B737 MAX 10",
    "price": 19649600,
    "capacity": 225,
    "range": 7000,
    "speedKph": 881,
    "fuelPerKm": 7.21,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Boeing",
    "model": "B767-300",
    "price": 23356202,
    "capacity": 269,
    "range": 7300,
    "speedKph": 945,
    "fuelPerKm": 20.33,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "Boeing",
    "model": "B767-300ER",
    "price": 33435451,
    "capacity": 269,
    "range": 11065,
    "speedKph": 936,
    "fuelPerKm": 20.2,
    "co2PerKm": 0.25
  },
  {
    "manufacturer": "Boeing",
    "model": "B767-400ER",
    "price": 33694208,
    "capacity": 304,
    "range": 10415,
    "speedKph": 928,
    "fuelPerKm": 21.42,
    "co2PerKm": 0.26
  },
  {
    "manufacturer": "Boeing",
    "model": "B747SP",
    "price": 40824000,
    "capacity": 350,
    "range": 10800,
    "speedKph": 980,
    "fuelPerKm": 20.24,
    "co2PerKm": 0.26
  },
  {
    "manufacturer": "Boeing",
    "model": "B747-100",
    "price": 44393752,
    "capacity": 366,
    "range": 9800,
    "speedKph": 938,
    "fuelPerKm": 23.32,
    "co2PerKm": 0.28
  },
  {
    "manufacturer": "Boeing",
    "model": "B747-200B",
    "price": 57530678,
    "capacity": 366,
    "range": 12700,
    "speedKph": 839,
    "fuelPerKm": 21.34,
    "co2PerKm": 0.28
  },
  {
    "manufacturer": "Boeing",
    "model": "B777-200",
    "price": 60803647,
    "capacity": 400,
    "range": 9695,
    "speedKph": 950,
    "fuelPerKm": 18.54,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Boeing",
    "model": "B747-300",
    "price": 63231515,
    "capacity": 412,
    "range": 12400,
    "speedKph": 973,
    "fuelPerKm": 22.66,
    "co2PerKm": 0.28
  },
  {
    "manufacturer": "Boeing",
    "model": "B777-200LR",
    "price": 65912406,
    "capacity": 300,
    "range": 14500,
    "speedKph": 986,
    "fuelPerKm": 19.19,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "Boeing",
    "model": "B777-300ER",
    "price": 68243786,
    "capacity": 350,
    "range": 14685,
    "speedKph": 1036,
    "fuelPerKm": 19.19,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "Boeing",
    "model": "B787-9",
    "price": 69997851,
    "capacity": 290,
    "range": 14500,
    "speedKph": 813,
    "fuelPerKm": 14.4,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Boeing",
    "model": "B747-400C",
    "price": 72722924,
    "capacity": 410,
    "range": 13360,
    "speedKph": 1010,
    "fuelPerKm": 22.05,
    "co2PerKm": 0.26
  },
  {
    "manufacturer": "Boeing",
    "model": "B787-10",
    "price": 72795638,
    "capacity": 440,
    "range": 12000,
    "speedKph": 860,
    "fuelPerKm": 18.05,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Boeing",
    "model": "B777-8X",
    "price": 77983382,
    "capacity": 350,
    "range": 16100,
    "speedKph": 951,
    "fuelPerKm": 19.6,
    "co2PerKm": 0.25
  },
  {
    "manufacturer": "Boeing",
    "model": "B747-400D",
    "price": 80125136,
    "capacity": 568,
    "range": 2905,
    "speedKph": 1010,
    "fuelPerKm": 23.98,
    "co2PerKm": 0.28
  },
  {
    "manufacturer": "Boeing",
    "model": "B777-200ER",
    "price": 84172921,
    "capacity": 400,
    "range": 14260,
    "speedKph": 1014,
    "fuelPerKm": 19.19,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "Boeing",
    "model": "B777-300",
    "price": 89987157,
    "capacity": 451,
    "range": 11135,
    "speedKph": 878,
    "fuelPerKm": 17.67,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "Boeing",
    "model": "B777-9X",
    "price": 91150989,
    "capacity": 406,
    "range": 14500,
    "speedKph": 931,
    "fuelPerKm": 21.56,
    "co2PerKm": 0.28
  },
  {
    "manufacturer": "Boeing",
    "model": "B747-400",
    "price": 92136845,
    "capacity": 416,
    "range": 14500,
    "speedKph": 982,
    "fuelPerKm": 22.89,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Boeing",
    "model": "B747-400ER",
    "price": 97556659,
    "capacity": 416,
    "range": 14500,
    "speedKph": 866,
    "fuelPerKm": 20.16,
    "co2PerKm": 0.26
  },
  {
    "manufacturer": "Boeing",
    "model": "B747-8",
    "price": 121097727,
    "capacity": 467,
    "range": 14815,
    "speedKph": 1097,
    "fuelPerKm": 21.84,
    "co2PerKm": 0.26
  },
  {
    "manufacturer": "Boeing",
    "model": "B777-300LR",
    "price": 131844032,
    "capacity": 451,
    "range": 14500,
    "speedKph": 1026,
    "fuelPerKm": 21.63,
    "co2PerKm": 0.26
  },
  {
    "manufacturer": "Bombardier",
    "model": "DHC-8-Q200",
    "price": 124381,
    "capacity": 37,
    "range": 1713,
    "speedKph": 510,
    "fuelPerKm": 16.15,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Bombardier",
    "model": "DHC-8-100",
    "price": 127710,
    "capacity": 37,
    "range": 1889,
    "speedKph": 480,
    "fuelPerKm": 15.84,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Bombardier",
    "model": "Learjet 25B",
    "price": 137633,
    "capacity": 8,
    "range": 2684,
    "speedKph": 789,
    "fuelPerKm": 6.65,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Bombardier",
    "model": "DHC-8-Q300",
    "price": 180374,
    "capacity": 50,
    "range": 1558,
    "speedKph": 512,
    "fuelPerKm": 13.86,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Bombardier",
    "model": "Challenger 300",
    "price": 223915,
    "capacity": 16,
    "range": 3000,
    "speedKph": 945,
    "fuelPerKm": 10.1,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Bombardier",
    "model": "DHC-7",
    "price": 259197,
    "capacity": 54,
    "range": 1400,
    "speedKph": 396,
    "fuelPerKm": 14.7,
    "co2PerKm": 0.19
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 100",
    "price": 416025,
    "capacity": 50,
    "range": 2417,
    "speedKph": 840,
    "fuelPerKm": 7.56,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Bombardier",
    "model": "Challenger 600",
    "price": 439374,
    "capacity": 19,
    "range": 5925,
    "speedKph": 863,
    "fuelPerKm": 6.3,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 100ER",
    "price": 526012,
    "capacity": 50,
    "range": 3056,
    "speedKph": 840,
    "fuelPerKm": 7.56,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Bombardier",
    "model": "Challenger 601",
    "price": 552716,
    "capacity": 19,
    "range": 6236,
    "speedKph": 825,
    "fuelPerKm": 5.4,
    "co2PerKm": 0.08
  },
  {
    "manufacturer": "Bombardier",
    "model": "Challenger 605",
    "price": 558459,
    "capacity": 12,
    "range": 7491,
    "speedKph": 799,
    "fuelPerKm": 4.6,
    "co2PerKm": 0.06
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 200",
    "price": 621621,
    "capacity": 50,
    "range": 3500,
    "speedKph": 802,
    "fuelPerKm": 6.72,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Bombardier",
    "model": "Global 7500",
    "price": 630386,
    "capacity": 19,
    "range": 14260,
    "speedKph": 898,
    "fuelPerKm": 8.37,
    "co2PerKm": 0.06
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 100LR",
    "price": 638581,
    "capacity": 50,
    "range": 3710,
    "speedKph": 840,
    "fuelPerKm": 7.56,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Bombardier",
    "model": "Global 8000",
    "price": 651042,
    "capacity": 17,
    "range": 14631,
    "speedKph": 898,
    "fuelPerKm": 7.44,
    "co2PerKm": 0.06
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 200LR",
    "price": 659451,
    "capacity": 50,
    "range": 3713,
    "speedKph": 802,
    "fuelPerKm": 6.72,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Bombardier",
    "model": "DHC-8-Q400",
    "price": 804752,
    "capacity": 70,
    "range": 2522,
    "speedKph": 734,
    "fuelPerKm": 9.9,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 701",
    "price": 1052956,
    "capacity": 70,
    "range": 2655,
    "speedKph": 879,
    "fuelPerKm": 9.36,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "Challenger 604",
    "price": 1143957,
    "capacity": 19,
    "range": 9680,
    "speedKph": 800,
    "fuelPerKm": 4.6,
    "co2PerKm": 0.06
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 700",
    "price": 1174846,
    "capacity": 68,
    "range": 3121,
    "speedKph": 794,
    "fuelPerKm": 8.82,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 701ER",
    "price": 1271479,
    "capacity": 70,
    "range": 3206,
    "speedKph": 879,
    "fuelPerKm": 9.36,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 700NG",
    "price": 1335683,
    "capacity": 70,
    "range": 2735,
    "speedKph": 840,
    "fuelPerKm": 7.92,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 702",
    "price": 1347617,
    "capacity": 78,
    "range": 3121,
    "speedKph": 859,
    "fuelPerKm": 9.36,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 705",
    "price": 1352951,
    "capacity": 75,
    "range": 3184,
    "speedKph": 879,
    "fuelPerKm": 9.36,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 700ER",
    "price": 1383766,
    "capacity": 68,
    "range": 3676,
    "speedKph": 794,
    "fuelPerKm": 8.82,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 701LR",
    "price": 1470569,
    "capacity": 70,
    "range": 3708,
    "speedKph": 879,
    "fuelPerKm": 9.36,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 900NG",
    "price": 1498256,
    "capacity": 88,
    "range": 2421,
    "speedKph": 838,
    "fuelPerKm": 7.28,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 900",
    "price": 1530636,
    "capacity": 86,
    "range": 2956,
    "speedKph": 837,
    "fuelPerKm": 8.19,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 705ER",
    "price": 1544590,
    "capacity": 75,
    "range": 3635,
    "speedKph": 879,
    "fuelPerKm": 9.36,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 705LR",
    "price": 1573060,
    "capacity": 75,
    "range": 3702,
    "speedKph": 879,
    "fuelPerKm": 9.36,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 1000",
    "price": 1819929,
    "capacity": 100,
    "range": 2760,
    "speedKph": 877,
    "fuelPerKm": 8.32,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 900ER",
    "price": 1823606,
    "capacity": 90,
    "range": 3488,
    "speedKph": 808,
    "fuelPerKm": 8.19,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "CRJ 900LR",
    "price": 2092337,
    "capacity": 90,
    "range": 4002,
    "speedKph": 808,
    "fuelPerKm": 8.19,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Bombardier",
    "model": "C S100",
    "price": 2697150,
    "capacity": 110,
    "range": 5463,
    "speedKph": 905,
    "fuelPerKm": 12.96,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Bombardier",
    "model": "CL-44D",
    "price": 3613052,
    "capacity": 160,
    "range": 4855,
    "speedKph": 711,
    "fuelPerKm": 13.13,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Bombardier",
    "model": "C S300",
    "price": 4984356,
    "capacity": 135,
    "range": 5463,
    "speedKph": 905,
    "fuelPerKm": 15.12,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "British Aerospace",
    "model": "Jetstream 31",
    "price": 323000,
    "capacity": 19,
    "range": 1260,
    "speedKph": 405,
    "fuelPerKm": 16.83,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "British Aerospace",
    "model": "Jetstream 41",
    "price": 510000,
    "capacity": 30,
    "range": 1433,
    "speedKph": 541,
    "fuelPerKm": 14.4,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "British Aerospace",
    "model": "BAe 146-300",
    "price": 527912,
    "capacity": 112,
    "range": 2400,
    "speedKph": 702,
    "fuelPerKm": 17.67,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "British Aerospace",
    "model": "BAe146",
    "price": 762450,
    "capacity": 85,
    "range": 2000,
    "speedKph": 675,
    "fuelPerKm": 9.3,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Cessna",
    "model": "172",
    "price": 51000,
    "capacity": 3,
    "range": 1000,
    "speedKph": 221,
    "fuelPerKm": 3.76,
    "co2PerKm": 0.05
  },
  {
    "manufacturer": "Cessna",
    "model": "208B",
    "price": 238000,
    "capacity": 14,
    "range": 2000,
    "speedKph": 327,
    "fuelPerKm": 10.7,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Cessna",
    "model": "Citation X",
    "price": 378968,
    "capacity": 12,
    "range": 6020,
    "speedKph": 947,
    "fuelPerKm": 7.68,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "COMAC",
    "model": "ARJ21-700",
    "price": 1028514,
    "capacity": 78,
    "range": 2200,
    "speedKph": 930,
    "fuelPerKm": 9.27,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "COMAC",
    "model": "ARJ21-900",
    "price": 1130706,
    "capacity": 98,
    "range": 2200,
    "speedKph": 930,
    "fuelPerKm": 10.3,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "COMAC",
    "model": "ARJ21-700ER",
    "price": 1513551,
    "capacity": 78,
    "range": 3700,
    "speedKph": 930,
    "fuelPerKm": 10.3,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "COMAC",
    "model": "C919",
    "price": 6517748,
    "capacity": 168,
    "range": 5555,
    "speedKph": 980,
    "fuelPerKm": 11.44,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Embraer",
    "model": "Phenom 100",
    "price": 68000,
    "capacity": 4,
    "range": 2182,
    "speedKph": 708,
    "fuelPerKm": 7.2,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Embraer",
    "model": "EMB 121 Xingu I",
    "price": 85000,
    "capacity": 5,
    "range": 2352,
    "speedKph": 329,
    "fuelPerKm": 7.76,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Embraer",
    "model": "Phenom 300",
    "price": 102000,
    "capacity": 6,
    "range": 3334,
    "speedKph": 851,
    "fuelPerKm": 8.72,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Embraer",
    "model": "Legacy 450",
    "price": 110501,
    "capacity": 7,
    "range": 4260,
    "speedKph": 837,
    "fuelPerKm": 7.6,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Embraer",
    "model": "Legacy 500",
    "price": 128115,
    "capacity": 8,
    "range": 5186,
    "speedKph": 837,
    "fuelPerKm": 7.6,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Embraer",
    "model": "EMB 120",
    "price": 134440,
    "capacity": 30,
    "range": 1481,
    "speedKph": 541,
    "fuelPerKm": 13.16,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Embraer",
    "model": "Praetor 500",
    "price": 198115,
    "capacity": 7,
    "range": 6186,
    "speedKph": 837,
    "fuelPerKm": 7.6,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Embraer",
    "model": "Praetor 600",
    "price": 218115,
    "capacity": 8,
    "range": 7441,
    "speedKph": 794,
    "fuelPerKm": 8,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 135ER",
    "price": 352585,
    "capacity": 37,
    "range": 2650,
    "speedKph": 910,
    "fuelPerKm": 9.54,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Embraer",
    "model": "Legacy 600",
    "price": 360159,
    "capacity": 13,
    "range": 6060,
    "speedKph": 784,
    "fuelPerKm": 8,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Embraer",
    "model": "Lineage 1000",
    "price": 385854,
    "capacity": 19,
    "range": 8344,
    "speedKph": 924,
    "fuelPerKm": 10.9,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 135LR",
    "price": 417514,
    "capacity": 37,
    "range": 3138,
    "speedKph": 910,
    "fuelPerKm": 7.42,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 145ER",
    "price": 442288,
    "capacity": 50,
    "range": 2445,
    "speedKph": 866,
    "fuelPerKm": 7.35,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 140LR",
    "price": 477675,
    "capacity": 44,
    "range": 3019,
    "speedKph": 910,
    "fuelPerKm": 7.42,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 145LR",
    "price": 519169,
    "capacity": 50,
    "range": 2870,
    "speedKph": 883,
    "fuelPerKm": 7.14,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 145XR",
    "price": 1129212,
    "capacity": 50,
    "range": 3705,
    "speedKph": 909,
    "fuelPerKm": 5.15,
    "co2PerKm": 0.06
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 190-200",
    "price": 1598528,
    "capacity": 122,
    "range": 2593,
    "speedKph": 870,
    "fuelPerKm": 10.1,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 170-200",
    "price": 1734433,
    "capacity": 88,
    "range": 3334,
    "speedKph": 891,
    "fuelPerKm": 9.54,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 170-100",
    "price": 1839550,
    "capacity": 80,
    "range": 3334,
    "speedKph": 891,
    "fuelPerKm": 8.48,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 190-100",
    "price": 1853174,
    "capacity": 110,
    "range": 3334,
    "speedKph": 870,
    "fuelPerKm": 10.1,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 170-200LR",
    "price": 2023158,
    "capacity": 88,
    "range": 3889,
    "speedKph": 891,
    "fuelPerKm": 9.54,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 190-200LR",
    "price": 2055338,
    "capacity": 122,
    "range": 3334,
    "speedKph": 870,
    "fuelPerKm": 10.1,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 170-100LR",
    "price": 2145774,
    "capacity": 80,
    "range": 3889,
    "speedKph": 891,
    "fuelPerKm": 8.48,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 170-200AR",
    "price": 2172603,
    "capacity": 85,
    "range": 3706,
    "speedKph": 891,
    "fuelPerKm": 8.48,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 190-100LR",
    "price": 2367883,
    "capacity": 110,
    "range": 4260,
    "speedKph": 870,
    "fuelPerKm": 10.1,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 190-100AR",
    "price": 2472381,
    "capacity": 110,
    "range": 4448,
    "speedKph": 870,
    "fuelPerKm": 10.1,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 170-100AR",
    "price": 2512492,
    "capacity": 78,
    "range": 3892,
    "speedKph": 891,
    "fuelPerKm": 7.42,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Embraer",
    "model": "ERJ 190-200AR",
    "price": 2825347,
    "capacity": 120,
    "range": 4077,
    "speedKph": 870,
    "fuelPerKm": 9.09,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Embraer",
    "model": "E175-E2",
    "price": 3197562,
    "capacity": 80,
    "range": 3820,
    "speedKph": 966,
    "fuelPerKm": 11.33,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Embraer",
    "model": "E190-E2",
    "price": 3387562,
    "capacity": 97,
    "range": 3820,
    "speedKph": 905,
    "fuelPerKm": 11.11,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Embraer",
    "model": "E195-E2",
    "price": 4216798,
    "capacity": 120,
    "range": 3820,
    "speedKph": 905,
    "fuelPerKm": 13.13,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Fokker",
    "model": "F27-600",
    "price": 127943,
    "capacity": 44,
    "range": 1890,
    "speedKph": 392,
    "fuelPerKm": 14.72,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Fokker",
    "model": "F27-200",
    "price": 135138,
    "capacity": 40,
    "range": 1926,
    "speedKph": 451,
    "fuelPerKm": 16,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Fokker",
    "model": "F27-500",
    "price": 336145,
    "capacity": 52,
    "range": 1826,
    "speedKph": 482,
    "fuelPerKm": 15.64,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Fokker",
    "model": "F28-1000",
    "price": 660013,
    "capacity": 65,
    "range": 2000,
    "speedKph": 908,
    "fuelPerKm": 10.2,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Fokker",
    "model": "F27-400",
    "price": 680000,
    "capacity": 40,
    "range": 1468,
    "speedKph": 412,
    "fuelPerKm": 17.1,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "Fokker",
    "model": "F28-6000",
    "price": 707020,
    "capacity": 85,
    "range": 1650,
    "speedKph": 767,
    "fuelPerKm": 9.1,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Fokker",
    "model": "F28-3000",
    "price": 711521,
    "capacity": 65,
    "range": 1900,
    "speedKph": 902,
    "fuelPerKm": 9.18,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Fokker",
    "model": "Fokker 50",
    "price": 718458,
    "capacity": 58,
    "range": 2055,
    "speedKph": 624,
    "fuelPerKm": 6.79,
    "co2PerKm": 0.09
  },
  {
    "manufacturer": "Fokker",
    "model": "Fokker 70",
    "price": 725120,
    "capacity": 70,
    "range": 2040,
    "speedKph": 817,
    "fuelPerKm": 9.45,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Fokker",
    "model": "F27-100",
    "price": 748000,
    "capacity": 44,
    "range": 1315,
    "speedKph": 466,
    "fuelPerKm": 18.05,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "Fokker",
    "model": "F28-4000",
    "price": 814144,
    "capacity": 85,
    "range": 1900,
    "speedKph": 944,
    "fuelPerKm": 10.4,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Fokker",
    "model": "Fokker 70A",
    "price": 828709,
    "capacity": 80,
    "range": 2040,
    "speedKph": 817,
    "fuelPerKm": 9.45,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Fokker",
    "model": "F100",
    "price": 861279,
    "capacity": 122,
    "range": 4300,
    "speedKph": 695,
    "fuelPerKm": 20.68,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Fokker",
    "model": "F28-2000",
    "price": 1100175,
    "capacity": 79,
    "range": 2743,
    "speedKph": 908,
    "fuelPerKm": 10.2,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-114",
    "price": 255147,
    "capacity": 64,
    "range": 1000,
    "speedKph": 490,
    "fuelPerKm": 13.95,
    "co2PerKm": 0.19
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-114-100",
    "price": 382720,
    "capacity": 64,
    "range": 2000,
    "speedKph": 465,
    "fuelPerKm": 9.6,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-14P",
    "price": 408000,
    "capacity": 24,
    "range": 1750,
    "speedKph": 339,
    "fuelPerKm": 18.54,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-114-300",
    "price": 435344,
    "capacity": 52,
    "range": 2100,
    "speedKph": 485,
    "fuelPerKm": 7.68,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-14M",
    "price": 612000,
    "capacity": 36,
    "range": 1750,
    "speedKph": 339,
    "fuelPerKm": 18.54,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-18B",
    "price": 756132,
    "capacity": 84,
    "range": 2560,
    "speedKph": 564,
    "fuelPerKm": 9.2,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-18A",
    "price": 771564,
    "capacity": 75,
    "range": 2560,
    "speedKph": 564,
    "fuelPerKm": 8.28,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-18V",
    "price": 1024410,
    "capacity": 90,
    "range": 3100,
    "speedKph": 589,
    "fuelPerKm": 9.4,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-18I",
    "price": 1266516,
    "capacity": 122,
    "range": 3100,
    "speedKph": 580,
    "fuelPerKm": 10.78,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-18D",
    "price": 1439984,
    "capacity": 100,
    "range": 6500,
    "speedKph": 580,
    "fuelPerKm": 10.78,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-62",
    "price": 6302498,
    "capacity": 186,
    "range": 7550,
    "speedKph": 893,
    "fuelPerKm": 18.02,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-62M",
    "price": 7065274,
    "capacity": 168,
    "range": 8850,
    "speedKph": 932,
    "fuelPerKm": 16.32,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-62MK",
    "price": 8204625,
    "capacity": 195,
    "range": 10000,
    "speedKph": 944,
    "fuelPerKm": 18.36,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-96-300",
    "price": 31671000,
    "capacity": 300,
    "range": 11500,
    "speedKph": 833,
    "fuelPerKm": 23.52,
    "co2PerKm": 0.19
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-96-400",
    "price": 40441348,
    "capacity": 436,
    "range": 10000,
    "speedKph": 809,
    "fuelPerKm": 27.72,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Ilyushin",
    "model": "Il-96M",
    "price": 46495680,
    "capacity": 370,
    "range": 12800,
    "speedKph": 842,
    "fuelPerKm": 24.96,
    "co2PerKm": 0.19
  },
  {
    "manufacturer": "Lockheed",
    "model": "L-1329 JetStar",
    "price": 132130,
    "capacity": 10,
    "range": 4585,
    "speedKph": 957,
    "fuelPerKm": 9.09,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Lockheed",
    "model": "L-188 Electra",
    "price": 1242421,
    "capacity": 127,
    "range": 3450,
    "speedKph": 593,
    "fuelPerKm": 12.48,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Lockheed",
    "model": "L-1049G S/C",
    "price": 1802354,
    "capacity": 95,
    "range": 8700,
    "speedKph": 596,
    "fuelPerKm": 25.2,
    "co2PerKm": 0.3
  },
  {
    "manufacturer": "Lockheed",
    "model": "L-1011-200",
    "price": 24777200,
    "capacity": 263,
    "range": 7420,
    "speedKph": 838,
    "fuelPerKm": 17.28,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Lockheed",
    "model": "L-1011-500",
    "price": 33120715,
    "capacity": 315,
    "range": 9900,
    "speedKph": 876,
    "fuelPerKm": 19.2,
    "co2PerKm": 0.25
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-1",
    "price": 204000,
    "capacity": 12,
    "range": 1500,
    "speedKph": 297,
    "fuelPerKm": 18,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-2",
    "price": 238000,
    "capacity": 14,
    "range": 1750,
    "speedKph": 273,
    "fuelPerKm": 15.64,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-5",
    "price": 374000,
    "capacity": 22,
    "range": 2575,
    "speedKph": 358,
    "fuelPerKm": 18.54,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-4",
    "price": 464718,
    "capacity": 86,
    "range": 4023,
    "speedKph": 332,
    "fuelPerKm": 13.5,
    "co2PerKm": 0.19
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-3",
    "price": 544000,
    "capacity": 32,
    "range": 1650,
    "speedKph": 250,
    "fuelPerKm": 17.48,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-9-10",
    "price": 659657,
    "capacity": 90,
    "range": 2036,
    "speedKph": 894,
    "fuelPerKm": 13.44,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-6",
    "price": 707147,
    "capacity": 56,
    "range": 7376,
    "speedKph": 491,
    "fuelPerKm": 14.72,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-9-50",
    "price": 847715,
    "capacity": 90,
    "range": 2631,
    "speedKph": 889,
    "fuelPerKm": 13.16,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-6B",
    "price": 854413,
    "capacity": 102,
    "range": 4835,
    "speedKph": 568,
    "fuelPerKm": 17.44,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-9-30",
    "price": 865651,
    "capacity": 90,
    "range": 2631,
    "speedKph": 871,
    "fuelPerKm": 13.44,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-9-40",
    "price": 892301,
    "capacity": 90,
    "range": 2712,
    "speedKph": 871,
    "fuelPerKm": 13.44,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-9-21",
    "price": 957060,
    "capacity": 90,
    "range": 2977,
    "speedKph": 914,
    "fuelPerKm": 15.12,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-7",
    "price": 1428866,
    "capacity": 99,
    "range": 7410,
    "speedKph": 576,
    "fuelPerKm": 17.12,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-7B",
    "price": 1558217,
    "capacity": 100,
    "range": 8000,
    "speedKph": 610,
    "fuelPerKm": 17.28,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-7C",
    "price": 1806145,
    "capacity": 105,
    "range": 9070,
    "speedKph": 500,
    "fuelPerKm": 15.2,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "MD-87",
    "price": 1995393,
    "capacity": 139,
    "range": 4440,
    "speedKph": 738,
    "fuelPerKm": 13.58,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "MD80",
    "price": 2161616,
    "capacity": 130,
    "range": 6000,
    "speedKph": 868,
    "fuelPerKm": 17.44,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "MD-81",
    "price": 2296357,
    "capacity": 172,
    "range": 2910,
    "speedKph": 819,
    "fuelPerKm": 17.44,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "MD-88",
    "price": 2998679,
    "capacity": 172,
    "range": 3800,
    "speedKph": 908,
    "fuelPerKm": 17.44,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "MD-90-30",
    "price": 3049783,
    "capacity": 172,
    "range": 3860,
    "speedKph": 909,
    "fuelPerKm": 17.44,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "MD-90-30ER",
    "price": 3495399,
    "capacity": 172,
    "range": 4424,
    "speedKph": 909,
    "fuelPerKm": 17.44,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "MD-83",
    "price": 3661545,
    "capacity": 172,
    "range": 4640,
    "speedKph": 746,
    "fuelPerKm": 14.88,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "MD-90-50",
    "price": 4076912,
    "capacity": 172,
    "range": 5160,
    "speedKph": 909,
    "fuelPerKm": 17.44,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-8-10",
    "price": 4812350,
    "capacity": 160,
    "range": 7410,
    "speedKph": 902,
    "fuelPerKm": 19.62,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-8-61",
    "price": 5189932,
    "capacity": 210,
    "range": 6035,
    "speedKph": 853,
    "fuelPerKm": 18.43,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-8-20",
    "price": 5256539,
    "capacity": 170,
    "range": 7410,
    "speedKph": 877,
    "fuelPerKm": 18.18,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-8-71",
    "price": 5850306,
    "capacity": 210,
    "range": 7035,
    "speedKph": 808,
    "fuelPerKm": 17.67,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-8-40",
    "price": 6669034,
    "capacity": 176,
    "range": 8230,
    "speedKph": 916,
    "fuelPerKm": 17.51,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-10-10",
    "price": 6806411,
    "capacity": 250,
    "range": 6436,
    "speedKph": 1008,
    "fuelPerKm": 20.33,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-8-62",
    "price": 8696462,
    "capacity": 220,
    "range": 9620,
    "speedKph": 856,
    "fuelPerKm": 18.43,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-8-50",
    "price": 9354363,
    "capacity": 179,
    "range": 11260,
    "speedKph": 844,
    "fuelPerKm": 16.49,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-8-72",
    "price": 9830403,
    "capacity": 220,
    "range": 10620,
    "speedKph": 808,
    "fuelPerKm": 16.74,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-8-63",
    "price": 24540066,
    "capacity": 259,
    "range": 7600,
    "speedKph": 883,
    "fuelPerKm": 17.86,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-10-15",
    "price": 24540516,
    "capacity": 260,
    "range": 7000,
    "speedKph": 854,
    "fuelPerKm": 16.74,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-8-73",
    "price": 28278818,
    "capacity": 259,
    "range": 8650,
    "speedKph": 808,
    "fuelPerKm": 16.74,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-10-30",
    "price": 36409376,
    "capacity": 320,
    "range": 9493,
    "speedKph": 872,
    "fuelPerKm": 19.4,
    "co2PerKm": 0.25
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "DC-10-40",
    "price": 46926501,
    "capacity": 360,
    "range": 9322,
    "speedKph": 972,
    "fuelPerKm": 21.2,
    "co2PerKm": 0.25
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "MD-11C",
    "price": 56273548,
    "capacity": 410,
    "range": 12435,
    "speedKph": 955,
    "fuelPerKm": 25.92,
    "co2PerKm": 0.3
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "MD-11",
    "price": 57269139,
    "capacity": 410,
    "range": 12655,
    "speedKph": 929,
    "fuelPerKm": 24.48,
    "co2PerKm": 0.3
  },
  {
    "manufacturer": "McDonnell Douglas",
    "model": "MD-11ER",
    "price": 60676778,
    "capacity": 410,
    "range": 13408,
    "speedKph": 955,
    "fuelPerKm": 25.92,
    "co2PerKm": 0.3
  },
  {
    "manufacturer": "Saab",
    "model": "340",
    "price": 109241,
    "capacity": 37,
    "range": 1730,
    "speedKph": 425,
    "fuelPerKm": 13.65,
    "co2PerKm": 0.19
  },
  {
    "manufacturer": "Saab",
    "model": "90 Scandia",
    "price": 113217,
    "capacity": 32,
    "range": 2510,
    "speedKph": 477,
    "fuelPerKm": 9.27,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Saab",
    "model": "2000",
    "price": 1033701,
    "capacity": 58,
    "range": 2185,
    "speedKph": 737,
    "fuelPerKm": 6.42,
    "co2PerKm": 0.08
  },
  {
    "manufacturer": "Sud Aviation",
    "model": "Caravelle III",
    "price": 581947,
    "capacity": 80,
    "range": 1700,
    "speedKph": 886,
    "fuelPerKm": 11.88,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Sud Aviation",
    "model": "Caravelle IV-R",
    "price": 826463,
    "capacity": 80,
    "range": 2300,
    "speedKph": 828,
    "fuelPerKm": 10.67,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Sud Aviation",
    "model": "Caravelle IV-N",
    "price": 844429,
    "capacity": 80,
    "range": 2350,
    "speedKph": 761,
    "fuelPerKm": 10.34,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Sud Aviation",
    "model": "Caravelle 11R",
    "price": 1089317,
    "capacity": 99,
    "range": 2300,
    "speedKph": 896,
    "fuelPerKm": 10.4,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Sud Aviation",
    "model": "Caravelle 10B",
    "price": 1220219,
    "capacity": 105,
    "range": 2650,
    "speedKph": 924,
    "fuelPerKm": 11.44,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Sud Aviation",
    "model": "Caravelle 10R",
    "price": 1322298,
    "capacity": 80,
    "range": 3455,
    "speedKph": 896,
    "fuelPerKm": 10.4,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Sud Aviation",
    "model": "Caravelle 12",
    "price": 1740539,
    "capacity": 140,
    "range": 3465,
    "speedKph": 924,
    "fuelPerKm": 13.65,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Sukhoi",
    "model": "SU-80GP",
    "price": 510000,
    "capacity": 30,
    "range": 1300,
    "speedKph": 391,
    "fuelPerKm": 15.47,
    "co2PerKm": 0.21
  },
  {
    "manufacturer": "Sukhoi",
    "model": "Superjet 100-75",
    "price": 1593374,
    "capacity": 78,
    "range": 2900,
    "speedKph": 1017,
    "fuelPerKm": 19.26,
    "co2PerKm": 0.13
  },
  {
    "manufacturer": "Sukhoi",
    "model": "Superjet 100-95",
    "price": 1610270,
    "capacity": 98,
    "range": 2950,
    "speedKph": 839,
    "fuelPerKm": 9.63,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Sukhoi",
    "model": "Superjet 100-60",
    "price": 1642969,
    "capacity": 68,
    "range": 3204,
    "speedKph": 1017,
    "fuelPerKm": 17.12,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Sukhoi",
    "model": "Superjet 100-95LR",
    "price": 4114953,
    "capacity": 98,
    "range": 4578,
    "speedKph": 1017,
    "fuelPerKm": 20.33,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-104",
    "price": 241193,
    "capacity": 50,
    "range": 2750,
    "speedKph": 816,
    "fuelPerKm": 16.8,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-124",
    "price": 562598,
    "capacity": 56,
    "range": 2100,
    "speedKph": 972,
    "fuelPerKm": 11.44,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-104A",
    "price": 627900,
    "capacity": 70,
    "range": 2750,
    "speedKph": 765,
    "fuelPerKm": 13.65,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-134A",
    "price": 686770,
    "capacity": 76,
    "range": 2000,
    "speedKph": 799,
    "fuelPerKm": 11,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-104D",
    "price": 698913,
    "capacity": 85,
    "range": 2750,
    "speedKph": 765,
    "fuelPerKm": 14.7,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-104B",
    "price": 742545,
    "capacity": 100,
    "range": 2650,
    "speedKph": 795,
    "fuelPerKm": 15.84,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-110",
    "price": 1049234,
    "capacity": 100,
    "range": 3450,
    "speedKph": 899,
    "fuelPerKm": 17.44,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-334-200",
    "price": 1553460,
    "capacity": 126,
    "range": 2200,
    "speedKph": 828,
    "fuelPerKm": 9.72,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-334-220",
    "price": 1610294,
    "capacity": 126,
    "range": 2200,
    "speedKph": 799,
    "fuelPerKm": 8.19,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-334-100",
    "price": 1800602,
    "capacity": 102,
    "range": 3150,
    "speedKph": 795,
    "fuelPerKm": 8.1,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-334-100D",
    "price": 2343641,
    "capacity": 102,
    "range": 4100,
    "speedKph": 828,
    "fuelPerKm": 9.72,
    "co2PerKm": 0.11
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-334-120D",
    "price": 2600869,
    "capacity": 102,
    "range": 4100,
    "speedKph": 733,
    "fuelPerKm": 7.28,
    "co2PerKm": 0.1
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-154M",
    "price": 4514400,
    "capacity": 180,
    "range": 4000,
    "speedKph": 893,
    "fuelPerKm": 13.02,
    "co2PerKm": 0.18
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-154",
    "price": 5107721,
    "capacity": 180,
    "range": 5280,
    "speedKph": 893,
    "fuelPerKm": 14.88,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-204-300",
    "price": 5991344,
    "capacity": 164,
    "range": 5800,
    "speedKph": 833,
    "fuelPerKm": 12.74,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-204-120",
    "price": 6137208,
    "capacity": 210,
    "range": 4100,
    "speedKph": 834,
    "fuelPerKm": 11.44,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-204-100",
    "price": 6436584,
    "capacity": 210,
    "range": 4300,
    "speedKph": 729,
    "fuelPerKm": 10.78,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Tupolev",
    "model": "Tu-214",
    "price": 6497956,
    "capacity": 210,
    "range": 4341,
    "speedKph": 729,
    "fuelPerKm": 10.78,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Tupolev",
    "model": "King Air 350i",
    "price": 18700,
    "capacity": 11,
    "range": 3340,
    "speedKph": 626,
    "fuelPerKm": 16.16,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Tupolev",
    "model": "328-100",
    "price": 561000,
    "capacity": 33,
    "range": 1310,
    "speedKph": 639,
    "fuelPerKm": 12.6,
    "co2PerKm": 0.19
  },
  {
    "manufacturer": "Tupolev",
    "model": "328-310JET",
    "price": 561000,
    "capacity": 33,
    "range": 1980,
    "speedKph": 710,
    "fuelPerKm": 12.74,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Tupolev",
    "model": "Gulf Stream G700",
    "price": 650550,
    "capacity": 19,
    "range": 13900,
    "speedKph": 983,
    "fuelPerKm": 9,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Tupolev",
    "model": "4-0-4",
    "price": 680000,
    "capacity": 40,
    "range": 1800,
    "speedKph": 467,
    "fuelPerKm": 14.88,
    "co2PerKm": 0.15
  },
  {
    "manufacturer": "Tupolev",
    "model": "2-0-2",
    "price": 680000,
    "capacity": 40,
    "range": 2900,
    "speedKph": 510,
    "fuelPerKm": 19.57,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Tupolev",
    "model": "428JET",
    "price": 748000,
    "capacity": 44,
    "range": 1665,
    "speedKph": 710,
    "fuelPerKm": 14.56,
    "co2PerKm": 0.24
  },
  {
    "manufacturer": "Tupolev",
    "model": "Viscount",
    "price": 927749,
    "capacity": 75,
    "range": 3040,
    "speedKph": 491,
    "fuelPerKm": 25,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Tupolev",
    "model": "CV-880",
    "price": 1096733,
    "capacity": 110,
    "range": 4636,
    "speedKph": 979,
    "fuelPerKm": 21.12,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Tupolev",
    "model": "Falcon 2000LX",
    "price": 1104727,
    "capacity": 19,
    "range": 7400,
    "speedKph": 1092,
    "fuelPerKm": 23.1,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Tupolev",
    "model": "Falcon 2000",
    "price": 1393600,
    "capacity": 19,
    "range": 5790,
    "speedKph": 1040,
    "fuelPerKm": 18.62,
    "co2PerKm": 0.2
  },
  {
    "manufacturer": "Tupolev",
    "model": "Spacejet M90",
    "price": 3387562,
    "capacity": 92,
    "range": 3770,
    "speedKph": 1123,
    "fuelPerKm": 12.36,
    "co2PerKm": 0.12
  },
  {
    "manufacturer": "Tupolev",
    "model": "Vickers VC10",
    "price": 4500000,
    "capacity": 151,
    "range": 9410,
    "speedKph": 921,
    "fuelPerKm": 13,
    "co2PerKm": 0.22
  },
  {
    "manufacturer": "Tupolev",
    "model": "MC-21-200",
    "price": 4522716,
    "capacity": 162,
    "range": 5000,
    "speedKph": 1096,
    "fuelPerKm": 14.42,
    "co2PerKm": 0.13
  },
  {
    "manufacturer": "Tupolev",
    "model": "MC-21-300",
    "price": 4552276,
    "capacity": 198,
    "range": 5000,
    "speedKph": 1096,
    "fuelPerKm": 17.51,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Tupolev",
    "model": "Spacejet M100",
    "price": 5071399,
    "capacity": 88,
    "range": 3540,
    "speedKph": 1123,
    "fuelPerKm": 13.39,
    "co2PerKm": 0.14
  },
  {
    "manufacturer": "Tupolev",
    "model": "MC-21-400",
    "price": 5204503,
    "capacity": 230,
    "range": 5500,
    "speedKph": 1096,
    "fuelPerKm": 19.57,
    "co2PerKm": 0.16
  },
  {
    "manufacturer": "Tupolev",
    "model": "CV-990A",
    "price": 6211896,
    "capacity": 149,
    "range": 5785,
    "speedKph": 999,
    "fuelPerKm": 23.04,
    "co2PerKm": 0.25
  },
  {
    "manufacturer": "Tupolev",
    "model": "Dassault Mercure",
    "price": 8434010,
    "capacity": 150,
    "range": 1700,
    "speedKph": 833,
    "fuelPerKm": 25.22,
    "co2PerKm": 0.25
  }
];

  global.AircraftData = aircraft;

  if (typeof module !== "undefined") {
    module.exports = aircraft;
  }
})(typeof window !== "undefined" ? window : globalThis);
