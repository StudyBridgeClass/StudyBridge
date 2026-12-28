window.class10MathsCh4 = {
  startFromZero: {
    intro: "Before starting Quadratic Equations, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "If x² = 16, then x =", options: ["4 only", "−4 only", "±4", "16"], correct: 2, explanation: "x²=16 → x=4 or x=−4." },
      { question: "Factorise x² + 5x + 6:", options: ["(x+2)(x+3)", "(x+1)(x+6)", "(x−2)(x−3)", "(x+5)(x+1)"], correct: 0, explanation: "2×3=6, 2+3=5." },
      { question: "The degree of a quadratic equation is:", options: ["1", "2", "3", "0"], correct: 1, explanation: "Quadratic → highest power 2." },
      { question: "Solve x² − 9 = 0:", options: ["±3", "3", "−3", "9"], correct: 0, explanation: "x²=9 → x=±3." },
      { question: "If (x − 2)(x + 5) = 0, then x =", options: ["2 or −5", "−2 or 5", "2 or 5", "−2 or −5"], correct: 0, explanation: "Each factor = 0 → x=2, x=−5." }
    ],
    refreshers: [
      { title: "Quadratic Equation", content: "Form: ax² + bx + c = 0, where a ≠ 0.\n• a = coefficient of x², b = coefficient of x, c = constant.\n• Example: 2x² − 5x + 3 = 0 (a=2, b=−5, c=3)." },
      { title: "Degree 2", content: "Highest power of x is 2.\n• So it has at most 2 roots (solutions).\n• If x = 3 and x = −2 are roots, factors are (x−3)(x+2)." },
      { title: "Factorisation", content: "Split the middle term so the product of the two numbers equals a×c and sum equals b.\n• x²+5x+6: numbers 2 and 3 (2×3=6, 2+3=5) → (x+2)(x+3)." },
      { title: "Zero Product Rule", content: "If A × B = 0, then A = 0 or B = 0.\n• (x−2)(x+5)=0 → x−2=0 or x+5=0 → x=2 or x=−5." }
    ]
  },

  understand: [
    { title: "What is a Quadratic Equation?", content: "An equation of degree 2 in one variable.\n• Standard form: ax² + bx + c = 0, a ≠ 0.\n• Examples: x² − 5x + 6 = 0, 2x² + 3x − 2 = 0.\n• a is coefficient of x², b of x, c is constant.\n• If a = 0, it becomes linear — not quadratic." },
    { title: "Roots of a Quadratic Equation", content: "A root is a value of x that makes the equation true.\n• Example: x² − 5x + 6 = 0. Put x=2 → 4−10+6 = 0 ✓; put x=3 → 9−15+6 = 0 ✓.\n• So roots are 2 and 3.\n• A quadratic has at most 2 roots." },
    { title: "Solving by Factorisation", content: "1. Write in standard form ax²+bx+c=0.\n2. Split bx into two terms so their product = a×c and sum = b.\n3. Factor by grouping.\n4. Set each factor = 0 and solve.\n• Example: x² − 7x + 12 = 0 → (x−3)(x−4)=0 → x=3 or 4." },
    { title: "Solving by Quadratic Formula", content: "For ax² + bx + c = 0:\n• x = [−b ± √(b² − 4ac)] / (2a).\n• The expression D = b² − 4ac is called the discriminant.\n• Example: x² − 5x + 6 = 0: a=1, b=−5, c=6 → D=25−24=1 → x = (5 ± 1)/2 → x=3 or 2." },
    { title: "Nature of Roots (Discriminant)", content: "D = b² − 4ac decides the nature of roots.\n• D > 0 → two distinct real roots.\n• D = 0 → two equal real roots (repeated).\n• D < 0 → no real roots (imaginary).\n• Graph: parabola cuts x-axis at 2 points (D>0), touches at 1 point (D=0), never touches (D<0).\n• Example: x²−4x+4=0 → D=0 → roots 2, 2.", svg: "<svg viewBox='0 0 300 170' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='130' x2='280' y2='130' stroke='#888' stroke-width='1.5'/><line x1='150' y1='160' x2='150' y2='15' stroke='#888' stroke-width='1.5'/><path d='M 40 35 Q 150 230 260 35' fill='none' stroke='#2563eb' stroke-width='2.5'/><circle cx='90' cy='130' r='4' fill='#dc2626'/><circle cx='210' cy='130' r='4' fill='#dc2626'/><text x='150' y='165' text-anchor='middle' font-size='11' fill='#888'>D &gt; 0, two real roots</text></svg>" },
    { title: "Sum & Product of Roots", content: "If α and β are roots of ax²+bx+c=0:\n• Sum: α + β = −b/a.\n• Product: αβ = c/a.\n• Example: x²−5x+6=0 → α+β=5, αβ=6. Roots 2 and 3: 2+3=5 ✓, 2×3=6 ✓.\n• Build equation from roots: x² − (sum)x + product = 0." }
  ],

  examples: [
    { title: "Example 1: Solve x² − 5x + 6 = 0 by factorisation", steps: ["Step 1: Need two numbers with product 6 and sum −5 → −2 and −3.", "Step 2: x² − 2x − 3x + 6 = 0.", "Step 3: x(x−2) − 3(x−2) = 0 → (x−2)(x−3)=0.", "Step 4: x = 2 or x = 3.", "Step 5: Check: 2²−5(2)+6=0 ✓; 3²−5(3)+6=0 ✓."], answer: "Roots are x = 2 and x = 3.", why: "Factorisation works when the middle term can be split cleanly; zero product rule then gives both roots." },
    { title: "Example 2: Solve 2x² + x − 6 = 0 by formula", steps: ["Step 1: a=2, b=1, c=−6.", "Step 2: D = b² − 4ac = 1 + 48 = 49.", "Step 3: x = (−1 ± 7)/4.", "Step 4: x = 6/4 = 3/2 or x = −8/4 = −2.", "Step 5: Check x=3/2: 2(9/4)+3/2−6 = 9/2+3/2−6 = 0 ✓."], answer: "Roots: x = 3/2 and x = −2.", why: "Formula works for any quadratic; D>0 here so two distinct real roots." },
    { title: "Example 3: Find the nature of roots of x² − 4x + 5 = 0", steps: ["Step 1: a=1, b=−4, c=5.", "Step 2: D = (−4)² − 4(1)(5) = 16 − 20 = −4.", "Step 3: D < 0 → no real roots."], answer: "No real roots (imaginary).", why: "D<0 means the parabola never meets the x-axis." },
    { title: "Example 4: Find k if x² + kx + 9 = 0 has equal roots", steps: ["Step 1: Equal roots → D = 0.", "Step 2: D = k² − 4(1)(9) = k² − 36 = 0.", "Step 3: k² = 36 → k = ±6.", "Step 4: Check k=6: x²+6x+9 = (x+3)² → equal roots −3, −3 ✓."], answer: "k = 6 or k = −6.", why: "Equal roots require the discriminant to be zero." },
    { title: "Example 5: Form a quadratic equation with roots 2 and −3", steps: ["Step 1: Sum = 2 + (−3) = −1.", "Step 2: Product = 2 × (−3) = −6.", "Step 3: x² − (sum)x + product = 0 → x² + x − 6 = 0.", "Step 4: Check: (x−2)(x+3) = x² + x − 6 ✓."], answer: "x² + x − 6 = 0.", why: "Expanding (x−α)(x−β)=0 gives the sum/product form directly." }
  ],

  practice: [
    { question: "Which of these is a quadratic equation?", options: ["2x + 3 = 0", "x² − 4 = 0", "x³ + 1 = 0", "1/x = 2"], answer: 1, diagnosis: { "0": "Degree 1 → linear.", "2": "Degree 3 → cubic.", "3": "1/x has power −1 → not polynomial." }, hints: ["Degree must be 2.", "Look for x².", "x²−4=0 has degree 2."], improveHint: "Quadratic means degree 2 → highest power of x is 2.", mistakeType: "concept" },
    { question: "The roots of x² − 7x + 12 = 0 are:", options: ["3 and 4", "2 and 6", "−3 and −4", "1 and 12"], answer: 0, diagnosis: { "1": "2+6=8 ≠ 7.", "2": "Sum −7 wrong sign.", "3": "1+12=13 ≠ 7." }, hints: ["Factorise: product 12, sum 7.", "Try 3 and 4.", "(x−3)(x−4)=0."], improveHint: "Find two numbers with product = c and sum = b (with signs).", mistakeType: "calculation" },
    { question: "The discriminant of x² − 4x + 4 = 0 is:", options: ["0", "4", "16", "8"], answer: 0, diagnosis: { "1": "D=b²−4ac=16−16=0.", "2": "16 is only b².", "3": "Check 16−16=0." }, hints: ["D = b² − 4ac.", "a=1, b=−4, c=4.", "16 − 16 = 0."], improveHint: "D = b² − 4ac; plug carefully.", mistakeType: "formula" },
    { question: "If D < 0, the quadratic equation has:", options: ["Two distinct real roots", "Two equal real roots", "No real roots", "One real root"], answer: 2, diagnosis: { "0": "That's D>0.", "1": "That's D=0.", "3": "Roots come in conjugate pair or none — never exactly one." }, hints: ["Recall nature-of-roots cases.", "D<0 → imaginary.", "Parabola doesn't touch x-axis."], improveHint: "D<0 → no real roots.", mistakeType: "concept" },
    { question: "The sum of roots of 2x² − 8x + 3 = 0 is:", options: ["4", "−4", "3/2", "−3/2"], answer: 0, diagnosis: { "1": "−b/a = −(−8)/2 = 4.", "2": "3/2 is product c/a.", "3": "Wrong sign." }, hints: ["Sum = −b/a.", "a=2, b=−8.", "8/2 = 4."], improveHint: "Sum of roots = −b/a.", mistakeType: "formula" },
    { question: "If x² + kx + 9 = 0 has equal roots, k =", options: ["±6", "6 only", "±3", "9"], answer: 0, diagnosis: { "1": "k=−6 also works: (−6)²−36=0.", "2": "k=±3 gives D=9−36=−27≠0.", "3": "9 gives D=81−36=45≠0." }, hints: ["Equal roots → D=0.", "k² − 36 = 0.", "k=±6."], improveHint: "Set D=0 and solve for the unknown.", mistakeType: "concept" }
  ],

  revision: [
    "Quadratic: ax² + bx + c = 0, a ≠ 0.",
    "At most 2 roots.",
    "Factorisation: split b into two terms with product = a×c, sum = b.",
    "Quadratic formula: x = [−b ± √(b²−4ac)] / 2a.",
    "Discriminant D = b² − 4ac: D>0 → 2 distinct real; D=0 → 2 equal; D<0 → no real.",
    "Sum of roots = −b/a; product = c/a.",
    "Build equation from roots: x² − (sum)x + product = 0.",
    "Equal roots ⇒ D = 0; real roots ⇒ D ≥ 0."
  ]
};
