const mathClass1Ch5 = {
  learn: {
    title: "What this chapter teaches",
    teaching: "This chapter teaches how to count things in a group and answer \"how many?\". We count one by one, compare groups with more and less, and count the total when two groups are put together.",
    understand: "Count each object once: 1, 2, 3... The last number tells how many. A group with 5 apples has more than a group with 3 birds. More means a bigger number, less means a smaller number.",
    vocabulary: [
      { word: "count", meaning: "say numbers one by one for each object" },
      { word: "how many", meaning: "the total number of things in a group" },
      { word: "more", meaning: "a bigger number or a larger group" },
      { word: "less", meaning: "a smaller number or a smaller group" },
      { word: "total", meaning: "all the things counted together" },
      { word: "compare", meaning: "see which group has more or less" }
    ],
    recap: "Count one by one to find how many. Compare groups to see which has more or less. Add groups to find the total."
  },
  examples: [
    {
      title: "Count the apples",
      steps: [
        "Step 1: Point to each apple and say 1, 2, 3.",
        "Step 2: The last number tells how many apples there are.",
        "Step 3: There are 3 apples in all."
      ],
      answer: "3"
    },
    {
      title: "Count the birds",
      steps: [
        "Step 1: Count each bird one by one.",
        "Step 2: Say 1, 2, 3, 4 as you count.",
        "Step 3: There are 4 birds in all."
      ],
      answer: "4"
    },
    {
      title: "Count the stars",
      steps: [
        "Step 1: Count each star one by one.",
        "Step 2: Say 1, 2, 3, 4, 5 as you count.",
        "Step 3: There are 5 stars in all."
      ],
      answer: "5"
    },
    {
      title: "Which group has more?",
      steps: [
        "Step 1: Group A has 3 apples. Group B has 5 apples.",
        "Step 2: 5 is bigger than 3.",
        "Step 3: So Group B has more apples."
      ],
      answer: "Group B"
    },
    {
      title: "Which group has less?",
      steps: [
        "Step 1: Group A has 2 birds. Group B has 4 birds.",
        "Step 2: 2 is smaller than 4.",
        "Step 3: So Group A has less birds."
      ],
      answer: "Group A"
    },
    {
      title: "Count the total",
      steps: [
        "Step 1: First group has 2 stars. Second group has 3 stars.",
        "Step 2: Count all together: 1, 2, 3, 4, 5.",
        "Step 3: The total is 5 stars."
      ],
      answer: "5"
    }
  ],
  visual: [
    { filled: 3, empty: 2, text: "3 apples + 2 apples = *5* apples in all" },
    { filled: 4, empty: 1, text: "4 birds + 1 bird = *5* birds in all" },
    { filled: 2, empty: 3, text: "2 stars + 3 stars = *5* stars in all" },
    { filled: 1, empty: 4, text: "1 apple + 4 apples = *5* apples in all" },
    { filled: 5, empty: 0, text: "5 birds + 0 birds = *5* birds in all" }
  ],
  practice: [
    { question: "How many apples are there?", answer: "3" },
    { question: "How many birds are there?", answer: "4" },
    { question: "How many stars are there?", answer: "5" },
    { question: "How many in all?", answer: "5" },
    { question: "Which has more: 3 or 5?", answer: "5" },
    { question: "Which has less: 2 or 4?", answer: "2" },
    { question: "Count: 1, 2, 3, ___", answer: "4" },
    { question: "Count: 4, 5, ___", answer: "6" },
    { question: "How many in all: 2 + 3?", answer: "5" },
    { question: "How many in all: 1 + 4?", answer: "5" }
  ],
  quiz: [
    { question: "How many apples are shown?", options: ["2", "3", "4", "5"], answer: "3", explanation: "Count the apples: 1, 2, 3. There are 3 apples." },
    { question: "How many birds are shown?", options: ["3", "4", "5", "6"], answer: "4", explanation: "Count the birds: 1, 2, 3, 4. There are 4 birds." },
    { question: "Which number is more: 3 or 5?", options: ["2", "3", "5", "6"], answer: "5", explanation: "5 is bigger than 3, so 5 is more." },
    { question: "Which number is less: 2 or 4?", options: ["1", "2", "3", "4"], answer: "2", explanation: "2 is smaller than 4, so 2 is less." },
    { question: "Count in all: 2 apples + 3 apples", options: ["4", "5", "6", "7"], answer: "5", explanation: "2 + 3 = 5 apples in all." },
    { question: "What comes after 3 when counting?", options: ["2", "3", "4", "5"], answer: "4", explanation: "After 3 comes 4." },
    { question: "How many stars are shown?", options: ["4", "5", "6", "7"], answer: "5", explanation: "Count the stars: 1, 2, 3, 4, 5. There are 5 stars." },
    { question: "Count in all: 1 bird + 4 birds", options: ["3", "4", "5", "6"], answer: "5", explanation: "1 + 4 = 5 birds in all." }
  ],
  revision: [
    "Count one by one to find how many things are in a group.",
    "The last number you say tells how many there are in all.",
    "More means a bigger number or a larger group.",
    "Less means a smaller number or a smaller group.",
    "Add two groups to find the total.",
    "Practice counting apples, birds and stars every day."
  ]
};

window.mathClass1Ch5 = mathClass1Ch5;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mathClass1Ch5;
}
