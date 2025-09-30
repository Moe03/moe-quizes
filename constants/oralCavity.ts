import type { Question } from '../types';

export const oralCavityQuestions: Question[] = [
  {
    id: 20001,
    questionText: 'What is an important issue for a newborn with cleft lip and palate?',
    options: ['Feeding difficulty', 'Hearing loss', 'Excessive sleeping', 'Delayed tooth eruption'],
    correctAnswerIndex: 0,
    explanation: 'Infants with cleft lip and palate often have difficulty creating a seal around the nipple, leading to significant feeding challenges.',
  },
  {
    id: 20002,
    questionText: 'At what age is surgical repair for Cleft Lip typically performed?',
    options: ['At birth', '3 months', '6 months', '12 months'],
    correctAnswerIndex: 1,
    explanation: 'Surgical repair for a cleft lip is generally done at around 3 months of age, often following the "rule of 10s".',
  },
  {
    id: 20003,
    questionText: 'At what age is surgical repair for Cleft Palate typically performed?',
    options: ['3 months', '6 months', '12 months', '18 months'],
    correctAnswerIndex: 2,
    explanation: 'Cleft palate repair is usually performed later than cleft lip repair, typically around 12 months, to allow for palatal growth but before significant speech development.',
  },
  {
    id: 20004,
    questionText: 'What is the recommended treatment for stomatitis with viral infection symptoms (like Herpetic gingivostomatitis)?',
    options: ['Antibiotics like Amoxicillin', 'Antifungals like Nystatin', 'Antivirals like Acyclovir', 'Topical corticosteroids'],
    correctAnswerIndex: 2,
    explanation: 'For viral stomatitis, especially caused by Herpes Simplex Virus, an antiviral medication such as Acyclovir is the appropriate treatment.',
  },
  {
    id: 20005,
    questionText: 'A 1-week old neonate, exclusively breast-fed, presents with oral thrush. What is the most important cause to consider?',
    options: ['Chronic use of antibiotics by the mother', 'Chronic diarrhea in the infant', 'Maternal vaginal yeast infection', 'Nipple infection (yeast)'],
    correctAnswerIndex: 3,
    explanation: 'Oral thrush in a breastfed infant is often passed back and forth between the baby\'s mouth and the mother\'s nipple. Treating both is crucial.',
  },
  {
    id: 20006,
    questionText: 'What is the most common oral lesion associated with acute infections like measles?',
    options: ['Herpetic gingivostomatitis', 'Thrush stomatitis', 'Gangrenous stomatitis', 'Catarrhal stomatitis'],
    correctAnswerIndex: 3,
    explanation: 'Catarrhal stomatitis, along with Koplik spots, is a characteristic oral finding in the prodromal phase of measles.',
  },
  {
    id: 20007,
    questionText: 'What is the correct dose of Acyclovir for treating Herpetic gingivostomatitis in children?',
    options: [
      '15-20 mg/kg/dose every 6 hours for 5-7 days',
      '5-10 mg/kg/dose every 8 hours for 3 days',
      '25 mg/kg/dose once daily for 10 days',
      '10 mg/kg/dose every 12 hours for 5 days',
    ],
    correctAnswerIndex: 0,
    explanation: 'The recommended dosage of Acyclovir for herpetic gingivostomatitis is 15-20 mg/kg/dose given four times a day (every 6 hours) for 5 to 7 days.',
  },
];
