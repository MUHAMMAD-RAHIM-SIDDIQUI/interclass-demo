// Sample community content for the demo. Nothing here is real.
export const HELP_REQUESTS = [
  {
    id: 'r1',
    name: 'Tolu Adeyemi',
    course: 'CSC 301',
    topic: 'Data Structures: linked lists and trees',
    budget: 2000,
    urgency: 'This week',
    replies: [
      {
        name: 'Adaeze Okonkwo',
        text: 'I can walk you through linked lists on Thursday evening. I tutored CSC 301 last semester.',
        time: '2h ago',
      },
      {
        name: 'David Ibe',
        text: 'Trees clicked for me once I started drawing them out. Happy to share my notes too.',
        time: '1h ago',
      },
    ],
  },
  {
    id: 'r2',
    name: 'Ngozi Eze',
    course: 'MTH 201',
    topic: 'Linear algebra: eigenvalues made simple',
    budget: 1500,
    urgency: 'Before Friday',
    replies: [
      {
        name: 'Fatima Bello',
        text: 'Eigenvalues are just scaling factors. I can show you with a 2x2 example in 30 minutes.',
        time: '3h ago',
      },
    ],
  },
  {
    id: 'r3',
    name: 'Kunle Bakare',
    course: 'EEE 201',
    topic: 'Circuit theory: nodal analysis practice',
    budget: 2500,
    urgency: 'Flexible',
    replies: [],
  },
];

export const STUDY_GROUPS = [
  {
    id: 'g1',
    name: 'CSC 301 Study Group',
    course: 'Data Structures & Algorithms',
    members: 48,
    messages: [
      {
        name: 'Adaeze Okonkwo',
        text: 'Quiz on stacks and queues is on Friday. Who has the 2023 paper?',
        time: '10:24',
      },
      {
        name: 'Tolu Adeyemi',
        text: 'I have it. Uploading the PDF to the group files now.',
        time: '10:31',
      },
      {
        name: 'David Ibe',
        text: 'Can someone explain quicksort partitioning again? My trace keeps going wrong.',
        time: '11:02',
      },
    ],
  },
  {
    id: 'g2',
    name: 'MTH 201 Problem Squad',
    course: 'Linear Algebra',
    members: 32,
    messages: [
      {
        name: 'Fatima Bello',
        text: 'Eigenvalues session tonight at 7pm. Bring one problem each.',
        time: '09:15',
      },
      {
        name: 'Ngozi Eze',
        text: 'I will bring the one from last week tutorial sheet.',
        time: '09:40',
      },
    ],
  },
  {
    id: 'g3',
    name: 'EEE 201 Circuit Crew',
    course: 'Circuit Theory I',
    members: 27,
    messages: [
      {
        name: 'Emeka Nwosu',
        text: 'Nodal analysis cheat sheet is in the files. It saved me in 200L.',
        time: 'Yesterday',
      },
      { name: 'Kunle Bakare', text: 'Thanks, that sheet is gold.', time: 'Yesterday' },
    ],
  },
];
