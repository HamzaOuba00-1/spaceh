import type { Project } from './types';

/**
 * Projects displayed in the lab, in display order.
 * To add a project, append an entry: no component change is needed.
 * Source: https://hamzaouba.space (project titles, summaries and repositories).
 */
export const projects: readonly Project[] = [
  {
    id: 'tounum-vision-pipeline',
    title: 'TouNum Vision Pipeline',
    description:
      'Three-stage deep-learning pipeline for scanned archives: detect photos, denoise them, then caption them.',
    tags: ['Deep learning', 'Computer vision'],
    liveUrl: null, // TODO: add the live demo URL
    codeUrl: 'https://github.com/HamzaOuba00-1/tounum-vision-pipeline',
    image: null, // TODO: add a screenshot (1600×900) in src/assets/projects/
  },
  {
    id: 'eco2mix-grandest',
    title: 'Electricity Demand Forecasting',
    description:
      'End-to-end MLOps pipeline forecasting Grand Est electricity consumption 24 h ahead from RTE éCO2mix open data.',
    tags: ['Time series', 'MLOps'],
    liveUrl: null, // TODO: add the live demo URL
    codeUrl: 'https://github.com/HamzaOuba00-1/eco2mix-grandest',
    image: null, // TODO: add a screenshot (1600×900) in src/assets/projects/
  },
  {
    id: 'rag-k8s-eval',
    title: 'RAG on Kubernetes Docs',
    description:
      'RAG system over the official Kubernetes documentation, with an evaluation layer for faithfulness and hallucinations.',
    tags: ['LLM', 'RAG'],
    liveUrl: null, // TODO: add the live demo URL
    codeUrl: 'https://github.com/HamzaOuba00-1/rag-k8s-eval',
    image: null, // TODO: add a screenshot (1600×900) in src/assets/projects/
  },
  {
    id: 'diabetes-prediction-mlops',
    title: 'Diabetes Prediction with MLOps',
    description:
      'Diabetes risk prediction on CDC health survey data, built as a reproducible machine learning project.',
    tags: ['Machine learning', 'MLOps'],
    liveUrl: null, // TODO: add the live demo URL
    codeUrl: 'https://github.com/HamzaOuba00-1/diabetes-prediction-mlops',
    image: null, // TODO: add a screenshot (1600×900) in src/assets/projects/
  },
  {
    id: 'self-supervised-visual-representation-learning',
    title: 'Self-Supervised Representation Learning',
    description:
      'Comparative study of SimCLR, DINO and MAE against a supervised baseline on CIFAR-10.',
    tags: ['Deep learning', 'Vision'],
    liveUrl: null, // TODO: add the live demo URL
    codeUrl: 'https://github.com/HamzaOuba00-1/self-supervised-visual-representation-learning',
    image: null, // TODO: add a screenshot (1600×900) in src/assets/projects/
  },
  {
    id: 'medical-classification-comparative-study',
    title: 'Medical Classification Study',
    description:
      'How dataset size shapes model behaviour, on breast cancer diagnosis and stroke prediction.',
    tags: ['Machine learning', 'Healthcare'],
    liveUrl: null, // TODO: add the live demo URL
    codeUrl: 'https://github.com/HamzaOuba00-1/medical-classification-comparative-study',
    image: null, // TODO: add a screenshot (1600×900) in src/assets/projects/
  },
  {
    id: 'graph-product-recommendation',
    title: 'Graph-Based Recommendation',
    description:
      'E-commerce recommendation engine benchmarked on PostgreSQL versus Azure Cosmos DB (Gremlin).',
    tags: ['Recommender systems', 'Graph'],
    liveUrl: null, // TODO: add the live demo URL
    codeUrl: 'https://github.com/HamzaOuba00-1/graph-product-recommendation',
    image: null, // TODO: add a screenshot (1600×900) in src/assets/projects/
  },
];
