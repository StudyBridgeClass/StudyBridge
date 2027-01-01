window.class11MathsCh11 = {
  chapter: "Conic Sections",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Conic Sections, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The distance of point (3, 4) from the origin is:", options: ["5", "7", "1", "25"], correct: 0, explanation: "√(9 + 16) = 5." },
      { question: "The standard equation of a circle with centre (0, 0) and radius r is:", options: ["x² + y² = r²", "x² − y² = r²", "x² + y² = 2r", "x² = 4ry"], correct: 0, explanation: "Circle: x² + y² = r²." },
      { question: "The equation y² = 4ax represents:", options: ["a circle", "a parabola", "an ellipse", "a hyperbola"], correct: 1, explanation: "y² = 4ax is the standard parabola opening right." },
      { question: "The eccentricity of a circle is:", options: ["0", "1", "> 1", "< 1"], correct: 0, explanation: "Circle has eccentricity e = 0." },
      { question: "The foci of x²/a² + y²/b² = 1 (a > b) are:", options: ["(±c, 0)", "(0, ±c)", "(±a, 0)", "(0, ±b)"], correct: 0, explanation: "Foci on major axis: (±c, 0) where c² = a² − b²." }
    ],
    refreshers: [
      { title: "Conic Sections Basics", content: "A conic section is the curve obtained by intersecting a double cone with a plane.\n• Circle, parabola, ellipse, hyperbola.\n• General second-degree equation: ax² + 2hxy + by² + 2gx + 2fy + c = 0.\n• Eccentricity e defines the shape:\n  – e = 0: circle\n  – e = 1: parabola\n  – 0 < e < 1: ellipse\n  – e > 1: hyperbola." },
      { title: "Circle and Parabola", content: "Circle: (x − h)² + (y − k)² = r², centre (h, k), radius r.\n• General form: x² + y² + 2gx + 2fy + c = 0; centre (−g, −f), radius √(g² + f² − c).\n• Parabola: y² = 4ax (opens right); x² = 4ay (opens up).\n• Focus (a, 0); directrix x = −a; latus rectum = 4a.\n• Vertex at origin for standard form." },
      { title: "Ellipse and Hyperbola", content: "Ellipse: x²/a² + y²/b² = 1 (a > b).\n• Foci (±c, 0) with c² = a² − b²; e = c/a < 1.\n• Major axis = 2a, minor = 2b; latus rectum = 2b²/a.\nHyperbola: x²/a² − y²/b² = 1.\n• Foci (±c, 0) with c² = a² + b²; e = c/a > 1.\n• Transverse axis = 2a; conjugate = 2b; asymptotes y = ±(b/a)x." }
    ]
  },
  understand: [
    { title: "Circle", content: "Standard: (x − h)² + (y − k)² = r², centre (h, k), radius r.\n• General: x² + y² + 2gx + 2fy + c = 0; centre (−g, −f); radius √(g² + f² − c).\n• Diameter form: (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0.\n• Circle through origin: x² + y² + 2gx + 2fy = 0.\n• Tangent at (x₁, y₁): xx₁ + yy₁ = r² for x² + y² = r²." },
    { title: "Parabola", content: "Standard forms:\n• y² = 4ax: opens right; vertex (0,0); focus (a, 0); directrix x = −a; axis y = 0; latus rectum 4a.\n• y² = −4ax: opens left; focus (−a, 0); directrix x = a.\n• x² = 4ay: opens up; focus (0, a); directrix y = −a.\n• x² = −4ay: opens down; focus (0, −a); directrix y = a.\n• Parametric: (at², 2at) for y² = 4ax." },
    { title: "Ellipse", content: "Standard: x²/a² + y²/b² = 1 (a > b).\n• Centre (0,0); vertices (±a, 0); co-vertices (0, ±b).\n• Foci (±c, 0), c² = a² − b²; e = c/a < 1.\n• Major axis 2a along x; minor axis 2b along y.\n• Latus rectum = 2b²/a.\n• If b > a, major axis is along y-axis; foci (0, ±c) with c² = b² − a²." },
    { title: "Hyperbola", content: "Standard: x²/a² − y²/b² = 1.\n• Centre (0,0); vertices (±a, 0); foci (±c, 0) with c² = a² + b²; e = c/a > 1.\n• Transverse axis 2a along x; conjugate axis 2b along y.\n• Asymptotes: y = ±(b/a)x.\n• Latus rectum = 2b²/a.\n• Conjugate hyperbola: x²/a² − y²/b² = −1." },
    { title: "Eccentricity and Classification", content: "A conic is classified by eccentricity e = distance from focus / distance from directrix:\n• e = 0 → circle.\n• e = 1 → parabola.\n• 0 < e < 1 → ellipse.\n• e > 1 → hyperbola.\n• For ellipse e = c/a; for hyperbola e = c/a; for parabola e = 1.\n• Shifted conics: replace x → x − h, y → y − k for centre (h, k)." }
  ],
  examples: [
    { title: "Example 1: Circle from general form", steps: ["Find centre and radius of x² + y² − 6x + 8y − 11 = 0.", "g = −3, f = 4, c = −11.", "Centre = (3, −4); radius = √(9 + 16 + 11) = √36 = 6."], answer: "Centre (3, −4), radius 6.", why: "Use centre (−g, −f) and r = √(g² + f² − c)." },
    { title: "Example 2: Parabola focus and directrix", steps: ["Find focus and directrix of y² = 12x.", "Compare with y² = 4ax → 4a = 12 → a = 3.", "Focus (3, 0); directrix x = −3."], answer: "Focus (3, 0), directrix x = −3.", why: "Standard parabola y² = 4ax has focus (a, 0), directrix x = −a." },
    { title: "Example 3: Ellipse eccentricity", steps: ["Find eccentricity of x²/25 + y²/16 = 1.", "a² = 25, b² = 16 → c² = 9 → c = 3.", "e = c/a = 3/5."], answer: "e = 3/5.", why: "For ellipse, c² = a² − b² and e = c/a." },
    { title: "Example 4: Hyperbola asymptotes", steps: ["Find asymptotes of x²/9 − y²/16 = 1.", "a = 3, b = 4.", "Asymptotes: y = ±(4/3)x."], answer: "y = ±(4/3)x.", why: "For x²/a² − y²/b² = 1, asymptotes are y = ±(b/a)x." },
    { title: "Example 5: Circle through three points", steps: ["Find the circle through (1, 0), (0, 1), (−1, 0).", "By symmetry, centre is (0, 0); radius 1.", "Equation: x² + y² = 1."], answer: "x² + y² = 1.", why: "Three non-collinear points determine a unique circle." },
    { title: "Example 6: Latus rectum of ellipse", steps: ["Find latus rectum of x²/36 + y²/16 = 1.", "a² = 36 → a = 6; b² = 16 → b = 4.", "Latus rectum = 2b²/a = 32/6 = 16/3."], answer: "16/3.", why: "Latus rectum of ellipse = 2b²/a." }
  ],
  practice: [
    { question: "The centre of the circle x² + y² − 4x + 6y − 12 = 0 is:", options: ["(2, −3)", "(−2, 3)", "(4, −6)", "(−4, 6)"], answer: 0, diagnosis: ["Correct! (−g, −f) = (2, −3).", "Signs reversed.", "That's 2g, 2f.", "Not the centre."], improveHint: "Centre = (−g, −f) for x² + y² + 2gx + 2fy + c = 0." },
    { question: "The focus of y² = 8x is:", options: ["(2, 0)", "(0, 2)", "(−2, 0)", "(4, 0)"], answer: 0, diagnosis: ["Correct! 4a = 8 → a = 2 → focus (2, 0).", "That's for x² = 8y.", "Wrong direction.", "That's 4a."], improveHint: "y² = 4ax → focus (a, 0)." },
    { question: "The eccentricity of the ellipse x²/16 + y²/9 = 1 is:", options: ["√7/4", "4/√7", "3/4", "7/16"], answer: 0, diagnosis: ["Correct! c = √7, e = √7/4.", "That's reciprocal.", "That's b/a.", "That's e²."], improveHint: "c² = a² − b², e = c/a." },
    { question: "The asymptotes of x²/4 − y²/9 = 1 are:", options: ["y = ±(3/2)x", "y = ±(2/3)x", "y = ±3x", "y = ±2x"], answer: 0, diagnosis: ["Correct! b/a = 3/2.", "That's a/b.", "Not correct.", "Not correct."], improveHint: "Asymptotes: y = ±(b/a)x." },
    { question: "The latus rectum of y² = 16x is:", options: ["4", "8", "16", "32"], answer: 2, diagnosis: ["That's a.", "That's 2a.", "Correct! 4a = 16.", "That's 8a."], improveHint: "Latus rectum of y² = 4ax is 4a." },
    { question: "A conic with eccentricity 1 is a:", options: ["circle", "ellipse", "parabola", "hyperbola"], answer: 2, diagnosis: ["Circle has e = 0.", "Ellipse has e < 1.", "Correct! e = 1 → parabola.", "Hyperbola has e > 1."], improveHint: "Eccentricity 1 defines a parabola." }
  ],
  revision: [
    "Circle: (x−h)² + (y−k)² = r²; general x² + y² + 2gx + 2fy + c = 0, centre (−g, −f), r = √(g² + f² − c).",
    "Parabola y² = 4ax: focus (a, 0), directrix x = −a, latus rectum 4a.",
    "Ellipse x²/a² + y²/b² = 1 (a > b): c² = a² − b², e = c/a < 1, latus rectum 2b²/a.",
    "Hyperbola x²/a² − y²/b² = 1: c² = a² + b², e = c/a > 1, asymptotes y = ±(b/a)x.",
    "Eccentricity: circle 0, parabola 1, ellipse < 1, hyperbola > 1.",
    "Parametric form of parabola y² = 4ax: (at², 2at).",
    "Circle tangent at (x₁, y₁): xx₁ + yy₁ = r² for x² + y² = r².",
    "Diameter form of circle: (x−x₁)(x−x₂) + (y−y₁)(y−y₂) = 0."
  ]
};
