const mathClass1Ch2 = {
  summary: {
    short: "Chapter 2 teaches long vs short and round vs not round. Children learn to compare lengths and identify round shapes.",
    detailed: "In this chapter, children explore two ideas: length and shape. They learn to say whether something is long or short by comparing it with other things. They also learn to spot round shapes — things like a ball, a wheel, or a face that are curved all around — and tell them apart from shapes that are not round.",
    recap: "Long means greater in length; short means smaller in length. Round means curved all around like a ball or a wheel; not round means it has edges or corners."
  },
  characters: [
    { name: "Raju", description: "A child who compares things around him — long pencil, short crayon, round ball." },
    { name: "The Bottle", description: "A long bottle used to compare length." },
    { name: "The Pencil", description: "A long pencil used to compare length." },
    { name: "The Ball", description: "A round ball used to show round shapes." },
    { name: "The Face", description: "A round face used to show round shapes." }
  ],
  vocabulary: [
    { word: "Long", meaning: "Greater in length — like a pencil or a bottle." },
    { word: "Short", meaning: "Smaller in length — like a crayon or a stub." },
    { word: "Round", meaning: "Curved all around — like a ball or a wheel." },
    { word: "Not round", meaning: "Has edges or corners — like a box or a book." },
    { word: "Compare", meaning: "Look at two things and say which is longer, shorter, rounder, or not round." }
  ],
  examples: [
    {
      title: "The pencil is ___ than the crayon.",
      image: "assets/math/ch2/long-pencil.webp",
      steps: [
        "Step 1: See the picture — the pencil is longer than the crayon.",
        "Step 2: Which word fits? Long (greater in length).",
        "Step 3: The pencil is LONGER than the crayon."
      ],
      answer: "LONGER"
    },
    {
      title: "The bottle is ___ than the cup.",
      image: "assets/math/ch2/long-bottle.webp",
      steps: [
        "Step 1: See the picture — the bottle is longer than the cup.",
        "Step 2: Which word fits? Long (greater in length).",
        "Step 3: The bottle is LONGER than the cup."
      ],
      answer: "LONGER"
    },
    {
      title: "The ball is ___.",
      image: "assets/math/ch2/round-ball.webp",
      steps: [
        "Step 1: See the picture — the ball is curved all around.",
        "Step 2: Which word fits? Round (curved all around).",
        "Step 3: The ball is ROUND."
      ],
      answer: "ROUND"
    },
    {
      title: "The face is ___.",
      image: "assets/math/ch2/round-face.webp",
      steps: [
        "Step 1: See the picture — the face is curved all around.",
        "Step 2: Which word fits? Round (curved all around).",
        "Step 3: The face is ROUND."
      ],
      answer: "ROUND"
    },
    {
      title: "Match the shapes — which one is not round?",
      image: "assets/math/ch2/match-shapes.webp",
      steps: [
        "Step 1: Look at the shapes in the picture.",
        "Step 2: Find the one that is not curved all around — it has corners.",
        "Step 3: That shape is NOT ROUND."
      ],
      answer: "NOT ROUND"
    }
  ],
  visual: [
    { image: "assets/math/ch2/long-pencil.webp", text: "The pencil is *LONG*." },
    { image: "assets/math/ch2/long-bottle.webp", text: "The bottle is *LONG*." },
    { image: "assets/math/ch2/round-ball.webp", text: "The ball is *ROUND*." },
    { image: "assets/math/ch2/round-face.webp", text: "The face is *ROUND*." },
    { image: "assets/math/ch2/match-shapes.webp", text: "Match shapes: some are round, some are *NOT ROUND*." }
  ],
  fillInTheBlanks: [
    { q: "The pencil is ___ than the crayon.", answer: "LONG" },
    { q: "The bottle is ___ than the cup.", answer: "LONG" },
    { q: "The ball is ___.", answer: "ROUND" },
    { q: "The face is ___.", answer: "ROUND" },
    { q: "A box is ___ round.", answer: "NOT" }
  ],
  trueFalse: [
    { q: "Long means greater in length.", answer: true, explanation: "Yes! Long means something has greater length, like a pencil or a bottle." },
    { q: "Short means greater in length.", answer: false, explanation: "No! Short means smaller in length, the opposite of long." },
    { q: "Round means curved all around.", answer: true, explanation: "Yes! Round means curved all around, like a ball or a wheel." },
    { q: "A box is round.", answer: false, explanation: "No! A box has corners and edges, so it is not round." },
    { q: "A pencil is longer than a crayon.", answer: true, explanation: "Yes! A pencil is longer than a crayon." }
  ],
  mcqs: [
    { q: "Which word means greater in length?", options: ["Short", "Long", "Round", "Small"], correct: 1, explanation: "Long means greater in length." },
    { q: "Which word means smaller in length?", options: ["Long", "Short", "Round", "Big"], correct: 1, explanation: "Short means smaller in length." },
    { q: "Which of these is round?", options: ["Box", "Book", "Ball", "Table"], correct: 2, explanation: "A ball is curved all around, so it is round." },
    { q: "Which of these is not round?", options: ["Ball", "Wheel", "Face", "Box"], correct: 3, explanation: "A box has corners, so it is not round." },
    { q: "The pencil is ___ than the crayon.", options: ["Short", "Long", "Round", "Small"], correct: 1, explanation: "A pencil is longer than a crayon." }
  ],
  importantQuestions: [
    { q: "What does 'long' mean?", a: "'Long' means greater in length." },
    { q: "What does 'short' mean?", a: "'Short' means smaller in length." },
    { q: "What does 'round' mean?", a: "'Round' means curved all around." },
    { q: "Is a ball round?", a: "Yes, a ball is round." },
    { q: "Is a box round?", a: "No, a box is not round because it has corners." }
  ],
  wordMeanings: [
    { word: "Long", meaning: "Greater in length." },
    { word: "Short", meaning: "Smaller in length." },
    { word: "Round", meaning: "Curved all around." },
    { word: "Compare", meaning: "Look at two things and say how they differ." },
    { word: "Length", meaning: "How long or short something is." }
  ],
  quickRevision: [
    "Long means greater in length — like a pencil or a bottle. Short means smaller in length.",
    "Round means curved all around — like a ball, a wheel, or a face.",
    "Not round means it has edges or corners — like a box or a book.",
    "Compare two things to say which is longer or shorter.",
    "Short recap: long = more length, short = less length, round = curved all around, not round = has corners."
  ]
};

window.mathClass1Ch2 = mathClass1Ch2;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mathClass1Ch2;
}
