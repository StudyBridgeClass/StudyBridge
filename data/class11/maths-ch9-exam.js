window.class11MathsCh9Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "If the 3rd term of an AP is 5 and the 7th term is 13, then the common difference is:", options: ["1", "2", "3", "4"], correct: 1, explanation: "a + 2d = 5, a + 6d = 13 → 4d = 8 → d = 2." },
    { question: "The sum of the first 20 terms of the AP 1, 4, 7, … is:", options: ["580", "590", "600", "610"], correct: 1, explanation: "S₂₀ = 20/2[2 + 19×3] = 10(59) = 590." },
    { question: "The 6th term of the GP 1, 3, 9, … is:", options: ["243", "729", "81", "27"], correct: 0, explanation: "a₆ = 1·3⁵ = 243." },
    { question: "The sum of the infinite GP with first term 5 and r = −1/2 is:", options: ["10/3", "10", "5/3", "5"], correct: 0, explanation: "S∞ = 5/(1 + 1/2) = 5/(3/2) = 10/3." },
    { question: "If the arithmetic mean of a and b is 12 and geometric mean is 8, then a and b are roots of:", options: ["x² − 24x + 64 = 0", "x² − 24x + 16 = 0", "x² + 24x + 64 = 0", "x² − 12x + 8 = 0"], correct: 0, explanation: "Sum = 24, product = 64 → x² − 24x + 64 = 0." },
    { question: "The number of terms in the AP 5, 8, 11, …, 320 is:", options: ["105", "106", "107", "108"], correct: 1, explanation: "n = (320 − 5)/3 + 1 = 105 + 1 = 106." },
    { question: "The sum 1² + 2² + … + 10² equals:", options: ["385", "355", "375", "395"], correct: 0, explanation: "10·11·21/6 = 385." },
    { question: "If the sum of an infinite GP is 8 and its first term is 2, then the common ratio is:", options: ["3/4", "1/4", "1/2", "2/3"], correct: 0, explanation: "2/(1 − r) = 8 → 1 − r = 1/4 → r = 3/4." }
  ],
  assertionReason: [
    { assertion: "If a, b, c are in AP, then 2b = a + c.", reason: "The common difference gives b − a = c − b, so 2b = a + c.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Equal common differences give the AP condition." },
    { assertion: "For positive numbers, AM ≥ GM.", reason: "(a + b)/2 − √(ab) = (√a − √b)²/2 ≥ 0.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "The difference equals a non-negative square, proving AM ≥ GM." },
    { assertion: "The sum of an infinite GP exists only when |r| < 1.", reason: "When |r| < 1, rⁿ → 0 as n → ∞, so S∞ = a/(1−r) converges.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Convergence of rⁿ requires |r| < 1." }
  ],
  shortAnswers: [
    { question: "Write the formula for the nth term of an AP.", answer: "aₙ = a + (n−1)d, where a is the first term and d the common difference." },
    { question: "Define a geometric progression and write its nth term.", answer: "A GP is a sequence with constant ratio r; nth term aₙ = arⁿ⁻¹." },
    { question: "State the formula for the sum of the first n terms of a GP.", answer: "Sₙ = a(1 − rⁿ)/(1 − r) for r ≠ 1; Sₙ = na for r = 1." }
  ],
  longAnswers: [
    { question: "The 4th term of an AP is 11 and the 8th term is 23. Find the first term, common difference and sum of the first 10 terms.", answer: "a + 3d = 11 … (1)\na + 7d = 23 … (2)\nSubtract: 4d = 12 → d = 3.\nFrom (1): a = 11 − 9 = 2.\nS₁₀ = 10/2[2(2) + 9(3)] = 5(4 + 27) = 5 × 31 = 155.", markingPoints: ["Sets up two equations using aₙ formula", "Solves d = 3, a = 2", "Uses Sₙ = n/2[2a + (n−1)d]", "Final sum 155"] },
    { question: "Find the sum of the series 1 + 3 + 5 + … + 99.", answer: "This is an AP with a = 1, d = 2, last term l = 99.\nn = (99 − 1)/2 + 1 = 49 + 1 = 50.\nS₅₀ = 50/2 [1 + 99] = 25 × 100 = 2500.\n(Alternatively, sum of first 50 odd numbers = 50² = 2500.)", markingPoints: ["Identifies AP with a = 1, d = 2", "Finds n = 50", "Uses Sₙ = n/2(a + l)", "Final answer 2500"] }
  ]
};
