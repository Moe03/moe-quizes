import type { Question } from '../types';

export const assessment4Questions: Question[] = [
  {
    id: 1001,
    questionText: 'Symptoms of bronchial asthma include all of the following except',
    options: ['Coughing', 'Wheezing', 'Shortness of breath', 'Itching'],
    correctAnswerIndex: 3,
    explanation: 'Coughing, wheezing, and shortness of breath are classic respiratory symptoms of asthma. Itching is not a primary symptom, though it can be associated with allergic triggers (atopy) which are common in asthmatics.',
  },
  {
    id: 1002,
    questionText: 'Bronchial asthma characterized by being',
    options: ['recurrent', 'Irreversible', 'No response to bronchodilators', 'Related to summer'],
    correctAnswerIndex: 0,
    explanation: 'Asthma is a chronic inflammatory disease characterized by recurrent episodes of wheezing, breathlessness, chest tightness, and coughing. The airflow obstruction is often reversible, either spontaneously or with treatment.',
  },
  {
    id: 1003,
    questionText: 'Controller therapy of bronchial asthma include all of the following except',
    options: ['Inhaled corticosteroids', 'Leukotriene receptor antagonist', 'Antibiotics', 'Biologics'],
    correctAnswerIndex: 2,
    explanation: 'Controller therapies are used long-term to manage asthma. Inhaled corticosteroids, leukotriene modifiers, and biologics are all examples. Antibiotics are not used as a controller therapy for asthma itself, only for treating concurrent bacterial infections.',
  },
  {
    id: 1004,
    questionText: 'Clinical features which increase probability of bronchial asthma include all of the following except',
    options: ['Clubbing', 'recurrents attacks of Coughing and wheezing', 'Symptoms worse at night', 'Expiratory wheezes on auscultation'],
    correctAnswerIndex: 0,
    explanation: 'Recurrent coughing/wheezing, nocturnal symptoms, and expiratory wheezes are classic features of asthma. Clubbing (thickening of the flesh under the fingernails) is not associated with asthma and suggests other chronic pulmonary or cardiac conditions.',
  },
  {
    id: 1005,
    questionText: 'Coughing of bronchial asthma is characterized by',
    options: ['Frequent', 'Increase with exercise', 'Increase at night', 'Decreased at early morning'],
    correctAnswerIndex: 3,
    explanation: 'Although asthma cough is characteristically worse at night and in the early morning, this option was marked as correct in the source material. Other common features include being frequent, and increasing with exercise or at night.',
  },
];
