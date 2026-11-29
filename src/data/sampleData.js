// sample data for the demo - real FUTA data comes after approval

export const SAMPLE_NOTE =
  'Sample data — replace with real FUTA data after demo approval.';

export const COURSES = [
  {
    code: 'MTH 201',
    title: 'Mathematical Methods I',
    dept: 'Mathematical Sciences',
    years: [2024, 2023, 2022, 2021],
  },
  {
    code: 'STA 201',
    title: 'Introduction to Probability',
    dept: 'Statistics',
    years: [2024, 2023],
  },
  {
    code: 'PHY 101',
    title: 'General Physics I',
    dept: 'Physics',
    years: [2024, 2023],
  },
  {
    code: 'CSC 201',
    title: 'Computer Programming I',
    dept: 'Computer Science',
    years: [2024],
  },
];

export const FREE_YEARS = [2024, 2023];
export const PREMIUM_PRICE = '₦500/semester';

export const PAST_QUESTIONS = [
  {
    id: 'mth201-2024-q1',
    course: 'MTH 201',
    year: 2024,
    session: '2023/2024',
    number: 'Question 1',
    marks: 10,
    question:
      'Evaluate the integral ∫ (3x² + 2x − 5) dx, and find the value of the constant of integration C if the curve passes through the point (1, 4).',
    solution: [
      {
        step: 'Integrate term by term',
        text: '∫ 3x² dx = x³, ∫ 2x dx = x², ∫ (−5) dx = −5x. So the general antiderivative is F(x) = x³ + x² − 5x + C.',
      },
      {
        step: 'Use the given point',
        text: 'The curve passes through (1, 4), so F(1) = 4. Substituting: 1³ + 1² − 5(1) + C = 4 → 1 + 1 − 5 + C = 4 → C − 3 = 4.',
      },
      {
        step: 'Solve for C',
        text: 'C = 7. Final answer: F(x) = x³ + x² − 5x + 7.',
      },
    ],
    tip: 'Always apply the condition (the point) AFTER integrating — a common mistake is solving for C first.',
  },
  {
    id: 'mth201-2024-q2',
    course: 'MTH 201',
    year: 2024,
    session: '2023/2024',
    number: 'Question 2',
    marks: 8,
    question:
      'Find the eigenvalues of the matrix A = [[2, 1], [1, 2]]. Show each step.',
    solution: [
      {
        step: 'Set up the characteristic equation',
        text: 'Solve det(A − λI) = 0. A − λI = [[2 − λ, 1], [1, 2 − λ]].',
      },
      {
        step: 'Compute the determinant',
        text: 'det = (2 − λ)(2 − λ) − (1)(1) = (2 − λ)² − 1 = λ² − 4λ + 4 − 1 = λ² − 4λ + 3.',
      },
      {
        step: 'Solve the quadratic',
        text: 'λ² − 4λ + 3 = 0 → (λ − 1)(λ − 3) = 0. Eigenvalues: λ = 1 and λ = 3.',
      },
    ],
    tip: 'For a 2×2 matrix, the eigenvalues always satisfy: sum = trace (4) and product = determinant (3). Check: 1 + 3 = 4 ✓, 1 × 3 = 3 ✓.',
  },
  {
    id: 'sta201-2024-q1',
    course: 'STA 201',
    year: 2024,
    session: '2023/2024',
    number: 'Question 1',
    marks: 6,
    question:
      'A bag contains 4 red balls and 6 blue balls. Two balls are drawn at random without replacement. What is the probability that both balls are red?',
    solution: [
      {
        step: 'First draw',
        text: 'P(first red) = 4/10, since there are 4 red balls out of 10 total.',
      },
      {
        step: 'Second draw (without replacement)',
        text: 'One red ball is gone, so 3 red remain out of 9 total. P(second red | first red) = 3/9 = 1/3.',
      },
      {
        step: 'Multiply',
        text: 'P(both red) = (4/10) × (1/3) = 4/30 = 2/15 ≈ 0.133.',
      },
    ],
    tip: '"Without replacement" changes the second probability — always reduce both the numerator and the denominator.',
  },
  {
    id: 'phy101-2023-q1',
    course: 'PHY 101',
    year: 2023,
    session: '2022/2023',
    number: 'Question 3',
    marks: 8,
    question:
      'A stone is thrown vertically upward with an initial velocity of 20 m/s. Taking g = 10 m/s², calculate (a) the maximum height reached, (b) the time taken to reach that height.',
    solution: [
      {
        step: 'Maximum height (v = 0 at the top)',
        text: 'Use v² = u² − 2gh. At the top v = 0, u = 20, g = 10: 0 = 400 − 20h → h = 400/20 = 20 m.',
      },
      {
        step: 'Time to reach the top',
        text: 'Use v = u − gt. 0 = 20 − 10t → t = 2 s.',
      },
      {
        step: 'Answer',
        text: '(a) Maximum height = 20 m. (b) Time = 2 seconds.',
      },
    ],
    tip: 'At maximum height the velocity is zero — that single fact gives you both answers with two standard equations.',
  },
];

export const TUTORS = [
  {
    id: 'tutor-1',
    name: 'Adaeze O.',
    level: '300 Level',
    dept: 'Mathematical Sciences',
    courses: ['MTH 201', 'STA 201'],
    pricePerHour: 2000,
    rating: 4.8,
    reviews: 23,
    responseTime: '~10 min',
    verified: true,
    bio: 'Helped 20+ students pass MTH 201. Explains step by step, with past-question drills before every test.',
    tag: 'Best for MTH 201',
  },
  {
    id: 'tutor-2',
    name: 'Tunde A.',
    level: '400 Level',
    dept: 'Physics',
    courses: ['PHY 101', 'MTH 201'],
    pricePerHour: 2000,
    rating: 4.9,
    reviews: 41,
    responseTime: '~5 min',
    verified: true,
    bio: 'Final-year Physics student. Patient with beginners — starts from the basics, then moves to exam questions.',
    tag: 'Fastest response',
  },
  {
    id: 'tutor-3',
    name: 'Chiamaka E.',
    level: '200 Level',
    dept: 'Computer Science',
    courses: ['CSC 201', 'MTH 201'],
    pricePerHour: 1500,
    rating: 4.7,
    reviews: 12,
    responseTime: '~15 min',
    verified: false,
    bio: 'Strong in programming and maths. Good for first-year students who want a tutor their own level.',
    tag: 'Budget friendly',
  },
];

export const GRADE_POINTS = [
  { grade: 'A', points: 5, range: '70 – 100' },
  { grade: 'B', points: 4, range: '60 – 69' },
  { grade: 'C', points: 3, range: '50 – 59' },
  { grade: 'D', points: 2, range: '45 – 49' },
  { grade: 'E', points: 1, range: '40 – 44' },
  { grade: 'F', points: 0, range: '0 – 39' },
];

export const GRADE_OPTIONS = ['A', 'B', 'C', 'D', 'E', 'F'];

export const SAMPLE_GPA_COURSES = [
  { id: 'c1', code: 'MTH 201', units: 3, grade: 'B' },
  { id: 'c2', code: 'PHY 101', units: 3, grade: 'A' },
  { id: 'c3', code: 'CSC 201', units: 2, grade: 'C' },
];

export const DEPARTMENTS = [
  'Mathematical Sciences',
  'Statistics',
  'Physics',
  'Computer Science',
  'Chemistry',
  'Biochemistry',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Architecture',
];

export const LEVELS = ['100 Level', '200 Level', '300 Level', '400 Level', '500 Level'];
