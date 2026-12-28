window.class10MathsCh2Exam4 = {
  shortAnswers: [
    { level: "basic", question: "Find the zero of p(x) = 5x + 15.", answer: "5x + 15 = 0 → 5x = −15 → x = −3." },
    { level: "basic", question: "Find the degree of 9x⁵ − 4x³ + 2.", answer: "Highest power of x is 5 → degree = 5." },
    { level: "standard", question: "If α, β are zeroes of x² − 9x + 20, find α + β and αβ.", answer: "α + β = −b/a = 9; αβ = c/a = 20." },
    { level: "standard", question: "Form a quadratic polynomial with zeroes −4 and 6.", answer: "Sum = 2, product = −24 → x² − 2x − 24." },
    { level: "standard", question: "If (x − 2) is a factor of x² − 5x + k, find k.", answer: "p(2) = 0 → 4 − 10 + k = 0 → k = 6." },
    { level: "basic", question: "How many zeroes can a quadratic polynomial have?", answer: "At most 2 zeroes." },
    { level: "standard", question: "If α, β are zeroes of x² + 4x + 3, find α² + β².", answer: "α+β = −4, αβ = 3 → α²+β² = 16 − 6 = 10." },
    { level: "standard", question: "Find the remainder when x³ − 4x² + 2x + 1 is divided by (x − 2).", answer: "p(2) = 8 − 16 + 4 + 1 = −3." },
    { level: "standard", question: "If sum of zeroes of 3x² + kx + 6 is equal to their product, find k.", answer: "Sum = −k/3, product = 6/3 = 2. −k/3 = 2 → k = −6." },
    { level: "standard", question: "If one zero of 2x² − 8x + k is 3, find the other zero and k.", answer: "Sum = 4 → other zero = 1. Product = 3×1 = 3 = k/2 → k = 6." }
  ],
  longAnswers: [
    { level: "standard", question: "Find zeroes of 3x² − x − 4 and verify the relationship between zeroes and coefficients.", answer: "1. 3x² − x − 4 = 0\n2. 3x² − 4x + 3x − 4 = (3x−4)(x+1) = 0\n3. Zeroes: α = 4/3, β = −1\n4. Sum = 4/3 − 1 = 1/3 = −b/a ✓\n5. Product = (4/3)(−1) = −4/3 = c/a ✓", markingPoints: ["Factorisation", "Zeroes 4/3, −1", "Sum 1/3", "Product −4/3"] },
    { level: "standard", question: "If α, β are zeroes of x² − 3x + 2, find a quadratic polynomial whose zeroes are α+1 and β+1.", answer: "1. α+β = 3, αβ = 2\n2. New sum = α+β+2 = 5\n3. New product = αβ + (α+β) + 1 = 6\n4. Polynomial: x² − 5x + 6", markingPoints: ["Original sum/product", "New sum 5", "New product 6", "Polynomial"] },
    { level: "standard", question: "Divide x³ − 7x + 6 by x − 1 and verify the division algorithm.", answer: "1. x³ ÷ x = x² → subtract x³−x² → x²−7x+6\n2. x² ÷ x = x → subtract x²−x → −6x+6\n3. −6x ÷ x = −6 → remainder 0\n4. q(x) = x²+x−6, r(x) = 0\n5. (x−1)(x²+x−6) = x³−7x+6 ✓", markingPoints: ["Division steps", "Quotient", "Remainder 0", "Verification"] },
    { level: "standard", question: "Verify that 1, −2, −1/2 are zeroes of 2x³ + 3x² − 3x − 2 and check relationships.", answer: "1. p(1)=2+3−3−2=0 ✓\n2. p(−2)=−16+12+6−2=0 ✓\n3. p(−1/2)=2(−1/8)+3(1/4)+3/2−2=−1/4+3/4+6/4−8/4=0 ✓\n4. Sum = 1−2−1/2 = −3/2 = −b/a ✓\n5. Pair-sum = (1)(−2)+(−2)(−1/2)+(−1/2)(1) = −2+1−0.5 = −3/2 = c/a ✓\n6. Product = (1)(−2)(−1/2) = 1 = −d/a = 2/2 ✓", markingPoints: ["Verify zeroes", "Sum", "Pair-sum", "Product"] },
    { level: "standard", question: "Find zeroes of 2x² + 7x + 5 and verify the relationship.", answer: "1. 2x²+7x+5 = (2x+5)(x+1)\n2. Zeroes: −5/2 and −1\n3. Sum = −7/2 = −b/a ✓\n4. Product = 5/2 = c/a ✓", markingPoints: ["Factorisation", "Zeroes", "Sum", "Product"] },
    { level: "standard", question: "If x⁴ − 6x³ + 16x² − 25x + 10 is divided by x² − 2x + k, remainder is x + a. Find k and a.", answer: "1. Divide: q = x²−4x+(8+k)\n2. Remainder = (2k−9)x + (10−8k+k²)\n3. Compare: 2k−9=1 → k=5\n4. a = 10−40+25 = −5", markingPoints: ["Division", "Remainder", "k=5", "a=−5"] }
  ]
};
