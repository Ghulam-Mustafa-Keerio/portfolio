export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Machine Learning & AI',
    skills: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Machine Learning', 'Deep Learning', 'Model Evaluation'],
  },
  {
    name: 'Data Science',
    skills: ['Python', 'Pandas', 'NumPy', 'Exploratory Data Analysis', 'Data Visualization', 'Statistics'],
  },
  {
    name: 'NLP & Generative AI',
    skills: ['Hugging Face Transformers', 'LLM Applications', 'RAG', 'Text Classification', 'LangChain'],
  },
  {
    name: 'Backend & Application Development',
    skills: ['FastAPI', 'REST APIs', 'WebSockets', 'TypeScript', 'React', 'Next.js'],
  },
  {
    name: 'Tools & Deployment',
    skills: ['Docker', 'Git', 'Linux', 'SQL', 'MLflow', 'Cloud Deployment'],
  },
];
