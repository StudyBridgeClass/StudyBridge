window.class11MathsCh6Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "If 5x − 3 ≥ 12, then x ≥:", options: ["2", "3", "4", "5"], correct: 1, explanation: "5x ≥ 15 → x ≥ 3." },
    { question: "The solution of −3x > 12 is:", options: ["x > −4", "x < −4", "x > 4", "x < 4"], correct: 1, explanation: "Divide by −3: x < −4." },
    { question: "The interval for x ≥ 2 and x < 5 is:", options: ["[2, 5]", "(2, 5)", "[2, 5)", "(2, 5]"], correct: 2, explanation: "Includes 2 but excludes 5 → [2, 5)." },
    { question: "The inequality x + y ≥ 5 represents:", options: ["a line", "a half-plane including the boundary", "a half-plane excluding the boundary", "a point"], correct: 1, explanation: "≥ gives a half-plane with solid boundary." },
    { question: "If 2x + 3y ≤ 6 and x, y ≥ 0, the origin (0,0):", options: ["satisfies the inequality", "does not satisfy", "is on the boundary", "undefined"], correct: 0, explanation: "0 + 0 = 0 ≤ 6 ✓." },
    { question: "The solution set of 3 < x ≤ 7 is:", options: ["(3, 7]", "[3, 7]", "(3, 7)", "[3, 7)"], correct: 0, explanation: "3 is excluded, 7 included → (3, 7]." },
    { question: "Which is NOT a linear inequality?", options: ["2x + 3 < 5", "x² + 1 > 0", "x − y ≥ 1", "3x ≤ 9"], correct: 1, explanation: "x² + 1 > 0 is quadratic, not linear." },
    { question: "If |x| ≤ 3, then x lies in:", options: ["(−∞, −3] ∪ [3, ∞)", "[−3, 3]", "(−3, 3)", "[0, 3]"], correct: 1, explanation: "|x| ≤ 3 means −3 ≤ x ≤ 3 → [−3, 3]." }
  ],
  assertionReason: [
    { assertion: "Multiplying an inequality by a negative number reverses its sign.", reason: "For a < b and c < 0, ac > bc.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "The property ac > bc for c < 0 explains the sign reversal." },
    { assertion: "The solution of x² < 4 is −2 < x < 2.", reason: "Taking square roots of x² < 4 gives |x| < 2, i.e. −2 < x < 2.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "|x| < 2 is equivalent to −2 < x < 2." },
    { assertion: "x ≥ 0 and y ≥ 0 defines the first quadrant including the axes.", reason: "x ≥ 0 is the right half-plane and y ≥ 0 the upper half-plane; their intersection is Q1 with axes.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Intersection of the two half-planes includes the coordinate axes." }
  ],
  shortAnswers: [
    { question: "State the rule for multiplying an inequality by a negative number.", answer: "When both sides of an inequality are multiplied or divided by a negative number, the direction of the inequality reverses." },
    { question: "Solve 4x − 7 < 9.", answer: "4x < 16 → x < 4." },
    { question: "Represent x ∈ [−1, 2) as an inequality.", answer: "−1 ≤ x < 2." }
  ],
  longAnswers: [
    { question: "Solve graphically: x + 2y ≤ 6, x ≥ 0, y ≥ 0.", answer: "Draw x + 2y = 6 (solid line through (6,0) and (0,3)).\nOrigin test: 0 ≤ 6 ✓ → shade the side containing (0,0).\nx ≥ 0 restricts to the right of the y-axis; y ≥ 0 restricts to above the x-axis.\nThe feasible region is the triangle with vertices (0,0), (6,0), (0,3), including the boundary.", markingPoints: ["Draws line x + 2y = 6 with intercepts (6,0) and (0,3)", "Uses solid line because of ≤", "Tests origin to choose correct half-plane", "Intersects with x ≥ 0, y ≥ 0 to get triangular feasible region"] },
    { question: "Solve the system of inequalities: 2x + y ≤ 8, x + y ≥ 4, x ≥ 0, y ≥ 0.", answer: "Line 1: 2x + y = 8 (through (4,0) and (0,8)); ≤ → shade below (origin test: 0 ≤ 8 ✓).\nLine 2: x + y = 4 (through (4,0) and (0,4)); ≥ → shade above (origin test: 0 ≥ 4 ✗ so opposite side).\nAlso x ≥ 0, y ≥ 0 restrict to Q1.\nIntersection points: (4, 0), (0, 4), (0, 8), and intersection of 2x+y=8 with x+y=4 is (4, 0).\nFeasible region is the polygon bounded by the two lines and axes, satisfying all four conditions.", markingPoints: ["Plots both boundary lines with intercepts", "Selects correct half-plane for each inequality", "Includes first-quadrant constraints", "Identifies the common feasible region"] }
  ]
};
