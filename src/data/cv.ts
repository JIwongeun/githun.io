export interface CvEntry {
  title: string;
  period?: string;
  subtitle?: string;
  details?: string[];
  academicFacts?: { label: string; value: string }[];
  anchor?: string;
  completion?: string;
  institutionName?: string;
  role?: string;
  statusChange?: { effectiveMonth: string; role: string; period: string };
  advisor?: string;
  projectSlug?: string;
  institution?: 'inu' | 'unist';
  researchQuestion?: string;
  featuredContribution?: string;
  patentApplication?: {
    title: string;
    number: string;
    filed: string;
    jurisdictionLabel: string;
    role: string;
  };
  relatedExperienceIds?: string[];
}

export interface CvGroup {
  slug: string;
  title: string;
  entries: CvEntry[];
}

export interface CvSection {
  slug: string;
  title: string;
  entries: CvEntry[];
  groups?: CvGroup[];
}

// Section order and wording follow the current English CV.
export const cvSections: CvSection[] = [
  {
    slug: 'education',
    title: 'Education',
    entries: [
      {
        title: 'Incheon National University',
        institution: 'inu',
        period: 'Mar 2021 – Feb 2027',
        subtitle: 'B.S. in Computer Science and Engineering',
        completion: 'Expected Feb. 2027',
        academicFacts: [
          { label: 'Cumulative GPA', value: '4.29 / 4.5' },
          { label: 'Major GPA', value: '4.45 / 4.5' },
          { label: 'Credits earned', value: '137 / 140 required (through Spring 2026)' },
        ],
      },
    ],
  },
  {
    slug: 'internships',
    title: 'Internships',
    entries: [
      {
        title: 'Ubiquitous Artificial Intelligence Lab (UAI Lab)',
        anchor: 'uai-lab',
        institution: 'unist',
        institutionName: 'Ulsan National Institute of Science and Technology',
        period: 'Jan 2027 (expected)',
        role: 'Incoming Undergraduate Research Intern',
        statusChange: {
          effectiveMonth: '2027-01',
          role: 'Undergraduate Research Intern',
          period: 'Jan 2027 – Present',
        },
        advisor: 'Prof. Taesik Gong',
      },
      {
        title: 'Bio-inspired and ADvanced AI Lab (BADA Lab)',
        anchor: 'bada-lab',
        institution: 'inu',
        institutionName: 'Incheon National University',
        period: 'Jul 2024 – Aug 2026',
        role: 'Undergraduate Researcher',
        advisor: 'Prof. Jaegyoon Ahn',
        details: [
          'Attended regular lab seminars on core concepts in machine learning and deep learning.',
          'Presented reviews of papers on recommender systems and ran movie rating prediction experiments.',
          'Researched ontologies that organize table and text data into shared concepts and relations.',
          'Designed an agent pipeline that uses retrieved documents and the current chat context to generate responses.',
          'Contributed to a workplace chatbot project using a locally hosted LLM.',
          'Operated Linux servers and managed research pipelines for computational analysis.',
        ],
      },
    ],
  },
  {
    slug: 'projects',
    title: 'Project Experience',
    entries: [
      {
        title: 'SAVA Workplace Chatbot',
        period: 'Jan 2026 – Aug 2026',
        projectSlug: 'sava',
        featuredContribution: 'Developed document retrieval and context management to generate answers grounded in source passages.',
        patentApplication: {
          title: 'Comprehensive operation method of structured AI agents and Electronic Device supporting the same',
          number: '10-2026-0129073',
          filed: '2026-07-14',
          jurisdictionLabel: 'Korean',
          role: 'Co-inventor',
        },
        details: [
          'Contributed to a workplace chatbot using a locally hosted LLM for document search and question answering.',
          'Implemented passage-level search and used file and folder summaries to find relevant material.',
          'Used earlier messages and user preferences to interpret requests and asked clarifying questions when needed.',
        ],
      },
      {
        title: 'Industry Capstone Project in Titanium Casting Control',
        period: 'Sep 2025 – Jun 2026',
        projectSlug: 'titanium-casting-control',
        featuredContribution: "Linked the model to a teammate's PLC interface and tested real-time control and process sequences on site.",
        details: [
          "Developed a model to predict electrical current in the titanium casting process and served as the team's industry liaison.",
          'Analyzed data with company input, selected and trained a model, and created augmented data for evaluation.',
          'Collected team requests and updates, wrote reports, and led meetings with the industry partner.',
        ],
      },
    ],
  },
  {
    slug: 'research-interests',
    title: 'Research Interests',
    entries: [
      {
        title: 'LLM Agents',
        researchQuestion: 'When should an agent search, and when should it ask a question?',
        relatedExperienceIds: ['sava', 'bada-lab'],
        details: ['Systems that interact with users, retrieve relevant information, and carry out practical tasks.'],
      },
      {
        title: 'Memory and Cognition',
        researchQuestion: 'How should an on-device agent decide which memories to keep, revise, or forget?',
        relatedExperienceIds: ['sava'],
        details: ['Agent memory structures inspired by human cognition for reasoning and action.'],
      },
      {
        title: 'Recommender Systems and Personalization',
        researchQuestion: 'When does a new choice reveal a lasting change in someone’s preferences?',
        relatedExperienceIds: ['bada-lab'],
        details: ['Understanding preferences from user histories and adapting to current goals and context.'],
      },
    ],
  },
  {
    slug: 'honors',
    title: 'Honors',
    entries: [
      { title: 'Academic Merit Scholarship', institution: 'inu', period: 'Spring 2025' },
      { title: 'Academic Merit Scholarship', institution: 'inu', period: 'Fall 2024' },
      { title: 'Academic Merit Scholarship', institution: 'inu', period: 'Spring 2024' },
    ],
  },
  {
    slug: 'others',
    title: 'Others',
    entries: [],
    groups: [
      {
        slug: 'activities',
        title: 'Activities',
        entries: [
          {
            title: 'GDGoC Incheon National University',
            period: 'Sep 2024 – Aug 2025',
            subtitle: 'AI Study Organizer',
            details: ['Organized machine learning study groups, DACON exercises, and paper seminars.'],
          },
          {
            title: 'Volunteer Coding Instructor',
            period: 'Mar 2024 – Jun 2025',
            details: ['Provided data science instruction at Mansu High School on two occasions.'],
          },
        ],
      },
      {
        slug: 'certifications',
        title: 'Certifications',
        entries: [
          { title: 'TOEIC Listening and Reading, 735/990 (Listening 395, Reading 340)', period: 'Nov 2026' },
          { title: 'LG Aimers, Cohort 9 (Completed Phases 1 and 2)', period: 'Jun 2026 – Sep 2026' },
          { title: 'Advanced Data Analytics Semi-Professional (ADsP)', period: 'Sep 2025' },
          { title: 'AICE Associate (AI Certificate for Everyone)', period: 'Jun 2025' },
          { title: 'Korean History Proficiency Test, Level 1', period: 'Jun 2023' },
        ],
      },
    ],
  },
];
