window.class11MathsCh2Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "If A = {1, 2, 3} and B = {a, b}, then n(A × B) is:", options: ["5", "6", "8", "9"], correct: 1, explanation: "n(A × B) = 3 × 2 = 6." },
    { question: "If (x + 1, y − 2) = (3, 4), then x and y are:", options: ["x = 2, y = 6", "x = 3, y = 4", "x = 2, y = 2", "x = 4, y = 6"], correct: 0, explanation: "x + 1 = 3 → x = 2; y − 2 = 4 → y = 6." },
    { question: "The domain of R = {(2,3),(4,5),(6,7)} is:", options: ["{3,5,7}", "{2,4,6}", "{2,3,4,5,6,7}", "{4}"], correct: 1, explanation: "Domain = first elements = {2,4,6}." },
    { question: "If f(x) = x² − 2x + 3, then f(1) is:", options: ["0", "2", "3", "4"], correct: 1, explanation: "f(1) = 1 − 2 + 3 = 2." },
    { question: "The domain of f(x) = √(x − 3) is:", options: ["R", "[3, ∞)", "(−∞, 3]", "(3, ∞)"], correct: 1, explanation: "x − 3 ≥ 0 → x ≥ 3, so domain = [3, ∞)." },
    { question: "The greatest integer function [2.7] equals:", options: ["2", "3", "2.7", "0"], correct: 0, explanation: "[x] = greatest integer ≤ x → [2.7] = 2." },
    { question: "If f : R → R, f(x) = 5x − 3, then f is:", options: ["one-one but not onto", "onto but not one-one", "both one-one and onto", "neither"], correct: 2, explanation: "Linear with non-zero slope on R is bijective." },
    { question: "The range of f(x) = 1/(x + 1) for x > 0 is:", options: ["(0, 1)", "(0, 1]", "[0, 1)", "R"], correct: 0, explanation: "For x > 0, x + 1 > 1, so 1/(x + 1) ∈ (0, 1)." }
  ],
  assertionReason: [
    { assertion: "A function is a special type of relation.", reason: "Every function is a relation, but not every relation is a function.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "A function assigns exactly one output to each input, so it is a relation satisfying an extra condition." },
    { assertion: "If A × B = ∅, then at least one of A or B is empty.", reason: "n(A × B) = n(A)·n(B); the product is zero only if one factor is zero.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "The product of cardinalities is zero exactly when one set has zero elements." },
    { assertion: "The relation R = {(1,1),(2,2),(3,3)} on A = {1,2,3} is a function.", reason: "Each element of the domain A appears exactly once as the first coordinate.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Each input has exactly one output, so R is the identity function on A." }
  ],
  shortAnswers: [
    { question: "Define Cartesian product and state its cardinality.", answer: "For non-empty sets A and B, A × B = {(a, b) : a ∈ A, b ∈ B}. If n(A) = m and n(B) = n, then n(A × B) = mn." },
    { question: "Define domain, codomain and range of a function.", answer: "For f : A → B: domain = A (all inputs), codomain = B (the target set), range = {f(x) : x ∈ A} (actual outputs), which is a subset of the codomain." },
    { question: "What is the greatest integer function?", answer: "f(x) = [x] is the greatest integer less than or equal to x. For example [2.7] = 2, [−1.3] = −2, [5] = 5." }
  ],
  longAnswers: [
    { question: "Prove that a function f : A → B is invertible if and only if it is bijective.", answer: "If f is invertible, it has an inverse f⁻¹: B → A. For one-one: if f(x₁) = f(x₂), applying f⁻¹ gives x₁ = x₂. For onto: for any y ∈ B, x = f⁻¹(y) gives f(x) = y. Hence f is bijective.\nConversely, if f is bijective, each y ∈ B has a unique preimage x ∈ A (unique by one-one, existence by onto). Define f⁻¹(y) = x. Then f⁻¹ is well-defined and both f⁻¹∘f = id_A and f∘f⁻¹ = id_B, so f is invertible.", markingPoints: ["Invertible ⇒ one-one using f⁻¹", "Invertible ⇒ onto using f⁻¹", "Bijective ⇒ unique preimage exists", "Defines f⁻¹ and verifies both compositions"] },
    { question: "Find the domain and range of f(x) = √(4 − x²).", answer: "Domain: 4 − x² ≥ 0 → x² ≤ 4 → −2 ≤ x ≤ 2, so domain = [−2, 2].\nRange: at x = ±2, f = 0; at x = 0, f = 2. Since √(4 − x²) is continuous and covers all values from 0 to 2, range = [0, 2].", markingPoints: ["Sets 4 − x² ≥ 0", "Solves to −2 ≤ x ≤ 2", "Evaluates f at endpoints and centre", "Concludes range = [0, 2]"] }
  ]
};
