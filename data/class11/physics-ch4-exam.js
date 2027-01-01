window.class11PhysicsCh4Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Physics pattern. Not official CBSE papers.",
  mcqs: [
    { question: "A body of mass 4 kg is acted upon by a force of 12 N. Its acceleration is:", options: ["2 m/s²", "3 m/s²", "4 m/s²", "48 m/s²"], correct: 1, explanation: "a = F/m = 12/4 = 3 m/s²." },
    { question: "Which of the following has the same unit as impulse?", options: ["force", "momentum", "energy", "power"], correct: 1, explanation: "Impulse = change in momentum, so both have unit kg·m/s or N·s." },
    { question: "Newton's third law explains:", options: ["why a body stays at rest", "rocket propulsion", "free fall", "circular motion"], correct: 1, explanation: "Rocket propulsion works by expelling gases backward, producing equal forward thrust." },
    { question: "A 1 kg ball hits a wall at 10 m/s and rebounds at 10 m/s. The change in momentum is:", options: ["0", "10 kg·m/s", "20 kg·m/s", "100 kg·m/s"], correct: 2, explanation: "Taking direction into account: Δp = m(v_f − v_i) = 1×(10 − (−10)) = 20 kg·m/s." },
    { question: "The force required to keep a 2 kg body moving in a circle of radius 4 m at 6 m/s is:", options: ["9 N", "18 N", "36 N", "72 N"], correct: 1, explanation: "F_c = mv²/r = 2×36/4 = 18 N." },
    { question: "Static friction is:", options: ["always equal to μN", "self-adjusting up to a maximum value", "always greater than kinetic friction", "independent of normal reaction"], correct: 1, explanation: "Static friction adjusts itself to balance the applied force up to f_s,max = μ_s N." },
    { question: "A body of mass 5 kg is in equilibrium. The net force on it is:", options: ["5 N", "50 N", "0 N", "10 N"], correct: 2, explanation: "Equilibrium means net force = 0." },
    { question: "The rate of change of momentum of a body is equal to:", options: ["its velocity", "applied net force", "its kinetic energy", "its acceleration"], correct: 1, explanation: "By Newton's second law, dp/dt = F_net." }
  ],
  assertionReason: [
    { assertion: "A passenger in a moving bus tends to fall forward when the bus suddenly stops.", reason: "Due to inertia of motion, the upper part of the passenger's body continues to move forward.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Inertia of motion keeps the body moving forward while the bus stops." },
    { assertion: "Action and reaction forces do not cancel each other.", reason: "They act on different bodies.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Because they act on different bodies, they cannot cancel." },
    { assertion: "Impulse is a vector quantity.", reason: "Impulse is the product of force and time, and force is a vector.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Impulse = F × Δt; since F is a vector, impulse is a vector." }
  ],
  shortAnswers: [
    { question: "State Newton's second law of motion.", answer: "The rate of change of momentum of a body is directly proportional to the applied net force and takes place in the direction of the force. F = dp/dt = ma (for constant mass)." },
    { question: "Define impulse. Write its formula.", answer: "Impulse is the product of force and the time interval for which it acts. It equals the change in momentum: J = F Δt = Δp = mv − mu." },
    { question: "Why do action and reaction forces not cancel each other?", answer: "Because they act on different bodies. Cancellation requires forces to act on the same body." }
  ],
  longAnswers: [
    { question: "State and explain Newton's three laws of motion with examples.", answer: "First law: A body continues in its state of rest or uniform motion in a straight line unless acted upon by a net external force. Example: a book stays on a table until pushed. Second law: The rate of change of momentum is proportional to the applied force and is in the direction of the force. F = dp/dt = ma. Example: a cricket ball hit with more force moves faster. Third law: For every action there is an equal and opposite reaction, acting on different bodies. Example: rocket propulsion.", markingPoints: ["First law with example", "Second law with F = ma", "Third law with action-reaction", "Correct examples for each"] },
    { question: "Derive the relation F = ma from Newton's second law.", answer: "Newton's second law: F ∝ dp/dt, where p = mv. For constant mass, dp/dt = m(dv/dt) = m a. Therefore F = k m a. In SI units, choosing k = 1 gives F = ma. This shows that force is the product of mass and acceleration.", markingPoints: ["Starts with F ∝ dp/dt", "Uses p = mv", "Constant mass assumption", "Arrives at F = ma"] }
  ]
};
