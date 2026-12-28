window.class10MathsCh11 = {
  "startFromZero": {
    "intro": "Before starting Areas Related to Circles, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    "diagnostic": [
      {
        "question": "The value of π (approximately) is:",
        "options": [
          "22/7",
          "7/22",
          "3/2",
          "2/3"
        ],
        "correct": 0,
        "explanation": "π ≈ 22/7 ≈ 3.14."
      },
      {
        "question": "Circumference of a circle with radius r is:",
        "options": [
          "2πr",
          "πr²",
          "πr",
          "4πr²"
        ],
        "correct": 0,
        "explanation": "C = 2πr."
      },
      {
        "question": "Area of a circle is:",
        "options": [
          "πr²",
          "2πr",
          "πr",
          "πd"
        ],
        "correct": 0,
        "explanation": "A = πr²."
      },
      {
        "question": "Area of a sector with angle θ is:",
        "options": [
          "(θ/360) × πr²",
          "θπr²",
          "2πr",
          "(θ/180) × πr"
        ],
        "correct": 0,
        "explanation": "Sector = fraction of circle."
      },
      {
        "question": "Diameter = 14 cm. Radius =",
        "options": [
          "7 cm",
          "28 cm",
          "14 cm",
          "21 cm"
        ],
        "correct": 0,
        "explanation": "r = d/2 = 7."
      }
    ],
    "refreshers": [
      {
        "title": "Circle Basics",
        "content": "r = radius, d = diameter = 2r.\n• Circumference C = 2πr = πd.\n• Area A = πr².\n• π ≈ 22/7 or 3.14."
      },
      {
        "title": "Sector",
        "content": "Part of circle bounded by two radii and an arc.\n• Area of sector = (θ/360) × πr².\n• Length of arc = (θ/360) × 2πr."
      },
      {
        "title": "Segment",
        "content": "Part of circle between a chord and an arc.\n• Area of minor segment = Area of sector − Area of triangle.\n• Area of major segment = πr² − area of minor segment."
      },
      {
        "title": "Area of Triangle (for segment)",
        "content": "If two radii and included angle θ:\n• Area = ½ r² sin θ.\n• Example: θ=90° → area = ½r²."
      }
    ]
  },
  "understand": [
    {
      "title": "Circumference and Area",
      "content": "For a circle with radius r:\n• Circumference C = 2πr = πd.\n• Area A = πr².\n• π = 22/7 ≈ 3.14.\n• If circumference given, find r first: r = C/(2π)."
    },
    {
      "title": "Area of Sector",
      "content": "A sector is bounded by two radii and an arc.\n• Area = (θ/360°) × πr².\n• Arc length = (θ/360°) × 2πr.\n• Example: r=7, θ=90° → area = (90/360)×π×49 = 38.5 cm²."
    },
    {
      "title": "Area of Segment",
      "content": "A segment is bounded by a chord and an arc.\n• Minor segment = sector − triangle.\n• Triangle area = ½ r² sin θ.\n• Major segment = πr² − minor segment.",
      "svg": "<svg viewBox='0 0 280 180' xmlns='http://www.w3.org/2000/svg'><circle cx='140' cy='90' r='65' fill='none' stroke='#2563eb' stroke-width='2.5'/><path d='M 140 90 L 140 25 A 65 65 0 0 1 195 120 Z' fill='rgba(37,99,235,0.25)' stroke='#2563eb' stroke-width='1.5'/><line x1='140' y1='25' x2='195' y2='120' stroke='#dc2626' stroke-width='2' stroke-dasharray='4 3'/><text x='140' y='170' text-anchor='middle' font-size='12' fill='#ccc'>sector (blue) + chord (red)</text></svg>"
    },
    {
      "title": "Perimeter of Sector",
      "content": "Perimeter of sector = arc length + 2r.\n• Arc length = (θ/360) × 2πr.\n• Example: r=7, θ=60° → arc = (60/360)×2π×7 = 22/3 cm, perimeter = 22/3 + 14."
    },
    {
      "title": "Area of Combinations",
      "content": "Common shapes combine circles and triangles/squares:\n• Area of shaded region = total area − removed parts.\n• Example: square with inscribed circle → square − circle.\n• Always break the figure into known shapes."
    },
    {
      "title": "Important Formulas",
      "content": "• Circle: A=πr², C=2πr.\n• Semicircle area = ½πr², perimeter = πr + 2r.\n• Quadrant area = ¼πr².\n• Sector area = (θ/360)πr².\n• Segment area = sector − ½r²sinθ."
    }
  ],
  "examples": [
    {
      "title": "Example 1: Circumference and area of circle r=7 cm",
      "steps": [
        "Step 1: C = 2πr = 2 × 22/7 × 7 = 44 cm.",
        "Step 2: A = πr² = 22/7 × 49 = 154 cm²."
      ],
      "answer": "C = 44 cm, A = 154 cm².",
      "why": "Direct use of formulas with π=22/7."
    },
    {
      "title": "Example 2: Area of sector r=7, θ=60°",
      "steps": [
        "Step 1: Area = (60/360) × πr².",
        "Step 2: = (1/6) × 22/7 × 49.",
        "Step 3: = 154/6 = 25.67 cm²."
      ],
      "answer": "≈ 25.67 cm².",
      "why": "Sector is a fraction θ/360 of the circle."
    },
    {
      "title": "Example 3: Arc length for r=10, θ=90°",
      "steps": [
        "Step 1: Arc = (90/360) × 2πr.",
        "Step 2: = (1/4) × 2 × 22/7 × 10.",
        "Step 3: = 110/7 ≈ 15.71 cm."
      ],
      "answer": "≈ 15.71 cm.",
      "why": "Arc length uses same fraction on circumference."
    },
    {
      "title": "Example 4: Area of minor segment r=7, θ=90°",
      "steps": [
        "Step 1: Sector area = (90/360) × π × 49 = 38.5 cm².",
        "Step 2: Triangle area = ½ × 7 × 7 × sin 90° = 24.5.",
        "Step 3: Segment = 38.5 − 24.5 = 14 cm²."
      ],
      "answer": "14 cm².",
      "why": "Minor segment = sector − triangle."
    },
    {
      "title": "Example 5: Area of ring with outer r=10, inner r=6",
      "steps": [
        "Step 1: Ring area = π(R² − r²).",
        "Step 2: = 22/7 × (100 − 36).",
        "Step 3: = 22/7 × 64 ≈ 201.14 cm²."
      ],
      "answer": "≈ 201.14 cm².",
      "why": "Ring is outer circle minus inner circle."
    }
  ],
  "practice": [
    {
      "question": "The circumference of a circle with radius 7 cm is:",
      "options": [
        "44 cm",
        "88 cm",
        "22 cm",
        "154 cm"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "88 = 2× circumference.",
        "2": "22 = πr, missing factor 2.",
        "3": "154 = πr² (area)."
      },
      "hints": [
        "C = 2πr.",
        "2 × 22/7 × 7.",
        "= 44."
      ],
      "improveHint": "Circumference = 2πr.",
      "mistakeType": "formula"
    },
    {
      "question": "Area of circle with radius 10 cm (π≈3.14):",
      "options": [
        "31.4 cm²",
        "314 cm²",
        "100 cm²",
        "62.8 cm²"
      ],
      "answer": 1,
      "diagnosis": {
        "0": "31.4 = πr, not area.",
        "2": "100 = r² only.",
        "3": "62.8 = 2πr."
      },
      "hints": [
        "A = πr².",
        "3.14 × 100.",
        "= 314."
      ],
      "improveHint": "Area = πr².",
      "mistakeType": "formula"
    },
    {
      "question": "Area of sector with r=7, θ=90°:",
      "options": [
        "38.5 cm²",
        "154 cm²",
        "19.25 cm²",
        "77 cm²"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "154 = full circle area.",
        "2": "19.25 = half of answer.",
        "3": "77 = ½πr² (semicircle)."
      },
      "hints": [
        "(90/360) × πr².",
        "= ¼ × 154.",
        "= 38.5."
      ],
      "improveHint": "Sector = (θ/360)πr².",
      "mistakeType": "formula"
    },
    {
      "question": "Area of semicircle radius 14 cm:",
      "options": [
        "616 cm²",
        "44 cm²",
        "308 cm²",
        "154 cm²"
      ],
      "answer": 2,
      "diagnosis": {
        "0": "616 = πr² (full circle).",
        "1": "44 = 2πr? no, πr+2r.",
        "3": "154 = half of this? Actually ½π(14²)=308."
      },
      "hints": [
        "½πr².",
        "22/7 × 196 / 2.",
        "= 308."
      ],
      "improveHint": "Semicircle area = ½πr².",
      "mistakeType": "formula"
    },
    {
      "question": "Arc length of sector r=14, θ=60°:",
      "options": [
        "29.33 cm",
        "44 cm",
        "7.33 cm",
        "14.67 cm"
      ],
      "answer": 3,
      "diagnosis": {
        "0": "29.33 is double.",
        "1": "44 = full circumference.",
        "2": "7.33 is half."
      },
      "hints": [
        "(60/360) × 2πr.",
        "= (1/6) × 88.",
        "= 14.67."
      ],
      "improveHint": "Arc = (θ/360)×2πr.",
      "mistakeType": "formula"
    },
    {
      "question": "Area of ring with outer radius 10, inner radius 4 (π=3.14):",
      "options": [
        "50.24 cm²",
        "200 cm²",
        "263.76 cm²",
        "314 cm²"
      ],
      "answer": 2,
      "diagnosis": {
        "0": "50.24 = inner area.",
        "1": "200 = wrong formula.",
        "3": "314 = full outer area."
      },
      "hints": [
        "π(R²−r²).",
        "= 3.14 × 84.",
        "= 263.76."
      ],
      "improveHint": "Ring area = π(R²−r²).",
      "mistakeType": "formula"
    }
  ],
  "revision": [
    "Circumference = 2πr; Area = πr².",
    "π = 22/7 or 3.14.",
    "Sector area = (θ/360)πr².",
    "Arc length = (θ/360)2πr.",
    "Perimeter of sector = arc + 2r.",
    "Minor segment = sector − triangle (½r²sinθ).",
    "Semicircle area = ½πr²; perimeter = πr + 2r.",
    "Ring area = π(R² − r²)."
  ]
};
