window.class11PhysicsCh2 = {
  chapter: "Motion in a Straight Line",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Motion in a Straight Line, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The SI unit of displacement is:", options: ["metre", "second", "newton", "joule"], correct: 0, explanation: "Displacement is a length, so its SI unit is metre (m)." },
      { question: "Speed is a:", options: ["vector quantity", "scalar quantity", "fundamental quantity", "unit"], correct: 1, explanation: "Speed has magnitude only, so it is a scalar." },
      { question: "Acceleration is the rate of change of:", options: ["distance", "speed", "velocity", "force"], correct: 2, explanation: "Acceleration = change in velocity / time." },
      { question: "1 km/h equals how many m/s?", options: ["5/18", "18/5", "1000", "3600"], correct: 0, explanation: "1 km/h = 1000 m / 3600 s = 5/18 m/s." },
      { question: "The slope of a distance–time graph gives:", options: ["acceleration", "speed", "displacement", "force"], correct: 1, explanation: "Slope of distance–time graph = speed." }
    ],
    refreshers: [
      { title: "Distance vs Displacement", content: "Distance is the total path length travelled — a scalar.\n• Displacement is the shortest straight-line change in position — a vector.\n• Example: walk 3 m east then 3 m west → distance = 6 m, displacement = 0." },
      { title: "Speed vs Velocity", content: "Speed = distance / time (scalar).\n• Velocity = displacement / time (vector).\n• Average speed = total distance / total time.\n• Average velocity = total displacement / total time." },
      { title: "Acceleration", content: "Acceleration = change in velocity / time = (v − u) / t.\n• Unit: m/s².\n• Positive acceleration = speeding up (in + direction).\n• Negative acceleration (retardation) = slowing down." }
    ]
  },
  understand: [
    { title: "Position, Path Length and Displacement", content: "Position is where an object is relative to a reference point.\n• Path length (distance) is the total length of the actual path — scalar, always positive.\n• Displacement is the change in position — vector, can be positive, negative or zero.\n• Displacement depends only on initial and final position." },
    { title: "Average Speed and Average Velocity", content: "Average speed = total path length / total time.\n• Average velocity = total displacement / total time.\n• Average speed is always ≥ magnitude of average velocity.\n• They are equal only when the object moves in a straight line without reversing." },
    { title: "Instantaneous Velocity and Speed", content: "Instantaneous velocity = limit of average velocity as time interval → 0.\n• v = dx/dt (slope of position–time graph).\n• Instantaneous speed = magnitude of instantaneous velocity.\n• The speedometer of a car shows instantaneous speed." },
    { title: "Uniformly Accelerated Motion", content: "For constant acceleration a:\n• v = u + at\n• s = ut + ½at²\n• v² = u² + 2as\n• s = (u + v)t / 2\n• These are called the equations of motion." },
    { title: "Graphical Representation", content: "Position–time graph: slope = velocity.\n• Velocity–time graph: slope = acceleration; area under curve = displacement.\n• Acceleration–time graph: area under curve = change in velocity.\n• Straight line → uniform motion; curve → non-uniform motion." }
  ],
  examples: [
    { title: "Example 1: Distance and displacement", steps: ["A person walks 4 m east, then 3 m north.", "Distance = 4 + 3 = 7 m.", "Displacement = √(4² + 3²) = √25 = 5 m."], answer: "Distance = 7 m, displacement = 5 m.", why: "Distance is total path; displacement is the straight-line vector from start to finish." },
    { title: "Example 2: Average speed and velocity", steps: ["A car travels 100 m in 5 s, then 100 m back in 5 s.", "Total distance = 200 m, total time = 10 s → avg speed = 20 m/s.", "Displacement = 100 − 100 = 0 m → avg velocity = 0 m/s."], answer: "Average speed = 20 m/s, average velocity = 0 m/s.", why: "Average velocity uses displacement, which is zero when the car returns to the start." },
    { title: "Example 3: Using v = u + at", steps: ["A car starts from rest (u = 0) and accelerates at 2 m/s² for 5 s.", "v = u + at = 0 + 2 × 5."], answer: "v = 10 m/s.", why: "Use the first equation of motion when you know u, a and t and want v." },
    { title: "Example 4: Using s = ut + ½at²", steps: ["A body starts from rest and accelerates at 4 m/s² for 3 s.", "s = 0 × 3 + ½ × 4 × 3².", "s = ½ × 4 × 9 = 18 m."], answer: "s = 18 m.", why: "Use the second equation when you need displacement from u, a and t." },
    { title: "Example 5: Using v² = u² + 2as", steps: ["A car at 20 m/s brakes to rest (v = 0) with a = −5 m/s².", "0² = 20² + 2 × (−5) × s.", "0 = 400 − 10s → s = 40 m."], answer: "Stopping distance = 40 m.", why: "Use the third equation when time is not given." },
    { title: "Example 6: Velocity–time graph", steps: ["A velocity–time graph is a straight line from (0, 0) to (4, 8).", "Slope = acceleration = 8/4 = 2 m/s².", "Area under graph = ½ × 4 × 8 = 16 m."], answer: "Acceleration = 2 m/s², displacement = 16 m.", why: "Slope gives acceleration; area under v–t graph gives displacement." }
  ],
  practice: [
    { question: "Which of the following is a vector quantity?", options: ["Speed", "Distance", "Displacement", "Time"], answer: 2, diagnosis: ["Speed is a scalar.", "Distance is a scalar.", "Correct! Displacement has both magnitude and direction.", "Time is a scalar."], improveHint: "Vectors have magnitude and direction — displacement is a vector." },
    { question: "The SI unit of acceleration is:", options: ["m/s", "m/s²", "m", "s"], answer: 1, diagnosis: ["m/s is the unit of speed.", "Correct! Acceleration = velocity/time → m/s².", "m is the unit of length.", "s is the unit of time."], improveHint: "Acceleration = change in velocity / time → (m/s)/s = m/s²." },
    { question: "The slope of a velocity–time graph gives:", options: ["displacement", "speed", "acceleration", "distance"], answer: 2, diagnosis: ["Displacement is the area under the graph.", "Speed is not the slope.", "Correct! Slope of v–t graph = acceleration.", "Distance is not the slope."], improveHint: "Slope of v–t graph = change in velocity / time = acceleration." },
    { question: "A body starts from rest and moves with uniform acceleration 2 m/s² for 4 s. Its velocity is:", options: ["4 m/s", "6 m/s", "8 m/s", "16 m/s"], answer: 2, diagnosis: ["That is a × t/2.", "Check the formula v = u + at.", "Correct! v = 0 + 2 × 4 = 8 m/s.", "That is ½at²."], improveHint: "Use v = u + at with u = 0." },
    { question: "The area under a velocity–time graph gives:", options: ["acceleration", "displacement", "speed", "force"], answer: 1, diagnosis: ["Acceleration is the slope.", "Correct! Area under v–t graph = displacement.", "Speed is the magnitude of velocity.", "Force is not related to this area."], improveHint: "Area = velocity × time = displacement." },
    { question: "If a body moves in a circle and returns to its starting point, its displacement is:", options: ["equal to the circumference", "zero", "half the circumference", "undefined"], answer: 1, diagnosis: ["Circumference is the distance, not displacement.", "Correct! Displacement = final − initial = 0.", "Half circumference is not displacement.", "Displacement is defined — it is zero."], improveHint: "Displacement depends only on initial and final position." }
  ],
  revision: [
    "Distance is scalar; displacement is vector.",
    "Speed = distance/time; velocity = displacement/time.",
    "Acceleration = (v − u)/t, unit m/s².",
    "Equations of motion: v = u + at, s = ut + ½at², v² = u² + 2as.",
    "Slope of position–time graph = velocity.",
    "Slope of velocity–time graph = acceleration.",
    "Area under velocity–time graph = displacement.",
    "Average speed ≥ magnitude of average velocity."
  ]
};
