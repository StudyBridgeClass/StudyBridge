window.class11PhysicsCh13 = {
  chapter: "Oscillations",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Oscillations, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The SI unit of frequency is:", options: ["second", "hertz", "metre", "radian"], correct: 1, explanation: "Frequency is measured in hertz (Hz) = cycles per second." },
      { question: "Simple harmonic motion is a motion in which:", options: ["acceleration is constant", "acceleration is proportional to displacement and directed towards mean position", "velocity is constant", "force is zero"], correct: 1, explanation: "In SHM, a = −ω²x: acceleration ∝ displacement, directed towards mean position." },
      { question: "The time period of a simple pendulum depends on:", options: ["mass of the bob", "length of the pendulum", "amplitude", "material of the bob"], correct: 1, explanation: "T = 2π√(L/g) — depends only on length and g (for small oscillations)." },
      { question: "The relation between angular frequency and frequency is:", options: ["ω = f", "ω = 2πf", "ω = f/2π", "ω = πf"], correct: 1, explanation: "ω = 2πf = 2π/T." },
      { question: "At the extreme position of SHM, the velocity is:", options: ["maximum", "zero", "half maximum", "infinite"], correct: 1, explanation: "At extremes, the body momentarily stops — velocity is zero." }
    ],
    refreshers: [
      { title: "Periodic and Oscillatory Motion", content: "Periodic motion repeats at regular intervals of time.\n• Oscillatory motion is a to-and-fro motion about a mean position.\n• Time period T: time for one complete oscillation.\n• Frequency f = 1/T (Hz).\n• Angular frequency ω = 2πf = 2π/T (rad/s)." },
      { title: "Simple Harmonic Motion (SHM)", content: "SHM is oscillatory motion in which acceleration is proportional to displacement and directed towards the mean position: a = −ω²x.\n• Displacement: x = A sin(ωt + φ).\n• Velocity: v = ω√(A² − x²); maximum at mean (v_max = Aω).\n• Acceleration: a = −ω²x; maximum at extremes (a_max = Aω²).\n• Force: F = −kx, with k = mω²." },
      { title: "Energy in SHM", content: "Kinetic energy: K = ½mω²(A² − x²).\n• Potential energy: U = ½mω²x².\n• Total energy: E = K + U = ½mω²A² (constant).\n• At mean: E is all kinetic; at extremes: E is all potential.\n• Energy is proportional to the square of amplitude." }
    ]
  },
  understand: [
    { title: "Simple Harmonic Motion and Its Equation", content: "SHM: a = −ω²x, where x is displacement from mean position and ω is angular frequency.\n• General solution: x = A sin(ωt + φ) or A cos(ωt + φ).\n• A = amplitude, φ = phase constant.\n• Velocity v = dx/dt = Aω cos(ωt + φ).\n• Acceleration a = dv/dt = −Aω² sin(ωt + φ) = −ω²x.\n• The motion repeats every T = 2π/ω." },
    { title: "Velocity and Acceleration in SHM", content: "Displacement: x = A sin(ωt).\n• Velocity: v = ω√(A² − x²).\n• At mean (x = 0): v_max = Aω; at extreme (x = ±A): v = 0.\n• Acceleration: a = −ω²x.\n• At mean (x = 0): a = 0; at extreme (x = ±A): a_max = Aω².\n• v leads x by π/2; a is opposite to x (π out of phase)." },
    { title: "Energy in SHM", content: "Kinetic energy: K = ½mv² = ½mω²(A² − x²).\n• Potential energy: U = ½kx² = ½mω²x².\n• Total energy: E = K + U = ½mω²A² = constant.\n• E ∝ A² — doubling amplitude quadruples energy.\n• Energy oscillates between kinetic and potential, but total stays constant.\n• At mean: K = max, U = 0; at extreme: K = 0, U = max." },
    { title: "Spring–Mass System and Simple Pendulum", content: "Spring–mass: F = −kx → ω = √(k/m), T = 2π√(m/k).\n• Does not depend on amplitude or gravity.\n• Simple pendulum (small angle): restoring force ≈ −mgθ, θ = x/L → ω = √(g/L), T = 2π√(L/g).\n• T depends only on length and g, not on mass or amplitude (for small angles).\n• For a seconds pendulum, T = 2 s → L ≈ 1 m on Earth." },
    { title: "Damped and Forced Oscillations; Resonance", content: "Damped oscillations: amplitude decreases with time due to resistive forces.\n• Equation: m d²x/dt² + b dx/dt + kx = 0.\n• Damping reduces amplitude exponentially; energy is lost as heat.\n• Forced oscillations: a periodic external force drives the system at frequency ω_d.\n• Resonance: amplitude is maximum when driving frequency equals natural frequency (ω_d = ω₀).\n• Example: soldiers breaking step on bridges; tuning a radio." }
  ],
  examples: [
    { title: "Example 1: Equation of SHM", steps: ["A body performs SHM with amplitude 5 cm and period 2 s. Write x(t) starting from mean position.", "ω = 2π/T = 2π/2 = π rad/s.", "x(t) = A sin(ωt) = 0.05 sin(πt) m."], answer: "x(t) = 0.05 sin(πt) m.", why: "Use x = A sin(ωt) with ω = 2π/T." },
    { title: "Example 2: Velocity at a given displacement", steps: ["A body in SHM has A = 10 cm, ω = 2 rad/s. Find velocity at x = 6 cm.", "v = ω√(A² − x²) = 2√(100 − 36) cm/s", "= 2√64 = 2×8 = 16 cm/s."], answer: "v = 16 cm/s.", why: "Use v = ω√(A² − x²)." },
    { title: "Example 3: Time period of a spring–mass system", steps: ["A 2 kg mass is attached to a spring of k = 200 N/m. Find T.", "T = 2π√(m/k) = 2π√(2/200) = 2π√0.01", "= 2π × 0.1 ≈ 0.628 s."], answer: "T ≈ 0.63 s.", why: "Use T = 2π√(m/k)." },
    { title: "Example 4: Time period of a simple pendulum", steps: ["Find T of a simple pendulum of length 1 m (g = 9.8 m/s²).", "T = 2π√(L/g) = 2π√(1/9.8) ≈ 2π × 0.319", "≈ 2.0 s."], answer: "T ≈ 2.0 s.", why: "Use T = 2π√(L/g); a 1 m pendulum is nearly a seconds pendulum." },
    { title: "Example 5: Energy in SHM", steps: ["A 0.5 kg body performs SHM with A = 0.1 m, ω = 10 rad/s. Find total energy.", "E = ½mω²A² = ½ × 0.5 × 100 × 0.01", "= 0.25 J."], answer: "E = 0.25 J.", why: "Use E = ½mω²A²." },
    { title: "Example 6: Maximum acceleration", steps: ["A body in SHM has A = 4 cm and T = 2 s. Find maximum acceleration.", "ω = 2π/T = π rad/s; a_max = Aω² = 0.04 × π²", "≈ 0.04 × 9.87 ≈ 0.395 m/s²."], answer: "a_max ≈ 0.395 m/s².", why: "Use a_max = Aω²." }
  ],
  practice: [
    { question: "In SHM, the acceleration is:", options: ["constant", "proportional to displacement and directed towards mean position", "proportional to velocity", "zero"], answer: 1, diagnosis: ["In SHM acceleration changes with position.", "Correct! a = −ω²x — proportional to displacement and opposite in direction.", "That is damping.", "Only at the mean position."], improveHint: "SHM: a = −ω²x." },
    { question: "The SI unit of frequency is:", options: ["second", "hertz", "radian", "metre"], answer: 1, diagnosis: ["Second is the unit of time.", "Correct! Hertz (Hz) = 1/s.", "Radian is angular measure.", "Metre is length."], improveHint: "Frequency = 1/T, unit Hz." },
    { question: "At the extreme position in SHM, the velocity is:", options: ["maximum", "zero", "half maximum", "infinite"], answer: 1, diagnosis: ["Velocity is maximum at the mean position.", "Correct! At extremes the body momentarily stops.", "Not half.", "Not infinite."], improveHint: "v = ω√(A² − x²); at x = A, v = 0." },
    { question: "The time period of a simple pendulum depends on:", options: ["mass of the bob", "length of the pendulum", "amplitude", "density of the bob"], answer: 1, diagnosis: ["T is independent of mass.", "Correct! T = 2π√(L/g).", "For small oscillations T is independent of amplitude.", "Density does not enter T."], improveHint: "T = 2π√(L/g)." },
    { question: "The total energy in SHM is proportional to:", options: ["A", "A²", "1/A", "√A"], answer: 1, diagnosis: ["Not linear in A.", "Correct! E = ½mω²A² ∝ A².", "Inverse is wrong.", "Square root is wrong."], improveHint: "E = ½mω²A²." },
    { question: "In a spring–mass system, the time period T is:", options: ["2π√(k/m)", "2π√(m/k)", "2π√(L/g)", "2π√(mg/k)"], answer: 1, diagnosis: ["Inverted ratio.", "Correct! T = 2π√(m/k).", "That is the pendulum formula.", "Wrong."], improveHint: "ω = √(k/m) → T = 2π√(m/k)." }
  ],
  revision: [
    "SHM: a = −ω²x; x = A sin(ωt + φ).",
    "ω = 2π/T = 2πf; T = 1/f.",
    "v = ω√(A² − x²); v_max = Aω at mean, v = 0 at extremes.",
    "a = −ω²x; a_max = Aω² at extremes, a = 0 at mean.",
    "Energy: E = ½mω²A² = constant; K = ½mω²(A²−x²), U = ½mω²x².",
    "Spring–mass: ω = √(k/m), T = 2π√(m/k).",
    "Simple pendulum: ω = √(g/L), T = 2π√(L/g) for small angles.",
    "Damping: amplitude decreases exponentially; resonance: ω_d = ω₀."
  ]
};
