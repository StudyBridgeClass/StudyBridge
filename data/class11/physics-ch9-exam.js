window.class11PhysicsCh9Exam = {
  disclaimer: "Original exam-style practice based on CBSE Class 11 Physics pattern. Not official CBSE papers.",
  mcqs: [
    { question: "A tank contains water to a depth of 10 m. The gauge pressure at the bottom (ρ = 1000, g = 10) is:", options: ["10⁴ Pa", "10⁵ Pa", "10⁶ Pa", "10³ Pa"], correct: 1, explanation: "P = ρgh = 1000×10×10 = 10⁵ Pa." },
    { question: "A hydraulic lift has small piston area 0.02 m² and large piston area 0.5 m². Force on small piston is 200 N. Force on large piston is:", options: ["2000 N", "4000 N", "5000 N", "1000 N"], correct: 2, explanation: "F₂ = F₁(A₂/A₁) = 200×(0.5/0.02) = 200×25 = 5000 N." },
    { question: "A body floats in water with 3/4 of its volume submerged. Its density (g/cm³) is:", options: ["0.25", "0.5", "0.75", "1.0"], correct: 2, explanation: "For floating, ρ_body/ρ_water = V_submerged/V_total = 3/4 = 0.75." },
    { question: "Water flows through a horizontal pipe with area 2×10⁻² m² at 1 m/s. At a constriction of area 5×10⁻³ m², speed is:", options: ["2 m/s", "4 m/s", "0.25 m/s", "8 m/s"], correct: 1, explanation: "A₁v₁ = A₂v₂ → v₂ = (2×10⁻²×1)/(5×10⁻³) = 4 m/s." },
    { question: "The excess pressure inside a soap bubble of radius 2 cm (T = 0.05 N/m) is:", options: ["5 Pa", "10 Pa", "2.5 Pa", "20 Pa"], correct: 1, explanation: "ΔP = 4T/r = 4×0.05/0.02 = 0.2/0.02 = 10 Pa." },
    { question: "Surface tension has the same unit as:", options: ["force", "energy per unit area", "pressure", "power"], correct: 1, explanation: "Surface tension = N/m = J/m² = energy per unit area." },
    { question: "The coefficient of viscosity of a liquid generally ____ with increase in temperature.", options: ["increases", "decreases", "remains constant", "becomes zero"], correct: 1, explanation: "For most liquids, viscosity decreases as temperature rises because intermolecular forces weaken." },
    
    { question: "In a streamline flow, speed is largest where:", options: ["area of cross-section is smallest", "area of cross-section is largest", "pressure is highest", "viscosity is highest"], correct: 0, explanation: "By continuity A₁v₁ = A₂v₂, smaller area → larger speed." }
  ],
  assertionReason: [
    { assertion: "Pressure at the same level in a liquid at rest is the same.", reason: "Pressure in a static fluid depends only on depth.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "For a static fluid, P = P₀ + ρgh depends only on depth, so points at the same depth have equal pressure." },
    { assertion: "A body floats in a liquid if its weight is equal to the buoyant force.", reason: "For floating equilibrium, net force on the body is zero.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Equilibrium requires net force = 0 → buoyant force = weight." },
    { assertion: "Bernoulli's equation does not apply to viscous fluids.", reason: "Viscosity dissipates energy, violating energy conservation in the form used in Bernoulli's equation.", options: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], correct: 0, explanation: "Bernoulli assumes no viscous dissipation; viscosity converts mechanical energy into heat." }
  ],
  shortAnswers: [
    { question: "State Pascal's law.", answer: "Pressure applied to an enclosed fluid is transmitted equally in all directions and undiminished to every part of the fluid and the walls of the container." },
    { question: "State Archimedes' principle.", answer: "When a body is wholly or partially immersed in a fluid at rest, it experiences an upward buoyant force equal to the weight of the fluid displaced by it." },
    { question: "Define surface tension and give its SI unit.", answer: "Surface tension is the tangential force per unit length acting along the free surface of a liquid. T = F/L; SI unit: N/m." }
  ],
  longAnswers: [
    { question: "Derive Bernoulli's equation from the principle of conservation of energy.", answer: "Consider a tube of varying cross-section carrying an incompressible, non-viscous fluid in streamline flow. In a small time, work done by pressure at end 1 is P₁A₁v₁Δt and at end 2 is −P₂A₂v₂Δt. By continuity, A₁v₁ = A₂v₂ = Av, so net work W = (P₁ − P₂) A v Δt.\nChange in KE = ½ρ A v Δt (v₂² − v₁²); change in PE = ρ A v Δt g(h₂ − h₁).\nBy work–energy theorem: (P₁ − P₂) = ½ρ(v₂² − v₁²) + ρg(h₂ − h₁).\nRearranging: P₁ + ½ρv₁² + ρgh₁ = P₂ + ½ρv₂² + ρgh₂ → P + ½ρv² + ρgh = constant.", markingPoints: ["Uses continuity to equate volumes", "Work done by pressure difference", "Applies work-energy theorem", "Rearranges to P + ½ρv² + ρgh = constant"] },
    { question: "Explain Stokes' law and derive the expression for terminal velocity of a sphere falling through a viscous fluid.", answer: "Stokes' law: viscous drag on a sphere of radius r moving with velocity v through a fluid of viscosity η is F = 6πηrv.\nFor a sphere of density ρ falling in a fluid of density σ: effective weight = (4/3)πr³(ρ − σ)g, acting downward; viscous drag 6πηrv and buoyancy act upward. At terminal velocity v_t, net force = 0: (4/3)πr³(ρ − σ)g = 6πηr v_t → v_t = (2/9) r²(ρ − σ) g / η.", markingPoints: ["States Stokes' law", "Lists forces: weight, buoyancy, drag", "Sets net force zero at terminal velocity", "Derives v_t = (2/9)r²(ρ−σ)g/η"] }
  ]
};




