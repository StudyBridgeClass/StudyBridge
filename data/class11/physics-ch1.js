window.class11PhysicsCh1 = {
  chapter: "Units and Measurements",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Units and Measurements, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The SI unit of length is:", options: ["metre", "kilogram", "second", "newton"], correct: 0, explanation: "Metre (m) is the SI base unit of length." },
      { question: "1 km equals how many metres?", options: ["10", "100", "1000", "10000"], correct: 2, explanation: "1 km = 1000 m." },
      { question: "Which is a derived quantity?", options: ["Mass", "Time", "Length", "Speed"], correct: 3, explanation: "Speed = distance/time, made from base quantities." },
      { question: "The SI unit of mass is:", options: ["gram", "kilogram", "pound", "tonne"], correct: 1, explanation: "Kilogram (kg) is the SI base unit of mass." },
      { question: "1 minute equals how many seconds?", options: ["30", "60", "100", "3600"], correct: 1, explanation: "1 minute = 60 seconds." }
    ],
    refreshers: [
      { title: "SI Base Units", content: "There are 7 SI base units:\n• metre (m) — length\n• kilogram (kg) — mass\n• second (s) — time\n• ampere (A) — electric current\n• kelvin (K) — temperature\n• mole (mol) — amount of substance\n• candela (cd) — luminous intensity" },
      { title: "Fundamental vs Derived Quantities", content: "Fundamental quantities are independent: length, mass, time, etc.\n• Derived quantities are made from fundamental ones: speed, force, energy, area, volume.\n• Example: Speed = distance / time." },
      { title: "Prefixes you must know", content: "kilo (k) = 10³\n• centi (c) = 10⁻²\n• milli (m) = 10⁻³\n• micro (μ) = 10⁻⁶\n• nano (n) = 10⁻⁹\n• mega (M) = 10⁶\n• giga (G) = 10⁹" }
    ]
  },
  understand: [
    { title: "What is a Physical Quantity?", content: "A physical quantity is something that can be measured and expressed as a number + unit.\n• Example: length = 5 m, mass = 2 kg, time = 10 s.\n• Without a unit, the number has no meaning." },
    { title: "Units and Measurements", content: "Measurement = numerical value × unit.\n• Example: 5 m means numerical value 5, unit metre.\n• We use SI units worldwide for consistency.\n• In physics, every measurement must have a unit." },
    { title: "Significant Figures", content: "Significant figures tell us how precise a measurement is.\n• All non-zero digits are significant: 123 → 3 sig figs.\n• Zeros between non-zero digits are significant: 1002 → 4 sig figs.\n• Leading zeros are not significant: 0.0025 → 2 sig figs.\n• Trailing zeros after decimal are significant: 2.500 → 4 sig figs." },
    { title: "Dimensional Analysis", content: "Dimensions express a quantity in terms of base dimensions: M (mass), L (length), T (time).\n• Speed: [M⁰ L¹ T⁻¹]\n• Force: [M¹ L¹ T⁻²]\n• Energy: [M¹ L² T⁻²]\n• Used to check correctness of equations and derive relations." },
    { title: "Errors in Measurement", content: "No measurement is perfect.\n• Absolute error = |true value − measured value|\n• Relative error = absolute error / true value\n• Percentage error = relative error × 100%\n• Types: systematic errors, random errors, gross errors." }
  ],
  examples: [
    { title: "Example 1: Convert 5 km to metres", steps: ["1 km = 1000 m", "5 km = 5 × 1000 m", "= 5000 m"], answer: "5 km = 5000 m.", why: "Use the conversion factor 1 km = 1000 m and multiply." },
    { title: "Example 2: Find dimensions of Force", steps: ["Force = mass × acceleration", "mass → [M]", "acceleration = velocity/time = (L/T)/T = [L T⁻²]", "Force → [M] × [L T⁻²] = [M L T⁻²]"], answer: "Dimensions of force = [M L T⁻²].", why: "Write each quantity in terms of M, L, T and combine." },
    { title: "Example 3: Count significant figures in 0.00340", steps: ["Leading zeros are not significant", "3 and 4 are significant", "Trailing zero after decimal is significant", "So 3 significant figures"], answer: "0.00340 has 3 significant figures.", why: "Ignore leading zeros; count from first non-zero digit to the last digit." },
    { title: "Example 4: Find the dimensional formula of Pressure", steps: ["Pressure = Force / Area", "Force → [M L T⁻²]", "Area → [L²]", "Pressure → [M L T⁻²] / [L²] = [M L⁻¹ T⁻²]"], answer: "Dimensions of pressure = [M L⁻¹ T⁻²].", why: "Divide force dimensions by area dimensions." },
    { title: "Example 5: Percentage error in area if radius error is 1%", steps: ["Area A = πr²", "Relative error in A = 2 × (relative error in r)", "= 2 × 1%", "= 2%"], answer: "Percentage error in area = 2%.", why: "For a power n, percentage error multiplies by n." },
    { title: "Example 6: Check correctness of v = u + at using dimensions", steps: ["LHS: [v] = [L T⁻¹]", "RHS: [u] = [L T⁻¹]; [at] = [L T⁻²] × [T] = [L T⁻¹]", "Both sides have same dimensions → equation is dimensionally correct"], answer: "v = u + at is dimensionally correct.", why: "Principle of homogeneity: every term in an equation must have same dimensions." }
  ],
  practice: [
    { question: "The SI unit of time is:", options: ["hour", "minute", "second", "day"], answer: 2, diagnosis: ["Hour is not the SI unit.", "Minute is not the SI unit.", "Correct! The SI base unit of time is second (s).", "Day is not the SI unit."], improveHint: "The SI base unit of time is second (s)." },
    { question: "Which of these is a derived quantity?", options: ["Length", "Mass", "Time", "Area"], answer: 3, diagnosis: ["Length is a fundamental quantity.", "Mass is a fundamental quantity.", "Time is a fundamental quantity.", "Correct! Area = length × length, so it is derived."], improveHint: "Derived quantities are made from base quantities — Area = L²." },
    { question: "Number of significant figures in 100.0 is:", options: ["1", "2", "3", "4"], answer: 3, diagnosis: ["You ignored trailing zeros.", "Count all significant digits.", "Trailing zero after decimal is significant — so 4.", "Correct! 1, 0, 0, 0 are all significant when a decimal point is present."], improveHint: "When a decimal point is present, trailing zeros are significant." },
    { question: "Which of the following is a fundamental SI unit?", options: ["newton", "joule", "kilogram", "watt"], answer: 2, diagnosis: ["Newton is derived (kg·m/s²).", "Joule is derived (N·m).", "Correct! Kilogram (kg) is the SI base unit of mass.", "Watt is derived (J/s)."], improveHint: "Fundamental SI units include metre, kilogram, second, ampere, kelvin, mole, candela." },
    { question: "1 nano is equal to:", options: ["10⁻³", "10⁻⁶", "10⁻⁹", "10⁻¹²"], answer: 2, diagnosis: ["10⁻³ is milli.", "10⁻⁶ is micro.", "Correct! nano (n) = 10⁻⁹.", "10⁻¹² is pico."], improveHint: "Prefix table: m = 10⁻³, μ = 10⁻⁶, n = 10⁻⁹, p = 10⁻¹²." },
    { question: "The dimensional formula of velocity is:", options: ["[M L T⁻¹]", "[L T⁻¹]", "[M L T⁻²]", "[L² T⁻¹]"], answer: 1, diagnosis: ["Velocity is a derived quantity without mass dimension.", "Correct! Velocity = displacement/time → [L T⁻¹].", "That is acceleration.", "That is not velocity."], improveHint: "Velocity = displacement/time → [L]/[T] = [L T⁻¹]." }
  ],
  revision: [
    "SI has 7 base units: m, kg, s, A, K, mol, cd.",
    "Measurement = numerical value × unit.",
    "Fundamental quantities: length, mass, time, etc.",
    "Derived quantities: speed, force, energy, area.",
    "Dimensions: [M], [L], [T].",
    "Significant figures show precision.",
    "Prefixes: k = 10³, c = 10⁻², m = 10⁻³, μ = 10⁻⁶, n = 10⁻⁹.",
    "Errors: absolute, relative, percentage."
  ]
};
