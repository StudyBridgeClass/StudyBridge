window.class11ChemistryCh5 = {
  chapter: "Thermodynamics",
  tagline: "Class 11 Chemistry — build the base right from zero",
  startFromZero: {
    intro: "Before starting Thermodynamics (Chemistry), let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "In thermodynamics, the system plus surroundings is called the:", options: ["boundary", "universe", "phase", "mixture"], correct: 1, explanation: "Universe = system + surroundings." },
      { question: "A process in which no heat is exchanged with the surroundings is:", options: ["isothermal", "adiabatic", "isobaric", "cyclic"], correct: 1, explanation: "Adiabatic process: Q = 0." },
      { question: "The enthalpy change of a reaction at constant pressure is equal to:", options: ["ΔU", "q_p", "w", "ΔS"], correct: 1, explanation: "At constant pressure, ΔH = q_p." },
      { question: "Which of the following is a state function?", options: ["work", "heat", "enthalpy", "path"], correct: 2, explanation: "Enthalpy (H) is a state function; heat and work are path functions." },
      { question: "For a spontaneous process, the change in Gibbs free energy (ΔG) is:", options: ["positive", "negative", "zero", "always positive"], correct: 1, explanation: "ΔG < 0 → spontaneous process." }
    ],
    refreshers: [
      { title: "System, Surroundings and Types of Systems", content: "System: part of the universe under study; surroundings: the rest; boundary: separates them.\n• Open system: exchanges matter and energy with surroundings.\n• Closed system: exchanges energy but not matter.\n• Isolated system: exchanges neither matter nor energy.\n• State functions depend only on the state of the system (P, V, T, U, H, S, G); path functions depend on the route (heat q, work w)." },
      { title: "First Law and Enthalpy", content: "First law: ΔU = q + w (IUPAC sign convention: q > 0 if heat absorbed by system, w > 0 if work done on system).\n• Work done by/on the system: w = −P_ext ΔV.\n• Enthalpy H = U + PV; ΔH = q_p (heat change at constant pressure).\n• Exothermic reaction: ΔH < 0; endothermic: ΔH > 0.\n• Hess's law: total enthalpy change of a reaction is independent of the path — it depends only on initial and final states." },
      { title: "Entropy and Gibbs Free Energy", content: "Entropy S is a measure of randomness or disorder; unit J/(mol·K).\n• Second law: for a spontaneous process, ΔS_total (universe) > 0.\n• Third law: entropy of a perfectly crystalline solid at 0 K is zero.\n• Gibbs free energy: G = H − TS; at constant T and P: ΔG = ΔH − TΔS.\n• Spontaneity: ΔG < 0 spontaneous; ΔG = 0 equilibrium; ΔG > 0 non-spontaneous." }
    ]
  },
  understand: [
    { title: "Thermodynamic Terms and First Law", content: "System: part of the universe being studied; surroundings: everything else; boundary: separates them.\n• Open system: exchanges both matter and energy; closed: energy only; isolated: neither.\n• State functions: P, V, T, U, H, S, G; path functions: q, w.\n• First law of thermodynamics: ΔU = q + w (energy conservation).\n• Sign convention (IUPAC): q > 0 if heat absorbed by system; w > 0 if work done on system.\n• Work: w = −P_ext ΔV (expansion work)." },
    { title: "Enthalpy and Thermochemical Equations", content: "Enthalpy H = U + PV; ΔH = q_p at constant pressure.\n• Exothermic: ΔH < 0 (heat released); endothermic: ΔH > 0.\n• Standard enthalpy of formation (ΔH_f°): enthalpy change when 1 mol of a compound is formed from its elements in standard states.\n• Enthalpy of combustion, neutralisation, atomisation, sublimation, phase transitions.\n• Thermochemical equations include physical states and ΔH values; reversing a reaction changes the sign of ΔH; multiplying by n multiplies ΔH by n." },
    { title: "Hess's Law and Enthalpy Calculations", content: "Hess's law: the total enthalpy change of a reaction is independent of the pathway — it depends only on initial and final states.\n• Useful for reactions that cannot be measured directly (e.g. formation of CO).\n• ΔH_rxn = ΣΔH_f(products) − ΣΔH_f(reactants).\n• Bond enthalpy method: ΔH_rxn = Σ(bond energies of bonds broken) − Σ(bond energies of bonds formed).\n• ΔH_rxn = ΔU_rxn + Δn_g RT (relation between enthalpy and internal energy change)." },
    { title: "Entropy and Second Law of Thermodynamics", content: "Entropy S: measure of disorder/randomness; unit J/(mol·K).\n• Second law: for a spontaneous process, the total entropy change of the universe is positive: ΔS_universe > 0.\n• ΔS = q_rev/T for a reversible process.\n• Entropy increases with: increase in temperature, phase change (solid → liquid → gas), increase in number of moles of gas, mixing of gases.\n• Third law: entropy of a perfectly crystalline substance at 0 K is zero." },
    { title: "Gibbs Free Energy and Spontaneity", content: "Gibbs free energy G = H − TS; at constant T and P: ΔG = ΔH − TΔS.\n• ΔG < 0 → spontaneous (feasible) process.\n• ΔG = 0 → system at equilibrium.\n• ΔG > 0 → non-spontaneous process.\n• Temperature effect: for ΔH < 0 and ΔS > 0, ΔG is always negative (spontaneous at all T); for ΔH > 0 and ΔS < 0, non-spontaneous at all T.\n• Standard Gibbs energy change: ΔG° = ΔH° − TΔS°; relation to equilibrium constant: ΔG° = −RT ln K." }
  ],
  examples: [
    { title: "Example 1: Work done during expansion", steps: ["A gas expands against a constant external pressure of 1 atm from 2 L to 5 L. Find the work done (in J).", "w = −P_ext ΔV = −1 atm × (5 − 2) L = −3 L·atm.", "1 L·atm = 101.3 J → w = −3 × 101.3 = −303.9 J."], answer: "w = −303.9 J (work done by the gas).", why: "Use w = −P_ext ΔV; convert L·atm to J using 1 L·atm = 101.3 J." },
    { title: "Example 2: First law — ΔU calculation", steps: ["A system absorbs 500 J of heat and does 200 J of work on the surroundings. Find ΔU.", "ΔU = q + w; q = +500 J, w = −200 J.", "ΔU = 500 − 200 = 300 J."], answer: "ΔU = 300 J.", why: "Use ΔU = q + w with IUPAC signs (work done by system is negative)." },
    { title: "Example 3: Hess's law", steps: ["Given: C + O₂ → CO₂, ΔH = −393.5 kJ; CO + ½O₂ → CO₂, ΔH = −283.0 kJ. Find ΔH for C + ½O₂ → CO.", "Reverse the second equation: CO₂ → CO + ½O₂, ΔH = +283.0 kJ.", "Add to the first: C + ½O₂ → CO, ΔH = −393.5 + 283.0 = −110.5 kJ."], answer: "ΔH = −110.5 kJ.", why: "Use Hess's law: add equations after reversing/multiplying them; correspondingly adjust ΔH." },
    { title: "Example 4: Entropy change in phase transition", steps: ["Calculate ΔS for melting 1 mol of ice at 0 °C (ΔH_fus = 6.01 kJ/mol).", "T = 273 K; ΔS = ΔH/T = 6010/273."], answer: "ΔS ≈ 22.0 J/(mol·K).", why: "Use ΔS = ΔH/T for reversible phase change at constant temperature." },
    { title: "Example 5: Gibbs free energy and spontaneity", steps: ["For a reaction, ΔH = −40 kJ/mol and ΔS = −100 J/(mol·K) at 298 K. Is it spontaneous?", "ΔG = ΔH − TΔS = −40,000 − 298 × (−100)", "= −40,000 + 29,800 = −10,200 J = −10.2 kJ."], answer: "ΔG = −10.2 kJ → spontaneous.", why: "Use ΔG = ΔH − TΔS; negative ΔG → spontaneous." },
    { title: "Example 6: Relation between ΔG° and K", steps: ["For a reaction, ΔG° = −5.7 kJ/mol at 298 K. Find the equilibrium constant K (R = 8.314 J/(mol·K)).", "ΔG° = −RT ln K → ln K = −ΔG°/(RT) = 5700/(8.314 × 298) ≈ 2.30", "K = e^2.30 ≈ 10."], answer: "K ≈ 10.", why: "Use ΔG° = −RT ln K." }
  ],
  practice: [
    { question: "The universe in thermodynamics is:", options: ["system only", "surroundings only", "system + surroundings", "boundary"], answer: 2, diagnosis: ["System is only the part under study.", "Surroundings is only the rest.", "Correct! Universe = system + surroundings.", "Boundary separates them."], improveHint: "Universe = system + surroundings." },
    { question: "In an adiabatic process:", options: ["Q = 0", "ΔU = 0", "W = 0", "ΔH = 0"], answer: 0, diagnosis: ["Correct! No heat exchange → Q = 0.", "ΔU = 0 is for an isothermal process (ideal gas).", "W = 0 is isochoric.", "ΔH = 0 is not general."], improveHint: "Adiabatic: Q = 0; ΔU = w." },
    { question: "Which of the following is a state function?", options: ["work", "heat", "enthalpy", "path"], answer: 2, diagnosis: ["Work is a path function.", "Heat is a path function.", "Correct! Enthalpy H is a state function.", "Path is not a thermodynamic quantity."], improveHint: "State functions: U, H, S, G, P, V, T." },
    { question: "For a spontaneous process at constant T and P:", options: ["ΔG > 0", "ΔG < 0", "ΔG = 0", "ΔS = 0"], answer: 1, diagnosis: ["Positive ΔG → non-spontaneous.", "Correct! ΔG < 0 → spontaneous.", "Zero ΔG → equilibrium.", "ΔS not necessarily zero."], improveHint: "Spontaneous → ΔG < 0." },
    { question: "Hess's law is a consequence of:", options: ["the first law of thermodynamics", "the second law", "the third law", "Dalton's law"], answer: 0, diagnosis: ["Correct! Hess's law follows from the first law (H is a state function).", "Second law deals with entropy.", "Third law is about entropy at 0 K.", "Dalton's law is partial pressures."], improveHint: "Hess's law: ΔH depends only on initial and final states (first law)." },
    { question: "The unit of entropy is:", options: ["J", "J/K", "kJ/mol", "J/mol"], answer: 1, diagnosis: ["J is energy.", "Correct! Entropy is J/K (or J/(mol·K) per mole).", "kJ/mol is enthalpy.", "J/mol is molar energy."], improveHint: "ΔS = q_rev/T → units J/K." }
  ],
  revision: [
    "System + surroundings = universe; system types: open, closed, isolated.",
    "State functions: U, H, S, G, P, V, T; path functions: q, w.",
    "First law: ΔU = q + w; w = −P_ext ΔV.",
    "Enthalpy: ΔH = q_p; exothermic ΔH < 0, endothermic ΔH > 0.",
    "Hess's law: ΔH_rxn independent of path; ΔH_rxn = ΣΔH_f(products) − ΣΔH_f(reactants).",
    "Entropy S: measure of disorder; second law ΔS_universe > 0 for spontaneous.",
    "Gibbs energy: ΔG = ΔH − TΔS; ΔG < 0 spontaneous.",
    "ΔG° = −RT ln K; ΔG° = ΔH° − TΔS°."
  ]
};
