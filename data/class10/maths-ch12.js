window.class10MathsCh12 = {
  "startFromZero": {
    "intro": "Before starting Surface Areas and Volumes, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    "diagnostic": [
      {
        "question": "The volume of a cube of side a is:",
        "options": [
          "a³",
          "a²",
          "6a²",
          "3a"
        ],
        "correct": 0,
        "explanation": "V = a³."
      },
      {
        "question": "The curved surface area of a cylinder is:",
        "options": [
          "2πrh",
          "πr²h",
          "πr(r+h)",
          "2πr²"
        ],
        "correct": 0,
        "explanation": "CSA = 2πrh."
      },
      {
        "question": "The volume of a sphere radius r is:",
        "options": [
          "4/3 πr³",
          "4πr²",
          "2/3 πr³",
          "πr³"
        ],
        "correct": 0,
        "explanation": "V = 4/3 πr³."
      },
      {
        "question": "The total surface area of a cube side 5 cm is:",
        "options": [
          "150 cm²",
          "125 cm²",
          "25 cm²",
          "100 cm²"
        ],
        "correct": 0,
        "explanation": "6a² = 6×25 = 150."
      },
      {
        "question": "The volume of a cylinder radius r, height h is:",
        "options": [
          "πr²h",
          "2πrh",
          "πr²",
          "1/3 πr²h"
        ],
        "correct": 0,
        "explanation": "V = πr²h."
      }
    ],
    "refreshers": [
      {
        "title": "Cube & Cuboid",
        "content": "Cube side a: V=a³, TSA=6a², CSA=4a².\n• Cuboid l×b×h: V=lbh, TSA=2(lb+bh+hl), CSA=2h(l+b)."
      },
      {
        "title": "Cylinder",
        "content": "Radius r, height h:\n• V = πr²h.\n• CSA = 2πrh.\n• TSA = 2πr(r+h)."
      },
      {
        "title": "Cone",
        "content": "Radius r, height h, slant l (l²=r²+h²):\n• V = 1/3 πr²h.\n• CSA = πrl.\n• TSA = πr(l+r)."
      },
      {
        "title": "Sphere & Hemisphere",
        "content": "Sphere radius r:\n• V = 4/3 πr³, SA = 4πr².\n• Hemisphere: V = 2/3 πr³, CSA = 2πr², TSA = 3πr²."
      }
    ]
  },
  "understand": [
    {
      "title": "Surface Area vs Volume",
      "content": "Surface area = total area of outer surface (units², cm²).\n• Volume = space occupied (units³, cm³).\n• Surface area: paint, covering, cloth.\n• Volume: water, capacity, material."
    },
    {
      "title": "Cube & Cuboid",
      "content": "Cube (side a): V=a³, TSA=6a², CSA=4a².\n• Cuboid (l,b,h): V=lbh, TSA=2(lb+bh+hl), CSA=2h(l+b).\n• Diagonal of cuboid = √(l²+b²+h²)."
    },
    {
      "title": "Cylinder",
      "content": "Radius r, height h:\n• V = πr²h.\n• CSA = 2πrh (curved side).\n• TSA = 2πr(r+h).\n• Example: r=7, h=10 → CSA = 440 cm².",
      "svg": "<svg viewBox='0 0 300 180' xmlns='http://www.w3.org/2000/svg'><ellipse cx='150' cy='40' rx='60' ry='18' fill='none' stroke='#2563eb' stroke-width='2'/><line x1='90' y1='40' x2='90' y2='140' stroke='#2563eb' stroke-width='2'/><line x1='210' y1='40' x2='210' y2='140' stroke='#2563eb' stroke-width='2'/><ellipse cx='150' cy='140' rx='60' ry='18' fill='none' stroke='#2563eb' stroke-width='2' stroke-dasharray='4 3'/><text x='150' y='170' text-anchor='middle' font-size='12' fill='#ccc'>Cylinder (r, h)</text></svg>"
    },
    {
      "title": "Cone",
      "content": "Radius r, height h, slant l = √(r²+h²):\n• V = 1/3 πr²h.\n• CSA = πrl.\n• TSA = πr(l+r).\n• Example: r=3, h=4 → l=5, CSA=15π cm²."
    },
    {
      "title": "Sphere & Hemisphere",
      "content": "Sphere r: V=4/3 πr³, SA=4πr².\n• Hemisphere: V=2/3 πr³, CSA=2πr², TSA=3πr².\n• Example: r=7 → sphere SA=616 cm²."
    },
    {
      "title": "Frustum of a Cone",
      "content": "Cone with top cut parallel to base. Radii R (bottom), r (top), height h, slant l = √(h²+(R−r)²).\n• V = (1/3)πh(R²+r²+Rr).\n• CSA = π(R+r)l.\n• TSA = π(R+r)l + πR² + πr²."
    }
  ],
  "examples": [
    {
      "title": "Example 1: Cube side 5 cm → find TSA and volume",
      "steps": [
        "Step 1: TSA = 6a² = 6×25 = 150 cm².",
        "Step 2: V = a³ = 125 cm³."
      ],
      "answer": "TSA=150 cm², V=125 cm³.",
      "why": "Direct formulas."
    },
    {
      "title": "Example 2: Cylinder r=7, h=10 → CSA",
      "steps": [
        "Step 1: CSA = 2πrh.",
        "Step 2: = 2 × 22/7 × 7 × 10 = 440 cm²."
      ],
      "answer": "440 cm².",
      "why": "CSA = 2πrh; π=22/7 cancels cleanly with r=7."
    },
    {
      "title": "Example 3: Cone r=3, h=4 → V and CSA",
      "steps": [
        "Step 1: l = √(9+16) = 5.",
        "Step 2: V = 1/3 × π × 9 × 4 = 12π cm³.",
        "Step 3: CSA = πrl = 15π cm²."
      ],
      "answer": "V=12π, CSA=15π cm²/cm³.",
      "why": "Slant l from Pythagoras."
    },
    {
      "title": "Example 4: Sphere r=7 → SA and V",
      "steps": [
        "Step 1: SA = 4πr² = 4×22/7×49 = 616 cm².",
        "Step 2: V = 4/3πr³ = 4/3×22/7×343 = 1437.33 cm³."
      ],
      "answer": "SA=616 cm², V≈1437.33 cm³.",
      "why": "Standard sphere formulas."
    },
    {
      "title": "Example 5: Hemisphere r=7 → TSA",
      "steps": [
        "Step 1: TSA = 3πr².",
        "Step 2: = 3×22/7×49 = 462 cm²."
      ],
      "answer": "462 cm².",
      "why": "Hemisphere TSA = curved (2πr²) + flat base (πr²)."
    }
  ],
  "practice": [
    {
      "question": "Volume of cube side 4 cm:",
      "options": [
        "16 cm³",
        "64 cm³",
        "48 cm³",
        "96 cm³"
      ],
      "answer": 1,
      "diagnosis": {
        "0": "16 = a², not a³.",
        "2": "48 = 3a²? nope.",
        "3": "96 = 6a², TSA not V."
      },
      "hints": [
        "V = a³.",
        "4³.",
        "= 64."
      ],
      "improveHint": "Cube volume = side³.",
      "mistakeType": "formula"
    },
    {
      "question": "CSA of cylinder r=7, h=5 (π=22/7):",
      "options": [
        "440 cm²",
        "220 cm²",
        "154 cm²",
        "110 cm²"
      ],
      "answer": 1,
      "diagnosis": {
        "0": "440 would be h=10.",
        "2": "154 = πr².",
        "3": "110 = πrh (forgot factor 2)."
      },
      "hints": [
        "CSA = 2πrh.",
        "= 2×22/7×7×5.",
        "= 220."
      ],
      "improveHint": "CSA = 2πrh.",
      "mistakeType": "formula"
    },
    {
      "question": "Volume of cone r=3, h=4 (π=3.14):",
      "options": [
        "37.68 cm³",
        "113.04 cm³",
        "12.56 cm³",
        "75.36 cm³"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "113.04 = full cylinder.",
        "2": "12.56 = πr² only.",
        "3": "75.36 = cylinder for h=4? no."
      },
      "hints": [
        "V = 1/3 πr²h.",
        "= 1/3×3.14×9×4.",
        "= 37.68."
      ],
      "improveHint": "Cone volume = 1/3 πr²h.",
      "mistakeType": "formula"
    },
    {
      "question": "SA of sphere r=7 (π=22/7):",
      "options": [
        "308 cm²",
        "154 cm²",
        "616 cm²",
        "1232 cm²"
      ],
      "answer": 2,
      "diagnosis": {
        "0": "308 = hemisphere CSA.",
        "1": "154 = πr².",
        "3": "1232 = double."
      },
      "hints": [
        "SA = 4πr².",
        "= 4×22/7×49.",
        "= 616."
      ],
      "improveHint": "Sphere SA = 4πr².",
      "mistakeType": "formula"
    },
    {
      "question": "TSA of hemisphere r=7 (π=22/7):",
      "options": [
        "308 cm²",
        "154 cm²",
        "616 cm²",
        "462 cm²"
      ],
      "answer": 3,
      "diagnosis": {
        "0": "308 = CSA only (2πr²).",
        "1": "154 = flat base only.",
        "2": "616 = full sphere SA."
      },
      "hints": [
        "TSA = 3πr².",
        "= 3×22/7×49.",
        "= 462."
      ],
      "improveHint": "Hemisphere TSA = 3πr².",
      "mistakeType": "formula"
    },
    {
      "question": "TSA of cuboid 5×4×3 cm:",
      "options": [
        "120 cm²",
        "94 cm²",
        "60 cm²",
        "47 cm²"
      ],
      "answer": 1,
      "diagnosis": {
        "0": "120 = 2×volume.",
        "2": "60 = volume.",
        "3": "47 = half of TSA."
      },
      "hints": [
        "2(lb+bh+hl).",
        "= 2(20+12+15).",
        "= 94."
      ],
      "improveHint": "TSA = 2(lb+bh+hl).",
      "mistakeType": "formula"
    }
  ],
  "revision": [
    "Cube: V=a³, TSA=6a², CSA=4a².",
    "Cuboid: V=lbh, TSA=2(lb+bh+hl).",
    "Cylinder: V=πr²h, CSA=2πrh, TSA=2πr(r+h).",
    "Cone: V=1/3πr²h, CSA=πrl, TSA=πr(l+r); l=√(r²+h²).",
    "Sphere: V=4/3πr³, SA=4πr².",
    "Hemisphere: V=2/3πr³, CSA=2πr², TSA=3πr².",
    "Frustum: V=1/3πh(R²+r²+Rr), CSA=π(R+r)l.",
    "Surface area → units², Volume → units³."
  ]
};
