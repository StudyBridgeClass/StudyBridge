window.class11MathsCh7 = {
  chapter: "Permutations and Combinations",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Permutations and Combinations, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The factorial 5! equals:", options: ["20", "60", "120", "720"], correct: 2, explanation: "5! = 5×4×3×2×1 = 120." },
      { question: "The number of ways to arrange 3 distinct objects in a row is:", options: ["3", "6", "9", "12"], correct: 1, explanation: "3! = 6." },
      { question: "nPr equals:", options: ["n!/(n−r)!", "n!/r!", "n!/(r!(n−r)!)", "n·r"], correct: 0, explanation: "nPr = n!/(n−r)!." },
      { question: "nCr equals:", options: ["n!/(n−r)!", "n!/r!", "n!/(r!(n−r)!)", "n·r"], correct: 2, explanation: "nCr = n!/(r!(n−r)!)." },
      { question: "The number of ways to choose 2 objects from 4 is:", options: ["4", "6", "12", "24"], correct: 1, explanation: "4C2 = 4!/(2!·2!) = 6." }
    ],
    refreshers: [
      { title: "Fundamental Principle of Counting", content: "If one task can be done in m ways and a second in n ways, then:\n• Both in succession: m × n ways (multiplication principle).\n• Either one or the other: m + n ways (addition principle).\n• Extends to any number of tasks.\n• Example: 3 shirts, 4 trousers → 3×4 = 12 outfits." },
      { title: "Factorials and Permutations", content: "n! = n(n−1)(n−2)…1, with 0! = 1.\n• Number of permutations of n distinct objects taken r at a time: nPr = n!/(n−r)!\n• nPn = n!, nP0 = 1.\n• Permutations with repetition: n^r.\n• Permutations of n objects with p alike, q alike: n!/(p!q!…)." },
      { title: "Combinations", content: "nCr = n!/(r!(n−r)!) = nPr/r!.\n• Order does not matter in combinations.\n• nCr = nC(n−r); nC0 = nCn = 1.\n• nCr + nC(r−1) = (n+1)Cr.\n• Choosing at least one from n objects: 2ⁿ − 1." }
    ]
  },
  understand: [
    { title: "Fundamental Principle of Counting", content: "Multiplication principle: if event A has m outcomes and event B has n outcomes, the sequence A then B has mn outcomes.\n• Addition principle: if events are mutually exclusive, total = m + n.\n• Applies to arranging letters, selecting teams, forming numbers, etc.\n• Example: 4-digit PINs with digits 0–9 = 10⁴ = 10,000.\n• This principle underpins both permutations and combinations." },
    { title: "Permutations", content: "A permutation is an arrangement where order matters.\n• nPr = n!/(n−r)! counts ordered selections of r objects from n.\n• nPn = n! (arrange all n objects).\n• With repetition allowed: n^r.\n• Circular permutations of n distinct objects: (n−1)!; for a necklace: (n−1)!/2.\n• If objects repeat: n!/(p!q!…)." },
    { title: "Combinations", content: "A combination is a selection where order does not matter.\n• nCr = n!/(r!(n−r)!).\n• Relation: nPr = r! · nCr.\n• Symmetry: nCr = nC(n−r).\n• Pascal's rule: nCr + nC(r−1) = (n+1)Cr.\n• Selection problems: choosing a committee, picking cards, etc." },
    { title: "Standard Identities and Applications", content: "• nC0 + nC1 + … + nCn = 2ⁿ (total subsets).\n• Number of subsets with exactly r elements = nCr.\n• Number of ways to choose at least one = 2ⁿ − 1.\n• Number of diagonals of an n-gon = nC2 − n = n(n−3)/2.\n• Handshake problems: nC2.\n• Distribution problems use combinations with repetition." },
    { title: "Arrangements with Restrictions", content: "• 'Always together' → treat as a single block: (n−1)! × (block internal arrangements).\n• 'Never together' → total arrangements − arrangements where together.\n• 'Vowels together' → block the vowels, arrange consonants, arrange vowels inside block.\n• 'Fixed positions' → arrange remaining objects in remaining places.\n• 'No two alike adjacent' → arrange others first, then insert." }
  ],
  examples: [
    { title: "Example 1: Evaluate nPr", steps: ["Find 6P3.", "6P3 = 6!/(6−3)! = 6!/3! = 6×5×4 = 120."], answer: "6P3 = 120.", why: "nPr = n!/(n−r)! counts ordered arrangements." },
    { title: "Example 2: Evaluate nCr", steps: ["Find 7C3.", "7C3 = 7!/(3!·4!) = (7×6×5)/(3×2×1) = 35."], answer: "7C3 = 35.", why: "nCr counts unordered selections." },
    { title: "Example 3: Word arrangement", steps: ["How many arrangements of the word 'LEVEL'?", "Letters: L×2, E×2, V×1 → total 5 letters.", "Arrangements = 5!/(2!·2!) = 120/4 = 30."], answer: "30 arrangements.", why: "Divide by factorials of repeated letters." },
    { title: "Example 4: Circular arrangement", steps: ["In how many ways can 5 people sit around a round table?", "Circular permutations = (5−1)! = 4! = 24."], answer: "24 ways.", why: "Fix one person, arrange the remaining 4 in (n−1)! ways." },
    { title: "Example 5: Selection problem", steps: ["From 8 boys and 6 girls, choose 4 boys and 2 girls. How many ways?", "8C4 × 6C2 = 70 × 15 = 1050."], answer: "1050 ways.", why: "Multiply independent selections using nCr." },
    { title: "Example 6: Vowels together", steps: ["In how many ways can the letters of 'TRIANGLE' be arranged with all vowels together?", "Vowels: I, A, E (3 vowels); Consonants: T, R, N, G, L (5).", "Treat vowels as one block → 6 objects total → 6! × 3! = 720 × 6 = 4320."], answer: "4320 ways.", why: "Block the vowels, arrange block with consonants, then arrange within block." }
  ],
  practice: [
    { question: "5! equals:", options: ["60", "120", "20", "720"], answer: 1, diagnosis: ["That's 5×4×3.", "Correct! 5! = 120.", "That's 5×4.", "That's 6!."], improveHint: "n! = n(n−1)…1." },
    { question: "6P2 equals:", options: ["12", "30", "15", "20"], answer: 1, diagnosis: ["That's 6×2.", "Correct! 6P2 = 6×5 = 30.", "That's 6C2.", "Not correct."], improveHint: "nPr = n!/(n−r)!." },
    { question: "5C2 equals:", options: ["10", "20", "5", "15"], answer: 0, diagnosis: ["Correct! 5C2 = 10.", "That's 5P2.", "That's 5.", "Not 15."], improveHint: "nCr = n!/(r!(n−r)!)." },
    { question: "The number of circular arrangements of 4 distinct objects is:", options: ["24", "6", "12", "4"], answer: 1, diagnosis: ["That's 4!.", "Correct! (4−1)! = 6.", "Not 12.", "Not 4."], improveHint: "Circular permutations = (n−1)!." },
    { question: "nC0 + nC1 + … + nCn equals:", options: ["2ⁿ", "n!", "2ⁿ − 1", "n²"], answer: 0, diagnosis: ["Correct! Total subsets = 2ⁿ.", "That's permutations.", "That's subsets except empty set.", "Not n²."], improveHint: "Binomial expansion of (1+1)ⁿ." },
    { question: "The number of diagonals of an 8-sided polygon is:", options: ["28", "20", "16", "8"], answer: 1, diagnosis: ["That's 8C2.", "Correct! 8C2 − 8 = 28 − 8 = 20.", "Not correct.", "That's number of sides."], improveHint: "Diagonals = nC2 − n." }
  ],
  revision: [
    "Counting principle: multiply for successive choices, add for mutually exclusive choices.",
    "n! = n(n−1)…1, 0! = 1.",
    "nPr = n!/(n−r)! (order matters); nCr = n!/(r!(n−r)!) (order doesn't).",
    "nCr = nC(n−r); nCr + nC(r−1) = (n+1)Cr.",
    "Circular permutations: (n−1)!; necklace: (n−1)!/2.",
    "Repeated letters: divide by factorials of repetitions.",
    "Total subsets = 2ⁿ; at least one = 2ⁿ − 1.",
    "Diagonals of n-gon = nC2 − n; handshakes = nC2."
  ]
};
