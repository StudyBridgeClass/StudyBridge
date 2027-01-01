window.class11PhysicsCh3Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Physics pattern. Not official CBSE papers.",
  mcqs: [
    { question: "Which of the following is a scalar quantity?", options: ["Displacement", "Velocity", "Speed", "Force"], correct: 2, explanation: "Speed has magnitude only, so it is a scalar." },
    { question: "Two forces of 3 N and 4 N act at right angles. Their resultant is:", options: ["1 N", "5 N", "7 N", "12 N"], correct: 1, explanation: "R = √(3² + 4²) = 5 N." },
    { question: "A vector A has components Aₓ = 3, Aᵧ = 4. Its magnitude is:", options: ["5", "7", "12", "1"], correct: 0, explanation: "A = √(3² + 4²) = 5." },
    { question: "A projectile is launched at 45° with speed 20 m/s. Take g = 10 m/s². Its range is:", options: ["20 m", "40 m", "80 m", "160 m"], correct: 1, explanation: "R = u² sin 2θ/g = 400 × sin 90°/10 = 40 m." },
    { question: "The time of flight of a projectile launched at u = 10 m/s at 30° (g = 10 m/s²) is:", options: ["0.5 s", "1 s", "2 s", "4 s"], correct: 1, explanation: "T = 2u sin θ/g = 2×10×0.5/10 = 1 s." },
    { question: "In projectile motion, the acceleration along the horizontal direction is:", options: ["g", "−g", "zero", "u cos θ"], correct: 2, explanation: "There is no horizontal force, so horizontal acceleration is zero." },
    { question: "The angular velocity of a body completing one revolution in 2 s is:", options: ["π rad/s", "2π rad/s", "π/2 rad/s", "4π rad/s"], correct: 0, explanation: "ω = 2π/T = 2π/2 = π rad/s." },
    { question: "The relation between linear speed v and angular speed ω is:", options: ["v = ω/r", "v = ωr", "v = ω²r", "v = r/ω"], correct: 1, explanation: "v = ωr for circular motion." }
  ],
  assertionReason: [
    { assertion: "A vector can be resolved into two perpendicular components.", reason: "The components along x and y axes are independent of each other.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Vector resolution gives Aₓ = A cos θ and Aᵧ = A sin θ; the perpendicular components act independently." },
    { assertion: "In uniform circular motion, the speed is constant but velocity is not.", reason: "The direction of velocity changes continuously in circular motion.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Speed is the magnitude of velocity; in a circle, direction keeps changing, so velocity changes." },
    { assertion: "The maximum range of a projectile is u²/g.", reason: "Range R = u² sin 2θ/g is maximum at θ = 45°.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "At θ = 45°, sin 2θ = 1, so R_max = u²/g." }
  ],
  shortAnswers: [
    { question: "Define a vector quantity with two examples.", answer: "A vector quantity has both magnitude and direction. Examples: displacement and velocity." },
    { question: "What is the range of a projectile? Write its formula.", answer: "Range is the horizontal distance covered by a projectile during its flight. R = u² sin 2θ / g." },
    { question: "Define uniform circular motion.", answer: "Uniform circular motion is the motion of a body along a circular path with constant speed. Its velocity changes direction continuously, so it has centripetal acceleration." }
  ],
  longAnswers: [
    { question: "Derive the expressions for time of flight, maximum height and range of a projectile.", answer: "For a projectile launched with speed u at angle θ: Horizontal velocity uₓ = u cos θ (constant); vertical velocity uᵧ = u sin θ (with acceleration −g).\nTime of flight: vertical displacement = 0 → 0 = u sin θ·T − ½gT² → T = 2u sin θ/g.\nMaximum height: at highest point vertical velocity = 0 → 0 = (u sin θ)² − 2gH → H = u² sin²θ/(2g).\nRange: R = u cos θ × T = u cos θ × 2u sin θ/g = u² (2 sin θ cos θ)/g = u² sin 2θ/g.", markingPoints: ["Resolves velocity into components", "Uses vertical displacement zero for T", "Uses vertical velocity zero at max height for H", "Uses R = u cos θ × T and simplifies with sin 2θ"] },
    { question: "Explain the concept of resolution of vectors and its use in projectile motion.", answer: "Resolution of a vector means splitting it into two perpendicular components. For a vector A at angle θ: Aₓ = A cos θ and Aᵧ = A sin θ, with A = √(Aₓ² + Aᵧ²). In projectile motion, the initial velocity u is resolved into uₓ = u cos θ (horizontal) and uᵧ = u sin θ (vertical). Because horizontal and vertical motions are independent, the x-motion has no acceleration (constant velocity) while the y-motion has acceleration −g. This lets us apply 1-D equations separately along x and y to find time of flight, height and range.", markingPoints: ["Defines resolution with formulas", "Resolves initial velocity of projectile", "Explains independence of x and y motion", "Connects to finding T, H, R"] }
  ]
};
