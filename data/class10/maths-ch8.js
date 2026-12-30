window.class10MathsCh8 = {
  "startFromZero": {
    "intro": "Before starting Trigonometry, let's check your right-triangle basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    "diagnostic": [
      {
        "question": "In a right triangle, which side is opposite the right angle?",
        "options": [
          "Base",
          "Median",
          "Hypotenuse",
          "Perpendicular"
        ],
        "correct": 2,
        "explanation": "Hypotenuse is opposite the 90° angle."
      },
      {
        "question": "In a 3-4-5 right triangle, the hypotenuse is:",
        "options": [
          "5",
          "12",
          "3",
          "4"
        ],
        "correct": 0,
        "explanation": "Longest side = 5."
      },
      {
        "question": "The ratio of sides in a 45°-45°-90° triangle is:",
        "options": [
          "1:2:3",
          "3:4:5",
          "1:√3:2",
          "1:1:√2"
        ],
        "correct": 3,
        "explanation": "Isosceles right → legs equal, hyp = leg√2."
      },
      {
        "question": "sin θ is defined as:",
        "options": [
          "Opposite/Adjacent",
          "Hypotenuse/Opposite",
          "Opposite/Hypotenuse",
          "Adjacent/Hypotenuse"
        ],
        "correct": 2,
        "explanation": "sin = opposite/hypotenuse."
      },
      {
        "question": "If sin θ = 1/2, then θ =",
        "options": [
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        "correct": 0,
        "explanation": "sin 30° = 1/2."
      }
    ],
    "refreshers": [
      {
        "title": "Right Triangle Sides",
        "content": "In a right triangle:\n• Hypotenuse: side opposite the 90° angle (longest).\n• Opposite/Perpendicular: side opposite angle θ.\n• Adjacent/Base: side next to θ (not hypotenuse)."
      },
      {
        "title": "Pythagoras Theorem",
        "content": "For a right triangle with legs a, b and hypotenuse c:\n• c² = a² + b².\n• Example: 3-4-5 triangle: 9+16=25."
      },
      {
        "title": "Special Triangles",
        "content": "• 45°-45°-90°: sides in ratio 1:1:√2.\n• 30°-60°-90°: sides in ratio 1:√3:2."
      },
      {
        "title": "Trigonometric Ratios",
        "content": "For angle θ in a right triangle:\n• sin θ = opposite/hypotenuse\n• cos θ = adjacent/hypotenuse\n• tan θ = opposite/adjacent\n• Remember: SOH-CAH-TOA."
      }
    ]
  },
  "understand": [
    {
      "title": "Introduction to Trigonometry",
      "content": "Trigonometry studies relationships between sides and angles of a right triangle.\n• Based on ratio of sides.\n• Ratios: sin, cos, tan, cosec, sec, cot.\n• Example: In a right triangle, sin θ = opposite/hypotenuse."
    },
    {
      "title": "The Six Trigonometric Ratios",
      "content": "For acute angle θ:\n• sin θ = opp/hyp\n• cos θ = adj/hyp\n• tan θ = opp/adj = sin θ/cos θ\n• cosec θ = 1/sin θ = hyp/opp\n• sec θ = 1/cos θ = hyp/adj\n• cot θ = 1/tan θ = adj/opp\n• SOH-CAH-TOA helps remember the main three.",
      "svg": "<svg viewBox='0 0 300 180' xmlns='http://www.w3.org/2000/svg'><polygon points='30,150 230,150 230,30' fill='none' stroke='#2563eb' stroke-width='2.5'/><path d='M 210 150 A 20 20 0 0 0 210 130' fill='none' stroke='#dc2626' stroke-width='2'/><text x='55' y='142' font-size='13' fill='#ccc'>θ</text><text x='130' y='170' text-anchor='middle' font-size='12' fill='#16a34a'>Adjacent</text><text x='245' y='90' font-size='12' fill='#dc2626'>Opp</text><text x='120' y='80' text-anchor='middle' font-size='12' fill='#2563eb'>Hypotenuse</text></svg>"
    },
    {
      "title": "Standard Angles",
      "content": "Memorise these values:\n• sin 0°=0, 30°=1/2, 45°=1/√2, 60°=√3/2, 90°=1.\n• cos 0°=1, 30°=√3/2, 45°=1/√2, 60°=1/2, 90°=0.\n• tan 0°=0, 30°=1/√3, 45°=1, 60°=√3, 90°=not defined."
    },
    {
      "title": "Trigonometric Identities",
      "content": "1. sin²θ + cos²θ = 1.\n2. 1 + tan²θ = sec²θ.\n3. 1 + cot²θ = cosec²θ.\n• Used to simplify/prove expressions.\n• Example: If sin θ = 3/5, then cos θ = 4/5 (3-4-5 triangle)."
    },
    {
      "title": "Complementary Angles",
      "content": "For angles whose sum is 90°:\n• sin(90° − θ) = cos θ\n• cos(90° − θ) = sin θ\n• tan(90° − θ) = cot θ\n• Example: sin 30° = cos 60°."
    },
    {
      "title": "Trigonometric Ratios in Right Triangles",
      "content": "Given one ratio, find others using Pythagoras:\n• If sin θ = a/c, then opposite=a, hyp=c, adjacent=√(c²−a²).\n• Example: sin θ = 5/13 → opposite=5, hyp=13, adjacent=12 → cos θ=12/13, tan θ=5/12."
    }
  ],
  "examples": [
    {
      "title": "Example 1: In right △ABC, ∠B=90°, AB=3, BC=4. Find sin A.",
      "steps": [
        "Step 1: Hypotenuse AC = √(AB²+BC²) = √(9+16) = 5.",
        "Step 2: sin A = opposite/hypotenuse.",
        "Step 3: Opposite to A is BC = 4.",
        "Step 4: sin A = 4/5."
      ],
      "answer": "sin A = 4/5.",
      "why": "sin = opposite side / hypotenuse relative to angle A."
    },
    {
      "title": "Example 2: If sin θ = 3/5, find cos θ and tan θ.",
      "steps": [
        "Step 1: sin θ = opp/hyp = 3/5 → opp=3, hyp=5.",
        "Step 2: adj = √(5²−3²) = 4.",
        "Step 3: cos θ = 4/5, tan θ = 3/4."
      ],
      "answer": "cos θ = 4/5, tan θ = 3/4.",
      "why": "Use Pythagoras to get the missing side."
    },
    {
      "title": "Example 3: Evaluate sin 30° + cos 60°.",
      "steps": [
        "Step 1: sin 30° = 1/2.",
        "Step 2: cos 60° = 1/2.",
        "Step 3: Sum = 1/2 + 1/2 = 1."
      ],
      "answer": "1.",
      "why": "Use standard values."
    },
    {
      "title": "Example 4: Prove sin²θ + cos²θ = 1 (for θ=30°)",
      "steps": [
        "Step 1: sin 30° = 1/2 → sin²=1/4.",
        "Step 2: cos 30° = √3/2 → cos²=3/4.",
        "Step 3: 1/4 + 3/4 = 1 ✓."
      ],
      "answer": "Identity verified.",
      "why": "Fundamental identity from Pythagoras theorem."
    },
    {
      "title": "Example 5: Evaluate tan 45° / (1 + tan²45°).",
      "steps": [
        "Step 1: tan 45° = 1.",
        "Step 2: 1 + 1² = 2.",
        "Step 3: 1/2."
      ],
      "answer": "1/2.",
      "why": "Substitute standard values."
    }
  ],
  "practice": [
    {
      "question": "In a right triangle, sin θ =",
      "options": [
        "opp/hyp",
        "opp/adj",
        "adj/hyp",
        "hyp/opp"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "opp/adj = tan θ.",
        "2": "adj/hyp = cos θ.",
        "3": "hyp/opp = cosec θ."
      },
      "hints": [
        "SOH-CAH-TOA.",
        "sin = opposite/hypotenuse.",
        "Answer: opp/hyp."
      ],
      "improveHint": "sin θ = opposite/hypotenuse.",
      "mistakeType": "concept"
    },
    {
      "question": "sin 30° =",
      "options": [
        "√3/2",
        "1",
        "0",
        "1/2"
      ],
      "answer": 3,
      "diagnosis": {
        "0": "√3/2 is sin 60°.",
        "1": "sin 30° not 1.",
        "2": "0 is sin 0°."
      },
      "hints": [
        "Standard angle value.",
        "sin 30° = 1/2.",
        "Answer: 1/2."
      ],
      "improveHint": "Memorise standard values.",
      "mistakeType": "concept"
    },
    {
      "question": "If sin θ = 5/13, then cos θ =",
      "options": [
        "13/12",
        "12/5",
        "5/12",
        "12/13"
      ],
      "answer": 3,
      "diagnosis": {
        "0": "Hypotenuse/adjacent = sec θ.",
        "1": "Hypotenuse/opposite = cosec θ.",
        "2": "That's tan θ."
      },
      "hints": [
        "Use 5-12-13 triangle.",
        "adj = √(13²−5²) = 12.",
        "cos = 12/13."
      ],
      "improveHint": "If sin θ = a/c, use Pythagoras to find adjacent.",
      "mistakeType": "formula"
    },
    {
      "question": "tan 45° =",
      "options": [
        "1",
        "1/√3",
        "0",
        "√3"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "1/√3 is tan 30°.",
        "2": "0 is tan 0°.",
        "3": "√3 is tan 60°."
      },
      "hints": [
        "45° triangle has equal legs.",
        "opp = adj.",
        "tan=1."
      ],
      "improveHint": "tan 45° = 1.",
      "mistakeType": "concept"
    },
    {
      "question": "sin(90° − θ) =",
      "options": [
        "cos θ",
        "sin θ",
        "cot θ",
        "tan θ"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "That would be sin θ.",
        "2": "cot θ is complementary of tan θ.",
        "3": "tan θ is not complementary of sin."
      },
      "hints": [
        "Complementary angle identity.",
        "sin(90°−θ)=cos θ.",
        "Answer: cos θ."
      ],
      "improveHint": "sin(90°−θ)=cos θ, cos(90°−θ)=sin θ.",
      "mistakeType": "formula"
    },
    {
      "question": "If sin²θ + cos²θ = 1 and sin θ = 3/5, then cos θ =",
      "options": [
        "3/4",
        "5/4",
        "9/25",
        "4/5"
      ],
      "answer": 3,
      "diagnosis": {
        "0": "3/4 is tan θ, not cos.",
        "1": "5/4 is > 1, impossible.",
        "2": "9/25 = sin²θ."
      },
      "hints": [
        "cos²θ = 1 − 9/25.",
        "= 16/25.",
        "cos θ = 4/5."
      ],
      "improveHint": "Use identity sin²+cos²=1.",
      "mistakeType": "calculation"
    }
  ],
  "revision": [
    "sin θ = opp/hyp; cos θ = adj/hyp; tan θ = opp/adj.",
    "cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ.",
    "Standard values: sin 30=1/2, 45=1/√2, 60=√3/2.",
    "sin²θ + cos²θ = 1.",
    "1 + tan²θ = sec²θ.",
    "1 + cot²θ = cosec²θ.",
    "sin(90°−θ) = cos θ; cos(90°−θ) = sin θ.",
    "Use Pythagoras to find missing side when one ratio is given."
  ]
};
