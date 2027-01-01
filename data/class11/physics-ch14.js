window.class11PhysicsCh14 = {
  chapter: "Waves",
  tagline: "Class 11 Physics — build the base right from zero",
  startFromZero: {
    intro: "Before starting Waves, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "Wave speed is related to frequency and wavelength by:", options: ["v = f/λ", "v = fλ", "v = λ/f", "v = f²λ"], correct: 1, explanation: "Wave speed v = frequency × wavelength = fλ." },
      { question: "Sound waves in air are:", options: ["transverse waves", "longitudinal waves", "electromagnetic waves", "standing waves"], correct: 1, explanation: "Sound in air is a longitudinal wave (compressions and rarefactions)." },
      { question: "The SI unit of frequency is:", options: ["second", "hertz", "metre", "watt"], correct: 1, explanation: "Hertz (Hz) is the unit of frequency." },
      { question: "The phenomenon of beats occurs due to:", options: ["reflection", "superposition of two close frequencies", "refraction", "diffraction"], correct: 1, explanation: "Beats arise from interference of two waves of slightly different frequencies." },
      { question: "The speed of sound in air at room temperature is approximately:", options: ["3 × 10⁸ m/s", "340 m/s", "1500 m/s", "30 m/s"], correct: 1, explanation: "Sound travels at ≈ 340 m/s in air at room temperature (light is 3×10⁸ m/s)." }
    ],
    refreshers: [
      { title: "Wave Basics", content: "A wave is a disturbance that transfers energy without transferring matter.\n• Wave speed: v = fλ, where f = frequency (Hz), λ = wavelength (m).\n• Transverse waves: particles oscillate perpendicular to wave direction (e.g. light, waves on a string).\n• Longitudinal waves: particles oscillate along wave direction (e.g. sound in air).\n• Time period T = 1/f; angular frequency ω = 2πf = 2π/T." },
      { title: "Speed of Sound and Its Factors", content: "Speed of sound in a medium depends on its elasticity and density: v = √(E/ρ).\n• In air: v ≈ 340 m/s at room temperature; increases with temperature.\n• In solids: faster than in liquids; in gases: slowest.\n• Speed of sound is independent of pressure (at constant T) and nearly independent of frequency.\n• In gases: v = √(γRT/M), where γ = C_p/C_v, M = molar mass." },
      { title: "Superposition, Beats and Standing Waves", content: "Principle of superposition: when two or more waves overlap, the resultant displacement is the sum of their individual displacements.\n• Beats: two waves of close frequencies f₁ and f₂ produce beats with frequency f_beat = |f₁ − f₂|.\n• Standing waves form when two waves of the same frequency and amplitude travel in opposite directions.\n• Nodes: points of zero displacement; antinodes: points of maximum displacement.\n• For a string fixed at both ends: f_n = nv/(2L), n = 1, 2, 3, …" }
    ]
  },
  understand: [
    { title: "Wave Motion and Wave Speed", content: "A wave transfers energy through a medium without net movement of matter.\n• Wave speed v = fλ = ω/k, where k = 2π/λ is the wave number.\n• Transverse: oscillation ⊥ direction of propagation.\n• Longitudinal: oscillation ∥ direction of propagation.\n• Sound in air is longitudinal; waves on a string are transverse.\n• Time period T = 1/f; angular frequency ω = 2πf." },
    { title: "Speed of Sound in Different Media", content: "For a solid: v = √(Y/ρ) (longitudinal waves).\n• In fluids: v = √(B/ρ), where B = bulk modulus.\n• In gases: v = √(γP/ρ) = √(γRT/M).\n• Speed increases with temperature: v ∝ √T.\n• Speed is independent of pressure at constant temperature.\n• Typical speeds: air ≈ 340 m/s, water ≈ 1500 m/s, steel ≈ 5000 m/s." },
    { title: "Superposition Principle and Interference", content: "Principle of superposition: the resultant displacement at any point is the vector sum of the displacements due to individual waves.\n• Constructive interference: waves in phase → amplitude adds (max intensity).\n• Destructive interference: waves out of phase → amplitude subtracts (min intensity).\n• Beats: interference of two close frequencies — beat frequency = |f₁ − f₂|.\n• Beats are used for tuning musical instruments." },
    { title: "Standing Waves and Harmonics", content: "Standing waves are formed by superposition of two identical waves travelling in opposite directions.\n• Nodes: points of zero amplitude; antinodes: points of maximum amplitude.\n• String fixed at both ends: f_n = nv/(2L), n = 1, 2, 3, …; fundamental f₁ = v/(2L).\n• Organ pipe open at both ends: f_n = nv/(2L), n = 1, 2, 3, …\n• Organ pipe closed at one end: f_n = (2n−1)v/(4L), only odd harmonics.\n• Standing waves carry no net energy." },
    { title: "Doppler Effect", content: "The Doppler effect is the apparent change in frequency of a wave due to relative motion between source and observer.\n• Source moving towards observer: apparent frequency increases.\n• Source moving away: apparent frequency decreases.\n• General formula: f' = f (v ± v_o)/(v ∓ v_s), where v_o = observer speed, v_s = source speed.\n• Applications: radar speed guns, Doppler ultrasound, astronomy (redshift/blueshift)." }
  ],
  examples: [
    { title: "Example 1: Wave speed from frequency and wavelength", steps: ["A wave has frequency 500 Hz and wavelength 0.68 m. Find its speed.", "v = fλ = 500 × 0.68"], answer: "v = 340 m/s.", why: "Use v = fλ." },
    { title: "Example 2: Speed of sound using temperature", steps: ["Find the speed of sound in air at 27 °C. Take v₀ = 331 m/s at 0 °C.", "v_T = v₀√(T/273) = 331 × √(300/273)", "≈ 331 × 1.048 ≈ 347 m/s."], answer: "v ≈ 347 m/s.", why: "Use v ∝ √T; convert °C to kelvin." },
    { title: "Example 3: Beat frequency", steps: ["Two tuning forks have frequencies 256 Hz and 260 Hz. Find the beat frequency.", "f_beat = |f₁ − f₂| = |260 − 256| = 4 Hz."], answer: "Beat frequency = 4 Hz.", why: "Beat frequency = difference of the two frequencies." },
    { title: "Example 4: Fundamental frequency of a stretched string", steps: ["A string of length 1 m has wave speed 200 m/s. Find its fundamental frequency.", "f₁ = v/(2L) = 200/(2×1) = 100 Hz."], answer: "f₁ = 100 Hz.", why: "For a string fixed at both ends, f₁ = v/(2L)." },
    { title: "Example 5: Standing wave harmonic", steps: ["For a string with fundamental frequency 100 Hz, what is the frequency of the 3rd harmonic?", "f₃ = 3 f₁ = 3 × 100 = 300 Hz."], answer: "f₃ = 300 Hz.", why: "f_n = n f₁; for the 3rd harmonic, n = 3." },
    { title: "Example 6: Doppler effect — moving source", steps: ["A source of frequency 500 Hz approaches a stationary observer at 34 m/s. Speed of sound = 340 m/s.", "f' = f × v/(v − v_s) = 500 × 340/(340 − 34)", "= 500 × 340/306 ≈ 555.6 Hz."], answer: "f' ≈ 556 Hz.", why: "Use f' = f·v/(v − v_s) for an approaching source." }
  ],
  practice: [
    { question: "The wave speed formula is:", options: ["v = f/λ", "v = fλ", "v = λ/f", "v = f²λ"], answer: 1, diagnosis: ["Inverted.", "Correct! v = fλ.", "Wrong.", "Wrong power."], improveHint: "Wave speed = frequency × wavelength." },
    { question: "Sound waves in air are:", options: ["transverse", "longitudinal", "electromagnetic", "standing"], answer: 1, diagnosis: ["Sound in air cannot be transverse.", "Correct! Sound in air is longitudinal.", "Sound is not electromagnetic.", "Standing waves are a special pattern, not the basic nature."], improveHint: "Sound in air = longitudinal (compressions/rarefactions)." },
    { question: "Beat frequency is given by:", options: ["f₁ + f₂", "|f₁ − f₂|", "f₁f₂", "√(f₁f₂)"], answer: 1, diagnosis: ["Sum is not beat frequency.", "Correct! f_beat = |f₁ − f₂|.", "Product is wrong.", "Geometric mean is wrong."], improveHint: "Beats = |f₁ − f₂|." },
    { question: "The frequency of the fundamental mode of a stretched string of length L fixed at both ends is:", options: ["v/(2L)", "v/L", "v/(4L)", "2v/L"], answer: 0, diagnosis: ["Correct! f₁ = v/(2L).", "That's the first overtone.", "That's for a pipe closed at one end.", "Wrong."], improveHint: "Fundamental: half a wavelength fits in L → f₁ = v/(2L)." },
    { question: "In a closed organ pipe, the harmonics present are:", options: ["all harmonics", "only even harmonics", "only odd harmonics", "only multiples of 3"], answer: 2, diagnosis: ["Closed pipes do not produce all harmonics.", "Even harmonics are absent.", "Correct! Only odd harmonics: f_n = (2n−1)v/(4L).", "Wrong."], improveHint: "Closed pipe: only odd harmonics." },
    { question: "In the Doppler effect, if the source moves towards a stationary observer, the apparent frequency:", options: ["decreases", "increases", "remains same", "becomes zero"], answer: 1, diagnosis: ["Decrease happens when moving away.", "Correct! Approaching source → higher apparent frequency.", "It changes due to relative motion.", "Not zero."], improveHint: "Approaching source → wavelength compressed → higher frequency." }
  ],
  revision: [
    "Wave speed v = fλ = ω/k; T = 1/f; ω = 2πf.",
    "Transverse: oscillation ⊥ propagation; longitudinal: ∥ propagation.",
    "Speed of sound: solid v = √(Y/ρ); fluid v = √(B/ρ); gas v = √(γRT/M).",
    "v ∝ √T; speed of sound ≈ 340 m/s in air at room temperature.",
    "Superposition: displacements add; constructive/destructive interference.",
    "Beats: f_beat = |f₁ − f₂| (two close frequencies).",
    "Standing waves: nodes and antinodes; string f_n = nv/(2L); open pipe f_n = nv/(2L); closed pipe f_n = (2n−1)v/(4L).",
    "Doppler: f' = f(v ± v_o)/(v ∓ v_s); approaching source/observer → higher f'."
  ]
};
