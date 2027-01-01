window.class11PhysicsCh10 = {
  chapter: "Thermal Properties of Matter",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Thermal Properties of Matter, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The SI unit of temperature is:", options: ["degree Celsius", "kelvin", "degree Fahrenheit", "joule"], correct: 1, explanation: "Kelvin (K) is the SI base unit of thermodynamic temperature." },
      { question: "Normal human body temperature is about:", options: ["37 °C", "50 °C", "20 °C", "100 °C"], correct: 0, explanation: "Normal body temperature is ≈ 37 °C (98.6 °F)." },
      { question: "Heat required to raise the temperature of 1 kg of a substance by 1 K is called its:", options: ["latent heat", "specific heat capacity", "thermal conductivity", "calorific value"], correct: 1, explanation: "Specific heat capacity s = Q/(mΔT); unit J/(kg·K)." },
      { question: "During melting, the temperature of a pure substance:", options: ["increases", "decreases", "remains constant", "becomes zero"], correct: 2, explanation: "At the melting point, heat supplied is used as latent heat; temperature stays constant." },
      { question: "The SI unit of thermal conductivity is:", options: ["W/(m·K)", "W/m²", "J/(kg·K)", "W/K"], correct: 0, explanation: "Thermal conductivity k has units W·m⁻¹·K⁻¹." }
    ],
    refreshers: [
      { title: "Temperature and Heat", content: "Temperature is a measure of the average kinetic energy of particles — it determines direction of heat flow.\n• Heat is energy in transit due to temperature difference; unit joule (J).\n• SI unit of temperature: kelvin (K); T(K) = t(°C) + 273.15.\n• Fahrenheit: t(°F) = (9/5)t(°C) + 32." },
      { title: "Specific Heat and Latent Heat", content: "Specific heat capacity s = Q/(mΔT) — heat needed per unit mass per kelvin rise; unit J/(kg·K).\n• Molar specific heat = s × molar mass; unit J/(mol·K).\n• Latent heat L = Q/m — heat per unit mass for a phase change at constant temperature.\n• Water: latent heat of fusion ≈ 3.34 × 10⁵ J/kg; vaporisation ≈ 2.26 × 10⁶ J/kg." },
      { title: "Modes of Heat Transfer", content: "Conduction: heat transfer through a medium without bulk motion; rate = kA(T₁ − T₂)/L.\n• Convection: heat transfer by bulk movement of fluid.\n• Radiation: transfer by electromagnetic waves; Stefan–Boltzmann law E = σAT⁴.\n• Newton's law of cooling: rate of cooling ∝ (T − T_surroundings) for small temperature differences." }
    ]
  },
  understand: [
    { title: "Temperature Scales and Thermal Expansion", content: "Kelvin is the SI unit; T(K) = t(°C) + 273.15; t(°F) = (9/5)t(°C) + 32.\n• Linear expansion: ΔL = L α ΔT (α = coefficient of linear expansion).\n• Area expansion: ΔA = A β ΔT, with β ≈ 2α.\n• Volume expansion: ΔV = V γ ΔT, with γ ≈ 3α.\n• Anomalous expansion of water: water contracts from 0 °C to 4 °C, then expands — density is maximum at 4 °C." },
    { title: "Specific Heat Capacity and Calorimetry", content: "Specific heat capacity s = Q/(m ΔT); unit J/(kg·K).\n• Calorimetry: heat lost by hot body = heat gained by cold body (in an insulated system).\n• Principle of mixtures: m₁s₁(T₁ − T) = m₂s₂(T − T₂).\n• Water has unusually high specific heat (4200 J/(kg·K)), which makes it a good coolant.\n• Molar specific heat at constant volume C_v and at constant pressure C_p; C_p − C_v = R." },
    { title: "Change of State and Latent Heat", content: "Latent heat L = Q/m — heat needed per kg for a phase change at constant temperature.\n• Melting: solid → liquid; latent heat of fusion L_f.\n• Boiling: liquid → gas; latent heat of vaporisation L_v.\n• During phase change, temperature remains constant because the heat goes into breaking bonds.\n• Heating curve: sloped lines are temperature rises; flat plateaus are phase changes." },
    { title: "Heat Transfer: Conduction and Convection", content: "Conduction: heat flows through a material without bulk motion. Rate H = kA(T₁ − T₂)/L; k = thermal conductivity (W/(m·K)).\n• Thermal resistance R = L/(kA); series/parallel combinations like electrical resistors.\n• Convection: transfer by bulk motion of fluid (natural or forced).\n• Sea breeze and land breeze are convection currents.\n• Metals conduct well (free electrons); wood, air are poor conductors (insulators)." },
    { title: "Radiation and Newton's Law of Cooling", content: "Radiation: transfer of heat by electromagnetic waves, requiring no medium.\n• Stefan–Boltzmann law: E = σ A T⁴ (σ = 5.67 × 10⁻⁸ W/(m²·K⁴)).\n• Net radiation from a body: E_net = σ A (T⁴ − T_s⁴).\n• Wien's displacement law: λ_max T = constant.\n• Newton's law of cooling: dT/dt = −K(T − T_s) for small temperature difference; cooling rate is proportional to the excess temperature over surroundings." }
  ],
  examples: [
    { title: "Example 1: Temperature conversion", steps: ["Convert 50 °C to kelvin and Fahrenheit.", "T(K) = 50 + 273.15 = 323.15 K.", "t(°F) = (9/5)(50) + 32 = 90 + 32 = 122 °F."], answer: "50 °C = 323.15 K = 122 °F.", why: "Use T(K) = t(°C) + 273.15 and t(°F) = (9/5)t(°C) + 32." },
    { title: "Example 2: Heat required to raise temperature", steps: ["How much heat is needed to raise the temperature of 2 kg of water from 20 °C to 70 °C? (s = 4200 J/(kg·K))", "Q = m s ΔT = 2 × 4200 × (70 − 20)", "= 2 × 4200 × 50 = 420,000 J."], answer: "Q = 4.2 × 10⁵ J.", why: "Use Q = msΔT." },
    { title: "Example 3: Thermal expansion of a rod", steps: ["A 2 m steel rod is heated from 20 °C to 120 °C. α = 1.2 × 10⁻⁵ /°C.", "ΔL = L α ΔT = 2 × 1.2 × 10⁻⁵ × 100", "= 2 × 1.2 × 10⁻³ = 2.4 × 10⁻³ m."], answer: "ΔL = 2.4 mm.", why: "Use ΔL = LαΔT." },
    { title: "Example 4: Latent heat", steps: ["How much heat is needed to melt 0.5 kg of ice at 0 °C? (L_f = 3.34 × 10⁵ J/kg)", "Q = m L_f = 0.5 × 3.34 × 10⁵", "= 1.67 × 10⁵ J."], answer: "Q = 1.67 × 10⁵ J.", why: "Use Q = mL_f for melting at constant temperature." },
    { title: "Example 5: Heat conduction through a rod", steps: ["A rod of length 1 m, area 0.01 m², k = 400 W/(m·K) has ends at 100 °C and 0 °C.", "H = kA(T₁ − T₂)/L = 400 × 0.01 × 100 / 1", "= 400 W."], answer: "Rate of heat flow = 400 W.", why: "Use H = kA(T₁ − T₂)/L." },
    { title: "Example 6: Newton's law of cooling", steps: ["A body cools from 80 °C to 70 °C in 5 min when surroundings are at 20 °C. Find the approximate cooling constant if average temperature is 75 °C.", "Average excess = 75 − 20 = 55 °C; rate = (80 − 70)/5 = 2 °C/min.", "Newton's law: rate = K(T_avg − T_s) → 2 = K × 55 → K ≈ 0.036 /min."], answer: "K ≈ 0.036 per minute.", why: "Use dT/dt = K(T − T_s) with average temperature over the interval." }
  ],
  practice: [
    { question: "The SI unit of temperature is:", options: ["°C", "K", "°F", "J"], answer: 1, diagnosis: ["Celsius is not the SI base unit.", "Correct! Kelvin (K) is the SI unit.", "Fahrenheit is not SI.", "Joule is energy."], improveHint: "The SI base unit of temperature is kelvin (K)." },
    { question: "Specific heat capacity is defined as:", options: ["Q/m", "Q/ΔT", "Q/(mΔT)", "mΔT/Q"], answer: 2, diagnosis: ["That is latent heat.", "That is heat capacity, not specific heat.", "Correct! s = Q/(mΔT).", "That is the reciprocal."], improveHint: "s = Q/(m ΔT), unit J/(kg·K)." },
    { question: "During melting, the temperature of a pure substance:", options: ["increases", "decreases", "remains constant", "becomes zero"], answer: 2, diagnosis: ["Heat goes into phase change, not temperature rise.", "Temperature does not drop.", "Correct! Temperature stays constant during phase change.", "Not zero."], improveHint: "At the melting point, heat supplied is latent heat — temperature constant." },
    { question: "The SI unit of thermal conductivity is:", options: ["W/(m·K)", "W/m²", "J/(kg·K)", "W/K"], answer: 0, diagnosis: ["That is power per area, not k.", "That is specific heat unit.", "Wrong."], improveHint: "k has units W·m⁻¹·K⁻¹." },
    { question: "Newton's law of cooling states that the rate of cooling is proportional to:", options: ["temperature of the body", "excess temperature over surroundings", "mass of the body", "specific heat"], answer: 1, diagnosis: ["Only the excess matters for small differences.", "Correct! Rate ∝ (T − T_surroundings).", "Mass affects total heat, not rate law.", "Specific heat affects total heat."], improveHint: "For small differences, dT/dt ∝ (T − T_s)." },
    { question: "Water has maximum density at:", options: ["0 °C", "4 °C", "100 °C", "−4 °C"], answer: 1, diagnosis: ["At 0 °C, water is less dense (ice floats).", "Correct! Density of water is maximum at 4 °C.", "At 100 °C water is steam/boiling.", "Not a valid value."], improveHint: "Anomalous expansion: density of water is max at 4 °C." }
  ],
  revision: [
    "T(K) = t(°C) + 273.15; t(°F) = (9/5)t(°C) + 32.",
    "Thermal expansion: ΔL = LαΔT; ΔA = AβΔT; ΔV = VγΔT; β ≈ 2α, γ ≈ 3α.",
    "Specific heat s = Q/(mΔT); calorimetry: heat lost = heat gained.",
    "Latent heat L = Q/m; at phase change T is constant.",
    "Conduction: H = kA(T₁ − T₂)/L; thermal resistance R = L/(kA).",
    "Convection: heat transfer by bulk fluid motion.",
    "Stefan–Boltzmann: E = σAT⁴; σ = 5.67×10⁻⁸ W/(m²·K⁴).",
    "Newton's law of cooling: dT/dt ∝ (T − T_s); water density max at 4 °C."
  ]
};
