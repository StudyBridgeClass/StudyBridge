window.class10MathsCh14 = {
  "startFromZero": {
    "intro": "Before starting Probability, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    "diagnostic": [
      {
        "question": "Probability of an impossible event is:",
        "options": [
          "1/2",
          "1",
          "0",
          "−1"
        ],
        "correct": 2,
        "explanation": "Impossible event → P=0."
      },
      {
        "question": "Probability of a certain event is:",
        "options": [
          "1",
          "1/2",
          "0",
          "2"
        ],
        "correct": 0,
        "explanation": "Certain event → P=1."
      },
      {
        "question": "A coin is tossed. P(heads) =",
        "options": [
          "0",
          "2",
          "1",
          "1/2"
        ],
        "correct": 3,
        "explanation": "Two outcomes, one head → 1/2."
      },
      {
        "question": "A die is rolled. P(even) =",
        "options": [
          "2/3",
          "1/3",
          "1/2",
          "1/6"
        ],
        "correct": 2,
        "explanation": "Even outcomes: 2,4,6 → 3/6 = 1/2."
      },
      {
        "question": "Probability always lies between:",
        "options": [
          "0 and 1",
          "0 and 2",
          "−1 and 1",
          "1 and 2"
        ],
        "correct": 0,
        "explanation": "0 ≤ P(E) ≤ 1."
      }
    ],
    "refreshers": [
      {
        "title": "Experiment & Outcomes",
        "content": "An experiment gives outcomes.\n• Example: tossing a coin → outcomes H, T.\n• Sample space S = set of all possible outcomes."
      },
      {
        "title": "Probability Formula",
        "content": "P(E) = favourable outcomes / total outcomes.\n• 0 ≤ P(E) ≤ 1.\n• P(not E) = 1 − P(E)."
      },
      {
        "title": "Equally Likely Outcomes",
        "content": "All outcomes have same chance.\n• Fair coin, fair die, well-shuffled cards.\n• P = count of favourable / total."
      },
      {
        "title": "Complementary Events",
        "content": "E and not-E together cover all outcomes.\n• P(E) + P(not E) = 1.\n• Example: P(not a king) = 1 − 4/52 = 48/52."
      }
    ]
  },
  "understand": [
    {
      "title": "Probability — Basic Idea",
      "content": "Probability measures how likely an event is.\n• P(E) = favourable outcomes / total outcomes.\n• Range: 0 ≤ P(E) ≤ 1.\n• P = 0 → impossible; P = 1 → certain.\n• Outcomes must be equally likely."
    },
    {
      "title": "Complementary Events",
      "content": "P(E) + P(not E) = 1.\n• P(not E) = 1 − P(E).\n• Example: P(rolling 6) = 1/6 → P(not 6) = 5/6.\n• 'At least one' problems use complement: P(at least one) = 1 − P(none)."
    },
    {
      "title": "Coins & Dice",
      "content": "One coin: S={H,T} → 2 outcomes.\n• Two coins: S={HH,HT,TH,TT} → 4 outcomes.\n• One die: S={1,2,3,4,5,6} → 6 outcomes.\n• Two dice: 36 outcomes.\n• Example: P(sum=7 with two dice) = 6/36 = 1/6.",
      "svg": "<svg viewBox='0 0 300 140' xmlns='http://www.w3.org/2000/svg'><rect x='60' y='30' width='60' height='60' rx='8' fill='none' stroke='#2563eb' stroke-width='2'/><circle cx='75' cy='45' r='4' fill='#2563eb'/><circle cx='105' cy='75' r='4' fill='#2563eb'/><circle cx='90' cy='60' r='4' fill='#2563eb'/><rect x='160' y='30' width='60' height='60' rx='8' fill='none' stroke='#dc2626' stroke-width='2'/><circle cx='175' cy='45' r='4' fill='#dc2626'/><circle cx='205' cy='45' r='4' fill='#dc2626'/><circle cx='175' cy='75' r='4' fill='#dc2626'/><circle cx='205' cy='75' r='4' fill='#dc2626'/><text x='150' y='115' text-anchor='middle' font-size='12' fill='#ccc'>Dice outcomes</text></svg>"
    },
    {
      "title": "Playing Cards",
      "content": "52 cards total.\n• 26 red (13 hearts + 13 diamonds), 26 black (13 spades + 13 clubs).\n• 4 suits × 13 ranks.\n• Face cards: J, Q, K → 12 total (3 per suit).\n• Aces: 4 total.\n• Example: P(king) = 4/52 = 1/13."
    },
    {
      "title": "At Least One Problems",
      "content": "Use complement: P(at least one) = 1 − P(none).\n• Example: Two coins, P(at least one head) = 1 − P(TT) = 1 − 1/4 = 3/4.\n• Often easier than listing all cases."
    },
    {
      "title": "Sure / Impossible Events",
      "content": "Sure event: P = 1.\n• Impossible event: P = 0.\n• Example: P(getting 7 on a die) = 0 (impossible).\n• P(getting 1 to 6) = 1 (sure)."
    }
  ],
  "examples": [
    {
      "title": "Example 1: Coin tossed once. Find P(heads).",
      "steps": [
        "Step 1: S = {H, T} → 2 outcomes.",
        "Step 2: Favourable = {H} → 1.",
        "Step 3: P(H) = 1/2."
      ],
      "answer": "1/2.",
      "why": "Equally likely outcomes."
    },
    {
      "title": "Example 2: Die rolled. P(even number).",
      "steps": [
        "Step 1: S = {1..6} → 6 outcomes.",
        "Step 2: Even = {2,4,6} → 3 favourable.",
        "Step 3: P = 3/6 = 1/2."
      ],
      "answer": "1/2.",
      "why": "Half of the numbers on a die are even."
    },
    {
      "title": "Example 3: Two coins tossed. P(at least one head).",
      "steps": [
        "Step 1: S = {HH,HT,TH,TT} → 4.",
        "Step 2: At least one H → HH,HT,TH → 3.",
        "Step 3: P = 3/4."
      ],
      "answer": "3/4.",
      "why": "Or use complement: 1 − P(TT) = 3/4."
    },
    {
      "title": "Example 4: Card drawn from 52. P(king or queen).",
      "steps": [
        "Step 1: Kings = 4, Queens = 4 → 8 favourable.",
        "Step 2: P = 8/52 = 2/13."
      ],
      "answer": "2/13.",
      "why": "Add counts of distinct favourable outcomes."
    },
    {
      "title": "Example 5: Two dice rolled. P(sum = 7).",
      "steps": [
        "Step 1: Total outcomes = 36.",
        "Step 2: Sum 7 pairs: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6.",
        "Step 3: P = 6/36 = 1/6."
      ],
      "answer": "1/6.",
      "why": "Count pairs carefully."
    }
  ],
  "practice": [
    {
      "question": "A die is rolled. Probability of getting 3 is:",
      "options": [
        "1/6",
        "1/2",
        "2/6",
        "1/3"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "1/2 would be 3 outcomes.",
        "2": "2/6 = 1/3.",
        "3": "1/3 corresponds to 2 outcomes."
      },
      "hints": [
        "Total outcomes = 6.",
        "Favourable = 1.",
        "= 1/6."
      ],
      "improveHint": "P = favourable/total.",
      "mistakeType": "formula"
    },
    {
      "question": "A coin is tossed twice. P(exactly one head) =",
      "options": [
        "1/2",
        "3/4",
        "1",
        "1/4"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "3/4 = at least one head.",
        "2": "1 = certain.",
        "3": "1/4 = P(HH) or P(TT)."
      },
      "hints": [
        "S = {HH,HT,TH,TT}.",
        "Exactly one: HT, TH → 2.",
        "= 2/4 = 1/2."
      ],
      "improveHint": "List all outcomes and count.",
      "mistakeType": "concept"
    },
    {
      "question": "A card is drawn from 52. P(heart) =",
      "options": [
        "1/2",
        "1/4",
        "1/26",
        "1/13"
      ],
      "answer": 1,
      "diagnosis": {
        "0": "1/2 = red cards.",
        "2": "1/26 = 2 cards.",
        "3": "1/13 = specific rank."
      },
      "hints": [
        "13 hearts / 52.",
        "= 1/4."
      ],
      "improveHint": "Hearts = 13 out of 52.",
      "mistakeType": "formula"
    },
    {
      "question": "Two dice thrown. P(sum = 12) =",
      "options": [
        "1/12",
        "1/36",
        "1/6",
        "1/18"
      ],
      "answer": 1,
      "diagnosis": {
        "0": "1/12 = fewer pairs.",
        "2": "1/6 = sum 7.",
        "3": "1/18 not possible."
      },
      "hints": [
        "Sum 12 → only (6,6).",
        "Total 36.",
        "= 1/36."
      ],
      "improveHint": "Only one way to get 12.",
      "mistakeType": "concept"
    },
    {
      "question": "P(E) = 0.4, then P(not E) =",
      "options": [
        "0.6",
        "1",
        "0.4",
        "0"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "1 = certain.",
        "2": "Same as P(E).",
        "3": "0 = impossible."
      },
      "hints": [
        "P(E) + P(not E) = 1.",
        "1 − 0.4.",
        "= 0.6."
      ],
      "improveHint": "Complementary events add to 1.",
      "mistakeType": "formula"
    },
    {
      "question": "From 52 cards, P(face card) =",
      "options": [
        "1/2",
        "1/13",
        "1/4",
        "3/13"
      ],
      "answer": 3,
      "diagnosis": {
        "0": "1/2 = red or black.",
        "1": "1/13 = one rank.",
        "2": "1/4 = one suit."
      },
      "hints": [
        "12 face cards total.",
        "12/52 = 3/13."
      ],
      "improveHint": "Face cards = J,Q,K = 12 total.",
      "mistakeType": "formula"
    }
  ],
  "revision": [
    "P(E) = favourable / total outcomes.",
    "0 ≤ P(E) ≤ 1.",
    "P(not E) = 1 − P(E).",
    "One coin: 2 outcomes; two coins: 4 outcomes.",
    "One die: 6 outcomes; two dice: 36 outcomes.",
    "52 cards: 26 red, 26 black, 4 suits × 13.",
    "Face cards: 12; aces: 4.",
    "At least one = 1 − P(none)."
  ]
};
