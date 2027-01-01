window.class11ChemistryCh2 = {
  chapter: "Structure of Atom",
  tagline: "Class 11 Chemistry — build the base right from zero",
  startFromZero: {
    intro: "Before starting Structure of Atom, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "Which subatomic particle is negatively charged?", options: ["proton", "neutron", "electron", "positron"], correct: 2, explanation: "Electrons carry a negative charge (−1.602 × 10⁻¹⁹ C)." },
      { question: "The atomic number of an element equals the number of:", options: ["neutrons", "protons", "protons + neutrons", "electrons + neutrons"], correct: 1, explanation: "Atomic number Z = number of protons in the nucleus." },
      { question: "Isotopes of an element have the same:", options: ["mass number", "atomic number", "number of neutrons", "mass"], correct: 1, explanation: "Isotopes have the same atomic number (protons) but different mass numbers (neutrons)." },
      { question: "The maximum number of electrons in a shell with principal quantum number n is:", options: ["n", "2n", "2n²", "n²"], correct: 2, explanation: "Maximum electrons in shell n = 2n²." },
      { question: "The energy of an electron in a hydrogen atom depends on:", options: ["n only", "l only", "n and l", "m only"], correct: 0, explanation: "For hydrogen (one electron), energy depends only on principal quantum number n." }
    ],
    refreshers: [
      { title: "Subatomic Particles and Atomic Models", content: "Atom consists of protons (+), neutrons (0) in the nucleus and electrons (−) around it.\n• Atomic number Z = number of protons; mass number A = protons + neutrons.\n• Thomson model: plum pudding; Rutherford model: nuclear model (from α-scattering).\n• Bohr model: electrons revolve in fixed orbits with quantised angular momentum.\n• Limitations of Bohr: fails for multi-electron atoms, fine structure, Zeeman/Stark effects." },
      { title: "Quantum Numbers", content: "Four quantum numbers describe an electron in an atom:\n• Principal n = 1, 2, 3, … (shell size and energy).\n• Azimuthal l = 0, 1, …, n−1 (subshell: s, p, d, f).\n• Magnetic m_l = −l, …, +l (orientation in space).\n• Spin m_s = +½ or −½ (spin direction).\n• Pauli exclusion: no two electrons can have the same set of all four quantum numbers." },
      { title: "Electronic Configuration Rules", content: "Aufbau principle: electrons fill orbitals in increasing order of energy (1s < 2s < 2p < 3s < 3p < 4s < 3d …).\n• Pauli exclusion principle: max 2 electrons per orbital, with opposite spins.\n• Hund's rule: orbitals of equal energy are singly occupied first, with parallel spins.\n• Half-filled and fully-filled configurations are extra stable (e.g. Cr, Cu).\n• Orbital notation: use ↑↓ for paired electrons, ↑ for single." }
    ]
  },
  understand: [
    { title: "Discovery of Subatomic Particles and Atomic Models", content: "Electron: discovered by J.J. Thomson (cathode rays), charge −1.602×10⁻¹⁹ C, mass 9.11×10⁻³¹ kg.\n• Proton: discovered by Rutherford (α-scattering), charge +1.602×10⁻¹⁹ C, mass 1.672×10⁻²⁷ kg.\n• Neutron: discovered by Chadwick, neutral, mass 1.675×10⁻²⁷ kg.\n• Rutherford's nuclear model: most of atom is empty space; positive charge concentrated in tiny nucleus.\n• Bohr's model: electrons revolve in quantised orbits; angular momentum mvr = nh/2π; energy levels E_n = −13.6/n² eV for hydrogen." },
    { title: "Nature of Electromagnetic Radiation and Photoelectric Effect", content: "Light is electromagnetic radiation with wave properties: wavelength λ, frequency ν, speed c = λν = 3×10⁸ m/s.\n• Planck's quantum theory: E = hν, h = 6.626×10⁻³⁴ J·s.\n• Photoelectric effect: electrons emitted when light of frequency ≥ threshold ν₀ strikes a metal; KE = hν − hν₀.\n• Bohr frequency condition: ΔE = hν for transitions between energy levels.\n• de Broglie relation: λ = h/(mv) for matter waves." },
    { title: "Quantum Mechanical Model and Quantum Numbers", content: "Heisenberg uncertainty principle: Δx·Δp ≥ h/(4π) — cannot know position and momentum precisely simultaneously.\n• Schrödinger equation describes electron as a wave; ψ² gives probability density.\n• Quantum numbers: n (principal), l (azimuthal, 0 to n−1), m_l (−l to +l), m_s (±½).\n• Orbital is a region of space with high probability of finding an electron.\n• Number of orbitals in a subshell: (2l+1); max electrons in subshell: 2(2l+1)." },
    { title: "Electronic Configuration and Periodic Trends", content: "Aufbau principle: fill orbitals in increasing order of (n + l); for equal (n + l), lower n first.\n• Pauli exclusion: max 2 electrons per orbital, opposite spins.\n• Hund's rule: maximum multiplicity (parallel spins) in degenerate orbitals.\n• Exceptions: Cr (3d⁵ 4s¹), Cu (3d¹⁰ 4s¹) due to extra stability of half/full d-subshells.\n• Electronic configuration determines chemical properties and periodic trends." },
    { title: "Hydrogen Spectrum and Bohr Model", content: "Hydrogen spectrum: discrete lines from transitions between energy levels.\n• Lyman series: transitions to n=1 (UV region).\n• Balmer series: transitions to n=2 (visible region).\n• Paschen, Brackett, Pfund series: IR region.\n• Rydberg formula: 1/λ = R_H (1/n₁² − 1/n₂²), R_H = 1.097×10⁷ m⁻¹.\n• Bohr's radius: r_n = 0.529 n² Å; energy E_n = −13.6/n² eV." }
  ],
  examples: [
    { title: "Example 1: Number of protons, neutrons and electrons", steps: ["For ²³Na (Z = 11, A = 23):", "Protons = Z = 11; Neutrons = A − Z = 23 − 11 = 12; Electrons = 11 (neutral atom)."], answer: "11 protons, 12 neutrons, 11 electrons.", why: "Z = protons; A − Z = neutrons; neutral atom has electrons = protons." },
    { title: "Example 2: Energy of electron in hydrogen (Bohr model)", steps: ["Find the energy of an electron in n = 2 of hydrogen.", "E_n = −13.6/n² eV = −13.6/4"], answer: "E₂ = −3.4 eV.", why: "Use E_n = −13.6/n² eV for hydrogen." },
    { title: "Example 3: Rydberg formula — wavelength of transition", steps: ["Calculate the wavelength for the transition n = 2 to n = 1 in hydrogen (R_H = 1.097×10⁷ m⁻¹).", "1/λ = R_H (1/1² − 1/2²) = 1.097×10⁷ × (1 − 0.25) = 1.097×10⁷ × 0.75", "= 8.228×10⁶ m⁻¹ → λ = 1.216×10⁻⁷ m = 121.6 nm."], answer: "λ = 121.6 nm (Lyman series).", why: "Use 1/λ = R_H(1/n₁² − 1/n₂²)." },
    { title: "Example 4: de Broglie wavelength", steps: ["Calculate λ for an electron moving at 1×10⁶ m/s (m = 9.11×10⁻³¹ kg, h = 6.626×10⁻³⁴ J·s).", "λ = h/(mv) = 6.626×10⁻³⁴ / (9.11×10⁻³¹ × 10⁶)", "= 6.626×10⁻³⁴ / 9.11×10⁻²⁵ ≈ 7.27×10⁻¹⁰ m."], answer: "λ ≈ 0.727 nm.", why: "Use λ = h/(mv)." },
    { title: "Example 5: Electronic configuration", steps: ["Write the electronic configuration of chlorine (Z = 17).", "1s² 2s² 2p⁶ 3s² 3p⁵."], answer: "Cl: 1s² 2s² 2p⁶ 3s² 3p⁵.", why: "Fill orbitals in Aufbau order, obeying Pauli and Hund's rules." },
    { title: "Example 6: Quantum numbers", steps: ["Find the quantum numbers for the last electron of sodium (Z = 11).", "Na: 1s² 2s² 2p⁶ 3s¹ → last electron is in 3s.", "n = 3, l = 0, m_l = 0, m_s = +½."], answer: "n = 3, l = 0, m_l = 0, m_s = +½.", why: "Read the last subshell: n is shell number, l = 0 for s." }
  ],
  practice: [
    { question: "The atomic number of an element is the number of:", options: ["neutrons", "protons", "protons + neutrons", "electrons in the outermost shell"], answer: 1, diagnosis: ["Neutrons are A − Z.", "Correct! Atomic number Z = number of protons.", "That is the mass number A.", "That gives the group number, not Z."], improveHint: "Z = number of protons in the nucleus." },
    { question: "The maximum number of electrons in a shell with n = 3 is:", options: ["8", "18", "32", "6"], answer: 1, diagnosis: ["That is for n = 2.", "Correct! Max electrons = 2n² = 2×9 = 18.", "That is for n = 4.", "That is not 2n²."], improveHint: "Max electrons in shell n = 2n²." },
    { question: "Isotopes have the same:", options: ["mass number", "atomic number", "number of neutrons", "mass"], answer: 1, diagnosis: ["Isotopes differ in mass number.", "Correct! Isotopes have the same atomic number but different mass numbers.", "Neutron number differs.", "Mass differs."], improveHint: "Isotopes: same Z, different A." },
    { question: "The number of orbitals in a p-subshell is:", options: ["1", "3", "5", "7"], answer: 1, diagnosis: ["1 orbital is s-subshell.", "Correct! p-subshell has 3 orbitals (pₓ, p_y, p_z).", "5 orbitals is d-subshell.", "7 orbitals is f-subshell."], improveHint: "Number of orbitals = 2l+1; for p, l = 1 → 3." },
    { question: "Which series of the hydrogen spectrum lies in the visible region?", options: ["Lyman", "Balmer", "Paschen", "Brackett"], answer: 1, diagnosis: ["Lyman is in the UV region.", "Correct! Balmer series (n₂ → 2) is in the visible region.", "Paschen is in the IR region.", "Brackett is in the IR region."], improveHint: "Balmer series: transitions to n = 2 → visible." },
    { question: "The de Broglie wavelength of a particle is given by:", options: ["λ = h/mv", "λ = mv/h", "λ = hν", "λ = c/ν"], answer: 0, diagnosis: ["Correct! λ = h/(mv).", "That is inverted.", "That relates energy and frequency.", "That is the wave relation for light."], improveHint: "de Broglie: λ = h/p = h/(mv)." }
  ],
  revision: [
    "Atomic number Z = protons; mass number A = protons + neutrons.",
    "Isotopes: same Z, different A; isobars: same A, different Z.",
    "Bohr model: mvr = nh/2π; E_n = −13.6/n² eV; r_n = 0.529 n² Å (H atom).",
    "Rydberg: 1/λ = R_H(1/n₁² − 1/n₂²); Lyman UV, Balmer visible.",
    "Planck: E = hν; de Broglie: λ = h/(mv); Heisenberg: Δx·Δp ≥ h/4π.",
    "Quantum numbers: n, l (0 to n−1), m_l (−l to +l), m_s (±½).",
    "Orbitals per subshell = 2l+1; max electrons = 2(2l+1).",
    "Aufbau, Pauli, Hund's rules; Cr and Cu exceptions (half/full d stability)."
  ]
};
