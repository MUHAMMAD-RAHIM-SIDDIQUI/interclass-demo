// canned answers for the demo, no real AI call here
export const EXAMPLE_QUESTIONS = [
  'Explain the difference between a stack and a queue.',
  'Solve: Find the derivative of f(x) = x³ + 2x² - 5.',
  'What is the time complexity of binary search?',
  'Explain Kirchhoff’s Voltage Law with an example.',
];

export const SUGGESTED_TOPICS = [
  'Data Structures',
  'Calculus',
  'Circuit Theory',
  'Organic Chemistry',
  'Probability',
  'Thermodynamics',
];

const RESPONSES = [
  {
    match: /stack|queue/i,
    title: 'Stacks vs Queues',
    steps: [
      'A **stack** is a linear data structure that follows the **LIFO** (Last-In-First-Out) principle. Elements are added (push) and removed (pop) from the same end, called the top.',
      'A **queue** follows the **FIFO** (First-In-First-Out) principle. Elements are enqueued at the rear and dequeued from the front.',
      'Use a stack when you need to reverse order or handle recursion (e.g., undo operations). Use a queue for scheduling, BFS traversal, or printer spooling.',
    ],
    final:
      'Stacks use LIFO and are ideal for recursion/undo, while queues use FIFO and are ideal for scheduling/traversal.',
  },
  {
    match: /derivative|differentiat|d\/dx/i,
    title: 'Differentiation Example',
    steps: [
      'Given **f(x) = x³ + 2x² - 5**, apply the power rule: d/dx(xⁿ) = n·xⁿ⁻¹.',
      'Derivative of x³ → 3x².',
      'Derivative of 2x² → 4x.',
      'Derivative of a constant (-5) → 0.',
    ],
    final: "f'(x) = 3x² + 4x.",
  },
  {
    match: /binary search|complexity/i,
    title: 'Binary Search Complexity',
    steps: [
      'Binary search repeatedly halves the search space by comparing the target with the middle element.',
      'After k comparisons, the search space is n / 2ᵏ. We stop when the space is 1, so 2ᵏ = n.',
      'Solving gives k = log₂(n).',
      'Hence the **worst-case time complexity is O(log n)**. Space complexity is O(1) for the iterative version.',
    ],
    final: 'Time: O(log n). Space: O(1) iterative. Requires a sorted array.',
  },
  {
    match: /kirchhoff|kvl/i,
    title: 'Kirchhoff’s Voltage Law (KVL)',
    steps: [
      'KVL states that the algebraic sum of all voltages around any closed loop is zero: **ΣV = 0**.',
      'Consider a loop with a 12V source and two resistors R1 = 4Ω, R2 = 2Ω in series. Total R = 6Ω.',
      'Current I = 12 / 6 = 2A.',
      'Voltage drops: V1 = 2A × 4Ω = 8V, V2 = 2A × 2Ω = 4V. Sum of drops = 12V = source voltage.',
    ],
    final: 'KVL confirms that in any closed loop, source voltage equals the sum of the voltage drops.',
  },
  {
    match: /probability|bayes/i,
    title: 'Probability & Bayes’ Theorem',
    steps: [
      'Bayes’ theorem updates the probability of a hypothesis given new evidence.',
      'Formula: **P(A|B) = [P(B|A) · P(A)] / P(B)**.',
      'Example: A test is 99% accurate for a disease affecting 1% of people. If a person tests positive, the probability they truly have it is not 99%, it is closer to ~50% due to the low base rate.',
      'This is why Bayes’ theorem matters: it corrects for base rates.',
    ],
    final: 'Bayes’ theorem combines prior belief with new evidence to update probabilities.',
  },
];

const FALLBACK = {
  title: 'Study Approach',
  steps: [
    'Great question! Let’s break this into manageable parts.',
    '**Step 1: Identify what’s given.** Note the key data, formulas and definitions related to the topic.',
    '**Step 2: Choose the right method.** Match the question to a known technique (e.g., derivation, analysis, worked example).',
    '**Step 3: Solve step by step.** Show your working, keep units consistent, and cross-check with sample past questions.',
    '**Step 4: Review.** Re-read the question and confirm your answer covers every part.',
  ],
  final:
    'This is a simulated explanation for the Interclass demo. In the full product, this would be answered by a trained AI model with past-question context.',
};

export function getSimulatedResponse(question) {
  for (const r of RESPONSES) {
    if (r.match.test(question)) return r;
  }
  return FALLBACK;
}
