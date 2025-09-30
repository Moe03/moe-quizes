import type { Question } from '../types';

export const respiratoryQuestions: {
  easy: Question[];
  moderate: Question[];
  difficult: Question[];
} = {
  easy: [
    {
      id: 101,
      questionText: 'Which intervention is considered first-line for mild respiratory distress and to prevent alveolar collapse in neonates?',
      options: ['Heliox therapy', 'Immediate intubation', 'Nasal CPAP', 'Inhaled bronchodilators'],
      correctAnswerIndex: 2,
      explanation: 'Nasal CPAP is the first-line intervention for mild respiratory distress to provide continuous positive airway pressure and prevent alveolar collapse.',
    },
    {
      id: 102,
      questionText: 'Which of the following increases risk for RDS?',
      options: ['Prolonged rupture of membranes', 'Maternal diabetes mellitus', 'Maternal hypertension', 'Preeclampsia'],
      correctAnswerIndex: 1,
      explanation: 'Maternal diabetes mellitus can lead to delayed surfactant production in the fetus, increasing the risk for Respiratory Distress Syndrome (RDS).',
    },
    {
      id: 103,
      questionText: 'Meconium aspiration syndrome primarily affects which group of infants?',
      options: ['Extremely preterm infants', 'Infants with cardiac anomalies', 'Infants with congenital diaphragmatic hernia', 'Post-term or term infants with intrauterine distress'],
      correctAnswerIndex: 3,
      explanation: 'Meconium aspiration syndrome is most common in post-term or term infants who experience distress in utero, leading to the passage of meconium.',
    },
    {
      id: 104,
      questionText: 'Which sign is NOT typically a sign of respiratory distress in the newborn?',
      options: ['Grunting', 'Tachypnea', 'Hypertension', 'Chest retractions'],
      correctAnswerIndex: 2,
      explanation: 'Grunting, tachypnea (rapid breathing), and chest retractions are classic signs of respiratory distress. Hypertension is not a typical sign.',
    },
    {
      id: 105,
      questionText: 'Surfactant production is considered mature by approximately which gestational age?',
      options: ['28 weeks', '24 weeks', '40 weeks', '35 weeks'],
      correctAnswerIndex: 3,
      explanation: 'By 35 weeks of gestation, most fetuses have produced enough surfactant to prevent the collapse of alveoli upon breathing.',
    },
    {
      id: 106,
      questionText: 'Which of the following is routinely assessed at 1 and 5 minutes after birth?',
      options: ['APGAR score', 'Ballard score', 'Dubowitz score', 'Glasgow score'],
      correctAnswerIndex: 0,
      explanation: 'The APGAR score is routinely assessed at 1 and 5 minutes to evaluate newborn adaptation.',
    },
  ],
  moderate: [
    {
      id: 201,
      questionText: 'A term infant develops severe respiratory distress after a difficult delivery with low APGAR. Which condition should be highest on the differential?',
      options: ['Transient tachypnea', 'Bronchiolitis', 'Meconium aspiration syndrome', 'TTN'],
      correctAnswerIndex: 2,
      explanation: 'A difficult delivery with low APGAR scores in a term infant points towards meconium aspiration syndrome as a primary cause of severe respiratory distress.',
    },
    {
      id: 202,
      questionText: 'Which prenatal intervention reduces the risk of RDS in preterm labor between 24-34 weeks?',
      options: ['Maternal antibiotics', 'Magnesium sulfate only', 'Immediate cesarean section', 'Antenatal corticosteroids (betamethasone)'],
      correctAnswerIndex: 3,
      explanation: 'Antenatal corticosteroids are given to mothers in preterm labor to accelerate fetal lung maturity and surfactant production, reducing the risk of RDS.',
    },
    {
      id: 203,
      questionText: 'Best initial management for a newborn with suspected RDS is:',
      options: ['Provide supplemental oxygen and consider CPAP', 'Immediate full karyotype', 'Exchange transfusion', 'High-dose antibiotics'],
      correctAnswerIndex: 0,
      explanation: 'The initial management for suspected Respiratory Distress Syndrome (RDS) involves respiratory support with supplemental oxygen and CPAP to maintain lung function.',
    },
    {
      id: 204,
      questionText: 'A late preterm infant (35 weeks) develops tachypnea and mild retractions shortly after birth. Chest X-ray shows hyperinflation and perihilar streaking. What is the most likely diagnosis?',
      options: ['Respiratory distress syndrome (RDS)', 'Transient tachypnea of the newborn (TTN)', 'Pneumonia', 'Congenital diaphragmatic hernia'],
      correctAnswerIndex: 1,
      explanation: 'The clinical picture and X-ray findings in a late preterm infant are classic for Transient Tachypnea of the Newborn (TTN), caused by retained fetal lung fluid.',
    },
     {
      id: 205,
      questionText: 'A neonate on mechanical ventilation develops sudden respiratory deterioration with asymmetric breath sounds and hypoxia. What is the most likely complication?',
      options: ['Pulmonary hemorrhage', 'Pneumothorax', 'TTN', 'Pulmonary hypoplasia'],
      correctAnswerIndex: 1,
      explanation: 'Sudden deterioration with asymmetric breath sounds in a ventilated neonate is highly suggestive of a pneumothorax, a common complication of positive pressure ventilation.',
    }
  ],
  difficult: [
    {
      id: 301,
      questionText: 'A term infant born through meconium-stained fluid has low APGAR scores and requires resuscitation. On day 1 develops patchy infiltrates on chest X-ray, hypoxia despite oxygen. What is the best immediate management?',
      options: ['Start routine feeding and observe', 'Immediate thoracotomy', 'Supportive care, consider intubation and mechanical ventilation; treat as meconium aspiration syndrome', 'Immediate surfactant only'],
      correctAnswerIndex: 2,
      explanation: 'This clinical scenario is classic for severe meconium aspiration syndrome, which requires comprehensive supportive care, including mechanical ventilation.',
    },
    {
      id: 302,
      questionText: 'A newborn with scaphoid abdomen and severe respiratory distress is noted; bowel sounds are heard in the chest. What is the most likely diagnosis and the immediate management?',
      options: ['Pneumonia; antibiotics', 'Congenital diaphragmatic hernia; intubate and avoid bag-mask ventilation, decompression as needed, surgical repair later', 'CDH; immediate chest tube', 'TTN; oxygen therapy'],
      correctAnswerIndex: 1,
      explanation: 'A scaphoid abdomen and bowel sounds in the chest are hallmark signs of a congenital diaphragmatic hernia (CDH). Immediate management is crucial to stabilize the infant for surgery.',
    },
    {
      id: 303,
      questionText: 'A male infant born at 29 weeks gestation has progressive respiratory distress within minutes of birth. X-ray shows diffuse reticulogranular pattern with air bronchograms. Which is the most likely diagnosis and the best next step?',
      options: ['TTN; observe only', 'Congenital pneumonia; immediate antibiotics only', 'RDS; administer exogenous surfactant and mechanical ventilation', 'Pneumothorax; chest tube'],
      correctAnswerIndex: 2,
      explanation: 'The presentation of a 29-week preterm infant with classic X-ray findings indicates severe Respiratory Distress Syndrome (RDS) due to surfactant deficiency. The standard of care is surfactant administration and mechanical ventilation.',
    },
    {
      id: 304,
      questionText: 'A preterm infant on CPAP shows increasing oxygen requirement, hypotension, and blood-stained secretions. CXR reveals diffuse haziness. What complication should be suspected and managed urgently?',
      options: ['MAS; steroids', 'Pneumothorax; observe', 'TTN; diuretics', 'Pulmonary hemorrhage; supportive resuscitation and ventilation'],
      correctAnswerIndex: 3,
      explanation: 'This combination of symptoms in a preterm infant on CPAP is highly concerning for pulmonary hemorrhage, a life-threatening condition requiring immediate resuscitation and ventilation support.',
    },
  ],
};

export const jaundiceQuestions: {
  easy: Question[];
  moderate: Question[];
  difficult: Question[];
} = {
  easy: [
     {
      id: 401,
      questionText: 'Which of the following is correct about Neonatal Jaundice?',
      options: ['Physiologic jaundice appears after 24 hours of life', 'Pathologic jaundice always appears after 72 hours', 'Phototherapy is contraindicated in indirect hyperbilirubinemia', 'Kernicterus occurs with low bilirubin levels'],
      correctAnswerIndex: 0,
      explanation: 'Physiologic jaundice typically appears after 24 hours, peaks around days 3-5, and resolves without intervention.',
    },
    {
      id: 2,
      questionText: 'Physiologic jaundice usually appears:',
      options: ['At birth', 'On day 1 of life', 'After 24 hours of life', 'After 2 weeks of life'],
      correctAnswerIndex: 2,
      explanation: 'Physiologic jaundice typically appears after 24 hours and peaks at days 3-5.',
    },
  ],
  moderate: [
    {
      id: 501,
      questionText: 'A newborn presents with jaundice within 12 hours of birth. Which is the next best step?',
      options: ['Reassure parents', 'Evaluate for pathologic hyperbilirubinemia', 'Start routine follow up only', 'Discharge home immediately'],
      correctAnswerIndex: 1,
      explanation: 'Jaundice appearing within the first 24 hours is considered pathologic and requires immediate evaluation to determine the cause and prevent complications.',
    },
    {
      id: 3,
      questionText: 'Which of the following is the most common immune cause of neonatal hemolysis?',
      options: ['Rh incompatibility', 'Kell incompatibility', 'ABO incompatibility', 'Duffy incompatibility'],
      correctAnswerIndex: 2,
      explanation: 'ABO incompatibility, usually type O mother with type A or B infant, is the most common cause.',
    },
    {
      id: 6,
      questionText: 'Which laboratory finding suggests immune-mediated hemolysis?',
      options: ['Low unconjugated bilirubin', 'Negative Coombs test', 'Positive direct Coombs test', 'Normal reticulocyte count'],
      correctAnswerIndex: 2,
      explanation: 'Immune-mediated hemolysis is confirmed by a positive direct Coombs test.',
    },
  ],
  difficult: [
    {
      id: 601,
      questionText: 'A 3-day-old term infant is admitted with jaundice, poor feeding, and dark urine. Examination shows hepatosplenomegaly and persistent acholic stools. What is the most likely diagnosis?',
      options: ['Physiologic jaundice', 'Breast milk jaundice', 'Biliary atresia', 'Hemolytic disease of the newborn'],
      correctAnswerIndex: 2,
      explanation: 'Conjugated hyperbilirubinemia with acholic (pale) stools and an enlarged liver and spleen strongly suggests biliary atresia, a serious condition requiring surgical intervention.',
    },
    {
      id: 4,
      questionText: "Which of the following best describes 'bronze baby syndrome'?",
      options: [
        'Grayish-brown skin discoloration during phototherapy with conjugated hyperbilirubinemia',
        'Skin rash due to sepsis',
        'Bruising due to cephalohematoma',
        'Kernicterus manifestation',
      ],
      correctAnswerIndex: 0,
      explanation: 'Bronze baby syndrome occurs with direct hyperbilirubinemia during phototherapy.',
    },
     {
      id: 8,
      questionText: 'A neonate develops jaundice on day 3 of life. Lab results: unconjugated bilirubin 15 mg/dL, negative Coombs test, normal RBC morphology. What is the most likely diagnosis?',
      options: [
          'Rh incompatibility',
          'ABO incompatibility',
          'G6PD deficiency',
          'Hereditary spherocytosis'
      ],
      correctAnswerIndex: 2,
      explanation: 'A negative Coombs test with normal RBC morphology and unconjugated hyperbilirubinemia points to enzyme deficiency such as G6PD.'
    }
  ],
};
