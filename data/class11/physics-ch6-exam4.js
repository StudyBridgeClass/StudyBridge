window.class11PhysicsCh6Exam4 = {
  shortAnswers: [
    { question: "Define moment of inertia. What are its SI units?", answer: "Moment of inertia is the rotational analogue of mass; it measures a body's resistance to change in its rotational motion about an axis. I = Σmᵢrᵢ². SI unit: kg·m²." },
    { question: "State the parallel axis theorem.", answer: "The moment of inertia of a body about any axis is equal to the moment of inertia about a parallel axis through its centre of mass plus the product of mass and the square of the distance between the two axes: I = I_cm + Md²." },
    { question: "What is the relation between torque and angular momentum?", answer: "Torque is the rate of change of angular momentum: τ = dL/dt (for a system with a fixed axis or about the centre of mass)." }
  ],
  longAnswers: [
    { question: "Derive an expression for the moment of inertia of a uniform rod of mass M and length L about an axis through its centre perpendicular to its length.", answer: "Consider the rod along the x-axis from −L/2 to L/2, with mass per unit length λ = M/L. Take an element of length dx at distance x from the centre: dm = λ dx. Its moment of inertia about the central perpendicular axis is dI = dm·x² = λx²dx. Integrate: I = ∫_{−L/2}^{L/2} λx² dx = λ [x³/3]_{−L/2}^{L/2} = λ (L³/12) = (M/L)(L³/12) = ML²/12.", markingPoints: ["Takes element dm = λ dx at distance x", "dI = dm·x²", "Integrates from −L/2 to L/2", "Gets I = ML²/12"] }
  ]
};
