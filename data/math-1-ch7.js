const mathClass1Ch7 = {
  learn: {
    title: "What this chapter teaches",
    teaching: "This chapter teaches measurement — longer and shorter, taller and shorter, heavier and lighter, more or less. We compare two things to see which is more or less.",
    understand: "Lina's family compares things. A pencil is longer than a crayon. An elephant is heavier than a cat. A giraffe is taller than a dog. We use words like longer, shorter, taller, heavier, lighter to compare.",
    vocabulary: [
      { word: "longer", meaning: "bigger from end to end" },
      { word: "shorter", meaning: "smaller from end to end" },
      { word: "taller", meaning: "higher from bottom to top" },
      { word: "heavier", meaning: "weighs more" },
      { word: "lighter", meaning: "weighs less" },
      { word: "compare", meaning: "to see which is more or less" }
    ],
    recap: "Longer vs shorter, taller vs shorter, heavier vs lighter. Always compare two things."
  },
  examples: [
    {
      title: "The pencil is longer than the crayon.",
      image: "assets/math/ch7/long-short.webp",
      steps: [
        "Step 1: Look at the pencil and the crayon.",
        "Step 2: Compare them end to end.",
        "Step 3: The pencil is longer than the crayon."
      ],
      answer: "longer"
    },
    {
      title: "The elephant is heavier than the cat.",
      image: "assets/math/ch7/heavy-light.webp",
      steps: [
        "Step 1: An elephant weighs a lot.",
        "Step 2: A cat weighs very little.",
        "Step 3: The elephant is heavier than the cat."
      ],
      answer: "heavier"
    },
    {
      title: "The giraffe is taller than the dog.",
      image: "assets/math/ch7/tall-short.webp",
      steps: [
        "Step 1: A giraffe grows very tall.",
        "Step 2: A dog is much shorter.",
        "Step 3: The giraffe is taller than the dog."
      ],
      answer: "taller"
    },
    {
      title: "Which is longer: a bus or a car?",
      image: "assets/math/ch7/bus-car.webp",
      steps: [
        "Step 1: A bus is a big vehicle.",
        "Step 2: A car is smaller than a bus.",
        "Step 3: A bus is longer than a car."
      ],
      answer: "bus"
    },
    {
      title: "Which is heavier: an apple or a watermelon?",
      image: "assets/math/ch7/apple-watermelon.webp",
      steps: [
        "Step 1: An apple is light.",
        "Step 2: A watermelon is big and heavy.",
        "Step 3: A watermelon is heavier than an apple."
      ],
      answer: "watermelon"
    },
    {
      title: "Which is shorter: a pencil or a ruler?",
      image: "assets/math/ch7/pencil-ruler.webp",
      steps: [
        "Step 1: A pencil is short.",
        "Step 2: A ruler is longer than a pencil.",
        "Step 3: A pencil is shorter than a ruler."
      ],
      answer: "pencil"
    }
  ],
  visual: [
    { image: "assets/math/ch7/long-short.webp", text: "The pencil is *LONGER* than the crayon." },
    { image: "assets/math/ch7/heavy-light.webp", text: "The elephant is *HEAVIER* than the cat." },
    { image: "assets/math/ch7/tall-short.webp", text: "The giraffe is *TALLER* than the dog." },
    { image: "assets/math/ch7/bus-car.webp", text: "A bus is *LONGER* than a car." },
    { image: "assets/math/ch7/apple-watermelon.webp", text: "A watermelon is *HEAVIER* than an apple." }
  ],
  practice: [
    { question: "The pencil is ___ than the crayon. (longer/shorter)", answer: "longer" },
    { question: "The elephant is ___ than the cat. (heavier/lighter)", answer: "heavier" },
    { question: "The giraffe is ___ than the dog. (taller/shorter)", answer: "taller" },
    { question: "The bus is ___ than a car. (longer/shorter)", answer: "longer" },
    { question: "An apple is ___ than a watermelon. (heavier/lighter)", answer: "lighter" },
    { question: "A mouse is ___ than an elephant. (heavier/lighter)", answer: "lighter" },
    { question: "A tree is ___ than a flower. (taller/shorter)", answer: "taller" },
    { question: "A spoon is ___ than a knife. (longer/shorter)", answer: "shorter" },
    { question: "A whale is ___ than a fish. (heavier/lighter)", answer: "heavier" },
    { question: "A cat is ___ than a dog. (smaller/bigger)", answer: "smaller" }
  ],
  quiz: [
    { question: "Which is longer?", options: ["pencil", "crayon", "eraser", "pin"], answer: "pencil", explanation: "A pencil is longer than a crayon." },
    { question: "Which is heavier?", options: ["cat", "elephant", "mouse", "bird"], answer: "elephant", explanation: "An elephant is much heavier than a cat." },
    { question: "Which is taller?", options: ["dog", "giraffe", "cat", "rabbit"], answer: "giraffe", explanation: "A giraffe is taller than a dog." },
    { question: "Which is shorter?", options: ["bus", "car", "bicycle", "train"], answer: "bicycle", explanation: "A bicycle is shorter than a bus, car, or train." },
    { question: "Which is lighter?", options: ["apple", "watermelon", "pumpkin", "melon"], answer: "apple", explanation: "An apple is lighter than a watermelon." },
    { question: "Which is longer?", options: ["spoon", "knife", "fork", "stick"], answer: "stick", explanation: "A stick is longer than a spoon, knife, or fork." },
    { question: "Which is shorter?", options: ["tree", "flower", "building", "hill"], answer: "flower", explanation: "A flower is shorter than a tree, building, or hill." },
    { question: "Which is heavier?", options: ["fish", "whale", "duck", "bird"], answer: "whale", explanation: "A whale is much heavier than a fish." }
  ],
  revision: [
    "Longer — bigger from end to end",
    "Shorter — smaller from end to end",
    "Taller — higher from bottom to top",
    "Heavier — weighs more",
    "Lighter — weighs less",
    "Compare two things: which is longer, taller, heavier?"
  ]
};

window.mathClass1Ch7 = mathClass1Ch7;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mathClass1Ch7;
}
