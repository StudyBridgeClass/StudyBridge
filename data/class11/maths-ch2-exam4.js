window.class11MathsCh2Exam4 = {
  shortAnswers: [
    { question: "What is a relation? Give an example.", answer: "A relation R from A to B is any subset of A × B. Example: A = {1,2}, B = {3,4}, R = {(1,3),(2,4)}." },
    { question: "Define a function and state when two functions are equal.", answer: "A function f : A → B assigns exactly one element of B to each element of A. Two functions f and g are equal if they have the same domain, same codomain, and f(x) = g(x) for every x in the domain." },
    { question: "What is the modulus function? Give its domain and range.", answer: "f(x) = |x| = x if x ≥ 0 and −x if x < 0. Domain = R, range = [0, ∞)." }
  ],
  longAnswers: [
    { question: "Find the domain and range of f(x) = 1/(x² − 9).", answer: "Domain: x² − 9 ≠ 0 → x ≠ 3 and x ≠ −3, so domain = R − {−3, 3}.\nRange: let y = 1/(x² − 9). Then x² = 9 + 1/y. For real x, x² ≥ 0 → 9 + 1/y ≥ 0.\n• If y > 0: 9 + 1/y > 0 always holds.\n• If y < 0: 9 + 1/y ≥ 0 → 1/y ≥ −9 → y ≤ −1/9 (since y < 0 flips the inequality).\nSo range = (−∞, −1/9] ∪ (0, ∞).", markingPoints: ["Excludes x = ±3 from domain", "Rearranges y = 1/(x² − 9) to x² = 9 + 1/y", "Requires x² ≥ 0", "Solves inequality for y < 0 → y ≤ −1/9 and combines with y > 0"] }
  ]
};
