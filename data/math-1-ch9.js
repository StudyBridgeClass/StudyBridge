const mathClass1Ch9 = {
  learn: {
    title: "What this chapter teaches",
    teaching: "This chapter teaches about patterns. A pattern is when things repeat in a certain order — like shapes, colors, or objects. We learn to see the pattern and find what comes next. Patterns are in everything — on clothes, in nature, and in games.",
    understand: "A pattern is when something repeats. For example: red-blue-red-blue-red... The pattern is 'red then blue'. To find what comes next, we look at what happened before. If red-blue-red-blue came before, then red comes next. Patterns help us see order in the world.",
    vocabulary: [
      { word: "pattern", meaning: "things that repeat in a certain order" },
      { word: "repeat", meaning: "to happen again and again" },
      { word: "order", meaning: "the way things are arranged" },
      { word: "shape", meaning: "the form or outline of something" },
      { word: "color", meaning: "the way something looks like red, blue, green" },
      { word: "missing", meaning: "something that is not there" }
    ],
    recap: "A pattern is when things repeat. Look at the order: red-blue-red-blue. The next one is red. Patterns are in our daily life."
  },
  examples: [
    {
      title: "🔴🔵🔴🔵🔴",
      steps: [
        "Step 1: Look at the colors: red, blue, red, blue, red.",
        "Step 2: The pattern is red then blue. It repeats.",
        "Step 3: What comes after the last red? Blue comes next."
      ],
      answer: "🔵"
    },
    {
      title: "A B A B A",
      steps: [
        "Step 1: Look at the letters: A, B, A, B, A.",
        "Step 2: The pattern is A then B. It repeats.",
        "Step 3: What comes after the last A? B comes next."
      ],
      answer: "B"
    },
    {
      title: "🔺🔺🔵🔺🔺🔵",
      steps: [
        "Step 1: Look at the shapes: triangle, triangle, blue, triangle, triangle, blue.",
        "Step 2: The pattern is triangle-triangle-blue. It repeats.",
        "Step 3: What comes after the last blue? Triangle comes next."
      ],
      answer: "🔺"
    },
    {
      title: "1 2 1 2 1",
      steps: [
        "Step 1: Look at the numbers: 1, 2, 1, 2, 1.",
        "Step 2: The pattern is 1 then 2. It repeats.",
        "Step 3: What comes after the last 1? 2 comes next."
      ],
      answer: "2"
    },
    {
      title: "🔴🔵🔴🔵🔴🔵",
      steps: [
        "Step 1: Look at the colors: red, blue, red, blue, red, blue.",
        "Step 2: The pattern is red then blue. It repeats.",
        "Step 3: What comes after the last blue? Red comes next."
      ],
      answer: "🔴"
    }
  ],
  visual: [
    { text: "🔴🔵🔴🔵🔴🔵 (next is 🔴)" },
    { text: "A B A B A B (next is B)" },
    { text: "🔺🔺🔵🔺🔺🔵 (next is 🔺)" },
    { text: "1 2 1 2 1 2 (next is 2)" },
    { text: "🔴🔴🔵🔴🔴🔵 (next is 🔴)" },
    { text: "A A B A A B (next is A)" }
  ],
  practice: [
    { question: "What comes next? 🔴🔵🔴🔵🔴", answer: "🔵" },
    { question: "What comes next? A B A B A", answer: "B" },
    { question: "What comes next? 🔺🔺🔵🔺🔺", answer: "🔵" },
    { question: "What comes next? 1 2 1 2 1", answer: "2" },
    { question: "What comes next? 🔴🔵🔴🔵🔴🔵", answer: "🔴" },
    { question: "What comes next? A A B A A B", answer: "A" },
    { question: "What comes next? 🔺🔵🔺🔵🔺🔵", answer: "🔺" },
    { question: "What comes next? 1 2 1 2 1 2", answer: "1" }
  ],
  quiz: [
    { question: "What is the next color in 🔴🔵🔴🔵🔴?", options: ["🔴", "🔵", "🔺", "1"], answer: "🔵", explanation: "The pattern is red then blue. After red comes blue." },
    { question: "What comes next in A B A B A?", options: ["A", "B", "C", "1"], answer: "B", explanation: "The pattern is A then B. After A comes B." },
    { question: "What is the next shape in 🔺🔺🔵🔺🔺?", options: ["🔺", "🔵", "🔴", "2"], answer: "🔵", explanation: "The pattern is triangle-triangle-blue. After two triangles comes blue." },
    { question: "What comes next in 1 2 1 2 1?", options: ["1", "2", "3", "4"], answer: "2", explanation: "The pattern is 1 then 2. After 1 comes 2." },
    { question: "What is the next color in 🔴🔵🔴🔵🔴🔵?", options: ["🔴", "🔵", "🔺", "🔵🔵"], answer: "🔴", explanation: "The pattern is red then blue. After blue comes red." },
    { question: "What comes next in A A B A A B?", options: ["A", "B", "C", "1"], answer: "A", explanation: "The pattern is A-A-B. After B comes A." }
  ],
  revision: [
    "A pattern is when things repeat",
    "Look at the order: red-blue-red-blue",
    "Find what comes next by repeating the pattern",
    "Patterns are in our daily life",
    "Colors, shapes, and numbers can make patterns"
  ]
};

window.mathClass1Ch9 = mathClass1Ch9;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mathClass1Ch9;
}
