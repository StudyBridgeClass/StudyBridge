window.class11MathsCh12 = {
  chapter: "Introduction to 3D Geometry",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Introduction to 3D Geometry, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The distance between points (1, 2, 3) and (4, 5, 6) is:", options: ["√27", "√18", "√9", "9"], correct: 0, explanation: "√((4−1)² + (5−2)² + (6−3)²) = √(9+9+9) = √27 = 3√3." },
      { question: "The coordinates of the origin in 3D are:", options: ["(0, 0)", "(0, 0, 0)", "(1, 1, 1)", "(0, 1, 0)"], correct: 1, explanation: "Origin = (0, 0, 0)." },
      { question: "A point on the x-axis has the form:", options: ["(x, 0, 0)", "(0, y, 0)", "(0, 0, z)", "(x, y, 0)"], correct: 0, explanation: "On the x-axis, y = 0 and z = 0 → (x, 0, 0)." },
      { question: "The distance of (2, 3, 6) from the origin is:", options: ["7", "11", "√49", "6"], correct: 0, explanation: "√(4 + 9 + 36) = √49 = 7." },
      { question: "The midpoint of (1, 2, 3) and (3, 4, 5) is:", options: ["(2, 3, 4)", "(4, 6, 8)", "(1, 1, 1)", "(3, 4, 5)"], correct: 0, explanation: "((1+3)/2, (2+4)/2, (3+5)/2) = (2, 3, 4)." }
    ],
    refreshers: [
      { title: "The 3D Coordinate System", content: "Three mutually perpendicular axes — x, y, z — meet at the origin O(0, 0, 0).\n• A point in space is P(x, y, z).\n• The three coordinate planes are:\n  – xy-plane: z = 0\n  – yz-plane: x = 0\n  – xz-plane: y = 0.\n• Octants: eight regions determined by the signs of x, y, z.\n• A point on the x-axis: (x, 0, 0); on y-axis: (0, y, 0); on z-axis: (0, 0, z)." },
      { title: "Distance and Section Formulas", content: "Distance between P(x₁, y₁, z₁) and Q(x₂, y₂, z₂):\n√((x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²).\n• Distance from origin: √(x² + y² + z²).\n• Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2, (z₁+z₂)/2).\n• Section formula (ratio m:n internally): ((mx₂+nx₁)/(m+n), …).\n• Centroid of a triangle: ((x₁+x₂+x₃)/3, …)." },
      { title: "Coordinates of a Point in Space", content: "Given distances from coordinate planes:\n• Distance from yz-plane = |x|.\n• Distance from xz-plane = |y|.\n• Distance from xy-plane = |z|.\n• A point on a coordinate plane has the corresponding coordinate zero.\n• A point on an axis has two coordinates zero.\n• Example: a point on the xy-plane is (x, y, 0)." }
    ]
  },
  understand: [
    { title: "Coordinate Axes and Planes", content: "Three mutually perpendicular lines through O form the x-, y-, z-axes.\n• P(x, y, z): x = distance from yz-plane, y = distance from xz-plane, z = distance from xy-plane (signed).\n• Coordinate planes: xy (z=0), yz (x=0), xz (y=0).\n• Eight octants by sign combinations of (x, y, z).\n• Points on x-axis: (x, 0, 0); y-axis: (0, y, 0); z-axis: (0, 0, z).\n• Origin: (0, 0, 0)." },
    { title: "Distance Formula in 3D", content: "For P(x₁, y₁, z₁) and Q(x₂, y₂, z₂):\nPQ = √((x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²).\n• Distance from origin: √(x² + y² + z²).\n• Used for sphere radius, diagonal of cuboid, etc.\n• Diagonal of cuboid with sides a, b, c: √(a² + b² + c²).\n• Distance is always non-negative." },
    { title: "Section Formula", content: "P divides segment AB in ratio m:n internally:\nP = ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n), (mz₂ + nz₁)/(m+n)).\n• External division: replace n by −n.\n• Midpoint (m = n = 1): ((x₁+x₂)/2, (y₁+y₂)/2, (z₁+z₂)/2).\n• Centroid of triangle: average of the three vertices.\n• Used for finding points of trisection, etc." },
    { title: "Centroid and Applications", content: "Centroid of triangle with vertices A, B, C:\nG = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3, (z₁+z₂+z₃)/3).\n• Centroid divides each median in 2:1 ratio.\n• Used in triangle geometry in 3D.\n• Combined with distance formula, can find medians and altitudes.\n• Also used for translation and collinearity checks." },
    { title: "Collinearity and Geometry in Space", content: "Three points A, B, C are collinear if the sum of two distances equals the third (e.g. AB + BC = AC) or if section formula gives consistent coordinates.\n• Points can be tested using the distance formula.\n• Locus in 3D: set of points satisfying a geometric condition, e.g. sphere: (x−h)² + (y−k)² + (z−l)² = r².\n• Collinearity also checked by equal slopes/ratios in coordinates.\n• 3D geometry underpins vectors and lines in space." }
  ],
  examples: [
    { title: "Example 1: Distance between two points", steps: ["Find the distance between A(1, 2, 3) and B(4, 6, 3).", "AB = √((4−1)² + (6−2)² + (3−3)²) = √(9 + 16 + 0) = 5."], answer: "5 units.", why: "Use the 3D distance formula." },
    { title: "Example 2: Distance from origin", steps: ["Find the distance of P(2, −3, 6) from the origin.", "OP = √(4 + 9 + 36) = √49 = 7."], answer: "7 units.", why: "Distance from origin: √(x² + y² + z²)." },
    { title: "Example 3: Midpoint", steps: ["Find the midpoint of A(1, 2, 3) and B(5, 6, 7).", "M = ((1+5)/2, (2+6)/2, (3+7)/2) = (3, 4, 5)."], answer: "(3, 4, 5).", why: "Midpoint = average of coordinates." },
    { title: "Example 4: Section formula", steps: ["Find the point dividing A(1, 2, 3) and B(7, 8, 9) in ratio 2:1 internally.", "P = ((2·7 + 1·1)/3, (2·8 + 1·2)/3, (2·9 + 1·3)/3) = (15/3, 18/3, 21/3) = (5, 6, 7)."], answer: "(5, 6, 7).", why: "Use the section formula with m = 2, n = 1." },
    { title: "Example 5: Centroid", steps: ["Find the centroid of triangle with vertices A(1, 0, 0), B(0, 1, 0), C(0, 0, 1).", "G = ((1+0+0)/3, (0+1+0)/3, (0+0+1)/3) = (1/3, 1/3, 1/3)."], answer: "(1/3, 1/3, 1/3).", why: "Centroid = average of three vertices." },
    { title: "Example 6: Points on axes and planes", steps: ["Identify the position of P(0, 4, 0) and Q(3, 0, −2).", "P has x = 0, z = 0 → on y-axis.", "Q has y = 0 → on xz-plane."], answer: "P is on y-axis; Q is on xz-plane.", why: "Zero coordinates identify axis/plane membership." }
  ],
  practice: [
    { question: "The distance between (0, 0, 0) and (1, 2, 2) is:", options: ["3", "√5", "9", "5"], answer: 0, diagnosis: ["Correct! √(1+4+4) = 3.", "That's √(1+4).", "That's the square.", "Not the distance."], improveHint: "Distance from origin = √(x² + y² + z²)." },
    { question: "The point (0, 0, z) lies on:", options: ["x-axis", "y-axis", "z-axis", "xy-plane"], answer: 2, diagnosis: ["x-axis needs (x, 0, 0).", "y-axis needs (0, y, 0).", "Correct! z-axis = (0, 0, z).", "xy-plane needs z = 0."], improveHint: "On the z-axis, x = y = 0." },
    { question: "The midpoint of (1, 2, 3) and (3, 6, 9) is:", options: ["(2, 4, 6)", "(4, 8, 12)", "(1, 2, 3)", "(3, 6, 9)"], answer: 0, diagnosis: ["Correct! Average of coordinates.", "That's the sum.", "That's the first point.", "That's the second point."], improveHint: "Midpoint = average of coordinates." },
    { question: "The point (2, 0, 3) lies in:", options: ["xy-plane", "yz-plane", "xz-plane", "z-axis"], answer: 2, diagnosis: ["xy-plane needs z = 0.", "yz-plane needs x = 0.", "Correct! y = 0 → xz-plane.", "z-axis needs x = y = 0."], improveHint: "y = 0 means xz-plane." },
    { question: "The distance between (1, 1, 1) and (4, 5, 1) is:", options: ["5", "4", "√25", "3"], answer: 0, diagnosis: ["Correct! √(9+16+0) = 5.", "Off by one.", "That's the square.", "Not correct."], improveHint: "Use 3D distance formula." },
    { question: "The centroid of triangle (0,0,0), (3,0,0), (0,3,0) is:", options: ["(1, 1, 0)", "(3, 3, 0)", "(1, 0, 1)", "(0, 1, 1)"], answer: 0, diagnosis: ["Correct! Average = (1, 1, 0).", "That's sum.", "Wrong.", "Wrong."], improveHint: "Centroid = average of vertices." }
  ],
  revision: [
    "Point in 3D: P(x, y, z); distances from yz, xz, xy planes are |x|, |y|, |z|.",
    "Coordinate planes: xy (z=0), yz (x=0), xz (y=0).",
    "Axis points: (x,0,0) on x-axis; (0,y,0) on y-axis; (0,0,z) on z-axis.",
    "Distance formula: √((x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²).",
    "Distance from origin: √(x² + y² + z²).",
    "Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2, (z₁+z₂)/2).",
    "Section formula: ((mx₂+nx₁)/(m+n), …) for internal division.",
    "Centroid: ((x₁+x₂+x₃)/3, …)."
  ]
};
