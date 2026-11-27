/**
 * ============================================================================
 * PROFILE, SKILLS, EXPERIENCE & CONTACT CONFIGURATION
 * ============================================================================
 * Update your LinkedIn URL, GitHub URL, Skills, or Experience here anytime.
 * Leave `linkedin` or `github` empty ('') if you don't want to link them yet.
 * ============================================================================
 */

export const PROFILE = {
  monogram: 'AP',
  name: 'Avishek Pal',
  tagline: 'Data Science · Machine Learning · Generative AI',
  heroHeadline: ['BUILDING', 'INTELLIGENCE', 'FOR THE REAL WORLD.'],
  heroDescription:
    'I transform data into intelligent systems, meaningful insights, and practical AI applications.',
  aboutDescription:
    'Data Science professional with a mathematics background and experience developing machine learning and Generative AI applications. Interested in building practical AI systems, intelligent automation, and data-driven solutions.',
  portraitPath: 'images/profile.jpg',
  resumePath: 'resume.pdf',
  email: 'dpavishekpal@gmail.com',
  // Replace the empty strings below with your actual profile URLs when ready:
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-username/'
  github: '',   // e.g. 'https://github.com/your-username'
  location: 'Bengaluru & Kolkata, India',
};

export const EDUCATION = [
  {
    degree: 'M.Sc. Data Science',
    institution: 'CHRIST (Deemed to be University), Bengaluru',
    period: '2025–Present',
    highlight: 'Graduate specialization in statistical modeling, machine learning, and generative AI systems.',
  },
  {
    degree: 'B.Sc. Mathematics',
    institution: 'University of Calcutta',
    period: '2020–2024',
    highlight: 'Foundational training in mathematical analysis, linear algebra, probability, and quantitative reasoning.',
  },
];

export const SKILL_GROUPS = [
  {
    index: '01',
    title: 'DATA & PROGRAMMING',
    items: ['Python', 'SQL', 'Pandas', 'NumPy', 'Data Processing'],
  },
  {
    index: '02',
    title: 'MACHINE LEARNING',
    items: [
      'Machine Learning',
      'Classification',
      'Regression',
      'Clustering',
      'XGBoost',
      'PyTorch',
      'Model Evaluation',
    ],
  },
  {
    index: '03',
    title: 'GENERATIVE AI',
    items: [
      'LLMs',
      'RAG',
      'LangChain',
      'Azure OpenAI',
      'AI Applications',
      'AI Agents',
    ],
  },
  {
    index: '04',
    title: 'DATA ANALYTICS',
    items: [
      'Power BI',
      'Streamlit',
      'Data Visualization',
      'Dashboard Development',
    ],
  },
  {
    index: '05',
    title: 'CLOUD & TOOLS',
    items: ['Azure', 'Git', 'GitHub'],
  },
];

export const EXPERIENCES = [
  {
    role: 'AI Solutions Developer Intern',
    company: 'D P Trading Company',
    period: 'September 2025 – August 2026',
    location: 'Kolkata, India',
    responsibilities: [
      'Built PaintIQ AI using Python, Streamlit and Gemini API.',
      'Developed AI-powered room paint preview functionality.',
      'Cleaned and transformed shade catalogue data into CIELAB colour space.',
      'Analyzed colour similarity to generate data-driven recommendations.',
      'Automated paint quantity and cost calculations.',
      'Gathered requirements from client stakeholders.',
      'Delivered a working proof of concept.',
    ],
  },
];
