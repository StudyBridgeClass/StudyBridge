const mathClass1Ch3 = {
  summary: {
    short: "Chapter 3: Mango Treat teaches numbers from 1 to 9 and the concept of 'one more'.",
    detailed: "In this chapter, children learn to count from 1 to 9 through the story of a mango treat. They learn that adding one more object to a group increases the total count by one. The chapter uses animals and insects like squirrels, birds, parrots, butterflies, and bees to help children practice counting and recognize numbers 1-9 in order.",
    recap: "Numbers 1, 2, 3, 4, 5, 6, 7, 8, and 9 are used to count objects. 'One more' means adding one to the current number to get the next number."
  },
  characters: [
    { name: "Squirrel", description: "The first animal seen in the story, representing number 1." },
    { name: "Bird", description: "Joins the squirrel to show that 1 and one more make 2." },
    { name: "Parrot", description: "Joins the group to show that 2 and one more make 3." },
    { name: "Butterfly", description: "Joins the group to show that 3 and one more make 4." },
    { name: "Bees", description: "A group of five bees used to teach the number 5." }
  ],
  vocabulary: [
    { word: "Count", meaning: "To find the number of things in a group." },
    { word: "One more", meaning: "Adding one more to a number." },
    { word: "Number", meaning: "A symbol used to show how many things there are." },
    { word: "More", meaning: "A larger amount of something." },
    { word: "Less", meaning: "A smaller amount of something." },
    { word: "Equal", meaning: "The same number or amount." },
    { word: "Order", meaning: "Arranging numbers one after another (1, 2, 3...)." },
    { word: "Group", meaning: "A collection of things put together." }
  ],
  examples: [
    {
      title: "One squirrel in the tree.",
      image: "assets/math/ch3/number-1.webp",
      steps: [
        "Step 1: Look at the tree in the picture.",
        "Step 2: Count how many squirrels you see.",
        "Step 3: There is only 1 squirrel."
      ],
      answer: "1"
    },
    {
      title: "One more bird joins.",
      image: "assets/math/ch3/number-2.webp",
      steps: [
        "Step 1: We had 1 squirrel.",
        "Step 2: Now 1 bird comes to join.",
        "Step 3: 1 and one more make 2."
      ],
      answer: "2"
    },
    {
      title: "One more parrot joins.",
      image: "assets/math/ch3/number-3.webp",
      steps: [
        "Step 1: We had 2 friends (1 squirrel + 1 bird).",
        "Step 2: 1 parrot joins them.",
        "Step 3: 2 and one more make 3."
      ],
      answer: "3"
    },
    {
      title: "One more butterfly joins.",
      image: "assets/math/ch3/number-4.webp",
      steps: [
        "Step 1: We had 3 friends now.",
        "Step 2: 1 butterfly joins the group.",
        "Step 3: 3 and one more make 4."
      ],
      answer: "4"
    },
    {
      title: "How many bees are there?",
      image: "assets/math/ch3/number-5.webp",
      steps: [
        "Step 1: Count each bee on the flower.",
        "Step 2: 1, 2, 3, 4, 5.",
        "Step 3: There are 5 bees."
      ],
      answer: "5"
    },
    {
      title: "Count the mangoes.",
      image: "assets/math/ch3/number-6.webp",
      steps: [
        "Step 1: Count the mangoes in the basket.",
        "Step 2: 1, 2, 3, 4, 5, 6.",
        "Step 3: There are 6 mangoes."
      ],
      answer: "6"
    }
  ],
  visual: [
    { image: "assets/math/ch3/number-1.webp", text: "1 squirrel eats a mango. *ONE*" },
    { image: "assets/math/ch3/number-2.webp", text: "1 squirrel + 1 bird = *TWO*" },
    { image: "assets/math/ch3/number-3.webp", text: "2 + 1 more = *THREE*" },
    { image: "assets/math/ch3/number-5.webp", text: "*FIVE* fingers on one hand" },
    { image: "assets/math/ch3/number-9.webp", text: "9 animals ate the mango. *NINE*" }
  ],
  fillInTheBlanks: [
    { q: "How many suns are in the sky? (write a number: 1, 2, 3...)", answer: "1" },
    { q: "How many eyes do you have? (write a number: 1, 2, 3...)", answer: "2" },
    { q: "How many wheels does a tricycle have? (write a number: 1, 2, 3...)", answer: "3" },
    { q: "How many legs does a chair have? (write a number: 1, 2, 3...)", answer: "4" },
    { q: "5 and 1 more make ___. (write a number: 1, 2, 3...)", answer: "6" },
    { q: "What is the biggest number from 1 to 9? (write a number: 1, 2, 3...)", answer: "9" },
    { q: "How many fingers are on one hand? (write a number: 1, 2, 3...)", answer: "5" },
    { q: "2 and 1 more make ___. (write a number: 1, 2, 3...)", answer: "3" },
    { q: "3 and 1 more make ___. (write a number: 1, 2, 3...)", answer: "4" },
    { q: "4 and 1 more make ___. (write a number: 1, 2, 3...)", answer: "5" }
  ],
  trueFalse: [
    { q: "1 and one more make 2.", answer: true, explanation: "Yes! Adding 1 to 1 gives 2." },
    { q: "3 and one more make 5.", answer: false, explanation: "No! 3 and one more make 4." },
    { q: "There are 5 fingers on one hand.", answer: true, explanation: "Yes! We have 5 fingers on one hand." },
    { q: "9 is smaller than 1.", answer: false, explanation: "No! 9 is bigger than 1." },
    { q: "Counting means finding the number of things.", answer: true, explanation: "Yes! That is what counting means." }
  ],
  mcqs: [
    { q: "What comes after 1?", options: ["2", "3", "4", "0"], correct: 0, explanation: "2 comes immediately after 1." },
    { q: "What is 4 and one more?", options: ["3", "5", "6", "4"], correct: 1, explanation: "4 + 1 = 5." },
    { q: "How many mangoes are 5 and one more?", options: ["4", "5", "6", "7"], correct: 2, explanation: "5 and one more make 6." },
    { q: "Which number is the smallest?", options: ["5", "3", "1", "9"], correct: 2, explanation: "1 is the smallest number among these." },
    { q: "Which number is the largest?", options: ["1", "5", "8", "9"], correct: 3, explanation: "9 is the largest one-digit number." },
    { q: "What is 2 and one more?", options: ["1", "2", "3", "4"], correct: 2, explanation: "2 + 1 = 3." },
    { q: "How many legs does an insect usually have?", options: ["2", "4", "6", "8"], correct: 2, explanation: "Most insects have 6 legs." },
    { q: "Count the letters in the word 'MANGO'.", options: ["4", "5", "6", "7"], correct: 1, explanation: "M-A-N-G-O has 5 letters." }
  ],
  importantQuestions: [
    { q: "What is one more than 5?", a: "One more than 5 is 6." },
    { q: "What is one more than 8?", a: "One more than 8 is 9." },
    { q: "How many fingers do you have in total (both hands)?", a: "We have 10 fingers, but the numbers we learned are 1 to 9." },
    { q: "What comes before 2?", a: "1 comes before 2." },
    { q: "Count from 1 to 5.", a: "1, 2, 3, 4, 5." }
  ],
  wordMeanings: [
    { word: "Count", meaning: "Finding the number of objects." },
    { word: "Number", meaning: "A symbol used for counting." },
    { word: "One more", meaning: "The next number (adding 1)." },
    { word: "Order", meaning: "The sequence 1, 2, 3..." },
    { word: "More", meaning: "A larger number." }
  ],
  quickRevision: [
    "We use numbers 1 to 9 for counting objects around us.",
    "Counting starts from 1 and goes up to 9.",
    "'One more' means adding 1 to get the next number.",
    "1 and one more make 2; 2 and one more make 3.",
    "The order of numbers is 1, 2, 3, 4, 5, 6, 7, 8, 9.",
    "We can count anything like animals, fruits, or fingers!"
  ]
};

window.mathClass1Ch3 = mathClass1Ch3;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mathClass1Ch3;
}
