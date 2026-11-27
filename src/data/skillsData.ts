import { SkillItem, SkillCategory } from '../types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  'AI and Machine Learning',
  'Programming Languages',
  'Frontend Development',
  'Backend Development',
  'Databases',
  'Data Analytics',
  'Salesforce Administration',
  'Tools and Platforms',
  'Soft Skills',
];

export const SKILLS_DATA: SkillItem[] = [
  // 01 - AI and Machine Learning (Primary Position)
  {
    name: 'LangChain',
    category: 'AI and Machine Learning',
    description: 'LLM orchestration, prompt chaining, document loaders, vector store retrievers, and AI study/business copilot agents.',
    relatedProjects: ['Learnova AI', 'VertexERP AI'],
    featured: true,
  },
  {
    name: 'RAG (Retrieval-Augmented Generation)',
    category: 'AI and Machine Learning',
    description: 'Chunking strategies (1,000+ indexed chunks), contextual embeddings, semantic search with source citations, and synthesized answers.',
    relatedProjects: ['Learnova AI', 'VertexERP AI'],
    featured: true,
  },
  {
    name: 'FAISS',
    category: 'AI and Machine Learning',
    description: 'Dense vector indexing and fast similarity search across high-dimensional document embedding spaces.',
    relatedProjects: ['Learnova AI', 'VertexERP AI'],
    featured: true,
  },
  {
    name: 'TensorFlow',
    category: 'AI and Machine Learning',
    description: 'Deep learning CNN models trained on 1,000+ medical images for multi-disease detection with 90%+ validation accuracy.',
    relatedProjects: ['AI Healthcare Diagnosis'],
    featured: true,
  },
  {
    name: 'OpenCV',
    category: 'AI and Machine Learning',
    description: 'Computer vision preprocessing pipelines: noise filtering, contour extraction, normalization, and Grad-CAM overlay processing.',
    relatedProjects: ['AI Healthcare Diagnosis'],
    featured: false,
  },
  {
    name: 'Scikit-learn',
    category: 'AI and Machine Learning',
    description: 'Supervised & unsupervised predictive ML pipelines, feature transformations, cross-validation, and recommendation engines.',
    relatedProjects: ['Learnova AI'],
    featured: true,
  },
  {
    name: 'LLM Integration (Gemini & Ollama)',
    category: 'AI and Machine Learning',
    description: 'Dual cloud/local LLM orchestration combining Gemini API for fast inference and Ollama local models for complete privacy.',
    relatedProjects: ['Leo AI', 'Learnova AI', 'AI Healthcare Diagnosis'],
    featured: true,
  },

  // 02 - Programming Languages
  {
    name: 'Python',
    category: 'Programming Languages',
    description: 'Primary language for AI/ML pipelines, RAG backends, FastAPI/Flask microservices, automation, and analytics.',
    relatedProjects: ['Learnova AI', 'VertexERP AI', 'Leo AI', 'AI Healthcare Diagnosis', 'ExcelR Track360'],
    featured: true,
  },
  {
    name: 'TypeScript',
    category: 'Programming Languages',
    description: 'Strict end-to-end type safety across enterprise React web applications and REST API contracts.',
    relatedProjects: ['Learnova AI', 'VertexERP AI', 'ExcelR Track360'],
    featured: true,
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'Programming Languages',
    description: 'Modern asynchronous programming, DOM APIs, interactive frontend logic, and web tooling.',
    relatedProjects: ['Learnova AI', 'ExcelR Track360'],
    featured: false,
  },
  {
    name: 'SQL',
    category: 'Programming Languages',
    description: 'Complex multi-table joins, indexing strategies, query optimization, schema migrations, and relational integrity.',
    relatedProjects: ['VertexERP AI', 'Learnova AI', 'ExcelR Track360'],
    featured: true,
  },
  {
    name: 'Java',
    category: 'Programming Languages',
    description: 'Object-oriented architecture, collection frameworks, exception handling, and computer science foundations.',
    featured: false,
  },
  {
    name: 'C++',
    category: 'Programming Languages',
    description: 'Algorithmic problem solving, Standard Template Library (STL), and OOP engineering.',
    featured: false,
  },
  {
    name: 'C',
    category: 'Programming Languages',
    description: 'Foundational systems programming, pointers, memory management, and data structures.',
    featured: false,
  },
  {
    name: 'PHP',
    category: 'Programming Languages',
    description: 'Server-side web scripting, session handling, and relational CRUD applications.',
    featured: false,
  },

  // 03 - Frontend Development
  {
    name: 'React.js',
    category: 'Frontend Development',
    description: 'Component architecture, custom hooks, React 18/19 concurrent rendering, interactive slide viewers, and state management.',
    relatedProjects: ['Learnova AI', 'VertexERP AI', 'ExcelR Track360'],
    featured: true,
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend Development',
    description: 'Utility-first styling, custom dark futuristic design tokens, responsive grids, and refined UI states.',
    relatedProjects: ['Learnova AI', 'VertexERP AI', 'ExcelR Track360'],
    featured: true,
  },
  {
    name: 'HTML5',
    category: 'Frontend Development',
    description: 'Semantic accessibility (WAI-ARIA), multimedia streaming tags, and SEO microdata structures.',
    featured: false,
  },
  {
    name: 'CSS3',
    category: 'Frontend Development',
    description: 'Responsive typography, flexbox/grid architectures, custom animations, and modern CSS variables.',
    featured: false,
  },

  // 04 - Backend Development
  {
    name: 'FastAPI',
    category: 'Backend Development',
    description: 'Async Python backend framework powering 50–80+ high-throughput REST APIs with Pydantic validation and OpenAPI docs.',
    relatedProjects: ['Learnova AI', 'VertexERP AI', 'ExcelR Track360'],
    featured: true,
  },
  {
    name: 'SQLAlchemy & Alembic',
    category: 'Backend Development',
    description: 'Asynchronous ORM modeling, connection pooling, and zero-downtime relational schema migrations.',
    relatedProjects: ['Learnova AI', 'VertexERP AI', 'ExcelR Track360'],
    featured: true,
  },
  {
    name: 'Flask',
    category: 'Backend Development',
    description: 'Lightweight Python WSGI framework serving CNN computer vision inference, PDF report generation, and voice chatbot routes.',
    relatedProjects: ['AI Healthcare Diagnosis'],
    featured: false,
  },
  {
    name: 'REST APIs',
    category: 'Backend Development',
    description: 'Stateless resource architecture, JWT/RBAC authorization, rate limiting, and structured JSON envelopes.',
    relatedProjects: ['Learnova AI', 'VertexERP AI', 'ExcelR Track360'],
    featured: true,
  },
  {
    name: 'Node.js',
    category: 'Backend Development',
    description: 'JavaScript server runtime, Vite build workflows, and full-stack tooling.',
    featured: false,
  },

  // 05 - Databases
  {
    name: 'PostgreSQL',
    category: 'Databases',
    description: 'Enterprise relational database with asyncpg connection pooling, Row-Level Security (RLS), and pgvector HNSW indexing.',
    relatedProjects: ['Learnova AI', 'VertexERP AI', 'ExcelR Track360'],
    featured: true,
  },
  {
    name: 'Redis',
    category: 'Databases',
    description: 'In-memory caching reducing query latency by 40%, session state storage, and Redis Streams message queuing.',
    relatedProjects: ['Learnova AI', 'VertexERP AI'],
    featured: true,
  },
  {
    name: 'MySQL',
    category: 'Databases',
    description: 'Relational schema design, normalized indexing, and transaction integrity.',
    featured: false,
  },
  {
    name: 'SQLite',
    category: 'Databases',
    description: 'Embedded serverless relational store for local desktop AI companions and fast prototyping.',
    relatedProjects: ['Leo AI'],
    featured: false,
  },

  // 06 - Data Analytics
  {
    name: 'Power BI',
    category: 'Data Analytics',
    description: '5+ interactive business intelligence dashboards, DAX calculations, executive KPI scorecards, and AI-assisted visuals.',
    featured: true,
  },
  {
    name: 'Pandas',
    category: 'Data Analytics',
    description: 'Exploratory Data Analysis (EDA), cleaning 5,000+ to 10+ datasets, feature engineering, and aggregation workflows.',
    relatedProjects: ['Learnova AI'],
    featured: true,
  },
  {
    name: 'NumPy',
    category: 'Data Analytics',
    description: 'High-speed vectorized numerical arrays, statistical matrices, and image tensor manipulation.',
    relatedProjects: ['Learnova AI', 'AI Healthcare Diagnosis'],
    featured: false,
  },
  {
    name: 'Matplotlib & Seaborn',
    category: 'Data Analytics',
    description: 'Distribution plots, heatmaps, model performance charts, and analytical visualization storytelling.',
    featured: false,
  },
  {
    name: 'Advanced Microsoft Excel',
    category: 'Data Analytics',
    description: 'Pivot tables, dynamic lookup formulas, data validation, and operational spreadsheet reconciliation.',
    featured: false,
  },
  {
    name: 'Jupyter Notebook',
    category: 'Data Analytics',
    description: 'Interactive computing environment for reproducible EDA experiments and model benchmarking.',
    featured: false,
  },

  // 07 - Salesforce Administration
  {
    name: 'Salesforce CRM & Setup',
    category: 'Salesforce Administration',
    description: 'End-to-end CRM administration supporting sales operations, account setup, feature validation, and governance.',
    featured: true,
  },
  {
    name: 'Salesforce Flow & Automation',
    category: 'Salesforce Administration',
    description: 'Declarative workflow automation utilizing Salesforce Flow, Validation Rules, and Formula Fields.',
    featured: true,
  },
  {
    name: 'Lead & User Management',
    category: 'Salesforce Administration',
    description: 'Lead routing, prospect data accuracy, user provisioning, Roles, Profiles, and Permission Sets.',
    featured: true,
  },
  {
    name: 'Objects, Fields & Layouts',
    category: 'Salesforce Administration',
    description: 'Schema Builder, Object Manager, standard/custom relationships, Page Layouts, and Record Types.',
    featured: false,
  },
  {
    name: 'Reports, Dashboards & Data Loader',
    category: 'Salesforce Administration',
    description: 'Pipeline KPI tracking, executive reports, and bulk record upserts via Data Import Wizard and Data Loader.',
    featured: true,
  },

  // 08 - Tools and Platforms
  {
    name: 'n8n',
    category: 'Tools and Platforms',
    description: 'Visual workflow orchestration and API integration pipelines automating repetitive AI and operational triggers.',
    featured: true,
  },
  {
    name: 'Docker',
    category: 'Tools and Platforms',
    description: 'Multi-stage Dockerfiles, Docker Compose orchestration for FastAPI, PostgreSQL, Redis, and CI/CD delivery.',
    relatedProjects: ['Learnova AI', 'VertexERP AI'],
    featured: true,
  },
  {
    name: 'Git & GitHub',
    category: 'Tools and Platforms',
    description: 'Version control workflows, branching hygiene, pull requests, and open-source project maintenance.',
    featured: true,
  },
  {
    name: 'Vercel',
    category: 'Tools and Platforms',
    description: 'Edge SPA deployment, build optimization, automated previews, and custom domain routing.',
    relatedProjects: ['Learnova AI', 'VertexERP AI'],
    featured: true,
  },

  // 09 - Soft Skills
  {
    name: 'Communication',
    category: 'Soft Skills',
    description: 'Articulating system design decisions, technical trade-offs, and cross-functional documentation across English, Hindi, Kannada & Tamil.',
    featured: true,
  },
  {
    name: 'Problem Solving',
    category: 'Soft Skills',
    description: 'Root-cause debugging, performance profiling, and breaking down complex engineering requirements.',
    featured: true,
  },
  {
    name: 'Critical Thinking',
    category: 'Soft Skills',
    description: 'Evaluating trade-offs in AI reliability, data integrity, security boundaries, and architecture scalability.',
    featured: false,
  },
  {
    name: 'Adaptability',
    category: 'Soft Skills',
    description: 'Transitioning fluidly across AI/ML research, full-stack engineering, and enterprise Salesforce CRM administration.',
    featured: true,
  },
  {
    name: 'Decision Making & Collaboration',
    category: 'Soft Skills',
    description: 'Coordinating with mentors, product teams, and engineers to deliver milestone goals reliably.',
    featured: false,
  },
];
