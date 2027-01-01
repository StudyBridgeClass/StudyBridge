window.class11MathsCh7Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "If 8Pr = 8P3, then r equals:", options: ["2", "3", "4", "5"], correct: 1, explanation: "Equality holds when r = 3." },
    { question: "The number of arrangements of 'STATISTICS' is:", options: ["11!/(3!3!2!)", "11!/(3!2!)", "11!", "11!/(3!3!)"], correct: 0, explanation: "S×3, T×3, I×2 → 11!/(3!3!2!)." },
    { question: "If nC2 = 15, then n equals:", options: ["5", "6", "7", "8"], correct: 1, explanation: "n(n−1)/2 = 15 → n(n−1) = 30 → n = 6." },
    { question: "The number of ways to select at least one object from 5 distinct objects is:", options: ["31", "32", "30", "25"], correct: 0, explanation: "2⁵ − 1 = 31." },
    { question: "The number of diagonals of a hexagon is:", options: ["9", "15", "6", "12"], correct: 0, explanation: "nC2 − n = 15 − 6 = 9." },
    { question: "The number of signals that can be sent with 5 flags using at least 2 flags is:", options: ["320", "200", "120", "20"], correct: 0, explanation: "5P2 + 5P3 + 5P4 + 5P5 = 20 + 60 + 120 + 120 = 320." },
    { question: "If 4 people shake hands with each other, the total number of handshakes is:", options: ["4", "6", "8", "12"], correct: 1, explanation: "4C2 = 6." },
    { question: "The number of 4-letter words (repetition not allowed) from 8 letters is:", options: ["8P4", "8C4", "8⁴", "4⁸"], correct: 0, explanation: "Order matters, no repetition → 8P4." }
  ],
  assertionReason: [
    { assertion: "nCr = nC(n−r).", reason: "Choosing r objects from n is equivalent to leaving n−r objects out.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "The complement selection explains the symmetry." },
    { assertion: "nPr = r! · nCr.", reason: "Each selection of r objects can be arranged in r! ways.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Permutations = combinations × arrangements of each selection." },
    { assertion: "The number of circular arrangements of n distinct objects is (n−1)!.", reason: "Fix one object as a reference; the remaining n−1 can be arranged in (n−1)! ways.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Fixing a reference removes the rotational symmetry factor n." }
  ],
  shortAnswers: [
    { question: "State the fundamental principle of counting.", answer: "If an event can occur in m ways and another in n ways, then the two events in succession can occur in mn ways; if mutually exclusive, m + n ways." },
    { question: "Define permutation and combination.", answer: "Permutation: arrangement of objects in which order matters, nPr = n!/(n−r)!. Combination: selection in which order does not matter, nCr = n!/(r!(n−r)!)." },
    { question: "Write the formula for the number of diagonals of an n-sided polygon.", answer: "nC2 − n = n(n−3)/2." }
  ],
  longAnswers: [
    { question: "In how many ways can the letters of the word 'INDEPENDENCE' be arranged?", answer: "Count letters: I×1, N×3, D×2, E×4, P×1, C×1 — total 12 letters.\nNumber of arrangements = 12!/(3!·2!·4!) = 12!/(6·2·24) = 479001600/288 = 1,663,200.", markingPoints: ["Counts repetitions correctly (N×3, D×2, E×4)", "Sets up 12!/(3!2!4!)", "Simplifies denominator to 288", "Computes final value 1,663,200"] },
    { question: "From 7 consonants and 4 vowels, how many words of 3 consonants and 2 vowels can be formed?", answer: "Selection: 7C3 × 4C2 = 35 × 6 = 210.\nArrangement: 5! = 120 (each selection of 5 letters can be arranged in 5! ways).\nTotal = 210 × 120 = 25,200 words.", markingPoints: ["Chooses consonants: 7C3 = 35", "Chooses vowels: 4C2 = 6", "Multiplies selections = 210", "Multiplies by 5! for arrangements = 25,200"] }
  ]
};
