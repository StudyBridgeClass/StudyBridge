window.class11PhysicsCh5Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Physics pattern. Not official CBSE papers.",
  mcqs: [
    { question: "A force of 20 N acts at 60° to the displacement of 5 m. Work done is:", options: ["50 J", "100 J", "86.6 J", "0 J"], correct: 0, explanation: "W = Fs cos 60° = 20×5×0.5 = 50 J." },
    { question: "A 3 kg body accelerates from 2 m/s to 8 m/s. The work done is:", options: ["30 J", "60 J", "90 J", "120 J"], correct: 2, explanation: "W = ΔKE = ½×3×(64−4) = ½×3×60 = 90 J." },
    { question: "A body falls freely from height h. Its speed at the ground is:", options: ["√(gh)", "√(2gh)", "2gh", "gh"], correct: 1, explanation: "mgh = ½mv² → v = √(2gh)." },
    { question: "The power of a pump lifting 100 kg of water to 10 m in 20 s (g = 10 m/s²) is:", options: ["50 W", "500 W", "1000 W", "2000 W"], correct: 1, explanation: "W = mgh = 100×10×10 = 10000 J; P = 10000/20 = 500 W." },
    { question: "Two bodies of equal masses move with velocities v and 2v. Ratio of their KE is:", options: ["1:2", "1:4", "2:1", "4:1"], correct: 1, explanation: "KE ∝ v² → ratio = v²:(2v)² = 1:4." },
    { question: "In an elastic collision between two bodies of equal mass, one at rest:", options: ["both stop", "they exchange velocities", "they stick together", "first rebounds with double speed"], correct: 1, explanation: "Equal masses in 1-D elastic collision exchange velocities." },
    { question: "Which of the following is NOT a unit of power?", options: ["watt", "joule/second", "horsepower", "joule·second"], correct: 3, explanation: "Joule·second is not a unit of power (it is a unit of action/angular momentum)." },
    { question: "A spring is compressed by x and stores 50 J. If compressed by 2x, energy stored is:", options: ["100 J", "150 J", "200 J", "400 J"], correct: 2, explanation: "U = ½kx² ∝ x²; doubling x gives 4× energy = 200 J." }
  ],
  assertionReason: [
    { assertion: "Work done by a centripetal force on a body in uniform circular motion is zero.", reason: "The centripetal force is always perpendicular to the displacement.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "W = Fs cos 90° = 0 because the force is perpendicular to velocity/displacement." },
    { assertion: "Kinetic energy is always positive.", reason: "KE = ½mv² and v² is always non-negative for real v.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "v² ≥ 0, so KE ≥ 0." },
    { assertion: "Mechanical energy is conserved in the presence of friction.", reason: "Friction is a non-conservative force that dissipates energy.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 3, explanation: "The assertion is false (energy is not conserved mechanically with friction), but the reason is true." }
  ],
  shortAnswers: [
    { question: "Define work and give its SI unit.", answer: "Work is the product of force and displacement in the direction of the force: W = F·s cos θ. SI unit: joule (J)." },
    { question: "State the work-energy theorem.", answer: "The net work done by all forces acting on a body equals the change in its kinetic energy: W_net = K_f − K_i." },
    { question: "Distinguish between elastic and inelastic collisions.", answer: "In an elastic collision, both momentum and kinetic energy are conserved. In an inelastic collision, momentum is conserved but kinetic energy is not." }
  ],
  longAnswers: [
    { question: "State and prove the law of conservation of mechanical energy for a freely falling body.", answer: "Law: If only conservative forces do work on a system, its total mechanical energy (KE + PE) remains constant.\nProof: Consider a body of mass m at height h. Total energy E = mgh + 0 = mgh. At height x above the ground, PE = mgx; velocity v satisfies v² = 2g(h−x), so KE = ½mv² = mg(h−x). Total = mgx + mg(h−x) = mgh — constant. At the ground, PE = 0, v² = 2gh, KE = mgh = total. Hence energy is conserved.", markingPoints: ["States conservation law", "Computes energy at top: mgh", "Computes at intermediate height: PE + KE = mgh", "Shows total constant"] },
    { question: "Define power. Derive P = F·v for a force acting on a moving body.", answer: "Power is the rate of doing work: P = dW/dt. For a constant force F doing work dW = F·ds in time dt, P = F·ds/dt = F·v, where v is the instantaneous velocity. For variable force, P = F⃗·v⃗ (dot product). SI unit: watt.", markingPoints: ["Defines power as rate of work", "Uses dW = F·ds", "Substitutes ds/dt = v", "Arrives at P = F·v"] }
  ]
};
