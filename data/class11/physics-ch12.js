window.class11PhysicsCh12 = {
  chapter: "Kinetic Theory",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Kinetic Theory, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The average kinetic energy of a gas molecule depends only on:", options: ["pressure", "volume", "temperature", "mass"], correct: 2, explanation: "Average KE per molecule = (3/2)kT — depends only on absolute temperature." },
      { question: "The ideal gas equation is:", options: ["PV = nRT", "PV = RT", "P/V = nRT", "PV² = nRT"], correct: 0, explanation: "PV = nRT for n moles of an ideal gas." },
      { question: "The SI unit of pressure is:", options: ["joule", "pascal", "kelvin", "mol"], correct: 1, explanation: "Pascal (Pa) = N/m² is the SI unit of pressure." },
      { question: "The number of degrees of freedom of a monatomic gas molecule is:", options: ["1", "2", "3", "5"], correct: 2, explanation: "A monatomic molecule can translate in 3 independent directions → 3 degrees of freedom." },
      { question: "The universal gas constant R has SI unit:", options: ["J/(mol·K)", "J/K", "Pa·m³", "N/(mol·K)"], correct: 0, explanation: "R = 8.314 J/(mol·K)." }
    ],
    refreshers: [
      { title: "Ideal Gas Equation", content: "An ideal gas obeys PV = nRT, where n = number of moles, R = 8.314 J/(mol·K).\n• Also written PV = NkT, where N = number of molecules and k = 1.38 × 10⁻²³ J/K (Boltzmann constant).\n• R = N_A k, where N_A = 6.022 × 10²³ /mol (Avogadro's number).\n• At STP (273 K, 1 atm), 1 mole occupies 22.4 L." },
      { title: "Kinetic Interpretation of Temperature", content: "Pressure of an ideal gas: P = (1/3)(mN/V) v_rms².\n• Average kinetic energy per molecule: (1/2)m v_rms² = (3/2)kT.\n• rms speed: v_rms = √(3kT/m) = √(3RT/M).\n• Temperature is a measure of the average kinetic energy of molecules.\n• At absolute zero (0 K), molecular motion would theoretically stop." },
      { title: "Degrees of Freedom and Equipartition", content: "Degrees of freedom (f) are independent modes in which a molecule can store energy.\n• Monatomic: f = 3 (translation only).\n• Diatomic: f = 5 (3 translational + 2 rotational) at room temperature.\n• Polyatomic: f = 6 (3 translational + 3 rotational).\n• Law of equipartition: each degree of freedom contributes (1/2)kT to the average energy per molecule." }
    ]
  },
  understand: [
    { title: "Molecular Nature of Matter and Ideal Gas Equation", content: "Matter is made of molecules in continuous random motion.\n• Ideal gas equation: PV = nRT = NkT.\n• R = 8.314 J/(mol·K); k = 1.38 × 10⁻²³ J/K; N_A = 6.022 × 10²³ mol⁻¹.\n• Boyle's law (T constant): PV = constant.\n• Charles's law (P constant): V/T = constant.\n• Avogadro's law: equal volumes of gases at same T and P contain equal numbers of molecules." },
    { title: "Pressure of an Ideal Gas and Kinetic Interpretation", content: "Kinetic theory derives pressure as P = (1/3)(mN/V) v_rms².\n• Average kinetic energy per molecule = (3/2)kT.\n• rms speed: v_rms = √(3kT/m) = √(3RT/M), where M is molar mass.\n• Average speed: v_avg = √(8kT/(πm)).\n• Most probable speed: v_mp = √(2kT/m).\n• Order: v_rms > v_avg > v_mp." },
    { title: "Degrees of Freedom and Law of Equipartition", content: "Degrees of freedom (f) = independent modes of energy storage.\n• Monatomic: f = 3 → U = (3/2)nRT.\n• Diatomic (rigid): f = 5 → U = (5/2)nRT.\n• Polyatomic (rigid): f = 6 → U = 3nRT.\n• Equipartition theorem: in thermal equilibrium, each degree of freedom contributes ½kT per molecule.\n• Specific heats: C_v = (f/2)R, C_p = (f/2 + 1)R, γ = C_p/C_v = 1 + 2/f." },
    { title: "Mean Free Path and Transport Phenomena", content: "Mean free path λ is the average distance a molecule travels between successive collisions.\n• λ = 1/(√2 π d² n), where d = molecular diameter, n = number density (N/V).\n• Also λ = kT/(√2 π d² P).\n• Mean free path increases as pressure decreases (important in vacuum systems).\n• Gas viscosity and diffusion arise from molecular collisions and transport of momentum/energy." },
    { title: "Specific Heats of Gases and γ", content: "Molar specific heats: C_v = (f/2)R; C_p = C_v + R.\n• γ = C_p/C_v = 1 + 2/f.\n• Monatomic (f = 3): C_v = 3R/2, C_p = 5R/2, γ = 5/3 ≈ 1.67.\n• Diatomic (f = 5): C_v = 5R/2, C_p = 7R/2, γ = 7/5 = 1.4.\n• Polyatomic (f = 6): C_v = 3R, C_p = 4R, γ = 4/3 ≈ 1.33.\n• These values agree well with experiments for real gases at room temperature." }
  ],
  examples: [
    { title: "Example 1: Ideal gas equation — find number of moles", steps: ["A gas occupies 22.4 L at 273 K and 1 atm (1.013 × 10⁵ Pa). Find n.", "PV = nRT → n = PV/RT = (1.013×10⁵ × 22.4×10⁻³)/(8.314 × 273)", "= 2269/2269.7 ≈ 1 mol."], answer: "n ≈ 1 mol.", why: "At STP, 1 mole of ideal gas occupies 22.4 L." },
    { title: "Example 2: rms speed of gas molecules", steps: ["Find v_rms of oxygen molecules at 300 K. M(O₂) = 32 g/mol = 0.032 kg/mol.", "v_rms = √(3RT/M) = √(3 × 8.314 × 300 / 0.032)", "= √(7482.6/0.032) = √(233,831) ≈ 483.6 m/s."], answer: "v_rms ≈ 484 m/s.", why: "Use v_rms = √(3RT/M) with M in kg/mol." },
    { title: "Example 3: Average kinetic energy per molecule", steps: ["Find the average KE of a gas molecule at 300 K (k = 1.38 × 10⁻²³ J/K).", "KE_avg = (3/2)kT = 1.5 × 1.38 × 10⁻²³ × 300"], answer: "KE_avg ≈ 6.21 × 10⁻²¹ J.", why: "Use KE_avg = (3/2)kT for a monatomic gas." },
    { title: "Example 4: Degrees of freedom and γ", steps: ["For a monatomic gas, f = 3.", "C_v = (3/2)R, C_p = (5/2)R, γ = C_p/C_v = 5/3 ≈ 1.67."], answer: "γ = 5/3 ≈ 1.67.", why: "Use γ = 1 + 2/f." },
    { title: "Example 5: Internal energy of an ideal gas", steps: ["Find the internal energy of 2 mol of a diatomic ideal gas at 300 K (R = 8.314).", "U = (f/2)nRT = (5/2) × 2 × 8.314 × 300", "= 5 × 8.314 × 300 = 12,471 J."], answer: "U ≈ 1.25 × 10⁴ J.", why: "For diatomic gas f = 5 → U = (5/2)nRT." },
    { title: "Example 6: Pressure from kinetic theory", steps: ["A gas has number density n = 2 × 10²⁵ m⁻³ and rms speed 500 m/s. Mass of each molecule = 4.6 × 10⁻²⁶ kg.", "P = (1/3) n m v_rms² = (1/3) × 2×10²⁵ × 4.6×10⁻²⁶ × 250000", "= (1/3) × 2 × 4.6 × 10⁻¹ × 2.5×10⁵ = (1/3) × 2.3 × 10⁵ ≈ 7.67 × 10⁴ Pa."], answer: "P ≈ 7.67 × 10⁴ Pa.", why: "Use P = (1/3) nm v_rms² where n is number density." }
  ],
  practice: [
    { question: "The ideal gas equation is:", options: ["PV = nRT", "PV = RT", "P/V = nRT", "PV² = nRT"], answer: 0, diagnosis: ["Correct! PV = nRT for n moles.", "That is only for 1 mole.", "Wrong form.", "Wrong power of V."], improveHint: "For n moles: PV = nRT." },
    { question: "The average kinetic energy of a gas molecule depends only on:", options: ["pressure", "volume", "temperature", "mass"], answer: 2, diagnosis: ["Pressure depends on both T and density.", "Volume doesn't determine KE per molecule.", "Correct! KE_avg = (3/2)kT depends only on T.", "Mass affects speed, not average KE per molecule."], improveHint: "KE_avg = (3/2)kT — only temperature." },
    { question: "The rms speed of gas molecules is proportional to:", options: ["T", "√T", "T²", "1/√T"], answer: 1, diagnosis: ["Not directly T.", "Correct! v_rms = √(3RT/M) ∝ √T.", "Wrong power.", "Inverse is wrong."], improveHint: "v_rms = √(3RT/M) → v_rms ∝ √T." },
    { question: "Degrees of freedom of a diatomic gas molecule (rigid) at room temperature:", options: ["2", "3", "5", "6"], answer: 2, diagnosis: ["That is 2 (only rotational).", "3 is monatomic.", "Correct! Diatomic rigid molecule has 5 DOF (3 translational + 2 rotational).", "6 is polyatomic."], improveHint: "Diatomic rigid: 3 translational + 2 rotational = 5." },
    { question: "For a monatomic ideal gas, the value of γ = C_p/C_v is:", options: ["1.4", "1.67", "1.33", "1.0"], answer: 1, diagnosis: ["1.4 is for diatomic.", "Correct! γ = 5/3 ≈ 1.67 for monatomic.", "1.33 is for polyatomic.", "1.0 is impossible."], improveHint: "γ = 1 + 2/f; monatomic f = 3 → 5/3 ≈ 1.67." },
    { question: "Mean free path of gas molecules increases when:", options: ["pressure increases", "temperature increases", "number density increases", "molecular diameter increases"], answer: 1, diagnosis: ["Higher pressure → shorter mean free path.", "Correct! λ ∝ T/P; increasing T increases λ.", "Higher number density → shorter λ.", "Larger diameter → shorter λ."], improveHint: "λ = kT/(√2πd²P) → λ increases with T." }
  ],
  revision: [
    "Ideal gas: PV = nRT = NkT; R = 8.314 J/(mol·K), k = 1.38×10⁻²³ J/K.",
    "P = (1/3)(mN/V) v_rms²; v_rms = √(3kT/m) = √(3RT/M).",
    "Average KE per molecule = (3/2)kT; temperature is a measure of average KE.",
    "v_rms > v_avg > v_mp; v_avg = √(8kT/πm), v_mp = √(2kT/m).",
    "Degrees of freedom: monatomic 3, diatomic 5, polyatomic 6 (rigid).",
    "Equipartition: each DOF contributes ½kT per molecule.",
    "C_v = (f/2)R; C_p = (f/2 + 1)R; γ = 1 + 2/f.",
    "Mean free path λ = 1/(√2πd²n) = kT/(√2πd²P)."
  ]
};
