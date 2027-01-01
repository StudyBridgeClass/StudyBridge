window.class11PhysicsCh11 = {
  chapter: "Thermodynamics",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Thermodynamics, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The first law of thermodynamics is a statement of:", options: ["conservation of mass", "conservation of energy", "conservation of momentum", "conservation of charge"], correct: 1, explanation: "ΔQ = ΔU + ΔW is conservation of energy applied to heat processes." },
      { question: "Internal energy is a:", options: ["path function", "state function", "vector", "unit of heat"], correct: 1, explanation: "Internal energy depends only on the state (P, V, T) of the system, not on the path." },
      { question: "Work done by a gas in an isochoric process is:", options: ["maximum", "zero", "negative", "equal to ΔU"], correct: 1, explanation: "Isochoric = constant volume, so ΔV = 0 → W = PΔV = 0." },
      { question: "The efficiency of a Carnot engine depends on:", options: ["the working substance", "the temperatures of source and sink", "the volume", "the pressure"], correct: 1, explanation: "η = 1 − T₂/T₁, where T₁ and T₂ are source and sink temperatures." },
      { question: "The SI unit of heat is:", options: ["kelvin", "joule", "pascal", "watt"], correct: 1, explanation: "Heat is energy, so its SI unit is joule (J)." }
    ],
    refreshers: [
      { title: "Heat, Work and Internal Energy", content: "Heat (Q) is energy transferred due to temperature difference; work (W) is energy transferred by force × displacement; internal energy (U) is the total energy of the system's molecules.\n• Q and W are path functions; U is a state function.\n• Sign convention: Q > 0 if heat enters the system; W > 0 if work is done by the system.\n• SI unit: joule (J)." },
      { title: "First Law of Thermodynamics", content: "The change in internal energy of a system equals the heat added to it minus the work done by it: ΔQ = ΔU + ΔW.\n• Also written ΔU = Q − W.\n• For an isochoric process (ΔV = 0): W = 0 → ΔQ = ΔU.\n• For an adiabatic process (Q = 0): ΔU = −W.\n• First law is energy conservation for thermal systems." },
      { title: "Thermodynamic Processes", content: "Isothermal: T constant → ΔU = 0 → Q = W. Work W = nRT ln(V₂/V₁).\n• Adiabatic: Q = 0 → ΔU = −W; PVᵍ = constant (γ = C_p/C_v).\n• Isobaric: P constant → W = PΔV = nRΔT; Q = nC_pΔT.\n• Isochoric: V constant → W = 0; Q = nC_vΔT.\n• Cyclic: ΔU = 0 over the cycle; net Q = net W." }
    ]
  },
  understand: [
    { title: "Thermodynamic Equilibrium and the Zeroth Law", content: "Thermodynamic equilibrium means no change in macroscopic properties (P, V, T) with time; thermal, mechanical, and chemical equilibria must hold.\n• Zeroth law: if system A is in thermal equilibrium with B, and B with C, then A is in equilibrium with C.\n• This law justifies the concept of temperature.\n• Two systems in thermal contact exchange heat until their temperatures become equal.\n• Zeroth law is the basis of thermometers." },
    { title: "First Law of Thermodynamics", content: "First law: ΔQ = ΔU + ΔW, where Q is heat added, ΔU is change in internal energy, W is work done by the system.\n• It is the principle of conservation of energy.\n• For a cyclic process, ΔU = 0 → Q = W.\n• For an adiabatic process (Q = 0): ΔU = −W.\n• For an isothermal process (ΔU = 0): Q = W." },
    { title: "Work in Thermodynamic Processes", content: "Work done by a gas: W = ∫ P dV.\n• Isothermal: W = nRT ln(V₂/V₁).\n• Isobaric: W = PΔV = nRΔT.\n• Isochoric: W = 0.\n• Adiabatic: W = (P₁V₁ − P₂V₂)/(γ − 1) = nR(T₁ − T₂)/(γ − 1).\n• Area under the P–V curve gives the magnitude of work done." },
    { title: "Second Law, Heat Engines and Refrigerators", content: "Second law (Kelvin–Planck): no engine can convert all heat absorbed into work.\n• Clausius statement: heat cannot flow from cold to hot without external work.\n• Heat engine efficiency: η = W/Q₁ = 1 − Q₂/Q₁.\n• Refrigerator coefficient of performance: β = Q₂/W = Q₂/(Q₁ − Q₂).\n• No engine can be 100% efficient." },
    { title: "Carnot Engine and Carnot Theorem", content: "Carnot engine: reversible cycle with four processes — isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression.\n• Efficiency depends only on source and sink temperatures: η = 1 − T₂/T₁ (T in kelvin).\n• Carnot theorem: no engine operating between the same two temperatures can be more efficient than a Carnot engine.\n• Carnot cycle is reversible; real engines are irreversible and less efficient.\n• η = 1 − T₂/T₁ → efficiency increases as T₁ rises or T₂ falls." }
  ],
  examples: [
    { title: "Example 1: First law — find ΔU", steps: ["A system absorbs 500 J of heat and does 200 J of work. Find ΔU.", "ΔQ = ΔU + ΔW → ΔU = ΔQ − ΔW = 500 − 200."], answer: "ΔU = 300 J.", why: "Use ΔU = Q − W." },
    { title: "Example 2: Isothermal work", steps: ["2 mol of an ideal gas expands isothermally at 300 K from V to 2V. R = 8.314 J/(mol·K).", "W = nRT ln(V₂/V₁) = 2 × 8.314 × 300 × ln 2", "≈ 4988.4 × 0.693 ≈ 3457 J."], answer: "W ≈ 3457 J.", why: "Use W = nRT ln(V₂/V₁) for isothermal expansion." },
    { title: "Example 3: Isobaric work and heat", steps: ["1 mol of gas expands at constant pressure 10⁵ Pa by 0.002 m³. C_p = 29 J/(mol·K).", "W = PΔV = 10⁵ × 0.002 = 200 J.", "Q = nC_pΔT; ΔT = PΔV/(nR) = 200/(1×8.314) ≈ 24.06 K.", "Q ≈ 1 × 29 × 24.06 ≈ 698 J."], answer: "W = 200 J, Q ≈ 698 J.", why: "Use W = PΔV and Q = nC_pΔT with ΔT = PΔV/(nR)." },
    { title: "Example 4: Adiabatic work", steps: ["0.5 mol of gas (γ = 1.4) cools from 300 K to 200 K in an adiabatic expansion.", "W = nR(T₁ − T₂)/(γ − 1) = 0.5 × 8.314 × 100 / 0.4", "= 415.7 / 0.4 ≈ 1039 J."], answer: "W ≈ 1039 J.", why: "Use W = nR(T₁ − T₂)/(γ − 1) for adiabatic expansion." },
    { title: "Example 5: Heat engine efficiency", steps: ["A heat engine absorbs 600 J from the source and rejects 400 J to the sink.", "η = 1 − Q₂/Q₁ = 1 − 400/600 = 1/3.", "η = 33.3%; work = Q₁ − Q₂ = 200 J."], answer: "Efficiency = 33.3%, W = 200 J.", why: "Use η = 1 − Q₂/Q₁ and W = Q₁ − Q₂." },
    { title: "Example 6: Carnot engine", steps: ["A Carnot engine operates between 500 K and 300 K.", "η = 1 − T₂/T₁ = 1 − 300/500 = 0.4 = 40%."], answer: "Efficiency = 40%.", why: "Use η = 1 − T₂/T₁ (T in kelvin)." }
  ],
  practice: [
    { question: "The first law of thermodynamics is a statement of:", options: ["conservation of mass", "conservation of energy", "conservation of momentum", "conservation of charge"], answer: 1, diagnosis: ["Mass conservation is continuity, not the first law.", "Correct! ΔQ = ΔU + ΔW is energy conservation.", "Momentum conservation gives force laws.", "Charge conservation is unrelated."], improveHint: "First law = energy conservation: ΔQ = ΔU + ΔW." },
    { question: "In an isochoric process, the work done by a gas is:", options: ["positive", "negative", "zero", "equal to ΔU"], answer: 2, diagnosis: ["Volume is constant, so no expansion work.", "Not negative.", "Correct! W = PΔV = 0 because ΔV = 0.", "W equals ΔU only for adiabatic."], improveHint: "Isochoric → constant volume → ΔV = 0 → W = 0." },
    { question: "Internal energy is a:", options: ["path function", "state function", "vector quantity", "unit of work"], answer: 1, diagnosis: ["Internal energy does not depend on path.", "Correct! U depends only on the state (P, V, T).", "U is a scalar.", "U is a physical quantity, not a unit."], improveHint: "State function: depends only on initial and final states." },
    { question: "The efficiency of a Carnot engine depends on:", options: ["the working substance", "the temperatures of source and sink", "the volume of the gas", "the pressure of the gas"], answer: 1, diagnosis: ["η is independent of the working substance.", "Correct! η = 1 − T₂/T₁.", "Volume does not enter the efficiency formula.", "Pressure does not enter the formula."], improveHint: "η = 1 − T₂/T₁ (only temperatures matter)." },
    { question: "In an adiabatic process:", options: ["Q = 0", "ΔU = 0", "W = 0", "ΔT = 0"], answer: 0, diagnosis: ["Correct! Adiabatic means no heat exchange (Q = 0).", "ΔU = 0 is isothermal.", "W = 0 is isochoric.", "ΔT = 0 is isothermal."], improveHint: "Adiabatic: Q = 0, so ΔU = −W." },
    { question: "For a cyclic process, the net change in internal energy is:", options: ["positive", "negative", "zero", "equal to W"], answer: 2, diagnosis: ["Internal energy returns to its initial value.", "Not negative.", "Correct! ΔU = 0 over a complete cycle.", "Net Q = net W, not ΔU."], improveHint: "Cyclic: initial state = final state → ΔU = 0." }
  ],
  revision: [
    "Zeroth law: thermal equilibrium is transitive → defines temperature.",
    "First law: ΔQ = ΔU + ΔW (energy conservation).",
    "State functions: U, P, V, T; path functions: Q, W.",
    "Isothermal: ΔU = 0, Q = W = nRT ln(V₂/V₁).",
    "Adiabatic: Q = 0, ΔU = −W; PVᵍ = constant.",
    "Isobaric: W = PΔV = nRΔT; Isochoric: W = 0.",
    "Heat engine: η = 1 − Q₂/Q₁; Carnot: η = 1 − T₂/T₁.",
    "Refrigerator: β = Q₂/W; second law forbids 100% efficiency."
  ]
};
