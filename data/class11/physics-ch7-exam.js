window.class11PhysicsCh7Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Physics pattern. Not official CBSE papers.",
  mcqs: [
    { question: "Two masses of 2 kg and 3 kg are 1 m apart. The gravitational force between them is (G = 6.67 × 10⁻¹¹):", options: ["4 × 10⁻¹⁰ N", "4 × 10⁻¹¹ N", "6 × 10⁻¹¹ N", "2 × 10⁻¹¹ N"], correct: 0, explanation: "F = Gm₁m₂/r² = 6.67×10⁻¹¹ × 6 / 1 ≈ 4×10⁻¹⁰ N." },
    { question: "The acceleration due to gravity at height h = R above Earth's surface is:", options: ["g/2", "g/4", "g/8", "g"], correct: 1, explanation: "g_h = g(R/(R+h))² = g(1/2)² = g/4." },
    { question: "Escape velocity from a planet of mass M and radius R is proportional to:", options: ["√(M/R)", "√(M/R²)", "M/R", "√(R/M)"], correct: 0, explanation: "v_e = √(2GM/R) → proportional to √(M/R)." },
    { question: "A satellite orbits at height equal to Earth's radius (r = 2R). Its orbital velocity is:", options: ["√(gR)", "√(gR/2)", "√(2gR)", "√(gR/4)"], correct: 1, explanation: "v_o = √(GM/(2R)) = √(gR/2)." },
    { question: "The time period of a planet is 8 times that of Earth. Its orbital radius is:", options: ["2× Earth's", "4× Earth's", "8× Earth's", "16× Earth's"], correct: 1, explanation: "T² ∝ r³ → r ∝ T^(2/3) = 8^(2/3) = 4." },
    { question: "The weight of a body at the centre of Earth is:", options: ["maximum", "zero", "half its surface weight", "same as surface weight"], correct: 1, explanation: "g = 0 at the centre, so weight = 0." },
    { question: "Which of the following is true about gravitational force?", options: ["It can be attractive or repulsive", "It is always attractive", "It acts only between large masses", "It is a contact force"], correct: 1, explanation: "Gravitational force is always attractive and acts between all masses." },
    { question: "Gravitational potential energy of a mass m at height h (h ≪ R) above Earth's surface is:", options: ["mgh", "−mgh", "mgR", "0"], correct: 0, explanation: "Near the surface, ΔU = mgh." }
  ],
  assertionReason: [
    { assertion: "The value of g is the same for a heavy and a light body at the same place.", reason: "g = GM/R² is independent of the mass of the falling body.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "g depends only on the planet's mass and radius, not the falling object's mass." },
    { assertion: "A satellite in orbit is in a state of apparent weightlessness.", reason: "The satellite and everything in it are in free fall towards Earth.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Everything inside is freely falling at g, so the normal reaction is zero → apparent weightlessness." },
    { assertion: "Escape velocity does not depend on the mass of the body.", reason: "v_e = √(2GM/R) contains only the mass and radius of the planet.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "The formula v_e = √(2GM/R) has no m of the projectile, so it is independent of the body's mass." }
  ],
  shortAnswers: [
    { question: "State Newton's universal law of gravitation.", answer: "Every particle attracts every other particle with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them. F = G m₁m₂/r²." },
    { question: "Define escape velocity and write its formula.", answer: "Escape velocity is the minimum speed needed for a body to escape from a planet's gravitational field (to infinity). v_e = √(2GM/R) = √(2gR)." },
    { question: "State Kepler's third law.", answer: "The square of the orbital period of a planet is proportional to the cube of the semi-major axis of its orbit: T² ∝ r³." }
  ],
  longAnswers: [
    { question: "Derive the expression for the acceleration due to gravity at a height h above Earth's surface.", answer: "At height h above the surface, the distance from the centre is R + h. The gravitational force on mass m is F = GMm/(R+h)². Since F = mg_h, we get g_h = GM/(R+h)². Using g = GM/R², g_h = g R²/(R+h)² = g/(1 + h/R)². For h ≪ R, expanding: g_h ≈ g(1 − 2h/R).", markingPoints: ["Writes F = GMm/(R+h)²", "Equates F = mg_h", "Expresses g_h in terms of g", "Uses binomial approximation for h ≪ R"] },
    { question: "Define escape velocity and derive its expression.", answer: "Escape velocity is the minimum speed with which a body must be projected from the surface of a planet so that it just escapes its gravitational field (reaches infinity with zero velocity).\nBy conservation of energy: initial KE + PE = final KE + PE at infinity. ½mv_e² − GMm/R = 0 + 0 → v_e² = 2GM/R → v_e = √(2GM/R) = √(2gR).", markingPoints: ["Defines escape velocity", "Applies energy conservation", "Sets final KE and PE zero at infinity", "Derives v_e = √(2GM/R)"] }
  ]
};
