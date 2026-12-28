window.class10MathsCh1 = {
  chapter: "Real Numbers",
  tagline: "Maths Without Fear — from not understanding to solving independently",
  startFromZero: {
    intro: "Before starting Real Numbers, let's make sure your basics are strong. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "Which of these is a prime number?", options: ["4", "6", "7", "9"], correct: 2, explanation: "7 has only two factors: 1 and 7." },
      { question: "HCF of 12 and 18 is:", options: ["2", "3", "6", "12"], correct: 2, explanation: "12 factors: 1,2,3,4,6,12; 18: 1,2,3,6,9,18 → common greatest = 6." },
      { question: "LCM of 4 and 6 is:", options: ["6", "8", "12", "24"], correct: 2, explanation: "Multiples of 4: 4,8,12...; of 6: 6,12... → smallest common = 12." },
      { question: "What is 2 × 3 × 5?", options: ["10", "20", "30", "60"], correct: 2, explanation: "2×3=6, 6×5=30." },
      { question: "Is √2 a rational number?", options: ["Yes", "No", "Sometimes", "Only if 2 is even"], correct: 1, explanation: "√2 cannot be written as p/q → irrational." }
    ],
    refreshers: [
      { title: "Prime Numbers", content: "A prime number has exactly two factors: 1 and itself.\n• Examples: 2, 3, 5, 7, 11, 13...\n• 1 is NOT prime (only one factor).\n• 2 is the only even prime." },
      { title: "HCF (Highest Common Factor)", content: "HCF is the largest number that divides all given numbers exactly.\n• Example: HCF of 12 and 18.\n• Factors of 12: 1, 2, 3, 4, 6, 12.\n• Factors of 18: 1, 2, 3, 6, 9, 18.\n• Common factors: 1, 2, 3, 6 → highest = 6." },
      { title: "LCM (Lowest Common Multiple)", content: "LCM is the smallest number that is a multiple of all given numbers.\n• Example: LCM of 4 and 6.\n• Multiples of 4: 4, 8, 12, 16...\n• Multiples of 6: 6, 12, 18...\n• Smallest common = 12." },
      { title: "Prime Factorisation", content: "Write a number as a product of primes.\n• Example: 24 = 2 × 2 × 2 × 3 = 2³ × 3.\n• Helps find HCF and LCM quickly." }
    ]
  },
  understand: [
    { title: "What is a Real Number?", content: "Real numbers include all rational and irrational numbers.\n• Rational: p/q where p, q integers, q ≠ 0 (e.g. 1/2, 3, 0, -5).\n• Irrational: cannot be written as p/q (e.g. √2, √3, π).\n• Real numbers = Rational + Irrational." },
    { title: "Euclid's Division Lemma", content: "For any two positive integers a and b, there exist unique integers q and r such that:\nFormula: a = bq + r, where 0 ≤ r < b.\n• a = dividend, b = divisor, q = quotient, r = remainder.\n• Why it matters: helps find HCF of large numbers step by step." },
    { title: "Fundamental Theorem of Arithmetic", content: "Every composite number can be expressed as a product of primes uniquely (order doesn't matter).\n• Example: 12 = 2 × 2 × 3 = 2² × 3.\n• Example: 30 = 2 × 3 × 5.\n• This unique factorisation helps find HCF and LCM easily." },
    { title: "HCF and LCM Relation", content: "For any two positive integers a and b:\nFormula: HCF(a, b) × LCM(a, b) = a × b.\n• Why it works: both a and b are made of same prime factors, just grouped differently.\n• Use this to find LCM when HCF is known, or vice versa." },
    { title: "Irrational Numbers", content: "Numbers that cannot be written as p/q (q ≠ 0).\n• Examples: √2, √3, √5, π.\n• Proof that √2 is irrational: assume √2 = p/q in lowest terms → leads to contradiction (p and q both even).\n• Decimal expansion: non-terminating, non-repeating." },
    { title: "Decimal Expansions", content: "Rational numbers have either:\n• Terminating decimal (e.g. 1/2 = 0.5, 1/4 = 0.25).\n• Non-terminating repeating decimal (e.g. 1/3 = 0.333...).\n• A rational p/q (lowest terms) has terminating decimal only if q's prime factors are only 2s and 5s.\n• Irrational numbers have non-terminating non-repeating decimals." }
  ],
  examples: [
    { title: "Example 1: Find HCF of 135 and 225 using Euclid's Lemma", steps: ["Step 1: Write 225 = 135 × 1 + 90.", "Step 2: Now 135 = 90 × 1 + 45.", "Step 3: Now 90 = 45 × 2 + 0.", "Step 4: Remainder is 0, so HCF = 45."], answer: "HCF(135, 225) = 45.", why: "We keep replacing the larger number by the remainder until remainder becomes 0. The last divisor is the HCF." },
    { title: "Example 2: Find HCF and LCM of 6 and 20 by prime factorisation", steps: ["Step 1: 6 = 2 × 3.", "Step 2: 20 = 2 × 2 × 5 = 2² × 5.", "Step 3: HCF = product of common primes = 2.", "Step 4: LCM = product of highest powers = 2² × 3 × 5 = 60.", "Step 5: Verify: HCF × LCM = 2 × 60 = 120 = 6 × 20."], answer: "HCF = 2, LCM = 60. Verified by HCF × LCM = product.", why: "HCF takes only common prime factors with smallest power; LCM takes all primes with highest power." },
    { title: "Example 3: Prove √2 is irrational", steps: ["Step 1: Assume √2 = p/q (in lowest terms, p and q coprime).", "Step 2: Square both sides: 2 = p²/q² → p² = 2q².", "Step 3: So 2 divides p² → 2 divides p. Let p = 2k.", "Step 4: Substitute: 4k² = 2q² → q² = 2k² → 2 divides q.", "Step 5: p and q both divisible by 2 → contradict lowest terms."], answer: "Contradiction → √2 is irrational.", why: "Proof by contradiction: assume opposite and show it leads to impossibility." },
    { title: "Example 4: Check if 13/3125 has terminating decimal", steps: ["Step 1: Factor denominator 3125.", "Step 2: 3125 = 5^5.", "Step 3: Denominator has only 5 as prime factor.", "Step 4: So decimal is terminating."], answer: "Yes, 13/3125 has a terminating decimal expansion.", why: "A rational number p/q (lowest terms) has terminating decimal only if q's prime factors are only 2 and/or 5." },
    { title: "Example 5: Find HCF of 96 and 404 and use it to find LCM", steps: ["Step 1: Euclid: 404 = 96 × 4 + 20.", "Step 2: 96 = 20 × 4 + 16.", "Step 3: 20 = 16 × 1 + 4; 16 = 4 × 4 + 0.", "Step 4: HCF = 4.", "Step 5: LCM = (96 × 404) / 4 = 9696."], answer: "HCF = 4, LCM = 9696.", why: "Use formula HCF × LCM = a × b → LCM = (a×b)/HCF." }
  ],
  practice: [
    { question: "The HCF of 18 and 24 is:", options: ["2", "4", "6", "12"], answer: 2, diagnosis: { "0": "2 divides both but 6 is larger common divisor.", "1": "4 divides 24 but not 18.", "3": "12 divides 24 but not 18." }, hints: ["List factors of 18 and 24.", "Find common factors.", "Pick the largest."], improveHint: "HCF = largest number that divides both exactly.", mistakeType: "concept" },
    { question: "The LCM of 12 and 18 is:", options: ["18", "24", "36", "72"], answer: 2, diagnosis: { "0": "18 is a multiple of 12? No.", "1": "24 not divisible by 18.", "3": "72 is common multiple but not smallest." }, hints: ["List multiples of 12 and 18.", "Find smallest common.", "Or use prime factorisation."], improveHint: "LCM = smallest common multiple.", mistakeType: "concept" },
    { question: "HCF(24, 36) × LCM(24, 36) equals:", options: ["60", "120", "864", "720"], answer: 2, diagnosis: { "0": "60 is sum not product.", "1": "120 not product.", "3": "720 is LCM alone." }, hints: ["Use HCF × LCM = a × b.", "Compute 24 × 36."], improveHint: "HCF × LCM = product of the two numbers.", mistakeType: "formula" },
    { question: "Which of these is irrational?", options: ["0.5", "√9", "√7", "3/4"], answer: 2, diagnosis: { "0": "0.5 = 1/2 is rational.", "1": "√9 = 3, rational.", "3": "3/4 is rational." }, hints: ["Check if it can be written as p/q.", "√9 = 3."], improveHint: "Irrational numbers are non-terminating non-repeating.", mistakeType: "concept" },
    { question: "Euclid's division lemma states a = bq + r where:", options: ["0 ≤ r < b", "r > b", "r = b", "r can be negative"], answer: 0, diagnosis: { "1": "Remainder must be less than divisor.", "2": "If r = b, division continues.", "3": "Remainder is never negative." }, hints: ["Think about what remainder can be.", "After dividing by b, remainder is between 0 and b-1."], improveHint: "0 ≤ r < b is the key condition.", mistakeType: "concept" },
    { question: "The decimal expansion of 7/8 is:", options: ["Terminating", "Non-terminating repeating", "Non-terminating non-repeating", "Zero"], answer: 0, diagnosis: { "1": "Repeating happens when denominator has primes other than 2 and 5.", "2": "Non-repeating is irrational.", "3": "7/8 ≠ 0." }, hints: ["Factor denominator 8 = 2³.", "Only 2 as prime → terminating."], improveHint: "If q has only 2s and 5s, decimal terminates.", mistakeType: "concept" }
  ],
  revision: [
    "Real numbers = rational + irrational.",
    "Euclid's lemma: a = bq + r, 0 ≤ r < b.",
    "Fundamental theorem: every composite number = unique product of primes.",
    "HCF × LCM = a × b for two numbers.",
    "√2, √3, √5 are irrational (non-terminating non-repeating).",
    "p/q terminates if q has only 2 and 5 as prime factors.",
    "HCF: common primes with smallest power; LCM: all primes with highest power.",
    "Proof of irrationality uses contradiction method."
  ]
};
