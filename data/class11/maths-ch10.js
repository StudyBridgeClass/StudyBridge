window.class11MathsCh10 = {
  chapter: "Straight Lines",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Straight Lines, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The slope of the line joining (1, 2) and (4, 8) is:", options: ["1", "2", "3", "6"], correct: 1, explanation: "m = (8 − 2)/(4 − 1) = 6/3 = 2." },
      { question: "The equation y = mx + c represents a line with:", options: ["slope m, y-intercept c", "slope c, y-intercept m", "slope 0", "slope undefined"], correct: 0, explanation: "Slope-intercept form: y = mx + c." },
      { question: "Two lines are parallel if their slopes are:", options: ["equal", "negative reciprocals", "zero", "undefined"], correct: 0, explanation: "Parallel lines have equal slopes." },
      { question: "Two lines are perpendicular if the product of their slopes is:", options: ["1", "0", "−1", "undefined"], correct: 2, explanation: "m₁m₂ = −1 for perpendicular lines." },
      { question: "The distance of point (3, 4) from the origin is:", options: ["5", "7", "1", "25"], correct: 0, explanation: "√(9 + 16) = 5." }
    ],
    refreshers: [
      { title: "Coordinate Geometry Basics", content: "Distance between (x₁, y₁) and (x₂, y₂): √((x₂−x₁)² + (y₂−y₁)²).\n• Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2).\n• Slope: m = (y₂−y₁)/(x₂−x₁).\n• Section formula: ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)).\n• Centroid of triangle: ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3)." },
      { title: "Forms of a Straight Line", content: "• Slope-intercept: y = mx + c.\n• Point-slope: y − y₁ = m(x − x₁).\n• Two-point: (y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁).\n• Intercept form: x/a + y/b = 1.\n• General form: Ax + By + C = 0 with slope −A/B.\n• Vertical line: x = a; horizontal line: y = b." },
      { title: "Angle and Parallel/Perpendicular Conditions", content: "Angle θ between lines with slopes m₁, m₂: tan θ = |(m₁ − m₂)/(1 + m₁m₂)|.\n• Parallel: m₁ = m₂.\n• Perpendicular: m₁m₂ = −1.\n• Collinear points: same slope between consecutive pairs.\n• Distance from point (x₀, y₀) to line Ax + By + C = 0: |Ax₀ + By₀ + C|/√(A² + B²)." }
    ]
  },
  understand: [
    { title: "Slope of a Line", content: "Slope m = (y₂ − y₁)/(x₂ − x₁) = tan θ, where θ is the angle with positive x-axis.\n• Positive slope: line rises to the right; negative: falls.\n• Horizontal line: m = 0; vertical line: slope undefined.\n• Parallel lines: m₁ = m₂.\n• Perpendicular lines: m₁m₂ = −1.\n• Collinear points: slopes of segments equal." },
    { title: "Forms of the Equation of a Line", content: "• Slope-intercept: y = mx + c.\n• Point-slope: y − y₁ = m(x − x₁).\n• Two-point: (y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁).\n• Intercept form: x/a + y/b = 1 (a, b ≠ 0).\n• General form: Ax + By + C = 0; slope = −A/B.\n• Normal form: x cos α + y sin α = p.\n• Vertical: x = a; horizontal: y = b." },
    { title: "Angle Between Two Lines", content: "tan θ = |(m₁ − m₂)/(1 + m₁m₂)| for angle between lines with slopes m₁, m₂.\n• If m₁m₂ = −1 → θ = 90° (perpendicular).\n• If m₁ = m₂ → θ = 0° (parallel).\n• Acute angle uses absolute value.\n• Direction ratios and direction cosines for lines in 3D (later).\n• Useful in geometry and optimization." },
    { title: "Distance Formulas", content: "Distance between (x₁, y₁) and (x₂, y₂): √((x₂−x₁)² + (y₂−y₁)²).\n• Distance from point (x₀, y₀) to line Ax + By + C = 0: |Ax₀ + By₀ + C|/√(A² + B²).\n• Distance between parallel lines Ax + By + C₁ = 0 and Ax + By + C₂ = 0: |C₁ − C₂|/√(A² + B²).\n• Shortest distance between two parallel lines uses the same formula.\n• Perpendicular distance is always non-negative." },
    { title: "Family of Lines and Miscellaneous", content: "• Lines through intersection of L₁ = 0 and L₂ = 0: L₁ + λL₂ = 0.\n• Lines parallel to Ax + By + C = 0: Ax + By + K = 0.\n• Lines perpendicular to Ax + By + C = 0: Bx − Ay + K = 0.\n• Concurrent lines: three lines meet at one point; condition determinant = 0.\n• Reflection and foot of perpendicular use distance and slope formulas." }
  ],
  examples: [
    { title: "Example 1: Slope of a line", steps: ["Find the slope of the line through (2, 3) and (5, 9).", "m = (9 − 3)/(5 − 2) = 6/3 = 2."], answer: "Slope m = 2.", why: "Use m = (y₂ − y₁)/(x₂ − x₁)." },
    { title: "Example 2: Equation through a point with given slope", steps: ["Find the equation of the line through (1, 2) with slope 3.", "y − 2 = 3(x − 1) → y = 3x − 1."], answer: "y = 3x − 1.", why: "Use point-slope form y − y₁ = m(x − x₁)." },
    { title: "Example 3: Line through two points", steps: ["Find the equation of the line through (1, 3) and (4, 9).", "m = (9 − 3)/(4 − 1) = 2.", "y − 3 = 2(x − 1) → y = 2x + 1."], answer: "y = 2x + 1.", why: "Find slope then use point-slope form." },
    { title: "Example 4: Perpendicular line", steps: ["Find the line perpendicular to 2x + 3y = 6 passing through (1, 1).", "Given slope = −2/3 → perpendicular slope = 3/2.", "y − 1 = (3/2)(x − 1) → 2y − 2 = 3x − 3 → 3x − 2y − 1 = 0."], answer: "3x − 2y − 1 = 0.", why: "Perpendicular slopes satisfy m₁m₂ = −1." },
    { title: "Example 5: Distance from a point to a line", steps: ["Find the distance from (2, 3) to 3x + 4y − 10 = 0.", "d = |3(2) + 4(3) − 10|/√(9 + 16) = |6 + 12 − 10|/5 = 8/5."], answer: "Distance = 8/5 units.", why: "Use |Ax₀ + By₀ + C|/√(A² + B²)." },
    { title: "Example 6: Angle between lines", steps: ["Find the acute angle between y = 2x + 1 and y = −3x + 4.", "m₁ = 2, m₂ = −3 → tan θ = |(2 − (−3))/(1 + 2(−3))| = |5/(−5)| = 1.", "θ = 45°."], answer: "45°.", why: "Use tan θ = |(m₁ − m₂)/(1 + m₁m₂)|." }
  ],
  practice: [
    { question: "The slope of the line y = 4x − 7 is:", options: ["4", "−7", "7", "1/4"], answer: 0, diagnosis: ["Correct! Coefficient of x is the slope.", "That's the y-intercept.", "Wrong sign.", "That's the reciprocal."], improveHint: "In y = mx + c, m is the slope." },
    { question: "The slope of the line through (0, 0) and (3, 6) is:", options: ["2", "3", "6", "1/2"], answer: 0, diagnosis: ["Correct! 6/3 = 2.", "That's the x-coordinate.", "That's the y-coordinate.", "Reciprocal."], improveHint: "m = Δy/Δx." },
    { question: "The equation x = 5 represents:", options: ["a horizontal line", "a vertical line", "a circle", "a parabola"], answer: 1, diagnosis: ["Horizontal is y = c.", "Correct! Vertical line through x = 5.", "Circle needs x² + y².", "Parabola has y = x²."], improveHint: "x = constant is vertical." },
    { question: "Two lines with slopes 2 and −1/2 are:", options: ["parallel", "perpendicular", "coincident", "neither"], answer: 1, diagnosis: ["Parallel needs equal slopes.", "Correct! 2 × (−1/2) = −1.", "Coincident needs same equation.", "They are perpendicular."], improveHint: "m₁m₂ = −1 means perpendicular." },
    { question: "The distance from (0, 0) to 3x + 4y − 5 = 0 is:", options: ["1", "5", "1/5", "25"], answer: 0, diagnosis: ["Correct! |−5|/√25 = 1.", "That's the constant.", "Reciprocal.", "Squared."], improveHint: "|C|/√(A² + B²) with (0, 0)." },
    { question: "The intercept form of a line is:", options: ["y = mx + c", "x/a + y/b = 1", "Ax + By + C = 0", "y − y₁ = m(x − x₁)"], answer: 1, diagnosis: ["That's slope-intercept.", "Correct! Intercept form.", "That's general form.", "That's point-slope."], improveHint: "x/a + y/b = 1 uses x- and y-intercepts." }
  ],
  revision: [
    "Slope m = (y₂ − y₁)/(x₂ − x₁) = tan θ.",
    "Forms: y = mx + c; y − y₁ = m(x − x₁); x/a + y/b = 1; Ax + By + C = 0.",
    "Parallel: m₁ = m₂; perpendicular: m₁m₂ = −1.",
    "Distance from (x₀, y₀) to Ax + By + C = 0: |Ax₀ + By₀ + C|/√(A² + B²).",
    "Distance between parallel lines: |C₁ − C₂|/√(A² + B²).",
    "Angle between lines: tan θ = |(m₁ − m₂)/(1 + m₁m₂)|.",
    "Midpoint and section formulas for points on a line.",
    "Family of lines through intersection: L₁ + λL₂ = 0."
  ]
};
