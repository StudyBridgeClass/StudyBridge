window.class11MathsCh5Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Maths pattern. Not official CBSE papers.",
  mcqs: [
    { question: "i²⁵ equals:", options: ["1", "−1", "i", "−i"], correct: 2, explanation: "25 mod 4 = 1 → i²⁵ = i." },
    { question: "The modulus of z = 5 − 12i is:", options: ["13", "17", "7", "169"], correct: 0, explanation: "|z| = √(25 + 144) = √169 = 13." },
    { question: "The conjugate of 3 + 4i is:", options: ["3 − 4i", "−3 + 4i", "−3 − 4i", "4 + 3i"], correct: 0, explanation: "Flip sign of imaginary part." },
    { question: "If z = 1 + i, then z² equals:", options: ["2i", "−2i", "2", "−2"], correct: 0, explanation: "(1 + i)² = 1 + 2i + i² = 2i." },
    { question: "The roots of x² + 4x + 8 = 0 are:", options: ["−2 ± 2i", "2 ± 2i", "−4 ± 4i", "−2 ± i"], correct: 0, explanation: "D = 16 − 32 = −16 → x = (−4 ± 4i)/2 = −2 ± 2i." },
    { question: "If α and β are roots of x² − 5x + 6 = 0, then α + β equals:", options: ["5", "−5", "6", "1"], correct: 0, explanation: "Sum = −b/a = 5." },
    { question: "The reciprocal of 1 + i is:", options: ["(1 − i)/2", "1 − i", "(1 + i)/2", "2i"], correct: 0, explanation: "1/(1+i) = (1−i)/((1+i)(1−i)) = (1−i)/2." },
    { question: "If D = 0 for a quadratic, its roots are:", options: ["real and equal", "real and distinct", "complex", "imaginary"], correct: 0, explanation: "D = 0 → equal real roots." }
  ],
  assertionReason: [
    { assertion: "The sum of a complex number and its conjugate is real.", reason: "z + z̄ = (a + bi) + (a − bi) = 2a, which is real.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "The imaginary parts cancel, leaving a real number." },
    { assertion: "Complex roots of a real quadratic equation occur in conjugate pairs.", reason: "If a + bi is a root, substituting it into real-coefficient equation shows a − bi is also a root.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "For real coefficients, complex roots come in conjugate pairs." },
    { assertion: "i⁴ = 1.", reason: "i² = −1, so i⁴ = (−1)² = 1.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Direct computation using i² = −1." }
  ],
  shortAnswers: [
    { question: "Define a complex number and write its standard form.", answer: "A complex number is of the form z = a + bi, where a, b ∈ R and i² = −1; a is the real part and b the imaginary part." },
    { question: "Find the modulus and conjugate of z = 2 − 3i.", answer: "|z| = √(4 + 9) = √13; z̄ = 2 + 3i." },
    { question: "When does a quadratic equation have complex roots?", answer: "When its discriminant D = b² − 4ac < 0, the roots are a pair of complex conjugates." }
  ],
  longAnswers: [
    { question: "Solve x² − 2x + 10 = 0 and verify the sum and product of roots.", answer: "D = 4 − 40 = −36 < 0 → x = (2 ± √−36)/2 = (2 ± 6i)/2 = 1 ± 3i.\nRoots: α = 1 + 3i, β = 1 − 3i.\nSum = 2 = −b/a = 2/1 ✓; product = 1² + 3² = 10 = c/a = 10/1 ✓.", markingPoints: ["Computes discriminant = −36", "Writes √D = 6i", "Finds roots 1 ± 3i", "Verifies sum 2 and product 10"] },
    { question: "Simplify (2 + 3i)/(1 − 2i) in the form a + bi.", answer: "Multiply numerator and denominator by the conjugate 1 + 2i:\n(2 + 3i)(1 + 2i)/((1 − 2i)(1 + 2i)) = (2 + 4i + 3i + 6i²)/(1 + 4)\n= (2 + 7i − 6)/5 = (−4 + 7i)/5 = −4/5 + (7/5)i.", markingPoints: ["Multiplies by conjugate 1 + 2i", "Expands numerator using i² = −1", "Denominator becomes 1 + 4 = 5", "Splits into a + bi form"] }
  ]
};
