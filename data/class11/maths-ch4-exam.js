window.class11MathsCh4Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "Mathematical induction is used to prove statements for:", options: ["real numbers", "natural numbers", "integers only", "complex numbers"], correct: 1, explanation: "PMI proves statements P(n) for all natural numbers n." },
    { question: "1 + 2 + … + n = n(n+1)/2. For n = 3, the value is:", options: ["3", "6", "9", "12"], correct: 1, explanation: "3·4/2 = 6." },
    { question: "In induction, after proving P(1), we assume:", options: ["P(k+1) is true", "P(k) is true for some k", "P(n) is false", "P(1) is false"], correct: 1, explanation: "We assume P(k) true (inductive hypothesis) and prove P(k+1)." },
    { question: "The sum of the first n odd natural numbers is:", options: ["n²", "n(n+1)/2", "2n", "n(n+1)"], correct: 0, explanation: "1 + 3 + … + (2n−1) = n²." },
    { question: "2ⁿ > n for n = 4 gives:", options: ["16 > 4", "8 > 4", "4 > 4", "2 > 4"], correct: 0, explanation: "2⁴ = 16 > 4." },
    { question: "n³ − n is always divisible by:", options: ["2", "3", "6", "9"], correct: 2, explanation: "Product of three consecutive integers is divisible by 6." },
    { question: "1² + 2² + … + n² for n = 2 is:", options: ["4", "5", "6", "10"], correct: 1, explanation: "1 + 4 = 5; formula 2·3·5/6 = 5." },
    { question: "The principle of mathematical induction has:", options: ["one step", "two steps", "three steps", "no steps"], correct: 1, explanation: "Base case + inductive step." }
  ],
  assertionReason: [
    { assertion: "Mathematical induction proves statements for all natural numbers.", reason: "It uses a base case and an inductive step that passes truth from k to k+1.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "PMI's two steps establish truth for all n ∈ N." },
    { assertion: "The sum 1 + 3 + 5 + … + (2n − 1) = n².", reason: "Adding the next odd number 2k+1 to k² gives k² + 2k + 1 = (k+1)².", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "The inductive step completes the square, proving the formula." },
    { assertion: "2ⁿ > n for all natural n.", reason: "For n = 1, 2 > 1, and if 2^k > k then 2^(k+1) = 2·2^k > 2k ≥ k+1.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Base and inductive step together prove the inequality." }
  ],
  shortAnswers: [
    { question: "State the principle of mathematical induction.", answer: "If P(1) is true and P(k) true implies P(k+1) true for all k ∈ N, then P(n) is true for all n ∈ N." },
    { question: "What is the inductive hypothesis?", answer: "The assumption that P(k) is true for some arbitrary natural number k, used to prove P(k+1)." },
    { question: "Write the formula for 1² + 2² + … + n².", answer: "n(n+1)(2n+1)/6." }
  ],
  longAnswers: [
    { question: "Prove by induction that 1 + 2 + … + n = n(n+1)/2.", answer: "Base case: n = 1 → LHS = 1, RHS = 1(2)/2 = 1 ✓.\nInductive hypothesis: assume 1 + 2 + … + k = k(k+1)/2 for some k ∈ N.\nInductive step: 1 + 2 + … + k + (k+1) = k(k+1)/2 + (k+1) = (k+1)(k/2 + 1) = (k+1)(k+2)/2.\nThis is the formula for n = k+1. Hence by PMI the statement holds for all n ∈ N.", markingPoints: ["Verifies base case n = 1", "States inductive hypothesis for k", "Adds (k+1) and simplifies", "Concludes by PMI"] },
    { question: "Prove that 2^(2n) − 1 is divisible by 3 for all n ∈ N.", answer: "Base: n = 1 → 2² − 1 = 3, divisible by 3 ✓.\nAssume 2^(2k) − 1 = 3m for some integer m.\nThen 2^(2(k+1)) − 1 = 4·2^(2k) − 1 = 4(3m + 1) − 1 = 12m + 4 − 1 = 12m + 3 = 3(4m + 1), divisible by 3.\nBy PMI, true for all n ∈ N.", markingPoints: ["Base case n = 1", "Writes inductive hypothesis as 3m", "Expresses 2^(2(k+1)) in terms of 2^(2k)", "Factors out 3"] }
  ]
};
