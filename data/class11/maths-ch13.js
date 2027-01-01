window.class11MathsCh13 = {
  chapter: "Limits and Derivatives",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Limits and Derivatives, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The value of lim(x→2) (x² + 1) is:", options: ["3", "4", "5", "6"], correct: 2, explanation: "Substitute x = 2: 4 + 1 = 5." },
      { question: "lim(x→0) (sin x)/x equals:", options: ["0", "1", "∞", "undefined"], correct: 1, explanation: "Standard limit: lim(x→0) sin x / x = 1." },
      { question: "The derivative of x² with respect to x is:", options: ["x", "2x", "x²", "2"], correct: 1, explanation: "d/dx(x²) = 2x." },
      { question: "The derivative of a constant is:", options: ["0", "1", "constant", "undefined"], correct: 0, explanation: "d/dx(c) = 0." },
      { question: "The derivative of sin x is:", options: ["cos x", "−cos x", "sin x", "−sin x"], correct: 0, explanation: "d/dx(sin x) = cos x." }
    ],
    refreshers: [
      { title: "Concept of a Limit", content: "lim(x→a) f(x) = L means f(x) gets arbitrarily close to L as x approaches a (x ≠ a).\n• Left-hand limit: x → a⁻; right-hand limit: x → a⁺.\n• Limit exists iff LHL = RHL.\n• Direct substitution works for polynomial/rational functions unless denominator is 0.\n• Indeterminate forms like 0/0 require algebraic manipulation or standard limits." },
      { title: "Standard Limits", content: "• lim(x→0) (sin x)/x = 1.\n• lim(x→0) (tan x)/x = 1.\n• lim(x→0) (1 − cos x)/x² = 1/2.\n• lim(x→0) (aˣ − 1)/x = ln a.\n• lim(x→0) (eˣ − 1)/x = 1.\n• lim(x→0) (1 + x)^(1/x) = e.\n• lim(x→∞) (1 + 1/x)^x = e." },
      { title: "Derivative Basics", content: "Derivative f′(x) = lim(h→0) [f(x+h) − f(x)]/h.\n• Geometric meaning: slope of tangent to y = f(x).\n• Physical meaning: instantaneous rate of change.\n• Standard derivatives: d/dx(xⁿ) = nxⁿ⁻¹; d/dx(sin x) = cos x; d/dx(cos x) = −sin x; d/dx(eˣ) = eˣ; d/dx(ln x) = 1/x.\n• Product, quotient, chain rules for combinations." }
    ]
  },
  understand: [
    { title: "Definition and Algebra of Limits", content: "lim(x→a) f(x) = L if f(x) approaches L as x → a.\n• Algebra of limits: lim(f ± g) = lim f ± lim g; lim(fg) = lim f · lim g; lim(f/g) = lim f / lim g (if lim g ≠ 0).\n• LHL = RHL for the limit to exist.\n• Limits at infinity: lim(x→∞) 1/xⁿ = 0.\n• Indeterminate forms: 0/0, ∞/∞, 0×∞, ∞−∞ — resolved by factoring, rationalising or standard limits." },
    { title: "Standard Limits and Techniques", content: "Standard limits:\n• lim(x→0) sin x / x = 1; lim(x→0) tan x / x = 1.\n• lim(x→0) (1 − cos x)/x² = 1/2.\n• lim(x→0) (eˣ − 1)/x = 1; lim(x→0) (aˣ − 1)/x = ln a.\n• lim(x→0) (1 + x)^(1/x) = e; lim(x→∞) (1 + 1/x)^x = e.\nTechniques: factoring, rationalisation, trigonometric identities, L'Hôpital (later)." },
    { title: "Derivative as Rate of Change", content: "Derivative f′(x) = lim(h→0) [f(x+h) − f(x)]/h.\n• Geometric interpretation: slope of tangent to y = f(x) at x.\n• Physical interpretation: instantaneous rate of change (velocity, etc.).\n• Notations: f′(x), dy/dx, df/dx.\n• Differentiability implies continuity; converse not always true.\n• Derivative at a point exists iff both left and right derivatives exist and are equal." },
    { title: "Standard Derivatives and Rules", content: "Standard derivatives:\n• d/dx(xⁿ) = nxⁿ⁻¹.\n• d/dx(sin x) = cos x; d/dx(cos x) = −sin x.\n• d/dx(tan x) = sec²x; d/dx(cot x) = −cosec²x.\n• d/dx(sec x) = sec x tan x; d/dx(cosec x) = −cosec x cot x.\n• d/dx(eˣ) = eˣ; d/dx(aˣ) = aˣ ln a; d/dx(ln x) = 1/x.\nRules: sum/difference, product, quotient, chain rule." },
    { title: "Product, Quotient and Chain Rules", content: "Product rule: (uv)′ = u′v + uv′.\n• Quotient rule: (u/v)′ = (u′v − uv′)/v².\n• Chain rule: d/dx[f(g(x))] = f′(g(x)) · g′(x).\n• Constant multiple: (cf)′ = c f′.\n• Derivative of a constant = 0.\n• Used extensively in finding tangent/normal equations, rates of change, and maxima/minima (later)." }
  ],
  examples: [
    { title: "Example 1: Direct substitution limit", steps: ["Evaluate lim(x→2) (x² − 3x + 4).", "Substitute x = 2: 4 − 6 + 4 = 2."], answer: "2.", why: "Polynomial limits can be evaluated by direct substitution." },
    { title: "Example 2: Indeterminate form by factoring", steps: ["Evaluate lim(x→3) (x² − 9)/(x − 3).", "Factor: (x − 3)(x + 3)/(x − 3) = x + 3.", "Substitute x = 3: 6."], answer: "6.", why: "Factor to cancel the common factor causing 0/0." },
    { title: "Example 3: Standard trigonometric limit", steps: ["Evaluate lim(x→0) (sin 3x)/x.", "Write sin 3x / x = 3 · (sin 3x)/(3x).", "As x → 0, sin 3x/(3x) → 1 → limit = 3."], answer: "3.", why: "Use lim(u→0) sin u / u = 1." },
    { title: "Example 4: Derivative from first principles", steps: ["Find d/dx(x²) from definition.", "f′(x) = lim(h→0) [(x+h)² − x²]/h = lim(h→0) (2xh + h²)/h = lim(h→0) (2x + h) = 2x."], answer: "2x.", why: "First-principles formula gives the limit of the difference quotient." },
    { title: "Example 5: Product rule", steps: ["Differentiate y = x² sin x.", "y′ = (x²)′ sin x + x² (sin x)′ = 2x sin x + x² cos x."], answer: "2x sin x + x² cos x.", why: "Product rule: (uv)′ = u′v + uv′." },
    { title: "Example 6: Quotient rule", steps: ["Differentiate y = (x + 1)/(x − 1).", "y′ = [(1)(x − 1) − (x + 1)(1)]/(x − 1)² = −2/(x − 1)²."], answer: "−2/(x − 1)².", why: "Quotient rule: (u/v)′ = (u′v − uv′)/v²." }
  ],
  practice: [
    { question: "lim(x→1) (x² + 2x + 1) equals:", options: ["4", "3", "2", "1"], answer: 0, diagnosis: ["Correct! 1 + 2 + 1 = 4.", "Off by one.", "Not correct.", "Not correct."], improveHint: "Direct substitution for polynomials." },
    { question: "lim(x→0) (sin x)/x equals:", options: ["0", "1", "∞", "undefined"], answer: 1, diagnosis: ["Not 0.", "Correct! Standard limit.", "Not infinity.", "Limit exists."], improveHint: "lim(x→0) sin x / x = 1." },
    { question: "d/dx(x⁵) is:", options: ["5x⁴", "x⁴", "5x⁵", "4x⁵"], answer: 0, diagnosis: ["Correct! Power rule.", "Missing factor 5.", "Wrong exponent.", "Wrong."], improveHint: "Power rule: d/dx(xⁿ) = nxⁿ⁻¹." },
    { question: "d/dx(cos x) is:", options: ["sin x", "−sin x", "cos x", "−cos x"], answer: 1, diagnosis: ["Sign wrong.", "Correct! d/dx(cos x) = −sin x.", "That's cos.", "Not correct."], improveHint: "Derivative of cos x is −sin x." },
    { question: "The derivative of a constant is:", options: ["0", "1", "constant", "undefined"], answer: 0, diagnosis: ["Correct! d/dx(c) = 0.", "Not 1.", "Not constant.", "Defined — it's 0."], improveHint: "Constant functions have zero slope." },
    { question: "d/dx(eˣ) equals:", options: ["eˣ", "x eˣ", "eˣ/x", "1"], answer: 0, diagnosis: ["Correct! eˣ is its own derivative.", "Not x eˣ.", "Not eˣ/x.", "Not 1."], improveHint: "Exponential eˣ has derivative eˣ." }
  ],
  revision: [
    "Limit exists iff LHL = RHL.",
    "Standard limits: lim(x→0) sin x/x = 1; lim(x→0) tan x/x = 1; lim(x→0)(1−cos x)/x² = 1/2.",
    "lim(x→0) (eˣ−1)/x = 1; lim(x→0) (1+x)^(1/x) = e.",
    "Derivative = lim(h→0) [f(x+h) − f(x)]/h = slope of tangent / rate of change.",
    "Power rule: d/dx(xⁿ) = nxⁿ⁻¹.",
    "Trig derivatives: sin→cos, cos→−sin, tan→sec², cot→−cosec².",
    "Exp/log: d/dx(eˣ) = eˣ; d/dx(aˣ) = aˣ ln a; d/dx(ln x) = 1/x.",
    "Rules: product (u′v + uv′), quotient ((u′v − uv′)/v²), chain f′(g(x))g′(x)."
  ]
};
