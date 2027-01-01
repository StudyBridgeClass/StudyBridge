window.class11MathsCh2 = {
  chapter: "Relations and Functions",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Relations and Functions, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "If A = {1, 2} and B = {a, b}, then A × B has how many elements?", options: ["2", "4", "6", "8"], correct: 1, explanation: "n(A × B) = n(A)·n(B) = 2×2 = 4." },
      { question: "The set of all first elements of ordered pairs in a relation is called its:", options: ["range", "domain", "codomain", "image"], correct: 1, explanation: "Domain = set of all first elements (inputs)." },
      { question: "A relation from A to B is a subset of:", options: ["A ∪ B", "A ∩ B", "A × B", "B × A"], correct: 2, explanation: "A relation is a subset of the Cartesian product A × B." },
      { question: "If f(x) = 2x + 3, then f(2) is:", options: ["5", "7", "9", "4"], correct: 1, explanation: "f(2) = 2(2) + 3 = 4 + 3 = 7." },
      { question: "Which of the following is always a function?", options: ["Every relation", "A relation where each input has exactly one output", "A relation where each output has one input", "Any subset of A × B"], correct: 1, explanation: "A function assigns exactly one output to each input." }
    ],
    refreshers: [
      { title: "Ordered Pairs and Cartesian Product", content: "An ordered pair (a, b) has a first element a and second element b; (a, b) = (c, d) iff a = c and b = d.\n• Cartesian product A × B = {(a, b) : a ∈ A, b ∈ B}.\n• n(A × B) = n(A)·n(B).\n• A × B ≠ B × A in general.\n• A × ∅ = ∅." },
      { title: "Relations", content: "A relation R from A to B is a subset of A × B.\n• Domain of R = {a ∈ A : (a, b) ∈ R for some b ∈ B}.\n• Range of R = {b ∈ B : (a, b) ∈ R for some a ∈ A}.\n• Codomain is B (the whole target set).\n• R can be represented by roster form, set-builder form, arrow diagram or graph." },
      { title: "Functions", content: "A function f : A → B is a relation where each a ∈ A has exactly one image f(a) ∈ B.\n• Domain = A; codomain = B; range = set of actual images ⊆ B.\n• Two functions are equal if same domain, same codomain and f(x) = g(x) for all x.\n• Examples: identity, constant, polynomial, rational, modulus, signum, greatest integer." }
    ]
  },
  understand: [
    { title: "Ordered Pairs and Cartesian Product", content: "An ordered pair (a, b) is defined by its first and second elements; (a, b) = (c, d) iff a = c and b = d.\n• A × B = {(a, b) : a ∈ A, b ∈ B}.\n• n(A × B) = n(A)·n(B); if A or B is empty, A × B = ∅.\n• A × B ≠ B × A generally; A × A = A².\n• If A ⊆ B then A × C ⊆ B × C." },
    { title: "Relations and Their Representations", content: "A relation R from A to B is any subset of A × B.\n• Domain = set of first elements; range = set of second elements; codomain = B.\n• Representations: roster form, set-builder form, arrow diagram, graph.\n• A relation on A is a subset of A × A.\n• Example: A = {1,2}, B = {3,4}, R = {(1,3),(2,4)} has domain {1,2}, range {3,4}." },
    { title: "Functions as Special Relations", content: "A function f : A → B is a relation in which every element of A has exactly one image in B.\n• Domain = A, codomain = B, range = {f(x) : x ∈ A} ⊆ B.\n• A relation fails to be a function if some input has no image or more than one image.\n• Equal functions: same domain, same codomain, f(x) = g(x) for all x in domain.\n• Notation: f : A → B, x ↦ f(x)." },
    { title: "Some Standard Real Functions", content: "Identity: f(x) = x.\n• Constant: f(x) = c.\n• Polynomial: f(x) = a₀ + a₁x + … + aₙxⁿ.\n• Rational: f(x) = p(x)/q(x), q(x) ≠ 0.\n• Modulus: |x| = x if x ≥ 0, −x if x < 0.\n• Signum: sgn(x) = 1 if x > 0, 0 if x = 0, −1 if x < 0.\n• Greatest integer: [x] = greatest integer ≤ x." },
    { title: "Algebra of Functions and Types", content: "For functions f, g with same domain: (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0.\n• One-one (injective): f(x₁) = f(x₂) ⇒ x₁ = x₂.\n• Onto (surjective): range = codomain.\n• Bijective: both one-one and onto (invertible).\n• Number of functions from A to B = n(B)^n(A)." }
  ],
  examples: [
    { title: "Example 1: Cartesian product", steps: ["If A = {1, 2} and B = {3, 4}, find A × B and n(A × B).", "A × B = {(1,3), (1,4), (2,3), (2,4)}.", "n(A × B) = 2 × 2 = 4."], answer: "A × B = {(1,3),(1,4),(2,3),(2,4)}, n = 4.", why: "List all ordered pairs (a, b) with a ∈ A, b ∈ B." },
    { title: "Example 2: Domain and range of a relation", steps: ["R = {(1, 2), (2, 4), (3, 6)}. Find domain and range.", "Domain = first elements = {1, 2, 3}.", "Range = second elements = {2, 4, 6}."], answer: "Domain = {1,2,3}, range = {2,4,6}.", why: "Domain collects all first coordinates; range collects all second coordinates." },
    { title: "Example 3: Check whether a relation is a function", steps: ["A = {1, 2, 3}, B = {a, b}. R = {(1,a), (2,a), (3,b)}.", "Each element of A appears exactly once as first coordinate."], answer: "Yes, R is a function.", why: "A relation is a function if each input has exactly one output." },
    { title: "Example 4: Evaluate a function", steps: ["If f(x) = x² − 3x + 2, find f(0), f(1), f(2).", "f(0) = 2; f(1) = 1 − 3 + 2 = 0; f(2) = 4 − 6 + 2 = 0."], answer: "f(0) = 2, f(1) = 0, f(2) = 0.", why: "Substitute each value into the formula." },
    { title: "Example 5: Domain of a rational function", steps: ["Find the domain of f(x) = 1/(x − 3).", "Denominator cannot be zero → x − 3 ≠ 0 → x ≠ 3."], answer: "Domain = R − {3}.", why: "For rational functions, exclude values that make the denominator zero." },
    { title: "Example 6: One-one and onto", steps: ["f : R → R, f(x) = 2x + 1. Check one-one and onto.", "One-one: 2x₁ + 1 = 2x₂ + 1 ⇒ x₁ = x₂.", "Onto: for y ∈ R, x = (y − 1)/2 ∈ R, so f(x) = y."], answer: "f is both one-one and onto (bijective).", why: "Linear function with non-zero slope on R is bijective." }
  ],
  practice: [
    { question: "If A = {1, 2, 3} and B = {4, 5}, then n(A × B) is:", options: ["5", "6", "9", "8"], answer: 1, diagnosis: ["That's n(A) + n(B).", "Correct! n(A × B) = 3 × 2 = 6.", "That's n(A)².", "That's 2 × 4."], improveHint: "n(A × B) = n(A)·n(B)." },
    { question: "The domain of R = {(1,2), (2,3), (3,4)} is:", options: ["{1,2,3}", "{2,3,4}", "{1,2,3,4}", "{1,4}"], answer: 0, diagnosis: ["Correct! Domain = set of first elements.", "That is the range.", "That combines both.", "Those are the endpoints."], improveHint: "Domain = first coordinates of the ordered pairs." },
    { question: "Which relation from A = {1,2} to B = {a,b} is a function?", options: ["{(1,a), (1,b)}", "{(1,a), (2,b)}", "{(1,a), (2,a), (1,b)}", "{(2,a)}"], answer: 1, diagnosis: ["1 has two images — not a function.", "Correct! Each input has exactly one output.", "1 has two images.", "1 has no image — not a function from all of A."], improveHint: "Every element of the domain must appear exactly once as a first coordinate." },
    { question: "If f(x) = 3x − 5, then f(3) is:", options: ["4", "9", "14", "−5"], answer: 0, diagnosis: ["Correct! f(3) = 9 − 5 = 4.", "That's 3 × 3.", "That's 9 + 5.", "That's f(0)."], improveHint: "Substitute x = 3 into f(x)." },
    { question: "The range of f(x) = x² on R is:", options: ["R", "[0, ∞)", "(−∞, 0]", "R − {0}"], answer: 1, diagnosis: ["x² is never negative.", "Correct! Squares are always ≥ 0.", "That's the range of −x².", "0 is included since 0² = 0."], improveHint: "x² ≥ 0 for all real x." },
    { question: "If f(x) = 1/x, its domain is:", options: ["R", "R − {0}", "[0, ∞)", "(−∞, 0)"], answer: 1, diagnosis: ["1/0 is undefined.", "Correct! x ≠ 0.", "0 would make denominator zero.", "Positive values are allowed too."], improveHint: "Exclude x = 0 because division by zero is undefined." }
  ],
  revision: [
    "A × B = {(a,b) : a ∈ A, b ∈ B}; n(A × B) = n(A)·n(B).",
    "Relation R from A to B is a subset of A × B.",
    "Domain = first elements; range = second elements; codomain = B.",
    "Function: each input has exactly one output.",
    "Domain of f(x) = 1/g(x) excludes g(x) = 0.",
    "Standard functions: identity, constant, polynomial, rational, modulus, signum, greatest integer.",
    "One-one: f(x₁) = f(x₂) ⇒ x₁ = x₂; onto: range = codomain; bijective: both.",
    "Number of functions from A to B = n(B)^n(A)."
  ]
};
