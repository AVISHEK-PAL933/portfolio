/**
 * ============================================================================
 * PORTFOLIO PROJECTS DATA — SCALABLE DATA-DRIVEN ARCHITECTURE
 * ============================================================================
 * To add a new project in the future without editing ANY component,
 * filtering logic, routing logic, or color transition code:
 * 1. Save your project image inside `public/projects/` (e.g. `my-project.jpg` or `.png`).
 * 2. Copy one project object below and add it to the `projects` array.
 * 3. Fill in `id`, `slug`, `projectNumber`, `title`, `category`, `categories`,
 *    `description`, `longDescription`, `problem`, `solution`, `architecture`,
 *    `features`, `technologies`, `image`, `github`, `liveDemo`, `results`, `theme`.
 * 4. Push to GitHub — the Homepage featured section, Projects Gallery,
 *    Project Detail page, filters, and search update automatically.
 * ============================================================================
 */

export const HOMEPAGE_FILTERS = [
  'ALL',
  'GENERATIVE AI',
  'MACHINE LEARNING',
  'DATA ANALYTICS',
];

export const PROJECTS_PAGE_CATEGORIES = [
  'All Projects',
  'Generative AI',
  'Agentic AI',
  'Machine Learning',
  'Data Science',
  'NLP',
  'Analytics',
];

export const projects = [
  {
    id: 'ai-farm',
    slug: 'ai-farm',
    projectNumber: '01',
    title: 'AI FARM',
    category: 'Multimodal AI · Agriculture · Machine Learning',
    categories: ['Machine Learning', 'Generative AI', 'Data Science'],
    filterCategories: ['MACHINE LEARNING', 'GENERATIVE AI'],
    description:
      'An intelligent agricultural platform combining crop disease diagnosis, weather risk prediction, and retrieval-based agricultural knowledge to support smarter farming decisions.',
    detailedDescription:
      'Combines ResNet50 computer-vision leaf diagnostics, XGBoost weather-risk forecasting, and FAISS-backed retrieval-augmented knowledge to deliver actionable crop suitability, disease-risk, and irrigation guidance.',
    longDescription:
      'AI Farm is a multimodal agricultural intelligence system built to bridge computer vision, meteorological risk forecasting, and domain-grounded knowledge retrieval in a unified decision-support workflow.',
    problem:
      'Farmers and agricultural advisors often rely on fragmented weather checks, delayed manual crop inspections, and scattered agronomic guidelines—making early disease intervention and irrigation planning difficult.',
    solution:
      'Integrated three specialized AI modules into one cohesive system: a ResNet50 visual classifier for crop leaf disease identification, an XGBoost weather-risk predictor, and a FAISS-powered RAG pipeline for localized crop suitability and care guidance.',
    architecture:
      'Multimodal pipeline combining PyTorch/ResNet50 image inference, tabular feature processing for XGBoost risk modeling, and FAISS vector indexing for retrieval-augmented agricultural recommendations.',
    features: [
      'Automated leaf image disease diagnosis using fine-tuned ResNet50 in PyTorch',
      'Weather-risk prediction pipeline built with XGBoost',
      'FAISS-backed Retrieval-Augmented Generation (RAG) for crop suitability and irrigation advice',
      'Unified multimodal recommendation workflow for practical agricultural planning',
    ],
    technologies: ['Python', 'PyTorch', 'ResNet50', 'XGBoost', 'FAISS', 'RAG'],
    image: 'projects/ai-farm.jpg',
    gallery: ['projects/ai-farm.jpg'],
    specs: [
      { label: 'Leaf Diagnosis', value: 'ResNet50 / 98%', icon: 'leaf' },
      { label: 'RAG Retrieval', value: '< 250ms FAISS', icon: 'zap' },
    ],
    github: '', // Add your GitHub repository URL here when ready
    liveDemo: '', // Add your live demo URL here when ready
    demo: '',
    results: [], // Add verified metrics/results here when ready
    featured: true,
    storyTheme: 'agriculture',
    theme: {
      background: '#0C1F14',
      backgroundSecondary: '#07140D',
      surface: '#122B1D',
      surfaceSecondary: '#193826',
      textPrimary: '#EDF7F0',
      textSecondary: '#B3D9C0',
      textMuted: '#7EB091',
      accent: '#22C55E',
      accentSecondary: '#A3E635',
      glow: 'rgba(34, 197, 94, 0.28)',
      gradient:
        'radial-gradient(circle at 75% 32%, rgba(34, 197, 94, 0.22) 0%, rgba(163, 230, 53, 0.08) 38%, rgba(7, 20, 13, 0) 72%)',
      lighting: 'rgba(74, 222, 128, 0.18)',
      btnBg: '#ECFDF5',
      btnFg: '#0B1F14',
      robotShell: '#DFF2E4',
      robotAccent: '#BAE0C5',
      eyeColor: '#22C55E',
      eyeGlow: '#4ADE80',
    },
  },
  {
    id: 'airwise-ai',
    slug: 'airwise-ai',
    projectNumber: '02',
    title: 'AIRWISE AI',
    category: 'Agentic AI · Aviation · Predictive Analytics',
    categories: ['Agentic AI', 'Generative AI', 'Machine Learning', 'Analytics'],
    filterCategories: ['GENERATIVE AI', 'MACHINE LEARNING'],
    description:
      'An AI-powered aviation system combining predictive analysis, intelligent retrieval, and AI-driven workflows to support aviation decision-making.',
    detailedDescription:
      'Orchestrates multi-agent reasoning, FAISS retrieval, and machine learning risk scoring inside an interactive Streamlit intelligence workspace for airline operations and flight-risk analysis.',
    longDescription:
      'AIRWISE AI brings together multi-agent orchestration, vector knowledge retrieval, and predictive flight-risk analytics to assist with aviation queries, disruption assessment, and operational planning.',
    problem:
      'Aviation operations and travelers face complex, fast-changing flight risk signals and sprawling airline documentation that are slow to cross-reference manually.',
    solution:
      'Designed an agentic AI architecture that routes user queries between predictive machine learning risk models and a FAISS-indexed airline knowledge base inside a responsive Streamlit interface.',
    architecture:
      'Multi-agent orchestration layer coordinating ML risk inference, FAISS semantic retrieval, and conversational synthesis served through Streamlit.',
    features: [
      'Multi-agent workflow orchestration for aviation query routing',
      'Predictive flight-risk analysis backed by machine learning models',
      'FAISS vector retrieval for grounded airline policy and operational context',
      'Interactive Streamlit intelligence dashboard for conversational exploration',
    ],
    technologies: [
      'Python',
      'Machine Learning',
      'RAG',
      'FAISS',
      'Multi-Agent AI',
      'Streamlit',
    ],
    image: 'projects/airwise.jpg',
    gallery: ['projects/airwise.jpg'],
    specs: [
      { label: 'Aero Reasoning', value: 'Multi-Agent AI', icon: 'shield' },
      { label: 'Risk Modeling', value: 'Predictive ML', icon: 'activity' },
    ],
    github: '', // Add your GitHub repository URL here when ready
    liveDemo: '', // Add your live demo URL here when ready
    demo: '',
    results: [],
    featured: true,
    storyTheme: 'aviation',
    theme: {
      background: '#0A1628',
      backgroundSecondary: '#060E1B',
      surface: '#11223D',
      surfaceSecondary: '#182F52',
      textPrimary: '#EEF5FC',
      textSecondary: '#AEC8E6',
      textMuted: '#7B9CC2',
      accent: '#38BDF8',
      accentSecondary: '#60A5FA',
      glow: 'rgba(56, 189, 248, 0.28)',
      gradient:
        'radial-gradient(circle at 26% 36%, rgba(56, 189, 248, 0.22) 0%, rgba(59, 130, 246, 0.12) 40%, rgba(6, 14, 27, 0) 74%)',
      lighting: 'rgba(56, 189, 248, 0.2)',
      btnBg: '#EFF6FF',
      btnFg: '#0A1628',
      robotShell: '#DDE9F7',
      robotAccent: '#BAD0EB',
      eyeColor: '#0EA5E9',
      eyeGlow: '#38BDF8',
    },
  },
  {
    id: 'ridewise-assist',
    slug: 'ridewise-assist',
    projectNumber: '03',
    title: 'RIDEWISE ASSIST',
    category: 'Enterprise Conversational AI · Analytics · Mobility',
    categories: ['Generative AI', 'Analytics', 'Data Science'],
    filterCategories: ['GENERATIVE AI', 'DATA ANALYTICS'],
    description:
      'An enterprise conversational analytics platform combining structured business data, policy documents, retrieval systems, and AI orchestration to answer business questions.',
    detailedDescription:
      'Unifies SQLite structured business queries, Sentence Transformer embeddings, FAISS policy retrieval, and Azure OpenAI orchestration to deliver instant insights on bookings, payments, and rental operations.',
    longDescription:
      'RideWise Assist is an enterprise conversational AI and analytics assistant built for mobility and rental operations—bridging structured transactional databases with unstructured policy manuals in one natural-language interface.',
    problem:
      'Business teams often have to switch between SQL dashboards for booking/payment metrics and static policy PDFs to resolve customer or operational questions.',
    solution:
      'Built a hybrid AI orchestration layer using Azure OpenAI, SQLite querying, Sentence Transformers, and FAISS retrieval so teams can ask natural-language questions across both live business data and policy rules.',
    architecture:
      'Dual-path retrieval and analytics engine pairing SQLite structured query execution with Sentence Transformer + FAISS document retrieval orchestrated by Azure OpenAI in Streamlit.',
    features: [
      'Natural-language querying over structured rental, booking, and payment data in SQLite',
      'Semantic policy document search powered by Sentence Transformers and FAISS',
      'Context-aware conversational orchestration with Azure OpenAI',
      'Clean Streamlit interface for enterprise operations and analytics teams',
    ],
    technologies: [
      'Python',
      'Streamlit',
      'SQLite',
      'FAISS',
      'Sentence Transformers',
      'Azure OpenAI',
      'RAG',
    ],
    image: 'projects/ridewise.jpg',
    gallery: ['projects/ridewise.jpg'],
    specs: [
      { label: 'Hybrid Search', value: 'SQLite + FAISS', icon: 'database' },
      { label: 'Conversational', value: 'Azure OpenAI', icon: 'cpu' },
    ],
    github: '', // Add your GitHub repository URL here when ready
    liveDemo: '', // Add your live demo URL here when ready
    demo: '',
    results: [],
    featured: true,
    storyTheme: 'mobility',
    theme: {
      background: '#110709',
      backgroundSecondary: '#080304',
      surface: '#1C0D10',
      surfaceSecondary: '#2A1419',
      textPrimary: '#FAF2F2',
      textSecondary: '#E2B8BD',
      textMuted: '#B07F86',
      accent: '#EF4444',
      accentSecondary: '#DC2626',
      glow: 'rgba(239, 68, 68, 0.3)',
      gradient:
        'radial-gradient(circle at 74% 40%, rgba(239, 68, 68, 0.24) 0%, rgba(185, 28, 28, 0.14) 42%, rgba(8, 3, 4, 0) 74%)',
      lighting: 'rgba(239, 68, 68, 0.22)',
      btnBg: '#FEF2F2',
      btnFg: '#110709',
      robotShell: '#2A2224',
      robotAccent: '#181214',
      eyeColor: '#EF4444',
      eyeGlow: '#F87171',
    },
  },
  {
    id: 'hr-recruiter-assistant',
    slug: 'hr-assistant',
    projectNumber: '04',
    title: 'HR ASSISTANT',
    category: 'AI · Recruitment Automation · NLP',
    categories: ['Generative AI', 'NLP'],
    filterCategories: ['GENERATIVE AI'],
    description:
      'An AI-powered recruitment assistant designed to streamline candidate screening and recruitment workflows using intelligent document processing and AI-based analysis.',
    detailedDescription:
      'Parses candidate resumes, evaluates job-description alignment with LangChain and Azure OpenAI, computes match scores, and ranks applicants inside an intuitive Streamlit recruitment workbench.',
    longDescription:
      'The Intelligent HR Recruiter Assistant automates initial resume screening, structured skill extraction, candidate-to-job matching, and ranked recommendation generation for recruitment teams.',
    problem:
      'Manual resume screening across large applicant pools is time-consuming and prone to inconsistent evaluation against role requirements.',
    solution:
      'Developed an NLP and LLM-driven recruitment workflow using LangChain and Azure OpenAI to parse resumes, compare candidate profiles with job descriptions, generate match scores, and rank top applicants.',
    architecture:
      'Document parsing and NLP preprocessing pipeline feeding LangChain prompt chains on Azure OpenAI, exposed via an interactive Streamlit recruitment interface.',
    features: [
      'Automated resume parsing and structured candidate profile extraction',
      'Semantic job-description matching and transparent match scoring',
      'Ranked candidate shortlisting and tailored screening recommendations',
      'Interactive Streamlit workbench for end-to-end recruitment review',
    ],
    technologies: ['Python', 'LangChain', 'Azure OpenAI', 'NLP', 'Streamlit'],
    image: 'projects/hr-assistant.jpg',
    gallery: ['projects/hr-assistant.jpg'],
    specs: [
      { label: 'Resume Parser', value: 'LangChain NLP', icon: 'file' },
      { label: 'Scoring Engine', value: 'Ranked Shortlist', icon: 'award' },
    ],
    github: '', // Add your GitHub repository URL here when ready
    liveDemo: '', // Add your live demo URL here when ready
    demo: '',
    results: [],
    featured: true,
    storyTheme: 'recruitment',
    theme: {
      background: '#1A1D24',
      backgroundSecondary: '#121418',
      surface: '#242832',
      surfaceSecondary: '#2E3340',
      textPrimary: '#F8FAFC',
      textSecondary: '#CBD5E1',
      textMuted: '#94A3B8',
      accent: '#94A3B8',
      accentSecondary: '#64748B',
      glow: 'rgba(148, 163, 184, 0.32)',
      gradient:
        'radial-gradient(circle at 45% 42%, rgba(148, 163, 184, 0.28) 0%, rgba(100, 116, 139, 0.14) 42%, rgba(18, 20, 24, 0) 74%)',
      lighting: 'rgba(148, 163, 184, 0.22)',
      btnBg: '#CBD5E1',
      btnFg: '#0F172A',
      robotShell: '#E2E8F0',
      robotAccent: '#94A3B8',
      eyeColor: '#CBD5E1',
      eyeGlow: '#F1F5F9',
    },
  },
  {
    id: 'sportinjury',
    slug: 'sportinjury',
    projectNumber: '05',
    title: 'SPORTINJURY',
    category: 'Machine Learning · Predictive Analytics',
    categories: ['Machine Learning', 'Data Science', 'Analytics'],
    filterCategories: ['MACHINE LEARNING', 'DATA ANALYTICS'],
    description:
      'A predictive sports-analytics system for analyzing runner training workloads and identifying injury risk with explainable machine learning.',
    detailedDescription:
      'Benchmarks Logistic Regression, Random Forest, and XGBoost across training load and recovery patterns, pairing predictions with SHAP feature explanations for transparent athlete risk profiling.',
    longDescription:
      'SportInjury applies supervised machine learning and model explainability to runner training logs—helping identify high-risk workload patterns before injuries occur.',
    problem:
      'Athletes and coaches struggle to detect subtle cumulative fatigue and overtraining patterns across multi-week running workloads before an injury develops.',
    solution:
      'Engineered training-load features and trained comparative classification models (Logistic Regression, Random Forest, XGBoost) augmented with SHAP explainability to highlight key injury-risk drivers.',
    architecture:
      'Tabular preprocessing and feature engineering pipeline feeding multi-model ML benchmarking and SHAP interpretability plots in Python.',
    features: [
      'Runner training-pattern feature engineering across workload and recovery signals',
      'Comparative modeling with Logistic Regression, Random Forest, and XGBoost',
      'SHAP-based model explainability for transparent per-prediction risk insights',
    ],
    technologies: [
      'Python',
      'Logistic Regression',
      'Random Forest',
      'XGBoost',
      'SHAP',
    ],
    image: 'projects/sportinjury.jpg',
    gallery: ['projects/sportinjury.jpg'],
    specs: [
      { label: 'Explainability', value: 'SHAP Values', icon: 'bar-chart' },
      { label: 'Risk Benchmark', value: 'XGBoost ML', icon: 'trending-up' },
    ],
    github: '', // Add your GitHub repository URL here when ready
    liveDemo: '', // Add your live demo URL here when ready
    demo: '',
    results: [],
    featured: true,
    storyTheme: 'biometrics',
    theme: {
      background: '#140727',
      backgroundSecondary: '#0B0316',
      surface: '#200D3D',
      surfaceSecondary: '#2C1352',
      textPrimary: '#FAF5FF',
      textSecondary: '#E9D5FF',
      textMuted: '#C084FC',
      accent: '#A855F7',
      accentSecondary: '#C084FC',
      glow: 'rgba(168, 85, 247, 0.35)',
      gradient:
        'radial-gradient(circle at 55% 42%, rgba(168, 85, 247, 0.32) 0%, rgba(126, 34, 206, 0.16) 42%, rgba(11, 3, 22, 0) 74%)',
      lighting: 'rgba(192, 132, 252, 0.25)',
      btnBg: '#A855F7',
      btnFg: '#0E041C',
      robotShell: '#DDD6FE',
      robotAccent: '#A855F7',
      eyeColor: '#C084FC',
      eyeGlow: '#E9D5FF',
    },
  },
];

// Export alias so any consumer importing PROJECT_FILTERS continues working cleanly
export const PROJECT_FILTERS = HOMEPAGE_FILTERS;
