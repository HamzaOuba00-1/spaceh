import type { Project } from './types';

export const projects: readonly Project[] = [
  {
    id: 'veloflow',
    title: 'VéloFlow',
    description:
      'Live forecasts of bikes, e-bikes and free docks at the ~1,500 Vélib’ stations of Greater Paris, 15, 30 and 60 minutes ahead, with the risk of each station running empty or full.',
    highlight:
      '29% better than “nothing changes” at predicting empty or full stations, measured on days the model never saw.',
    details: [
      'End-to-end in production: a collector reads the Vélib’ feed every 30 s, and every 10 minutes a LightGBM model forecasts all stations for a web app and a REST API.',
      'Weekly MLOps loop: a Cloud Run job trains a challenger, scores it against the model in service on unseen days, promotes it only if it is better, and keeps one-command rollback.',
      'Honest uncertainty: calibrated probabilities and conformal 80% intervals per group of stations (Mondrian), 18% narrower than a single ± k.',
      'Built like a product: 414 tests (97% coverage), strict typing, infrastructure as code, least-privilege cloud identities, all on the Google Cloud free tier.',
    ],
    logo: '/projects/veloflow-logo.png',
    category: 'Machine learning · MLOps',
    stack: [
      'Python',
      'LightGBM',
      'Polars',
      'FastAPI',
      'Streamlit',
      'Google Cloud Run',
      'Cloud Storage',
      'Cloud Scheduler',
      'Docker',
      'GitHub Actions',
    ],
    status: 'live',
    url: 'https://veloflow.spaceh.online',
    sourceUrl: 'https://github.com/HamzaOuba00-1/veloflow',
  },
  {
    id: 'doctruth',
    title: 'DocTruth',
    description:
      'Answers questions on the Kubernetes documentation with numbered citations to the source pages, and says so when the docs don’t cover it. Built around its evaluation: 12 retrieval setups compared with confidence intervals.',
    highlight:
      'Refused all 8 out-of-corpus test questions with zero invalid citations; best retrieval MRR 0.84 [0.75, 0.92] on 45 questions.',
    details: [
      'Measured, not eyeballed: 3 chunking strategies × 4 retrievers (BM25, dense, rank fusion, cross-encoder reranking) scored without any LLM, with bootstrap intervals and paired comparisons on the same questions.',
      'Grounded answers: a Qwen 27B model must cite numbered excerpts or give a fixed refusal; at equal context it cites far more than a 7B reference (+0.23 citation coverage, significant).',
      'Honest about its limits: RAGAS scores come from a Gemma 12B judge checked against another LLM, not humans, and the report says what the numbers do not show.',
      'Built to run on free tiers: ONNX embedder with contexts identical to PyTorch, Cloud Run scaled to zero (6.1 s measured cold start), daily and per-visitor quotas, strict security headers.',
    ],
    logo: '/projects/doctruth-logo.png',
    category: 'Generative AI · Evaluation',
    stack: [
      'Python',
      'Sentence Transformers',
      'FAISS',
      'RAGAS',
      'ONNX Runtime',
      'FastAPI',
      'React',
      'Google Cloud Run',
      'Docker',
      'GitHub Actions',
    ],
    status: 'live',
    url: 'https://rag.spaceh.online',
    sourceUrl: 'https://github.com/HamzaOuba00-1/rag-k8s-eval',
  },
];
