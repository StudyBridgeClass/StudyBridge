const mathClass1Ch8 = {
  learn: {
    title: "What this chapter teaches",
    teaching: "This chapter teaches two-digit numbers from 21 to 99. Each number has two parts — tens and ones. In 35, 3 is tens, 5 is ones. 35 = 30 + 5. We learn to count from 21 to 99, read numbers, and compare them.",
    understand: "A number like 35 is 'thirty-five'. Three tens (30) + five ones (5) = 35. 47 is 'forty-seven' (4 tens + 7 ones). 99 is the biggest two-digit number — nine tens + nine ones. Numbers 21 to 99 have a tens digit and a ones digit.",
    vocabulary: [
      { word: "two-digit", meaning: "a number with two digits like 35 or 99" },
      { word: "tens", meaning: "groups of 10 — the first digit tells tens" },
      { word: "ones", meaning: "single units — the second digit tells ones" },
      { word: "place value", meaning: "the value of a digit based on its position" },
      { word: "compare", meaning: "see which number is bigger or smaller" },
      { word: "counting", meaning: "saying numbers in order" }
    ],
    recap: "Two-digit numbers have tens and ones. 35 = 3 tens + 5 ones. Numbers go 21, 22, 23... up to 99."
  },
  examples: [
    {
      title: "21 = 2 tens + 1 one",
      tens: 2,
      ones: 1,
      steps: [
        "Step 1: Look at the number 21.",
        "Step 2: It has 2 tens (20) and 1 one.",
        "Step 3: So, 20 + 1 = 21."
      ],
      answer: "21"
    },
    {
      title: "35 = 3 tens + 5 ones",
      tens: 3,
      ones: 5,
      steps: [
        "Step 1: Look at the number 35.",
        "Step 2: It has 3 tens (30) and 5 ones.",
        "Step 3: So, 30 + 5 = 35."
      ],
      answer: "35"
    },
    {
      title: "50 = 5 tens + 0 ones",
      tens: 5,
      ones: 0,
      steps: [
        "Step 1: Look at the number 50.",
        "Step 2: It has 5 tens and no extra ones.",
        "Step 3: So, 50 is exactly 5 tens."
      ],
      answer: "50"
    },
    {
      title: "42 has ___ tens",
      tens: 4,
      ones: 2,
      steps: [
        "Step 1: Look at the first digit of 42.",
        "Step 2: The first digit is 4.",
        "Step 3: So, 42 has 4 tens."
      ],
      answer: "4"
    },
    {
      title: "Compare 42 and 24 — which is bigger?",
      tens: 4,
      ones: 2,
      steps: [
        "Step 1: 42 has 4 tens. 24 has 2 tens.",
        "Step 2: 4 is more than 2.",
        "Step 3: So, 42 is bigger than 24."
      ],
      answer: "42"
    },
    {
      title: "99 = 9 tens + 9 ones",
      tens: 9,
      ones: 9,
      steps: [
        "Step 1: 99 is the biggest two-digit number.",
        "Step 2: It has 9 tens and 9 ones.",
        "Step 3: So, 90 + 9 = 99."
      ],
      answer: "99"
    }
  ],
  visual: [
    { tens: 2, ones: 1, text: "21 = 2 tens + 1 one. *TWENTY-ONE*" },
    { tens: 3, ones: 5, text: "35 = 3 tens + 5 ones. *THIRTY-FIVE*" },
    { tens: 5, ones: 0, text: "50 = 5 tens. *FIFTY*" },
    { tens: 4, ones: 2, text: "42 = 4 tens + 2 ones. *FORTY-TWO*" },
    { tens: 9, ones: 9, text: "99 = 9 tens + 9 ones. *NINETY-NINE* (the biggest two-digit number)" }
  ],
  practice: [
    { question: "What number comes after 29? (write a number: 1, 2, 3...)", answer: "30" },
    { question: "What number comes before 50? (write a number: 1, 2, 3...)", answer: "49" },
    { question: "How many tens in 42? (write a number: 1, 2, 3...)", answer: "4" },
    { question: "How many ones in 42? (write a number: 1, 2, 3...)", answer: "2" },
    { question: "What is 30 + 5? (write a number: 1, 2, 3...)", answer: "35" },
    { question: "What is 70 + 8? (write a number: 1, 2, 3...)", answer: "78" },
    { question: "What is the biggest two-digit number? (write a number: 1, 2, 3...)", answer: "99" },
    { question: "What is the smallest two-digit number? (write a number: 1, 2, 3...)", answer: "10" },
    { question: "Which is bigger: 36 or 63? (write a number: 1, 2, 3...)", answer: "63" },
    { question: "What number is 4 tens and 7 ones? (write a number: 1, 2, 3...)", answer: "47" }
  ],
  quiz: [
    { question: "How many tens in 56?", options: ["5", "6", "50", "56"], answer: "5", explanation: "56 = 5 tens + 6 ones." },
    { question: "What comes after 39?", options: ["38", "40", "41", "39"], answer: "40", explanation: "After 39 comes 40." },
    { question: "What number is 3 tens + 4 ones?", options: ["34", "43", "30", "4"], answer: "34", explanation: "3 tens + 4 ones = 34." },
    { question: "Which is bigger: 45 or 54?", options: ["45", "54", "same", "none"], answer: "54", explanation: "54 has 5 tens; 45 has 4 tens. 54 > 45." },
    { question: "The biggest two-digit number is ___", options: ["98", "99", "100", "90"], answer: "99", explanation: "99 = 9 tens + 9 ones." },
    { question: "How many ones in 78?", options: ["7", "8", "70", "87"], answer: "8", explanation: "78 = 7 tens + 8 ones." },
    { question: "What is 60 + 7?", options: ["67", "76", "60", "7"], answer: "67", explanation: "60 + 7 = 67." },
    { question: "What is 9 tens?", options: ["9", "19", "90", "99"], answer: "90", explanation: "9 tens = 90." }
  ],
  revision: [
    "Two-digit numbers: 10 to 99",
    "Tens digit is first, ones digit is second",
    "35 = 3 tens + 5 ones = 30 + 5",
    "Biggest two-digit number: 99",
    "Compare: more tens = bigger number",
    "Numbers go 21, 22, 23... up to 99"
  ]
};

window.mathClass1Ch8 = mathClass1Ch8;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mathClass1Ch8;
}
