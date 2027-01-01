window.class11MathsCh14Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "A card is drawn from 52 cards. P(red card or King) is:", options: ["7/13", "1/2", "4/13", "15/26"], correct: 0, explanation: "P(red) = 26/52, P(K) = 4/52, P(red ∩ K) = 2/52 → 26/52 + 4/52 − 2/52 = 28/52 = 7/13." },
    { question: "Two dice are thrown. P(sum = 7) is:", options: ["1/6", "1/12", "5/36", "7/36"], correct: 0, explanation: "6 favourable outcomes out of 36 → 1/6." },
    { question: "If A and B are independent with P(A) = 0.4, P(B) = 0.5, then P(A ∩ B) is:", options: ["0.2", "0.9", "0.1", "0.4"], correct: 0, explanation: "Independent → 0.4 × 0.5 = 0.2." },
    { question: "P(A ∪ B) = 0.8, P(A) = 0.5, P(B) = 0.4. Then P(A ∩ B) is:", options: ["0.1", "0.2", "0.3", "0.9"], correct: 0, explanation: "P(A ∩ B) = 0.5 + 0.4 − 0.8 = 0.1." },
    { question: "A bag has 3 red and 5 blue balls. One is drawn at random. P(red) is:", options: ["3/8", "5/8", "3/5", "1/2"], correct: 0, explanation: "3 red out of 8 → 3/8." },
    { question: "P(A) = 0.3, P(B) = 0.4, A and B mutually exclusive. Then P(A ∪ B) is:", options: ["0.7", "0.1", "0.8", "1"], correct: 0, explanation: "Mutually exclusive → 0.3 + 0.4 = 0.7." },
    { question: "When three coins are tossed, P(3 heads) is:", options: ["1/8", "1/4", "3/8", "1/2"], correct: 0, explanation: "Only HHH out of 8 → 1/8." },
    { question: "If P(E) = 2/3, then P(not E) is:", options: ["1/3", "2/3", "1", "0"], correct: 0, explanation: "1 − 2/3 = 1/3." }
  ],
  assertionReason: [
    { assertion: "The probability of an impossible event is 0.", reason: "An impossible event has no favourable outcomes in the sample space.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "No favourable outcomes → P = 0." },
    { assertion: "For mutually exclusive events A and B, P(A ∪ B) = P(A) + P(B).", reason: "Mutually exclusive means A ∩ B = ∅, so P(A ∩ B) = 0.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Disjoint events have zero intersection probability." },
    { assertion: "For independent events A and B, P(A ∩ B) = P(A)·P(B).", reason: "Independence means the occurrence of one does not affect the other.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Independence gives the product rule." }
  ],
  shortAnswers: [
    { question: "Define sample space.", answer: "The sample space S is the set of all possible outcomes of a random experiment." },
    { question: "State the complement rule of probability.", answer: "P(E′) = 1 − P(E), where E′ is the complement of event E." },
    { question: "State the addition rule for two events.", answer: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)." }
  ],
  longAnswers: [
    { question: "A bag contains 5 red and 4 blue balls. Two balls are drawn without replacement. Find the probability that both are red.", answer: "Total balls = 9. Favourable selections: 5C2 = 10. Total selections: 9C2 = 36.\nP(both red) = 10/36 = 5/18.\nAlternatively: (5/9)(4/8) = 20/72 = 5/18.", markingPoints: ["Finds n(S) = 9C2 = 36", "Finds n(E) = 5C2 = 10", "Computes 10/36 = 5/18", "Or sequential multiplication 5/9 × 4/8"] },
    { question: "Two dice are thrown. Find the probability that the sum is (i) 8, (ii) at least 9.", answer: "(i) Favourable for sum 8: (2,6),(3,5),(4,4),(5,3),(6,2) → 5. P = 5/36.\n(ii) Sum ≥ 9: sum 9: 4 ways; sum 10: 3 ways; sum 11: 2 ways; sum 12: 1 way → total 10. P = 10/36 = 5/18.", markingPoints: ["Lists outcomes for sum 8 → 5/36", "Counts outcomes for sums 9–12 → 10", "Computes 10/36 = 5/18", "Total sample space 36"] }
  ]
};
