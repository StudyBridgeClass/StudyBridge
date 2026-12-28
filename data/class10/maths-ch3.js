window.class10MathsCh3 = {
  startFromZero: {
    intro: "Before starting Pair of Linear Equations, let's check your equation basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "Solve 2x + 3 = 11. What is x?", options: ["3", "4", "5", "7"], correct: 1, explanation: "2x = 11 − 3 = 8 → x = 4." },
      { question: "If x + y = 5 and y = 2, then x =", options: ["2", "3", "5", "7"], correct: 1, explanation: "x + 2 = 5 → x = 3." },
      { question: "Which pair is a solution of x − y = 2?", options: ["(1, 1)", "(3, 1)", "(2, 2)", "(0, 2)"], correct: 1, explanation: "3 − 1 = 2 ✓. Others fail." },
      { question: "The graph of x + y = 5 is:", options: ["A circle", "A straight line", "A parabola", "A point"], correct: 1, explanation: "Linear equation in two variables → straight line." },
      { question: "If 2x = 10, then x =", options: ["2", "5", "10", "20"], correct: 1, explanation: "x = 10/2 = 5." }
    ],
    refreshers: [
      { title: "Linear Equation in One Variable", content: "Has only one variable with power 1.\n• Example: 2x + 3 = 11.\n• Solve by isolating x: 2x = 8 → x = 4." },
      { title: "Linear Equation in Two Variables", content: "Form: ax + by + c = 0 (a, b not both 0).\n• Example: x + y = 5, 2x − 3y = 6.\n• Has infinitely many solutions (a whole line)." },
      { title: "Solution of a Pair", content: "A pair (x, y) that satisfies BOTH equations at the same time.\n• Example: x+y=5 and x−y=1 → (3, 2) works for both." },
      { title: "Graph of a Linear Equation", content: "Always a straight line.\n• Find two points and join them.\n• Example: x+y=5 → points (0,5) and (5,0)." }
    ]
  },

  understand: [
    { title: "What is a Pair of Linear Equations?", content: "Two linear equations in the same two variables x and y.\n• General form: a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0.\n• Example: x + y = 5 and x − y = 1.\n• We look for a common solution (x, y) that satisfies both.\n• Real-life: age problems, cost problems, speed problems." },
    { title: "Graphical Method", content: "Draw the graph of each equation (each is a straight line).\n• The point where the two lines meet is the solution.\n• If lines intersect at 1 point → exactly one solution (consistent).\n• If lines are parallel → no solution (inconsistent).\n• If lines coincide (same line) → infinitely many solutions.\n• Example: x + y = 5 and x − y = 1 meet at (3, 2)." },
    { title: "Three Cases of Lines", content: "For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0:\n• Intersecting: a₁/a₂ ≠ b₁/b₂ → unique solution.\n• Parallel: a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → no solution.\n• Coincident: a₁/a₂ = b₁/b₂ = c₁/c₂ → infinitely many solutions.\n• Graph picture: two lines crossing → 1 point; parallel → never meet; same line → overlap.", svg: "<svg viewBox='0 0 300 180' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='150' x2='280' y2='150' stroke='#888' stroke-width='1.5'/><line x1='150' y1='170' x2='150' y2='15' stroke='#888' stroke-width='1.5'/><line x1='40' y1='160' x2='260' y2='30' stroke='#2563eb' stroke-width='2.5'/><line x1='40' y1='40' x2='260' y2='150' stroke='#dc2626' stroke-width='2.5'/><circle cx='150' cy='95' r='5' fill='#16a34a'/></svg>" },
    { title: "Substitution Method", content: "1. From one equation, express one variable in terms of the other.\n2. Substitute into the other equation.\n3. Solve for the single variable.\n4. Put back to find the other variable.\n• Example: x + y = 5 and x − y = 1.\n• From first: x = 5 − y. Put in second: (5 − y) − y = 1 → 5 − 2y = 1 → y = 2, then x = 3." },
    { title: "Elimination Method", content: "1. Make the coefficients of one variable equal (by multiplying).\n2. Add or subtract the equations to eliminate that variable.\n3. Solve the remaining one-variable equation.\n4. Substitute back to get the other variable.\n• Example: x+y=5, x−y=1 → add: 2x = 6 → x = 3 → y = 2." },
    { title: "Consistency", content: "A pair is consistent if it has at least one solution.\n• Unique solution → consistent.\n• Infinitely many → consistent (dependent).\n• No solution → inconsistent.\n• Check quickly: a₁/a₂, b₁/b₂, c₁/c₂ ratios decide the case without graphing." }
  ],

  examples: [
    { title: "Example 1: Solve x + y = 5 and x − y = 1", steps: ["Step 1: Add the two equations → 2x = 6.", "Step 2: x = 3.", "Step 3: Put x = 3 in x + y = 5 → 3 + y = 5 → y = 2.", "Step 4: Check: 3 − 2 = 1 ✓."], answer: "x = 3, y = 2.", why: "Adding eliminates y because the y-coefficients are +1 and −1 (opposites)." },
    { title: "Example 2: Solve by substitution: 2x + y = 8, x − y = 1", steps: ["Step 1: From x − y = 1 → x = y + 1.", "Step 2: Put in 2x + y = 8: 2(y + 1) + y = 8.", "Step 3: 2y + 2 + y = 8 → 3y = 6 → y = 2.", "Step 4: x = y + 1 = 3.", "Step 5: Check: 2(3)+2 = 8 ✓, 3−2 = 1 ✓."], answer: "x = 3, y = 2.", why: "Substitution works well when one equation easily gives a variable alone." },
    { title: "Example 3: Check consistency of 2x + 3y = 7 and 4x + 6y = 14", steps: ["Step 1: Compare ratios: a₁/a₂ = 2/4 = 1/2.", "Step 2: b₁/b₂ = 3/6 = 1/2.", "Step 3: c₁/c₂ = 7/14 = 1/2.", "Step 4: All equal → lines coincide → infinitely many solutions."], answer: "Consistent with infinitely many solutions.", why: "When all three ratios are equal, the second equation is just a multiple of the first — same line." },
    { title: "Example 4: Check consistency of x + 2y = 5 and 2x + 4y = 12", steps: ["Step 1: a₁/a₂ = 1/2, b₁/b₂ = 2/4 = 1/2.", "Step 2: c₁/c₂ = 5/12.", "Step 3: a-ratio = b-ratio ≠ c-ratio → parallel lines.", "Step 4: No common point → inconsistent."], answer: "Inconsistent (no solution).", why: "Equal a/b ratios but different c ratio → parallel lines never meet." },
    { title: "Example 5: Two numbers differ by 3 and sum to 15. Find them.", steps: ["Step 1: Let numbers be x and y (x > y).", "Step 2: Equations: x − y = 3 and x + y = 15.", "Step 3: Add: 2x = 18 → x = 9.", "Step 4: y = 15 − 9 = 6.", "Step 5: Check: 9 − 6 = 3 ✓, 9 + 6 = 15 ✓."], answer: "The numbers are 9 and 6.", why: "Word problems convert to a pair; solve with elimination or substitution." }
  ],

  practice: [
    { question: "The pair x + y = 4 and x − y = 2 has solution:", options: ["(3, 1)", "(1, 3)", "(2, 2)", "(4, 0)"], answer: 0, diagnosis: { "1": "(1,3) gives 1−3=−2, not 2.", "2": "(2,2) gives 2−2=0, not 2.", "3": "(4,0) gives 4−0=4, not 2." }, hints: ["Add the two equations.", "2x = 6 → x = 3.", "Then y = 4 − 3 = 1."], improveHint: "Add the equations to eliminate y when coefficients are +1 and −1.", mistakeType: "calculation" },
    { question: "If a₁/a₂ = b₁/b₂ ≠ c₁/c₂, the lines are:", options: ["Intersecting", "Parallel", "Coincident", "Same"], answer: 1, diagnosis: { "0": "Intersecting requires a₁/a₂ ≠ b₁/b₂.", "2": "Coincident needs all three ratios equal.", "3": "Same line = coincident." }, hints: ["Recall the three consistency conditions.", "a/b equal but c different.", "Parallel lines never meet."], improveHint: "Equal a and b ratios but different c ratio → parallel → no solution.", mistakeType: "concept" },
    { question: "A pair of linear equations is inconsistent if it has:", options: ["One solution", "No solution", "Infinite solutions", "Two solutions"], answer: 1, diagnosis: { "0": "One solution → consistent.", "2": "Infinite → consistent (dependent).", "3": "A linear pair never has exactly two solutions — either 0, 1, or infinitely many." }, hints: ["Consistent means at least one solution.", "Inconsistent = no common solution.", "Graphically: parallel lines."], improveHint: "Inconsistent = parallel lines = no solution.", mistakeType: "concept" },
    { question: "The solution of 2x + 3y = 12 and 2x − 3y = 0 is:", options: ["(3, 2)", "(2, 3)", "(3, −2)", "(−3, 2)"], answer: 0, diagnosis: { "1": "(2,3): 4+9=13 ≠ 12.", "2": "(3,−2): 2x−3y = 6+6 = 12 ≠ 0, so it fails the second equation.", "3": "(−3,2): −6+6=0 ≠ 12." }, hints: ["Add to eliminate y.", "4x = 12 → x = 3.", "Put x=3 → 6 + 3y = 12 → y = 2."], improveHint: "Add equations when y-coefficients are opposites.", mistakeType: "calculation" },
    { question: "For 2x + 3y = 7 and 4x + 6y = 14, the pair has:", options: ["No solution", "Unique solution", "Infinitely many solutions", "Two solutions"], answer: 2, diagnosis: { "0": "Parallel needs c-ratio different.", "1": "Unique needs a-ratio ≠ b-ratio.", "3": "Linear pair can't have exactly two." }, hints: ["Compute a₁/a₂, b₁/b₂, c₁/c₂.", "2/4 = 3/6 = 7/14 = 1/2.", "All equal → coincident."], improveHint: "All three ratios equal → coincident → infinitely many solutions.", mistakeType: "formula" },
    { question: "The lines y = 2x + 1 and y = 2x − 3 are:", options: ["Intersecting", "Parallel", "Coincident", "Perpendicular"], answer: 1, diagnosis: { "0": "They have same slope 2, so they don't meet.", "2": "Coincident needs identical intercepts — here 1 ≠ −3.", "3": "Perpendicular needs slope product = −1." }, hints: ["Compare slopes (coefficient of x).", "Both have slope 2.", "Same slope, different intercept → parallel."], improveHint: "Equal slopes but different y-intercepts → parallel lines.", mistakeType: "concept" }
  ],

  revision: [
    "Pair of linear equations: a₁x+b₁y+c₁=0, a₂x+b₂y+c₂=0.",
    "Graphical: each equation is a straight line; intersection point = solution.",
    "Intersecting (a₁/a₂ ≠ b₁/b₂) → unique solution (consistent).",
    "Parallel (a₁/a₂ = b₁/b₂ ≠ c₁/c₂) → no solution (inconsistent).",
    "Coincident (a₁/a₂ = b₁/b₂ = c₁/c₂) → infinitely many solutions.",
    "Substitution: express one variable, substitute into the other equation.",
    "Elimination: equalise coefficients, add/subtract to remove a variable.",
    "Consistent = at least one solution; inconsistent = no solution."
  ]
};
