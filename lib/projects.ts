export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  category: 'ml' | 'data-science' | 'full-stack' | 'research';
  tags: string[];
  metrics?: { label: string; value: string }[];
  github: string;
  demo?: string;
  features: string[];
  technologies: string[];
  challenges?: string;
  outcome?: string;
}

export const projects: Project[] = [
  {
    id: 'ai-analyst',
    title: 'Autonomous AI Data Analyst',
    tagline: 'A hybrid agent workflow for end-to-end dataset analysis',
    description: 'A modular data-analysis platform combining deterministic ML workflows with optional LLM-assisted reasoning.',
    longDescription: 'The platform accepts datasets from several sources, profiles data quality, prepares features, trains and evaluates candidate models, and presents results through a FastAPI backend and Streamlit interface. The LLM layer is optional; core analytical workflows are designed to remain usable without an LLM provider.',
    image: '/images/projects/analyst.jpg',
    category: 'full-stack',
    tags: ['Python', 'FastAPI', 'Streamlit', 'AutoML', 'LLM Agents'],
    github: 'https://github.com/Ghulam-Mustafa-Keerio/ai-analyst-deploy',
    features: [
      'Dataset ingestion and profiling',
      'Automated preprocessing and model evaluation',
      'Multi-stage agent execution with observable events',
      'Optional OpenAI-compatible or Gemini reasoning layer',
      'Experiment tracking and downloadable model artifacts'
    ],
    technologies: ['Python', 'FastAPI', 'scikit-learn', 'Pandas', 'Streamlit', 'Docker', 'pytest']
  },
  {
    id: 'multimodal-mood',
    title: 'Multimodal Mood Detection & Task Recommendation',
    tagline: 'Research prototype for privacy-aware workplace well-being',
    description: 'A multimodal system that combines text, speech, and facial-expression signals to estimate emotional cues and suggest tasks.',
    longDescription: 'The prototype uses a FastAPI backend and Flet client. Separate text, audio, and visual models feed a weighted fusion layer; the application then produces mood-aware task recommendations. The project is designed around voluntary participation and privacy controls rather than employee surveillance.',
    image: '/images/projects/multimodal-mood.jpg',
    category: 'research',
    tags: ['Multimodal AI', 'PyTorch', 'Transformers', 'FastAPI', 'Flet'],
    github: 'https://github.com/Ghulam-Mustafa-Keerio/Multimodal_Mood_Detection-Task_Recommendation_System',
    features: [
      'Text, audio, and visual emotion inference',
      'Weighted multimodal fusion',
      'Real-time client-to-server communication',
      'Task recommendations and configurable alerts',
      'Authentication and privacy controls'
    ],
    technologies: ['Python', 'PyTorch', 'Hugging Face Transformers', 'FastAPI', 'Flet', 'WebSockets']
  },
  {
    id: 'sindhi-school-ai',
    title: 'Sindhi School of AI Learning',
    tagline: 'An AI-supported learning experience for local learners',
    description: 'A web application concept focused on making structured AI learning resources more accessible.',
    longDescription: 'A TypeScript and React-based learning interface with modular components and service layers. The project explores how localized learning experiences can organize AI education for learners who benefit from accessible explanations and structured practice.',
    image: '/images/projects/sindhi-school.jpg',
    category: 'full-stack',
    tags: ['TypeScript', 'React', 'Education Technology', 'AI'],
    github: 'https://github.com/Ghulam-Mustafa-Keerio/Sindhi-School-Of-AI-Learning',
    features: ['Component-based interface', 'Modular service structure', 'Localized learning focus'],
    technologies: ['TypeScript', 'React', 'Vite']
  },
  {
    id: 'plagiarism-assistant',
    title: 'AI Plagiarism & Paraphrase Assistant',
    tagline: 'A web-based writing analysis assistant',
    description: 'An application prototype for text similarity and paraphrasing workflows.',
    longDescription: 'A web application with a TypeScript frontend and a lightweight Node.js server. The repository includes supporting documentation and service modules for the writing-assistance workflow.',
    image: '/images/projects/plagiarism.jpg',
    category: 'full-stack',
    tags: ['TypeScript', 'Node.js', 'NLP', 'Web Application'],
    github: 'https://github.com/Ghulam-Mustafa-Keerio/AI-Plagiarism-Paraphrase-Assistant',
    features: ['Text-focused interface', 'Frontend and server separation', 'Documented application workflow'],
    technologies: ['TypeScript', 'JavaScript', 'Node.js', 'Vite']
  },
  {
    id: 'fake-news',
    title: 'Fake News Detection System',
    tagline: 'A machine-learning workflow for news classification',
    description: 'A Python application that trains and serves a text-classification model for fake-news detection.',
    longDescription: 'The repository contains model-training code, dataset utilities, a saved model and vectorizer, and an application interface. It demonstrates an end-to-end classification workflow from training artifacts to inference.',
    image: '/images/projects/fake-news.jpg',
    category: 'ml',
    tags: ['Python', 'NLP', 'Text Classification', 'scikit-learn'],
    github: 'https://github.com/Ghulam-Mustafa-Keerio/Fake-News_Detection_System',
    features: ['Model training script', 'Text preprocessing utilities', 'Saved model artifacts', 'Application interface'],
    technologies: ['Python', 'scikit-learn', 'Pandas', 'NLTK']
  },
  {
    id: 'customer-segmentation',
    title: 'Customer Segmentation Analysis',
    tagline: 'Exploratory analysis and customer grouping',
    description: 'A notebook-based data science project applying clustering to customer data.',
    longDescription: 'The project documents an analytical workflow for exploring customer characteristics and identifying groups with clustering techniques. It provides a foundation for discussing segmentation assumptions, feature preparation, and interpretation of clusters.',
    image: '/images/projects/segmentation.jpg',
    category: 'data-science',
    tags: ['Python', 'Clustering', 'Exploratory Data Analysis', 'Jupyter'],
    github: 'https://github.com/Ghulam-Mustafa-Keerio/Customer-Segmentation-Analysis',
    features: ['Exploratory data analysis', 'Feature preparation', 'Clustering workflow', 'Visual analysis'],
    technologies: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib']
  }
];
