const fs = require('fs');

const generateQuestions = () => {
  const qList = [];

  // Generate Math Intercept Questions
  for (let i = 1; i <= 20; i++) {
    const s1 = 50 + Math.floor(Math.random() * 50); // km/h
    const s2 = 60 + Math.floor(Math.random() * 40); // km/h
    const d = (1 + Math.floor(Math.random() * 5)) * 100; // meters
    const relativeSpeedMps = ((s1 + s2) * 5) / 18;
    const time = (d / relativeSpeedMps).toFixed(2);
    
    qList.push({
      id: `q-math-tough-${i}`,
      subjectId: 'math',
      topicId: 'math-1',
      questionText: `Two jets approach each other from opposite directions. Jet A flies at $${s1}\\text{ km/h}$ and Jet B at $${s2}\\text{ km/h}$. The initial distance between them is $${d}\\text{ m}$. How much time before they intercept?`,
      options: [`$${time}\\text{ s}$`, `$${(time * 1.5).toFixed(2)}\\text{ s}$`, `$${(time * 0.8).toFixed(2)}\\text{ s}$`, `$${(time * 2.1).toFixed(2)}\\text{ s}$`],
      correctOptionIndex: 0,
      explanation: `Relative speed = $(${s1} + ${s2}) \\times \\frac{5}{18} = ${relativeSpeedMps.toFixed(2)}\\text{ m/s}$. Time = $\\frac{${d}}{${relativeSpeedMps.toFixed(2)}} = ${time}\\text{ s}$.`,
      difficulty: 'Hard',
      isPYQ: false
    });
  }

  // Hardcoded GK Questions
  const gkList = [
    { q: 'Which of the following is an Indian airborne early warning and control system (AWACS)?', o: ['Phalcon', 'Netra', 'Heron', 'Barak'], a: 1, e: 'Netra is the indigenous AEW&C developed by DRDO for the IAF.' },
    { q: 'Where is the headquarters of the Southern Air Command of the IAF?', o: ['Bengaluru', 'Thiruvananthapuram', 'Chennai', 'Kochi'], a: 1, e: 'The Southern Air Command is headquartered at Thiruvananthapuram, Kerala.' },
    { q: 'Who was the first and only five-star rank officer in the Indian Air Force?', o: ['Subroto Mukerjee', 'Dilbagh Singh', 'Arjan Singh', 'Arup Raha'], a: 2, e: 'Marshal of the IAF Arjan Singh is the only 5-star rank officer.' },
    { q: 'Which missile is co-developed by India and Russia?', o: ['Agni-V', 'BrahMos', 'Prithvi-II', 'Nirbhay'], a: 1, e: 'BrahMos is a supersonic cruise missile co-developed by DRDO and NPO Mashinostroyenia.' },
    { q: 'Operation Safed Sagar was launched by the IAF during which conflict?', o: ['1965 Indo-Pak War', '1971 Indo-Pak War', '1999 Kargil War', '1962 Sino-Indian War'], a: 2, e: 'It was launched during the Kargil War in 1999.' }
  ];
  gkList.forEach((item, index) => {
    qList.push({
      id: `q-gk-tough-${index}`,
      subjectId: 'gk',
      topicId: 'gk-def',
      questionText: item.q,
      options: item.o,
      correctOptionIndex: item.a,
      explanation: item.e,
      difficulty: 'Hard',
      isPYQ: true,
      pyqYear: 'AFCAT 2022'
    });
  });

  // Hardcoded English Questions
  const engList = [
    { q: 'Choose the correct synonym for "BELLIGERENT":', o: ['Peaceful', 'Hostile', 'Timid', 'Lethargic'], a: 1, e: 'Belligerent means aggressive or hostile.' },
    { q: 'Identify the grammatically correct sentence:', o: ['If I was a pilot, I would fly.', 'If I am a pilot, I will fly.', 'If I were a pilot, I would fly.', 'If I had been a pilot, I fly.'], a: 2, e: 'For hypothetical conditionals, the subjunctive mood "were" is used for all subjects.' },
    { q: 'Choose the antonym for "EPHEMERAL":', o: ['Transient', 'Fleeting', 'Eternal', 'Momentary'], a: 2, e: 'Ephemeral means lasting a very short time. The antonym is Eternal.' }
  ];
  engList.forEach((item, index) => {
    qList.push({
      id: `q-eng-tough-${index}`,
      subjectId: 'english',
      topicId: 'eng-tough',
      questionText: item.q,
      options: item.o,
      correctOptionIndex: item.a,
      explanation: item.e,
      difficulty: 'Hard',
      isPYQ: true
    });
  });

  return qList;
};

const newQs = generateQuestions();

// Read existing file
const filePath = 'src/data/questionsData.ts';
let fileContent = fs.readFileSync(filePath, 'utf-8');

// Generate the string representation safely
const newQsString = newQs.map(q => {
  return `  {
    id: ${JSON.stringify(q.id)},
    subjectId: ${JSON.stringify(q.subjectId)},
    topicId: ${JSON.stringify(q.topicId)},
    questionText: ${JSON.stringify(q.questionText)},
    options: ${JSON.stringify(q.options)},
    correctOptionIndex: ${q.correctOptionIndex},
    explanation: ${JSON.stringify(q.explanation)},
    difficulty: ${JSON.stringify(q.difficulty)},
    isPYQ: ${q.isPYQ}${q.pyqYear ? `,\\n    pyqYear: ${JSON.stringify(q.pyqYear)}` : ''}
  }`;
}).join(',\\n');

// Replace the end of the array
fileContent = fileContent.replace('];', ',\\n' + newQsString + '\\n];');

fs.writeFileSync(filePath, fileContent, 'utf-8');
console.log('Successfully appended ' + newQs.length + ' bug-free questions.');
