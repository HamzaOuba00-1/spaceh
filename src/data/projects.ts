import type { Project } from './types';

export const projects: readonly Project[] = [
  {
    id: 'veloflow',
    title: 'VéloFlow',
    description:
      'Live forecasts of bikes, e-bikes and docks at ~1,500 Vélib’ stations in Paris, up to one hour ahead.',
    highlight: 'Predicts empty or full stations 29% better than “nothing changes”, on unseen days.',
    details: [
      'In production: new data every 30 s, fresh forecasts every 10 minutes.',
      'Weekly retraining on Cloud Run: the new model ships only if better.',
      'Calibrated risks and 80% conformal intervals; 414 tests, 97% coverage, free tier.',
    ],
    logo: '/projects/veloflow-logo.png',
    category: 'Machine learning · MLOps',
    stack: ['Python', 'LightGBM', 'Polars', 'FastAPI', 'Streamlit', 'Google Cloud'],
    status: 'live',
    url: 'https://veloflow.spaceh.online',
    sourceUrl: 'https://github.com/HamzaOuba00-1/veloflow',
  },
  {
    id: 'doctruth',
    title: 'DocTruth',
    description:
      'Answers Kubernetes documentation questions with cited sources, refuses when the docs are silent, and measures every retrieval choice.',
    highlight:
      '8/8 out-of-corpus questions refused, zero invalid citations, best retrieval MRR 0.84 [0.75, 0.92].',
    details: [
      '12 retrieval setups compared without any LLM, with paired bootstrap confidence intervals.',
      'Qwen 27B cites numbered excerpts or refuses; far better coverage than 7B.',
      'Free tiers: ONNX embeddings, Cloud Run scaled to zero, and per-visitor quotas.',
    ],
    logo: '/projects/doctruth-logo.png',
    category: 'Generative AI · Evaluation',
    stack: ['Python', 'FAISS', 'RAGAS', 'ONNX Runtime', 'React', 'Google Cloud'],
    status: 'live',
    url: 'https://rag.spaceh.online',
    sourceUrl: 'https://github.com/HamzaOuba00-1/rag-k8s-eval',
  },
  {
    id: 'wattcast',
    title: 'WattCast',
    description:
      'Day-ahead forecasts of hourly electricity consumption in the Grand Est region of France, from RTE eCO2mix open data and weather forecasts.',
    highlight:
      'MAE 147 MW (3.0%) over two winters of backtests, less than half the error of the best persistence baseline.',
    details: [
      'Issued every day at noon for each hour of the next day, using only data known then.',
      'Hourly cycle on Cloud Run; weekly retraining behind quality guardrails, with rollback.',
      '80% and 95% conformal intervals, measured coverage 79.2% and 94.6%.',
    ],
    logo: '/projects/wattcast-logo.png',
    category: 'Machine learning · Time series',
    stack: ['Python', 'scikit-learn', 'DuckDB', 'FastAPI', 'Open-Meteo', 'Google Cloud'],
    status: 'live',
    url: 'https://wattcast.spaceh.online',
    sourceUrl: 'https://github.com/HamzaOuba00-1/eco2mix-grandest',
  },
];
