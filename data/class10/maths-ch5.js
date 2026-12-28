window.class10MathsCh5 = {
  startFromZero: {
    intro: "Before starting Arithmetic Progressions, let's check your pattern basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "What is the next number in 2, 5, 8, 11, ___?", options: ["12", "13", "14", "15"], correct: 2, explanation: "Each step adds 3 → 11+3=14." },
      { question: "The difference between 15 and 9 is:", options: ["5", "6", "7", "−6"], correct: 1, explanation: "15 − 9 = 6." },
      { question: "If 3, 7, 11, 15..., the common difference is:", options: ["3", "4", "7", "11"], correct: 1, explanation: "7−3 = 4, 11−7 = 4." },
      { question: "The 10th term of 2, 4, 6, 8... is:", options: ["18", "20", "22", "16"], correct: 1, explanation: "nth term = 2n → 10th = 20." },
      { question: "The sum 1 + 2 + 3 + ... + 10 is:", options: ["45", "50", "55", "60"], correct: 2, explanation: "n(n+1)/2 = 10×11/2 = 55." }
    ],
    refreshers: [
      { title: "Patterns and Sequences", content: "A sequence is an ordered list of numbers.\n• Example: 2, 5, 8, 11, 14.\n• Each number is called a term." },
      { title: "Common Difference", content: "In an AP, the difference between consecutive terms is constant.\n• d = a₂ − a₁ = a₃ − a₂.\n• Example: 3, 7, 11 → d = 4." },
      { title: "nth Term (General Term)", content: "aₙ = a + (n−1)d.\n• a = first term, d = common difference.\n• Example: 2, 4, 6 → a=2, d=2, a₁₀ = 2 + 9×2 = 20." },
      { title: "Sum of First n Terms", content: "Sₙ = n/2 [2a + (n−1)d] = n/2 (a + l), where l is the last term.\n• Example: 1+2+...+10 = 10/2 (1+10) = 55." }
    ]
  },

  understand: [
    { title: "What is an Arithmetic Progression?", content: "A sequence where the difference between consecutive terms is constant.\n• Example: 2, 5, 8, 11 (d = 3).\n• Each term = previous term + d.\n• General form: a, a+d, a+2d, a+3d, …\n• d can be positive, negative or zero." },
    { title: "Common Difference (d)", content: "d = a₂ − a₁ = a₃ − a₂ = …\n• Example: 10, 7, 4, 1 → d = −3.\n• Constant d → AP; varying differences → not AP.\n• Check: 1, 4, 9, 16 → differences 3, 5, 7 (not constant → not AP)." },
    { title: "General (nth) Term", content: "aₙ = a + (n−1)d.\n• a = first term, d = common difference.\n• Example: 3, 7, 11… a=3, d=4 → a₁₀ = 3 + 9×4 = 39.\n• If aₙ is known, you can find n: n = (aₙ − a)/d + 1.", svg: "<svg viewBox='0 0 320 110' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='60' x2='300' y2='60' stroke='#888' stroke-width='1.5'/><circle cx='50' cy='60' r='5' fill='#2563eb'/><circle cx='110' cy='60' r='5' fill='#2563eb'/><circle cx='170' cy='60' r='5' fill='#2563eb'/><circle cx='230' cy='60' r='5' fill='#2563eb'/><circle cx='290' cy='60' r='5' fill='#2563eb'/><text x='50' y='85' text-anchor='middle' font-size='12' fill='#ccc'>a</text><text x='110' y='85' text-anchor='middle' font-size='12' fill='#ccc'>a+d</text><text x='170' y='85' text-anchor='middle' font-size='12' fill='#ccc'>a+2d</text><text x='230' y='85' text-anchor='middle' font-size='12' fill='#ccc'>a+3d</text><text x='290' y='85' text-anchor='middle' font-size='12' fill='#ccc'>a+4d</text><text x='170' y='25' text-anchor='middle' font-size='12' fill='#2563eb'>common difference d</text></svg>" },
    { title: "Sum of First n Terms", content: "Sₙ = n/2 [2a + (n−1)d].\n• Also Sₙ = n/2 (a + l), where l = last term.\n• Example: 1 + 2 + … + 100 = 100/2 (1+100) = 5050.\n• Sₙ used when terms are many or unknown." },
    { title: "Finding Number of Terms (n)", content: "If last term l is known:\n• l = a + (n−1)d → n = (l − a)/d + 1.\n• Example: How many terms in 5, 8, 11, …, 50? d=3, a=5 → n = (50−5)/3 + 1 = 16." },
    { title: "Word Problems with AP", content: "Common patterns:\n• Savings increasing by fixed amount each month.\n• Salary with yearly increment.\n• Stack of logs, seats in rows increasing by 2 each row.\n• Steps: identify a, d; choose aₙ or Sₙ formula; solve." }
  ],

  examples: [
    { title: "Example 1: Find 10th term of 3, 7, 11, …", steps: ["Step 1: a = 3, d = 7−3 = 4.", "Step 2: aₙ = a + (n−1)d.", "Step 3: a₁₀ = 3 + 9×4 = 3 + 36 = 39."], answer: "10th term = 39.", why: "General term formula adds d exactly (n−1) times." },
    { title: "Example 2: Find sum 1 + 2 + 3 + … + 50", steps: ["Step 1: a = 1, d = 1, n = 50.", "Step 2: Sₙ = n/2 [2a + (n−1)d].", "Step 3: S₅₀ = 50/2 [2 + 49×1] = 25 × 51 = 1275."], answer: "S₅₀ = 1275.", why: "Formula pairs first and last terms; works for any AP." },
    { title: "Example 3: Which term of 5, 8, 11, … is 50?", steps: ["Step 1: a = 5, d = 3, aₙ = 50.", "Step 2: 50 = 5 + (n−1)×3.", "Step 3: 45 = 3(n−1) → n−1 = 15 → n = 16."], answer: "16th term.", why: "Solve aₙ = a + (n−1)d for n." },
    { title: "Example 4: Find sum of first 20 terms of 2, 5, 8, …", steps: ["Step 1: a=2, d=3, n=20.", "Step 2: S₂₀ = 20/2 [2(2) + 19×3].", "Step 3: = 10 [4 + 57] = 10 × 61 = 610."], answer: "S₂₀ = 610.", why: "Use Sₙ formula with correct a, d, n." },
    { title: "Example 5: A person saves ₹100 in month 1, ₹150 in month 2, ₹200 in month 3... Find total in 12 months.", steps: ["Step 1: a=100, d=50, n=12.", "Step 2: S₁₂ = 12/2 [2(100) + 11×50].", "Step 3: = 6 [200 + 550] = 6 × 750 = 4500."], answer: "Total savings = ₹4500.", why: "Savings form an AP; total = sum of first n terms." }
  ],

  practice: [
    { question: "The common difference of 7, 10, 13, … is:", options: ["2", "3", "4", "7"], answer: 1, diagnosis: { "0": "10−7=3, not 2.", "2": "13−10=3, not 4.", "3": "7 is the first term, not d." }, hints: ["Subtract first term from second.", "10 − 7 = ?", "Check with 13 − 10."], improveHint: "d = a₂ − a₁.", mistakeType: "concept" },
    { question: "The 5th term of 2, 5, 8, … is:", options: ["11", "14", "17", "20"], answer: 1, diagnosis: { "0": "11 is 4th term (n=4).", "2": "17 is 6th term (n=6).", "3": "20 is 7th term." }, hints: ["a=2, d=3.", "aₙ = a + (n−1)d.", "2 + 4×3 = 14."], improveHint: "aₙ = a + (n−1)d — plug a=2, d=3, n=5.", mistakeType: "calculation" },
    { question: "Which is an AP?", options: ["1, 4, 9, 16", "2, 4, 8, 16", "3, 6, 9, 12", "1, 2, 4, 8"], answer: 2, diagnosis: { "0": "Differences 3,5,7 not constant.", "1": "Differences 2,4,8 not constant.", "3": "Doubling — not additive." }, hints: ["Check consecutive differences.", "Constant d = AP.", "3,6,9,12 has d=3."], improveHint: "An AP has constant consecutive difference.", mistakeType: "concept" },
    { question: "Sum of first 10 natural numbers is:", options: ["55", "45", "50", "60"], answer: 0, diagnosis: { "1": "45 = sum of 1 to 9.", "2": "50 is not an AP sum.", "3": "60 too high." }, hints: ["a=1, d=1, n=10.", "Sₙ = n/2 (first+last).", "10/2 × (1+10) = 55."], improveHint: "Sum 1..n = n(n+1)/2.", mistakeType: "formula" },
    { question: "If aₙ = 3n + 2, then d =", options: ["2", "3", "5", "1"], answer: 1, diagnosis: { "0": "2 is the constant (a−d).", "2": "5 is a₁ (n=1).", "3": "1 is not related." }, hints: ["a₁=5, a₂=8.", "d = a₂ − a₁.", "8 − 5 = 3."], improveHint: "For aₙ = kn + c, d = k.", mistakeType: "formula" },
    { question: "How many terms in 3, 6, 9, …, 30?", options: ["10", "9", "11", "12"], answer: 0, diagnosis: { "1": "n=9 gives last=27.", "2": "n=11 gives 33.", "3": "n=12 gives 36." }, hints: ["a=3, d=3, aₙ=30.", "30 = 3+(n−1)3.", "n=10."], improveHint: "n = (aₙ−a)/d + 1.", mistakeType: "calculation" }
  ],

  revision: [
    "AP: constant difference d between consecutive terms.",
    "General form: a, a+d, a+2d, …",
    "nth term: aₙ = a + (n−1)d.",
    "Sum of first n terms: Sₙ = n/2 [2a + (n−1)d].",
    "Also Sₙ = n/2 (a + l), where l = last term.",
    "Find n: n = (aₙ − a)/d + 1.",
    "For aₙ = kn + c, d = k.",
    "Word problems: identify a, d; use aₙ or Sₙ."
  ]
};
