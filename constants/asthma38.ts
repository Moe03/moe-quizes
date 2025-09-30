import type { Question } from '../types';

export const asthma38Questions: Question[] = [
  {
    id: 38201,
    questionText: 'In an asthmatic child, which of the following is an indication for a chest x-ray?',
    options: ['O2 saturation is less than 95%', 'Tachypnea', 'High grade fever', 'Audible wheezing'],
    correctAnswerIndex: 2,
    explanation: 'A chest X-ray is not routinely needed for an asthma exacerbation but is indicated when there is a suspicion of a complication or an alternative diagnosis, such as pneumonia. A high-grade fever would raise suspicion for pneumonia.',
  },
  {
    id: 38202,
    questionText: 'In an exacerbation of asthma, what is the initial treatment?',
    options: ['Short acting B2 agonist every 20 minutes for 1 hour', 'Short acting B2 agonist every 20 minutes for 2 hours', 'Inhaled Corticosteroids for 1 hour', 'Inhaled Corticosteroids for 2 hours'],
    correctAnswerIndex: 0,
    explanation: 'The first-line treatment for an acute asthma exacerbation is the frequent administration of a short-acting beta-2 agonist (SABA), such as albuterol, typically given every 20 minutes for up to three doses in the first hour.',
  },
  {
    id: 38203,
    questionText: 'In an exacerbation of asthma, what is the initial use of inhaled albuterol?',
    options: ['Inhaled albuterol every 20 minutes for 1 hour', 'Inhaled albuterol every 20 minutes for 2 hours', 'A single dose of inhaled albuterol', 'Continuous nebulization for 30 minutes'],
    correctAnswerIndex: 0,
    explanation: 'For an acute asthma exacerbation, the standard initial management involves giving inhaled albuterol (a SABA) every 20 minutes for the first hour to achieve rapid bronchodilation.',
  },
];