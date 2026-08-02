import { BookRecommendation } from '../types';

export const RECOMMENDED_BOOKS: BookRecommendation[] = [
  {
    id: 'book-1',
    title: 'AFCAT (Air Force Common Admission Test) Pathfinder',
    author: 'Arihant Experts',
    subjectId: 'all',
    rating: 4.8,
    whyEssential: 'The most comprehensive single-volume preparation guide tailored specifically for AFCAT exam syllabus.',
    mustReadChapters: [
      'Chapter 3: General Awareness - Defence Forces Capsule',
      'Chapter 7: Verbal Ability - Spotting Errors & Idioms',
      'Chapter 12: Numerical Ability - Time & Work / Speed Distance',
      'Chapter 16: Military Aptitude & Non-Verbal Reasoning'
    ],
    studyStrategy: 'Solve the chapter-end practice sets and past 5 years solved papers included in this book.'
  },
  {
    id: 'book-2',
    title: 'Objective General English',
    author: 'S.P. Bakshi',
    subjectId: 'english',
    rating: 4.9,
    whyEssential: 'Gold standard for English grammar rules, idioms, prepositions, and vocabulary for defence exams.',
    mustReadChapters: [
      'Unit 1: Function of Tenses & Subject-Verb Agreement',
      'Unit 3: Prepositions & Clauses',
      'Unit 5: Synonyms, Antonyms & One-Word Substitutions'
    ],
    studyStrategy: 'Focus heavily on the revision exercises for Subject-Verb Agreement and Preposition errors.'
  },
  {
    id: 'book-3',
    title: 'Quantitative Aptitude for Competitive Exams',
    author: 'Dr. R.S. Aggarwal',
    subjectId: 'math',
    rating: 4.7,
    whyEssential: 'Detailed topic-wise concept clarity and solved examples for every arithmetic topic tested in AFCAT.',
    mustReadChapters: [
      'Chapter 15: Time and Work & Pipes and Cisterns',
      'Chapter 17: Time, Speed and Distance & Trains',
      'Chapter 10: Profit and Loss & Discount',
      'Chapter 22: Simple and Compound Interest'
    ],
    studyStrategy: 'Practice Level-1 and Level-2 questions to build speed and accuracy.'
  },
  {
    id: 'book-4',
    title: 'A Modern Approach to Verbal & Non-Verbal Reasoning',
    author: 'Dr. R.S. Aggarwal',
    subjectId: 'reasoning',
    rating: 4.8,
    whyEssential: 'Unmatched practice material for spatial reasoning, pattern completion, dot situation, and analogies.',
    mustReadChapters: [
      'Section II: Non-Verbal Reasoning (Figure Series & Pattern Completion)',
      'Chapter 4: Coding-Decoding',
      'Chapter 9: Venn Diagrams & Syllogism'
    ],
    studyStrategy: 'Time yourself while solving non-verbal figure sets (aim for 20 seconds per question).'
  }
];
