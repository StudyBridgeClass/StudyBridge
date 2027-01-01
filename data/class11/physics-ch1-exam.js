window.class11PhysicsCh1Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Physics pattern. Not official CBSE papers.",
  mcqs: [
    { question: "Which of the following is a dimensionless quantity?", options: ["Velocity", "Acceleration", "Strain", "Force"], correct: 2, explanation: "Strain = change in length / original length → dimensionless." },
    { question: "The dimensional formula of Planck's constant is:", options: ["[M L² T⁻¹]", "[M L² T⁻²]", "[M L T⁻¹]", "[M L² T⁻³]"], correct: 0, explanation: "E = hν → h = E/ν → [M L² T⁻²] / [T⁻¹] = [M L² T⁻¹]." },
    { question: "The number of significant figures in 0.00450 is:", options: ["2", "3", "4", "5"], correct: 1, explanation: "Leading zeros are not significant; 4, 5, 0 → 3 significant figures." },
    { question: "Which of the following is not a fundamental SI unit?", options: ["metre", "kilogram", "newton", "second"], correct: 2, explanation: "Newton is a derived unit (kg·m/s²)." },
    { question: "If the percentage error in mass is 2% and in velocity is 3%, the percentage error in kinetic energy is:", options: ["5%", "7%", "8%", "11%"], correct: 2, explanation: "KE = ½mv² → % error = 2% + 2×3% = 8%." },
    { question: "The SI unit of electric current is:", options: ["volt", "ampere", "ohm", "watt"], correct: 1, explanation: "Ampere (A) is the SI base unit of current." },
    { question: "Which of the following has the same dimensions as energy?", options: ["Power", "Force", "Work", "Momentum"], correct: 2, explanation: "Work and energy have the same dimensions [M L² T⁻²]." },
    { question: "The dimensional formula of pressure is:", options: ["[M L⁻¹ T⁻²]", "[M L T⁻²]", "[M L² T⁻²]", "[M L⁻¹ T⁻¹]"], correct: 0, explanation: "Pressure = Force/Area = [M L T⁻²] / [L²] = [M L⁻¹ T⁻²]." }
  ],
  assertionReason: [
    { assertion: "Dimensional analysis can be used to derive relations among physical quantities.", reason: "It is based on the principle of homogeneity of dimensions.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Dimensional analysis uses homogeneity — both are true and related." },
    { assertion: "A dimensionless quantity has no unit.", reason: "Dimensionless quantities are ratios of similar quantities.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 1, explanation: "Both statements are true, but the second is not the exact explanation of the first." },
    { assertion: "All derived quantities have units.", reason: "Derived quantities are formed from fundamental quantities.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Derived quantities formed from fundamental quantities have units." }
  ],
  shortAnswers: [
    { question: "Define a physical quantity with two examples.", answer: "A physical quantity is a measurable property expressed as a number and a unit. Examples: length (5 m), mass (2 kg)." },
    { question: "What are significant figures? Give an example.", answer: "Significant figures indicate the precision of a measurement. Example: 2.500 has 4 significant figures." },
    { question: "State the principle of homogeneity of dimensions.", answer: "Only quantities with the same dimensions can be added or subtracted; this is used to check the correctness of equations." }
  ],
  longAnswers: [
    { question: "Explain the types of errors in measurement.", answer: "Errors are of three main types: (1) Systematic errors — due to faulty instruments or procedures, (2) Random errors — unpredictable variations, (3) Gross errors — human mistakes while reading or recording.", markingPoints: ["Mentions systematic errors", "Mentions random errors", "Mentions gross errors", "Gives ways to reduce errors"] },
    { question: "Using dimensional analysis, derive the relation for the time period of a simple pendulum.", answer: "Let T depend on length l, acceleration due to gravity g, and mass m. T = k·l^a·g^b·m^c. Writing dimensions: [T] = [L]^a·[L T⁻²]^b·[M]^c. Equating powers: M: c=0; L: a+b=0; T: 1 = −2b → b = −1/2 → a = 1/2. Hence T = k·√(l/g).", markingPoints: ["Assumes T depends on l, g, m", "Writes dimensional equation", "Solves for a, b, c", "Gives final relation T = k√(l/g)"] }
  ]
};
