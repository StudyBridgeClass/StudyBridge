window.class11PhysicsCh13Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Physics pattern. Not official CBSE papers.",
  mcqs: [
    { question: "A body performs SHM with amplitude 10 cm and ω = 5 rad/s. Its maximum velocity is:", options: ["50 cm/s", "5 cm/s", "10 cm/s", "500 cm/s"], correct: 0, explanation: "v_max = Aω = 10×5 = 50 cm/s." },
    { question: "The time period of a spring–mass system with m = 4 kg and k = 100 N/m is:", options: ["≈ 1.26 s", "≈ 0.63 s", "≈ 2.51 s", "≈ 0.4 s"], correct: 0, explanation: "T = 2π√(m/k) = 2π√(4/100) = 2π×0.2 ≈ 1.26 s." },
    { question: "At what displacement in SHM is the kinetic energy equal to the potential energy?", options: ["x = 0", "x = A/2", "x = A/√2", "x = A"], correct: 2, explanation: "K = U when x = A/√2 (energy split equally)." },
    { question: "A simple pendulum has length 0.25 m. Its time period on Earth (g = 9.8) is approximately:", options: ["1.0 s", "2.0 s", "0.5 s", "3.0 s"], correct: 0, explanation: "T = 2π√(L/g) = 2π√(0.25/9.8) ≈ 2π×0.16 ≈ 1.0 s." },
    { question: "The acceleration of a body in SHM is maximum at:", options: ["mean position", "extreme position", "half amplitude", "none"], correct: 1, explanation: "a = −ω²x is maximum at x = ±A." },
    { question: "If the amplitude of SHM is doubled, the total energy becomes:", options: ["2×", "4×", "8×", "same"], correct: 1, explanation: "E ∝ A²; doubling A multiplies energy by 4." },
    { question: "A body in SHM has displacement x = 3 sin(4πt) cm. Its frequency is:", options: ["2 Hz", "4 Hz", "0.5 Hz", "π Hz"], correct: 0, explanation: "ω = 4π = 2πf → f = 2 Hz." },
    { question: "Which of the following is an example of forced oscillation?", options: ["A pendulum swinging freely", "A child on a swing being pushed periodically", "A spring vibrating after being released", "A tuning fork vibrating"], correct: 1, explanation: "Periodic external push → forced oscillation." }
  ],
  assertionReason: [
    { assertion: "The time period of a simple pendulum is independent of the mass of the bob.", reason: "The restoring force is proportional to the mass, and so is the inertia, so mass cancels in T = 2π√(L/g).", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Both restoring force and inertia are proportional to m, so T does not depend on m." },
    { assertion: "In SHM, the total energy remains constant.", reason: "Energy is continuously exchanged between kinetic and potential forms, with no dissipation.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "For undamped SHM, K + U = constant; the reason explains it." },
    { assertion: "The velocity of a particle in SHM is maximum at the mean position.", reason: "At the mean position, the entire energy is kinetic.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "At mean position U = 0, so all energy is kinetic → maximum speed." }
  ],
  shortAnswers: [
    { question: "Define simple harmonic motion and write its differential equation.", answer: "SHM is oscillatory motion in which acceleration is proportional to displacement and directed towards the mean position. Differential equation: d²x/dt² + ω²x = 0." },
    { question: "Write the expressions for velocity and acceleration in SHM.", answer: "For x = A sin(ωt): v = Aω cos(ωt) = ω√(A² − x²); a = −Aω² sin(ωt) = −ω²x." },
    { question: "What is resonance? Give one example.", answer: "Resonance is the phenomenon in which the amplitude of a driven oscillator becomes maximum when the driving frequency equals the natural frequency of the system. Example: tuning a radio receiver to a station's frequency." }
  ],
  longAnswers: [
    { question: "Derive the expression for the time period of a simple pendulum for small oscillations.", answer: "Consider a simple pendulum of length L with bob of mass m displaced by a small angle θ. The restoring force along the arc is F = −mg sin θ. For small θ, sin θ ≈ θ = x/L, where x is the arc displacement. Thus F ≈ −(mg/L)x. Comparing with F = −kx gives k = mg/L. The angular frequency is ω = √(k/m) = √(g/L). Hence T = 2π/ω = 2π√(L/g).", markingPoints: ["Restoring force F = −mg sin θ", "Small-angle approximation sin θ ≈ x/L", "Identifies k = mg/L", "Derives T = 2π√(L/g)"] },
    { question: "Show that the total energy of a particle in SHM is constant and equals ½mω²A².", answer: "Displacement: x = A sin(ωt). Velocity: v = Aω cos(ωt).\nKinetic energy: K = ½mv² = ½mA²ω² cos²(ωt).\nPotential energy: U = ½kx² = ½mω²A² sin²(ωt) (since k = mω²).\nTotal energy: E = K + U = ½mω²A²[cos²(ωt) + sin²(ωt)] = ½mω²A² = constant.\nThus the total energy is constant and proportional to A².", markingPoints: ["Writes x and v", "Computes K and U", "Uses sin²+cos²=1", "Gets E = ½mω²A² constant"] }
  ]
};
