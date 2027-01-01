window.class11PhysicsCh8 = {
  chapter: "Mechanical Properties of Solids",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Mechanical Properties of Solids, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The SI unit of stress is:", options: ["joule", "newton", "pascal", "watt"], correct: 2, explanation: "Stress = force/area → N/m² = pascal (Pa)." },
      { question: "Strain is a:", options: ["vector quantity", "dimensionless quantity", "unit", "force"], correct: 1, explanation: "Strain is a ratio of lengths → dimensionless, no unit." },
      { question: "Hooke's law states that stress is proportional to:", options: ["volume", "strain", "temperature", "mass"], correct: 1, explanation: "Within elastic limit, stress ∝ strain." },
      { question: "The modulus of elasticity is defined as:", options: ["stress × strain", "stress / strain", "strain / stress", "stress + strain"], correct: 1, explanation: "Modulus = stress/strain." },
      { question: "The SI unit of Young's modulus is:", options: ["N", "N/m", "N/m²", "m"], correct: 2, explanation: "Young's modulus = stress/strain → N/m² (Pa)." }
    ],
    refreshers: [
      { title: "Stress and Strain", content: "Stress = internal restoring force per unit area = F/A. Unit: N/m² or pascal (Pa).\n• Strain = change in dimension / original dimension (dimensionless).\n• Types of stress: tensile, compressive, shearing, hydraulic.\n• Types of strain: longitudinal, shear, volumetric." },
      { title: "Hooke's Law and Modulus of Elasticity", content: "Within the elastic limit, stress ∝ strain: stress = E × strain.\n• E is the modulus of elasticity.\n• Young's modulus Y = longitudinal stress / longitudinal strain.\n• Bulk modulus B = normal stress / volumetric strain.\n• Shear modulus G = shear stress / shear strain.\n• Unit of all moduli: N/m² (Pa)." },
      { title: "Elastic Potential Energy", content: "When a wire is stretched, work done is stored as elastic potential energy.\n• Energy density u = ½ × stress × strain = ½ E (strain)².\n• Total energy U = ½ F ΔL = ½ k (ΔL)².\n• For a stretched wire: U = ½ × (Y A / L) × (ΔL)².\n• Elastic after-effect: delay in regaining original shape after removing load." }
    ]
  },
  understand: [
    { title: "Stress and Strain", content: "Stress is the internal restoring force per unit area set up inside a body when deformed: σ = F/A.\n• Unit: N/m² or Pa.\n• Longitudinal stress: force perpendicular to cross-section; can be tensile (stretching) or compressive (compressing).\n• Shear stress: force parallel to cross-section.\n• Volumetric stress: uniform pressure changing volume.\n• Strain is the fractional deformation: longitudinal strain = ΔL/L; shear strain = θ; volumetric strain = ΔV/V." },
    { title: "Hooke's Law and Young's Modulus", content: "Hooke's law: within the elastic limit, stress is directly proportional to strain.\n• Young's modulus Y = (F/A) / (ΔL/L) = FL / (A ΔL).\n• Unit: N/m² (Pa).\n• Y is a measure of stiffness: larger Y → stiffer material (steel > rubber).\n• Young's modulus applies to longitudinal (tensile/compressive) deformation of solids." },
    { title: "Bulk Modulus and Shear Modulus", content: "Bulk modulus B = − (ΔP) / (ΔV/V).\n• Negative sign shows volume decreases with pressure increase.\n• Compressibility k = 1/B.\n• Shear modulus (modulus of rigidity) G = shear stress / shear strain.\n• For solids, B and G are positive; for liquids and gases, G = 0 (they cannot sustain shear).\n• Poisson's ratio σ = lateral strain / longitudinal strain (theoretical range −1 to 0.5)." },
    { title: "Stress–Strain Curve and Elastic Hysteresis", content: "A stress–strain graph shows: proportional limit (Hooke's law holds), elastic limit (permanent deformation begins), yield point, and fracture point.\n• Within elastic limit, the body returns to original shape.\n• Beyond elastic limit, permanent (plastic) deformation occurs.\n• Elastomers (e.g. rubber) show a large elastic range and hysteresis.\n• Area under stress–strain curve = energy stored per unit volume." },
    { title: "Elastic Potential Energy and Applications", content: "Work done in stretching a wire is stored as elastic PE: U = ½ F ΔL = ½ k(ΔL)².\n• Energy density u = ½ stress × strain = ½ Y (strain)².\n• Applications: bridges and cranes use materials with high Y; rubber used where large elastic deformation is needed; beams designed to minimise bending.\n• Elastic after-effect: material regains shape slowly after removing load." }
  ],
  examples: [
    { title: "Example 1: Stress in a wire", steps: ["A force of 100 N is applied to a wire of cross-sectional area 2 × 10⁻⁶ m².", "Stress = F/A = 100 / (2 × 10⁻⁶)", "= 5 × 10⁷ N/m²."], answer: "Stress = 5 × 10⁷ Pa.", why: "Use σ = F/A." },
    { title: "Example 2: Young's modulus", steps: ["A wire of length 2 m and area 1 × 10⁻⁶ m² stretches by 1 mm under a force of 100 N.", "Y = FL / (A ΔL) = (100 × 2) / (1×10⁻⁶ × 1×10⁻³)", "= 200 / 1×10⁻⁹ = 2 × 10¹¹ N/m²."], answer: "Y = 2 × 10¹¹ Pa.", why: "Use Y = FL/(AΔL)." },
    { title: "Example 3: Bulk modulus", steps: ["A liquid's volume decreases by 0.1% when pressure increases by 2 × 10⁵ Pa.", "B = ΔP / (ΔV/V) = (2 × 10⁵) / (0.1/100)", "= 2 × 10⁵ / 10⁻³ = 2 × 10⁸ Pa."], answer: "B = 2 × 10⁸ Pa.", why: "Use B = ΔP/(ΔV/V)." },
    { title: "Example 4: Elastic potential energy", steps: ["A wire of stiffness k = 2000 N/m is stretched by 0.01 m.", "U = ½ k (ΔL)² = ½ × 2000 × (0.01)²", "= 1000 × 10⁻⁴ = 0.1 J."], answer: "U = 0.1 J.", why: "Use U = ½k(ΔL)²." },
    { title: "Example 5: Energy density", steps: ["Stress = 4 × 10⁷ Pa, strain = 2 × 10⁻³.", "u = ½ × stress × strain = ½ × 4×10⁷ × 2×10⁻³", "= 4 × 10⁴ J/m³."], answer: "Energy density = 4 × 10⁴ J/m³.", why: "Use u = ½ stress × strain." },
    { title: "Example 6: Poisson's ratio", steps: ["A wire's length increases by 0.2% and its diameter decreases by 0.05%.", "Lateral strain = 0.05/100 = 5 × 10⁻⁴; longitudinal strain = 0.2/100 = 2 × 10⁻³.", "Poisson's ratio σ = lateral strain / longitudinal strain = (5×10⁻⁴)/(2×10⁻³) = 0.25."], answer: "σ = 0.25.", why: "Use σ = lateral strain / longitudinal strain." }
  ],
  practice: [
    { question: "The SI unit of stress is:", options: ["N", "N/m", "N/m²", "J"], answer: 2, diagnosis: ["N is force.", "N/m is surface tension.", "Correct! Stress = F/A → N/m² = Pa.", "J is energy."], improveHint: "Stress = force/area → N/m²." },
    { question: "Strain is a:", options: ["vector", "dimensionless quantity", "unit", "force"], answer: 1, diagnosis: ["Strain has no direction.", "Correct! Strain = ΔL/L → dimensionless.", "It is a ratio, not a unit.", "Strain is not a force."], improveHint: "Strain is the ratio of two lengths → no unit." },
    { question: "Hooke's law holds within the:", options: ["plastic region", "elastic limit", "fracture point", "yield point"], answer: 1, diagnosis: ["Plastic region is beyond the elastic limit.", "Correct! Hooke's law holds up to the elastic limit (proportional limit).", "Fracture is the breaking point.", "Yield point is where plastic deformation begins."], improveHint: "Within elastic limit, stress ∝ strain." },
    { question: "Young's modulus is defined as:", options: ["stress × strain", "stress / strain", "strain / stress", "force × area"], answer: 1, diagnosis: ["That is not the modulus.", "Correct! Y = longitudinal stress / longitudinal strain.", "That is compliance.", "That is not the definition."], improveHint: "Modulus = stress/strain." },
    { question: "Which of the following has zero shear modulus?", options: ["steel", "copper", "water", "glass"], answer: 2, diagnosis: ["Steel has high shear modulus.", "Copper has high shear modulus.", "Correct! Liquids cannot sustain shear stress → G = 0.", "Glass is a solid with non-zero G."], improveHint: "Liquids and gases have G = 0." },
    { question: "The energy density in a stretched wire is given by:", options: ["stress × strain", "½ × stress × strain", "2 × stress × strain", "stress / strain"], answer: 1, diagnosis: ["Missing the ½ factor.", "Correct! u = ½ × stress × strain.", "Factor of 2 is wrong.", "That is the modulus."], improveHint: "u = ½ × stress × strain." }
  ],
  revision: [
    "Stress = F/A (N/m² or Pa); strain = ΔL/L (dimensionless).",
    "Hooke's law: stress ∝ strain within elastic limit.",
    "Young's modulus Y = (F/A)/(ΔL/L) = FL/(AΔL).",
    "Bulk modulus B = −ΔP/(ΔV/V); compressibility k = 1/B.",
    "Shear modulus G = shear stress / shear strain; G = 0 for fluids.",
    "Poisson's ratio σ = lateral strain / longitudinal strain (−1 to 0.5).",
    "Elastic PE: U = ½k(ΔL)²; energy density u = ½ stress × strain.",
    "Stress–strain curve: proportional limit → elastic limit → yield point → fracture."
  ]
};
