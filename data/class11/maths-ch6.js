window.class11MathsCh6 = {
  chapter: "Linear Inequalities",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Linear Inequalities, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "If x + 3 > 5, then x >:", options: ["1", "2", "3", "8"], correct: 1, explanation: "Subtract 3 from both sides: x > 2." },
      { question: "When you multiply an inequality by a negative number, the inequality sign:", options: ["stays the same", "reverses", "becomes equality", "disappears"], correct: 1, explanation: "Multiplying/dividing by a negative number reverses the inequality sign." },
      { question: "The solution of 2x ≤ 6 is:", options: ["x ≤ 3", "x ≥ 3", "x < 3", "x > 3"], correct: 0, explanation: "Divide by 2 (positive) → x ≤ 3." },
      { question: "On a number line, x ≥ 2 is shown with:", options: ["an open circle at 2", "a closed circle at 2 and shading to the right", "a closed circle at 2 and shading to the left", "only a point at 2"], correct: 1, explanation: "≥ includes 2 (closed circle) and all values greater than 2 (right)." },
      { question: "If −2x > 4, then x:", options: ["< −2", "> −2", "≤ −2", "≥ −2"], correct: 0, explanation: "Divide by −2 reverses the sign: x < −2." }
    ],
    refreshers: [
      { title: "Inequalities and Their Rules", content: "An inequality compares two expressions using <, >, ≤, ≥.\n• Adding/subtracting the same number keeps the sign.\n• Multiplying/dividing by a positive number keeps the sign.\n• Multiplying/dividing by a negative number reverses the sign.\n• Example: −3x < 9 → x > −3." },
      { title: "Solving Linear Inequalities in One Variable", content: "Solve like an equation, but reverse the sign when multiplying/dividing by a negative.\n• 2x − 3 ≤ 7 → 2x ≤ 10 → x ≤ 5.\n• −4x ≥ 12 → x ≤ −3.\n• Combine with fractions by multiplying through by the LCM.\n• Always check the direction of the inequality." },
      { title: "Number Line Representation", content: "• x > a: open circle at a, shade right.\n• x ≥ a: closed circle at a, shade right.\n• x < a: open circle at a, shade left.\n• x ≤ a: closed circle at a, shade left.\n• Compound inequalities like a < x ≤ b give an interval (a, b] on the number line." }
    ]
  },
  understand: [
    { title: "Basic Properties of Inequalities", content: "For real numbers a, b, c:\n• If a < b, then a + c < b + c and a − c < b − c.\n• If a < b and c > 0, then ac < bc and a/c < b/c.\n• If a < b and c < 0, then ac > bc and a/c > b/c (sign reverses).\n• If a < b and b < c, then a < c (transitivity).\n• These rules hold for ≤, >, ≥ with the same negative-multiplier reversal." },
    { title: "Linear Inequalities in One Variable", content: "A linear inequality in one variable has the form ax + b < c (or ≤, >, ≥), a ≠ 0.\n• Solve by isolating x, reversing sign when dividing/multiplying by a negative.\n• The solution set is an interval on the real line.\n• Example: 3x − 5 < 7 → 3x < 12 → x < 4, solution (−∞, 4).\n• Word problems: translate conditions into inequalities." },
    { title: "Graphical Solution and Number Line", content: "Represent the solution set on the number line:\n• Open circle for strict inequalities (<, >).\n• Closed circle for non-strict (≤, ≥).\n• Shade the region satisfying the inequality.\n• Compound inequality a < x ≤ b → interval (a, b].\n• Two inequalities joined by 'and' → intersection; 'or' → union." },
    { title: "Linear Inequalities in Two Variables", content: "An inequality ax + by < c (or ≤, >, ≥) in two variables represents a half-plane.\n• Replace inequality by equation ax + by = c → draw the boundary line.\n• Use a dashed line for strict (<, >), solid line for ≤, ≥.\n• Test a point (e.g. origin) to decide which half-plane to shade.\n• The solution set is the shaded region." },
    { title: "System of Linear Inequalities", content: "The solution of a system is the intersection of the individual solution sets.\n• Graph each inequality on the same plane.\n• Shade the common region.\n• Example: x + y ≤ 4, x ≥ 0, y ≥ 0 gives a triangular region in the first quadrant.\n• Corner points of the feasible region are useful in linear programming (later topic)." }
  ],
  examples: [
    { title: "Example 1: Solve a one-variable inequality", steps: ["Solve 3x − 5 < 7.", "Add 5: 3x < 12.", "Divide by 3 (positive): x < 4."], answer: "x < 4, i.e. x ∈ (−∞, 4).", why: "Isolate x using inverse operations; sign unchanged since divisor is positive." },
    { title: "Example 2: Inequality with negative coefficient", steps: ["Solve −2x + 1 ≥ 7.", "Subtract 1: −2x ≥ 6.", "Divide by −2 (reverse sign): x ≤ −3."], answer: "x ≤ −3, i.e. x ∈ (−∞, −3].", why: "Dividing by a negative number reverses the inequality." },
    { title: "Example 3: Compound inequality", steps: ["Solve −1 < 2x + 3 ≤ 9.", "Subtract 3: −4 < 2x ≤ 6.", "Divide by 2: −2 < x ≤ 3."], answer: "x ∈ (−2, 3].", why: "Apply operations to all three parts; interval includes 3 but not −2." },
    { title: "Example 4: Graphical half-plane", steps: ["Represent x + y ≤ 4 graphically.", "Draw line x + y = 4 (solid, since ≤).", "Test (0, 0): 0 + 0 ≤ 4 ✓ → shade the side containing the origin."], answer: "Half-plane below/left of x + y = 4 including the line.", why: "Solid boundary because of ≤; origin test selects the correct side." },
    { title: "Example 5: System of two inequalities", steps: ["Solve graphically: x + y ≤ 4 and x − y ≥ 0.", "Line 1: x + y = 4 (solid); origin test true → shade below.", "Line 2: x − y = 0 (solid); test (2, 0): 2 − 0 ≥ 0 ✓ → shade side containing (2, 0)."], answer: "Common shaded region satisfying both.", why: "Solution set is the intersection of the two half-planes." },
    { title: "Example 6: Word problem", steps: ["A student can spend at most ₹100 on pens (₹10 each) and notebooks (₹20 each). Write an inequality.", "Let x = pens, y = notebooks: 10x + 20y ≤ 100.", "Simplify: x + 2y ≤ 10."], answer: "x + 2y ≤ 10 (x, y ≥ 0 integers).", why: "Budget constraint gives a linear inequality; non-negativity for counts." }
  ],
  practice: [
    { question: "If x + 5 > 8, then x >:", options: ["2", "3", "4", "13"], answer: 1, diagnosis: ["Subtract 5 correctly.", "Correct! x > 3.", "That's adding 5.", "That's 8 + 5."], improveHint: "Subtract 5 from both sides." },
    { question: "If −3x < 9, then x:", options: ["> −3", "< −3", "> 3", "< 3"], answer: 0, diagnosis: ["Correct! Dividing by −3 reverses the sign.", "Sign must reverse: x > −3.", "9 ÷ 3 = 3, not −3.", "Both magnitude and sign need care."], improveHint: "Divide by −3 and reverse inequality → x > −3." },
    { question: "The solution of 2x − 4 ≤ 6 is:", options: ["x ≤ 5", "x ≥ 5", "x ≤ 1", "x ≥ 1"], answer: 0, diagnosis: ["Correct! 2x ≤ 10 → x ≤ 5.", "Sign should be ≤.", "That's 6 − 4 divided by 2.", "Wrong sign."], improveHint: "Add 4, then divide by 2: x ≤ 5." },
    { question: "On a number line, x > 2 is represented by:", options: ["closed circle at 2, shade right", "open circle at 2, shade right", "open circle at 2, shade left", "closed circle at 2, shade left"], answer: 1, diagnosis: ["Strict inequality uses open circle.", "Correct! Open circle and shade right.", "Wrong direction.", "Wrong both."], improveHint: "Strict >: open circle; greater values: shade right." },
    { question: "Which point satisfies x + y ≤ 4?", options: ["(3, 2)", "(2, 2)", "(4, 1)", "(1, 4)"], answer: 1, diagnosis: ["3 + 2 = 5 > 4.", "Correct! 2 + 2 = 4 ≤ 4.", "4 + 1 = 5 > 4.", "1 + 4 = 5 > 4."], improveHint: "Substitute and check if the sum is ≤ 4." },
    { question: "The inequality for 'x is at least 5' is:", options: ["x < 5", "x ≤ 5", "x > 5", "x ≥ 5"], answer: 3, diagnosis: ["That's less than 5.", "That's at most 5.", "That's more than 5.", "Correct! At least means ≥ 5."], improveHint: "'At least' translates to ≥." }
  ],
  revision: [
    "Adding/subtracting same number preserves inequality; multiplying/dividing by negative reverses it.",
    "Linear inequality in one variable: ax + b < c; isolate x.",
    "Number line: open circle for < or >; closed circle for ≤ or ≥.",
    "Compound inequality a < x ≤ b → interval (a, b].",
    "Two-variable inequality ax + by < c → half-plane; solid/dashed boundary for ≤/≥ or </>.",
    "System of inequalities: solution is intersection (common shaded region).",
    "Origin test: substitute (0,0) to pick the correct half-plane if the boundary doesn't pass through it.",
    "Budget/counting word problems often reduce to a ≤ b with non-negativity constraints."
  ]
};
