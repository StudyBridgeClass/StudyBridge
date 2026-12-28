window.class10MathsCh2 = {
  startFromZero: {
    intro: "Before starting Polynomials, let's make sure your algebra basics are strong. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "Which of these is an algebraic expression?", options: ["5", "x + 3", "7/2", "π"], correct: 1, explanation: "x + 3 has a variable x. 5, 7/2, π are just numbers." },
      { question: "The degree of 5x³ is:", options: ["1", "2", "3", "5"], correct: 2, explanation: "Highest power of x is 3." },
      { question: "In 7x² − 4x + 1, the coefficient of x is:", options: ["7", "−4", "1", "2"], correct: 1, explanation: "The term is −4x, so coefficient is −4." },
      { question: "Which of these are like terms?", options: ["3x and 3y", "5x² and −2x²", "x and x²", "4 and 4x"], correct: 1, explanation: "Both have x² power." },
      { question: "(x + 2)(x + 3) expands to:", options: ["x² + 5x + 6", "x² + 6x + 5", "x² + 5x + 5", "x² + 6"], correct: 0, explanation: "x² + 3x + 2x + 6 = x² + 5x + 6." }
    ],
    refreshers: [
      { title: "Algebraic Expression", content: "Variables and constants joined by +, −, ×, ÷.\n• Example: 3x + 2, x² − 5x + 6.\n• Each part is a 'term' with a coefficient and variable." },
      { title: "Degree of a Term", content: "Highest power of the variable in a term.\n• 5x³ → degree 3.\n• 7x² − 4x + 1 → degree 2.\n• Constant 9 → degree 0." },
      { title: "Coefficient", content: "Number multiplying the variable.\n• 7x² → coefficient 7.\n• −4x → coefficient −4 (include sign)." },
      { title: "Expanding Brackets", content: "Distributive law:\n• (x + 2)(x + 3) = x² + 5x + 6.\n• (x − 1)² = x² − 2x + 1.\n• (a + b)(a − b) = a² − b²." }
    ]
  },
  understand: [
    { title: "What is a Polynomial?", content: "Expression where powers of variables are whole numbers (0, 1, 2, 3…).\n• Example: 3x² + 2x − 5.\n• NOT polynomial: 1/x, √x, 2/(x+1).\n• Written as p(x) = aₙxⁿ + … + a₁x + a₀." },
    { title: "Degree & Types", content: "Degree = highest power of variable.\n• Linear (1): 2x + 5.\n• Quadratic (2): x² − 7x + 12.\n• Cubic (3): x³ − 5x² − 2x + 24.\n• Constant → degree 0. Zero polynomial → degree not defined." },
    { title: "Zero of a Polynomial", content: "k is a zero of p(x) if p(k) = 0.\n• p(x) = x² − 7x + 12 → p(3) = 0, p(4) = 0. Zeroes are 3 and 4.\n• Degree n polynomial → at most n zeroes." },
    { title: "Geometrical Meaning of Zeroes", content: "Zeroes are x-coordinates where graph cuts x-axis.\n• Cuts at 2 points → 2 zeroes.\n• Touches at 1 point → 1 zero.\n• Never touches → no real zero.", svg: "<svg viewBox='0 0 300 160' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='120' x2='280' y2='120' stroke='#888' stroke-width='1.5'/><line x1='150' y1='145' x2='150' y2='15' stroke='#888' stroke-width='1.5'/><path d='M 40 35 Q 150 215 260 35' fill='none' stroke='#2563eb' stroke-width='2.5'/><circle cx='90' cy='120' r='4' fill='#dc2626'/><circle cx='210' cy='120' r='4' fill='#dc2626'/></svg>" },
    { title: "Zeroes & Coefficients", content: "Quadratic ax² + bx + c (zeroes α, β):\n• Sum: α + β = −b/a.\n• Product: αβ = c/a.\nCubic ax³ + bx² + cx + d (zeroes α, β, γ):\n• Sum = −b/a.\n• Pair-sum = c/a.\n• Product = −d/a." },
    { title: "Division Algorithm", content: "p(x) = g(x)·q(x) + r(x).\n• q(x) = quotient, r(x) = remainder.\n• deg r(x) < deg g(x).\n• Example: (x³ − 3x² + 5x − 3) ÷ (x − 2) → q = x² − x + 3, r = 3." }
  ],
  examples: [
    { title: "Example 1: Zero of 2x + 5", steps: ["Step 1: 2x + 5 = 0", "Step 2: 2x = −5", "Step 3: x = −5/2", "Step 4: Check: 2(−5/2) + 5 = 0 ✓"], answer: "Zero is x = −5/2.", why: "Set p(x)=0 and solve for x." },
    { title: "Example 2: Zeroes of x² − 7x + 12", steps: ["Step 1: x² − 7x + 12 = 0", "Step 2: (x − 3)(x − 4) = 0", "Step 3: Zeroes α=3, β=4", "Step 4: Sum = 7 = −b/a ✓", "Step 5: Product = 12 = c/a ✓"], answer: "Zeroes are 3 and 4.", why: "Factorise and verify sum/product formulas." },
    { title: "Example 3: Quadratic from sum=3, product=−10", steps: ["Step 1: Form = x² − (sum)x + (product)", "Step 2: x² − 3x − 10", "Step 3: Check: (x−5)(x+2) ✓"], answer: "x² − 3x − 10", why: "Expanding (x−α)(x−β) gives this form." },
    { title: "Example 4: Divide x³ − 3x² + 5x − 3 by x − 2", steps: ["Step 1: x³ ÷ x = x² → subtract (x³−2x²) → −x²+5x−3", "Step 2: −x² ÷ x = −x → subtract (−x²+2x) → 3x−3", "Step 3: 3x ÷ x = 3 → subtract (3x−6) → remainder 3", "Step 4: q = x² − x + 3, r = 3"], answer: "q(x) = x² − x + 3, r(x) = 3.", why: "Long division: divide leading term, multiply, subtract." },
    { title: "Example 5: Verify zeroes of x³ − 5x² − 2x + 24", steps: ["Step 1: p(−2)=0 → root −2", "Step 2: p(3)=0 → root 3", "Step 3: p(4)=0 → root 4", "Step 4: Sum = 5 = −b/a ✓", "Step 5: Pair-sum = −2 = c/a ✓", "Step 6: Product = −24 = −d/a ✓"], answer: "Zeroes −2, 3, 4 verified.", why: "Compare expanded (x−α)(x−β)(x−γ) with coefficients." }
  ],
  practice: [
    { question: "Zero of p(x) = 3x − 6 is:", options: ["2", "−2", "3", "6"], answer: 0, diagnosis: { "1": "p(−2) = −12 ≠ 0.", "2": "3 gives p(3) = 3 ≠ 0.", "3": "6 gives p(6) = 12 ≠ 0." }, hints: ["Set p(x)=0.", "3x = 6.", "Divide by 3."], improveHint: "Set polynomial = 0 and solve.", mistakeType: "concept" },
    { question: "Degree of 4x³ − 2x² + 7x − 1 is:", options: ["4", "2", "3", "1"], answer: 2, diagnosis: { "0": "4 is coefficient, not degree.", "1": "2 is middle term's power.", "3": "1 is lowest variable power." }, hints: ["Highest power of x.", "Powers are 3, 2, 1, 0.", "Pick largest."], improveHint: "Degree = highest exponent on variable.", mistakeType: "concept" },
    { question: "Sum of zeroes of x² − 5x + 6 is:", options: ["−5", "6", "5", "−6"], answer: 2, diagnosis: { "0": "Sign slip in −b/a.", "1": "6 is product c/a.", "3": "−6 is wrong sign." }, hints: ["α+β = −b/a.", "a=1, b=−5.", "−b = 5."], improveHint: "Sum = −b/a.", mistakeType: "formula" },
    { question: "Product of zeroes of 2x² − 7x + 3 is:", options: ["7/2", "3", "−3/2", "3/2"], answer: 3, diagnosis: { "0": "7/2 is sum.", "1": "3 is c without /a.", "2": "Wrong sign." }, hints: ["Product = c/a.", "a=2, c=3.", "3/2."], improveHint: "Product = c/a.", mistakeType: "formula" },
    { question: "Quadratic with zeroes 2 and −3 is:", options: ["x² − x − 6", "x² + x − 6", "x² + x + 6", "x² − x + 6"], answer: 1, diagnosis: { "0": "Zeroes are −2, 3.", "2": "Product +6 wrong.", "3": "Product +6 wrong." }, hints: ["x² − (sum)x + product.", "Sum=−1, prod=−6.", "x² + x − 6."], improveHint: "x² − (α+β)x + αβ.", mistakeType: "sign" },
    { question: "Remainder when x³ + 2x² − 3x + 4 ÷ (x − 1):", options: ["2", "−2", "0", "4"], answer: 3, diagnosis: { "0": "Re-add 1+2−3+4.", "1": "Sign error.", "2": "p(1) ≠ 0." }, hints: ["Remainder = p(1).", "Plug x=1.", "1+2−3+4 = 4."], improveHint: "Dividing by x−k gives remainder p(k).", mistakeType: "calculation" }
  ],
  revision: [
    "Polynomial: whole-number powers only.",
    "Degree: highest power (Linear 1, Quadratic 2, Cubic 3).",
    "Zero: k where p(k) = 0.",
    "Graph: zeroes are x-intercepts.",
    "Quadratic: sum = −b/a, product = c/a.",
    "Cubic: sum = −b/a, pair-sum = c/a, product = −d/a.",
    "Build quadratic: x² − sum·x + product.",
    "Division: p(x) = g(x)q(x) + r(x), deg r < deg g."
  ]
};
