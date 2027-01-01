const fs = require('fs');
let s = fs.readFileSync('data/class11/physics-ch1.js', 'utf8');

const newExamples = `  examples: [
    { title: "Example 1: Convert 5 km to metres", steps: ["1 km = 1000 m", "5 km = 5 × 1000 m", "= 5000 m"], answer: "5 km = 5000 m.", why: "Use the conversion factor 1 km = 1000 m and multiply." },
    { title: "Example 2: Find dimensions of Force", steps: ["Force = mass × acceleration", "mass → [M]", "acceleration = velocity/time = (L/T)/T = [L T⁻²]", "Force → [M] × [L T⁻²] = [M L T⁻²]"], answer: "Dimensions of force = [M L T⁻²].", why: "Write each quantity in terms of M, L, T and combine." },
    { title: "Example 3: Count significant figures in 0.00340", steps: ["Leading zeros are not significant", "3 and 4 are significant", "Trailing zero after decimal is significant", "So 3 significant figures"], answer: "0.00340 has 3 significant figures.", why: "Ignore leading zeros; count from first non-zero digit to the last digit." },
    { title: "Example 4: Find the dimensional formula of Pressure", steps: ["Pressure = Force / Area", "Force → [M L T⁻²]", "Area → [L²]", "Pressure → [M L T⁻²] / [L²] = [M L⁻¹ T⁻²]"], answer: "Dimensions of pressure = [M L⁻¹ T⁻²].", why: "Divide force dimensions by area dimensions." },
    { title: "Example 5: Percentage error in area if radius error is 1%", steps: ["Area A = πr²", "Relative error in A = 2 × (relative error in r)", "= 2 × 1%", "= 2%"], answer: "Percentage error in area = 2%.", why: "For a power n, percentage error multiplies by n." },
    { title: "Example 6: Check correctness of v = u + at using dimensions", steps: ["LHS: [v] = [L T⁻¹]", "RHS: [u] = [L T⁻¹]; [at] = [L T⁻²] × [T] = [L T⁻¹]", "Both sides have same dimensions → equation is dimensionally correct"], answer: "v = u + at is dimensionally correct.", why: "Principle of homogeneity: every term in an equation must have same dimensions." }
  ],`;

const start = s.indexOf('  examples: [');
const end = s.indexOf('  practice:', start);
if (start < 0 || end < 0) { console.log('examples block not found'); process.exit(1); }

s = s.slice(0, start) + newExamples + '\n' + s.slice(end);
fs.writeFileSync('data/class11/physics-ch1.js', s, 'utf8');
console.log('Updated physics-ch1.js examples to 6');
