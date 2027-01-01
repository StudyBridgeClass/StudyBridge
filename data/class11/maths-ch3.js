window.class11MathsCh3 = {
  chapter: "Trigonometric Functions",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Trigonometric Functions, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "In a right triangle, sin θ is the ratio of:", options: ["adjacent/hypotenuse", "opposite/hypotenuse", "opposite/adjacent", "hypotenuse/opposite"], correct: 1, explanation: "sin θ = opposite side / hypotenuse." },
      { question: "The value of sin 30° is:", options: ["1/2", "√3/2", "1/√2", "1"], correct: 0, explanation: "sin 30° = 1/2." },
      { question: "The value of cos 0° is:", options: ["0", "1", "−1", "1/2"], correct: 1, explanation: "cos 0° = 1." },
      { question: "1 radian in degrees is approximately:", options: ["45°", "57°18′", "60°", "90°"], correct: 1, explanation: "1 radian ≈ 57°18′ (since π rad = 180°)." },
      { question: "sin²θ + cos²θ equals:", options: ["0", "1", "2", "tan²θ"], correct: 1, explanation: "This is the fundamental Pythagorean identity." }
    ],
    refreshers: [
      { title: "Angles and Degree–Radian Measure", content: "An angle is measured in degrees or radians.\n• π radians = 180° → 1 radian = 180°/π ≈ 57°18′.\n• Degrees to radians: multiply by π/180.\n• Radians to degrees: multiply by 180/π.\n• Arc length = rθ (θ in radians).\n• Area of sector = ½r²θ." },
      { title: "Trigonometric Ratios", content: "In a right triangle with angle θ:\n• sin θ = opposite/hypotenuse; cos θ = adjacent/hypotenuse; tan θ = opposite/adjacent.\n• cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ.\n• Signs by quadrant: All + in I; sin + in II; tan + in III; cos + in IV (ASTC)." },
      { title: "Fundamental Identities", content: "sin²θ + cos²θ = 1.\n• 1 + tan²θ = sec²θ.\n• 1 + cot²θ = cosec²θ.\n• sin(−θ) = −sin θ; cos(−θ) = cos θ; tan(−θ) = −tan θ (odd/even).\n• sin(π/2 − θ) = cos θ; cos(π/2 − θ) = sin θ.\n• sin(π − θ) = sin θ; cos(π − θ) = −cos θ." }
    ]
  },
  understand: [
    { title: "Degree and Radian Measure", content: "Angles are measured in degrees (°) or radians (rad).\n• π rad = 180° → 1 rad = 180°/π ≈ 57°18′; 1° = π/180 rad.\n• Conversion: degrees → radians multiply by π/180; radians → degrees multiply by 180/π.\n• Arc length s = rθ (θ in radians).\n• Sector area = ½r²θ." },
    { title: "Trigonometric Functions and Their Signs", content: "For a point P(x, y) on the unit circle at angle θ: sin θ = y, cos θ = x, tan θ = y/x (x ≠ 0).\n• cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.\n• Signs (ASTC): Quadrant I all +; II sin/cosec +; III tan/cot +; IV cos/sec +.\n• Periodic: sin, cos period 2π; tan, cot period π." },
    { title: "Trigonometric Identities", content: "Pythagorean identities: sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.\n• Odd/even: sin(−θ) = −sin θ, cos(−θ) = cos θ, tan(−θ) = −tan θ.\n• Allied angles: sin(π/2 − θ) = cos θ, cos(π/2 − θ) = sin θ; sin(π − θ) = sin θ, cos(π − θ) = −cos θ; sin(π + θ) = −sin θ, cos(π + θ) = −cos θ.\n• sin(2π − θ) = −sin θ, cos(2π − θ) = cos θ." },
    { title: "Compound and Multiple Angle Formulas", content: "sin(A ± B) = sin A cos B ± cos A sin B.\n• cos(A ± B) = cos A cos B ∓ sin A sin B.\n• tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B).\n• Double angle: sin 2A = 2 sin A cos A; cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A; tan 2A = 2tan A/(1 − tan²A).\n• Triple angle: sin 3A = 3sin A − 4sin³A; cos 3A = 4cos³A − 3cos A.\n• Product-to-sum and sum-to-product formulas." },
    { title: "Trigonometric Equations", content: "A trigonometric equation is solved for all values of the angle satisfying it.\n• General solution of sin θ = sin α: θ = nπ + (−1)ⁿ α, n ∈ Z.\n• cos θ = cos α: θ = 2nπ ± α, n ∈ Z.\n• tan θ = tan α: θ = nπ + α, n ∈ Z.\n• Principal value lies in a specified interval (e.g. [−π/2, π/2] for sin⁻¹).\n• Use identities to reduce equations to standard forms." }
  ],
  examples: [
    { title: "Example 1: Degree–radian conversion", steps: ["Convert 120° to radians.", "Multiply by π/180: 120 × π/180 = 2π/3."], answer: "120° = 2π/3 radians.", why: "Degrees → radians: multiply by π/180." },
    { title: "Example 2: Arc length", steps: ["A circle has radius 6 cm and central angle 2 radians. Find arc length.", "s = rθ = 6 × 2 = 12 cm."], answer: "Arc length = 12 cm.", why: "Use s = rθ with θ in radians." },
    { title: "Example 3: Evaluate using identities", steps: ["If sin θ = 3/5 and θ is in quadrant I, find cos θ.", "cos²θ = 1 − sin²θ = 1 − 9/25 = 16/25 → cos θ = 4/5 (positive in QI)."], answer: "cos θ = 4/5.", why: "Use sin²θ + cos²θ = 1 and take the positive root in quadrant I." },
    { title: "Example 4: Compound angle", steps: ["Find sin 75°.", "sin 75° = sin(45° + 30°) = sin45 cos30 + cos45 sin30 = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4."], answer: "sin 75° = (√6 + √2)/4.", why: "Use sin(A + B) = sin A cos B + cos A sin B." },
    { title: "Example 5: Double angle", steps: ["If sin θ = 1/2, find sin 2θ (θ acute).", "cos θ = √3/2 → sin 2θ = 2 sin θ cos θ = 2(1/2)(√3/2) = √3/2."], answer: "sin 2θ = √3/2.", why: "Use sin 2θ = 2 sin θ cos θ." },
    { title: "Example 6: General solution", steps: ["Solve sin θ = 1/2.", "sin θ = sin(π/6) → θ = nπ + (−1)ⁿ (π/6), n ∈ Z."], answer: "θ = nπ + (−1)ⁿ π/6, n ∈ Z.", why: "Use the general solution formula for sin θ = sin α." }
  ],
  practice: [
    { question: "The value of sin 60° is:", options: ["1/2", "√3/2", "1/√2", "1"], answer: 1, diagnosis: ["That's sin 30°.", "Correct! sin 60° = √3/2.", "That's sin 45°.", "That's sin 90°."], improveHint: "Remember: sin 60° = √3/2." },
    { question: "1 radian equals approximately:", options: ["45°", "57°18′", "60°", "90°"], answer: 1, diagnosis: ["45° = π/4 rad.", "Correct! 1 rad ≈ 57°18′.", "60° = π/3 rad.", "90° = π/2 rad."], improveHint: "π rad = 180° → 1 rad = 180/π ≈ 57°18′." },
    { question: "sin²θ + cos²θ =:", options: ["0", "1", "2", "tan²θ"], answer: 1, diagnosis: ["Never zero for real θ.", "Correct! Fundamental identity.", "Not 2.", "tan²θ is different."], improveHint: "Pythagorean identity: sin²θ + cos²θ = 1." },
    { question: "In quadrant II, which function is positive?", options: ["cos", "sin", "tan", "sec"], answer: 1, diagnosis: ["cos is negative in QII.", "Correct! sin (and cosec) are positive in QII.", "tan is negative in QII.", "sec is negative in QII."], improveHint: "ASTC: All + in I; Sin + in II; Tan + in III; Cos + in IV." },
    { question: "sin 2A equals:", options: ["2 sin A", "2 sin A cos A", "sin²A − cos²A", "1 − 2sin²A"], answer: 1, diagnosis: ["Missing cos A.", "Correct! sin 2A = 2 sin A cos A.", "That's −cos 2A.", "That's cos 2A."], improveHint: "Double-angle formula: sin 2A = 2 sin A cos A." },
    { question: "The general solution of cos θ = cos α is:", options: ["θ = nπ + α", "θ = 2nπ ± α", "θ = nπ + (−1)ⁿα", "θ = nπ/2 ± α"], answer: 1, diagnosis: ["That's for tan.", "Correct! cos θ = cos α → θ = 2nπ ± α.", "That's for sin.", "Not a standard form."], improveHint: "cos equation: θ = 2nπ ± α, n ∈ Z." }
  ],
  revision: [
    "π rad = 180°; 1 rad ≈ 57°18′; degrees ↔ radians via π/180.",
    "Arc length s = rθ; sector area = ½r²θ (θ in radians).",
    "sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.",
    "Signs by quadrant: ASTC (All, Sin, Tan, Cos).",
    "sin(A ± B) = sin A cos B ± cos A sin B; cos(A ± B) = cos A cos B ∓ sin A sin B.",
    "sin 2A = 2 sin A cos A; cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A.",
    "General solutions: sin θ = sin α → nπ + (−1)ⁿα; cos → 2nπ ± α; tan → nπ + α.",
    "Allied angles: sin(π − θ) = sin θ; cos(π − θ) = −cos θ; sin(π/2 − θ) = cos θ."
  ]
};
