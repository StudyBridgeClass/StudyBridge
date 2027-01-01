window.class11PhysicsCh5 = {
  chapter: "Work, Energy and Power",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Work, Energy and Power, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The SI unit of work is:", options: ["newton", "joule", "watt", "pascal"], correct: 1, explanation: "Joule (J) is the SI unit of work and energy; 1 J = 1 N·m." },
      { question: "Work done is zero when the force is:", options: ["parallel to displacement", "antiparallel to displacement", "perpendicular to displacement", "along the motion"], correct: 2, explanation: "W = F·s cos θ; if θ = 90°, cos 90° = 0 → W = 0." },
      { question: "The rate of doing work is called:", options: ["energy", "power", "momentum", "impulse"], correct: 1, explanation: "Power = work/time." },
      { question: "The SI unit of power is:", options: ["joule", "newton", "watt", "pascal"], correct: 2, explanation: "Watt (W) = 1 J/s." },
      { question: "The work-energy theorem states that work done by the net force equals:", options: ["change in momentum", "change in kinetic energy", "change in potential energy", "impulse"], correct: 1, explanation: "W_net = ΔK = K_f − K_i." }
    ],
    refreshers: [
      { title: "Work Done by a Force", content: "Work = force × displacement × cos θ, where θ is the angle between force and displacement.\n• W = F·s cos θ = F⃗·s⃗ (dot product).\n• Unit: joule (J); 1 J = 1 N·m.\n• Work is positive if θ < 90°, negative if θ > 90°, zero if θ = 90°.\n• Work is a scalar quantity." },
      { title: "Kinetic and Potential Energy", content: "Kinetic energy: KE = ½mv² — energy due to motion.\n• Potential energy (gravitational): PE = mgh — energy due to position.\n• Work-energy theorem: W_net = ΔKE = KE_f − KE_i.\n• Both are scalars and measured in joules." },
      { title: "Power and Efficiency", content: "Power = rate of doing work = W/t.\n• SI unit: watt (W); 1 W = 1 J/s.\n• Power = F·v (instantaneous).\n• 1 horsepower ≈ 746 W.\n• Energy is conserved: energy can neither be created nor destroyed, only converted from one form to another." }
    ]
  },
  understand: [
    { title: "Work Done by a Constant Force", content: "Work done by a constant force F acting on a body that undergoes displacement s is W = F·s cos θ.\n• θ is the angle between F and s.\n• W = 0 if θ = 90° (e.g. centripetal force in circular motion).\n• W is negative if θ > 90° (e.g. friction opposes motion).\n• Unit: joule; dimension: [M L² T⁻²]." },
    { title: "Work-Energy Theorem", content: "The net work done by all forces acting on a body equals the change in its kinetic energy: W_net = K_f − K_i = ½mv² − ½mu².\n• It connects work (force × displacement) with energy (½mv²).\n• Valid for constant and variable forces.\n• If W_net > 0, KE increases; if W_net < 0, KE decreases." },
    { title: "Conservative and Non-Conservative Forces", content: "A conservative force does work independent of the path taken — it depends only on initial and final positions.\n• Examples: gravity, spring force, electrostatic force.\n• For conservative forces, a potential energy function can be defined: W = −ΔU.\n• Non-conservative forces (friction, air resistance) depend on the path.\n• Mechanical energy (KE + PE) is conserved only when conservative forces act." },
    { title: "Conservation of Mechanical Energy", content: "If only conservative forces do work on a system, total mechanical energy (KE + PE) remains constant.\n• E = KE + PE = constant.\n• Example: a freely falling body — PE decreases by mgh while KE increases by mgh.\n• At any point: ½mv² + mgh = constant.\n• This is a direct consequence of the work-energy theorem for conservative forces." },
    { title: "Power and Collisions", content: "Power is the rate of doing work: P = dW/dt.\n• Average power: P = W/t; instantaneous: P = F·v.\n• SI unit: watt (W); 1 kW = 1000 W.\n• Collisions: in an elastic collision, both momentum and kinetic energy are conserved.\n• In an inelastic collision, momentum is conserved but KE is not.\n• In a perfectly inelastic collision, bodies stick together and move with common velocity." }
  ],
  examples: [
    { title: "Example 1: Work done by a force at an angle", steps: ["A force of 50 N acts at 60° to the horizontal, moving a body 10 m horizontally.", "W = F·s cos θ = 50 × 10 × cos 60°", "= 500 × 0.5 = 250 J."], answer: "Work = 250 J.", why: "Use W = Fs cos θ." },
    { title: "Example 2: Work-energy theorem", steps: ["A 2 kg body moving at 4 m/s is accelerated to 8 m/s.", "K_i = ½ × 2 × 4² = 16 J; K_f = ½ × 2 × 8² = 64 J.", "W_net = K_f − K_i = 64 − 16 = 48 J."], answer: "Work done = 48 J.", why: "Net work = change in kinetic energy." },
    { title: "Example 3: Potential energy and conservation", steps: ["A 5 kg body is dropped from height 20 m. g = 10 m/s².", "Initial PE = mgh = 5 × 10 × 20 = 1000 J; initial KE = 0.", "At ground: PE = 0, so KE = 1000 J.", "v = √(2gh) = √(2×10×20) = 20 m/s."], answer: "Speed at ground = 20 m/s.", why: "Total mechanical energy is conserved: mgh = ½mv²." },
    { title: "Example 4: Power of a machine", steps: ["A machine does 6000 J of work in 20 s.", "P = W/t = 6000/20."], answer: "Power = 300 W.", why: "Use P = W/t." },
    { title: "Example 5: Elastic collision (equal masses)", steps: ["A 1 kg ball moving at 6 m/s hits a stationary 1 kg ball elastically.", "For equal masses in 1-D elastic collision, velocities are exchanged.", "After collision: first ball stops (v₁ = 0), second moves at 6 m/s."], answer: "First ball stops; second moves at 6 m/s.", why: "In a 1-D elastic collision between equal masses, velocities swap." },
    { title: "Example 6: Power from force and velocity", steps: ["A car engine applies 2000 N force at a speed of 15 m/s.", "P = F·v = 2000 × 15."], answer: "Power = 30,000 W = 30 kW.", why: "Instantaneous power P = Fv when F is along v." }
  ],
  practice: [
    { question: "Work done is zero when the angle between force and displacement is:", options: ["0°", "45°", "90°", "180°"], answer: 2, diagnosis: ["At 0°, work is maximum positive.", "At 45°, work is positive.", "Correct! W = Fs cos 90° = 0.", "At 180°, work is maximum negative."], improveHint: "W = Fs cos θ; cos 90° = 0." },
    { question: "The SI unit of power is:", options: ["joule", "newton", "watt", "pascal"], answer: 2, diagnosis: ["Joule is the unit of work/energy.", "Newton is the unit of force.", "Correct! Watt (W) = J/s.", "Pascal is the unit of pressure."], improveHint: "Power = work/time → J/s = watt." },
    { question: "The work-energy theorem states that net work done equals:", options: ["change in momentum", "change in kinetic energy", "change in potential energy", "change in power"], answer: 1, diagnosis: ["That relates to impulse.", "Correct! W_net = ΔKE.", "That holds only for conservative forces.", "Power is the rate of work."], improveHint: "W_net = K_f − K_i." },
    { question: "In a perfectly elastic collision:", options: ["only momentum is conserved", "only kinetic energy is conserved", "both momentum and kinetic energy are conserved", "neither is conserved"], answer: 2, diagnosis: ["That is inelastic.", "Inelastic conserves momentum, not KE.", "Correct! Both momentum and KE are conserved in elastic collisions.", "At least momentum is always conserved."], improveHint: "Elastic: KE conserved; inelastic: KE not conserved; momentum always conserved." },
    { question: "A 2 kg body moving at 5 m/s has kinetic energy:", options: ["5 J", "10 J", "25 J", "50 J"], answer: 2, diagnosis: ["That is ½mv.", "That is mv.", "Correct! KE = ½ × 2 × 25 = 25 J.", "That is mv²."], improveHint: "KE = ½mv²." },
    { question: "If the momentum of a body is doubled, its kinetic energy becomes:", options: ["2 times", "4 times", "8 times", "unchanged"], answer: 1, diagnosis: ["KE is proportional to p².", "Correct! KE = p²/(2m), so doubling p makes KE 4×.", "That would be for tripling.", "KE depends on v²."], improveHint: "KE = p²/(2m)." }
  ],
  revision: [
    "Work W = F·s cos θ = F⃗·s⃗; unit J.",
    "Work-energy theorem: W_net = ΔKE = ½mv² − ½mu².",
    "KE = ½mv²; gravitational PE = mgh.",
    "Conservative forces: gravity, spring; work independent of path.",
    "Conservation of mechanical energy: KE + PE = constant.",
    "Power P = W/t = F·v; SI unit watt (W).",
    "Elastic collision: momentum and KE conserved.",
    "Inelastic collision: momentum conserved, KE not conserved."
  ]
};
