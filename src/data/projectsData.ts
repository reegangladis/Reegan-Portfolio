import { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'learnova-ai',
    slug: 'learnova-ai',
    title: 'Learnova AI',
    subtitle: 'AI-Powered Learning Management System (LMS)',
    category: 'Artificial Intelligence',
    featured: true,
    description:
      'Engineered an enterprise Learning Management System featuring interactive slide viewers, HD video lectures, real-time assessments, an AI Study Copilot (RAG, LangChain, FAISS), and ML-driven personalized learning recommendations.',
    problem:
      'Traditional LMS solutions deliver static content with generic one-size-fits-all curricula, failing to provide contextual study assistance or early identification of struggling learners.',
    objectives: [
      'Engineered an interactive LMS featuring slide decks (PPT), video lectures, academic calendars, and timed self-assessments.',
      'Build 50+ asynchronous REST APIs using FastAPI, PostgreSQL, Alembic, and Redis with connection pooling and caching.',
      'Implement an AI Study Copilot using RAG, LangChain, and FAISS indexing 1,000+ document chunks with source citations.',
      'Integrate Track360 instructor management views with strict RBAC student route isolation.',
    ],
    solution:
      'Built an end-to-end AI Learning Platform with FastAPI, PostgreSQL, Redis (reducing query latency by 40%), React 18, and an AI Study Copilot grounded in FAISS vector similarity retrieval.',
    technologies: [
      'Python',
      'FastAPI',
      'React.js',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'SQLAlchemy',
      'Alembic',
      'LangChain',
      'FAISS',
    ],
    highlights: [
      'Engineered an LMS featuring interactive slide viewers (PPT), HD video lectures, academic calendar, and real-time assessments.',
      'Developed 50+ asynchronous REST APIs using FastAPI, PostgreSQL, Alembic, and Redis, reducing query latency by 40% via connection pooling and caching.',
      'Implemented an AI Study Copilot using RAG, LangChain, and FAISS, indexing 1,000+ document chunks with verifiable source citations.',
      'Integrated ML-powered personalized learning recommendations alongside Track360 instructor suite for monitoring student progress.',
    ],
    architecture: {
      overview: 'Decoupled Full-Stack LMS Architecture with Vector Retrieval (FAISS) & Redis Acceleration',
      components: [
        'Web Client: React 18, Strict TypeScript, Tailwind CSS, TanStack Query, Vitest (69/69 tests)',
        'Core Async API: FastAPI, PostgreSQL 16, SQLAlchemy 2.0 Async, Alembic migrations, Redis caching',
        'AI Study Copilot: LangChain orchestration, FAISS vector store (1,000+ document chunks), citation attribution',
        'Track360 Instructor Suite: Student enrollment governance, gradebooks, and role-isolated operational views',
      ],
    },
    challenges: [
      'Maintaining 40% faster database response latency under concurrent assessment and video streaming loads.',
      'Grounding RAG study copilot responses cleanly to cited course chunks without hallucinating syllabus facts.',
    ],
    verifiedOutcomes: [
      'Deployed production web client live on Vercel (learnova-ai-two.vercel.app) with open-source codebase on GitHub.',
      'Reduced API query latency by 40% utilizing Redis caching and asyncpg connection pooling.',
      'Verified 69/69 automated Vitest frontend test suite passing cleanly.',
    ],
    githubUrl: 'https://github.com/reegangladis/Learnova-AI',
    liveUrl: 'https://learnova-ai-two.vercel.app',
  },
  {
    id: 'vertexerp-ai',
    slug: 'vertexerp-ai',
    title: 'VertexERP AI',
    subtitle: 'Enterprise AI-Powered ERP Platform',
    category: 'Enterprise Applications',
    featured: true,
    description:
      'Built VertexERP AI, a scalable multi-tenant enterprise ERP platform integrating 10+ business modules (HR, Finance, Inventory, Procurement, CRM) with 80+ REST APIs, RAG AI Copilot, Docker, and CI/CD.',
    problem:
      'Legacy enterprise ERP software is notoriously monolithic, difficult to navigate, lacks intelligent automation, and creates bottlenecks when teams query cross-departmental ledgers and inventory.',
    objectives: [
      'Design a multi-tenant modular ERP core covering HR, CRM, Inventory, Procurement, Finance, and Analytics.',
      'Develop 80+ high-throughput REST APIs using FastAPI, PostgreSQL Row-Level Security (RLS), SQLAlchemy, JWT, and RBAC.',
      'Implement an AI Copilot powered by RAG, LangChain, and FAISS for scalable enterprise query automation.',
      'Containerize deployment workloads with Docker Compose and CI/CD pipelines.',
    ],
    solution:
      'Architected a cloud-native full-stack ERP integrating FastAPI 0.115+, React, PostgreSQL with RLS & pgvector, Redis Streams, and LangChain/FAISS automation deployed on Vercel.',
    technologies: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'SQLAlchemy',
      'Redis',
      'LangChain',
      'FAISS',
      'Docker',
    ],
    highlights: [
      'Built VertexERP AI integrating 10+ enterprise modules (HR, Finance, Inventory, Procurement, CRM) in a unified dark UI.',
      'Developed 80+ secure REST APIs using FastAPI, PostgreSQL, SQLAlchemy, Argon2id/JWT auth rotation, and RBAC.',
      'Implemented RAG, LangChain, FAISS, and an intelligent AI Copilot for automated reporting and workflow guidance.',
      'Configured Docker multi-stage containers, Redis Streams background jobs, and CI/CD delivery pipelines.',
    ],
    architecture: {
      overview: 'Multi-Tenant Enterprise Platform with PostgreSQL RLS, Redis Streams & Vector Copilot',
      components: [
        'Frontend App: React + TypeScript + Vite + Tailwind CSS + Zustand + React Query',
        'Backend API Gateway: Async FastAPI 0.115+, Pydantic schemas, JWT + strict RBAC enforcement',
        'Multi-Tenant Data Tier: PostgreSQL 16 (Row-Level Security & pgvector), SQLAlchemy 2.0, Alembic',
        'Distributed Broker & AI: Redis 7 (Streams & caching), LangChain + FAISS RAG automation engine',
      ],
    },
    challenges: [
      'Enforcing strict tenant boundary segregation across 10+ interconnected ERP tables and AI vector contexts.',
      'Coordinating distributed Redis Streams background workers alongside synchronous REST operations.',
    ],
    verifiedOutcomes: [
      'Deployed production frontend cleanly on Vercel (vertexerp-ai.vercel.app) paired with GitHub source architecture.',
      'Unified 80+ APIs under a modular, strictly typed client-server contract.',
    ],
    githubUrl: 'https://github.com/reegangladis/VertexERP-AI',
    liveUrl: 'https://vertexerp-ai.vercel.app',
  },
  {
    id: 'excelr-track360',
    slug: 'excelr-track360',
    title: 'ExcelR Track360',
    subtitle: 'Learner Progress & Operations Tracking Platform',
    category: 'Full Stack Development',
    featured: true,
    description:
      'Developed an enterprise learner management platform designed to track 69,000+ learner records, course enrollments, multi-round assignment grading, 15-business-day SLA project allocation, and tamper-evident certificate workflows.',
    problem:
      'Managing tens of thousands of active learners across multiple cohorts via fragmented spreadsheets caused delays in project allocation, review queues, and certificate clearance audits.',
    objectives: [
      'Maintain a Single Golden Profile unifying 69,000+ learner records across enrollments, submissions, projects, and certificates.',
      'Enforce prerequisite assignment gating prior to collaborative group project allocation.',
      'Automate 15-business-day SLA countdown tracking and visual breach indicators for mentor evaluations.',
      'Implement multi-tier certificate approval workflows with cryptographically unique serials and QR verification.',
    ],
    solution:
      'Engineered Track360 as a Modular Monolith utilizing FastAPI, PostgreSQL, SQLAlchemy, Alembic, React, and TypeScript with auditable workflow transitions and reporting dashboards.',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'Tailwind CSS',
      'REST APIs',
    ],
    highlights: [
      'Engineered to manage 69,000+ learner profiles tracking course enrollments, assignments, projects, and certifications.',
      'Built FastAPI REST services with SQLAlchemy 2.0 Async, Alembic migrations, and server-authoritative UTC review timestamps.',
      'Implemented prerequisite gating, collaborative project group allocation with 15-business-day SLA tracking, and exception workflows.',
      'Integrated RBAC governance, immutable administrative audit logging, executive reporting, and QR certificate verification.',
    ],
    architecture: {
      overview: 'Auditable Modular Monolith Orchestrating Learner Lifecycles & SLA Workflows',
      components: [
        'Frontend Interface: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui dashboards',
        'Backend Core: Python 3.11+, FastAPI, SQLAlchemy 2.0 Async, Pydantic v2, Alembic migrations',
        'Operations Engine: Assignment review cycles, group readiness calculation, 15-day SLA tracker',
        'Credential Portal: Dual-approval issuance workflow, serial generation, public QR verifier',
      ],
    },
    challenges: [
      'Preventing duplicate cohort records while reconciling real-world internship dates with accredited certificate durations.',
      'Eliminating review queue bottlenecks through strict SLA countdown alerts and mentor allocation rules.',
    ],
    verifiedOutcomes: [
      'Unified learner tracking across enrollment, assignment, project, and certificate tiers with full auditability.',
      'Eliminated spreadsheet fragmentation across cohort administration workflows.',
    ],
    githubUrl: 'https://github.com/reegangladis/ExcelR-Track360',
    liveUrl: '',
  },
  {
    id: 'ai-healthcare-diagnosis',
    slug: 'ai-healthcare-diagnosis',
    title: 'AI Healthcare Diagnosis System',
    subtitle: 'MediAI Suite — Deep Learning & Grad-CAM Diagnostic Platform',
    category: 'Machine Learning',
    featured: true,
    description:
      'Developed an AI-powered medical imaging diagnostic web platform using TensorFlow CNN models and OpenCV to detect 7 disease categories across 1,000+ medical scans with 90%+ validation accuracy, Grad-CAM explainability, PDF reports, and voice chatbot assistance.',
    problem:
      'High clinical imaging triage volumes lack rapid, explainable screening tools that visually highlight suspicious regions while providing accessible guidance and specialist scheduling.',
    objectives: [
      'Train CNN deep learning classifiers covering Brain Tumor, Pneumonia, Tuberculosis, Malaria, Skin Cancer, Lung Cancer, and Bone Fracture.',
      'Generate Explainable AI (Grad-CAM) heatmaps overlaid onto scans to illustrate neural focus regions.',
      'Automate diagnostic PDF clinical report generation with patient parameters and confidence breakdowns.',
      'Provide a dual LLM medical voice chatbot using Gemini API primary inference with local Ollama fallback.',
    ],
    solution:
      'Built MediAI Suite in Python, TensorFlow/Keras, OpenCV, and Flask integrating automated image preprocessing, Grad-CAM explainability, ReportLab PDF reporting, and voice-enabled AI assistance.',
    technologies: [
      'Python',
      'TensorFlow',
      'OpenCV',
      'Flask',
      'CNN Architecture',
      'Grad-CAM',
      'HTML5/CSS3',
    ],
    highlights: [
      'Trained CNN models on 1,000+ medical images achieving 90%+ validation accuracy across 7 major diagnostic pathologies.',
      'Integrated Explainable AI (Grad-CAM) heatmaps highlighting anomalous anatomical regions on X-rays, MRIs, and cell smears.',
      'Built a Flask web application with an AI chatbot, voice interaction, hospital finder, and specialist appointment booking.',
      'Engineered automated OpenCV preprocessing (normalization, resizing) and downloadable clinical PDF reports via ReportLab.',
    ],
    architecture: {
      overview: 'Deep Learning Inference & Explainable AI (XAI) Clinical Screening Pipeline',
      components: [
        'Web & UI Layer: Semantic HTML5, Responsive CSS3, Interactive Flask Templates',
        'Vision Engine: OpenCV image normalization filters + TensorFlow/Keras CNN weights + Grad-CAM visualizer',
        'AI Voice Doctor: Dual LLM routing (Gemini 1.5 Flash primary + Ollama gemma:2b offline fallback)',
        'Reporting Tier: Automated ReportLab clinical PDF generator & specialist directory',
      ],
    },
    challenges: [
      'Maintaining visual clarity of Grad-CAM attention heatmaps across heterogeneous MRI and X-ray modalities.',
      'Providing seamless graceful degradation when local/cloud LLM keys or large weights are absent.',
    ],
    verifiedOutcomes: [
      'Achieved 90%+ validation accuracy on multi-class medical image screening datasets.',
      'Delivered interactive diagnostic confidence outputs with real-time voice guidance.',
    ],
    githubUrl: 'https://github.com/reegangladis/AI_Medical_Diagnosis_System',
    liveUrl: '',
  },
  {
    id: 'leo-ai',
    slug: 'leo-ai',
    title: 'Leo AI',
    subtitle: 'Desktop AI Operating System Companion',
    category: 'Python Development',
    featured: true,
    description:
      'A private, voice-enabled desktop AI OS companion featuring always-on wake-word interruption, live WMI hardware telemetry, proactive daemon alerts (Calendar, Gmail, Weather), and zero-dependency document AI parsing.',
    problem:
      'Cloud-based voice assistants expose local data externally, rely on persistent internet connectivity, and cannot track local system health or parse private desktop Office files offline.',
    objectives: [
      'Engineer an always-on wake-word listener ("Hey Leo") with natural speech interruption ("stop", "cancel").',
      'Provide a live translucent telemetry widget tracking CPU, RAM, Battery, Disk, and Network status every 5 seconds.',
      'Build a background proactivity daemon checking meetings, unread emails, rain warnings, and folder downloads.',
      'Parse .docx, .xlsx, .pptx, and .pdf files offline via zero-dependency Python extractors for summarization.',
    ],
    solution:
      'Architected a modular local-first Python companion utilizing CustomTkinter, Whisper offline speech transcription, Ollama LLM inference, WMI hardware polling, and SQLite conversation persistence.',
    technologies: [
      'Python',
      'CustomTkinter',
      'Ollama',
      'Whisper',
      'SQLite',
      'Document AI',
      'WMI Telemetry',
    ],
    highlights: [
      'Always-on voice wake-word engine with real-time speech interruption and multi-turn conversation timeout memory.',
      'Live translucent desktop HUD displaying CPU load, RAM allocation, battery health, storage, and network link speed via WMI.',
      'Proactivity daemon monitoring Google Calendar meetings, Gmail counts, local weather precipitation alerts, and Downloads activity.',
      'Zero-dependency Document AI extracting text cleanly from Word, Excel, PowerPoint, and PDFs for summarization and Q&A.',
    ],
    architecture: {
      overview: 'Asynchronous Local-First Desktop Service Bus with Telemetry & Proactivity Daemons',
      components: [
        'UI Thread: Dark glassmorphic CustomTkinter interface with live audio waveforms',
        'Audio Pipeline: Offline OpenAI Whisper STT + interruptible Text-to-Speech synthesis',
        'Telemetry & Proactivity Daemons: Non-blocking 5s WMI hardware poller & background notifier threads',
        'AI & Storage: Local Ollama model bridge + Document AI parser + SQLite conversation history',
      ],
    },
    challenges: [
      'Preventing UI main-thread stuttering during concurrent WMI telemetry queries and local Whisper voice transcription.',
      'Implementing clean instant TTS cancellation mid-sentence when hearing interruption keywords.',
    ],
    verifiedOutcomes: [
      'Operates completely privately on Windows desktops with decoupled worker threads.',
      'Supports native parsing of Office (.docx, .xlsx, .pptx) and PDF records without external compiler dependencies.',
    ],
    githubUrl: 'https://github.com/reegangladis/Leo-AI-Assistant',
    liveUrl: '',
  },
  {
    id: 'cybersecurity-threat-detection',
    slug: 'cybersecurity-threat-detection',
    title: 'Cybersecurity Threat Detection & BI',
    subtitle: 'Random Forest Attack Classifier & Power BI Telemetry',
    category: 'Machine Learning',
    featured: false,
    description:
      'Machine learning network threat classification pipeline predicting attack categories from traffic telemetry (`Protocol`, `Src_Port`, `Dst_Port`, `Packet_Size`, `Duration`) integrated with an interactive Power BI monitoring dashboard.',
    problem:
      'Raw network packet logs contain millions of mixed protocol events where manual triage fails to isolate attack signatures quickly across heterogeneous traffic ports.',
    objectives: [
      'Construct a reproducible Scikit-learn preprocessing and classification pipeline covering mixed categorical/numeric packet features.',
      'Handle class imbalance across distinct network attack categories using class-weighted Random Forest ensembles.',
      'Visualize exported prediction telemetry (`cyber_predictions.csv`) inside an interactive Power BI dashboard (`Dashboard.pbix`).',
    ],
    solution:
      'Built a Scikit-learn ColumnTransformer pipeline (OneHotEncoder for protocols + RandomForestClassifier with 200 estimators and balanced class weights) exporting scored threat telemetry directly into Power BI.',
    technologies: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'Jupyter Notebook',
      'Power BI',
      'Random Forest',
    ],
    highlights: [
      'Engineered ColumnTransformer pipeline encoding network Protocols cleanly alongside numeric Packet_Size, Port, and Duration features.',
      'Trained balanced 200-tree RandomForestClassifier (`class_weight="balanced"`) evaluated via classification reports and accuracy metrics.',
      'Exported scored threat logs (`cyber_predictions.csv`) into an interactive Power BI Dashboard (`Dashboard.pbix`) for security posture reporting.',
    ],
    architecture: {
      overview: 'End-to-End Scikit-learn Classification Pipeline Feeding Power BI Security Telemetry',
      components: [
        'EDA & Preprocessing: Pandas data inspection (`cyber_threat_data.csv`), null audits, OneHotEncoder transformation',
        'Classifier Core: Balanced 200-estimator RandomForestClassifier wrapped in Scikit-learn Pipeline',
        'BI Visualization: Power BI (`Dashboard.pbix`) ingesting predicted threat distributions from `cyber_predictions.csv`',
      ],
    },
    challenges: [
      'Preventing majority benign network flows from masking rarer intrusion attack vectors.',
    ],
    verifiedOutcomes: [
      'Published complete reproducible Jupyter Notebook (`Cyber_Threat_Predictions.ipynb`), dataset CSVs, report, and Power BI `.pbix` artifact on GitHub.',
    ],
    githubUrl: 'https://github.com/reegangladis/Cybersecurity_Threat_Detection',
    liveUrl: '',
  },
  {
    id: 'second-hand-car-price-prediction',
    slug: 'second-hand-car-price-prediction',
    title: 'Second-Hand Car Price Prediction',
    subtitle: 'Regression Predictive Modeling & Automotive EDA',
    category: 'Data Science',
    featured: false,
    description:
      'Data science regression pipeline analyzing used automobile features (`car_dataset.xlsx`) using Pandas, Seaborn, and Scikit-learn Linear Regression with R², MSE, and MAE evaluation.',
    problem:
      'Used car resale pricing varies widely across mileage, age, fuel type, and seller attributes, creating pricing opacity for both buyers and dealers.',
    objectives: [
      'Perform exploratory data analysis across 72 analytical notebook cells examining pricing correlations and anomalies.',
      'Clean missing attributes and engineer predictive automotive features in Python and Pandas.',
      'Train and evaluate a Scikit-learn LinearRegression baseline measured with R², MSE, and MAE metrics.',
    ],
    solution:
      'Developed a 72-cell analytical Jupyter Notebook integrating Seaborn visualizations, statistical data cleaning, and Scikit-learn regression modeling on structured Excel vehicle records.',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Matplotlib',
      'Seaborn',
      'Jupyter Notebook',
    ],
    highlights: [
      'Conducted thorough exploratory data analysis (EDA) and missing-value verification across automotive records (`car_dataset.xlsx`).',
      'Built visual feature distribution and correlation charts with Matplotlib and Seaborn.',
      'Trained regression predictive models evaluated using `r2_score`, `mean_squared_error`, and `mean_absolute_error`.',
    ],
    architecture: {
      overview: 'Structured Tabular EDA & Regression Evaluation Pipeline',
      components: [
        'Data Ingestion: Excel dataset loading (`car_dataset.xlsx`) via Pandas & OpenPyXL',
        'EDA & Visualization: Seaborn & Matplotlib statistical correlation and distribution analysis',
        'Modeling: Scikit-learn `train_test_split` and `LinearRegression` performance evaluation',
      ],
    },
    verifiedOutcomes: [
      'Documented complete project synopsis, report, presentation deck, and 72-cell notebook publicly on GitHub.',
    ],
    githubUrl: 'https://github.com/reegangladis/Second_Hand_Car_Price_Prediction',
    liveUrl: '',
  },
  {
    id: 'blinkit-sales-analysis-dashboard',
    slug: 'blinkit-sales-analysis-dashboard',
    title: 'Blinkit Sales Analysis Dashboard',
    subtitle: 'Quick-Commerce KPI & Revenue Analytics Workbook',
    category: 'Data Analytics',
    featured: false,
    description:
      'Interactive Microsoft Excel business intelligence dashboard (`BlinkIT Sales Dashboard.xlsx`) paired with an analytical Word report examining retail sales revenue, outlet tiers, and item performance.',
    problem:
      'Quick-commerce retail operations require rapid executive visibility across outlet locations, product fat content mix, and item visibility metrics.',
    objectives: [
      'Transform raw retail sales records into structured KPI scorecards and interactive Excel pivot tables.',
      'Build visual breakdowns across outlet size, tier classification, and product categories.',
      'Document actionable commercial findings in a companion executive analytical report.',
    ],
    solution:
      'Engineered an interactive Excel dashboard workbook featuring connected pivot charts, slicers, and KPI metrics alongside an analytical documentation report.',
    technologies: [
      'Microsoft Excel (Advanced)',
      'Pivot Tables',
      'Data Visualization',
      'KPI Reporting',
      'Data Cleaning',
    ],
    highlights: [
      'Constructed interactive multi-dimensional Excel sales dashboard with dynamic slicers (`BlinkIT Sales Dashboard.xlsx`).',
      'Analyzed revenue distribution across outlet tiers, item types, and customer ratings.',
      'Compiled business insights and visual summaries into `Blinkit sales analysis report.docx`.',
    ],
    verifiedOutcomes: [
      'Delivered ready-to-use workbook dashboard and executive analysis report in public repository.',
    ],
    githubUrl: 'https://github.com/reegangladis/Blinkit-Sales-Analysis_Dashboard',
    liveUrl: '',
  },
  {
    id: 'car-price-analysis-dashboard',
    slug: 'car-price-analysis-dashboard',
    title: 'Car Price Market Analysis Dashboard',
    subtitle: 'Automotive Resale Market Intelligence Dashboard',
    category: 'Data Analytics',
    featured: false,
    description:
      'Interactive Excel analytics dashboard (`Second_Hand_Car_Price_Analysis_Dashboard.xlsx`) and written market report dissecting resale value trends across automotive segments.',
    problem:
      'Used automotive dealerships need clean visual segmenting of pricing drivers before allocating inventory capital.',
    objectives: [
      'Aggregate historical car resale pricing metrics into dynamic Excel pivot comparisons.',
      'Provide interactive filtering across vehicle attributes, transmission types, and pricing tiers.',
    ],
    solution:
      'Designed an interactive Excel analytics workbook paired with a formal market insights report dissecting price distributions.',
    technologies: [
      'Microsoft Excel (Advanced)',
      'Pivot Tables',
      'Business Intelligence',
      'Data Analytics',
    ],
    highlights: [
      'Engineered interactive dashboard workbook (`Second_Hand_Car_Price_Analysis_Dashboard.xlsx`) with dynamic segment filtering.',
      'Published companion analytical findings document detailing used vehicle market patterns.',
    ],
    verifiedOutcomes: [
      'Published dashboard workbook and executive summary publicly on GitHub.',
    ],
    githubUrl: 'https://github.com/reegangladis/Car-Price-Analysis_Dashboard',
    liveUrl: '',
  },
  {
    id: 'reegan-portfolio-3d',
    slug: 'reegan-portfolio-3d',
    title: '3D Neural Developer Portfolio',
    subtitle: 'React 18 + Three.js + GSAP Interactive Web Experience',
    category: 'Full Stack Development',
    featured: false,
    description:
      'Bespoke multi-page 3D portfolio featuring an interactive Three.js Fibonacci neural sphere with OrbitControls, GSAP choreography, live GitHub REST API synchronization, high-res certificate gallery, and dual Email + WhatsApp contact routing.',
    problem:
      'Standard developer templates fail to demonstrate hands-on architectural discipline, WebGL optimization, clean code splitting, and verified technical storytelling.',
    objectives: [
      'Render a 60 FPS interactive WebGL neural sphere strictly isolated via Vite manual chunking (`three-vendor`) so subpages carry zero 3D bundle weight.',
      'Integrate live public GitHub repository sync (`api.github.com`) and high-DPI PDF/image certificate previews.',
      'Provide verified multi-channel dispatch supporting simultaneous Email and WhatsApp outreach.',
    ],
    solution:
      'Engineered in React 18, TypeScript, Tailwind CSS, GSAP, Three.js / React Three Fiber, Zod, and Vite with strict type safety and full accessibility.',
    technologies: [
      'React.js',
      'TypeScript',
      'Three.js',
      'GSAP',
      'Tailwind CSS',
      'Vite',
      'Zod',
    ],
    highlights: [
      'Procedural Three.js neural sphere with damped OrbitControls drag, cursor tilt parallax, and WebGL/reduced-motion fallbacks.',
      'Route-level lazy loading isolating `three-vendor` exclusively to the homepage hero.',
      'Live GitHub repository synchronization + 13 high-resolution zoomable certificate records.',
      'Dual-channel Contact dispatch routing messages to both Email and WhatsApp.',
    ],
    verifiedOutcomes: [
      'Zero TypeScript errors, zero ESLint warnings, and granular Vite production chunking.',
    ],
    githubUrl: 'https://github.com/reegangladis/Reegan-Portfolio',
    liveUrl: '',
  },
];
