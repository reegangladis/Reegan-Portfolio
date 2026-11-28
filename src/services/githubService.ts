import { GitHubRepository } from '../types';

const GITHUB_USERNAME = 'reegangladis';
const CACHE_KEY = `github_repos_${GITHUB_USERNAME}`;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

// Verified fallback dataset representing the 10 public repositories
export const STATIC_GITHUB_REPOSITORIES: GitHubRepository[] = [
  {
    id: 1455143683,
    name: 'Reegan-Portfolio',
    fullName: 'reegangladis/Reegan-Portfolio',
    description: 'Production 3D developer portfolio built with React 18, TypeScript, Three.js, R3F, and Tailwind CSS.',
    htmlUrl: 'https://github.com/reegangladis/Reegan-Portfolio',
    homepage: 'https://reegan-portfolio-seven.vercel.app',
    language: 'TypeScript',
    topics: ['portfolio', 'threejs', 'react', 'vite', 'tailwind'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-12T10:40:15Z',
    isFork: false,
    isArchived: false,
  },
  {
    id: 1398231201,
    name: 'Learnova-AI',
    fullName: 'reegangladis/Learnova-AI',
    description: 'AI-powered Learning Management System (LMS) with FastAPI backend, React 18, PostgreSQL, Redis, Scikit-learn, and RAG vector search tutor.',
    htmlUrl: 'https://github.com/reegangladis/Learnova-AI',
    homepage: 'https://learnova-ai-two.vercel.app',
    language: 'Python',
    topics: ['fastapi', 'react', 'rag', 'langchain', 'postgresql', 'redis'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-10-28T13:09:59Z',
    isFork: false,
    isArchived: false,
  },
  {
    id: 1400192831,
    name: 'ExcelR-Track360',
    fullName: 'reegangladis/ExcelR-Track360',
    description: 'Enterprise learner progress and CRM operations platform tracking 69,000+ learner records, SOQL optimization, and automated workflows.',
    htmlUrl: 'https://github.com/reegangladis/ExcelR-Track360',
    homepage: null,
    language: 'Python',
    topics: ['salesforce', 'crm', 'fastapi', 'postgresql', 'alembic'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-10-29T13:43:58Z',
    isFork: false,
    isArchived: false,
  },
  {
    id: 1311201318,
    name: 'VertexERP-AI',
    fullName: 'reegangladis/VertexERP-AI',
    description: 'Scalable full-stack ERP platform integrating 10+ business modules (HR, Finance, Inventory, Payroll) with FastAPI and LangChain.',
    htmlUrl: 'https://github.com/reegangladis/VertexERP-AI',
    homepage: 'https://vertexerp-ai.vercel.app',
    language: 'Python',
    topics: ['erp', 'fastapi', 'react', 'docker', 'langchain', 'jwt'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-09-26T12:17:08Z',
    isFork: false,
    isArchived: false,
  },
  {
    id: 1259021849,
    name: 'AI_Medical_Diagnosis_System',
    fullName: 'reegangladis/AI_Medical_Diagnosis_System',
    description: 'Deep learning-based healthcare platform analyzing medical images to detect diseases (Brain Tumor, Pneumonia, Tuberculosis, Malaria, Skin Cancer).',
    htmlUrl: 'https://github.com/reegangladis/AI_Medical_Diagnosis_System',
    homepage: null,
    language: 'HTML',
    topics: ['deep-learning', 'cnn', 'tensorflow', 'opencv', 'flask'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-08-06T17:32:23Z',
    isFork: false,
    isArchived: false,
  },
  {
    id: 1210492817,
    name: 'Leo-AI-Assistant',
    fullName: 'reegangladis/Leo-AI-Assistant',
    description: 'Voice-controlled desktop AI agent combining speech recognition, local LLM orchestration via Ollama, and system automation.',
    htmlUrl: 'https://github.com/reegangladis/Leo-AI-Assistant',
    homepage: null,
    language: 'Python',
    topics: ['voice-assistant', 'ollama', 'speech-recognition', 'python'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-07-17T04:28:43Z',
    isFork: false,
    isArchived: false,
  },
  {
    id: 1049182390,
    name: 'Blinkit-Sales-Analysis_Dashboard',
    fullName: 'reegangladis/Blinkit-Sales-Analysis_Dashboard',
    description: 'Interactive Microsoft Excel dashboard and analytical report examining Blinkit quick-commerce sales performance and outlet revenue metrics.',
    htmlUrl: 'https://github.com/reegangladis/Blinkit-Sales-Analysis_Dashboard',
    homepage: null,
    language: 'Excel / Analytics',
    topics: ['excel', 'dashboard', 'data-analytics', 'reporting'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-02-06T12:49:31Z',
    isFork: false,
    isArchived: false,
  },
  {
    id: 1049181928,
    name: 'Car-Price-Analysis_Dashboard',
    fullName: 'reegangladis/Car-Price-Analysis_Dashboard',
    description: 'Second-hand automotive market analysis dashboard built in Microsoft Excel with accompanying analytical report.',
    htmlUrl: 'https://github.com/reegangladis/Car-Price-Analysis_Dashboard',
    homepage: null,
    language: 'Excel / Analytics',
    topics: ['excel', 'data-visualization', 'business-intelligence'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-02-06T12:48:37Z',
    isFork: false,
    isArchived: false,
  },
  {
    id: 1049180123,
    name: 'Cybersecurity_Threat_Detection',
    fullName: 'reegangladis/Cybersecurity_Threat_Detection',
    description: 'Machine learning threat classification pipeline (Random Forest + ColumnTransformer) paired with an interactive Power BI dashboard.',
    htmlUrl: 'https://github.com/reegangladis/Cybersecurity_Threat_Detection',
    homepage: null,
    language: 'Jupyter Notebook',
    topics: ['machine-learning', 'cybersecurity', 'scikit-learn', 'power-bi'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-02-06T12:47:44Z',
    isFork: false,
    isArchived: false,
  },
  {
    id: 1049179812,
    name: 'Second_Hand_Car_Price_Prediction',
    fullName: 'reegangladis/Second_Hand_Car_Price_Prediction',
    description: 'Predictive regression model and exploratory data analysis estimating used vehicle valuation based on depreciation and condition.',
    htmlUrl: 'https://github.com/reegangladis/Second_Hand_Car_Price_Prediction',
    homepage: null,
    language: 'Jupyter Notebook',
    topics: ['regression', 'python', 'pandas', 'machine-learning'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-02-06T12:46:46Z',
    isFork: false,
    isArchived: false,
  },
];

interface RawGitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

export async function fetchGitHubRepositories(): Promise<{
  repos: GitHubRepository[];
  isLive: boolean;
  error?: string;
}> {
  // Check session cache first
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.data)) {
        return { repos: parsed.data, isLive: true };
      }
    }
  } catch {
    // SessionStorage unavailable or restricted
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      {
        headers: {
          Accept: 'application/vnd.github.v3+json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API returned HTTP ${response.status}`);
    }

    const raw: RawGitHubRepo[] = await response.json();

    const normalized: GitHubRepository[] = raw.map((r) => ({
      id: r.id,
      name: r.name,
      fullName: r.full_name,
      description: r.description,
      htmlUrl: r.html_url,
      homepage: r.homepage && r.homepage.trim().startsWith('http') ? r.homepage.trim() : null,
      language: r.language || 'Codebase',
      topics: r.topics || [],
      stars: r.stargazers_count,
      forks: r.forks_count,
      updatedAt: r.updated_at,
      isFork: r.fork,
      isArchived: r.archived,
    }));

    // Cache the result
    try {
      sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ timestamp: Date.now(), data: normalized })
      );
    } catch {
      // Ignore cache write errors
    }

    return { repos: normalized, isLive: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Network request failed';
    // Fall back cleanly to the static backup dataset
    return {
      repos: STATIC_GITHUB_REPOSITORIES,
      isLive: false,
      error: `${message}. Displaying verified repository archive.`,
    };
  }
}
