window.class11PhysicsCh7 = {
  chapter: "Gravitation",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Gravitation, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The SI unit of gravitational constant G is:", options: ["N·m²/kg²", "N·m/kg²", "N·kg²/m²", "N/m²"], correct: 0, explanation: "From F = Gm₁m₂/r², G = Fr²/(m₁m₂) → unit N·m²/kg²." },
      { question: "The value of acceleration due to gravity on Earth's surface is approximately:", options: ["9.8 m/s²", "1.6 m/s²", "98 m/s²", "0.98 m/s²"], correct: 0, explanation: "g ≈ 9.8 m/s² near Earth's surface." },
      { question: "The gravitational force between two masses is:", options: ["attractive only", "repulsive only", "both attractive and repulsive", "zero"], correct: 0, explanation: "Gravity is always attractive." },
      { question: "Escape velocity from Earth is approximately:", options: ["11.2 km/s", "7.9 km/s", "3.0 km/s", "2.4 km/s"], correct: 0, explanation: "v_e = √(2GM/R) ≈ 11.2 km/s for Earth." },
      { question: "Kepler's third law states that T² is proportional to:", options: ["r", "r²", "r³", "1/r"], correct: 2, explanation: "Kepler's third law: T² ∝ r³ (law of periods)." }
    ],
    refreshers: [
      { title: "Newton's Law of Gravitation", content: "Every particle attracts every other particle with a force proportional to the product of their masses and inversely proportional to the square of the distance between them.\n• F = G m₁m₂ / r².\n• G = 6.67 × 10⁻¹¹ N·m²/kg² (universal gravitational constant).\n• The force is always attractive and acts along the line joining the two masses." },
      { title: "Acceleration Due to Gravity (g)", content: "g = GM/R² on the surface of a planet.\n• g = 9.8 m/s² on Earth.\n• Variation with height h: g_h = g(1 − 2h/R) for h ≪ R.\n• Variation with depth d: g_d = g(1 − d/R).\n• g is independent of the mass of the falling body." },
      { title: "Kepler's Laws of Planetary Motion", content: "1. Law of orbits: planets move in elliptical orbits with the Sun at one focus.\n• 2. Law of areas: the line joining a planet to the Sun sweeps equal areas in equal times (areal velocity is constant).\n• 3. Law of periods: T² ∝ r³, i.e. the square of the orbital period is proportional to the cube of the semi-major axis." }
    ]
  },
  understand: [
    { title: "Universal Law of Gravitation", content: "Newton's universal law of gravitation: F = G m₁m₂ / r².\n• G is the universal gravitational constant: 6.67 × 10⁻¹¹ N·m²/kg².\n• The force is mutual — both masses attract each other with equal and opposite forces.\n• It is a central force and a conservative force.\n• It is the weakest of the four fundamental forces but dominates on astronomical scales." },
    { title: "Acceleration Due to Gravity and Its Variation", content: "g = GM/R² at the surface of a planet.\n• Earth: g ≈ 9.8 m/s².\n• Above the surface (height h ≪ R): g_h ≈ g(1 − 2h/R).\n• Below the surface (depth d): g_d = g(1 − d/R).\n• At the centre of Earth: g = 0.\n• g is independent of the mass of the object — all bodies fall with the same acceleration in vacuum." },
    { title: "Gravitational Potential Energy and Escape Velocity", content: "Gravitational PE of two masses: U = −Gm₁m₂/r (zero at infinity).\n• Near Earth's surface: PE = mgh (for h ≪ R).\n• Escape velocity: minimum speed needed to escape Earth's gravity: v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s.\n• Escape velocity is independent of the mass and direction of projection of the body." },
    { title: "Kepler's Laws and Planetary Motion", content: "1. Law of orbits: every planet moves in an ellipse with the Sun at one focus.\n• 2. Law of areas: the radius vector from Sun to planet sweeps equal areas in equal intervals of time (consequence of conservation of angular momentum).\n• 3. Law of periods: T² ∝ a³, where a is the semi-major axis.\n• For circular orbits: T² = (4π²/GM) r³." },
    { title: "Satellites and Orbital Velocity", content: "Orbital velocity of a satellite: v_o = √(GM/r) = √(gR²/r).\n• For a satellite near Earth's surface (r ≈ R): v_o ≈ 7.9 km/s.\n• Time period: T = 2π√(r³/GM).\n• A geostationary satellite has T = 24 h and orbits above the equator at height ≈ 36,000 km.\n• Weightlessness in a satellite: apparent weight is zero because the satellite and astronaut are in free fall together." }
  ],
  examples: [
    { title: "Example 1: Gravitational force between two masses", steps: ["Two masses of 10 kg and 20 kg are 2 m apart. G = 6.67 × 10⁻¹¹ N·m²/kg².", "F = G m₁m₂ / r² = (6.67 × 10⁻¹¹ × 10 × 20) / 4", "= (6.67 × 10⁻¹¹ × 200) / 4 = 6.67 × 10⁻¹¹ × 50", "= 3.335 × 10⁻⁹ N."], answer: "F ≈ 3.34 × 10⁻⁹ N.", why: "Use F = Gm₁m₂/r² with masses in kg and distance in m." },
    { title: "Example 2: Acceleration due to gravity on another planet", steps: ["A planet has mass 4 times Earth's mass and radius 2 times Earth's radius. g_E = 9.8 m/s².", "g_p = G M_p / R_p² = G (4M_E) / (2R_E)² = (4/4) × GM_E/R_E² = g_E.", "So g_p = 9.8 m/s²."], answer: "g on the planet = 9.8 m/s².", why: "Use g = GM/R² and substitute the ratios of mass and radius." },
    { title: "Example 3: Escape velocity", steps: ["For Earth, M = 6 × 10²⁴ kg, R = 6.4 × 10⁶ m, G = 6.67 × 10⁻¹¹ N·m²/kg².", "v_e = √(2GM/R) = √(2 × 6.67×10⁻¹¹ × 6×10²⁴ / 6.4×10⁶)", "= √(2 × 6.67 × 6 / 6.4 × 10⁷) ≈ 1.12 × 10⁴ m/s."], answer: "v_e ≈ 11.2 km/s.", why: "Use v_e = √(2GM/R)." },
    { title: "Example 4: Orbital velocity of a satellite", steps: ["A satellite orbits at radius r = 2R from Earth's centre. gR² = 6.4 × 10⁷ m²/s² approx? Use v_o = √(GM/r).", "v_o = √(GM/(2R)) = √(gR/2) where gR = 9.8 × 6.4×10⁶ ≈ 6.27×10⁷.", "v_o = √(6.27×10⁷ / 2) ≈ √(3.135×10⁷) ≈ 5.6 × 10³ m/s."], answer: "v_o ≈ 5.6 km/s.", why: "Use v_o = √(GM/r); for r = 2R, v_o is √2 times smaller than near-Earth orbital speed." },
    { title: "Example 5: Kepler's third law", steps: ["A planet orbits the Sun with orbital radius 4 times that of Earth. T_E = 1 year.", "T² ∝ r³ → T_p² / T_E² = (r_p/r_E)³ = 4³ = 64.", "T_p = 8 T_E = 8 years."], answer: "T_p = 8 years.", why: "Use T² ∝ r³ (Kepler's third law)." },
    { title: "Example 6: Gravitational potential energy", steps: ["Find PE of a 5 kg mass at height R above Earth's surface (R = Earth's radius).", "Distance from centre = 2R. U = −GMm/(2R).", "Using GM = gR²: U = −gR²m/(2R) = −½mgR."], answer: "U = −½mgR.", why: "Use U = −GMm/r with r = R + h = 2R." }
  ],
  practice: [
    { question: "The SI unit of gravitational constant G is:", options: ["N·m²/kg²", "N·m/kg²", "N·kg²/m²", "N/m²"], answer: 0, diagnosis: ["That is missing a factor.", "Check the dimensions from F = Gm₁m₂/r².", "Correct! G has units N·m²/kg².", "That is pressure."], improveHint: "From F = Gm₁m₂/r², G = Fr²/(m₁m₂) → N·m²/kg²." },
    { question: "The value of acceleration due to gravity at the centre of Earth is:", options: ["9.8 m/s²", "0", "infinite", "1.6 m/s²"], answer: 1, diagnosis: ["That is the surface value.", "Correct! At the centre, g = 0.", "g is finite everywhere.", "That is the value on the Moon."], improveHint: "g_d = g(1 − d/R); at d = R (centre), g = 0." },
    { question: "Escape velocity from Earth is independent of:", options: ["mass of the body", "mass of Earth", "radius of Earth", "G"], answer: 0, diagnosis: ["Correct! v_e = √(2GM/R) does not contain the body's mass.", "It depends on Earth's mass.", "It depends on Earth's radius.", "It depends on G."], improveHint: "v_e = √(2GM/R) — only Earth's M and R matter, not the object's mass." },
    { question: "Kepler's second law (law of areas) is a consequence of:", options: ["conservation of energy", "conservation of linear momentum", "conservation of angular momentum", "conservation of mass"], answer: 2, diagnosis: ["Energy conservation relates to Kepler's orbit shape, not area speed.", "Linear momentum is not conserved because the force is central.", "Correct! Equal areas in equal times → constant angular momentum.", "Mass conservation is unrelated."], improveHint: "Areal velocity = L/(2m) = constant when no external torque acts." },
    { question: "The time period of a satellite close to Earth's surface is about:", options: ["24 hours", "84 minutes", "1 hour", "12 hours"], answer: 1, diagnosis: ["That is a geostationary satellite's period.", "Correct! T ≈ 84 minutes for a near-Earth orbit.", "Too short.", "Too long."], improveHint: "T = 2π√(R/g) ≈ 84 min for a near-Earth satellite." },
    { question: "Gravitational potential energy of two masses is taken as zero at:", options: ["Earth's surface", "the centre of Earth", "infinity", "the Moon"], answer: 2, diagnosis: ["That is a convenient reference only for mgh.", "PE is not zero at the centre of Earth.", "Correct! By convention, gravitational PE is zero at infinite separation.", "Not a standard reference."], improveHint: "U = −Gm₁m₂/r, which tends to zero as r → ∞." }
  ],
  revision: [
    "Newton's law: F = Gm₁m₂/r²; G = 6.67 × 10⁻¹¹ N·m²/kg².",
    "g = GM/R²; Earth surface g ≈ 9.8 m/s².",
    "Variation: g_h ≈ g(1 − 2h/R); g_d = g(1 − d/R); g = 0 at Earth's centre.",
    "Gravitational PE: U = −Gm₁m₂/r (zero at infinity).",
    "Escape velocity: v_e = √(2GM/R) ≈ 11.2 km/s for Earth.",
    "Kepler's laws: ellipse; equal areas in equal times; T² ∝ r³.",
    "Orbital velocity: v_o = √(GM/r) ≈ 7.9 km/s near Earth.",
    "Geostationary satellite: T = 24 h, height ≈ 36,000 km, above equator."
  ]
};
