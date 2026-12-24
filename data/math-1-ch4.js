const mathClass1Ch4 = {
  learn: {
    title: "What this chapter teaches",
    teaching: "This chapter teaches how two numbers can be added to make 10. Pairs that make 10 are: 1+9, 2+8, 3+7, 4+6, 5+5. When we have a number, we find how many more we need to make 10.",
    understand: "If you have 3, you need 7 more to make 10 (3+7=10). If you have 6, you need 4 more (6+4=10). A ten-frame helps — 10 dots in 2 rows of 5. Some dots are filled, count the empty ones.",
    vocabulary: [
      { word: "make 10", meaning: "two numbers that add up to 10" },
      { word: "add", meaning: "put together" },
      { word: "pair", meaning: "two numbers that go together" },
      { word: "ten-frame", meaning: "a box with 2 rows of 5 spaces to show 10" },
      { word: "more", meaning: "extra" },
      { word: "missing", meaning: "what is not there" }
    ],
    recap: "Pairs that make 10: 1+9, 2+8, 3+7, 4+6, 5+5. If you have 7, you need 3 more."
  },
  examples: [
    {
      title: "3 + ___ = 10",
      filled: 3,
      empty: 7,
      steps: [
        "Step 1: We have 3 dots filled in the ten-frame.",
        "Step 2: Count the empty dots to make 10.",
        "Step 3: 3 + 7 = 10."
      ],
      answer: "7"
    },
    {
      title: "6 + ___ = 10",
      filled: 6,
      empty: 4,
      steps: [
        "Step 1: We have 6 dots filled in the ten-frame.",
        "Step 2: Count the empty dots to make 10.",
        "Step 3: 6 + 4 = 10."
      ],
      answer: "4"
    },
    {
      title: "5 + ___ = 10",
      filled: 5,
      empty: 5,
      steps: [
        "Step 1: We have 5 dots filled in the ten-frame.",
        "Step 2: Count the empty dots to make 10.",
        "Step 3: 5 + 5 = 10."
      ],
      answer: "5"
    },
    {
      title: "1 + ___ = 10",
      filled: 1,
      empty: 9,
      steps: [
        "Step 1: We have 1 dot filled.",
        "Step 2: Add 9 more dots.",
        "Step 3: 1 + 9 = 10."
      ],
      answer: "9"
    },
    {
      title: "2 + ___ = 10",
      filled: 2,
      empty: 8,
      steps: [
        "Step 1: We have 2 dots filled.",
        "Step 2: Add 8 more dots.",
        "Step 3: 2 + 8 = 10."
      ],
      answer: "8"
    },
    {
      title: "Which pair makes 10? 4+6 or 4+5?",
      filled: 4,
      empty: 6,
      steps: [
        "Step 1: Add 4 + 6 = 10.",
        "Step 2: Add 4 + 5 = 9.",
        "Step 3: So 4 + 6 makes 10."
      ],
      answer: "4+6"
    }
  ],
  visual: [
    { filled: 1, empty: 9, text: "1 filled + 9 empty = *10*" },
    { filled: 2, empty: 8, text: "2 filled + 8 empty = *10*" },
    { filled: 3, empty: 7, text: "3 filled + 7 empty = *10*" },
    { filled: 5, empty: 5, text: "5 filled + 5 empty = *10*" },
    { filled: 6, empty: 4, text: "6 filled + 4 empty = *10*" }
  ],
  practice: [
    { question: "3 + ___ = 10", answer: "7" },
    { question: "6 + ___ = 10", answer: "4" },
    { question: "5 + ___ = 10", answer: "5" },
    { question: "1 + ___ = 10", answer: "9" },
    { question: "2 + ___ = 10", answer: "8" },
    { question: "7 + ___ = 10", answer: "3" },
    { question: "4 + ___ = 10", answer: "6" },
    { question: "8 + ___ = 10", answer: "2" },
    { question: "9 + ___ = 10", answer: "1" },
    { question: "5 + 5 = ___", answer: "10" }
  ],
  quiz: [
    { question: "3 + ___ = 10", options: ["6", "7", "8", "9"], answer: "7", explanation: "3 + 7 = 10." },
    { question: "5 + ___ = 10", options: ["4", "5", "6", "7"], answer: "5", explanation: "5 + 5 = 10." },
    { question: "2 + ___ = 10", options: ["7", "8", "9", "10"], answer: "8", explanation: "2 + 8 = 10." },
    { question: "6 + ___ = 10", options: ["3", "4", "5", "6"], answer: "4", explanation: "6 + 4 = 10." },
    { question: "Which pair makes 10?", options: ["4+6", "4+5", "3+5", "2+4"], answer: "4+6", explanation: "4 + 6 = 10." },
    { question: "9 + ___ = 10", options: ["0", "1", "2", "3"], answer: "1", explanation: "9 + 1 = 10." },
    { question: "4 + ___ = 10", options: ["5", "6", "7", "8"], answer: "6", explanation: "4 + 6 = 10." },
    { question: "8 + ___ = 10", options: ["1", "2", "3", "4"], answer: "2", explanation: "8 + 2 = 10." }
  ],
  revision: [
    "Pairs that make 10: 1+9, 2+8, 3+7, 4+6, 5+5",
    "A ten-frame has 10 dots in 2 rows of 5",
    "If you have 6, you need 4 more to make 10",
    "If you have 7, you need 3 more to make 10",
    "Every number from 1 to 9 has a pair that makes 10",
    "Practice all pairs: 1+9, 2+8, 3+7, 4+6, 5+5"
  ]
};

window.mathClass1Ch4 = mathClass1Ch4;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mathClass1Ch4;
}
