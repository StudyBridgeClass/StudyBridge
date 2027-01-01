window.class11ChemistryCh1 = {
  chapter: "Some Basic Concepts of Chemistry",
  tagline: "Class 11 Chemistry — build the base right from zero",
  startFromZero: {
    intro: "Before starting Some Basic Concepts of Chemistry, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The SI unit of amount of substance is:", options: ["gram", "mole", "kilogram", "litre"], correct: 1, explanation: "Mole (mol) is the SI base unit for amount of substance." },
      { question: "Avogadro's number is approximately:", options: ["6.022 × 10²³", "3.14 × 10²³", "1.38 × 10⁻²³", "9.8 × 10²³"], correct: 0, explanation: "One mole contains 6.022 × 10²³ particles." },
      { question: "The atomic mass of an element is expressed in:", options: ["grams", "kilograms", "atomic mass units (u)", "moles"], correct: 2, explanation: "Relative atomic masses are expressed in atomic mass units (u)." },
      { question: "Which of the following is a pure substance?", options: ["air", "sea water", "distilled water", "milk"], correct: 2, explanation: "Distilled water is a compound (pure substance); the others are mixtures." },
      { question: "The number of significant figures in 0.00450 is:", options: ["2", "3", "4", "5"], correct: 1, explanation: "Leading zeros are not significant; 4, 5, 0 → 3 significant figures." }
    ],
    refreshers: [
      { title: "Mole Concept", content: "One mole is the amount of substance containing as many particles as there are atoms in exactly 12 g of carbon-12.\n• 1 mole = 6.022 × 10²³ particles (Avogadro's number).\n• Molar mass = mass of 1 mole of a substance (g/mol).\n• Number of moles n = given mass / molar mass = N / N_A.\n• At STP, 1 mole of an ideal gas occupies 22.4 L." },
      { title: "Atomic and Molecular Masses", content: "Atomic mass unit (u) = 1/12 of the mass of one carbon-12 atom ≈ 1.66 × 10⁻²⁷ kg.\n• Relative atomic mass is a ratio — dimensionless.\n• Average atomic mass of an element accounts for isotope abundances.\n• Molecular mass = sum of atomic masses of all atoms in the molecule.\n• Formula mass is used for ionic compounds." },
      { title: "Concentration Terms", content: "Mass percent = (mass of solute / mass of solution) × 100.\n• Mole fraction x_A = n_A / (n_A + n_B).\n• Molarity M = moles of solute / volume of solution in litres (mol/L).\n• Molality m = moles of solute / mass of solvent in kg (mol/kg).\n• Molarity depends on temperature (volume changes); molality does not." }
    ]
  },
  understand: [
    { title: "Matter and Its Classification", content: "Matter is anything that has mass and occupies space.\n• Classification: solid, liquid, gas (physical states); elements, compounds, mixtures (chemical classification).\n• Mixtures: homogeneous (air, salt solution) and heterogeneous (sand + water).\n• Pure substances: elements (e.g. oxygen) and compounds (e.g. water).\n• Chemical properties depend on the composition and arrangement of particles." },
    { title: "Atomic and Molecular Masses; Mole Concept", content: "Atomic mass unit (u) = 1/12 mass of a C-12 atom ≈ 1.66 × 10⁻²⁷ kg.\n• Molecular mass = sum of atomic masses in a molecule; formula mass for ionic compounds.\n• 1 mole = 6.022 × 10²³ entities (Avogadro's number, N_A).\n• n = mass/molar mass = N/N_A = volume at STP/22.4 L (for gases).\n• Molar volume at STP = 22.4 L for any ideal gas." },
    { title: "Stoichiometry and Limiting Reagent", content: "Stoichiometry deals with quantitative relationships in chemical reactions.\n• Balanced equation gives mole ratios of reactants and products.\n• Limiting reagent: the reactant that is fully consumed first and limits the amount of product formed.\n• Excess reagent: the reactant left over after the reaction.\n• Percentage yield = (actual yield / theoretical yield) × 100." },
    { title: "Concentration Terms", content: "Mass percent = (mass of solute/mass of solution) × 100.\n• Mole fraction x_A = n_A/(n_A + n_B); sum of mole fractions = 1.\n• Molarity M = moles of solute / litres of solution (mol/L).\n• Molality m = moles of solute / kg of solvent (mol/kg).\n• Molarity changes with temperature; molality does not.\n• ppm = parts per million (mass ratio × 10⁶)." },
    { title: "Significant Figures and Dimensional Analysis", content: "Significant figures indicate the precision of a measurement.\n• Rules: all non-zero digits significant; zeros between non-zero digits significant; leading zeros not significant; trailing zeros after decimal significant.\n• Addition/subtraction: result limited by least decimal places.\n• Multiplication/division: result limited by least significant figures.\n• Dimensional analysis uses units as algebraic quantities to convert between units and check equations." }
  ],
  examples: [
    { title: "Example 1: Number of moles", steps: ["Find the number of moles in 36 g of water (molar mass = 18 g/mol).", "n = mass / molar mass = 36 / 18."], answer: "n = 2 mol.", why: "Use n = m/M." },
    { title: "Example 2: Number of molecules", steps: ["How many molecules are in 0.5 mol of CO₂?", "N = n × N_A = 0.5 × 6.022 × 10²³"], answer: "N = 3.011 × 10²³ molecules.", why: "Use N = n × N_A." },
    { title: "Example 3: Molarity", steps: ["10 g of NaOH (M = 40 g/mol) is dissolved in water to make 500 mL of solution. Find molarity.", "n = 10/40 = 0.25 mol; V = 0.5 L; M = n/V = 0.25/0.5."], answer: "Molarity = 0.5 M.", why: "Use M = moles/volume(L)." },
    { title: "Example 4: Mass percent", steps: ["5 g of sugar is dissolved in 95 g of water. Find mass percent of sugar.", "Mass percent = (5 / (5 + 95)) × 100 = (5/100) × 100."], answer: "Mass percent = 5%.", why: "Use mass% = (mass solute/mass solution) × 100." },
    { title: "Example 5: Limiting reagent", steps: ["In the reaction N₂ + 3H₂ → 2NH₃, if 1 mol N₂ reacts with 2 mol H₂, which is limiting?", "For 1 mol N₂ we need 3 mol H₂; only 2 mol is available → H₂ is limiting."], answer: "H₂ is the limiting reagent.", why: "Compare the available mole ratio with the stoichiometric ratio." },
    { title: "Example 6: Volume at STP", steps: ["What volume does 0.25 mol of an ideal gas occupy at STP (22.4 L/mol)?", "V = n × 22.4 = 0.25 × 22.4."], answer: "V = 5.6 L.", why: "At STP, 1 mol occupies 22.4 L." }
  ],
  practice: [
    { question: "The SI unit of amount of substance is:", options: ["gram", "mole", "litre", "kelvin"], answer: 1, diagnosis: ["Gram is mass.", "Correct! Mole (mol) is the SI unit of amount of substance.", "Litre is volume.", "Kelvin is temperature."], improveHint: "Amount of substance → mole (mol)." },
    { question: "Avogadro's number is:", options: ["6.022 × 10²³", "6.022 × 10²²", "3.011 × 10²³", "1.66 × 10⁻²⁷"], answer: 0, diagnosis: ["Correct! 1 mole = 6.022 × 10²³ entities.", "Wrong power of 10.", "That's half of Avogadro's number.", "That is the atomic mass unit in kg."], improveHint: "N_A = 6.022 × 10²³ mol⁻¹." },
    { question: "The number of moles in 44 g of CO₂ (M = 44 g/mol) is:", options: ["0.5", "1", "2", "44"], answer: 1, diagnosis: ["That is 22 g.", "Correct! n = 44/44 = 1 mol.", "That is 88 g.", "That is the mass value."], improveHint: "n = mass/molar mass." },
    { question: "Molarity is defined as:", options: ["moles of solute / kg of solvent", "moles of solute / litre of solution", "mass of solute / mass of solution", "volume of solute / volume of solvent"], answer: 1, diagnosis: ["That is molality.", "Correct! Molarity = moles of solute per litre of solution.", "That is mass percent.", "That is volume ratio."], improveHint: "Molarity = mol/L of solution." },
    { question: "Which of the following is a homogeneous mixture?", options: ["sand and water", "oil and water", "salt in water", "mud in water"], answer: 2, diagnosis: ["Sand and water is heterogeneous.", "Oil and water separate into layers.", "Correct! Salt dissolves uniformly → homogeneous.", "Muddy water is heterogeneous."], improveHint: "Homogeneous = uniform composition throughout." },
    { question: "The number of significant figures in 0.00250 is:", options: ["2", "3", "4", "5"], answer: 1, diagnosis: ["Count all non-zero and trailing decimal zeros.", "Correct! 2, 5, 0 → 3 significant figures.", "Leading zeros are not significant.", "Too many."], improveHint: "Leading zeros not significant; trailing zeros after decimal are." }
  ],
  revision: [
    "Mole: 1 mol = 6.022 × 10²³ particles (N_A).",
    "n = mass/molar mass = N/N_A = V(STP)/22.4 L.",
    "Atomic mass unit u = 1/12 mass of C-12 atom ≈ 1.66×10⁻²⁷ kg.",
    "Molecular mass = sum of atomic masses; formula mass for ionic compounds.",
    "Stoichiometry: balanced equation gives mole ratios; limiting reagent is consumed first.",
    "Molarity = mol solute/L solution; molality = mol solute/kg solvent.",
    "Mass percent = (mass solute/mass solution) × 100; mole fraction x_A = n_A/Σn.",
    "Significant figures: all non-zero; zeros between non-zero; trailing zeros after decimal significant."
  ]
};
