window.class11MathsCh4 = {
  chapter: "Principle of Mathematical Induction",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Principle of Mathematical Induction, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The sum of the first n natural numbers is:", options: ["n(n+1)/2", "n²", "n(n−1)/2", "n(n+1)"], correct: 0, explanation: "1 + 2 + … + n = n(n+1)/2." },
      { question: "If a statement is true for n = 1 and true for n = k+1 whenever true for n = k, then it is true for:", options: ["only n = 1", "all natural numbers", "only even n", "no n"], correct: 1, explanation: "This is the principle of mathematical induction." },
      { question: "1 + 3 + 5 + … + (2n − 1) equals:", options: ["n²", "2n²", "n(n+1)", "n(n−1)"], correct: 0, explanation: "Sum of first n odd numbers = n²." },
      { question: "For n = 1, the value of n(n+1)/2 is:", options: ["0", "1", "2", "3"], correct: 1, explanation: "1(1+1)/2 = 1." },
      { question: "2ⁿ > n is true for:", options: ["only n = 1", "all natural numbers n ≥ 1", "only even n", "no n"], correct: 1, explanation: "2ⁿ > n holds for every natural number n." }
    ],
    refreshers: [
      { title: "What is Mathematical Induction?", content: "Mathematical induction is a method to prove statements P(n) for all natural numbers n.\n• Step 1 (Base case): prove P(1) is true.\n• Step 2 (Inductive step): assume P(k) is true for some k ∈ N, prove P(k+1) is true.\n• Conclusion: by PMI, P(n) is true for all n ∈ N.\n• It is like dominoes: first falls, and each falling knocks the next." },
      { title: "Standard Sum Formulas", content: "1 + 2 + … + n = n(n+1)/2.\n• 1² + 2² + … + n² = n(n+1)(2n+1)/6.\n• 1³ + 2³ + … + n³ = [n(n+1)/2]².\n• 1 + 3 + 5 + … + (2n − 1) = n².\n• These are proved by induction and used as building blocks." },
      { title: "Divisibility and Inequality Statements", content: "Induction also proves divisibility: e.g. \"n³ − n is divisible by 6\".\n• Assume true for k, then show true for k+1 by factoring.\n• Inequalities: e.g. 2ⁿ > n. Base case n = 1; inductive step: 2^(k+1) = 2·2^k > 2k ≥ k+1 for k ≥ 1.\n• Always verify the base case — it is essential." }
    ]
  },
  understand: [
    { title: "The Principle of Mathematical Induction", content: "Let P(n) be a statement about natural numbers n.\n• If P(1) is true, and P(k) true ⇒ P(k+1) true for all k ∈ N, then P(n) is true for all n ∈ N.\n• Base case (P(1)) anchors the chain.\n• Inductive hypothesis: assume P(k) true.\n• Inductive step: prove P(k+1) true using the hypothesis.\n• Both steps are necessary — missing base or step breaks the proof." },
    { title: "Proving Summation Formulas", content: "To prove a sum formula by induction:\n• Base case: verify the formula for n = 1.\n• Inductive step: assume the formula holds for n = k; add the (k+1)-th term and simplify to get the formula for n = k+1.\n• Example: 1 + 2 + … + n = n(n+1)/2. Assume for k; then sum to k+1 = k(k+1)/2 + (k+1) = (k+1)(k+2)/2.\n• Similarly for sums of squares, cubes, odd numbers." },
    { title: "Divisibility Proofs", content: "To prove \"aⁿ − bⁿ is divisible by a − b\" or \"n³ − n is divisible by 6\":\n• Base case: check n = 1.\n• Assume true for k, express for k+1 and factor out the divisible part.\n• Example: n³ − n = n(n−1)(n+1) — product of three consecutive integers, always divisible by 6.\n• Inductive step shows the property passes from k to k+1." },
    { title: "Inequality Proofs", content: "Induction proves inequalities like 2ⁿ > n for all n ≥ 1.\n• Base case n = 1: 2 > 1 ✓.\n• Assume 2^k > k; then 2^(k+1) = 2·2^k > 2k ≥ k+1 for k ≥ 1.\n• Hence 2^(k+1) > k+1.\n• For stronger inequalities, combine with known facts like k ≥ 1 ⇒ 2k ≥ k+1." },
    { title: "Common Pitfalls", content: "• Forgetting the base case makes the proof incomplete.\n• The inductive step must use the assumption P(k) — not just prove P(k+1) independently.\n• The statement must be for all n ≥ n₀; adjust the base case accordingly (e.g. n ≥ 2).\n• Verify algebra carefully when simplifying sums.\n• Write \"By PMI, P(n) is true for all n ∈ N\" to close the proof." }
  ],
  examples: [
    { title: "Example 1: Sum of first n natural numbers", steps: ["Prove 1 + 2 + … + n = n(n+1)/2.", "Base: n = 1 → LHS = 1, RHS = 1(2)/2 = 1 ✓.", "Assume for k: 1+…+k = k(k+1)/2. Then 1+…+k+(k+1) = k(k+1)/2 + (k+1) = (k+1)(k+2)/2 ✓."], answer: "Proved by induction.", why: "Base case holds and the inductive step passes from k to k+1." },
    { title: "Example 2: Sum of odd numbers", steps: ["Prove 1 + 3 + … + (2n − 1) = n².", "Base: n = 1 → 1 = 1² ✓.", "Assume for k: sum = k². Add (2k+1): k² + 2k + 1 = (k+1)² ✓."], answer: "Proved by induction.", why: "Adding the next odd number completes the square." },
    { title: "Example 3: Divisibility by 3", steps: ["Prove 2^(2n) − 1 is divisible by 3 for all n ∈ N.", "Base: n = 1 → 4 − 1 = 3, divisible by 3 ✓.", "Assume 2^(2k) − 1 = 3m. Then 2^(2(k+1)) − 1 = 4·2^(2k) − 1 = 4(3m + 1) − 1 = 12m + 3 = 3(4m + 1) ✓."], answer: "Proved: divisible by 3 for all n.", why: "Factor out 3 after substituting the inductive hypothesis." },
    { title: "Example 4: Inequality 2ⁿ > n", steps: ["Prove 2ⁿ > n for all n ≥ 1.", "Base: n = 1 → 2 > 1 ✓.", "Assume 2^k > k. Then 2^(k+1) = 2·2^k > 2k ≥ k+1 (since k ≥ 1) ✓."], answer: "Proved by induction.", why: "Use 2k ≥ k+1 for k ≥ 1 to close the inequality." },
    { title: "Example 5: Sum of squares", steps: ["Prove 1² + 2² + … + n² = n(n+1)(2n+1)/6.", "Base: n = 1 → 1 = 1·2·3/6 = 1 ✓.", "Assume for k; add (k+1)²: k(k+1)(2k+1)/6 + (k+1)² = (k+1)(k+2)(2k+3)/6 ✓."], answer: "Proved by induction.", why: "Factor (k+1) and simplify to the formula for k+1." },
    { title: "Example 6: Divisibility by 6", steps: ["Prove n³ − n is divisible by 6 for all n ∈ N.", "Base: n = 1 → 0, divisible by 6 ✓.", "n³ − n = n(n−1)(n+1): product of three consecutive integers → divisible by 2 and 3 → divisible by 6."], answer: "Proved.", why: "Among three consecutive integers, one is even and one is a multiple of 3." }
  ],
  practice: [
    { question: "In mathematical induction, the first step is to prove the statement for:", options: ["n = k", "n = 1", "n = k+1", "n = 0 only"], answer: 1, diagnosis: ["k is the inductive hypothesis.", "Correct! Base case is n = 1.", "That's the inductive step.", "Base case is n = 1 for N."], improveHint: "Always start by verifying P(1)." },
    { question: "1 + 2 + 3 + … + n equals:", options: ["n(n+1)/2", "n²", "n(n−1)/2", "n(n+1)"], answer: 0, diagnosis: ["Correct! Standard sum formula.", "That's sum of odd numbers.", "That's sum of 1 to n−1.", "Missing division by 2."], improveHint: "Sum of first n natural numbers = n(n+1)/2." },
    { question: "1 + 3 + 5 + … + (2n − 1) equals:", options: ["n²", "n(n+1)/2", "2n²", "n(n+1)"], answer: 0, diagnosis: ["Correct! Sum of first n odd numbers.", "That's sum of natural numbers.", "That's double n².", "That's 2 × sum of n."], improveHint: "Sum of first n odd numbers = n²." },
    { question: "If P(k) is assumed true to prove P(k+1), this assumption is called:", options: ["base case", "inductive hypothesis", "contrapositive", "counterexample"], answer: 1, diagnosis: ["Base case is P(1).", "Correct! It is the inductive hypothesis.", "Contrapositive is a proof technique.", "Counterexample disproves."], improveHint: "The assumption P(k) is the inductive hypothesis." },
    { question: "2ⁿ > n is true for:", options: ["only n = 1", "all n ∈ N", "only even n", "no n"], answer: 1, diagnosis: ["Also true for n = 2, 3, …", "Correct! True for all natural numbers.", "Also true for odd n.", "It is true for many n."], improveHint: "Verify base and induct: 2^(k+1) = 2·2^k > 2k ≥ k+1." },
    { question: "The sum 1² + 2² + … + n² equals:", options: ["n(n+1)(2n+1)/6", "n(n+1)/2", "[n(n+1)/2]²", "n²(n+1)²/4"], answer: 0, diagnosis: ["Correct! Standard formula.", "That's sum of n.", "That's sum of cubes.", "Also sum of cubes form."], improveHint: "Sum of squares = n(n+1)(2n+1)/6." }
  ],
  revision: [
    "PMI: P(1) true + (P(k) ⇒ P(k+1)) ⇒ P(n) true for all n ∈ N.",
    "Base case n = 1 must be verified.",
    "Inductive hypothesis: assume P(k) true; prove P(k+1).",
    "1 + 2 + … + n = n(n+1)/2.",
    "1 + 3 + … + (2n − 1) = n².",
    "1² + … + n² = n(n+1)(2n+1)/6; 1³ + … + n³ = [n(n+1)/2]².",
    "Divisibility: use inductive hypothesis to factor out the divisor in P(k+1).",
    "Inequalities: 2ⁿ > n for all n ≥ 1."
  ]
};
