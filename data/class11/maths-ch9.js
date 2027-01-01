window.class11MathsCh9 = {
  chapter: "Sequences and Series",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Sequences and Series, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The next term of the sequence 2, 4, 6, 8, … is:", options: ["9", "10", "12", "16"], correct: 1, explanation: "Common difference is 2 → next term is 10." },
      { question: "The nth term of an arithmetic progression with first term a and common difference d is:", options: ["a + (n−1)d", "a + nd", "a·dⁿ", "an + d"], correct: 0, explanation: "aₙ = a + (n−1)d." },
      { question: "The sum of the first n natural numbers is:", options: ["n(n+1)/2", "n²", "n(n−1)/2", "n(n+1)"], correct: 0, explanation: "1 + 2 + … + n = n(n+1)/2." },
      { question: "In a geometric progression, each term is obtained by:", options: ["adding a constant", "multiplying by a constant", "squaring the previous", "subtracting a constant"], correct: 1, explanation: "GP has a constant ratio between consecutive terms." },
      { question: "The sum of an infinite GP with |r| < 1 is:", options: ["a/(1−r)", "a(1−rⁿ)/(1−r)", "a/(1+r)", "ar/(1−r)"], correct: 0, explanation: "S∞ = a/(1−r) for |r| < 1." }
    ],
    refreshers: [
      { title: "Sequences and Series Basics", content: "A sequence is an ordered list of numbers following a rule: a₁, a₂, a₃, …\n• A series is the sum of the terms of a sequence.\n• A sequence can be finite or infinite.\n• The nth term is denoted aₙ.\n• Example: 1, 4, 9, 16, … has aₙ = n².\n• Sequences may be defined by a formula or a recurrence relation." },
      { title: "Arithmetic Progression (AP)", content: "An AP has a constant common difference d: a, a+d, a+2d, …\n• nth term: aₙ = a + (n−1)d.\n• Sum of first n terms: Sₙ = n/2 [2a + (n−1)d] = n/2 (a + l), where l is the last term.\n• If a, b, c are in AP, then 2b = a + c.\n• Arithmetic mean of a and b is (a+b)/2." },
      { title: "Geometric Progression (GP)", content: "A GP has a constant common ratio r: a, ar, ar², …\n• nth term: aₙ = arⁿ⁻¹.\n• Sum of first n terms: Sₙ = a(1−rⁿ)/(1−r) for r ≠ 1; Sₙ = na for r = 1.\n• Sum to infinity (|r| < 1): S∞ = a/(1−r).\n• Geometric mean of a and b is √(ab).\n• If a, b, c are in GP, then b² = ac." }
    ]
  },
  understand: [
    { title: "Sequences and Series", content: "A sequence is a function whose domain is N or a subset of N: a₁, a₂, …\n• A series is the sum of the terms of a sequence.\n• Finite sequence: has a last term; infinite sequence: continues indefinitely.\n• The nth term is aₙ; the sum of the first n terms is Sₙ.\n• Relation: aₙ = Sₙ − Sₙ₋₁.\n• Example: sequence 2, 4, 6, … has aₙ = 2n and series 2+4+6+… ." },
    { title: "Arithmetic Progression (AP)", content: "An AP is a sequence with constant common difference d = aₙ₊₁ − aₙ.\n• General form: a, a+d, a+2d, …\n• nth term: aₙ = a + (n−1)d.\n• Sum of first n terms: Sₙ = n/2 [2a + (n−1)d] = n/2 (a + l).\n• Number of terms: n = (l − a)/d + 1.\n• If a, b, c are in AP: 2b = a + c; AM of a and b = (a+b)/2.\n• Insert n arithmetic means between a and b: total n+2 terms in AP." },
    { title: "Geometric Progression (GP)", content: "A GP has constant common ratio r = aₙ₊₁/aₙ, r ≠ 0.\n• General form: a, ar, ar², …\n• nth term: aₙ = arⁿ⁻¹.\n• Sum of first n terms: Sₙ = a(1−rⁿ)/(1−r) for r ≠ 1; Sₙ = na for r = 1.\n• Sum to infinity: S∞ = a/(1−r) for |r| < 1.\n• If a, b, c are in GP: b² = ac; GM of a and b = √(ab).\n• Insert n geometric means between a and b: r = (b/a)^(1/(n+1))." },
    { title: "Relationship Between AP and GP", content: "If terms are in GP, their logarithms are in AP (for positive terms).\n• AM ≥ GM for positive numbers; equality iff numbers are equal.\n• For positive a, b: (a+b)/2 ≥ √(ab).\n• Useful for proving inequalities and finding extremum values.\n• Example: AM of 4 and 9 is 6.5; GM is 6 → AM > GM." },
    { title: "Sum of Special Series", content: "Σn = n(n+1)/2.\n• Σn² = n(n+1)(2n+1)/6.\n• Σn³ = [n(n+1)/2]².\n• These are derived using the method of differences.\n• Used to find sums of series like Σ(2n+1), Σ(3n²−2n), etc.\n• Method of differences: express general term as difference of two terms and telescope." }
  ],
  examples: [
    { title: "Example 1: nth term of an AP", steps: ["Find the 15th term of the AP 3, 7, 11, …", "a = 3, d = 4, n = 15.", "a₁₅ = a + 14d = 3 + 56 = 59."], answer: "a₁₅ = 59.", why: "Use aₙ = a + (n−1)d." },
    { title: "Example 2: Sum of an AP", steps: ["Find the sum of the first 20 terms of 5, 8, 11, …", "a = 5, d = 3, n = 20.", "S₂₀ = 20/2 [2(5) + 19(3)] = 10(10 + 57) = 670."], answer: "S₂₀ = 670.", why: "Use Sₙ = n/2[2a + (n−1)d]." },
    { title: "Example 3: nth term of a GP", steps: ["Find the 6th term of the GP 2, 6, 18, …", "a = 2, r = 3, n = 6.", "a₆ = 2·3⁵ = 2·243 = 486."], answer: "a₆ = 486.", why: "Use aₙ = arⁿ⁻¹." },
    { title: "Example 4: Sum of a finite GP", steps: ["Find the sum of the first 5 terms of 1, 2, 4, 8, …", "a = 1, r = 2, n = 5.", "S₅ = 1(2⁵ − 1)/(2 − 1) = 31."], answer: "S₅ = 31.", why: "Use Sₙ = a(rⁿ − 1)/(r − 1) for r > 1." },
    { title: "Example 5: Infinite GP", steps: ["Find the sum of the infinite GP 8, 4, 2, 1, …", "a = 8, r = 1/2, |r| < 1.", "S∞ = 8/(1 − 1/2) = 16."], answer: "S∞ = 16.", why: "Use S∞ = a/(1−r) when |r| < 1." },
    { title: "Example 6: Arithmetic mean", steps: ["Insert 3 arithmetic means between 2 and 14.", "Total 5 terms: a = 2, a₅ = 14.", "a₅ = a + 4d → 14 = 2 + 4d → d = 3.", "Means: 5, 8, 11."], answer: "The three AMs are 5, 8, 11.", why: "The inserted means and endpoints form an AP." }
  ],
  practice: [
    { question: "The 10th term of the AP 2, 5, 8, … is:", options: ["29", "30", "32", "26"], answer: 0, diagnosis: ["Correct! a + 9d = 2 + 27 = 29.", "Off by one.", "That's 2 + 10×3.", "Check the formula."], improveHint: "aₙ = a + (n−1)d." },
    { question: "The sum of the first 10 natural numbers is:", options: ["45", "55", "50", "100"], answer: 1, diagnosis: ["That's sum of 1 to 9.", "Correct! 10·11/2 = 55.", "Off by 5.", "That's 10²."], improveHint: "Sum of first n naturals = n(n+1)/2." },
    { question: "In the GP 3, 9, 27, …, the common ratio is:", options: ["3", "6", "9", "27"], answer: 0, diagnosis: ["Correct! 9/3 = 3.", "That's the difference.", "That's a term.", "That's the 3rd term."], improveHint: "r = aₙ₊₁/aₙ." },
    { question: "If a, b, c are in AP, then:", options: ["b² = ac", "2b = a + c", "b = a + c", "ab = c"], answer: 1, diagnosis: ["That's GP condition.", "Correct! Middle term × 2 = sum of endpoints.", "Missing 2.", "Not a standard condition."], improveHint: "AP: b − a = c − b → 2b = a + c." },
    { question: "The sum of the infinite GP with a = 6, r = 1/3 is:", options: ["9", "6", "12", "18"], answer: 0, diagnosis: ["Correct! 6/(1 − 1/3) = 9.", "That's a.", "Check formula.", "Off by a factor."], improveHint: "S∞ = a/(1−r) for |r| < 1." },
    { question: "Σn² for n = 1 to 4 equals:", options: ["30", "20", "16", "10"], answer: 0, diagnosis: ["Correct! 1+4+9+16 = 30.", "Not correct.", "That's 4².", "Not correct."], improveHint: "Σn² = n(n+1)(2n+1)/6." }
  ],
  revision: [
    "Sequence: ordered list; series: sum of terms. aₙ = Sₙ − Sₙ₋₁.",
    "AP: aₙ = a + (n−1)d; Sₙ = n/2[2a + (n−1)d].",
    "If a, b, c in AP: 2b = a + c; AM = (a+b)/2.",
    "GP: aₙ = arⁿ⁻¹; Sₙ = a(1−rⁿ)/(1−r) (r ≠ 1); S∞ = a/(1−r) for |r| < 1.",
    "If a, b, c in GP: b² = ac; GM = √(ab).",
    "AM ≥ GM for positive numbers; equality iff equal.",
    "Σn = n(n+1)/2; Σn² = n(n+1)(2n+1)/6; Σn³ = [n(n+1)/2]².",
    "Method of differences: aₙ = f(n) − f(n−1) telescopes the sum."
  ]
};
