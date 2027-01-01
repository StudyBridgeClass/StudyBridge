window.class11MathsCh1Exam4 = {
  shortAnswers: [
    { question: "Define equal sets and equivalent sets.", answer: "Equal sets: two sets A and B are equal if they have exactly the same elements. Equivalent sets: they have the same number of elements (same cardinality)." },
    { question: "What is a universal set?", answer: "A universal set U contains all the elements under consideration in a particular discussion; every other set is a subset of U." },
    { question: "What is a Venn diagram? What is it used for?", answer: "A Venn diagram represents sets as circles inside a rectangle (the universal set). It is used to visualise and solve problems involving unions, intersections and complements." }
  ],
  longAnswers: [
    { question: "Prove De Morgan's laws using set notation.", answer: "Prove (A ∪ B)′ = A′ ∩ B′:\nLet x ∈ (A ∪ B)′. Then x ∉ A ∪ B → x ∉ A and x ∉ B → x ∈ A′ and x ∈ B′ → x ∈ A′ ∩ B′. So (A ∪ B)′ ⊆ A′ ∩ B′. Conversely, let x ∈ A′ ∩ B′ → x ∉ A and x ∉ B → x ∉ A ∪ B → x ∈ (A ∪ B)′. Hence A′ ∩ B′ ⊆ (A ∪ B)′. Therefore (A ∪ B)′ = A′ ∩ B′.\nSimilarly (A ∩ B)′ = A′ ∪ B′ can be proved.", markingPoints: ["Uses element-wise proof", "Shows one inclusion (A ∪ B)′ ⊆ A′ ∩ B′", "Shows reverse inclusion", "Concludes equality"] },
    { question: "In a group of 60 people, 25 like coffee, 30 like tea, 15 like both. Find how many like neither, and how many like exactly one of the two drinks.", answer: "n(C) = 25, n(T) = 30, n(C ∩ T) = 15.\nAt least one: n(C ∪ T) = 25 + 30 − 15 = 40.\nNeither: 60 − 40 = 20.\nExactly one: (25 − 15) + (30 − 15) = 10 + 15 = 25.\nVenn diagram: circle C: 10 only coffee, circle T: 15 only tea, overlap 15, outside 20.", markingPoints: ["Uses inclusion–exclusion for at least one = 40", "Neither = 20", "Exactly one = 25", "Draws Venn diagram correctly"] }
  ]
};
