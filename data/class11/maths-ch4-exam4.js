window.class11MathsCh4Exam4 = {
  shortAnswers: [
    { question: "What is mathematical induction?", answer: "A method to prove statements P(n) for all natural numbers by verifying a base case P(1) and showing P(k) ⇒ P(k+1)." },
    { question: "Write the formula for 1 + 3 + 5 + … + (2n − 1).", answer: "n²." },
    { question: "Why is the base case necessary in induction?", answer: "Because the inductive step only transfers truth from k to k+1; without a true starting point (P(1)), no statement is established." }
  ],
  longAnswers: [
    { question: "Prove by induction that 1² + 2² + … + n² = n(n+1)(2n+1)/6.", answer: "Base case n = 1: LHS = 1² = 1; RHS = 1·2·3/6 = 1 ✓.\nAssume 1² + … + k² = k(k+1)(2k+1)/6.\nThen 1² + … + k² + (k+1)² = k(k+1)(2k+1)/6 + (k+1)²\n= (k+1)[k(2k+1) + 6(k+1)]/6\n= (k+1)(2k² + k + 6k + 6)/6\n= (k+1)(2k² + 7k + 6)/6\n= (k+1)(k+2)(2k+3)/6,\nwhich is the formula for n = k+1. By PMI, true for all n ∈ N.", markingPoints: ["Verifies n = 1 base case", "Assumes formula for k", "Adds (k+1)² and factors", "Simplifies to formula for k+1"] }
  ]
};
