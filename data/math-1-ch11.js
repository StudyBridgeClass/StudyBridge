window.mathClass1Ch11 = {
  learn: {
    title: "What this chapter teaches",
    teaching: "This chapter is about multiplication, which we also say as 'times'. We learn about equal groups. We learn repeated addition, skip counting by 2s, 5s and 10s, and what the word 'times' means. We do simple multiplication up to 5 times 5.",
    understand: "Multiplication is a quick way to add equal groups. If we have 3 groups of 2, we add 2 + 2 + 2. That is the same as 3 times 2, and the answer is 6. Times means groups. So 4 times 3 means 4 groups of 3. We can also skip count: 2, 4, 6, 8, 10. Each step goes up by 2.",
    vocabulary: [
      { word: "group", meaning: "a set of things kept together" },
      { word: "equal", meaning: "the same amount in each group" },
      { word: "times", meaning: "multiplication; it means groups of a number" },
      { word: "repeated addition", meaning: "adding the same number again and again" },
      { word: "skip count", meaning: "counting by a number, like 2, 4, 6" },
      { word: "altogether", meaning: "the total of all the groups" }
    ],
    recap: "Multiplication is repeated addition of equal groups. 3 times 2 means 3 groups of 2: 2 + 2 + 2 = 6. We can skip count by 2s, 5s and 10s. The total of all the groups is called altogether."
  },
  examples: [
    {
      title: "Groups of Apples",
      steps: [
        "Step 1: We have 3 groups. Each group has 2 apples.",
        "Step 2: Add them: 2 + 2 + 2 = 6",
        "Step 3: 3 groups of 2 is 3 times 2"
      ],
      answer: "3 times 2 = 6 apples"
    },
    {
      title: "Skip Counting by 2",
      steps: [
        "Step 1: Start at 2 and add 2 each time",
        "Step 2: Count 2, 4, 6, 8, 10",
        "Step 3: We made 5 jumps of 2"
      ],
      answer: "2 + 2 + 2 + 2 + 2 = 10, so 5 times 2 = 10"
    },
    {
      title: "Skip Counting by 5",
      steps: [
        "Step 1: Start at 5 and add 5 each time",
        "Step 2: Count 5, 10, 15, 20",
        "Step 3: We made 4 jumps of 5"
      ],
      answer: "5 + 5 + 5 + 5 = 20, so 4 times 5 = 20"
    },
    {
      title: "Biscuits on Plates",
      steps: [
        "Step 1: There are 4 plates. Each plate has 2 biscuits.",
        "Step 2: Add: 2 + 2 + 2 + 2 = 8",
        "Step 3: 4 plates of 2 is 4 times 2"
      ],
      answer: "4 times 2 = 8 biscuits"
    },
    {
      title: "Crayons in Boxes",
      steps: [
        "Step 1: There are 3 boxes. Each box has 5 crayons.",
        "Step 2: Add: 5 + 5 + 5 = 15",
        "Step 3: 3 boxes of 5 is 3 times 5"
      ],
      answer: "3 times 5 = 15 crayons"
    }
  ],
  visual: [
    { text: "🍎🍎 | 🍎🍎 | 🍎🍎 = 3 groups of 2 = 6" },
    { text: "✏️✏️✏️✏️✏️ | ✏️✏️✏️✏️✏️ | ✏️✏️✏️✏️✏️ = 3 groups of 5 = 15" },
    { text: "2, 4, 6, 8, 10 = skip count by 2" },
    { text: "5, 10, 15, 20 = skip count by 5" },
    { text: "10, 20, 30 = skip count by 10" },
    { text: "2 + 2 + 2 = 6 and 3 times 2 = 6" }
  ],
  quiz: [
    { question: "What does 2 + 2 + 2 show?", options: ["2 groups of 3", "3 groups of 2", "2 groups of 2", "3 groups of 3"], answer: "3 groups of 2", explanation: "We add 2 three times, so we have 3 groups of 2." },
    { question: "3 times 5 is the same as...", options: ["5 + 5 + 5", "3 + 3 + 3 + 3 + 3", "5 + 5", "3 + 3 + 3"], answer: "5 + 5 + 5", explanation: "3 times 5 means 3 groups of 5, so we add 5 three times." },
    { question: "What number comes next in 10, 15, 20, ?", options: ["25", "30", "15", "10"], answer: "25", explanation: "We skip count by 5, so we add 5 to 20 and get 25." },
    { question: "Ravi has 3 boxes. Each box has 4 pencils. How many pencils does he have?", options: ["7", "12", "34", "4"], answer: "12", explanation: "3 groups of 4: 4 + 4 + 4 = 12, so 3 times 4 = 12." },
    { question: "What is 5 times 10?", options: ["50", "15", "10", "5"], answer: "50", explanation: "5 groups of 10: 10 + 10 + 10 + 10 + 10 = 50." },
    { question: "Which sum is the same as 3 times 2?", options: ["2 + 2 + 2", "2 + 2", "2 + 2 + 2 + 2", "3 + 3"], answer: "2 + 2 + 2", explanation: "3 times 2 means 3 groups of 2, so we add 2 three times: 2 + 2 + 2 = 6." }
  ],
  revision: [
    "Multiplication means adding equal groups again and again",
    "3 times 2 means 3 groups of 2: 2 + 2 + 2 = 6",
    "Skip count by 2s: 2, 4, 6, 8, 10",
    "Skip count by 5s: 5, 10, 15, 20",
    "Skip count by 10s: 10, 20, 30",
    "4 times 2 means 4 plates with 2 biscuits each = 8",
    "Simple times tables up to 5 times 5",
    "Altogether means the total of all the groups"
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.mathClass1Ch11;
}