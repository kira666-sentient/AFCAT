const fs = require('fs');

const questions = [];

// Math Generation (KaTeX Heavy)
for (let i = 1; i <= 30; i++) {
  const S1 = Math.floor(Math.random() * 50) + 40; // km/h
  const S2 = Math.floor(Math.random() * 50) + 60; // km/h
  const L1 = (Math.floor(Math.random() * 4) + 2) * 50; // m
  const L2 = (Math.floor(Math.random() * 4) + 2) * 50; // m
  const relativeS = S1 + S2;
  const relativeSMps = relativeS * (5/18);
  const totalL = L1 + L2;
  const time = (totalL / relativeSMps).toFixed(2);
  
  questions.push(`  {
    id: 'q-math-tough-gen-${i}', subjectId: 'math', topicId: 'math-1',
    questionText: 'A fighter jet flies at $V_1 = ${S1}\\text{ m/s}$ and locks onto a drone moving in the opposite direction at $V_2 = ${S2}\\text{ m/s}$. The initial distance is $D = ${totalL}\\text{ m}$. Time to intercept?',
    options: ['$${time}\\text{ s}$', '$${(time * 1.5).toFixed(2)}\\text{ s}$', '$${(time * 0.8).toFixed(2)}\\text{ s}$', '$${(time * 2).toFixed(2)}\\text{ s}$'], correctOptionIndex: 0,
    explanation: 'Relative velocity $V = V_1 + V_2 = ${relativeS}\\text{ m/s}$. Time $t = \\\\frac{D}{V} = \\\\frac{${totalL}}{${relativeS}} = ${time}\\text{ s}$.', difficulty: 'Hard', isPYQ: false
  }`);
}

// More tough math questions (Profit/Loss, Geometry, Algebra)
const toughMath = [
  `{ id: 'm1', subjectId: 'math', topicId: 'math-2', questionText: 'If $x + \\\\frac{1}{x} = 5$, find the value of $x^3 + \\\\frac{1}{x^3}$.', options: ['$110$', '$115$', '$120$', '$125$'], correctOptionIndex: 0, explanation: 'Formula: $a^3 - 3a$. So $5^3 - 3(5) = 125 - 15 = 110$.', difficulty: 'Hard' }`,
  `{ id: 'm2', subjectId: 'math', topicId: 'math-3', questionText: 'Evaluate the integral: $$\\\\int_{0}^{\\\\frac{\\\\pi}{2}} \\\\sin^2(x) dx$$', options: ['$\\\\frac{\\\\pi}{2}$', '$\\\\frac{\\\\pi}{4}$', '$\\\\pi$', '$0$'], correctOptionIndex: 1, explanation: 'Using Wallis formula, $\\\\int_{0}^{\\\\frac{\\\\pi}{2}} \\\\sin^n(x) dx = \\\\frac{n-1}{n} \\\\dots \\\\frac{\\\\pi}{2}$. Here $n=2$, so $\\\\frac{1}{2} \\\\frac{\\\\pi}{2} = \\\\frac{\\\\pi}{4}$.', difficulty: 'Hard' }`,
  `{ id: 'm3', subjectId: 'math', topicId: 'math-4', questionText: 'A cone, a hemisphere, and a cylinder stand on equal bases and have the same height. The ratio of their volumes is:', options: ['$1 : 2 : 3$', '$1 : 3 : 2$', '$2 : 1 : 3$', '$3 : 2 : 1$'], correctOptionIndex: 0, explanation: 'Volumes are $\\\\frac{1}{3}\\\\pi r^2 h : \\\\frac{2}{3}\\\\pi r^3 : \\\\pi r^2 h$. Since $h=r$, ratio is $\\\\frac{1}{3} : \\\\frac{2}{3} : 1 = 1:2:3$.', difficulty: 'Hard' }`,
];
toughMath.forEach(q => questions.push(`  ${q}`));

// GK Generation (Defense specifics)
const gkData = [
  { q: 'Which is the longest range intercontinental ballistic missile (ICBM) in India’s arsenal?', o: ['Agni-IV', 'Agni-V', 'Prithvi-II', 'BrahMos'], a: 1, exp: 'Agni-V has a range of over 5,000 km, making it an ICBM.' },
  { q: 'The Indian Air Force celebrates its foundation day on:', o: ['8th October', '4th December', '15th January', '26th January'], a: 0, exp: 'IAF was established on 8 October 1932.' },
  { q: 'What does the acronym "AWACS" stand for in modern aerial warfare?', o: ['Advanced Warning and Control System', 'Airborne Warning and Control System', 'Aeronautical Weapon and Combat System', 'Air Warfare and Combat Simulation'], a: 1, exp: 'AWACS stands for Airborne Warning and Control System (e.g., Phalcon AWACS).' },
  { q: 'Operation Safed Sagar was launched during which war?', o: ['Indo-Pak War 1971', 'Kargil War 1999', 'Sino-Indian War 1962', 'Operation Blue Star'], a: 1, exp: 'The IAF launched Operation Safed Sagar to flush out Pakistani infiltrators during the Kargil War.' },
  { q: 'Which Indian fighter jet is known as the "Vajra"?', o: ['Tejas', 'Mirage 2000', 'Sukhoi Su-30MKI', 'Rafale'], a: 1, exp: 'The Dassault Mirage 2000 is named "Vajra" in the IAF.' },
  { q: 'Who is the only IAF officer to be promoted to Marshal of the Indian Air Force?', o: ['Subroto Mukerjee', 'Arup Raha', 'Arjan Singh', 'Dilbagh Singh'], a: 2, exp: 'Arjan Singh was promoted to Marshal of the IAF (5-star rank) in 2002.' },
];
gkData.forEach((q, i) => questions.push(`  {
    id: 'q-gk-tough-gen-${i}', subjectId: 'gk', topicId: 'gk-def',
    questionText: '${q.q.replace(/'/g, "\\'")}',
    options: [${q.o.map(o => `'${o}'`).join(', ')}], correctOptionIndex: ${q.a},
    explanation: '${q.exp.replace(/'/g, "\\'")}', difficulty: 'Hard', isPYQ: true
  }`));

// English Generation
const engData = [
  { q: 'Choose the word nearest in meaning to "BELLIGERENT":', o: ['Peaceful', 'Hostile', 'Friendly', 'Timid'], a: 1, exp: 'Belligerent means aggressive or hostile. Root: "Bellum" (War).' },
  { q: 'Identify the grammatically correct sentence:', o: ['If I was a bird, I would fly.', 'If I were a bird, I would fly.', 'If I am a bird, I will fly.', 'If I had been a bird, I would fly.'], a: 1, exp: 'Subjunctive mood requires "were" for hypothetical situations (If I were a bird).' },
  { q: 'Meaning of "To spill the beans":', o: ['To cook a bad meal', 'To reveal a secret', 'To cry uncontrollably', 'To lose money'], a: 1, exp: 'To spill the beans means to reveal a secret prematurely.' },
  { q: 'Choose the antonym of "OBLITERATE":', o: ['Destroy', 'Create', 'Erase', 'Conceal'], a: 1, exp: 'Obliterate means to destroy completely. The antonym is Create.' },
];
engData.forEach((q, i) => questions.push(`  {
    id: 'q-eng-tough-gen-${i}', subjectId: 'english', topicId: 'eng-tough',
    questionText: '${q.q.replace(/'/g, "\\'")}',
    options: [${q.o.map(o => `'${o}'`).join(', ')}], correctOptionIndex: ${q.a},
    explanation: '${q.exp.replace(/'/g, "\\'")}', difficulty: 'Medium', isPYQ: true
  }`));

// Read file, append questions, write file
const file = 'src/data/questionsData.ts';
let content = fs.readFileSync(file, 'utf-8');

// We find the last bracket "];"
const newContent = content.replace('];', ',\\n' + questions.join(',\\n') + '\\n];');
fs.writeFileSync(file, newContent, 'utf-8');
console.log('Successfully injected ' + questions.length + ' tough AFCAT questions.');
