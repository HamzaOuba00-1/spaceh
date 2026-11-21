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
];
