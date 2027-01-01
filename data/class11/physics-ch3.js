window.class11PhysicsCh3 = {
  chapter: "Motion in a Plane",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Motion in a Plane, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "Which of the following is a vector quantity?", options: ["Speed", "Distance", "Displacement", "Time"], correct: 2, explanation: "Displacement has both magnitude and direction, so it is a vector." },
      { question: "The SI unit of acceleration is:", options: ["m/s", "m/s²", "m", "s"], correct: 1, explanation: "Acceleration = velocity/time → (m/s)/s = m/s²." },
      { question: "The horizontal component of velocity in projectile motion:", options: ["changes with time", "remains constant", "becomes zero at the top", "increases"], correct: 1, explanation: "There is no horizontal acceleration, so the horizontal component of velocity stays constant." },
      { question: "One radian is approximately equal to:", options: ["45°", "57.3°", "90°", "180°"], correct: 1, explanation: "1 radian ≈ 57.3°." },
      { question: "The resultant of two perpendicular vectors of magnitudes 3 and 4 is:", options: ["5", "7", "1", "12"], correct: 0, explanation: "Resultant = √(3² + 4²) = √25 = 5." }
    ],
    refreshers: [
      { title: "Scalars and Vectors", content: "Scalars have magnitude only: speed, distance, mass, time, temperature.\n• Vectors have magnitude and direction: displacement, velocity, acceleration, force.\n• Vectors must be added using the triangle or parallelogram law, not simple addition." },
      { title: "Vector Components", content: "Any vector A can be split into perpendicular components:\n• Aₓ = A cos θ (horizontal)\n• Aᵧ = A sin θ (vertical)\n• Magnitude A = √(Aₓ² + Aᵧ²)\n• Direction: tan θ = Aᵧ / Aₓ." },
      { title: "Projectile Basics", content: "A projectile is an object thrown into the air, moving under gravity only.\n• Horizontal motion: constant velocity u cos θ.\n• Vertical motion: accelerated with a = −g.\n• Path: parabola (for small heights, ignoring air resistance)." }
    ]
  },
  understand: [
    { title: "Scalars and Vectors", content: "A scalar quantity has only magnitude — e.g. speed, distance, mass, time.\n• A vector quantity has both magnitude and direction — e.g. displacement, velocity, acceleration, force.\n• Two vectors are equal only if they have the same magnitude and direction.\n• A vector is represented by an arrow: its length shows magnitude, its head shows direction." },
    { title: "Addition of Vectors", content: "Triangle law: place vectors head-to-tail; the closing side gives the resultant.\n• Parallelogram law: if two vectors act at a point, the diagonal of the parallelogram gives their resultant.\n• Resultant magnitude: R = √(A² + B² + 2AB cos θ), where θ is the angle between them.\n• Special cases: θ = 0° → R = A + B; θ = 180° → R = |A − B|; θ = 90° → R = √(A² + B²)." },
    { title: "Resolution of Vectors", content: "A vector can be resolved into two perpendicular components.\n• Aₓ = A cos θ along x-axis\n• Aᵧ = A sin θ along y-axis\n• This is useful in 2-D motion: treat x and y motions independently.\n• For projectile motion, motion along x and y can be analysed separately." },
    { title: "Projectile Motion", content: "A projectile launched at speed u at angle θ:\n• Horizontal: x = (u cos θ)t (constant velocity)\n• Vertical: y = (u sin θ)t − ½gt² (uniform acceleration −g)\n• Time of flight: T = 2u sin θ / g\n• Maximum height: H = u² sin²θ / (2g)\n• Horizontal range: R = u² sin 2θ / g\n• Maximum range at θ = 45°: R_max = u² / g" },
    { title: "Uniform Circular Motion", content: "When a body moves in a circle with constant speed, its velocity direction changes continuously.\n• Angular velocity: ω = θ/t = 2π/T (unit: rad/s)\n• Linear speed: v = ωr\n• Centripetal acceleration: a_c = v²/r = ω²r, directed towards the centre\n• It is called uniform circular motion because speed is constant, though velocity is not." }
  ],
  examples: [
    { title: "Example 1: Resultant of two perpendicular vectors", steps: ["Two vectors of magnitudes 6 and 8 act at 90°.", "R = √(6² + 8²) = √(36 + 64) = √100", "R = 10."], answer: "Resultant = 10 units.", why: "For perpendicular vectors use R = √(A² + B²)." },
    { title: "Example 2: Resolve a vector into components", steps: ["A force of 50 N acts at 30° to the horizontal.", "Fₓ = 50 cos 30° = 50 × √3/2 ≈ 43.3 N", "Fᵧ = 50 sin 30° = 50 × ½ = 25 N"], answer: "Horizontal component ≈ 43.3 N, vertical component = 25 N.", why: "Use Fₓ = F cos θ and Fᵧ = F sin θ." },
    { title: "Example 3: Time of flight of a projectile", steps: ["A ball is launched at u = 20 m/s at θ = 30°. Take g = 10 m/s².", "T = 2u sin θ / g = 2 × 20 × sin 30° / 10", "= 40 × 0.5 / 10 = 2 s"], answer: "Time of flight = 2 s.", why: "Use T = 2u sin θ / g for a projectile on level ground." },
    { title: "Example 4: Maximum height of a projectile", steps: ["u = 20 m/s, θ = 30°, g = 10 m/s².", "H = u² sin²θ / (2g) = (20² × (sin 30°)²) / (2 × 10)", "= (400 × 0.25) / 20 = 100/20 = 5 m"], answer: "Maximum height = 5 m.", why: "Use H = u² sin²θ / (2g)." },
    { title: "Example 5: Range of a projectile", steps: ["u = 20 m/s, θ = 30°, g = 10 m/s².", "R = u² sin 2θ / g = (20² × sin 60°) / 10", "= (400 × √3/2) / 10 = 200√3/10 = 20√3 ≈ 34.6 m"], answer: "Range ≈ 34.6 m.", why: "Use R = u² sin 2θ / g." },
    { title: "Example 6: Centripetal acceleration", steps: ["A body moves in a circle of radius 2 m at 4 m/s.", "a_c = v²/r = 4²/2 = 16/2 = 8 m/s²."], answer: "Centripetal acceleration = 8 m/s² towards the centre.", why: "Use a_c = v²/r for uniform circular motion." }
  ],
  practice: [
    { question: "Which of the following is a vector quantity?", options: ["Speed", "Mass", "Velocity", "Time"], answer: 2, diagnosis: ["Speed is a scalar.", "Mass is a scalar.", "Correct! Velocity has both magnitude and direction.", "Time is a scalar."], improveHint: "Vectors have magnitude and direction — velocity is a vector." },
    { question: "The resultant of two vectors of magnitudes 5 and 12 acting at 90° is:", options: ["7", "13", "17", "60"], answer: 1, diagnosis: ["That is the difference, not the resultant.", "Correct! R = √(5² + 12²) = √169 = 13.", "That would be if they were parallel.", "That is the product, not the resultant."], improveHint: "For perpendicular vectors: R = √(A² + B²)." },
    { question: "In projectile motion, the horizontal component of velocity:", options: ["increases with time", "decreases with time", "remains constant", "becomes zero at the top"], answer: 2, diagnosis: ["No horizontal force acts, so it does not increase.", "No horizontal force acts, so it does not decrease.", "Correct! Horizontal velocity remains constant because aₓ = 0.", "Only the vertical component becomes zero at the top."], improveHint: "With no horizontal acceleration, u cos θ stays constant." },
    { question: "The maximum range of a projectile is achieved at a launch angle of:", options: ["30°", "45°", "60°", "90°"], answer: 1, diagnosis: ["At 30° range is less than maximum.", "Correct! R = u² sin 2θ / g is maximum when 2θ = 90° → θ = 45°.", "At 60° range is the same as 30°, less than at 45°.", "At 90° the projectile goes straight up — range is zero."], improveHint: "sin 2θ is maximum (= 1) when 2θ = 90°, so θ = 45°." },
    { question: "The centripetal acceleration of a body in uniform circular motion is directed:", options: ["along the velocity", "opposite to velocity", "towards the centre", "away from the centre"], answer: 2, diagnosis: ["Centripetal acceleration is perpendicular to velocity.", "It is not opposite to velocity.", "Correct! Centripetal acceleration always points towards the centre.", "That would be centrifugal, a pseudo force."], improveHint: "'Centripetal' means centre-seeking." },
    { question: "1 radian is equal to approximately:", options: ["30°", "45°", "57.3°", "90°"], answer: 2, diagnosis: ["30° is π/6 rad.", "45° is π/4 rad.", "Correct! 1 rad = 180°/π ≈ 57.3°.", "90° is π/2 rad."], improveHint: "1 rad = 180°/π ≈ 57.3°." }
  ],
  revision: [
    "Scalars: magnitude only. Vectors: magnitude + direction.",
    "Resultant: R = √(A² + B² + 2AB cos θ).",
    "Components: Aₓ = A cos θ, Aᵧ = A sin θ.",
    "Projectile: x-motion constant velocity, y-motion accelerated with −g.",
    "Time of flight T = 2u sin θ / g.",
    "Max height H = u² sin²θ / (2g).",
    "Range R = u² sin 2θ / g; max range at 45°.",
    "Uniform circular motion: a_c = v²/r = ω²r, directed towards centre."
  ]
};
