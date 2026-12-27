window.class10ScienceCh11 = {
  understand: [
    { title: "Electric Charge and Electric Current", content: "Electric current is the rate of flow of electric charge.\n• Formula: I = Q / t (Q in coulomb, t in second).\n• SI unit of current: ampere (A).\n• 1 A = 1 coulomb per second.\n• Conventional current flows from + to − terminal (opposite to electron flow).\n• Ammeter: measures current, connected in series." },
    { title: "Electric Potential and Potential Difference", content: "Electric potential difference is work done per unit charge.\n• Formula: V = W / Q.\n• SI unit: volt (V). 1 V = 1 joule per coulomb.\n• Voltmeter: measures potential difference; connected in parallel.\n• Current flows from higher potential to lower potential." },
    { title: "Ohm's Law and Resistance", content: "Ohm's law: potential difference across a conductor is directly proportional to current at constant temperature.\n• V = I × R.\n• R = V / I, SI unit ohm (Ω).\n• 1 Ω = 1 V / 1 A.\n• Factors affecting resistance: length (R ∝ l), area (R ∝ 1/A), material, temperature.\n• Resistivity ρ: R = ρ l / A." },
    { title: "Series and Parallel Combination of Resistors", content: "Series:\n• Current same through each resistor.\n• Equivalent resistance R = R1 + R2 + R3 + ...\n• Voltage divides across resistors.\nParallel:\n• Potential difference same across each resistor.\n• Equivalent resistance 1/R = 1/R1 + 1/R2 + 1/R3 + ...\n• Current divides; equivalent resistance is less than each resistor." },
    { title: "Heating Effect of Electric Current", content: "Current through a resistor produces heat (Joule's law).\n• Heat H = I² R t.\n• Electric power P = V I = I² R = V² / R.\n• SI unit of power: watt (W). 1 kW = 1000 W.\n• Commercial unit of energy: kilowatt-hour (kWh). 1 kWh = 3.6 × 10^6 J.\n• Fuse: safety device based on heating effect." },
    { title: "Electric Power and Commercial Applications", content: "Electric power is rate of consumption of electrical energy.\n• P = V I = I² R = V² / R.\n• Energy consumed E = P × t.\n• kWh = 1 unit of electricity.\n• Examples: bulb, heater, fan ratings.\n• Fuse wire melts on excess current; earthing protects from shock." }
  ],
  examples: [
    { title: "Example 1: Current from Charge", steps: ["Step 1: Given Q = 300 C, t = 5 min = 300 s.", "Step 2: Use I = Q / t.", "Step 3: I = 300 / 300.", "Step 4: I = 1 A."], answer: "Current I = 1 A." },
    { title: "Example 2: Ohm's Law", steps: ["Step 1: Given V = 12 V, R = 4 Ω.", "Step 2: Use I = V / R.", "Step 3: I = 12 / 4.", "Step 4: I = 3 A."], answer: "Current I = 3 A." },
    { title: "Example 3: Series Resistance", steps: ["Step 1: R1 = 2 Ω, R2 = 3 Ω, R3 = 5 Ω in series.", "Step 2: Rs = R1 + R2 + R3.", "Step 3: Rs = 2 + 3 + 5.", "Step 4: Rs = 10 Ω."], answer: "Equivalent series resistance = 10 Ω." },
    { title: "Example 4: Electric Power", steps: ["Step 1: Given V = 220 V, I = 5 A.", "Step 2: Use P = V I.", "Step 3: P = 220 × 5.", "Step 4: P = 1100 W = 1.1 kW."], answer: "Power = 1100 W (1.1 kW)." }
  ],
  practice: [
    { question: "The SI unit of electric current is:", options: ["Volt", "Ampere", "Ohm", "Watt"], answer: 1, diagnosis: { "0": "Volt is potential difference.", "2": "Ohm is resistance.", "3": "Watt is power." }, improveHint: "Current is measured in ampere (A)." },
    { question: "Ohm's law states:", options: ["V = I / R", "V = I × R", "I = V × R", "R = V × I"], answer: 1, diagnosis: { "0": "Wrong formula.", "2": "Wrong formula.", "3": "Wrong formula." }, improveHint: "V = I × R at constant temperature." },
    { question: "In a series circuit, the current is:", options: ["Different in each resistor", "Same through each resistor", "Zero", "Always decreasing"], answer: 1, diagnosis: { "0": "Current is same in series.", "2": "Not zero.", "3": "Not decreasing." }, improveHint: "In series, same current flows through all resistors." },
    { question: "Equivalent resistance in parallel is:", options: ["Greater than each resistor", "Less than each resistor", "Equal to sum", "Zero always"], answer: 1, diagnosis: { "0": "Parallel R_eq is less than smallest resistor.", "2": "Sum is series.", "3": "Never zero for positive resistors." }, improveHint: "Parallel combination reduces equivalent resistance." },
    { question: "The commercial unit of electrical energy is:", options: ["Watt", "Joule", "kWh", "Volt"], answer: 2, diagnosis: { "0": "Watt is power unit.", "1": "Joule is SI energy unit but small.", "3": "Volt is potential." }, improveHint: "1 kWh = 1 unit of electricity." },
    { question: "Electric power is given by:", options: ["P = V / I", "P = V × I", "P = I / V", "P = V + I"], answer: 1, diagnosis: { "0": "Wrong.", "2": "Wrong.", "3": "Wrong." }, improveHint: "P = V I = I²R = V²/R." }
  ],
  revision: [
    "I = Q/t; SI unit ampere (A).",
    "V = W/Q; SI unit volt (V).",
    "Ohm's law: V = I R; R = V/I (Ω).",
    "Series: R = R1 + R2 + ...; current same.",
    "Parallel: 1/R = 1/R1 + 1/R2 + ...; voltage same.",
    "P = V I = I² R = V² / R; unit watt.",
    "Heat H = I² R t (Joule's law).",
    "1 kWh = 3.6 × 10^6 J = 1 commercial unit."
  ]
};
