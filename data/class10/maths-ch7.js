window.class10MathsCh7 = {
  "startFromZero": {
    "intro": "Before starting Coordinate Geometry, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    "diagnostic": [
      {
        "question": "The point (3, 4) lies in which quadrant?",
        "options": [
          "I",
          "II",
          "III",
          "IV"
        ],
        "correct": 0,
        "explanation": "Both x and y positive → Quadrant I."
      },
      {
        "question": "The x-coordinate of (5, −2) is:",
        "options": [
          "5",
          "−2",
          "2",
          "0"
        ],
        "correct": 0,
        "explanation": "First coordinate is x = 5."
      },
      {
        "question": "The distance between (0,0) and (3,4) is:",
        "options": [
          "5",
          "7",
          "1",
          "25"
        ],
        "correct": 0,
        "explanation": "√(9+16)=5."
      },
      {
        "question": "The midpoint of (2,4) and (6,8) is:",
        "options": [
          "(4,6)",
          "(8,12)",
          "(3,5)",
          "(2,2)"
        ],
        "correct": 0,
        "explanation": "((2+6)/2, (4+8)/2) = (4,6)."
      },
      {
        "question": "The point on the x-axis has:",
        "options": [
          "y = 0",
          "x = 0",
          "x = y",
          "x = 1"
        ],
        "correct": 0,
        "explanation": "On x-axis, y-coordinate is 0."
      }
    ],
    "refreshers": [
      {
        "title": "Coordinate Plane",
        "content": "Two perpendicular axes: x-axis (horizontal) and y-axis (vertical).\n• Intersect at origin O(0,0).\n• A point is written as (x, y): x = distance from y-axis, y = distance from x-axis."
      },
      {
        "title": "Quadrants",
        "content": "The axes divide the plane into 4 quadrants:\n• I: (+, +)\n• II: (−, +)\n• III: (−, −)\n• IV: (+, −)\n• Points on axes do not belong to any quadrant."
      },
      {
        "title": "Distance Formula",
        "content": "Distance between P(x₁,y₁) and Q(x₂,y₂):\n• d = √[(x₂−x₁)² + (y₂−y₁)²].\n• Example: (0,0) to (3,4): √(9+16) = 5."
      },
      {
        "title": "Midpoint Formula",
        "content": "Midpoint of P(x₁,y₁) and Q(x₂,y₂):\n• M = ((x₁+x₂)/2, (y₁+y₂)/2).\n• Example: (2,4) and (6,8) → (4,6)."
      }
    ]
  },
  "understand": [
    {
      "title": "Cartesian Coordinate System",
      "content": "A plane with x-axis and y-axis intersecting at origin O(0,0).\n• Any point is written as ordered pair (x, y).\n• x = abscissa (horizontal position), y = ordinate (vertical position).\n• Example: (3, 4) is 3 units right, 4 units up from origin."
    },
    {
      "title": "Quadrants & Signs",
      "content": "Quadrant I: (+, +)\nQuadrant II: (−, +)\nQuadrant III: (−, −)\nQuadrant IV: (+, −)\n• On x-axis: y = 0.\n• On y-axis: x = 0.\n• Origin: (0, 0)."
    },
    {
      "title": "Distance Formula",
      "content": "Distance between P(x₁,y₁) and Q(x₂,y₂):\n• d = √[(x₂−x₁)² + (y₂−y₁)²].\n• Derived from Pythagoras theorem.\n• Distance from origin: √(x² + y²).\n• Equal distances → points on perpendicular bisector.",
      "svg": "<svg viewBox='0 0 260 200' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='160' x2='240' y2='160' stroke='#888' stroke-width='1.5'/><line x1='60' y1='185' x2='60' y2='15' stroke='#888' stroke-width='1.5'/><circle cx='140' cy='70' r='5' fill='#2563eb'/><circle cx='200' cy='120' r='5' fill='#dc2626'/><line x1='140' y1='70' x2='200' y2='120' stroke='#16a34a' stroke-width='2' stroke-dasharray='4 3'/><text x='140' y='55' text-anchor='middle' font-size='12' fill='#2563eb'>P(x₁, y₁)</text><text x='200' y='140' text-anchor='middle' font-size='12' fill='#dc2626'>Q(x₂, y₂)</text><text x='175' y='85' text-anchor='middle' font-size='11' fill='#16a34a'>d</text></svg>"
    },
    {
      "title": "Section Formula",
      "content": "Point P dividing line segment AB in ratio m:n:\n• P = ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)).\n• Midpoint is a special case with m:n = 1:1 → ((x₁+x₂)/2, (y₁+y₂)/2).\n• Example: A(2,3), B(8,7) in ratio 1:2 → (4, 13/3)."
    },
    {
      "title": "Area of a Triangle",
      "content": "If vertices are (x₁,y₁), (x₂,y₂), (x₃,y₃):\n• Area = ½ |x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|.\n• If area = 0 → points are collinear.\n• Example: (0,0), (3,0), (0,4) → area = 6 sq units."
    },
    {
      "title": "Collinearity",
      "content": "Three points A, B, C are collinear if they lie on the same straight line.\n• Check: Area of △ABC = 0, OR\n• AB + BC = AC (distances), OR\n• Slopes equal (in higher classes)."
    }
  ],
  "examples": [
    {
      "title": "Example 1: Find distance between (1,2) and (4,6)",
      "steps": [
        "Step 1: d = √[(4−1)² + (6−2)²].",
        "Step 2: = √[9 + 16] = √25.",
        "Step 3: d = 5 units."
      ],
      "answer": "Distance = 5 units.",
      "why": "Distance formula applies Pythagoras on coordinates."
    },
    {
      "title": "Example 2: Find midpoint of (−2, 3) and (6, −5)",
      "steps": [
        "Step 1: M = ((−2+6)/2, (3−5)/2).",
        "Step 2: = (4/2, −2/2).",
        "Step 3: M = (2, −1)."
      ],
      "answer": "Midpoint = (2, −1).",
      "why": "Midpoint averages both coordinates."
    },
    {
      "title": "Example 3: Find point dividing (2,3) and (8,7) in ratio 1:2",
      "steps": [
        "Step 1: m:n = 1:2. x = (1×8 + 2×2)/3 = 12/3 = 4.",
        "Step 2: y = (1×7 + 2×3)/3 = 13/3.",
        "Step 3: Point = (4, 13/3)."
      ],
      "answer": "(4, 13/3).",
      "why": "Section formula weights each coordinate by the opposite ratio."
    },
    {
      "title": "Example 4: Find area of triangle (0,0), (4,0), (0,3)",
      "steps": [
        "Step 1: Area = ½|0(0−3) + 4(3−0) + 0(0−0)|.",
        "Step 2: = ½|0 + 12 + 0| = 6.",
        "Step 3: Area = 6 sq units."
      ],
      "answer": "6 sq units.",
      "why": "Formula works for any triangle; absolute value keeps area positive."
    },
    {
      "title": "Example 5: Check if (1,2), (3,6), (5,10) are collinear",
      "steps": [
        "Step 1: Area = ½|1(6−10) + 3(10−2) + 5(2−6)|.",
        "Step 2: = ½|−4 + 24 − 20| = ½×0 = 0.",
        "Step 3: Area = 0 → points are collinear."
      ],
      "answer": "Yes, collinear.",
      "why": "Zero area means no triangle → all on one line."
    }
  ],
  "practice": [
    {
      "question": "The distance between (0,0) and (6,8) is:",
      "options": [
        "14",
        "10",
        "100",
        "2"
      ],
      "answer": 1,
      "diagnosis": {
        "0": "6+8=14 is wrong — use Pythagoras.",
        "2": "36+64=100, but distance is √100=10.",
        "3": "8−6=2, not distance."
      },
      "hints": [
        "Use d = √(x²+y²).",
        "36 + 64 = 100.",
        "√100 = 10."
      ],
      "improveHint": "Distance from origin = √(x² + y²).",
      "mistakeType": "formula"
    },
    {
      "question": "The midpoint of (3,5) and (7,9) is:",
      "options": [
        "(2,2)",
        "(5,7)",
        "(4,6)",
        "(10,14)"
      ],
      "answer": 1,
      "diagnosis": {
        "0": "Wrong formula used.",
        "2": "Average is 5,7 — not 4,6.",
        "3": "That's the sum, not midpoint."
      },
      "hints": [
        "Average x's and y's.",
        "(3+7)/2 = 5.",
        "(5+9)/2 = 7."
      ],
      "improveHint": "Midpoint = average of corresponding coordinates.",
      "mistakeType": "formula"
    },
    {
      "question": "Point (0, −4) lies on:",
      "options": [
        "Origin",
        "x-axis",
        "y-axis",
        "Quadrant I"
      ],
      "answer": 2,
      "diagnosis": {
        "0": "Origin is (0,0).",
        "1": "x-axis points have y=0.",
        "3": "Quadrant I needs both positive."
      },
      "hints": [
        "x-coordinate = 0.",
        "Points with x=0 are on y-axis.",
        "Answer: y-axis."
      ],
      "improveHint": "x=0 → y-axis; y=0 → x-axis.",
      "mistakeType": "concept"
    },
    {
      "question": "The point dividing (2,4) and (6,8) in ratio 1:1 is:",
      "options": [
        "(5,6)",
        "(4,6)",
        "(8,12)",
        "(3,5)"
      ],
      "answer": 1,
      "diagnosis": {
        "0": "Section formula gives (4,6).",
        "2": "That's the sum.",
        "3": "Recompute: (2+6)/2=4."
      },
      "hints": [
        "1:1 → midpoint.",
        "Average coords.",
        "(4, 6)."
      ],
      "improveHint": "1:1 ratio → midpoint formula.",
      "mistakeType": "concept"
    },
    {
      "question": "Area of triangle with vertices (0,0), (4,0), (0,3):",
      "options": [
        "24",
        "7",
        "12",
        "6"
      ],
      "answer": 3,
      "diagnosis": {
        "0": "24 is 2× area.",
        "1": "7 = 4+3, not area.",
        "2": "12 is ½ without applying ½."
      },
      "hints": [
        "½ |x₁(y₂−y₃)+...|.",
        "½ × base × height = ½ × 4 × 3.",
        "= 6."
      ],
      "improveHint": "½ base × height for right triangle.",
      "mistakeType": "calculation"
    },
    {
      "question": "If distance of (x,0) from (0,0) is 5, then x =",
      "options": [
        "±5",
        "5 only",
        "−5 only",
        "25"
      ],
      "answer": 0,
      "diagnosis": {
        "1": "x can be −5 too (on x-axis).",
        "2": "x can be +5 too.",
        "3": "25 = x², not x."
      },
      "hints": [
        "Distance from origin √(x²+0).",
        "x² = 25.",
        "x = ±5."
      ],
      "improveHint": "√(x²) = |x|, so x = ±5.",
      "mistakeType": "concept"
    }
  ],
  "revision": [
    "Point on plane: (x, y); origin (0,0).",
    "Quadrants: I(+,+), II(−,+), III(−,−), IV(+,−).",
    "x=0 → on y-axis; y=0 → on x-axis.",
    "Distance: √[(x₂−x₁)² + (y₂−y₁)²].",
    "Distance from origin: √(x²+y²).",
    "Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2).",
    "Section formula: ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)).",
    "Area of triangle: ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|; area 0 → collinear."
  ]
};
