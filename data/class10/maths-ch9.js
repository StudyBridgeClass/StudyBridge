window.class10MathsCh9 = {
  "startFromZero": {
    "intro": "Before starting Applications of Trigonometry, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    "diagnostic": [
      {
        "question": "The angle of elevation is measured from:",
        "options": [
          "Horizontal",
          "Vertical",
          "Ground",
          "Sky"
        ],
        "correct": 0,
        "explanation": "Angle above horizontal."
      },
      {
        "question": "tan 45° =",
        "options": [
          "1",
          "0",
          "√3",
          "1/√3"
        ],
        "correct": 0,
        "explanation": "tan 45° = 1."
      },
      {
        "question": "The angle of depression is measured from:",
        "options": [
          "Horizontal (downward)",
          "Vertical",
          "Ground",
          "Upward"
        ],
        "correct": 0,
        "explanation": "Angle below horizontal."
      },
      {
        "question": "If tan θ = √3, then θ =",
        "options": [
          "60°",
          "30°",
          "45°",
          "90°"
        ],
        "correct": 0,
        "explanation": "tan 60° = √3."
      },
      {
        "question": "In a right triangle, sin θ = opp/hyp. If opp = 10 and hyp = 20, sin θ =",
        "options": [
          "1/2",
          "2",
          "1",
          "0"
        ],
        "correct": 0,
        "explanation": "10/20 = 1/2."
      }
    ],
    "refreshers": [
      {
        "title": "Angle of Elevation",
        "content": "The angle between the horizontal line and the line of sight when the object is ABOVE the horizontal.\n• Example: Looking up at the top of a tower."
      },
      {
        "title": "Angle of Depression",
        "content": "The angle between the horizontal line and the line of sight when the object is BELOW the horizontal.\n• Example: Looking down from a cliff to a boat."
      },
      {
        "title": "Line of Sight",
        "content": "The straight line from the observer's eye to the object.\n• Forms the hypotenuse of a right triangle in height problems."
      },
      {
        "title": "Right Triangle Setup",
        "content": "In heights & distances problems:\n• Vertical object = opposite side.\n• Horizontal distance = adjacent side.\n• Line of sight = hypotenuse.\n• Use sin/cos/tan with the given angle."
      }
    ]
  },
  "understand": [
    {
      "title": "Heights and Distances",
      "content": "Real-world problems solved with trigonometry.\n• Find height of a tower, building, tree, etc.\n• Find distance between objects or from a point.\n• Tools: angle of elevation, angle of depression, line of sight.\n• Always draw a right triangle."
    },
    {
      "title": "Angle of Elevation",
      "content": "Angle between the horizontal and the line of sight to an object above the horizontal.\n• Measured upward from horizontal.\n• Example: Standing on ground looking up at top of a 10 m pole → angle of elevation θ.\n• tan θ = height / distance."
    },
    {
      "title": "Angle of Depression",
      "content": "Angle between the horizontal and the line of sight to an object below the horizontal.\n• Measured downward from horizontal.\n• Equals the angle of elevation from the object to the observer (alternate angles).\n• Example: From top of cliff looking down at a boat.",
      "svg": "<svg viewBox='0 0 320 180' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='40' x2='300' y2='40' stroke='#888' stroke-width='1.5' stroke-dasharray='4 3'/><line x1='40' y1='160' x2='280' y2='160' stroke='#888' stroke-width='1.5'/><polygon points='40,160 40,40 240,160' fill='none' stroke='#2563eb' stroke-width='2'/><text x='55' y='145' font-size='12' fill='#dc2626'>θ (elevation)</text><text x='45' y='30' font-size='12' fill='#16a34a'>Horizontal</text><text x='250' y='150' font-size='12' fill='#ccc'>Observer → Object</text></svg>"
    },
    {
      "title": "Standard Values to Remember",
      "content": "sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2.\n• cos 30° = √3/2, cos 45° = 1/√2, cos 60° = 1/2.\n• tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.\n• These come up in almost every height-distance problem."
    },
    {
      "title": "Problem-Solving Steps",
      "content": "1. Draw a diagram (right triangle).\n2. Mark knowns: angle, height, distance.\n3. Identify which ratio connects the known and unknown: SOH-CAH-TOA.\n4. Solve for the unknown.\n5. Check units and reasonableness."
    },
    {
      "title": "Common Patterns",
      "content": "• Tower + shadow → tan θ = height/shadow.\n• Two angles from two points → two triangles sharing a side.\n• Angle of elevation = angle of depression (alternate angles).\n• Ladder against wall → right triangle with ladder as hypotenuse."
    }
  ],
  "examples": [
    {
      "title": "Example 1: A tower is 20 m tall. Find angle of elevation from a point 20 m away.",
      "steps": [
        "Step 1: tan θ = height/distance = 20/20 = 1.",
        "Step 2: θ = 45°."
      ],
      "answer": "Angle of elevation = 45°.",
      "why": "tan θ = opposite/adjacent."
    },
    {
      "title": "Example 2: From a point 30 m from the foot of a tower, the angle of elevation of the top is 60°. Find height.",
      "steps": [
        "Step 1: tan 60° = h/30.",
        "Step 2: √3 = h/30.",
        "Step 3: h = 30√3 m ≈ 51.96 m."
      ],
      "answer": "Height = 30√3 m.",
      "why": "Use tan = opposite/adjacent with angle 60°."
    },
    {
      "title": "Example 3: A ladder 10 m long leans against a wall making 60° with ground. Find height reached.",
      "steps": [
        "Step 1: sin 60° = h/10.",
        "Step 2: √3/2 = h/10.",
        "Step 3: h = 5√3 m ≈ 8.66 m."
      ],
      "answer": "Height = 5√3 m.",
      "why": "Ladder is hypotenuse; height is opposite to angle."
    },
    {
      "title": "Example 4: The angle of elevation of a tower from a point is 30°. Moving 20 m closer, it becomes 60°. Find height.",
      "steps": [
        "Step 1: Let height = h, initial distance = x. tan 30° = h/x → x = h√3.",
        "Step 2: After moving 20 m: tan 60° = h/(x−20) → √3 = h/(x−20).",
        "Step 3: x−20 = h/√3 → h√3 − 20 = h/√3.",
        "Step 4: 3h − 20√3 = h → 2h = 20√3 → h = 10√3 m."
      ],
      "answer": "Height = 10√3 m.",
      "why": "Two equations from two positions share the height; solve simultaneously."
    },
    {
      "title": "Example 5: From top of 50 m cliff, angle of depression of a boat is 30°. Find distance from foot.",
      "steps": [
        "Step 1: tan 30° = 50/d.",
        "Step 2: 1/√3 = 50/d.",
        "Step 3: d = 50√3 m."
      ],
      "answer": "Distance = 50√3 m.",
      "why": "Angle of depression = angle of elevation from boat; tan = height/distance."
    }
  ],
  "practice": [
    {
      "question": "The angle of elevation is measured from:",
      "options": [
        "Vertical",
        "Horizontal (upward)",
        "Sky",
        "Ground"
      ],
      "answer": 1,
      "diagnosis": {
        "0": "Vertical is 90° from horizontal.",
        "2": "Sky is direction, not measurement.",
        "3": "Ground is the horizontal line itself."
      },
      "hints": [
        "Angle above horizontal.",
        "Measured upward.",
        "Answer: horizontal."
      ],
      "improveHint": "Angle of elevation = angle above horizontal line of sight.",
      "mistakeType": "concept"
    },
    {
      "question": "A tower 30 m high casts shadow 30 m. Angle of elevation =",
      "options": [
        "45°",
        "90°",
        "30°",
        "60°"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "90° means infinite height.",
        "2": "tan 30°=1/√3, not 1.",
        "3": "tan 60°=√3, not 1."
      },
      "hints": [
        "tan θ = 30/30 = 1.",
        "tan 45° = 1.",
        "Answer: 45°."
      ],
      "improveHint": "tan θ = height/shadow.",
      "mistakeType": "concept"
    },
    {
      "question": "A ladder 20 m long makes 30° with ground. Height reached =",
      "options": [
        "10√3 m",
        "10 m",
        "20 m",
        "20√3 m"
      ],
      "answer": 1,
      "diagnosis": {
        "0": "10√3 is horizontal distance.",
        "2": "20 m is the ladder length.",
        "3": "20√3 too large."
      },
      "hints": [
        "Ladder is hypotenuse.",
        "sin 30° = h/20.",
        "h = 20 × 1/2 = 10."
      ],
      "improveHint": "sin θ = opposite/hypotenuse.",
      "mistakeType": "formula"
    },
    {
      "question": "If tan 60° = h/10, then h =",
      "options": [
        "10√3",
        "10/√3",
        "√3",
        "10"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "10/√3 = 10 tan 30°.",
        "2": "√3 = tan 60° (without ×10).",
        "3": "10 would need tan=1."
      },
      "hints": [
        "tan 60° = √3.",
        "h = 10√3.",
        "Answer: 10√3."
      ],
      "improveHint": "Substitute tan 60° = √3 and solve.",
      "mistakeType": "calculation"
    },
    {
      "question": "The angle of depression is measured from:",
      "options": [
        "Upward",
        "Vertical",
        "Ground",
        "Horizontal (downward)"
      ],
      "answer": 3,
      "diagnosis": {
        "0": "Upward = elevation.",
        "1": "Vertical downward is 90°.",
        "2": "Ground is horizontal."
      },
      "hints": [
        "Angle below horizontal.",
        "Measured downward.",
        "Answer: horizontal (downward)."
      ],
      "improveHint": "Angle of depression = angle below horizontal.",
      "mistakeType": "concept"
    },
    {
      "question": "From top of 40 m tower, angle of depression of a car is 45°. Distance of car from tower =",
      "options": [
        "40 m",
        "20 m",
        "40√3 m",
        "80 m"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "tan 45°=1 → d=40.",
        "2": "40√3 is for 30°.",
        "3": "80 is double."
      },
      "hints": [
        "tan 45° = 40/d.",
        "1 = 40/d.",
        "d = 40 m."
      ],
      "improveHint": "Angle of depression = elevation from car; tan θ = height/distance.",
      "mistakeType": "calculation"
    }
  ],
  "revision": [
    "Angle of elevation: above horizontal.",
    "Angle of depression: below horizontal; equals elevation from object.",
    "Line of sight: eye to object (hypotenuse).",
    "tan θ = height/distance; sin θ = height/line of sight.",
    "tan 30°=1/√3, 45°=1, 60°=√3.",
    "sin 30°=1/2, 45°=1/√2, 60°=√3/2.",
    "Two-position problems: two triangles share height; solve together.",
    "Draw diagram first — always."
  ]
};
