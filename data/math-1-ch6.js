const mathClass1Ch6 = {
  learn: {
    title: "What this chapter teaches",
    teaching: "This chapter teaches addition and subtraction up to 20 using a vegetable farm. We count vegetables in groups, add two groups to find the total, take away some vegetables to find how many are left, and compare how many more or less one group has than another.",
    understand: "Addition puts two groups together: 8 carrots + 6 carrots = 14 carrots in all. Subtraction takes away: 14 tomatoes - 6 tomatoes = 8 tomatoes left. The plus sign (+) means add, the minus sign (-) means take away, and the equals sign (=) means 'is the same as'.",
    vocabulary: [
      { word: "add", meaning: "put two groups together to find the total" },
      { word: "subtract", meaning: "take away some things from a group" },
      { word: "total", meaning: "all the things counted together" },
      { word: "left", meaning: "things remaining after taking some away" },
      { word: "more", meaning: "a bigger number or a larger group" },
      { word: "less", meaning: "a smaller number or a smaller group" }
    ],
    recap: "Add two groups to find the total. Subtract to find how many are left. Use + for add and - for take away. Count vegetables on the farm up to 20."
  },
  examples: [
    {
      title: "Count the carrots",
      steps: [
        "Step 1: There are 8 carrots in one bunch.",
        "Step 2: There are 6 carrots in another bunch.",
        "Step 3: Add them: 8 + 6 = 14 carrots in all."
      ],
      answer: "14"
    },
    {
      title: "Count the tomatoes",
      steps: [
        "Step 1: There are 14 tomatoes on the plant.",
        "Step 2: Pick away 6 tomatoes.",
        "Step 3: Subtract: 14 - 6 = 8 tomatoes left."
      ],
      answer: "8"
    },
    {
      title: "Which has more?",
      steps: [
        "Step 1: Group A has 12 potatoes. Group B has 9 potatoes.",
        "Step 2: 12 is bigger than 9.",
        "Step 3: So Group A has more potatoes."
      ],
      answer: "Group A"
    },
    {
      title: "Which has less?",
      steps: [
        "Step 1: Group A has 7 onions. Group B has 13 onions.",
        "Step 2: 7 is smaller than 13.",
        "Step 3: So Group A has less onions."
      ],
      answer: "Group A"
    },
    {
      title: "How many are left?",
      steps: [
        "Step 1: There are 15 brinjals in the basket.",
        "Step 2: Use 5 brinjals for cooking.",
        "Step 3: Subtract: 15 - 5 = 10 brinjals left."
      ],
      answer: "10"
    },
    {
      title: "Count the total",
      steps: [
        "Step 1: First patch has 9 peas. Second patch has 7 peas.",
        "Step 2: Count all together: 9 + 7 = 16.",
        "Step 3: The total is 16 peas."
      ],
      answer: "16"
    }
  ],
  visual: [
    { filled: 8, empty: 12, text: "8 carrots + 6 carrots = *14* carrots in all" },
    { filled: 14, empty: 6, text: "14 tomatoes - 6 tomatoes = *8* tomatoes left" },
    { filled: 12, empty: 8, text: "12 potatoes in one group, *more* than 9" },
    { filled: 7, empty: 13, text: "7 onions in one group, *less* than 13" },
    { filled: 15, empty: 5, text: "15 brinjals - 5 brinjals = *10* brinjals left" }
  ],
  practice: [
    { question: "8 + 6 = ?", answer: "14" },
    { question: "14 - 6 = ?", answer: "8" },
    { question: "9 + 7 = ?", answer: "16" },
    { question: "15 - 5 = ?", answer: "10" },
    { question: "12 + 5 = ?", answer: "17" },
    { question: "18 - 9 = ?", answer: "9" },
    { question: "11 + 6 = ?", answer: "17" },
    { question: "13 - 4 = ?", answer: "9" },
    { question: "10 + 9 = ?", answer: "19" },
    { question: "20 - 8 = ?", answer: "12" }
  ],
  quiz: [
    { question: "There are 8 carrots and 6 more carrots. How many in all?", options: ["12", "14", "16", "18"], answer: "14", explanation: "8 + 6 = 14 carrots in all." },
    { question: "There are 14 tomatoes. You pick away 6. How many are left?", options: ["6", "7", "8", "9"], answer: "8", explanation: "14 - 6 = 8 tomatoes left." },
    { question: "9 peas + 7 peas = ?", options: ["14", "15", "16", "17"], answer: "16", explanation: "9 + 7 = 16 peas in all." },
    { question: "15 brinjals - 5 brinjals = ?", options: ["5", "8", "10", "11"], answer: "10", explanation: "15 - 5 = 10 brinjals left." },
    { question: "Which has more: 12 or 9?", options: ["9", "10", "11", "12"], answer: "12", explanation: "12 is bigger than 9, so 12 is more." },
    { question: "Which has less: 7 or 13?", options: ["6", "7", "12", "13"], answer: "7", explanation: "7 is smaller than 13, so 7 is less." },
    { question: "18 - 9 = ?", options: ["7", "8", "9", "10"], answer: "9", explanation: "18 - 9 = 9." },
    { question: "10 + 9 = ?", options: ["17", "18", "19", "20"], answer: "19", explanation: "10 + 9 = 19." }
  ],
  revision: [
    "Addition (+) puts two groups together to find the total.",
    "Subtraction (-) takes away some things to find how many are left.",
    "The equals sign (=) means 'is the same as'.",
    "More means a bigger number or a larger group.",
    "Less means a smaller number or a smaller group.",
    "Count vegetables on the farm and add or subtract up to 20."
  ]
};

window.mathClass1Ch6 = mathClass1Ch6;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mathClass1Ch6;
}
