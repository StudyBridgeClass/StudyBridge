window.class11ChemistryCh1Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Chemistry pattern. Not official CBSE papers.",
  mcqs: [
    { question: "The number of moles in 5.6 L of an ideal gas at STP is:", options: ["0.25", "0.5", "1", "2"], correct: 0, explanation: "n = V/22.4 = 5.6/22.4 = 0.25 mol." },
    { question: "The number of atoms in 1 mol of H₂O is:", options: ["6.022 × 10²³", "1.806 × 10²⁴", "3.011 × 10²³", "1.204 × 10²⁴"], correct: 1, explanation: "1 molecule H₂O has 3 atoms; 1 mol has 3 × 6.022×10²³ = 1.806×10²⁴ atoms." },
    { question: "Molarity of a solution containing 0.5 mol of solute in 250 mL is:", options: ["0.5 M", "1 M", "2 M", "0.25 M"], correct: 2, explanation: "M = n/V = 0.5/0.25 = 2 M." },
    { question: "Mass percent of a solution with 20 g solute in 100 g solution is:", options: ["20%", "10%", "25%", "80%"], correct: 0, explanation: "(20/100) × 100 = 20%." },
    { question: "Which of the following has the largest number of molecules?", options: ["1 g H₂", "1 g O₂", "1 g N₂", "1 g CO₂"], correct: 0, explanation: "Smallest molar mass (H₂ = 2 g/mol) gives the largest moles per gram." },
    { question: "In the reaction 2H₂ + O₂ → 2H₂O, if 4 mol H₂ reacts with 1 mol O₂, the limiting reagent is:", options: ["H₂", "O₂", "H₂O", "both"], correct: 1, explanation: "4 mol H₂ needs 2 mol O₂; only 1 mol O₂ is present → O₂ is limiting." },
    { question: "The number of significant figures in 2.500 is:", options: ["1", "2", "3", "4"], correct: 3, explanation: "Trailing zeros after decimal are significant → 4 significant figures." },
    { question: "The molecular mass of H₂SO₄ (H=1, S=32, O=16) is:", options: ["98 u", "96 u", "100 u", "88 u"], correct: 0, explanation: "2×1 + 32 + 4×16 = 2 + 32 + 64 = 98 u." }
  ],
  assertionReason: [
    { assertion: "One mole of different gases occupies the same volume at the same temperature and pressure.", reason: "Avogadro's law states equal volumes of gases at the same T and P contain equal numbers of molecules.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Avogadro's law directly gives this: 22.4 L at STP for 1 mole of any ideal gas." },
    { assertion: "Molarity of a solution changes with temperature.", reason: "Molarity involves volume of solution, which changes with temperature.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Volume expands on heating, so molarity (mol/L) changes; molality does not." },
    { assertion: "The limiting reagent determines the maximum amount of product formed.", reason: "The reaction stops when the limiting reagent is completely consumed.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Once the limiting reagent is used up, no more product can form." }
  ],
  shortAnswers: [
    { question: "Define mole and Avogadro's constant.", answer: "One mole is the amount of substance containing as many entities as there are atoms in exactly 12 g of carbon-12. Avogadro's constant N_A = 6.022 × 10²³ mol⁻¹." },
    { question: "What is a limiting reagent?", answer: "The limiting reagent is the reactant that is completely consumed in a reaction and therefore limits the amount of product formed." },
    { question: "Define molarity and molality.", answer: "Molarity = moles of solute per litre of solution (mol/L). Molality = moles of solute per kilogram of solvent (mol/kg)." }
  ],
  longAnswers: [
    { question: "Explain the laws of chemical combination with examples.", answer: "1. Law of conservation of mass: mass is neither created nor destroyed in a chemical reaction (Lavoisier). 2. Law of definite proportions: a compound always contains the same elements in the same proportions by mass (Proust). 3. Law of multiple proportions: when two elements form more than one compound, the masses of one element that combine with a fixed mass of the other are in small whole-number ratios (Dalton). 4. Gay-Lussac's law of gaseous volumes: gases combine in simple whole-number volume ratios at the same T and P. 5. Avogadro's law: equal volumes of gases at the same T and P contain equal numbers of molecules.", markingPoints: ["Conservation of mass", "Definite proportions", "Multiple proportions", "Avogadro's law"] },
    { question: "Derive the relationship between molarity and mole fraction.", answer: "Consider a binary solution with n_A moles of solute and n_B moles of solvent. Mole fraction of solute x_A = n_A/(n_A + n_B). Molarity M = n_A/V(L) where V is the volume of solution. Mass of solvent = n_B × M_B (g), so molality m = n_A/(n_B × M_B/1000) = 1000 n_A/(n_B M_B). From x_A = n_A/(n_A+n_B) and m = 1000 n_A/(n_B M_B), the relation between x_A and m is: x_A = m M_B/(1000 + m M_B).", markingPoints: ["Defines mole fraction and molality", "Relates n_A and n_B", "Uses mass of solvent in kg", "Derives x_A = mM_B/(1000 + mM_B)"] }
  ]
};
