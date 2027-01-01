window.class11MathsCh8Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "The coefficient of x⁵ in (1 + x)⁸ is:", options: ["8C3", "8C5", "8C4", "8C6"], correct: 1, explanation: "Coefficient = 8C5 = 56." },
    { question: "The term independent of x in (x + 2/x)⁴ is:", options: ["16", "24", "8", "6"], correct: 1, explanation: "Exponent 4 − 2r = 0 → r = 2 → 4C2·2² = 6×4 = 24." },
    { question: "The number of terms in (2x − 3y)⁷ is:", options: ["7", "8", "9", "14"], correct: 1, explanation: "n+1 = 8 terms." },
    { question: "The middle term of (x + 1/x)¹⁰ is:", options: ["T5", "T6", "T7", "T10"], correct: 1, explanation: "n = 10 even → T(10/2+1) = T6; 10C5 = 252." },
    { question: "The sum nC0 + nC2 + nC4 + … equals:", options: ["2ⁿ", "2ⁿ⁻¹", "2ⁿ⁻²", "0"], correct: 1, explanation: "Even-index sum = 2ⁿ⁻¹." },
    { question: "The coefficient of x² in (1 − x)⁶ is:", options: ["15", "−15", "6", "−6"], correct: 0, explanation: "6C2(−1)² = 15." },
    { question: "The value of (1.02)⁵ ≈:", options: ["1.104", "1.10", "1.2", "1.04"], correct: 0, explanation: "1 + 5(0.02) + 10(0.0004) ≈ 1 + 0.1 + 0.004 = 1.104." },
    { question: "If the sum of coefficients in (1 + x)ⁿ is 1024, then n is:", options: ["8", "9", "10", "11"], correct: 2, explanation: "2ⁿ = 1024 = 2¹⁰ → n = 10." }
  ],
  assertionReason: [
    { assertion: "The number of terms in (a + b)ⁿ is n + 1.", reason: "The expansion runs from aⁿ (r = 0) to bⁿ (r = n), giving n + 1 terms.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "r takes values 0 to n inclusive → n + 1 terms." },
    { assertion: "The sum of all binomial coefficients in (1 + x)ⁿ is 2ⁿ.", reason: "Setting x = 1 in the expansion gives Σ nCr = 2ⁿ.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Substituting x = 1 collapses the sum to 2ⁿ." },
    { assertion: "The binomial theorem (a + b)ⁿ = Σ nCr aⁿ⁻ʳ bʳ holds for every non-negative integer n.", reason: "For non-negative integer n, the expansion terminates after n + 1 terms.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "The theorem is valid for n ∈ N ∪ {0}, and termination at n+1 terms is why." }
  ],
  shortAnswers: [
    { question: "State the binomial theorem for positive integral n.", answer: "(a + b)ⁿ = Σ(r=0 to n) nCr aⁿ⁻ʳ bʳ for n ∈ N." },
    { question: "Write the general term of (a + b)ⁿ.", answer: "T(r+1) = nCr aⁿ⁻ʳ bʳ." },
    { question: "Find the middle term of (x + y)⁸.", answer: "n = 8 even → T(8/2 + 1) = T5 = 8C4 x⁴ y⁴ = 70x⁴y⁴." }
  ],
  longAnswers: [
    { question: "Expand (2 + x)⁵ using the binomial theorem.", answer: "(2 + x)⁵ = Σ(r=0 to 5) 5Cr 2^(5−r) xʳ\n= 32 + 5·16x + 10·8x² + 10·4x³ + 5·2x⁴ + x⁵\n= 32 + 80x + 80x² + 40x³ + 10x⁴ + x⁵.", markingPoints: ["Uses 5Cr formula", "Correct powers of 2 and x", "Computes each coefficient", "Final expansion"] },
    { question: "Find the term independent of x in (2x + 1/x²)⁹.", answer: "General term: T(r+1) = 9Cr (2x)^(9−r) (x⁻²)ʳ = 9Cr 2^(9−r) x^(9−r−2r) = 9Cr 2^(9−r) x^(9−3r).\nFor term independent of x, 9 − 3r = 0 → r = 3.\nTerm = 9C3 · 2⁶ = 84 × 64 = 5376.", markingPoints: ["Sets up general term with correct powers", "Exponent of x = 9 − 3r", "Solves r = 3", "Term = 9C3 × 2⁶ = 5376"] }
  ]
};
