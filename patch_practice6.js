const fs = require('fs');
let s = fs.readFileSync('data/class11/physics-ch1.js', 'utf8');

const newPractice = `  practice: [
    { question: "The SI unit of time is:", options: ["hour", "minute", "second", "day"], answer: 2, diagnosis: ["Hour is not the SI unit.", "Minute is not the SI unit.", "Correct! The SI base unit of time is second (s).", "Day is not the SI unit."], improveHint: "The SI base unit of time is second (s)." },
    { question: "Which of these is a derived quantity?", options: ["Length", "Mass", "Time", "Area"], answer: 3, diagnosis: ["Length is a fundamental quantity.", "Mass is a fundamental quantity.", "Time is a fundamental quantity.", "Correct! Area = length × length, so it is derived."], improveHint: "Derived quantities are made from base quantities — Area = L²." },
    { question: "Number of significant figures in 100.0 is:", options: ["1", "2", "3", "4"], answer: 3, diagnosis: ["You ignored trailing zeros.", "Count all significant digits.", "Trailing zero after decimal is significant — so 4.", "Correct! 1, 0, 0, 0 are all significant when a decimal point is present."], improveHint: "When a decimal point is present, trailing zeros are significant." },
    { question: "Which of the following is a fundamental SI unit?", options: ["newton", "joule", "kilogram", "watt"], answer: 2, diagnosis: ["Newton is derived (kg·m/s²).", "Joule is derived (N·m).", "Correct! Kilogram (kg) is the SI base unit of mass.", "Watt is derived (J/s)."], improveHint: "Fundamental SI units include metre, kilogram, second, ampere, kelvin, mole, candela." },
    { question: "1 nano is equal to:", options: ["10⁻³", "10⁻⁶", "10⁻⁹", "10⁻¹²"], answer: 2, diagnosis: ["10⁻³ is milli.", "10⁻⁶ is micro.", "Correct! nano (n) = 10⁻⁹.", "10⁻¹² is pico."], improveHint: "Prefix table: m = 10⁻³, μ = 10⁻⁶, n = 10⁻⁹, p = 10⁻¹²." },
    { question: "The dimensional formula of velocity is:", options: ["[M L T⁻¹]", "[L T⁻¹]", "[M L T⁻²]", "[L² T⁻¹]"], answer: 1, diagnosis: ["Velocity is a derived quantity without mass dimension.", "Correct! Velocity = displacement/time → [L T⁻¹].", "That is acceleration.", "That is not velocity."], improveHint: "Velocity = displacement/time → [L]/[T] = [L T⁻¹]." }
  ],`;

// Replace the old practice block (from "  practice: [" to the matching "]," before "  revision:")
const start = s.indexOf('  practice: [');
const end = s.indexOf('  revision:', start);
if (start < 0 || end < 0) { console.log('practice block not found'); process.exit(1); }

s = s.slice(0, start) + newPractice + '\n' + s.slice(end);
fs.writeFileSync('data/class11/physics-ch1.js', s, 'utf8');
console.log('Updated physics-ch1.js practice to 6 questions');
