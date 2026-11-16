// Entry point. Sections are mounted here in the "sections" step.
import './styles/index.css';
import { profile } from './data/profile';

const main = document.querySelector<HTMLElement>('#main');
if (main) {
  const h1 = document.createElement('h1');
  h1.textContent = profile.name;
  main.append(h1);
}
