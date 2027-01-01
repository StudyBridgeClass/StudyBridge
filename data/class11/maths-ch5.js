window.class11MathsCh5 = {
  chapter: "Complex Numbers and Quadratic Equations",
  tagline: "Class 11 Maths — build the base right from zero",
  startFromZero: {
    intro: "Before starting Complex Numbers and Quadratic Equations, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The square root of −1 is denoted by:", options: ["i", "j only", "∞", "0"], correct: 0, explanation: "i = √(−1), the imaginary unit." },
      { question: "i² equals:", options: ["1", "−1", "i", "−i"], correct: 1, explanation: "By definition i² = −1." },
      { question: "The discriminant of ax² + bx + c = 0 is:", options: ["b² − 4ac", "b² + 4ac", "4ac − b²", "2a"], correct: 0, explanation: "Discriminant D = b² − 4ac." },
      { question: "If D < 0, the roots of a quadratic equation are:", options: ["real and distinct", "real and equal", "complex conjugates", "zero"], correct: 2, explanation: "Negative discriminant gives a pair of complex conjugate roots." },
      { question: "The value of i⁴ is:", options: ["−1", "1", "i", "−i"], correct: 1, explanation: "i⁴ = (i²)² = (−1)² = 1." }
    ],
    refreshers: [
      { title: "Imaginary Unit and Powers of i", content: "i = √(−1); i² = −1.\n• Powers cycle with period 4: i¹ = i, i² = −1, i³ = −i, i⁴ = 1.\n• For any integer n: iⁿ depends on n mod 4.\n• Example: i²⁵ = i^(24+1) = i.\n• √(−a) = i√a for a > 0." },
      { title: "Complex Numbers", content: "A complex number is z = a + bi, where a, b ∈ R and i² = −1.\n• a = real part Re(z), b = imaginary part Im(z).\n• a + bi = c + di iff a = c and b = d.\n• Modulus |z| = √(a² + b²).\n• Conjugate z̄ = a − bi.\n• Equality, addition, subtraction, multiplication and division follow usual algebra with i² = −1." },
      { title: "Quadratic Equations and the Discriminant", content: "For ax² + bx + c = 0 (a ≠ 0): D = b² − 4ac.\n• D > 0: two distinct real roots.\n• D = 0: two equal real roots.\n• D < 0: complex conjugate roots.\n• Roots: x = (−b ± √D)/(2a).\n• Sum of roots = −b/a; product = c/a." }
    ]
  },
  understand: [
    { title: "The Imaginary Unit and Powers of i", content: "i = √(−1) and i² = −1.\n• Powers repeat every 4: i, −1, −i, 1, …\n• i^(4k) = 1, i^(4k+1) = i, i^(4k+2) = −1, i^(4k+3) = −i.\n• Negative powers: i⁻ⁿ = 1/iⁿ.\n• √(−a) = i√a for a > 0.\n• Useful for simplifying expressions involving square roots of negatives." },
    { title: "Algebra of Complex Numbers", content: "z = a + bi, w = c + di.\n• Addition: (a+c) + (b+d)i.\n• Subtraction: (a−c) + (b−d)i.\n• Multiplication: (ac − bd) + (ad + bc)i.\n• Division: multiply numerator and denominator by conjugate of denominator.\n• Modulus |z| = √(a² + b²); conjugate z̄ = a − bi.\n• |z|² = z·z̄; 1/z = z̄/|z|²." },
    { title: "Modulus, Conjugate and Argand Plane", content: "Modulus |z| = distance of z from origin in the complex plane.\n• Conjugate z̄ = a − bi is reflection across the real axis.\n• Properties: |z₁z₂| = |z₁||z₂|; |z₁/z₂| = |z₁|/|z₂|; z·z̄ = |z|².\n• Argand plane: x-axis = real axis, y-axis = imaginary axis; z = a + bi is the point (a, b).\n• Polar form: z = r(cos θ + i sin θ), r = |z|, θ = argument." },
    { title: "Quadratic Equations and Roots", content: "For ax² + bx + c = 0, a ≠ 0: D = b² − 4ac.\n• D > 0 → two distinct real roots.\n• D = 0 → two equal real roots.\n• D < 0 → complex conjugate roots.\n• Roots: x = (−b ± √D)/(2a).\n• Sum = −b/a, product = c/a.\n• If roots are α, β, then equation is x² − (α+β)x + αβ = 0." },
    { title: "Solving Quadratic Equations with Complex Roots", content: "When D < 0, write √D = i√|D| and solve.\n• Example: x² + 4 = 0 → x² = −4 → x = ±2i.\n• Example: x² + 2x + 5 = 0 → D = 4 − 20 = −16 → x = (−2 ± 4i)/2 = −1 ± 2i.\n• Complex roots always occur in conjugate pairs for real coefficients.\n• The sum and product formulas hold for complex roots too." }
  ],
  examples: [
    { title: "Example 1: Simplify powers of i", steps: ["Find i²⁷.", "27 = 4×6 + 3 → i²⁷ = i³ = −i."], answer: "i²⁷ = −i.", why: "Powers of i repeat every 4." },
    { title: "Example 2: Add and multiply complex numbers", steps: ["z = 2 + 3i, w = 1 − 2i. Find z + w and z·w.", "z + w = 3 + i.", "z·w = (2)(1) + (2)(−2i) + (3i)(1) + (3i)(−2i) = 2 − 4i + 3i − 6i² = 2 − i + 6 = 8 − i."], answer: "z + w = 3 + i; z·w = 8 − i.", why: "Use distributive law and i² = −1." },
    { title: "Example 3: Modulus and conjugate", steps: ["Find |z| and z̄ for z = 3 − 4i.", "|z| = √(9 + 16) = 5; z̄ = 3 + 4i."], answer: "|z| = 5, z̄ = 3 + 4i.", why: "Modulus uses squares of real and imaginary parts; conjugate flips sign of imaginary part." },
    { title: "Example 4: Divide complex numbers", steps: ["Simplify (1 + i)/(1 − i).", "Multiply by (1 + i)/(1 + i): (1+i)²/(1−i²) = (1 + 2i + i²)/2 = (2i)/2 = i."], answer: "= i.", why: "Multiply numerator and denominator by the conjugate of the denominator." },
    { title: "Example 5: Solve a quadratic with complex roots", steps: ["Solve x² + 2x + 5 = 0.", "D = 4 − 20 = −16 < 0.", "x = (−2 ± √−16)/2 = (−2 ± 4i)/2 = −1 ± 2i."], answer: "x = −1 ± 2i.", why: "Negative discriminant gives complex conjugate roots." },
    { title: "Example 6: Form a quadratic from given roots", steps: ["Form the quadratic with roots 2 + i and 2 − i.", "Sum = 4, product = (2+i)(2−i) = 4 + 1 = 5.", "Equation: x² − 4x + 5 = 0."], answer: "x² − 4x + 5 = 0.", why: "Use x² − (sum)x + product = 0." }
  ],
  practice: [
    { question: "The value of i² is:", options: ["1", "−1", "i", "−i"], answer: 1, diagnosis: ["That's i⁴.", "Correct! i² = −1 by definition.", "That's i¹.", "That's i³."], improveHint: "The imaginary unit satisfies i² = −1." },
    { question: "i¹⁰ equals:", options: ["1", "−1", "i", "−i"], answer: 1, diagnosis: ["That's i^(4k).", "Correct! 10 = 4×2 + 2 → i¹⁰ = i² = −1.", "That's i^(4k+1).", "That's i^(4k+3)."], improveHint: "Reduce exponent mod 4." },
    { question: "The modulus of z = 3 + 4i is:", options: ["7", "5", "1", "25"], answer: 1, diagnosis: ["That's real + imaginary.", "Correct! |z| = √(9 + 16) = 5.", "That's the difference.", "That's |z|²."], improveHint: "|a + bi| = √(a² + b²)." },
    { question: "The conjugate of 2 − 5i is:", options: ["2 + 5i", "−2 + 5i", "−2 − 5i", "5 − 2i"], answer: 0, diagnosis: ["Correct! Flip the sign of the imaginary part.", "Real part unchanged.", "Only imaginary sign changes.", "Wrong order."], improveHint: "Conjugate of a + bi is a − bi." },
    { question: "If D = b² − 4ac < 0, the roots are:", options: ["real and distinct", "real and equal", "complex conjugates", "zero"], answer: 2, diagnosis: ["That's D > 0.", "That's D = 0.", "Correct! Negative D gives complex conjugates.", "Only if c = 0 and b = 0."], improveHint: "D < 0 ⇒ complex conjugate roots." },
    { question: "The roots of x² + 9 = 0 are:", options: ["±3", "±3i", "±9i", "±i"], answer: 1, diagnosis: ["Real roots don't satisfy x² = −9.", "Correct! x² = −9 → x = ±3i.", "3² = 9, not 9i.", "i² = −1, not −9."], improveHint: "x² = −9 ⇒ x = ±√(−9) = ±3i." }
  ],
  revision: [
    "i = √(−1), i² = −1; powers repeat every 4: i, −1, −i, 1.",
    "z = a + bi; Re(z) = a, Im(z) = b; equality: real and imaginary parts equal.",
    "Modulus |z| = √(a² + b²); conjugate z̄ = a − bi; |z|² = z·z̄.",
    "Division: multiply by conjugate of denominator.",
    "Quadratic ax² + bx + c = 0: D = b² − 4ac.",
    "D > 0 distinct real; D = 0 equal real; D < 0 complex conjugates.",
    "Sum of roots = −b/a; product = c/a.",
    "Form equation from roots: x² − (sum)x + product = 0."
  ]
};
