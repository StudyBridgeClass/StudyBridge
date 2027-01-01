window.class11PhysicsCh9 = {
  chapter: "Mechanical Properties of Fluids",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Mechanical Properties of Fluids, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The SI unit of pressure is:", options: ["newton", "pascal", "joule", "watt"], correct: 1, explanation: "Pressure = force/area → N/m² = pascal (Pa)." },
      { question: "The pressure at depth h in a liquid of density ρ is:", options: ["ρgh", "ρg/h", "ρh/g", "gh/ρ"], correct: 0, explanation: "Gauge pressure at depth h: P = ρgh." },
      { question: "Bernoulli's theorem is based on conservation of:", options: ["mass", "momentum", "energy", "charge"], correct: 2, explanation: "Bernoulli's equation is a statement of conservation of energy for flowing fluids." },
      { question: "The SI unit of coefficient of viscosity is:", options: ["Pa·s", "Pa/s", "N/s", "N·m"], correct: 0, explanation: "η has units Pa·s (or N·s/m²)." },
      { question: "Surface tension has the SI unit:", options: ["N/m", "N/m²", "J/m²", "N·m"], correct: 0, explanation: "Surface tension = force/length → N/m. (Equivalent to J/m² also.)" }
    ],
    refreshers: [
      { title: "Pressure in a Fluid", content: "Pressure P = F/A; unit pascal (Pa) = N/m².\n• At depth h in a liquid: P = P₀ + ρgh (absolute), ρgh is gauge pressure.\n• Pressure at the same level in a connected fluid at rest is the same (Pascal's principle for fluids).\n• Atmospheric pressure ≈ 1.013 × 10⁵ Pa." },
      { title: "Pascal's Law and Archimedes' Principle", content: "Pascal's law: pressure applied to an enclosed fluid is transmitted equally in all directions. Used in hydraulic lifts.\n• Archimedes' principle: upward buoyant force = weight of displaced fluid = ρ V g.\n• Apparent weight in fluid = actual weight − buoyant force.\n• Flotation: body floats when buoyant force = its weight (ρ_body < ρ_fluid)." },
      { title: "Continuity and Bernoulli's Equation", content: "Equation of continuity: A₁v₁ = A₂v₂ (conservation of mass for incompressible fluid).\n• Bernoulli's equation: P + ½ρv² + ρgh = constant (conservation of energy).\n• Speed increases when area decreases; pressure decreases where speed is high (Venturi effect).\n• Applies to steady, streamline, non-viscous, incompressible flow." }
    ]
  },
  understand: [
    { title: "Pressure and Pascal's Law", content: "Pressure P = F/A; unit Pa (N/m²).\n• Pressure in a fluid at rest depends on depth: P = P₀ + ρgh.\n• Pascal's law: pressure applied to an enclosed fluid is transmitted equally in all directions.\n• Hydraulic lift: F₂/A₂ = F₁/A₁ → F₂ = F₁(A₂/A₁).\n• Atmospheric pressure ≈ 1.013 × 10⁵ Pa = 1 atm." },
    { title: "Buoyancy and Archimedes' Principle", content: "Archimedes' principle: the buoyant force on a body immersed in a fluid equals the weight of the fluid displaced by it.\n• F_B = ρ_fluid × V_displaced × g.\n• Apparent weight = actual weight − buoyant force.\n• A body floats if its weight equals the buoyant force (density of body < density of fluid).\n• Applications: ships, submarines, hydrometer, hot-air balloons." },
    { title: "Continuity Equation and Bernoulli's Theorem", content: "Equation of continuity: A₁v₁ = A₂v₂ (mass conservation).\n• Bernoulli's equation: P + ½ρv² + ρgh = constant.\n• Applies to steady, non-viscous, incompressible, irrotational flow.\n• Applications: Venturi meter, aerofoil lift, atomiser, Bunsen burner.\n• Torricelli's law (efflux speed): v = √(2gh)." },
    { title: "Viscosity and Stokes' Law", content: "Viscosity is the internal friction between layers of a flowing fluid.\n• Newton's law of viscosity: F = η A (dv/dx), where η = coefficient of viscosity.\n• Unit: Pa·s (or poise; 1 poise = 0.1 Pa·s).\n• Stokes' law: viscous drag on a sphere = 6πηrv.\n• Terminal velocity: v_t = (2/9)(r²(ρ − σ)g)/η.\n• For most liquids, η decreases as temperature rises." },
    { title: "Surface Tension and Capillarity", content: "Surface tension is the force per unit length acting along the surface of a liquid: T = F/L.\n• Unit: N/m; dimension [M T⁻²].\n• Surface energy = surface tension × change in area.\n• Excess pressure inside a liquid drop: ΔP = 2T/r; inside a bubble: ΔP = 4T/r.\n• Capillary rise: h = 2T cos θ / (ρ g r).\n• Angle of contact θ determines whether the meniscus is concave or convex." }
  ],
  examples: [
    { title: "Example 1: Pressure at depth", steps: ["A tank has water to a depth of 5 m. Take ρ = 1000 kg/m³, g = 10 m/s².", "Gauge pressure P = ρgh = 1000 × 10 × 5", "= 50,000 Pa = 50 kPa."], answer: "Gauge pressure = 50 kPa.", why: "Use P = ρgh for gauge pressure at depth h." },
    { title: "Example 2: Hydraulic lift (Pascal's law)", steps: ["A hydraulic lift has piston areas 0.01 m² and 1 m². A force of 100 N is applied to the small piston.", "F₂/A₂ = F₁/A₁ → F₂ = F₁(A₂/A₁) = 100 × (1/0.01)", "= 100 × 100 = 10,000 N."], answer: "Output force = 10,000 N.", why: "Use Pascal's law: F₁/A₁ = F₂/A₂." },
    { title: "Example 3: Buoyant force", steps: ["A body of volume 0.002 m³ is completely immersed in water (ρ = 1000 kg/m³, g = 10 m/s²).", "F_B = ρ V g = 1000 × 0.002 × 10 = 20 N."], answer: "Buoyant force = 20 N.", why: "Use Archimedes' principle F_B = ρVg." },
    { title: "Example 4: Continuity equation", steps: ["Water flows through a pipe with area 0.01 m² at 2 m/s. The pipe narrows to 0.005 m².", "A₁v₁ = A₂v₂ → 0.01×2 = 0.005×v₂", "v₂ = 0.02/0.005 = 4 m/s."], answer: "Speed in narrow section = 4 m/s.", why: "Use the equation of continuity A₁v₁ = A₂v₂." },
    { title: "Example 5: Bernoulli's equation (efflux)", steps: ["A tank has water at height 5 m with a small hole near the bottom.", "Torricelli's law: v = √(2gh) = √(2×10×5) = √100"], answer: "v = 10 m/s.", why: "Use Torricelli's law v = √(2gh) for efflux speed." },
    { title: "Example 6: Capillary rise", steps: ["Water rises in a capillary tube of radius 0.5 mm. Surface tension T = 0.07 N/m, θ = 0°, ρ = 1000 kg/m³, g = 10 m/s².", "h = 2T cos θ / (ρ g r) = (2 × 0.07 × 1) / (1000 × 10 × 0.5 × 10⁻³)", "= 0.14 / 5 = 0.028 m = 2.8 cm."], answer: "Capillary rise = 2.8 cm.", why: "Use h = 2T cos θ/(ρgr)." }
  ],
  practice: [
    { question: "The SI unit of pressure is:", options: ["newton", "pascal", "joule", "watt"], answer: 1, diagnosis: ["Newton is force.", "Correct! Pressure = F/A → N/m² = Pa.", "Joule is energy.", "Watt is power."], improveHint: "Pressure = force/area → N/m² = pascal." },
    { question: "Bernoulli's theorem is a statement of conservation of:", options: ["mass", "momentum", "energy", "charge"], answer: 2, diagnosis: ["Continuity equation is mass conservation.", "Momentum conservation gives force relations.", "Correct! Bernoulli's equation is energy conservation for fluids.", "Charge conservation is unrelated."], improveHint: "Bernoulli: P + ½ρv² + ρgh = constant → energy conservation." },
    { question: "The buoyant force on a body immersed in a fluid depends on:", options: ["mass of the body", "volume of the body immersed and density of fluid", "shape of the body only", "speed of the body"], answer: 1, diagnosis: ["Mass does not enter directly.", "Correct! F_B = ρ_fluid V_displaced g.", "Shape doesn't matter for buoyancy (Archimedes' principle).", "Buoyancy is static."], improveHint: "F_B = ρ_fluid × V_displaced × g." },
    { question: "The equation of continuity is a consequence of conservation of:", options: ["energy", "mass", "momentum", "charge"], answer: 1, diagnosis: ["Bernoulli is energy conservation.", "Correct! A₁v₁ = A₂v₂ → mass conservation for incompressible flow.", "Momentum gives force equations.", "Charge conservation is unrelated."], improveHint: "A₁v₁ = A₂v₂ comes from mass conservation." },
    { question: "The excess pressure inside a soap bubble of radius r and surface tension T is:", options: ["T/r", "2T/r", "4T/r", "T/(2r)"], answer: 2, diagnosis: ["Missing factor of 4.", "That is the excess pressure inside a liquid drop.", "Correct! For a soap bubble (two surfaces), ΔP = 4T/r.", "That is wrong."], improveHint: "Soap bubble has 2 surfaces → ΔP = 4T/r; liquid drop → 2T/r." },
    { question: "The terminal velocity of a sphere falling through a viscous fluid is proportional to:", options: ["r", "r²", "1/r", "1/r²"], answer: 1, diagnosis: ["Wrong power.", "Correct! v_t = (2/9) r²(ρ − σ)g/η ∝ r².", "Inverse is wrong.", "Wrong."], improveHint: "v_t ∝ r²." }
  ],
  revision: [
    "Pressure P = F/A; unit Pa; at depth h: P = P₀ + ρgh.",
    "Pascal's law: pressure transmitted equally in enclosed fluid; hydraulic lift F₁/A₁ = F₂/A₂.",
    "Archimedes' principle: buoyant force = weight of displaced fluid = ρVg.",
    "Continuity equation: A₁v₁ = A₂v₂ (mass conservation).",
    "Bernoulli: P + ½ρv² + ρgh = constant (energy conservation); Torricelli v = √(2gh).",
    "Viscosity: F = ηA(dv/dx); Stokes' law F = 6πηrv; terminal velocity v_t = (2/9)r²(ρ−σ)g/η.",
    "Surface tension T = F/L (N/m); excess pressure: drop 2T/r, bubble 4T/r.",
    "Capillary rise: h = 2T cos θ/(ρgr)."
  ]
};
