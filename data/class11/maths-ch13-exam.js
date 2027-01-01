window.class11MathsCh13Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "lim(x→1) (x² − 1)/(x − 1) equals:", options: ["2", "1", "0", "undefined"], correct: 0, explanation: "Factor: (x−1)(x+1)/(x−1) = x+1 → at x=1: 2." },
    { question: "lim(x→0) (tan 3x)/(5x) equals:", options: ["3/5", "5/3", "3", "1"], correct: 0, explanation: "tan 3x/(5x) = (3/5) · tan 3x/(3x) → 3/5." },
    { question: "d/dx(x² + 1/x) equals:", options: ["2x − 1/x²", "2x + 1/x²", "2x", "x − 1/x²"], correct: 0, explanation: "d/dx(x²) = 2x; d/dx(x⁻¹) = −x⁻²." },
    { question: "The derivative of x sin x is:", options: ["sin x + x cos x", "cos x", "x cos x", "sin x − x cos x"], correct: 0, explanation: "Product rule: (x)′ sin x + x (sin x)′ = sin x + x cos x." },
    { question: "lim(x→∞) 1/x equals:", options: ["0", "1", "∞", "undefined"], correct: 0, explanation: "As x → ∞, 1/x → 0." },
    { question: "If f(x) = 3x² − 2x + 1, then f′(2) equals:", options: ["10", "12", "8", "6"], correct: 0, explanation: "f′(x) = 6x − 2 → f′(2) = 10." },
    { question: "lim(x→0) (eˣ − 1)/x equals:", options: ["1", "e", "0", "∞"], correct: 0, explanation: "Standard limit: 1." },
    { question: "d/dx(ln x) equals:", options: ["1/x", "x", "ln x", "eˣ"], correct: 0, explanation: "Derivative of ln x is 1/x." }
  ],
  assertionReason: [
    { assertion: "The derivative of a function at a point is the slope of the tangent to its graph.", reason: "The derivative is defined as the limit of the slope of secants as the second point approaches the first.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "The limit of secant slopes gives the tangent slope." },
    { assertion: "lim(x→0) sin x/x = 1.", reason: "This is a standard trigonometric limit proven by geometric arguments.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Geometric proof establishes the standard limit." },
    { assertion: "Every differentiable function is continuous.", reason: "Differentiability at a point implies continuity at that point.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Differentiability ⇒ continuity, though the converse fails." }
  ],
  shortAnswers: [
    { question: "Define the derivative of a function f(x) at a point x.", answer: "f′(x) = lim(h→0) [f(x+h) − f(x)]/h, if this limit exists." },
    { question: "Write the derivative of sin x and cos x.", answer: "d/dx(sin x) = cos x; d/dx(cos x) = −sin x." },
    { question: "State the product rule for differentiation.", answer: "(uv)′ = u′v + uv′." }
  ],
  longAnswers: [
    { question: "Find the derivative of f(x) = x² + 3x + 2 using first principles.", answer: "f′(x) = lim(h→0) [f(x+h) − f(x)]/h\n= lim(h→0) [((x+h)² + 3(x+h) + 2) − (x² + 3x + 2)]/h\n= lim(h→0) [x² + 2xh + h² + 3x + 3h + 2 − x² − 3x − 2]/h\n= lim(h→0) [2xh + h² + 3h]/h\n= lim(h→0) (2x + h + 3) = 2x + 3.", markingPoints: ["Uses first-principles definition", "Expands f(x+h)", "Simplifies numerator", "Takes h → 0 to get 2x + 3"] },
    { question: "Evaluate lim(x→0) (1 − cos x)/x².", answer: "Use 1 − cos x = 2 sin²(x/2):\n(1 − cos x)/x² = 2 sin²(x/2)/x² = (2/4) · [sin(x/2)/(x/2)]² = (1/2) · 1² = 1/2.\nHence lim(x→0) (1 − cos x)/x² = 1/2.", markingPoints: ["Uses half-angle identity", "Rewrites with sin(x/2)/(x/2)", "Applies standard limit = 1", "Final 1/2"] }
  ]
};
