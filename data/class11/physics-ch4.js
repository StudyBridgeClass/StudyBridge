window.class11PhysicsCh4 = {
  chapter: "Laws of Motion",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Laws of Motion, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The SI unit of force is:", options: ["joule", "newton", "watt", "pascal"], correct: 1, explanation: "Newton (N) is the SI unit of force; 1 N = 1 kg·m/s²." },
      { question: "Inertia depends on:", options: ["velocity", "mass", "shape", "colour"], correct: 1, explanation: "Inertia is the resistance to change in state of motion; it depends on mass." },
      { question: "Momentum is defined as:", options: ["mass × acceleration", "mass × velocity", "force × time", "force × distance"], correct: 1, explanation: "Linear momentum p = m v." },
      { question: "The rate of change of momentum is equal to:", options: ["force", "impulse", "work", "power"], correct: 0, explanation: "By Newton's second law, F = dp/dt." },
      { question: "A body is in equilibrium when the net force on it is:", options: ["maximum", "zero", "equal to mg", "infinite"], correct: 1, explanation: "Equilibrium means net force = 0 (and net torque = 0)." }
    ],
    refreshers: [
      { title: "Newton's First Law (Law of Inertia)", content: "A body remains at rest or in uniform straight-line motion unless acted upon by a net external force.\n• This is also called the law of inertia.\n• Inertia depends on mass: heavier bodies resist changes in motion more.\n• Example: passengers jerk forward when a bus brakes suddenly." },
      { title: "Newton's Second Law", content: "The rate of change of momentum of a body is proportional to the applied force and takes place in the direction of the force.\n• F = dp/dt = d(mv)/dt\n• For constant mass: F = m a\n• Unit: 1 N = force that gives 1 kg mass an acceleration of 1 m/s²." },
      { title: "Newton's Third Law", content: "For every action there is an equal and opposite reaction.\n• Action and reaction act on different bodies.\n• They are equal in magnitude and opposite in direction.\n• Example: when you push a wall, the wall pushes you back with equal force." }
    ]
  },
  understand: [
    { title: "Newton's First Law and Inertia", content: "A body continues in its state of rest or uniform motion in a straight line unless an external force acts on it.\n• Called the law of inertia.\n• Inertia of rest: a book on a table stays at rest.\n• Inertia of motion: passengers move forward when a vehicle stops.\n• Inertia depends on mass — mass is the measure of inertia." },
    { title: "Newton's Second Law", content: "F = dp/dt, where p = mv is linear momentum.\n• For constant mass: F = m a.\n• It is a vector equation: F and a are in the same direction.\n• If F = 0, then a = 0 → constant velocity (first law is a special case).\n• Unit: 1 newton = 1 kg·m/s²." },
    { title: "Impulse and Momentum", content: "Impulse = Force × time interval = change in momentum.\n• J = F Δt = Δp = mv − mu.\n• Impulse is a vector; unit: N·s or kg·m/s.\n• Large force acting for a short time produces the same impulse as a small force acting for a long time.\n• Example: airbags increase contact time to reduce force on the passenger." },
    { title: "Newton's Third Law and Action–Reaction", content: "Every action has an equal and opposite reaction.\n• The two forces act on different bodies.\n• They are simultaneous — neither is the 'cause' of the other.\n• Examples: walking (foot pushes ground backward, ground pushes foot forward), rocket propulsion.\n• Action–reaction pairs never cancel because they act on different objects." },
    { title: "Friction and Circular Motion Force", content: "Friction opposes relative motion between surfaces.\n• Static friction: f_s ≤ μ_s N (self-adjusting).\n• Kinetic friction: f_k = μ_k N.\n• For a body in circular motion: centripetal force F_c = mv²/r = mω²r is required, directed towards the centre.\n• Example: friction between tyres and road provides centripetal force for a car turning." }
  ],
  examples: [
    { title: "Example 1: Force from Newton's second law", steps: ["A 5 kg body accelerates at 3 m/s².", "F = m a = 5 × 3."], answer: "F = 15 N.", why: "Use F = ma when mass and acceleration are known." },
    { title: "Example 2: Impulse and change in momentum", steps: ["A 2 kg ball moving at 10 m/s is stopped in 0.5 s.", "Initial momentum p_i = 2 × 10 = 20 kg·m/s.", "Final p_f = 0 → Δp = 20 kg·m/s.", "Impulse = Δp = 20 N·s; average force = Δp/Δt = 20/0.5 = 40 N."], answer: "Impulse = 20 N·s, average force = 40 N.", why: "Impulse equals change in momentum; divide by time to get average force." },
    { title: "Example 3: Two masses connected by a string (Atwood-style)", steps: ["Masses m₁ = 3 kg, m₂ = 2 kg hang over a frictionless pulley. g = 10 m/s².", "a = (m₁ − m₂)g / (m₁ + m₂) = (3 − 2)×10 / 5 = 2 m/s².", "Tension T = 2m₁m₂g / (m₁ + m₂) = 2×3×2×10/5 = 24 N."], answer: "a = 2 m/s², T = 24 N.", why: "Apply Newton's second law to each mass and solve the two equations." },
    { title: "Example 4: Static friction on an incline", steps: ["A block of mass 2 kg is on a rough incline of 30° with μ_s = 0.5. g = 10 m/s².", "Component of weight along incline = mg sin 30° = 2×10×0.5 = 10 N.", "Normal reaction N = mg cos 30° = 20 × √3/2 ≈ 17.3 N.", "Max static friction f_s,max = μ_s N = 0.5 × 17.3 ≈ 8.66 N.", "Since 10 N > 8.66 N, the block tends to slide."], answer: "The block will slide because mg sin 30° > μ_s N.", why: "Compare the driving component mg sin θ with the maximum static friction μ_s N." },
    { title: "Example 5: Centripetal force in circular motion", steps: ["A 0.5 kg stone tied to a 1 m string moves in a horizontal circle at 4 m/s.", "F_c = mv²/r = 0.5 × 16 / 1 = 8 N."], answer: "Centripetal force = 8 N towards the centre.", why: "Use F_c = mv²/r for circular motion." },
    { title: "Example 6: Rocket thrust (third law)", steps: ["A rocket expels 10 kg of gas per second at 200 m/s relative to the rocket.", "By Newton's third law, thrust = rate of change of momentum of gases.", "F = Δm/Δt × v = 10 × 200 = 2000 N."], answer: "Thrust = 2000 N upward.", why: "The backward expelled gas produces an equal forward thrust on the rocket." }
  ],
  practice: [
    { question: "Newton's first law is also known as the law of:", options: ["gravitation", "inertia", "action–reaction", "momentum"], answer: 1, diagnosis: ["Gravitation is a different law.", "Correct! Newton's first law is the law of inertia.", "Action–reaction is the third law.", "Momentum is related to the second law."], improveHint: "First law = law of inertia: a body resists change in its state of motion." },
    { question: "The SI unit of impulse is:", options: ["N", "N·s", "J", "W"], answer: 1, diagnosis: ["N is the unit of force.", "Correct! Impulse = Force × time → N·s (also kg·m/s).", "J is the unit of work/energy.", "W is the unit of power."], improveHint: "Impulse = F × Δt, so unit = N × s = N·s." },
    { question: "A 10 kg body is acted upon by a net force of 20 N. Its acceleration is:", options: ["0.5 m/s²", "2 m/s²", "10 m/s²", "200 m/s²"], answer: 1, diagnosis: ["You divided wrong.", "Correct! a = F/m = 20/10 = 2 m/s².", "That is m/F, not F/m.", "You multiplied instead of dividing."], improveHint: "Use F = ma → a = F/m." },
    { question: "Action and reaction forces act:", options: ["on the same body", "on different bodies", "in the same direction", "one after another"], answer: 1, diagnosis: ["If on the same body they would cancel — they don't.", "Correct! Action and reaction act on different bodies.", "They are opposite in direction.", "They act simultaneously."], improveHint: "Third law: action and reaction act on different bodies simultaneously." },
    { question: "The centripetal force required for a body in circular motion is:", options: ["mv/r", "mv²/r", "mω/r", "mv²r"], answer: 1, diagnosis: ["Missing square on v.", "Correct! F_c = mv²/r.", "ω relates as v = ωr; the formula is mω²r.", "That is mv² × r, wrong dimension."], improveHint: "F_c = mv²/r = mω²r." },
    { question: "A force of 10 N acts on a 2 kg body for 3 s. The change in momentum is:", options: ["6 kg·m/s", "15 kg·m/s", "30 kg·m/s", "60 kg·m/s"], answer: 2, diagnosis: ["That is F/t.", "That is F/m.", "Correct! Δp = F × t = 10 × 3 = 30 kg·m/s.", "That is 2×30."], improveHint: "Impulse = F × Δt = Δp." }
  ],
  revision: [
    "First law: a body stays at rest or in uniform motion unless a net external force acts — law of inertia.",
    "Second law: F = dp/dt = ma (for constant mass).",
    "Third law: action and reaction are equal, opposite, and act on different bodies.",
    "Impulse J = F Δt = Δp = mv − mu.",
    "Momentum p = mv (vector).",
    "Friction: static f_s ≤ μ_s N; kinetic f_k = μ_k N.",
    "Centripetal force F_c = mv²/r = mω²r, directed towards the centre.",
    "1 N = 1 kg·m/s²."
  ]
};
