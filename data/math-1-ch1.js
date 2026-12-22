const mathClass1Ch1 = {
  summary: {
    short: "Chapter 1 teaches position words: on, under, inside, outside, above, below, before, after, and group. These words tell us where things are placed.",
    detailed: "In this chapter, children learn position words that describe where objects or people are. They explore concepts like 'on' (resting on top), 'under' (below something), 'inside' (within something), 'outside' (not within something), 'above' (higher than), 'below' (lower than), 'before' (earlier in time), 'after' (later in time), and 'group' (a set of things). These words help children describe locations and understand directions.",
    recap: "Position words tell us where things are placed. On means resting on top, under means below, inside means within, outside means not within, above means higher, below means lower, before means earlier, after means later, and group means a set of things together."
  },
  characters: [
    { name: "Bijli", description: "A furry cat who loves hiding in different places." },
    { name: "The Child", description: "The narrator who sings the song and looks for Bijli." },
    { name: "The Table", description: "Bijli hides under it sometimes." },
    { name: "The Box", description: "Bijli hides inside it sometimes." },
    { name: "The Chair", description: "Bijli sits on it sometimes." },
    { name: "The Tree", description: "Bijli hides near it sometimes." }
  ],
  vocabulary: [
    { word: "On", meaning: "Resting on top of a surface." },
    { word: "Under", meaning: "Below something, like a cat under a table." },
    { word: "Inside", meaning: "Within something, like a cat inside a box." },
    { word: "Outside", meaning: "Not within something, like a cat outside a box." },
    { word: "Above", meaning: "Higher than something." },
    { word: "Below", meaning: "Lower than something." },
    { word: "Before", meaning: "Earlier in time." },
    { word: "After", meaning: "Later in time." },
    { word: "Group", meaning: "A set of things together." }
  ],
  examples: [
    {
      title: "The red ball is ___ the bed.",
      image: "assets/math/ch1/ball-on-bed.webp",
      steps: [
        "Step 1: See the picture — the ball is on top of the bed.",
        "Step 2: Which position word fits? On (resting on top).",
        "Step 3: The ball is ON the bed."
      ],
      answer: "ON"
    },
    {
      title: "The cat is ___ the car.",
      image: "assets/math/ch1/cat-on-car.webp",
      steps: [
        "Step 1: See the picture — the cat is on top of the car.",
        "Step 2: Which position word fits? On (resting on top).",
        "Step 3: The cat is ON the car."
      ],
      answer: "ON"
    },
    {
      title: "The man is lying ___ the tree.",
      image: "assets/math/ch1/man-under-tree.webp",
      steps: [
        "Step 1: See the picture — the man is below the tree.",
        "Step 2: Which position word fits? Under (below something).",
        "Step 3: The man is UNDER the tree."
      ],
      answer: "UNDER"
    },
    {
      title: "The cow is ___ the house.",
      image: "assets/math/ch1/cow-outside-house.webp",
      steps: [
        "Step 1: See the picture — the cow is not inside the house, it's outside.",
        "Step 2: Which position word fits? Outside (not within something).",
        "Step 3: The cow is OUTSIDE the house."
      ],
      answer: "OUTSIDE"
    },
    {
      title: "How many bogies are BEFORE the red bogie?",
      image: "assets/math/ch1/train-before-after.webp",
      steps: [
        "Look at the train. Find the red bogie in the middle.",
        "The bogie BEFORE the red bogie is the blue one on the LEFT (between the engine and the red bogie).",
        "Count it: 1."
      ],
      answer: "1 bogie"
    },
    {
      title: "How many bogies are AFTER the red bogie?",
      image: "assets/math/ch1/train-before-after.webp",
      steps: [
        "Look at the train. Find the red bogie in the middle.",
        "The bogies AFTER the red bogie are the blue ones on the RIGHT.",
        "Count them: 1, 2."
      ],
      answer: "2 bogies"
    }
  ],
  visual: [
    { image: "assets/math/ch1/ball-on-bed.webp", text: "The ball is *ON* the bed." },
    { image: "assets/math/ch1/cat-on-car.webp", text: "The cat is *ON* the car." },
    { image: "assets/math/ch1/man-under-tree.webp", text: "The man is *UNDER* the tree." },
    { image: "assets/math/ch1/cow-outside-house.webp", text: "The cow is *OUTSIDE* the house." },
    { image: "assets/math/ch1/train-before-after.webp", text: "Bogies are *BEFORE* and *AFTER* the red bogie." }
  ],
  fillInTheBlanks: [
    { q: "The ball is ___ the bed.", answer: "ON" },
    { q: "The cat is ___ the car.", answer: "ON" },
    { q: "The man is lying ___ the tree.", answer: "UNDER" },
    { q: "The cow is ___ the house.", answer: "OUTSIDE" },
    { q: "How many bogies are before the red bogie?", answer: "3" },
    { q: "How many bogies are after the red bogie?", answer: "1" },
    { q: "How many apples? 🍎🍎🍎", answer: "3" },
    { q: "Group the fruits: 🍎🍎 | 🍌🍌🍌 — how many bananas?", answer: "3" },
    { q: "Are these the same group? 🍎🍎 and 🍎🍎🍎", answer: "NO" },
    { q: "Is the ball inside or outside the box? 📦🟠", answer: "INSIDE" }
  ],
  mcqs: [
    { q: "You brush your teeth ______ breakfast.", options: ["After", "Before", "Under", "Inside"], correct: 1, explanation: "You brush BEFORE breakfast because before means earlier in time." },
    { q: "You go to sleep ______ the story.", options: ["Before", "Under", "After", "Inside"], correct: 2, explanation: "You go to sleep AFTER the story because after means later in time." },
    { q: "Which word describes something higher than another?", options: ["Below", "Under", "Above", "Inside"], correct: 2, explanation: "Higher than something means ABOVE." },
    { q: "Which word describes something lower than another?", options: ["Above", "Inside", "Below", "On"], correct: 2, explanation: "Lower than something means BELOW." },
    { q: "Which word tells where Bijli is when she is under the table?", options: ["Inside", "Under", "On", "Near"], correct: 1, explanation: "Below something means UNDER." },
    { q: "Which word tells where the cat is when she is within the box?", options: ["Outside", "Inside", "Under", "Far"], correct: 1, explanation: "Within a box means INSIDE." },
    { q: "Which word tells where the cat is when she rests on the chair?", options: ["Under", "Inside", "On", "Below"], correct: 2, explanation: "Resting on a surface means ON." },
    { q: "Which word means 'close by'?", options: ["Far", "Under", "Near", "Above"], correct: 2, explanation: "Close by means NEAR." }
  ],
  trueFalse: [
    { q: "Under means below something.", answer: true, explanation: "Yes! Under means below something, like a cat under a table." },
    { q: "Inside means outside a box.", answer: false, explanation: "No! Inside means within something, like a toy inside a box — the opposite of outside." },
    { q: "Near means close by.", answer: true, explanation: "Yes! Near means close by, and far means at a distance." },
    { q: "Far means very close.", answer: false, explanation: "No! Far means at a distance, the opposite of near." },
    { q: "On means resting on a surface.", answer: true, explanation: "Yes! On means resting on top of a surface, like a ball on a bed." }
  ],
  importantQuestions: [
    { q: "What is the name of the furry cat?", a: "The furry cat is named Bijli." },
    { q: "What does 'under' mean?", a: "'Under' means below something." },
    { q: "What does 'inside' mean?", a: "'Inside' means within something." },
    { q: "What does 'near' mean?", a: "'Near' means close by." },
    { q: "What does 'far' mean?", a: "'Far' means at a distance." }
  ],
  wordMeanings: [
    { word: "Position", meaning: "Where a person or thing is placed." },
    { word: "Hiding", meaning: "Keeping out of sight." },
    { word: "Furry", meaning: "Covered with soft hair." },
    { word: "Within", meaning: "Inside something." },
    { word: "Distance", meaning: "How far apart two places are." },
    { word: "Surface", meaning: "The top or outside of something." }
  ],
  quickRevision: [
    "Position words tell us WHERE things are: ON = resting on top of a surface (ball on a bed); UNDER = below something (cat under a table); INSIDE = within something (toy inside a box); OUTSIDE = not within something (cow outside a house); ABOVE = higher than something; BELOW = lower than something.",
    "Use ON when something rests on top of a surface, UNDER when it is below something, INSIDE when it is within a container, and OUTSIDE when it is not within that container.",
    "ABOVE and BELOW compare height without touching: ABOVE means higher than something, BELOW means lower than something. (UNDER/ON are used when something sits on or is hidden beneath something.)",
    "Before means earlier in time (you brush your teeth BEFORE breakfast); after means later in time (you go to sleep AFTER the story). Always check what comes first.",
    "Grouping/sorting means putting similar things together — group fruits together, group animals together, or group toys by type — so you can count and compare each group.",
    "Short recap: read the picture carefully, choose the position word that matches (on/under/inside/outside/above/below), and for 'before/after' questions remember before = earlier and after = later."
  ]
};

window.mathClass1Ch1 = mathClass1Ch1;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mathClass1Ch1;
}
