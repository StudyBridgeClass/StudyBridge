const class1EnglishCh2 = {
  summary: {
    short: "Chapter 2 'Greetings' teaches children how to say hello and goodbye in English and other languages.",
    detailed: "In this chapter, children learn common greetings used at different times of the day: Good morning, Good afternoon, Good evening, and Good night. They also learn the Indian greeting Namaste and greetings in other languages such as Bonjour, Hola, Konnichiwa, and Ciao. Saying hello politely is the first step to making friends."
  },
  characters: [
    { name: "The Child", description: "A student who learns to greet others politely." },
    { name: "Teacher", description: "Greets the class every morning." },
    { name: "Friend", description: "Someone you say hello to." },
    { name: "Grandparent", description: "Elders we greet with Namaste." }
  ],
  mcqs: [
    { q: "Which greeting is used in the morning?", options: ["Good night", "Good morning", "Good evening", "Good afternoon"], correct: 1, explanation: "Good morning is said in the morning." },
    { q: "Which greeting is said before going to sleep?", options: ["Good morning", "Good night", "Good afternoon", "Good evening"], correct: 1, explanation: "Good night is said before going to bed." },
    { q: "What does 'Namaste' mean?", options: ["Goodbye", "Hello / I bow to you", "Thank you", "Sorry"], correct: 1, explanation: "Namaste is a respectful Indian greeting meaning hello." },
    { q: "Which language uses 'Bonjour'?", options: ["French", "Spanish", "Japanese", "Italian"], correct: 0, explanation: "Bonjour is French for hello." },
    { q: "Which language uses 'Hola'?", options: ["Spanish", "French", "Japanese", "Italian"], correct: 0, explanation: "Hola is Spanish for hello." },
    { q: "Which language uses 'Konnichiwa'?", options: ["Japanese", "French", "Spanish", "Italian"], correct: 0, explanation: "Konnichiwa is Japanese for hello." },
    { q: "Which language uses 'Ciao'?", options: ["Italian", "French", "Spanish", "Japanese"], correct: 0, explanation: "Ciao is Italian for hello." },
    { q: "When do we say 'Good evening'?", options: ["Morning", "Afternoon", "Evening", "Night"], correct: 2, explanation: "Good evening is said in the evening." },
    { q: "Which is NOT a greeting?", options: ["Hello", "Namaste", "Thank you", "Good morning"], correct: 2, explanation: "Thank you is not a greeting." },
    { q: "How do we greet elders in India?", options: ["Namaste", "Bye", "Sorry", "Please"], correct: 0, explanation: "Namaste is used to greet elders respectfully." }
  ],
  fillInTheBlanks: [
    { q: "Good ______ is said in the morning.", answer: "MORNING" },
    { q: "Good ______ is said before sleep.", answer: "NIGHT" },
    { q: "______ is an Indian way of saying hello.", answer: "NAMASTE" },
    { q: "Bonjour is a ______ word.", answer: "FRENCH" },
    { q: "Hola means hello in ______.", answer: "SPANISH" },
    { q: "We say Good ______ in the afternoon.", answer: "AFTERNOON" },
    { q: "Ciao is an ______ greeting.", answer: "ITALIAN" },
    { q: "Konnichiwa means hello in ______.", answer: "JAPANESE" },
    { q: "Good ______ is said in the evening.", answer: "EVENING" },
    { q: "Saying ______ politely helps make friends.", answer: "HELLO" }
  ],
  trueFalse: [
    { q: "Good morning is said at night.", answer: false },
    { q: "Namaste is an Indian greeting.", answer: true },
    { q: "Bonjour means hello in French.", answer: true },
    { q: "We say Good night in the morning.", answer: false },
    { q: "Hola is Spanish for hello.", answer: true },
    { q: "Konnichiwa is Japanese for hello.", answer: true },
    { q: "Ciao is used in Italy.", answer: true },
    { q: "Good afternoon is said at night.", answer: false },
    { q: "Greetings help us be polite.", answer: true },
    { q: "We say Good evening before sleep.", answer: false }
  ],
  importantQuestions: [
    { q: "What do we say in the morning?", a: "Good morning." },
    { q: "What is Namaste?", a: "An Indian way of saying hello." },
    { q: "Which language uses Bonjour?", a: "French." },
    { q: "What do we say before sleeping?", a: "Good night." },
    { q: "Name one greeting in another language.", a: "Hola (Spanish), Ciao (Italian), or Konnichiwa (Japanese)." }
  ],
  wordMeanings: [
    { word: "Greeting", meaning: "A polite way of saying hello." },
    { word: "Morning", meaning: "The early part of the day." },
    { word: "Evening", meaning: "The time after afternoon and before night." },
    { word: "Polite", meaning: "Behaving in a respectful way." },
    { word: "Hello", meaning: "A word used to greet someone." },
    { word: "Language", meaning: "A way of speaking used by people of a country." },
    { word: "Respect", meaning: "To treat someone with care and honour." },
    { word: "Goodnight", meaning: "A wish said before going to sleep." }
  ],
  quickRevision: [
    "Good morning is said in the morning.",
    "Good afternoon is said after noon.",
    "Good evening is said in the evening.",
    "Good night is said before sleep.",
    "Namaste is an Indian greeting.",
    "Bonjour is French, Hola is Spanish.",
    "Konnichiwa is Japanese, Ciao is Italian.",
    "Greeting others politely is a good habit."
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = class1EnglishCh2;
}
