window.class11MathsCh1Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "Which of the following is a set?", options: ["Collection of all tall boys in a class", "Collection of all prime numbers less than 20", "Collection of good singers", "Collection of beautiful flowers"], correct: 1, explanation: "Only (B) is well-defined: {2,3,5,7,11,13,17,19}." },
    { question: "The number of subsets of a set with 6 elements is:", options: ["36", "64", "128", "12"], correct: 1, explanation: "2⁶ = 64." },
    { question: "If A = {a, b, c}, the number of proper subsets of A is:", options: ["8", "7", "6", "9"], correct: 1, explanation: "Proper subsets = 2³ − 1 = 7." },
    { question: "If n(A) = 15, n(B) = 10, n(A ∩ B) = 5, then n(A ∪ B) =:", options: ["25", "20", "15", "10"], correct: 1, explanation: "n(A ∪ B) = 15 + 10 − 5 = 20." },
    { question: "De Morgan's law (A ∩ B)′ is equal to:", options: ["A′ ∩ B′", "A′ ∪ B′", "A ∪ B", "A ∩ B"], correct: 1, explanation: "(A ∩ B)′ = A′ ∪ B′." },
    { question: "If U = {1,2,3,4,5,6}, A = {1,3,5}, then A′ is:", options: ["{2,4,6}", "{1,2,3,4,5,6}", "{2,4}", "{1,3,5}"], correct: 0, explanation: "A′ = U − A = {2,4,6}." },
    { question: "In a class of 50 students, 30 like maths, 25 like science, 10 like both. How many like neither?", options: ["5", "10", "15", "20"], correct: 0, explanation: "n(M ∪ S) = 30 + 25 − 10 = 45 → neither = 50 − 45 = 5." },
    { question: "For any set A, n(A × B) where n(A) = 3 and n(B) = 5 is:", options: ["8", "15", "12", "5"], correct: 1, explanation: "n(A × B) = n(A)·n(B) = 3×5 = 15." }
  ],
  assertionReason: [
    { assertion: "A ⊆ B implies A ∪ B = B.", reason: "If A is a subset of B, every element of A is already in B, so adding A to B does not add new elements.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "A ⊆ B means all elements of A are in B → A ∪ B = B." },
    { assertion: "The number of subsets of a set with n elements is 2ⁿ.", reason: "Each element may be included or excluded from a subset, giving 2 choices per element.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "For each element there are 2 independent choices → 2ⁿ subsets." },
    { assertion: "n(A ∪ B) = n(A) + n(B) − n(A ∩ B).", reason: "Elements in A ∩ B are counted twice in n(A) + n(B), so we subtract once.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Common elements are double-counted, so subtraction corrects the count." }
  ],
  shortAnswers: [
    { question: "Define a set and give two examples.", answer: "A set is a well-defined collection of distinct objects. Examples: A = {1, 2, 3}, B = {x : x is a vowel in English alphabet}." },
    { question: "Define power set.", answer: "The power set of a set A is the set of all subsets of A, denoted P(A). If n(A) = n, then n(P(A)) = 2ⁿ." },
    { question: "State De Morgan's laws.", answer: "(A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′. The complement of a union is the intersection of complements, and vice versa." }
  ],
  longAnswers: [
    { question: "Using Venn diagrams, derive the formula n(A ∪ B ∪ C).", answer: "Draw Venn diagram with three circles A, B, C. Sum n(A) + n(B) + n(C) counts elements in pairwise intersections twice and the triple intersection three times. Subtract n(A∩B) + n(B∩C) + n(C∩A) to correct pairwise double counting. But the triple intersection n(A∩B∩C) was subtracted three times (over-subtracted), so add it once:\nn(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(C∩A) + n(A∩B∩C).", markingPoints: ["Draws three-circle Venn diagram", "Identifies double counting in pairwise intersections", "Corrects with subtraction", "Adds triple intersection once"] },
    { question: "In a survey of 100 students, 60 read Hindi, 50 read English, 30 read both. Find (i) how many read at least one language, (ii) how many read neither.", answer: "n(H) = 60, n(E) = 50, n(H∩E) = 30.\n(i) n(H ∪ E) = 60 + 50 − 30 = 80.\n(ii) Neither = 100 − 80 = 20.\nVenn diagram: circle H with 30 in both, 60−30 = 30 only Hindi, 50−30 = 20 only English; outside circles 20.", markingPoints: ["Sets defined: n(H), n(E), n(H∩E)", "n(H ∪ E) = n(H) + n(E) − n(H∩E) = 80", "Neither = 100 − 80 = 20", "Venn diagram with regions"] }
  ]
};
