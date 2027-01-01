window.class11MathsCh8 = {
  chapter: "Binomial Theorem",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Binomial Theorem, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The expansion of (a + b)² is:", options: ["a² + b²", "a² + 2ab + b²", "a² − 2ab + b²", "a² + ab + b²"], correct: 1, explanation: "(a + b)² = a² + 2ab + b²." },
      { question: "The number of terms in the expansion of (a + b)ⁿ is:", options: ["n", "n+1", "n−1", "2n"], correct: 1, explanation: "There are n+1 terms, from aⁿ to bⁿ." },
      { question: "nC0 equals:", options: ["0", "1", "n", "n!"], correct: 1, explanation: "nC0 = 1." },
      { question: "The coefficient of a²b in (a + b)³ is:", options: ["1", "2", "3", "6"], correct: 2, explanation: "3C1 = 3." },
      { question: "(a − b)ⁿ differs from (a + b)ⁿ by:", options: ["all signs", "alternate signs", "no difference", "only the first term"], correct: 1, explanation: "Terms with odd powers of b get a negative sign." }
    ],
    refreshers: [
      { title: "Binomial Expansion Basics", content: "For a positive integer n:\n(a + b)ⁿ = nC0 aⁿ + nC1 aⁿ⁻¹b + nC2 aⁿ⁻²b² + … + nCn bⁿ.\n• There are n+1 terms.\n• Powers of a decrease from n to 0; powers of b increase from 0 to n.\n• Sum of powers in each term = n.\n• Coefficients are binomial coefficients nCr." },
      { title: "Binomial Coefficients and Symmetry", content: "• nC0 = nCn = 1.\n• nCr = nC(n−r).\n• nCr + nC(r−1) = (n+1)Cr.\n• nC0 + nC1 + … + nCn = 2ⁿ.\n• nC0 − nC1 + nC2 − … = 0 for n ≥ 1.\n• nC1 + nC3 + … = nC0 + nC2 + … = 2ⁿ⁻¹." },
      { title: "General Term and Middle Term", content: "The general term (r+1)-th term of (a + b)ⁿ is:\nT(r+1) = nCr · aⁿ⁻ʳ · bʳ.\n• Use it to find a specific term, e.g. term independent of x.\n• Middle term: if n is even, there is one middle term T(n/2 + 1); if n is odd, two middle terms T((n+1)/2) and T((n+3)/2).\n• For (1 + x)ⁿ: T(r+1) = nCr xʳ." }
    ]
  },
  understand: [
    { title: "Binomial Theorem for Positive Integral Index", content: "For n ∈ N:\n(a + b)ⁿ = Σ(r=0 to n) nCr aⁿ⁻ʳ bʳ\n= nC0 aⁿ + nC1 aⁿ⁻¹b + … + nCn bⁿ.\n• n+1 terms, degree n homogeneous polynomial.\n• Coefficients are binomial coefficients.\n• Symmetry: coefficients from ends are equal.\n• Example: (x + 2)⁴ = x⁴ + 8x³ + 24x² + 32x + 16." },
    { title: "General and Middle Terms", content: "General term: T(r+1) = nCr aⁿ⁻ʳ bʳ for r = 0, 1, …, n.\n• To find a term with specific power of x, set the exponent equal to the required value and solve for r.\n• Middle term: if n even → T(n/2 + 1); if n odd → two middle terms T((n+1)/2), T((n+3)/2).\n• 'Term independent of x' → exponent of x = 0.\n• 'Term containing xᵏ' → exponent of x = k." },
    { title: "Binomial Coefficients and Sums", content: "Placing a = b = 1: Σ nCr = 2ⁿ (total number of subsets).\n• Placing a = 1, b = −1: Σ (−1)ʳ nCr = 0 for n ≥ 1.\n• Splitting even/odd r: nC0 + nC2 + … = nC1 + nC3 + … = 2ⁿ⁻¹.\n• Using nCr = nC(n−r) to simplify symmetric sums.\n• These sums appear in counting, probability, and series problems." },
    { title: "Expansion of (a − b)ⁿ and Special Forms", content: "(a − b)ⁿ = Σ nCr aⁿ⁻ʳ (−b)ʳ — alternate signs.\n• (1 + x)ⁿ = Σ nCr xʳ.\n• (1 − x)ⁿ = Σ (−1)ʳ nCr xʳ.\n• General term of (1 + x)ⁿ is nCr xʳ.\n• Use these to compute coefficients quickly, e.g. coefficient of xᵏ in (1 + x)ⁿ is nCk." },
    { title: "Applications and Approximations", content: "• Compute large powers like (1.01)⁵ using (1 + 0.01)⁵.\n• Approximate (1 + x)ⁿ ≈ 1 + nx for small x.\n• Divisibility: e.g. 3^(2n+1) + 2^(n+2) divisible by 7.\n• Remainder problems using binomial expansion mod m.\n• Sum of coefficients = 2ⁿ; alternating sum = 0." }
  ],
  examples: [
    { title: "Example 1: Expand (x + 2)⁴", steps: ["(x + 2)⁴ = 4C0 x⁴ + 4C1 x³·2 + 4C2 x²·4 + 4C3 x·8 + 4C4·16", "= x⁴ + 8x³ + 24x² + 32x + 16."], answer: "x⁴ + 8x³ + 24x² + 32x + 16.", why: "Use binomial theorem with a = x, b = 2, n = 4." },
    { title: "Example 2: General term — coefficient of x⁵", steps: ["Find the coefficient of x⁵ in (1 + x)⁷.", "T(r+1) = 7Cr xʳ → r = 5.", "Coefficient = 7C5 = 21."], answer: "21.", why: "General term identifies r for the required power." },
    { title: "Example 3: Term independent of x", steps: ["Find the term independent of x in (x + 1/x)⁶.", "T(r+1) = 6Cr x^(6−r) · x^(−r) = 6Cr x^(6−2r).", "Set exponent 6 − 2r = 0 → r = 3.", "Term = 6C3 = 20."], answer: "20.", why: "Set the exponent of x to zero and solve for r." },
    { title: "Example 4: Middle term", steps: ["Find the middle term in (2x + 3)⁶.", "n = 6 (even) → middle term is T(6/2 + 1) = T4.", "T4 = 6C3 (2x)³ (3)³ = 20 · 8x³ · 27 = 4320x³."], answer: "4320x³.", why: "For even n, the middle term is T(n/2 + 1)." },
    { title: "Example 5: Sum of coefficients", steps: ["Find the sum of coefficients in (2x − 3)⁵.", "Put x = 1: (2 − 3)⁵ = (−1)⁵ = −1."], answer: "−1.", why: "Substituting x = 1 gives the sum of coefficients." },
    { title: "Example 6: Approximation", steps: ["Approximate (1.01)⁵ to 4 decimal places.", "(1 + 0.01)⁵ = 1 + 5(0.01) + 10(0.0001) + …", "≈ 1 + 0.05 + 0.001 + 0.00001… = 1.0510."], answer: "≈ 1.0510.", why: "Use binomial expansion and keep terms until negligible." }
  ],
  practice: [
    { question: "The number of terms in (a + b)⁸ is:", options: ["8", "9", "7", "16"], answer: 1, diagnosis: ["That's n.", "Correct! n+1 = 9 terms.", "That's n−1.", "That's 2n."], improveHint: "(a + b)ⁿ has n+1 terms." },
    { question: "6C2 equals:", options: ["12", "15", "20", "30"], answer: 1, diagnosis: ["That's 6×2.", "Correct! 6C2 = 15.", "That's 6C3.", "That's 6P2."], improveHint: "nCr = n!/(r!(n−r)!)." },
    { question: "The coefficient of x³ in (1 + x)⁵ is:", options: ["5", "10", "15", "20"], answer: 1, diagnosis: ["That's 5C1.", "Correct! 5C3 = 10.", "That's 6C2.", "That's 6C3."], improveHint: "Coefficient of xᵏ in (1+x)ⁿ is nCk." },
    { question: "The middle term of (a + b)⁴ is:", options: ["T2", "T3", "T4", "T5"], answer: 1, diagnosis: ["Not the middle.", "Correct! T(4/2+1) = T3.", "T4 is not middle.", "T5 is the last term."], improveHint: "For even n, middle term is T(n/2 + 1)." },
    { question: "The sum nC0 + nC1 + … + nCn equals:", options: ["2ⁿ", "2ⁿ⁻¹", "0", "n!"], answer: 0, diagnosis: ["Correct! Put a = b = 1.", "That's the even or odd sum.", "That's alternating sum.", "That's not a binomial sum."], improveHint: "Set a = b = 1 in (a + b)ⁿ." },
    { question: "The term independent of x in (x + 1/x)⁴ is:", options: ["4", "6", "8", "10"], answer: 1, diagnosis: ["That's 4C1.", "Correct! r = 2 → 4C2 = 6.", "Not 8.", "Not 10."], improveHint: "Set exponent 4 − 2r = 0 → r = 2." }
  ],
  revision: [
    "(a + b)ⁿ = Σ nCr aⁿ⁻ʳ bʳ has n+1 terms.",
    "General term: T(r+1) = nCr aⁿ⁻ʳ bʳ.",
    "Middle term: n even → T(n/2+1); n odd → two middle terms.",
    "Coefficient of xᵏ in (1 + x)ⁿ is nCk.",
    "Σ nCr = 2ⁿ; alternating sum = 0 for n ≥ 1.",
    "Even-index sum = odd-index sum = 2ⁿ⁻¹.",
    "(a − b)ⁿ has alternating signs.",
    "Term independent of x: set exponent of x to 0."
  ]
};
