window.class11MathsCh11Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "The centre of the circle 2x² + 2y² − 8x + 12y − 10 = 0 is:", options: ["(2, −3)", "(−2, 3)", "(4, −6)", "(1, −2)"], correct: 0, explanation: "Divide by 2: x² + y² − 4x + 6y − 5 = 0 → centre (2, −3)." },
    { question: "The focus of the parabola x² = −16y is:", options: ["(0, −4)", "(0, 4)", "(−4, 0)", "(4, 0)"], correct: 0, explanation: "x² = −4ay → 4a = 16 → a = 4 → focus (0, −4)." },
    { question: "The eccentricity of the ellipse 9x² + 25y² = 225 is:", options: ["4/5", "3/5", "5/4", "9/25"], correct: 0, explanation: "x²/25 + y²/9 = 1 → a² = 25, b² = 9 → c = 4 → e = 4/5." },
    { question: "The equation of the hyperbola with foci (±5, 0) and vertices (±3, 0) is:", options: ["x²/9 − y²/16 = 1", "x²/16 − y²/9 = 1", "x²/25 − y²/9 = 1", "x²/9 − y²/25 = 1"], correct: 0, explanation: "a = 3, c = 5 → b² = 25 − 9 = 16 → x²/9 − y²/16 = 1." },
    { question: "The length of the latus rectum of x²/36 + y²/16 = 1 is:", options: ["16/3", "8/3", "32/3", "6"], correct: 0, explanation: "2b²/a = 32/6 = 16/3." },
    { question: "The tangent to x² + y² = 25 at (3, 4) is:", options: ["3x + 4y = 25", "4x + 3y = 25", "3x − 4y = 25", "x + y = 25"], correct: 0, explanation: "Tangent: xx₁ + yy₁ = r² → 3x + 4y = 25." },
    { question: "The distance between the foci of x²/25 − y²/144 = 1 is:", options: ["26", "13", "10", "24"], correct: 0, explanation: "c² = 25 + 144 = 169 → c = 13 → distance = 2c = 26." },
    { question: "The parabola y² = 4ax passes through (2, 4); then a equals:", options: ["1", "2", "4", "8"], correct: 1, explanation: "16 = 4a(2) → 8a = 16 → a = 2." }
  ],
  assertionReason: [
    { assertion: "The eccentricity of a circle is 0.", reason: "A circle is the locus of points equidistant from a fixed point, which corresponds to e = 0.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "A circle is the limiting conic with e = 0." },
    { assertion: "For the ellipse x²/a² + y²/b² = 1 (a > b), c² = a² − b².", reason: "The distance from centre to focus is c and the relation between a, b, c for an ellipse is c² = a² − b².", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Ellipse satisfies c² = a² − b²." },
    { assertion: "The hyperbola x²/a² − y²/b² = 1 has asymptotes y = ±(b/a)x.", reason: "For large |x|, y²/b² ≈ x²/a², giving y = ±(b/a)x.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Asymptotic behaviour for large x gives the lines." }
  ],
  shortAnswers: [
    { question: "Write the standard equation of a circle with centre (h, k) and radius r.", answer: "(x − h)² + (y − k)² = r²." },
    { question: "Write the focus and directrix of y² = 4ax.", answer: "Focus: (a, 0); directrix: x = −a." },
    { question: "Define eccentricity of a conic.", answer: "Eccentricity e = distance from focus / distance from directrix; e = 0 circle, e = 1 parabola, 0 < e < 1 ellipse, e > 1 hyperbola." }
  ],
  longAnswers: [
    { question: "Find the equation of the ellipse with foci (±3, 0) and vertices (±5, 0).", answer: "c = 3, a = 5 → b² = a² − c² = 25 − 9 = 16.\nEquation: x²/25 + y²/16 = 1.", markingPoints: ["Identifies c = 3, a = 5", "Computes b² = a² − c² = 16", "Writes standard form x²/25 + y²/16 = 1", "Correct answer"] },
    { question: "Find the equation of the parabola with focus (2, 0) and directrix x = −2.", answer: "Vertex at midpoint of focus and directrix: (0, 0); a = 2.\nParabola: y² = 4ax = 8x.", markingPoints: ["Midpoint gives vertex (0, 0)", "Identifies a = 2", "Uses y² = 4ax", "Final y² = 8x"] }
  ]
};

