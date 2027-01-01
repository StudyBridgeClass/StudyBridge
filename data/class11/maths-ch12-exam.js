window.class11MathsCh12Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "The distance between A(2, 3, 4) and B(5, 6, 4) is:", options: ["3√2", "3", "6", "√18"], correct: 0, explanation: "√(9 + 9 + 0) = 3√2." },
    { question: "The point dividing the line joining (2, 3, 4) and (8, 9, 10) in ratio 2:1 internally is:", options: ["(6, 7, 8)", "(4, 5, 6)", "(5, 6, 7)", "(3, 4, 5)"], correct: 0, explanation: "((2·8+1·2)/3, (2·9+1·3)/3, (2·10+1·4)/3) = (6, 7, 8)." },
    { question: "The distance of P(3, 4, 5) from the origin is:", options: ["5√2", "5", "12", "√50"], correct: 0, explanation: "√(9 + 16 + 25) = √50 = 5√2." },
    { question: "The point (−2, 0, 0) lies on the:", options: ["x-axis", "y-axis", "z-axis", "xy-plane"], correct: 0, explanation: "y = z = 0 → x-axis." },
    { question: "The midpoint of (3, −1, 2) and (5, 3, −4) is:", options: ["(4, 1, −1)", "(8, 2, −2)", "(1, 2, 3)", "(4, 2, −1)"], correct: 0, explanation: "((3+5)/2, (−1+3)/2, (2−4)/2) = (4, 1, −1)." },
    { question: "The centroid of a triangle with vertices (1, 2, 3), (2, 3, 4), (3, 4, 5) is:", options: ["(2, 3, 4)", "(6, 9, 12)", "(1, 1, 1)", "(3, 4, 5)"], correct: 0, explanation: "((1+2+3)/3, (2+3+4)/3, (3+4+5)/3) = (2, 3, 4)." },
    { question: "The distance between (0, 0, 0) and (2, 3, 6) is:", options: ["7", "11", "5", "√13"], correct: 0, explanation: "√(4 + 9 + 36) = 7." },
    { question: "The point (1, 2, 3) lies in which octant:", options: ["Octant I", "Octant II", "Octant III", "Octant IV"], correct: 0, explanation: "All coordinates positive → first octant." }
  ],
  assertionReason: [
    { assertion: "The distance from origin to (x, y, z) is √(x² + y² + z²).", reason: "This is the 3D extension of the 2D distance formula.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Distance formula in 3D generalises the 2D formula by adding the z-term." },
    { assertion: "A point on the x-axis has coordinates (x, 0, 0).", reason: "Points on the x-axis have zero y and z coordinates.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "By definition, points on x-axis have y = z = 0." },
    { assertion: "The centroid of a triangle in 3D is the average of its vertices' coordinates.", reason: "Centroid divides each median in 2:1 ratio.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "The 2:1 property gives the coordinate average formula." }
  ],
  shortAnswers: [
    { question: "Write the 3D distance formula between two points.", answer: "√((x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²)." },
    { question: "Write the section formula for internal division in ratio m:n.", answer: "((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n), (mz₂ + nz₁)/(m+n))." },
    { question: "Write the centroid formula for a triangle in 3D.", answer: "((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3, (z₁+z₂+z₃)/3)." }
  ],
  longAnswers: [
    { question: "Find the point on the x-axis which is equidistant from (2, 3, 4) and (4, 5, 6).", answer: "Let P = (x, 0, 0).\nPA² = (x − 2)² + 9 + 16 = (x − 2)² + 25.\nPB² = (x − 4)² + 25 + 36 = (x − 4)² + 61.\nEquidistant: (x − 2)² + 25 = (x − 4)² + 61\nx² − 4x + 4 + 25 = x² − 8x + 16 + 61\n−4x + 29 = −8x + 77\n4x = 48 → x = 12.\nPoint: (12, 0, 0).", markingPoints: ["Takes point (x, 0, 0) on x-axis", "Sets PA² = PB²", "Expands and simplifies", "Solves x = 12"] },
    { question: "Find the coordinates of the point which divides the line segment joining A(1, −2, 3) and B(3, 4, −5) in ratio 2:3 internally.", answer: "P = ((2·3 + 3·1)/(2+3), (2·4 + 3·(−2))/5, (2·(−5) + 3·3)/5)\n= ((6 + 3)/5, (8 − 6)/5, (−10 + 9)/5)\n= (9/5, 2/5, −1/5).", markingPoints: ["Uses section formula with m = 2, n = 3", "Substitutes coordinates correctly", "Simplifies each coordinate", "Final point (9/5, 2/5, −1/5)"] }
  ]
};
