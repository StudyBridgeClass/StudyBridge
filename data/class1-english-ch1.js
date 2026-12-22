const class1EnglishCh1 = {
  summary: {
    short: "Chapter 1 'Two Little Hands' is a poem about a child using their body parts to interact with the world.",
    detailed: "In the poem 'Two Little Hands', a child learns about their body parts. Two little hands clap, two little legs tap, two little eyes are wide open, and one little nose smells things. They also have one little mouth that can eat food. It is a simple, rhythmic poem for young learners to understand basic body parts and their functions."
  },
  characters: [
    { name: "The Child", description: "The narrator who learns about body parts." },
    { name: "Hands", description: "Two little hands used for clapping." },
    { name: "Legs", description: "Two little legs used for tapping." },
    { name: "Eyes", description: "Two little eyes used for seeing." },
    { name: "Nose", description: "One little nose used for smelling." },
    { name: "Mouth", description: "One little mouth used for eating." }
  ],
  mcqs: [
    { q: "How many hands are mentioned?", options: ["One", "Two", "Three", "Four"], correct: 1, explanation: "The poem says 'two little hands'." },
    { q: "What do the hands do?", options: ["Tap", "Clap", "Eat", "See"], correct: 1, explanation: "Hands clap." },
    { q: "How many legs are mentioned?", options: ["One", "Two", "Three", "Four"], correct: 1, explanation: "The poem says 'two little legs'." },
    { q: "What do the legs do?", options: ["Clap", "Tap", "See", "Smell"], correct: 1, explanation: "Legs tap." },
    { q: "What do the eyes do?", options: ["Open wide", "Clap", "Tap", "Eat"], correct: 0, explanation: "Eyes are open wide." },
    { q: "How many noses are mentioned?", options: ["One", "Two", "Three", "Four"], correct: 0, explanation: "One little nose." },
    { q: "What does the nose do?", options: ["Eat", "Smell", "Clap", "Tap"], correct: 1, explanation: "Nose smells." },
    { q: "How many mouths are mentioned?", options: ["One", "Two", "Three", "Four"], correct: 0, explanation: "One little mouth." },
    { q: "What does the mouth do?", options: ["Eat", "See", "Tap", "Clap"], correct: 0, explanation: "Mouth eats." },
    { q: "Is this poem about body parts?", options: ["Yes", "No", "Maybe", "Sometimes"], correct: 0, explanation: "Yes, it is about body parts." }
  ],
  fillInTheBlanks: [
    { q: "Two little hands ______.", answer: "CLAP" },
    { q: "Two little legs ______.", answer: "TAP" },
    { q: "Two little eyes are ______.", answer: "OPEN WIDE" },
    { q: "One little nose ______.", answer: "SMELLS" },
    { q: "One little mouth can ______.", answer: "EAT" },
    { q: "I have ______ little hands.", answer: "TWO" },
    { q: "I have ______ little nose.", answer: "ONE" },
    { q: "The hands ______ together.", answer: "CLAP" },
    { q: "The legs ______ on the floor.", answer: "TAP" },
    { q: "My mouth is used to ______.", answer: "EAT" }
  ],
  trueFalse: [
    { q: "We have two hands.", answer: true },
    { q: "We clap with our legs.", answer: false },
    { q: "We tap with our hands.", answer: false },
    { q: "We have two eyes.", answer: true },
    { q: "We smell with our nose.", answer: true },
    { q: "We eat with our nose.", answer: false },
    { q: "We eat with our mouth.", answer: true },
    { q: "The poem mentions one mouth.", answer: true },
    { q: "The poem mentions three noses.", answer: false },
    { q: "Body parts help us do things.", answer: true }
  ],
  importantQuestions: [
    { q: "How many hands does a child have?", a: "Two hands." },
    { q: "What do the hands do?", a: "They clap." },
    { q: "How many legs does a child have?", a: "Two legs." },
    { q: "What do the legs do?", a: "They tap." },
    { q: "What is the function of the nose?", a: "To smell." },
    { q: "What is the function of the mouth?", a: "To eat." },
    { q: "Are the eyes open wide?", a: "Yes, they are." },
    { q: "What is the poem about?", a: "Body parts and their functions." }
  ],
  wordMeanings: [
    { word: "Clap", meaning: "To strike palms together." },
    { word: "Tap", meaning: "To strike lightly." },
    { word: "Smell", meaning: "To detect scent with the nose." },
    { word: "Eat", meaning: "To consume food." },
    { word: "Wide", meaning: "Full extent." },
    { word: "Body", meaning: "The physical form." },
    { word: "Part", meaning: "A piece of a whole." },
    { word: "Open", meaning: "Not shut." }
  ],
  quickRevision: [
    "Two hands for clapping.",
    "Two legs for tapping.",
    "Two eyes for seeing.",
    "One nose for smelling.",
    "One mouth for eating.",
    "Body parts are useful."
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = class1EnglishCh1;
}
