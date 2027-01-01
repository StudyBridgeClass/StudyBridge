window.class11PhysicsCh6 = {
  chapter: "System of Particles and Rotational Motion",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting System of Particles and Rotational Motion, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The centre of mass of a uniform rod lies at:", options: ["one end", "its midpoint", "quarter length", "outside the rod"], correct: 1, explanation: "For a uniform rod, the centre of mass is at its geometric midpoint." },
      { question: "The SI unit of torque is:", options: ["newton", "newton-metre", "joule", "watt"], correct: 1, explanation: "Torque = force × perpendicular distance, so unit is N·m." },
      { question: "Moment of inertia depends on:", options: ["mass only", "distribution of mass about the axis", "speed", "force"], correct: 1, explanation: "I = Σmᵢrᵢ² depends on both mass and how it is distributed relative to the axis." },
      { question: "Angular momentum L is given by:", options: ["Iω", "Iα", "½Iω²", "Fr"], correct: 0, explanation: "Angular momentum L = Iω for a rigid body about a fixed axis." },
      { question: "The law of conservation of angular momentum states that L is constant when:", options: ["external torque = 0", "net force = 0", "moment of inertia = 0", "angular velocity = 0"], correct: 0, explanation: "If net external torque is zero, angular momentum is conserved." }
    ],
    refreshers: [
      { title: "Centre of Mass", content: "The centre of mass is the point where the entire mass of a system can be considered concentrated.\n• For two particles: X = (m₁x₁ + m₂x₂)/(m₁ + m₂).\n• For a uniform symmetric body, it lies at the geometric centre.\n• Motion of centre of mass: F_ext = M a_cm." },
      { title: "Torque and Couple", content: "Torque (moment of force) about an axis: τ = r × F = rF sin θ.\n• Unit: N·m; vector, direction given by right-hand rule.\n• A couple consists of two equal and opposite forces with different lines of action.\n• Torque of a couple = force × perpendicular distance between the forces." },
      { title: "Moment of Inertia", content: "Moment of inertia is the rotational analogue of mass: I = Σmᵢrᵢ².\n• Depends on mass and its distribution about the axis.\n• Unit: kg·m².\n• Standard results: ring (MR²), disc (½MR²), solid sphere (2/5 MR²), rod about centre (ML²/12)." }
    ]
  },
  understand: [
    { title: "Centre of Mass", content: "The centre of mass (CM) is the point where the total mass of a system may be assumed to be concentrated.\n• For two masses m₁ at x₁ and m₂ at x₂: X_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂).\n• The CM moves as if all external forces act on the total mass: F_ext = M a_cm.\n• Internal forces do not affect the motion of the CM.\n• For a uniform symmetric body, CM is at the geometric centre." },
    { title: "Torque and Angular Momentum", content: "Torque is the rotational analogue of force: τ = r × F = rF sin θ.\n• Unit: N·m; direction from right-hand rule.\n• Angular momentum of a particle: L = r × p = mvr sin θ.\n• For a rigid body about a fixed axis: L = Iω.\n• Relation: τ = dL/dt (rotational analogue of F = dp/dt)." },
    { title: "Moment of Inertia and Radius of Gyration", content: "Moment of inertia I = Σmᵢrᵢ² measures resistance to rotational change.\n• Unit: kg·m².\n• Radius of gyration k: I = Mk², where M is total mass.\n• Parallel axis theorem: I = I_cm + Md².\n• Perpendicular axis theorem (plane lamina): I_z = I_x + I_y.\n• Standard: ring MR², disc ½MR², solid sphere (2/5)MR², hollow sphere (2/3)MR², rod about centre ML²/12." },
    { title: "Rotational Motion and Equations", content: "For a rigid body rotating about a fixed axis with constant angular acceleration α:\n• ω = ω₀ + αt\n• θ = ω₀t + ½αt²\n• ω² = ω₀² + 2αθ\n• Rotational KE = ½Iω².\n• Work done by torque: W = τθ; power P = τω." },
    { title: "Conservation of Angular Momentum", content: "If the net external torque on a system is zero, its total angular momentum remains constant: I₁ω₁ = I₂ω₂.\n• Example: an ice skater pulls arms in → I decreases → ω increases.\n• Example: a planet moves faster near the Sun (smaller r → larger v).\n• This is the rotational analogue of conservation of linear momentum." }
  ],
  examples: [
    { title: "Example 1: Centre of mass of two particles", steps: ["m₁ = 2 kg at x = 0, m₂ = 3 kg at x = 5 m.", "X_cm = (2×0 + 3×5)/(2+3)", "= 15/5 = 3 m."], answer: "Centre of mass is at x = 3 m.", why: "Use X_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂)." },
    { title: "Example 2: Torque about a point", steps: ["A force of 20 N acts at 0.5 m from the pivot, perpendicular to the arm.", "τ = r F sin θ = 0.5 × 20 × sin 90°", "= 10 N·m."], answer: "Torque = 10 N·m.", why: "Use τ = rF sin θ; for perpendicular force sin θ = 1." },
    { title: "Example 3: Moment of inertia of a disc", steps: ["A uniform disc of mass 2 kg and radius 0.5 m rotates about its central axis.", "I = ½MR² = ½ × 2 × (0.5)²", "= 1 × 0.25 = 0.25 kg·m²."], answer: "I = 0.25 kg·m².", why: "For a disc about its central axis, I = ½MR²." },
    { title: "Example 4: Angular momentum of a rigid body", steps: ["A wheel with I = 0.4 kg·m² rotates at ω = 10 rad/s.", "L = Iω = 0.4 × 10."], answer: "L = 4 kg·m²/s.", why: "Use L = Iω for rotation about a fixed axis." },
    { title: "Example 5: Conservation of angular momentum (skater)", steps: ["Initial I₁ = 6 kg·m², ω₁ = 2 rad/s. Skater pulls arms in → I₂ = 2 kg·m².", "I₁ω₁ = I₂ω₂ → 6×2 = 2×ω₂", "ω₂ = 12/2 = 6 rad/s."], answer: "New angular velocity = 6 rad/s.", why: "When no external torque acts, Iω is constant." },
    { title: "Example 6: Rotational kinetic energy", steps: ["A flywheel with I = 2 kg·m² rotates at ω = 5 rad/s.", "KE_rot = ½Iω² = ½ × 2 × 25", "= 25 J."], answer: "Rotational KE = 25 J.", why: "Use KE_rot = ½Iω²." }
  ],
  practice: [
    { question: "The centre of mass of a uniform circular ring lies:", options: ["on the ring", "at its centre", "outside the ring", "at the edge"], answer: 1, diagnosis: ["The mass is distributed around the ring, not on it.", "Correct! By symmetry, the CM of a uniform ring is at its centre.", "The CM lies inside the body.", "That is not a single point of balance."], improveHint: "For a uniform symmetric body, the CM lies at the geometric centre." },
    { question: "Torque is the rotational analogue of:", options: ["mass", "force", "velocity", "momentum"], answer: 1, diagnosis: ["Mass is the analogue of moment of inertia.", "Correct! Torque is the rotational analogue of force.", "Angular velocity is the analogue of velocity.", "Angular momentum is the analogue of momentum."], improveHint: "τ = r × F, just as F is the linear force." },
    { question: "The moment of inertia of a solid sphere of mass M and radius R about its diameter is:", options: ["(1/2)MR²", "(2/5)MR²", "(2/3)MR²", "MR²"], answer: 1, diagnosis: ["½MR² is for a disc.", "Correct! I = (2/5)MR² for a solid sphere about a diameter.", "(2/3)MR² is for a hollow sphere.", "MR² is for a ring."], improveHint: "Solid sphere: 2/5 MR²; hollow sphere: 2/3 MR²." },
    { question: "If the net external torque on a system is zero, which quantity is conserved?", options: ["linear momentum", "angular momentum", "kinetic energy", "moment of inertia"], answer: 1, diagnosis: ["Linear momentum needs zero net force.", "Correct! Zero net torque → angular momentum conserved.", "Energy conservation needs no dissipative forces.", "Moment of inertia can still change (e.g. skater)."], improveHint: "τ_net = 0 → dL/dt = 0 → L is constant." },
    { question: "The radius of gyration k is related to moment of inertia by:", options: ["I = Mk", "I = Mk²", "I = M/k", "I = Mk³"], answer: 1, diagnosis: ["That is missing the square.", "Correct! I = Mk², where M is total mass.", "That is inverse.", "Wrong power."], improveHint: "k = √(I/M), so I = Mk²." },
    { question: "A wheel rotates at 10 rad/s with I = 0.5 kg·m². Its rotational KE is:", options: ["5 J", "25 J", "50 J", "100 J"], answer: 1, diagnosis: ["That is Iω/2.", "Correct! KE = ½Iω² = ½ × 0.5 × 100 = 25 J.", "That is Iω².", "That is 2Iω."], improveHint: "Rotational KE = ½Iω²." }
  ],
  revision: [
    "Centre of mass: X_cm = Σmᵢxᵢ / Σmᵢ; F_ext = M a_cm.",
    "Torque τ = rF sin θ = r × F; unit N·m.",
    "Angular momentum L = Iω = r × p; τ = dL/dt.",
    "Moment of inertia I = Σmᵢrᵢ²; I = Mk² (radius of gyration).",
    "Standard I: ring MR², disc ½MR², solid sphere 2/5 MR², hollow sphere 2/3 MR², rod about centre ML²/12.",
    "Parallel axis theorem: I = I_cm + Md².",
    "Rotational KE = ½Iω²; work by torque W = τθ; power P = τω.",
    "Conservation of L: if τ_ext = 0, I₁ω₁ = I₂ω₂."
  ]
};
