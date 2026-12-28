window.class10MathsCh6 = {
  startFromZero: {
    intro: "Before starting Triangles, let's check your geometry basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "The sum of angles in a triangle is:", options: ["90°", "180°", "270°", "360°"], correct: 1, explanation: "Angle sum of a triangle = 180°." },
      { question: "Two triangles are similar if their corresponding angles are:", options: ["Supplementary", "Equal", "Complementary", "Different"], correct: 1, explanation: "Similar → corresponding angles equal." },
      { question: "In a right triangle, the longest side is:", options: ["Base", "Altitude", "Hypotenuse", "Median"], correct: 2, explanation: "Hypotenuse is opposite the right angle." },
      { question: "If two triangles are congruent, their corresponding sides are:", options: ["Proportional", "Equal", "Parallel", "Perpendicular"], correct: 1, explanation: "Congruent → same size and shape → sides equal." },
      { question: "The ratio 3:5 equals:", options: ["0.5", "0.6", "0.75", "1.5"], correct: 1, explanation: "3/5 = 0.6." }
    ],
    refreshers: [
      { title: "Triangle Basics", content: "A triangle has 3 sides and 3 angles.\n• Sum of angles = 180°.\n• Types by sides: equilateral, isosceles, scalene.\n• Types by angles: acute, right, obtuse." },
      { title: "Similar Figures", content: "Same shape, possibly different size.\n• Corresponding angles equal.\n• Corresponding sides proportional.\n• Symbol: ∼." },
      { title: "Congruent Figures", content: "Same shape AND same size.\n• Corresponding sides equal.\n• Corresponding angles equal.\n• Symbol: ≅." },
      { title: "Ratio and Proportion", content: "a/b = c/d means ad = bc.\n• Example: 3/5 = x/10 → 5x = 30 → x = 6.\n• Used to find unknown sides in similar triangles." }
    ]
  },

  understand: [
    { title: "Similar Triangles", content: "Two triangles are similar if:\n• Corresponding angles are equal, AND\n• Corresponding sides are in the same ratio (proportional).\n• Symbol: △ABC ∼ △DEF means ∠A=∠D, ∠B=∠E, ∠C=∠F and AB/DE = BC/EF = CA/FD.\n• Similar = same shape, different size." },
    { title: "Basic Proportionality Theorem (BPT / Thales)", content: "If a line is drawn parallel to one side of a triangle intersecting the other two sides, it divides them in the same ratio.\n• In △ABC, DE ∥ BC → AD/DB = AE/EC.\n• Converse: If AD/DB = AE/EC, then DE ∥ BC.\n• Used to find unknown segments." },
    { title: "Criteria for Similarity", content: "1. AA (Angle-Angle): Two angles equal → similar.\n2. SSS (Side-Side-Side): All three corresponding sides in same ratio → similar.\n3. SAS (Side-Angle-Side): Two sides in same ratio and included angle equal → similar.", svg: "<svg viewBox='0 0 320 160' xmlns='http://www.w3.org/2000/svg'><polygon points='30,130 150,130 90,30' fill='none' stroke='#2563eb' stroke-width='2.5'/><polygon points='190,130 310,130 250,30' fill='none' stroke='#dc2626' stroke-width='2.5'/><text x='90' y='150' text-anchor='middle' font-size='12' fill='#2563eb'>△ABC</text><text x='250' y='150' text-anchor='middle' font-size='12' fill='#dc2626'>△DEF</text></svg>" },
    { title: "Ratio of Areas of Similar Triangles", content: "If two triangles are similar with side ratio a:b, then:\n• Ratio of areas = (a/b)².\n• Example: sides ratio 3:5 → areas ratio 9:25.\n• Ratio of perimeters = a:b." },
    { title: "Pythagoras Theorem", content: "In a right triangle, hypotenuse² = sum of squares of other two sides.\n• c² = a² + b².\n• Example: sides 3, 4 → hypotenuse = 5.\n• Converse: If c² = a²+b², triangle is right-angled." },
    { title: "Similarity in Right Triangles", content: "In a right triangle, altitude to hypotenuse creates two similar triangles, each similar to the original.\n• Used to prove: altitude² = product of hypotenuse segments.\n• Example: In right △ABC with altitude BD: BD² = AD·DC." }
  ],

  examples: [
    { title: "Example 1: Check if △ABC ∼ △DEF", steps: ["Step 1: ∠A = 60°, ∠B = 70° → ∠C = 50°.", "Step 2: ∠D = 60°, ∠E = 70° → ∠F = 50°.", "Step 3: All corresponding angles equal (AA).", "Step 4: △ABC ∼ △DEF by AA."], answer: "Yes, by AA similarity.", why: "Two pairs of equal angles are enough for similarity." },
    { title: "Example 2: In △ABC, DE ∥ BC, AD=3, DB=6, AE=2. Find EC.", steps: ["Step 1: By BPT, AD/DB = AE/EC.", "Step 2: 3/6 = 2/EC.", "Step 3: 3·EC = 12 → EC = 4."], answer: "EC = 4.", why: "BPT says parallel line divides other two sides proportionally." },
    { title: "Example 3: Similar triangles have sides 4 cm and 6 cm. Find area ratio.", steps: ["Step 1: Side ratio = 4:6 = 2:3.", "Step 2: Area ratio = (2/3)² = 4/9.", "Step 3: = 4:9."], answer: "Area ratio = 4:9.", why: "Areas of similar triangles scale by square of side ratio." },
    { title: "Example 4: Right triangle with legs 5 and 12. Find hypotenuse.", steps: ["Step 1: c² = 5² + 12².", "Step 2: c² = 25 + 144 = 169.", "Step 3: c = 13."], answer: "Hypotenuse = 13.", why: "Pythagoras theorem: c² = a² + b²." },
    { title: "Example 5: In right △ABC, altitude BD to AC with AD=4, DC=9. Find BD.", steps: ["Step 1: BD² = AD × DC.", "Step 2: BD² = 4 × 9 = 36.", "Step 3: BD = 6."], answer: "BD = 6.", why: "Altitude to hypotenuse is geometric mean of the two segments." }
  ],

  practice: [
    { question: "Two triangles are similar if their corresponding angles are:", options: ["Different", "Equal", "Supplementary", "Complementary"], answer: 1, diagnosis: { "0": "Different angles → not similar.", "2": "Supplementary = 180° sum, not similarity.", "3": "Complementary = 90° sum, not similarity." }, hints: ["Similar → same shape.", "Shape depends on angles.", "Equal angles → similar."], improveHint: "Similar means same shape → corresponding angles equal.", mistakeType: "concept" },
    { question: "In △ABC, DE ∥ BC with AD=2, DB=4, AE=1. EC =", options: ["1", "2", "3", "4"], answer: 1, diagnosis: { "0": "Check AD/DB = AE/EC: 2/4 ≠ 1/1.", "2": "2/4 = 1/x → x=2.", "3": "x=2, not 4." }, hints: ["Use BPT.", "AD/DB = AE/EC.", "2/4 = 1/EC → EC=2."], improveHint: "BPT: AD/DB = AE/EC.", mistakeType: "formula" },
    { question: "Ratio of areas of similar triangles with sides 3:4:", options: ["3:4", "9:16", "16:9", "6:8"], answer: 1, diagnosis: { "0": "That's side ratio, not area.", "2": "Area ratio is (3/4)², not (4/3)².", "3": "6:8 = 3:4 simplified." }, hints: ["Area ratio = (side ratio)².", "(3/4)² = 9/16.", "Answer 9:16."], improveHint: "Areas scale as square of side ratio.", mistakeType: "formula" },
    { question: "In a right triangle with legs 6 and 8, hypotenuse =", options: ["10", "12", "14", "16"], answer: 0, diagnosis: { "1": "6²+8²=100 → √100=10.", "2": "√100=10.", "3": "√100=10." }, hints: ["c² = a² + b².", "36 + 64 = 100.", "c = 10."], improveHint: "Pythagoras: c² = a²+b².", mistakeType: "calculation" },
    { question: "If △ABC ∼ △PQR with AB/PQ = 2/3, then BC/QR =", options: ["2/3", "3/2", "4/9", "1"], answer: 0, diagnosis: { "1": "Inverse ratio wrong.", "2": "4/9 is area ratio.", "3": "Ratio not 1 unless congruent." }, hints: ["Similar sides are proportional.", "All corresponding side ratios equal.", "BC/QR = AB/PQ."], improveHint: "In similar triangles, all corresponding side ratios are equal.", mistakeType: "concept" },
    { question: "In right △ABC, altitude BD=6 to AC, AD=4. DC =", options: ["3", "9", "12", "36"], answer: 1, diagnosis: { "0": "BD²=AD×DC → 36=4·DC → DC=9.", "2": "36/4=9.", "3": "DC=9 not 36." }, hints: ["Altitude theorem.", "BD² = AD × DC.", "36 = 4·DC → DC=9."], improveHint: "Altitude² = product of hypotenuse segments.", mistakeType: "formula" }
  ],

  revision: [
    "Similar triangles: corresponding angles equal, sides proportional.",
    "BPT: DE ∥ BC → AD/DB = AE/EC.",
    "Converse BPT: If AD/DB = AE/EC then DE ∥ BC.",
    "AA: two angles equal → similar.",
    "SSS: all three side ratios equal → similar.",
    "SAS: two sides in ratio + included angle equal → similar.",
    "Area ratio of similar triangles = (side ratio)².",
    "Pythagoras: c² = a² + b². Altitude to hypotenuse: BD² = AD·DC."
  ]
};
