window.class11MathsCh10Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "The slope of the line through (2, 5) and (6, 13) is:", options: ["1", "2", "3", "4"], correct: 1, explanation: "(13 − 5)/(6 − 2) = 8/4 = 2." },
    { question: "The equation of the line with slope −2 passing through (1, 3) is:", options: ["y = −2x + 5", "y = 2x + 1", "y = −2x − 5", "y = 2x − 1"], correct: 0, explanation: "y − 3 = −2(x − 1) → y = −2x + 5." },
    { question: "The line 3x − 4y + 7 = 0 has slope:", options: ["3/4", "−3/4", "4/3", "−4/3"], correct: 0, explanation: "Slope = −A/B = −3/(−4) = 3/4." },
    { question: "The perpendicular distance from (1, 2) to 3x + 4y − 5 = 0 is:", options: ["6/5", "1", "5/6", "2"], correct: 0, explanation: "|3(1) + 4(2) − 5|/5 = 6/5." },
    { question: "The acute angle between lines y = x and y = √3 x is:", options: ["15°", "30°", "45°", "60°"], correct: 0, explanation: "tan θ = |(√3 − 1)/(1 + √3)| = 2 − √3 → θ = 15°." },
    { question: "The equation of the line parallel to 2x − 3y + 5 = 0 passing through (1, 1) is:", options: ["2x − 3y + 1 = 0", "3x + 2y − 5 = 0", "2x + 3y − 5 = 0", "3x − 2y + 1 = 0"], correct: 0, explanation: "Parallel → same slope 2/3: y − 1 = (2/3)(x − 1) → 2x − 3y + 1 = 0." },
    { question: "The area of the triangle formed by the line x/a + y/b = 1 with the axes is:", options: ["ab", "ab/2", "2ab", "a²b²"], correct: 1, explanation: "Area = ½ · |a| · |b| = |ab|/2." },
    { question: "If the points (1, 2), (3, 6) and (k, 10) are collinear, then k equals:", options: ["4", "5", "6", "7"], correct: 1, explanation: "Slopes equal: (6−2)/(3−1) = 2; (10−6)/(k−3) = 2 → k = 5." }
  ],
  assertionReason: [
    { assertion: "Parallel lines have equal slopes.", reason: "If two lines are parallel, they make the same angle with the positive x-axis, so their slopes are equal.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Equal inclinations give equal slopes." },
    { assertion: "Perpendicular lines have slopes whose product is −1.", reason: "If one line has slope m, the perpendicular has slope −1/m, so the product is −1.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "The negative reciprocal relation gives m₁m₂ = −1." },
    { assertion: "The line through (2, 3) and (2, 7) is vertical.", reason: "Both points have the same x-coordinate, so the line is x = 2.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Same x-coordinate implies a vertical line." }
  ],
  shortAnswers: [
    { question: "Write the formula for the slope of a line through two points.", answer: "m = (y₂ − y₁)/(x₂ − x₁)." },
    { question: "Write the distance formula from a point to a line.", answer: "Distance = |Ax₀ + By₀ + C|/√(A² + B²) for line Ax + By + C = 0 and point (x₀, y₀)." },
    { question: "State the condition for two lines to be perpendicular.", answer: "m₁m₂ = −1, i.e. their slopes are negative reciprocals." }
  ],
  longAnswers: [
    { question: "Find the equation of the line passing through the intersection of 2x + y = 5 and x + y = 3, and having slope 2.", answer: "Solve: 2x + y = 5, x + y = 3 → x = 2, y = 1 → intersection (2, 1).\nLine with slope 2 through (2, 1): y − 1 = 2(x − 2) → y = 2x − 3.", markingPoints: ["Solves the two equations", "Finds intersection (2, 1)", "Uses point-slope form with m = 2", "Final equation y = 2x − 3"] },
    { question: "Find the distance between the parallel lines 3x + 4y − 8 = 0 and 6x + 8y + 12 = 0.", answer: "Make coefficients equal: multiply first by 2 → 6x + 8y − 16 = 0.\nCompare with 6x + 8y + 12 = 0.\nDistance = |12 − (−16)|/√(36 + 64) = 28/10 = 14/5.", markingPoints: ["Makes coefficients of x and y equal", "Identifies C₁ = −16, C₂ = 12", "Uses |C₁ − C₂|/√(A² + B²)", "Final answer 14/5"] }
  ]
};
