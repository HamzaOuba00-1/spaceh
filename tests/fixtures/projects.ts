import type { Project } from '../../src/data/types';

// Test-only data (build with SPACEH_FIXTURES=1). Uneven lengths, both statuses, with and
// without source, so the layout tests run against the worst cases. Never shipped.
export const fixtureProjects: readonly Project[] = [
  {
    id: 'short',
    title: 'Short',
    description: 'Tiny.',
    category: 'Data',
    stack: ['Python'],
    status: 'live',
    url: 'https://example.com/short',
    sourceUrl: 'https://example.com/short/source',
  },
  {
    id: 'long-title',
    title: 'A deliberately long project title that wraps over several lines',
    description:
      'A detailed description that wraps across several lines on phones and checks that long catalogue entries can show their full content alongside shorter project summaries.',
    category: 'Computer vision',
    stack: ['PyTorch', 'FastAPI', 'Docker', 'TypeScript'],
    status: 'wip',
    url: 'https://example.com/long',
    sourceUrl: null,
  },
  {
    id: 'medium',
    title: 'Forecasting dashboard',
    description: 'Day-ahead demand forecast with an interactive dashboard.',
    category: 'Time series',
    stack: ['Python', 'Streamlit'],
    status: 'live',
    url: 'https://example.com/medium',
    sourceUrl: 'https://example.com/medium/source',
  },
];
