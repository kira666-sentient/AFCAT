import { TopicContent, SubjectId } from '../types';

export const SUBJECTS_CONFIG: Record<SubjectId, { name: string; icon: string; color: string; description: string; questionCount: number; marks: number }> = {
  english: {
    name: 'Verbal Ability in English',
    icon: 'BookOpen',
    color: 'from-sky-500 to-blue-600',
    description: 'Grammar rules, vocabulary, comprehension, error detection & idioms.',
    questionCount: 30,
    marks: 90,
  },
  math: {
    name: 'Numerical Ability (Math)',
    icon: 'Calculator',
    color: 'from-amber-500 to-orange-600',
    description: 'Time & work, speed distance, profit loss, interest & arithmetic shortcuts.',
    questionCount: 20,
    marks: 60,
  },
  gk: {
    name: 'General Awareness & IAF Special',
    icon: 'Shield',
    color: 'from-emerald-500 to-teal-600',
    description: 'Defence knowledge, aircraft fleet, history, polity & current affairs.',
    questionCount: 25,
    marks: 75,
  },
  reasoning: {
    name: 'Reasoning & Military Aptitude',
    icon: 'BrainCircuit',
    color: 'from-purple-500 to-indigo-600',
    description: 'Pattern completion, spatial ability, series, dot situations & analogies.',
    questionCount: 25,
    marks: 75,
  },
};

export const SYLLABUS_TOPICS: TopicContent[] = [
  // ================= ENGLISH =================
  {
    id: 'eng-1',
    subjectId: 'english',
    title: 'Subject-Verb Agreement & Grammar Foundation',
    priority: 'High Yield 🔥',
    estimatedMinutes: 35,
    summary: 'Master the fundamental rules governing subject and verb agreement in AFCAT error detection.',
    theoryNotes: [
      'Singular subjects take singular verbs; plural subjects take plural verbs.',
      'Collective nouns (Team, Committee, Jury) take singular verbs when acting as a single unit, but plural verbs if members disagree.',
      'Phrases like "along with", "as well as", "together with", "in addition to" do NOT change the number of the subject. The verb agrees with the FIRST subject.',
      'Words like "Each", "Every", "Either", "Neither", "Everyone", "Nobody" always take a SINGULAR verb.',
      '"Either... or" / "Neither... nor": The verb agrees with the subject NEAREST to it.'
    ],
    goldenRules: [
      'Rule 1: "One of the + Plural Noun + Singular Verb" (e.g. One of my friends IS a pilot).',
      'Rule 2: "A number of + Plural Noun + Plural Verb", BUT "The number of + Plural Noun + Singular Verb".',
      'Rule 3: Distance, weight, money, and time express a single quantity -> Singular verb (e.g. Ten miles IS a long distance).'
    ],
    solvedExamples: [
      {
        question: 'Spot the error: "The captain along with his crew members were rescued by the coast guard."',
        solution: 'Error in "were rescued". The subject is "The captain" (singular), connected by "along with". The verb must agree with the captain -> Change "were" to "was".',
        shortcutTip: 'Ignore everything inside "along with..." when determining the verb!'
      },
      {
        question: 'Choose correct option: "Neither the commander nor the soldiers (was/were) present at the briefing."',
        solution: 'Answer: "were". In "Neither... nor", the verb agrees with the nearest subject ("soldiers", which is plural).',
        shortcutTip: 'Look at the noun closest to the blank space!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'AFCAT English Grammar Rules & Error Spotting Masterclass',
    bookReference: 'SP Bakshi Objective General English — Chapter 1: Subject-Verb Agreement'
  },
  {
    id: 'eng-2',
    subjectId: 'english',
    title: 'Synonyms & Antonyms (High-Frequency AFCAT Vocab)',
    priority: 'Frequently Asked ⚡',
    estimatedMinutes: 40,
    summary: 'High-yield AFCAT vocabulary list with root words, prefixes, and memory mnemonics.',
    theoryNotes: [
      'AFCAT tests direct vocabulary knowledge through isolated words and context-based questions.',
      'Learn words using root analysis (e.g. "Bene" = Good, "Male" = Bad, "Loq/Loc" = Speak, "Cred" = Believe).',
      'Always determine word tone (Positive/Negative/Neutral) before attempting options.'
    ],
    goldenRules: [
      'Elimination Rule: If 3 options have positive connotations and 1 is negative, the odd one out is usually the answer for Antonyms!',
      'Mnemonic Technique: Relate complex words to memorable stories or IAF terminology.'
    ],
    solvedExamples: [
      {
        question: 'Find Synonym of VALIANT: (A) Cowardly (B) Courageous (C) Fragile (D) Hesitant',
        solution: 'VALIANT means possessing or showing courage or determination. Synonym = Courageous (B).',
        shortcutTip: 'Valiant sounds like "Valour" ( वीरता - bravery).'
      },
      {
        question: 'Find Antonym of AMBIGUOUS: (A) Obscure (B) Vague (C) Lucid (D) Dubious',
        solution: 'AMBIGUOUS means open to more than one interpretation (unclear). Antonym = Lucid (C, meaning crystal clear).',
        shortcutTip: 'Lucid comes from "Lux/Luc" meaning light!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'Top 100 AFCAT Synonyms & Antonyms Vocabulary Capsule',
    bookReference: 'Norman Lewis - Word Power Made Easy & AFCAT Pathfinder'
  },
  {
    id: 'eng-3',
    subjectId: 'english',
    title: 'Idioms, Phrases & One Word Substitutions',
    priority: 'High Yield 🔥',
    estimatedMinutes: 30,
    summary: 'Essential English idioms, proverbs, and one-word substitutes frequently asked in AFCAT.',
    theoryNotes: [
      'Idioms carry figurative meanings that cannot be derived literally.',
      'One Word Substitutions test vocabulary precision across personalities, governments, professions, and sciences.'
    ],
    goldenRules: [
      'Rule: Never choose literal translations for idioms (e.g. "Bury the hatchet" does NOT involve actual axes; it means to make peace).',
      'Key Roots: "Cide" = Kill (Regicide, Fratricide), "Phobia" = Fear, "Mania" = Obsession.'
    ],
    solvedExamples: [
      {
        question: 'Idiom Meaning: "To burn the candle at both ends"',
        solution: 'Meaning: To work extremely hard from early morning until late at night, exhausting one\'s energy.',
        shortcutTip: 'Burning from both sides = using up resources twice as fast!'
      },
      {
        question: 'One Word Substitute: "A person who looks at the bright side of things"',
        solution: 'Answer: Optimist.',
        shortcutTip: 'Optimum = Best -> Optimist = Sees the best!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'AFCAT Idioms & One-Word Substitutions 1-Shot',
    bookReference: 'SP Bakshi - Idioms & Phrases Module'
  },

  // ================= MATHEMATICS =================
  {
    id: 'math-1',
    subjectId: 'math',
    title: 'Time & Work / Pipes & Cisterns Shortcuts',
    priority: 'High Yield 🔥',
    estimatedMinutes: 45,
    summary: 'LCM efficiency method to solve any Time & Work question in under 30 seconds.',
    theoryNotes: [
      'Total Work = Efficiency × Time.',
      'If A can do a work in X days and B in Y days, Total Work = LCM(X, Y).',
      'Efficiency of A = Total Work / X; Efficiency of B = Total Work / Y.',
      'Pipes & Cisterns: Inlet pipe efficiency is Positive (+); Outlet/leak pipe efficiency is Negative (-).'
    ],
    goldenRules: [
      'Golden Formula 1: Combined Time $T = (A \\times B) / (A + B)$ for two workers.',
      'Golden Formula 2: $M_1 \\times D_1 \\times H_1 / W_1 = M_2 \\times D_2 \\times H_2 / W_2$ (Chain Rule).'
    ],
    solvedExamples: [
      {
        question: 'A can complete a task in 12 days and B in 15 days. They work together. How many days will it take?',
        solution: 'LCM(12, 15) = 60 units (Total Work). Efficiency A = 60/12 = 5 u/day. Efficiency B = 60/15 = 4 u/day. Combined Efficiency = 9 u/day. Time = 60 / 9 = 20/3 = 6.67 days.',
        shortcutTip: 'Quick formula: (12 × 15) / (12 + 15) = 180 / 27 = 20/3 days!'
      },
      {
        question: '15 men build a wall in 20 days working 8 hours a day. How many days will 10 men take working 12 hours a day?',
        solution: 'Use M1×D1×H1 = M2×D2×H2 -> 15 × 20 × 8 = 10 × D2 × 12 -> 2400 = 120 × D2 -> D2 = 20 days.',
        shortcutTip: 'Chain rule direct ratio substitution saves 1 minute!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'AFCAT Time & Work Complete Zero-to-Hero Tricks',
    bookReference: 'RS Aggarwal Quantitative Aptitude — Chapter 15: Time and Work'
  },
  {
    id: 'math-2',
    subjectId: 'math',
    title: 'Speed, Time & Distance (Trains & Boats)',
    priority: 'High Yield 🔥',
    estimatedMinutes: 50,
    summary: 'Relative speed concepts, train crossings, and downstream/upstream formulas.',
    theoryNotes: [
      'Speed = Distance / Time.',
      'Unit Conversion: km/h to m/s -> Multiply by 5/18. m/s to km/h -> Multiply by 18/5.',
      'Relative Speed (Same Direction) = $S_1 - S_2$. Relative Speed (Opposite Direction) = $S_1 + S_2$.',
      'Train crossing a telegraph pole/person -> Distance = Length of Train.',
      'Train crossing a platform/bridge -> Distance = Length of Train + Length of Platform.',
      'Boats & Streams: Downstream Speed $D = u + v$, Upstream Speed $U = u - v$. Boat Speed in still water $u = (D + U)/2$, Stream Speed $v = (D - U)/2$.'
    ],
    goldenRules: [
      'Golden Rule: Always check unit alignment before calculating (convert km/h to m/s if distance is in meters)!',
      'Average Speed for equal distance = $2 \\times S_1 \\times S_2 / (S_1 + S_2)$.'
    ],
    solvedExamples: [
      {
        question: 'A train 180m long running at 72 km/h crosses a 120m long bridge. Find the time taken.',
        solution: 'Speed in m/s = 72 × (5/18) = 20 m/s. Total Distance = 180 + 120 = 300m. Time = 300 / 20 = 15 seconds.',
        shortcutTip: 'First convert speed to m/s immediately!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'AFCAT Speed Time Distance & Trains Masterclass',
    bookReference: 'Fast Track Objective Arithmetic by Rajesh Verma — Chapter 21'
  },
  {
    id: 'math-3',
    subjectId: 'math',
    title: 'Profit, Loss, Discount & Percentage',
    priority: 'Core Concept 💡',
    estimatedMinutes: 40,
    summary: 'Percentage base methods, successive percentage changes, and marked price relations.',
    theoryNotes: [
      'Profit % = (Profit / Cost Price) × 100.',
      'Loss % = (Loss / Cost Price) × 100.',
      'Selling Price = Cost Price × (100 + Profit%)/100 = Marked Price × (100 - Discount%)/100.',
      'Successive Percentage Change Formula = $A + B + (A \\times B)/100$.'
    ],
    goldenRules: [
      'Rule: Profit and Loss are ALWAYS calculated on Cost Price (CP) unless stated otherwise.',
      'Discount is ALWAYS calculated on Marked Price (MP).'
    ],
    solvedExamples: [
      {
        question: 'An article marked at ₹800 is sold after two successive discounts of 20% and 10%. Find final SP.',
        solution: 'Net discount = -20 - 10 + (-20 × -10)/100 = -30 + 2 = -28%. SP = 800 × (100 - 28)/100 = 800 × 0.72 = ₹576.',
        shortcutTip: 'Use successive percentage formula for fast mental math!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'Percentage, Profit & Loss AFCAT Shortcuts',
    bookReference: 'RS Aggarwal — Profit & Loss Chapter'
  },

  // ================= GENERAL AWARENESS =================
  {
    id: 'gk-1',
    subjectId: 'gk',
    title: 'IAF Defence Special: Aircraft, Commands & Missiles',
    priority: 'High Yield 🔥',
    estimatedMinutes: 45,
    summary: 'Indian Air Force specific knowledge: Fighter jets, transport fleet, air commands, ranks, and missiles.',
    theoryNotes: [
      'IAF Commands: 5 Operational (Western-New Delhi, Eastern-Shillong, Central-Prayagraj, Southern-Thiruvananthapuram, SWAC-Gandhinagar), 1 Training (Bengaluru), 1 Maintenance (Nagpur).',
      'IAF Aircraft Fleet: Rafale (4.5 Gen omnirole), Su-30MKI (Twin-seater multirole air superiority), Tejas LCA (Indigenous light combat), Mirage 2000 (Vajra), MiG-29 (Baaz), C-17 Globemaster III & C-130J Super Hercules (Strategic Airlift), AH-64E Apache (Attack Helicopter), CH-47F Chinook (Heavy Lift).',
      'Air Defence Systems: S-400 Triumf, Akash Surface-to-Air Missile, SAMAR, Astra (Beyond Visual Range Air-to-Air Missile), BrahMos (Supersonic Cruise Missile).'
    ],
    goldenRules: [
      'Golden Rule: Memorize all 7 IAF Commands and their Headquarters — guaranteed 1-2 questions in AFCAT!',
      'Officer Ranks Hierarchy (Ascending): Flying Officer -> Flight Lieutenant -> Squadron Leader -> Wing Commander -> Group Captain -> Air Commodore -> Air Vice Marshal -> Air Marshal -> Air Chief Marshal.'
    ],
    solvedExamples: [
      {
        question: 'Where is the Maintenance Command of the Indian Air Force located?',
        solution: 'Answer: Nagpur, Maharashtra.',
        shortcutTip: 'Training = Bengaluru, Maintenance = Nagpur!'
      },
      {
        question: 'Which is the equivalent rank in the Indian Navy for IAF Squadron Leader?',
        solution: 'Answer: Lieutenant Commander. (Army: Major = Navy: Lt Commander = IAF: Squadron Leader).',
        shortcutTip: 'Remember equivalent tri-service rank matrix!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'AFCAT Defence Knowledge 1-Shot Capsule (Commands, Aircraft & Ranks)',
    bookReference: 'Lucent General Knowledge & AFCAT Pathfinder Defence Section'
  },
  {
    id: 'gk-2',
    subjectId: 'gk',
    title: 'Indian Polity & Constitutional Key Articles',
    priority: 'Core Concept 💡',
    estimatedMinutes: 35,
    summary: 'Fundamental Rights, President powers, Emergency provisions, and Supreme Court.',
    theoryNotes: [
      'Fundamental Rights (Articles 12-35): Article 14 (Equality), Art 19 (Freedom), Art 21 (Life & Liberty), Art 32 (Constitutional Remedies - Heart & Soul).',
      'President of India: Supreme Commander of Armed Forces. Article 52 (President), Art 61 (Impeachment), Art 72 (Pardoning Power), Art 352/356/360 (National, State, Financial Emergency).',
      'Parliament: Rajya Sabha (Upper House, Permanent, max 250 members), Lok Sabha (Lower House, 5 year term, max 550 members).'
    ],
    goldenRules: [
      'Writs under Art 32: Habeas Corpus (To have the body), Mandamus (We command), Prohibition, Quo-Warranto, Certiorari.',
      'Preamble keywords added by 42nd Amendment 1976: Socialist, Secular, Integrity.'
    ],
    solvedExamples: [
      {
        question: 'Who is the Supreme Commander of the Indian Armed Forces?',
        solution: 'Answer: The President of India (Article 53(2)).',
        shortcutTip: 'Direct constitutional mandate!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'Indian Polity Complete AFCAT Revision',
    bookReference: 'Lucent\'s General Knowledge — Polity Chapter'
  },

  // ================= REASONING =================
  {
    id: 'reas-1',
    subjectId: 'reasoning',
    title: 'Non-Verbal Reasoning: Pattern & Spatial Completion',
    priority: 'High Yield 🔥',
    estimatedMinutes: 40,
    summary: 'Visual pattern recognition, figure series, embedded figures, and dot situation problems.',
    theoryNotes: [
      'Pattern Completion: Rotate elements mentally clockwise (90°, 180°) or counter-clockwise to find missing quarter.',
      'Dot Situation: Identify the exact geometric regions (e.g. inside Circle and Square but outside Triangle) where the dot is placed and find matching option.',
      'Embedded Figures: Look for unique sharp angles, lines, or shapes hidden inside complex figures.'
    ],
    goldenRules: [
      'Dot Situation Rule: List overlapping shapes for each dot in the question figure before eliminating options.',
      'Figure Matrix Rule: Look for row-wise or column-wise addition/subtraction of line segments.'
    ],
    solvedExamples: [
      {
        question: 'Dot Situation Technique: If a dot is placed in a region common to a Circle and Triangle only, what should you look for in options?',
        solution: 'Search for an option figure that has an exclusive intersection of Circle and Triangle without involving any third shape.',
        shortcutTip: 'Isolate intersecting shapes step by step!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'AFCAT Non-Verbal Reasoning & Spatial Ability Complete Guide',
    bookReference: 'A Modern Approach to Verbal & Non-Verbal Reasoning by RS Aggarwal'
  },
  {
    id: 'reas-2',
    subjectId: 'reasoning',
    title: 'Analogy, Classification & Coding-Decoding',
    priority: 'Frequently Asked ⚡',
    estimatedMinutes: 30,
    summary: 'Letter position shortcuts (EJOTY), word analogies, and classification odd-one-out rules.',
    theoryNotes: [
      'Letter Positions: Memorize position numbers A=1 to Z=26. Shortcut word: E=5, J=10, O=15, T=20, Y=25.',
      'Reverse Alphabet Pairs: A-Z (Azad), B-Y (Boy), C-X (Crux), D-W (Dew), E-V (EVening), F-U (FUll), G-T (GT road), H-S (High School), I-R (Indian Railway), J-Q (Jack Queen), K-P (KanPur), L-O (Love), M-N (Man).',
      'Word Analogy: Identify exact relationship (Cause-Effect, Worker-Tool, Country-Capital, Animal-Young).'
    ],
    goldenRules: [
      'Always write down letter position numbers above strings in coding questions.',
      'Check for +1, -1, +2, -2 or reverse string patterns.'
    ],
    solvedExamples: [
      {
        question: 'If CAT is coded as 3120, how is DOG coded?',
        solution: 'Letter positions: C=3, A=1, T=20 -> 3120. D=4, O=15, G=7 -> 4157.',
        shortcutTip: 'Direct positional values written side by side!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'AFCAT Reasoning Shortcuts & Verbal Tricks',
    bookReference: 'RS Aggarwal Verbal Reasoning — Coding Decoding'
  },

  // ================= ADDITIONAL ENGLISH TOPICS =================
  {
    id: 'eng-4',
    subjectId: 'english',
    title: 'Reading Comprehension & Cloze Test',
    priority: 'Core Concept 💡',
    estimatedMinutes: 35,
    summary: 'Strategies for passage-based questions, inference, tone detection, and fill-in-the-blank cloze tests.',
    theoryNotes: [
      'Comprehension passages in AFCAT are typically 200-400 words long with 4-5 questions.',
      'Types of questions: Direct factual, Inference-based, Vocabulary in context, Title/Theme, Author\'s tone.',
      'Cloze Test: A passage with blanks where you choose the correct word from options. Tests grammar + vocabulary together.',
      'Strategy: Read the entire passage once quickly (skim), then read questions, then re-read relevant portions.'
    ],
    goldenRules: [
      'Rule 1: Never answer based on your own knowledge — the answer MUST be from the passage.',
      'Rule 2: For tone questions, look for adjectives and adverbs used by the author (critical, optimistic, neutral, etc.).',
      'Rule 3: For cloze tests, try each option in the blank and check grammatical + contextual fit.'
    ],
    solvedExamples: [
      {
        question: 'How to identify the "main idea" of a passage?',
        solution: 'The main idea is usually introduced in the first paragraph and reinforced in the conclusion. Look for the most repeated concept or theme.',
        shortcutTip: 'First sentence + Last sentence often give away the main idea!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'AFCAT Reading Comprehension & Cloze Test Strategy',
    bookReference: 'SP Bakshi — Comprehension & Cloze Test Chapters'
  },
  {
    id: 'eng-5',
    subjectId: 'english',
    title: 'Sentence Completion & Error Detection',
    priority: 'Frequently Asked ⚡',
    estimatedMinutes: 30,
    summary: 'Fill-in-the-blank with correct word/phrase, and find grammatical errors in sentences.',
    theoryNotes: [
      'Error Detection: Check for Subject-Verb Agreement, Tense consistency, Preposition usage, Article errors, Pronoun reference.',
      'Common Preposition Errors: "Consist of" (not "consist in"), "Prevent from" (not "prevent to"), "Refrain from".',
      'Sentence Completion: Look for contextual clues, conjunctions (but, although, however) that signal contrast or continuation.'
    ],
    goldenRules: [
      'Error Detection Strategy: Break the sentence into Subject | Verb | Object | Modifier segments and check each.',
      'Common traps: "Between you and I" is WRONG (should be "Between you and me").'
    ],
    solvedExamples: [
      {
        question: 'Spot the error: "He is one of those students who has cleared the exam."',
        solution: 'Error: "has cleared". After "one of those + plural noun + who", the verb should agree with the plural noun. Correct: "who have cleared".',
        shortcutTip: '"One of those who" → always PLURAL verb!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'AFCAT Error Detection & Sentence Correction Masterclass',
    bookReference: 'Wren & Martin English Grammar — Error Correction Exercises'
  },

  // ================= ADDITIONAL MATH TOPICS =================
  {
    id: 'math-4',
    subjectId: 'math',
    title: 'Simple & Compound Interest',
    priority: 'Core Concept 💡',
    estimatedMinutes: 35,
    summary: 'SI and CI formulas, difference between SI and CI, and compound interest shortcuts.',
    theoryNotes: [
      'Simple Interest: SI = P × R × T / 100. Amount = P + SI.',
      'Compound Interest: CI = P × (1 + R/100)^T - P. Amount = P × (1 + R/100)^T.',
      'Difference between CI and SI for 2 years = P × (R/100)².',
      'Difference for 3 years = P × (R/100)² × (3 + R/100).',
      'If SI on a sum for 2 years at R% = Rs. X, then CI on the same sum = X + X×R/(200).'
    ],
    goldenRules: [
      'Shortcut: For 2 years, CI - SI = SI × R / (200).',
      'Effective rate for CI annually compounded for 2 years at R% = 2R + R²/100.'
    ],
    solvedExamples: [
      {
        question: 'Find the difference between CI and SI on ₹10000 for 2 years at 5% p.a.',
        solution: 'Diff = P × (R/100)² = 10000 × (5/100)² = 10000 × 0.0025 = ₹25.',
        shortcutTip: 'Direct formula for 2-year difference saves 2 minutes!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'SI & CI Complete AFCAT Shortcuts',
    bookReference: 'RS Aggarwal Quantitative Aptitude — SI & CI Chapter'
  },
  {
    id: 'math-5',
    subjectId: 'math',
    title: 'Ratio, Proportion, Average & Mixture',
    priority: 'Core Concept 💡',
    estimatedMinutes: 40,
    summary: 'Ratio and proportion fundamentals, averages, alligation/mixture problems.',
    theoryNotes: [
      'Ratio a:b = a/b. Proportion: a/b = c/d → a×d = b×c (Cross multiply).',
      'Finding compound ratios: If A:B = 3:5 and B:C = 4:7, make B common → A:B:C = 12:20:35.',
      'Average = Sum of observations / Number of observations.',
      'Alligation Rule: Cheaper quantity : Dearer quantity = (Dearer price - Mean price) : (Mean price - Cheaper price).',
      'Weighted Average = (w₁×x₁ + w₂×x₂) / (w₁ + w₂).'
    ],
    goldenRules: [
      'Average change shortcut: If one value is removed, new average = (Old Sum - Removed) / (n-1).',
      'In alligation, always draw the cross-line diagram for quick solving.'
    ],
    solvedExamples: [
      {
        question: 'Average of 5 numbers is 30. If one number is excluded, the average becomes 28. What is the excluded number?',
        solution: 'Sum = 5×30 = 150. New sum = 4×28 = 112. Excluded number = 150 - 112 = 38.',
        shortcutTip: 'Total sum minus new sum gives the excluded value instantly!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'AFCAT Ratio, Average & Mixture Complete Chapter',
    bookReference: 'Fast Track Objective Arithmetic — Ratio & Proportion'
  },
  {
    id: 'math-6',
    subjectId: 'math',
    title: 'Number System, LCM, HCF & Simplification',
    priority: 'Frequently Asked ⚡',
    estimatedMinutes: 35,
    summary: 'Divisibility rules, prime factorization, LCM/HCF, BODMAS, and simplification tricks.',
    theoryNotes: [
      'Divisibility Rules: by 2 (last digit even), by 3 (digit sum ÷ 3), by 4 (last 2 digits ÷ 4), by 5 (ends in 0/5), by 6 (÷2 and ÷3), by 8 (last 3 digits ÷ 8), by 9 (digit sum ÷ 9), by 11 (alternate digit sum difference ÷ 11).',
      'LCM × HCF = Product of two numbers.',
      'BODMAS order: Brackets → Orders (powers) → Division → Multiplication → Addition → Subtraction.',
      'Types of numbers: Natural (1,2,3...), Whole (0,1,2...), Integers (...-2,-1,0,1,2...), Prime (2,3,5,7,11...).'
    ],
    goldenRules: [
      'Quick LCM: Prime factorize all numbers, take highest power of each prime.',
      'Quick HCF: Take only common prime factors with lowest power.'
    ],
    solvedExamples: [
      {
        question: 'Find LCM and HCF of 24 and 36.',
        solution: '24 = 2³×3. 36 = 2²×3². LCM = 2³×3² = 72. HCF = 2²×3 = 12. Check: 24×36 = 864 = 72×12 ✓.',
        shortcutTip: 'Always verify with LCM × HCF = Product formula!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'Number System & LCM-HCF Zero to Hero',
    bookReference: 'RS Aggarwal — Number System Chapter'
  },

  // ================= ADDITIONAL GK TOPICS =================
  {
    id: 'gk-3',
    subjectId: 'gk',
    title: 'Indian History: Freedom Struggle & Key Events',
    priority: 'Core Concept 💡',
    estimatedMinutes: 40,
    summary: 'Major events from 1757 to 1947, key personalities, acts, and movements.',
    theoryNotes: [
      'Battle of Plassey (1757): Clive vs Siraj-ud-Daulah. Battle of Buxar (1764): Decisive British victory.',
      'Revolt of 1857 (First War of Independence): Started at Meerut, leaders include Rani Laxmibai, Tantia Tope, Mangal Pandey.',
      'Indian National Congress (1885): Founded by A.O. Hume. Key sessions: Surat Split (1907), Lucknow Pact (1916).',
      'Gandhi\'s Movements: Non-Cooperation (1920-22), Civil Disobedience (1930), Quit India (1942).',
      'Key Acts: Morley-Minto (1909), Montague-Chelmsford (1919), Rowlatt Act (1919), GoI Act 1935.',
      'Key Personalities: Subhas Chandra Bose (INA), Bhagat Singh, Sardar Patel (Iron Man), Ambedkar (Constitution).'
    ],
    goldenRules: [
      'Mnemonics: "Never Come Late" = Non-Cooperation (1920), Civil Disobedience (1930), Quit India (1942).',
      'First session of INC was in Bombay (1885) under W.C. Bonnerjee.'
    ],
    solvedExamples: [
      {
        question: 'Who gave the slogan "Do or Die" during the Quit India Movement?',
        solution: 'Mahatma Gandhi at the Bombay session of AICC on August 8, 1942.',
        shortcutTip: 'Quit India = 1942 = "Do or Die" = Gandhi!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'Indian History Complete 1-Shot for AFCAT',
    bookReference: 'Lucent General Knowledge — History Chapter'
  },
  {
    id: 'gk-4',
    subjectId: 'gk',
    title: 'Geography, Science & Current Affairs',
    priority: 'Frequently Asked ⚡',
    estimatedMinutes: 45,
    summary: 'Physical geography, basic science, recent awards, and current events for AFCAT.',
    theoryNotes: [
      'Important Rivers: Ganga (longest in India), Brahmaputra (from Tibet), Godavari ("Dakshin Ganga"), Narmada & Tapi (west-flowing).',
      'Damodar = "Sorrow of Bengal", Kosi = "Sorrow of Bihar".',
      'Solar System: Mercury (closest to Sun, smallest), Venus (hottest, Earth\'s twin in size), Mars (Red Planet), Jupiter (largest), Saturn (rings).',
      'Basic Science: Newton\'s Laws, Ohm\'s Law (V=IR), Photosynthesis, pH scale (7=neutral, <7=acid, >7=base).',
      'India\'s Space: ISRO (founded 1969), Chandrayaan-3 (Aug 2023, soft landing on Moon\'s south pole), Mangalyaan (Mars Orbiter Mission, 2014).'
    ],
    goldenRules: [
      'River nicknames are very frequently asked — memorize them!',
      'Keep track of last 6 months of current affairs: awards, appointments, exercises, new policies.'
    ],
    solvedExamples: [
      {
        question: 'Which river is known as the "Sorrow of Bihar"?',
        solution: 'Answer: Kosi River. (Damodar = Sorrow of Bengal).',
        shortcutTip: 'K for Kosi, K for Bihar\'s Kesar (suffering)!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'Geography & Science Rapid Revision for AFCAT',
    bookReference: 'Lucent GK — Geography & Science Chapters'
  },

  // ================= ADDITIONAL REASONING TOPICS =================
  {
    id: 'reas-3',
    subjectId: 'reasoning',
    title: 'Blood Relations & Direction Sense',
    priority: 'Core Concept 💡',
    estimatedMinutes: 30,
    summary: 'Family tree mapping techniques and compass-based direction problems.',
    theoryNotes: [
      'Blood Relation symbols: Use + for male, - for female. Draw family tree from top to bottom.',
      'Key relationships: Father\'s/Mother\'s brother = Uncle, Father\'s/Mother\'s sister = Aunt, Son\'s wife = Daughter-in-law.',
      'Direction Sense: North is UP. Draw the person\'s movement step by step.',
      'Right turn from North = East, Right from East = South, Right from South = West, Right from West = North.',
      'Left turn from North = West, Left from West = South, etc.',
      'Use Pythagoras theorem (a² + b² = c²) for shortest distance calculation.'
    ],
    goldenRules: [
      'Always draw the family tree diagram — never try to solve blood relations mentally!',
      'For direction problems, always mark North-South-East-West first, then trace the path.'
    ],
    solvedExamples: [
      {
        question: 'Pointing to a woman, a man says "She is the daughter of my wife\'s mother." How is the woman related to the man?',
        solution: 'Wife\'s mother = Mother-in-law. Daughter of mother-in-law = Wife or Wife\'s sister. Since "a woman" (not "my wife") → Wife\'s sister = Sister-in-law.',
        shortcutTip: 'Always trace through intermediate relationships step by step!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'Blood Relations & Direction Sense AFCAT Complete',
    bookReference: 'RS Aggarwal — Blood Relations & Direction Sense Chapters'
  },
  {
    id: 'reas-4',
    subjectId: 'reasoning',
    title: 'Number & Letter Series, Puzzles & Syllogisms',
    priority: 'Frequently Asked ⚡',
    estimatedMinutes: 35,
    summary: 'Number series patterns, letter series, seating arrangements, and logical deductions.',
    theoryNotes: [
      'Number Series patterns: Arithmetic (+2,+4,+6...), Geometric (×2,×3...), Fibonacci (sum of previous two), Prime numbers.',
      'Letter Series: Watch for +1, +2, alternating, reverse patterns. Use EJOTY (E=5, J=10, O=15, T=20, Y=25).',
      'Syllogism rules: "All A are B" → If X is A, then X is B. "Some A are B" → At least one A is B.',
      'No A are B → If X is A, then X is NOT B. "All A are B" does NOT mean "All B are A".',
      'Venn Diagram approach: Draw circles for each category and shade/cross to find valid conclusions.'
    ],
    goldenRules: [
      'For series: Always compute differences first (1st level), then differences of differences (2nd level).',
      'Syllogism: "Some" + "All" can give a definite conclusion, but "Some" + "Some" cannot.'
    ],
    solvedExamples: [
      {
        question: 'Find next: 2, 6, 12, 20, 30, ?',
        solution: 'Differences: 4, 6, 8, 10 → increasing by 2. Next diff = 12. Answer = 30 + 12 = 42. Pattern: n(n+1) → 6×7 = 42.',
        shortcutTip: 'If differences form an AP, the series is quadratic (n² type)!'
      }
    ],
    recommendedVideoUrl: 'https://www.youtube.com/embed/videoseries?list=PL4t_XvWJ9g7E-fM9k3B5Z4G',
    videoTitle: 'Series, Puzzles & Syllogisms AFCAT Reasoning',
    bookReference: 'RS Aggarwal Verbal & Non-Verbal Reasoning'
  }
];
