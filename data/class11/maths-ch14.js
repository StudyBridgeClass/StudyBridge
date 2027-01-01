window.class11MathsCh14 = {
  chapter: "Probability",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Probability, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The probability of an impossible event is:", options: ["1", "0", "1/2", "undefined"], correct: 1, explanation: "Impossible event has probability 0." },
      { question: "The probability of an event always lies between:", options: ["−1 and 1", "0 and 1", "0 and 2", "1 and 2"], correct: 1, explanation: "0 ≤ P(E) ≤ 1." },
      { question: "When a fair coin is tossed, the probability of getting a head is:", options: ["1/4", "1/3", "1/2", "1"], correct: 2, explanation: "One head out of two equally likely outcomes → 1/2." },
      { question: "When a fair die is rolled, the probability of getting a number greater than 4 is:", options: ["1/6", "1/3", "1/2", "2/3"], correct: 1, explanation: "Favourable outcomes {5, 6} → 2/6 = 1/3." },
      { question: "For any event E, P(E) + P(not E) equals:", options: ["0", "1", "2", "1/2"], correct: 1, explanation: "Complement rule: P(E′) = 1 − P(E)." }
    ],
    refreshers: [
      { title: "Random Experiments and Sample Space", content: "A random experiment has more than one possible outcome, and the exact outcome cannot be predicted in advance.\n• Sample space S = set of all possible outcomes.\n• Example: tossing a coin S = {H, T}; rolling a die S = {1, 2, 3, 4, 5, 6}.\n• An event is a subset of S.\n• Equally likely outcomes: each has the same chance." },
      { title: "Probability of an Event", content: "For equally likely outcomes:\nP(E) = number of favourable outcomes / total number of outcomes.\n• 0 ≤ P(E) ≤ 1.\n• P(impossible event) = 0; P(certain event) = 1.\n• P(E′) = 1 − P(E) (complement rule).\n• P(A ∪ B) = P(A) + P(B) − P(A ∩ B).\n• For mutually exclusive events A ∩ B = ∅ → P(A ∪ B) = P(A) + P(B)." },
      { title: "Counting and Types of Events", content: "• Mutually exclusive events: cannot occur together.\n• Exhaustive events: together cover the whole sample space.\n• Independent events: P(A ∩ B) = P(A)·P(B).\n• Conditional probability: P(A|B) = P(A ∩ B)/P(B), P(B) > 0.\n• Use tree diagrams and Venn diagrams to organise outcomes.\n• Permutations and combinations help count outcomes." }
    ]
  },
  understand: [
    { title: "Random Experiments and Sample Space", content: "A random experiment has well-defined outcomes, and the result cannot be predicted beforehand.\n• Sample space S: all possible outcomes.\n• Tossing 2 coins: S = {HH, HT, TH, TT}.\n• Rolling a die: S = {1, 2, 3, 4, 5, 6}.\n• Event: subset of S; occurs when the outcome belongs to it.\n• Equally likely outcomes: each outcome has the same probability." },
    { title: "Axiomatic Approach and Probability", content: "For any event E, 0 ≤ P(E) ≤ 1.\n• P(S) = 1 (certain event).\n• For mutually exclusive events E₁, E₂, …: P(E₁ ∪ E₂ ∪ …) = P(E₁) + P(E₂) + …\n• Complement rule: P(E′) = 1 − P(E).\n• Addition rule: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).\n• For equally likely outcomes: P(E) = n(E)/n(S)." },
    { title: "Types of Events", content: "• Impossible event: P = 0.\n• Sure/certain event: P = 1.\n• Mutually exclusive: A ∩ B = ∅.\n• Exhaustive: A ∪ B ∪ … = S.\n• Independent: P(A ∩ B) = P(A)P(B).\n• Conditional probability: P(A|B) = P(A ∩ B)/P(B).\n• Multiplication rule: P(A ∩ B) = P(A|B)·P(B)." },
    { title: "Counting Techniques in Probability", content: "When outcomes are equally likely, count using permutations/combinations.\n• Number of ways to arrange n distinct objects: n!.\n• Choosing r from n: nCr.\n• Example: probability of drawing 2 red cards from a deck: (26C2)/(52C2).\n• With replacement vs without replacement changes the sample space.\n• Use tree diagrams for multi-step experiments." },
    { title: "Addition and Multiplication Rules", content: "Addition rule: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).\n• For mutually exclusive events: P(A ∪ B) = P(A) + P(B).\n• Multiplication rule: P(A ∩ B) = P(A) · P(B|A).\n• For independent events: P(A ∩ B) = P(A) · P(B).\n• Total probability and Bayes' theorem follow in higher classes.\n• Venn diagrams and two-way tables aid problem solving." }
  ],
  examples: [
    { title: "Example 1: Simple probability", steps: ["A fair die is rolled. Find the probability of getting an even number.", "Favourable outcomes: {2, 4, 6} → 3; total = 6.", "P = 3/6 = 1/2."], answer: "1/2.", why: "P(E) = favourable / total for equally likely outcomes." },
    { title: "Example 2: Complement rule", steps: ["The probability that it rains tomorrow is 0.3. What is the probability it does not rain?", "P(no rain) = 1 − 0.3 = 0.7."], answer: "0.7.", why: "Complement rule: P(E′) = 1 − P(E)." },
    { title: "Example 3: Addition rule", steps: ["A card is drawn from a deck. Find P(King or Heart).", "P(King) = 4/52, P(Heart) = 13/52, P(King ∩ Heart) = 1/52.", "P(King ∪ Heart) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13."], answer: "4/13.", why: "Use P(A ∪ B) = P(A) + P(B) − P(A ∩ B)." },
    { title: "Example 4: Mutually exclusive events", steps: ["A die is rolled. Find P(even or 3).", "Even = {2,4,6}, 3 = {3} — mutually exclusive.", "P = 3/6 + 1/6 = 4/6 = 2/3."], answer: "2/3.", why: "Mutually exclusive events: add probabilities." },
    { title: "Example 5: Independent events", steps: ["Two coins are tossed. Find P(both heads).", "P(H) = 1/2 each, independent.", "P(HH) = 1/2 × 1/2 = 1/4."], answer: "1/4.", why: "Independent events: multiply probabilities." },
    { title: "Example 6: Counting with combinations", steps: ["Two cards are drawn from 52. Find P(both are aces).", "Favourable: 4C2 = 6; total: 52C2 = 1326.", "P = 6/1326 = 1/221."], answer: "1/221.", why: "Use combinations for selections without replacement." }
  ],
  practice: [
    { question: "The probability of a sure event is:", options: ["0", "1", "1/2", "undefined"], answer: 1, diagnosis: ["Impossible event.", "Correct! Sure event P = 1.", "Not 1/2.", "Defined — it's 1."], improveHint: "Sure event has probability 1." },
    { question: "If P(E) = 0.4, then P(E′) is:", options: ["0.4", "0.6", "1.4", "0"], answer: 1, diagnosis: ["Same as P(E).", "Correct! 1 − 0.4 = 0.6.", "Cannot exceed 1.", "Not 0."], improveHint: "P(E′) = 1 − P(E)." },
    { question: "When a fair die is rolled, P(number ≥ 5) is:", options: ["1/6", "1/3", "1/2", "2/3"], answer: 1, diagnosis: ["Only one outcome.", "Correct! {5,6} → 2/6 = 1/3.", "Not 1/2.", "Not 2/3."], improveHint: "Favourable: {5, 6}." },
    { question: "Two events A and B are mutually exclusive if:", options: ["P(A ∩ B) = P(A)P(B)", "A ∩ B = ∅", "P(A ∪ B) = 0", "P(A) = P(B)"], answer: 1, diagnosis: ["That's independence.", "Correct! Mutually exclusive: no common outcomes.", "Not necessarily.", "Same probability isn't the condition."], improveHint: "Mutually exclusive means A ∩ B = ∅." },
    { question: "When a coin is tossed twice, P(at least one head) is:", options: ["1/4", "1/2", "3/4", "1"], answer: 2, diagnosis: ["That's P(TT).", "Not correct.", "Correct! 1 − P(TT) = 1 − 1/4 = 3/4.", "Not certain."], improveHint: "P(at least one) = 1 − P(none)." },
    { question: "Two events are independent if:", options: ["P(A ∩ B) = P(A) + P(B)", "P(A ∩ B) = P(A)·P(B)", "P(A) + P(B) = 1", "A ∩ B = ∅"], answer: 1, diagnosis: ["Not the rule.", "Correct! Independent: P(A ∩ B) = P(A)P(B).", "That's complement.", "That's mutually exclusive."], improveHint: "Independent events: multiply probabilities." }
  ],
  revision: [
    "P(E) = favourable outcomes / total outcomes (equally likely).",
    "0 ≤ P(E) ≤ 1; P(impossible) = 0; P(sure) = 1.",
    "Complement rule: P(E′) = 1 − P(E).",
    "Addition rule: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
    "Mutually exclusive: A ∩ B = ∅ → P(A ∪ B) = P(A) + P(B).",
    "Independent events: P(A ∩ B) = P(A)·P(B).",
    "Conditional probability: P(A|B) = P(A ∩ B)/P(B).",
    "Use nCr and nPr to count favourable and total outcomes."
  ]
};
