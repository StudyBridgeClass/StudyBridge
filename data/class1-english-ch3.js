const class1EnglishCh3 = {
  summary: {
    short: "Chapter 3 'Picture Time' shows a busy forest picture with many animals and rhymes with five little monkeys.",
    detailed: "In 'Picture Time', we look at a picture of a forest where a lion, fox, deer, monkey, jackal, birds, and snakes live together. The page also teaches the rhyme 'Five Little Monkeys', in which five little monkeys jump on the bed and have fun with a crocodile. Looking at pictures and rhymes helps us learn new animal names and words."
  },
  characters: [
    { name: "The Lion", description: "The king of the forest, seen in the picture." },
    { name: "The Fox", description: "A clever animal that lives in the forest." },
    { name: "The Deer", description: "A gentle animal with long legs and a long neck." },
    { name: "The Monkey", description: "A clever animal that climbs trees." },
    { name: "The Jackal", description: "A wild animal that lives in the forest." },
    { name: "The Birds", description: "Feathered animals that fly in the sky." },
    { name: "The Snakes", description: "Long, slithering animals that live on the ground." },
    { name: "The Five Little Monkeys", description: "The monkeys in the rhyme who jump on the bed." },
    { name: "The Crocodile", description: "The big animal near the water that the monkeys tease." }
  ],
  mcqs: [
    { q: "What do you see in the picture?", options: ["A forest with many animals", "A busy road", "A sea", "A desert"], correct: 0, explanation: "The picture shows a forest with many animals." },
    { q: "Which animal is called the king of the forest?", options: ["Fox", "Deer", "Lion", "Monkey"], correct: 2, explanation: "The lion is called the king of the forest." },
    { q: "Which animal has a long neck and long legs?", options: ["Fox", "Deer", "Snake", "Jackal"], correct: 1, explanation: "A deer has a long neck and long legs." },
    { q: "Which animal climbs tall trees?", options: ["Snake", "Jackal", "Lion", "Monkey"], correct: 3, explanation: "Monkeys climb tall trees." },
    { q: "Which animal is often shown as clever and sneaky?", options: ["Lion", "Fox", "Deer", "Bird"], correct: 1, explanation: "A fox is often shown as clever and sneaky." },
    { q: "Which animal slithers on the ground?", options: ["Lion", "Snake", "Deer", "Monkey"], correct: 1, explanation: "Snakes slither on the ground." },
    { q: "Which animals can fly in the picture?", options: ["Birds", "Deer", "Snakes", "Monkeys"], correct: 0, explanation: "Birds can fly in the sky." },
    { q: "In the rhyme, what are the five little monkeys doing?", options: ["Jumping on the bed", "Eating lunch", "Sleeping", "Flying"], correct: 0, explanation: "The five little monkeys jump on the bed." },
    { q: "What do the monkeys do when they meet the crocodile?", options: ["Sing a song", "Tease it and jump away", "Eat it", "Hide"], correct: 1, explanation: "The monkeys tease the crocodile and jump away." },
    { q: "How many little monkeys are there in the rhyme?", options: ["Three", "Four", "Five", "Six"], correct: 2, explanation: "There are five little monkeys in the rhyme." }
  ],
  fillInTheBlanks: [
    { q: "The picture shows a ______ full of animals.", answer: "FOREST" },
    { q: "The ______ is called the king of the forest.", answer: "LION" },
    { q: "A ______ has a long neck and long legs.", answer: "DEER" },
    { q: "A ______ climbs tall trees.", answer: "MONKEY" },
    { q: "A ______ slithers on the ground.", answer: "SNAKE" },
    { q: "In the rhyme, five little ______ jump on the bed.", answer: "MONKEYS" },
    { q: "There are ______ little monkeys in the rhyme.", answer: "FIVE" },
    { q: "The monkeys tease a ______.", answer: "CROCODILE" },
    { q: "Birds fly ______ in the sky.", answer: "HIGH" },
    { q: "A ______ lives in a forest.", answer: "ANIMAL" }
  ],
  trueFalse: [
    { q: "The picture shows a forest with many animals.", answer: true },
    { q: "A lion is called the king of the forest.", answer: true },
    { q: "A deer has a long neck.", answer: true },
    { q: "Monkeys climb trees.", answer: true },
    { q: "Snakes fly in the sky.", answer: false },
    { q: "There are six little monkeys in the rhyme.", answer: false },
    { q: "The little monkeys jump on the bed.", answer: true },
    { q: "The monkeys tease the crocodile.", answer: true },
    { q: "Birds can swim in the water.", answer: false },
    { q: "A jackal lives in a forest.", answer: true }
  ],
  importantQuestions: [
    { q: "What animals can you see in the forest picture?", a: "A lion, fox, deer, monkey, jackal, birds, and snakes." },
    { q: "Which animal is called the king of the forest?", a: "The lion." },
    { q: "What are the five little monkeys doing in the rhyme?", a: "They are jumping on the bed." },
    { q: "What do the monkeys do when they meet the crocodile?", a: "They tease it." },
    { q: "How many little monkeys are there in the rhyme?", a: "Five little monkeys." }
  ],
  wordMeanings: [
    { word: "Forest", meaning: "A large area covered with trees." },
    { word: "Animal", meaning: "A living creature that moves, such as a lion or a bird." },
    { word: "King", meaning: "The leader or the most important one." },
    { word: "Deer", meaning: "A gentle animal with long legs and horns." },
    { word: "Monkey", meaning: "A clever animal that climbs trees." },
    { word: "Jackal", meaning: "A wild animal that lives in forests." },
    { word: "Crocodile", meaning: "A big animal with a long mouth that lives near water." },
    { word: "Jump", meaning: "To move up and down with the legs." },
    { word: "Rhyme", meaning: "A poem or song with words that sound alike." },
    { word: "Tease", meaning: "To make fun of someone playfully." }
  ],
  quickRevision: [
    "The picture shows a forest with many animals.",
    "The lion is the king of the forest.",
    "A deer has a long neck and long legs.",
    "Monkeys climb tall trees.",
    "Snakes slither on the ground.",
    "Five little monkeys jump on the bed.",
    "The monkeys tease a crocodile.",
    "Birds fly in the sky."
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = class1EnglishCh3;
}