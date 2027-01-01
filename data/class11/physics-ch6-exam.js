window.class11PhysicsCh6Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Physics pattern. Not official CBSE papers.",
  mcqs: [
    { question: "Two masses 1 kg and 3 kg are placed at x = 0 and x = 4 m. Their centre of mass is at:", options: ["1 m", "2 m", "3 m", "4 m"], correct: 2, explanation: "X_cm = (1×0 + 3×4)/(1+3) = 12/4 = 3 m." },
    { question: "The torque on a body is zero when the force:", options: ["acts along the line through the axis", "is maximum", "is perpendicular to r", "acts at the edge"], correct: 0, explanation: "τ = rF sin θ is zero when θ = 0° or 180°, i.e. force acts through the axis." },
    { question: "The moment of inertia of a disc of mass 4 kg and radius 0.5 m about its central axis is:", options: ["0.25 kg·m²", "0.5 kg·m²", "1 kg·m²", "2 kg·m²"], correct: 1, explanation: "I = ½MR² = ½ × 4 × 0.25 = 0.5 kg·m²." },
    { question: "A body of I = 0.2 kg·m² rotates at 20 rad/s. Its angular momentum is:", options: ["2 kg·m²/s", "4 kg·m²/s", "8 kg·m²/s", "0.01 kg·m²/s"], correct: 1, explanation: "L = Iω = 0.2 × 20 = 4 kg·m²/s." },
    { question: "The parallel axis theorem is I = :", options: ["I_cm + Md²", "I_cm − Md²", "I_cm × Md²", "I_cm / Md²"], correct: 0, explanation: "I = I_cm + Md²." },
    { question: "A wheel rotates with constant angular acceleration 2 rad/s² from rest. Its angular velocity after 5 s is:", options: ["2 rad/s", "5 rad/s", "10 rad/s", "25 rad/s"], correct: 2, explanation: "ω = ω₀ + αt = 0 + 2×5 = 10 rad/s." },
    { question: "A solid sphere and a ring of the same mass and radius roll without slipping with the same velocity. Which has greater total KE?", options: ["solid sphere", "ring", "both same", "cannot say"], correct: 1, explanation: "Ring has larger I (MR² vs 2/5 MR²), so its rotational KE is larger." },
    { question: "The rotational analogue of linear momentum p = mv is:", options: ["Iω", "Iα", "½Iω²", "mω"], correct: 0, explanation: "Angular momentum L = Iω." }
  ],
  assertionReason: [
    { assertion: "The centre of mass of a system of particles moves as if all external forces act on it.", reason: "Internal forces cancel in pairs by Newton's third law.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Internal forces are equal and opposite, so they cancel, leaving only external forces to affect the CM." },
    { assertion: "Angular momentum is conserved when the net external torque is zero.", reason: "Torque is the rate of change of angular momentum.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "τ = dL/dt; if τ = 0, dL/dt = 0, so L is constant." },
    { assertion: "A body can have zero angular momentum even if it is rotating.", reason: "Angular momentum is a vector and can cancel if rotation occurs in opposite senses.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 1, explanation: "The assertion is true (e.g. two equal opposite spins), but the reason given is not the correct general explanation for a single rotating rigid body." }
  ],
  shortAnswers: [
    { question: "Define centre of mass.", answer: "The centre of mass is the point at which the entire mass of a system may be considered concentrated for the purpose of studying its translational motion." },
    { question: "What is torque? Write its formula.", answer: "Torque is the turning effect of a force about an axis. τ = r × F = rF sin θ, where r is the position vector and F the force." },
    { question: "State the law of conservation of angular momentum.", answer: "If the net external torque acting on a system is zero, its total angular momentum remains constant: I₁ω₁ = I₂ω₂." }
  ],
  longAnswers: [
    { question: "Derive the relation τ = Iα for a rigid body rotating about a fixed axis.", answer: "For a particle of mass mᵢ at distance rᵢ from the axis, the tangential force is Fᵢ = mᵢaᵢ = mᵢ(rᵢα). Its torque about the axis is τᵢ = rᵢFᵢ = mᵢrᵢ²α. Summing over all particles: Στᵢ = (Σmᵢrᵢ²)α = Iα. Hence τ = Iα.", markingPoints: ["Considers a particle at rᵢ", "Tangential acceleration aᵢ = rᵢα", "Torque τᵢ = mᵢrᵢ²α", "Sums to get τ = Iα"] },
    { question: "Explain why an ice skater spins faster when she pulls her arms in.", answer: "When the skater pulls her arms in, her moment of inertia I decreases because the mass is closer to the axis of rotation (I = Σmr²). Since no external torque acts on her, her angular momentum L = Iω is conserved. As I decreases, ω must increase to keep Iω constant. Hence she spins faster.", markingPoints: ["I decreases on pulling arms in", "No external torque → L conserved", "L = Iω constant", "ω increases as I decreases"] }
  ]
};
