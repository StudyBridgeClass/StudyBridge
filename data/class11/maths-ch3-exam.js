window.class11MathsCh3Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "The value of sin 225° is:", options: ["1/√2", "−1/√2", "√3/2", "−√3/2"], correct: 1, explanation: "225° is in QIII, sin is negative; sin 225° = −sin 45° = −1/√2." },
    { question: "If cos θ = −1/2 and θ lies in quadrant II, then θ equals:", options: ["π/3", "2π/3", "4π/3", "5π/3"], correct: 1, explanation: "cos 2π/3 = −1/2 and 2π/3 is in QII." },
    { question: "The value of tan(π/4 + θ) − tan(π/4 − θ) is:", options: ["0", "2 tan 2θ", "2 tan θ", "tan 2θ"], correct: 1, explanation: "tan(π/4 + θ) = (1+tanθ)/(1−tanθ); tan(π/4 − θ) = (1−tanθ)/(1+tanθ); difference = 4tanθ/(1−tan²θ) = 2tan 2θ." },
    { question: "The maximum value of 3 sin x + 4 cos x is:", options: ["3", "4", "5", "7"], correct: 2, explanation: "Max = √(3² + 4²) = √25 = 5." },
    { question: "The general solution of tan θ = √3 is:", options: ["θ = nπ + π/3", "θ = nπ + π/6", "θ = 2nπ + π/3", "θ = nπ/2 + π/3"], correct: 0, explanation: "tan θ = tan π/3 → θ = nπ + π/3, n ∈ Z." },
    { question: "The value of sin 15° cos 15° is:", options: ["1/4", "1/2", "√3/4", "1/8"], correct: 0, explanation: "sin 15° cos 15° = ½ sin 30° = ½ × ½ = 1/4." },
    { question: "The period of sin 2x is:", options: ["π", "2π", "π/2", "4π"], correct: 0, explanation: "Period of sin(kx) = 2π/k → 2π/2 = π." },
    { question: "If sin θ + cos θ = √2, then θ (in [0, π/2]) is:", options: ["0", "π/6", "π/4", "π/3"], correct: 2, explanation: "sin θ + cos θ = √2 sin(θ + π/4) = √2 → sin(θ + π/4) = 1 → θ + π/4 = π/2 → θ = π/4." }
  ],
  assertionReason: [
    { assertion: "sin(−θ) = −sin θ for all θ.", reason: "The sine function is an odd function.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "An odd function satisfies f(−x) = −f(x), and sin is odd." },
    { assertion: "The maximum value of sin x + cos x is √2.", reason: "sin x + cos x = √2 sin(x + π/4), whose maximum is √2.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Rewriting as √2 sin(x + π/4) shows the amplitude is √2." },
    { assertion: "sin 2θ = 2 sin θ for all θ.", reason: "The double-angle formula is sin 2θ = 2 sin θ cos θ.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 3, explanation: "The assertion is false (sin 2θ = 2sinθcosθ, not 2sinθ); the reason is true." }
  ],
  shortAnswers: [
    { question: "Convert 150° into radians.", answer: "150° × π/180 = 5π/6 radians." },
    { question: "State the three Pythagorean identities.", answer: "sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ." },
    { question: "Write the general solution of sin θ = sin α.", answer: "θ = nπ + (−1)ⁿ α, n ∈ Z." }
  ],
  longAnswers: [
    { question: "Prove that sin(A + B) sin(A − B) = sin²A − sin²B.", answer: "LHS = [sin A cos B + cos A sin B][sin A cos B − cos A sin B]\n= sin²A cos²B − cos²A sin²B\n= sin²A(1 − sin²B) − (1 − sin²A) sin²B\n= sin²A − sin²A sin²B − sin²B + sin²A sin²B\n= sin²A − sin²B = RHS.", markingPoints: ["Applies compound angle formulas", "Expands product as difference of squares", "Uses cos² = 1 − sin²", "Simplifies to sin²A − sin²B"] },
    { question: "Solve 2cos²θ − 3cos θ + 1 = 0 for θ in [0, 2π].", answer: "Let x = cos θ: 2x² − 3x + 1 = 0 → (2x − 1)(x − 1) = 0 → x = 1/2 or x = 1.\n• cos θ = 1/2 → θ = π/3, 5π/3.\n• cos θ = 1 → θ = 0, 2π.\nSolutions in [0, 2π]: θ = 0, π/3, 5π/3, 2π.", markingPoints: ["Substitutes x = cos θ", "Factors quadratic correctly", "Solves cos θ = 1/2 in [0, 2π]", "Solves cos θ = 1 in [0, 2π]"] }
  ]
};
