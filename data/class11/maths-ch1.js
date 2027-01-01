window.class11MathsCh1 = {
  chapter: "Sets",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Sets, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "Which of the following is a well-defined collection?", options: ["Tall students in a class", "Prime numbers less than 10", "Beautiful flowers", "Good books"], correct: 1, explanation: "A set must be well-defined — you can clearly decide membership. Prime numbers < 10 is well-defined: {2,3,5,7}." },
      { question: "The number of subsets of a set with 3 elements is:", options: ["3", "6", "8", "9"], correct: 2, explanation: "A set with n elements has 2ⁿ subsets; 2³ = 8." },
      { question: "If A = {1, 2, 3} and B = {2, 3, 4}, then A ∪ B is:", options: ["{2, 3}", "{1, 2, 3, 4}", "{1, 4}", "{1, 2, 3}"], correct: 1, explanation: "Union contains all elements in A or B: {1,2,3,4}." },
      { question: "The empty set is denoted by:", options: ["∅", "∞", "∈", "⊂"], correct: 0, explanation: "The empty set (no elements) is denoted by ∅ or {}." },
      { question: "If A ⊂ B, then A ∩ B equals:", options: ["A", "B", "∅", "A ∪ B"], correct: 0, explanation: "If A is a subset of B, all elements of A are in B, so A ∩ B = A." }
    ],
    refreshers: [
      { title: "Sets and Their Representations", content: "A set is a well-defined collection of distinct objects.\n• Roster form: A = {1, 2, 3}.\n• Set-builder form: A = {x : x is a natural number < 4}.\n• Cardinality n(A) = number of elements.\n• Empty set ∅ has no elements; singleton set has one.\n• Equal sets: same elements; equivalent sets: same cardinality." },
      { title: "Subsets, Power Set and Intervals", content: "A ⊆ B means every element of A is in B; A ⊂ B means A is a proper subset.\n• Number of subsets of a set with n elements = 2ⁿ; number of proper subsets = 2ⁿ − 1.\n• Power set P(A) = set of all subsets; n(P(A)) = 2ⁿ.\n• Intervals: (a, b), [a, b], [a, b), (a, b] on the real line.\n• Universal set U contains all sets under consideration." },
      { title: "Set Operations and Venn Diagrams", content: "Union A ∪ B: elements in A or B.\n• Intersection A ∩ B: elements common to A and B.\n• Difference A − B: elements in A but not in B.\n• Complement A′: elements in U not in A.\n• De Morgan's laws: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.\n• n(A ∪ B) = n(A) + n(B) − n(A ∩ B)." }
    ]
  },
  understand: [
    { title: "Sets and Their Representations", content: "A set is a well-defined collection of distinct objects, called elements or members.\n• Roster (tabular) form: elements listed inside braces, e.g. A = {1, 2, 3}.\n• Set-builder form: A = {x : x has property P}.\n• Cardinality n(A) = number of distinct elements.\n• Empty set ∅ = {}; singleton set = {a}.\n• Two sets are equal if they have exactly the same elements; equivalent sets have the same cardinality." },
    { title: "Types of Sets and Subsets", content: "Finite set: countable number of elements; infinite set: uncountable/unlimited.\n• Subset: A ⊆ B if every element of A is in B; A ⊂ B if A ⊆ B and A ≠ B (proper subset).\n• Power set P(A) = collection of all subsets of A; if n(A) = n, then n(P(A)) = 2ⁿ.\n• Universal set U contains all elements under discussion.\n• Number of proper subsets = 2ⁿ − 1.\n• Intervals: open (a, b), closed [a, b], half-open [a, b) or (a, b]." },
    { title: "Set Operations", content: "Union: A ∪ B = {x : x ∈ A or x ∈ B}.\n• Intersection: A ∩ B = {x : x ∈ A and x ∈ B}.\n• Difference: A − B = {x : x ∈ A and x ∉ B}.\n• Complement: A′ = U − A.\n• Disjoint sets: A ∩ B = ∅.\n• De Morgan's laws: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.\n• n(A ∪ B) = n(A) + n(B) − n(A ∩ B); n(A ∪ B ∪ C) formula extends for three sets." },
    { title: "Venn Diagrams and Practical Problems", content: "Venn diagrams use circles inside a rectangle (universal set) to visualise set relationships.\n• Regions represent intersections, unions, complements.\n• n(A ∪ B) = n(A) + n(B) − n(A ∩ B).\n• n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(C ∩ A) + n(A ∩ B ∩ C).\n• n(A − B) = n(A) − n(A ∩ B).\n• Venn diagrams help solve word problems on surveys, choices, etc." },
    { title: "Power Set and Cardinality Applications", content: "Power set P(A) = set of all subsets of A; n(P(A)) = 2ⁿ where n = n(A).\n• If A has n elements, the number of subsets containing a particular element is 2ⁿ⁻¹, and the number not containing it is also 2ⁿ⁻¹.\n• Applications: counting problems, survey problems using Venn diagrams, relations and functions (next chapters).\n• Cartesian product: A × B = {(a, b) : a ∈ A, b ∈ B}; n(A × B) = n(A)·n(B)." }
  ],
  examples: [
    { title: "Example 1: Roster form to set-builder form", steps: ["Write A = {2, 4, 6, 8} in set-builder form.", "The elements are even natural numbers less than 10."], answer: "A = {x : x is an even natural number less than 10}.", why: "Describe the common property of all elements." },
    { title: "Example 2: Number of subsets", steps: ["How many subsets does a set with 4 elements have?", "Number of subsets = 2⁴ = 16."], answer: "16 subsets.", why: "For n elements, number of subsets = 2ⁿ." },
    { title: "Example 3: Union and intersection", steps: ["A = {1, 2, 3, 4}, B = {3, 4, 5, 6}. Find A ∪ B and A ∩ B.", "A ∪ B = {1, 2, 3, 4, 5, 6}; A ∩ B = {3, 4}."], answer: "A ∪ B = {1,2,3,4,5,6}; A ∩ B = {3,4}.", why: "Union = all elements; intersection = common elements." },
    { title: "Example 4: Cardinality formula", steps: ["In a class of 40 students, 25 play cricket, 20 play football, 10 play both. How many play at least one game?", "n(C ∪ F) = 25 + 20 − 10 = 35."], answer: "35 students play at least one game.", why: "Use n(A ∪ B) = n(A) + n(B) − n(A ∩ B)." },
    { title: "Example 5: De Morgan's law verification", steps: ["Let U = {1,2,3,4,5}, A = {1,2}, B = {2,3}. Find (A ∪ B)′.", "A ∪ B = {1,2,3} → (A ∪ B)′ = {4,5}."], answer: "(A ∪ B)′ = {4, 5}.", why: "Complement of union = elements of U not in A ∪ B." },
    { title: "Example 6: Three-set Venn problem", steps: ["In a survey of 100 people, 60 like tea, 50 like coffee, 30 like both. How many like neither?", "n(T ∪ C) = 60 + 50 − 30 = 80 → neither = 100 − 80 = 20."], answer: "20 people like neither.", why: "Use inclusion–exclusion and subtract from total." }
  ],
  practice: [
    { question: "A set is a:", options: ["random collection", "well-defined collection of distinct objects", "list of duplicates", "group of similar items"], answer: 1, diagnosis: ["A set must be well-defined.", "Correct! A set is a well-defined collection of distinct objects.", "Elements of a set are distinct — no duplicates.", "Similarity is not required; well-defined property is."], improveHint: "Set = well-defined collection of distinct objects." },
    { question: "The number of subsets of a set with 5 elements is:", options: ["5", "10", "25", "32"], answer: 3, diagnosis: ["That's n.", "That's 2n.", "That's n².", "Correct! 2⁵ = 32."], improveHint: "Subsets = 2ⁿ for n elements." },
    { question: "If A ⊆ B, then A ∩ B =:", options: ["A", "B", "∅", "U"], answer: 0, diagnosis: ["Correct! All elements of A are in B, so A ∩ B = A.", "B may have extra elements.", "Only if A = ∅.", "Not the universal set in general."], improveHint: "A ⊆ B → A ∩ B = A." },
    { question: "n(A ∪ B) = n(A) + n(B) − n(A ∩ B) is the:", options: ["subset formula", "inclusion–exclusion formula", "power set formula", "De Morgan's law"], answer: 1, diagnosis: ["Subset formula is 2ⁿ.", "Correct! This is the inclusion–exclusion formula for two sets.", "Power set formula is 2ⁿ.", "De Morgan's laws are about complements."], improveHint: "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)." },
    { question: "The complement of A is:", options: ["A ∪ A′", "U − A", "A ∩ U", "A − U"], answer: 1, diagnosis: ["A ∪ A′ = U (identity).", "Correct! A′ = U − A.", "A ∩ U = A.", "A − U = ∅."], improveHint: "Complement: elements in U but not in A." },
    { question: "De Morgan's law (A ∪ B)′ =:", options: ["A′ ∪ B′", "A′ ∩ B′", "A ∩ B", "A ∪ B"], answer: 1, diagnosis: ["That's not De Morgan's law.", "Correct! (A ∪ B)′ = A′ ∩ B′.", "Not correct.", "Not correct."], improveHint: "De Morgan: complement of union = intersection of complements." }
  ],
  revision: [
    "Set: well-defined collection of distinct objects; roster and set-builder forms.",
    "Cardinality n(A) = number of elements; subsets = 2ⁿ; proper subsets = 2ⁿ − 1.",
    "Power set P(A) has 2ⁿ elements; A ⊆ B if every element of A is in B.",
    "Union A ∪ B, intersection A ∩ B, difference A − B, complement A′ = U − A.",
    "De Morgan's laws: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.",
    "Inclusion–exclusion: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).",
    "Three sets: n(A∪B∪C) = Σn − Σn(pairs) + n(A∩B∩C).",
    "Cartesian product: n(A × B) = n(A)·n(B)."
  ]
};
