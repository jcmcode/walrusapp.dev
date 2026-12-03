import { Expand } from 'lucide-react';
import notes from '../assets/notes.webp';
import git from '../assets/git-review.webp';
import agents from '../assets/subagents.webp';
import browser from '../assets/browser.webp';
import ramble from '../assets/ramble.webp';

const features = [
  {
    id: 'subagents', title: 'Agent handoffs',
    description: 'Let one agent ask another for help. Open the child thread to read its work or send a follow-up.',
    image: agents, width: 1720, height: 1520,
    alt: 'A parser audit with three subagent tasks and their progress in the parent thread.',
  },
  {
    id: 'notes', title: 'Project notes',
    description: 'Keep a release checklist with the project. Edit the Markdown and see the rendered note as you write.',
    image: notes, width: 1640, height: 860,
    alt: 'A release checklist in the Paper theme, with editable Markdown and a rendered preview.',
  },
  {
    id: 'git', title: 'Git review',
    description: 'Inspect diffs, stage files and check a pull request from the thread.',
    image: git, width: 920, height: 1480,
    alt: 'The Git inspector with staged files, a Swift diff and a passing pull request check.',
  },
  {
    id: 'browser', title: 'Browser',
    description: 'Watch an agent test a local page. Take over the same browser when you need it.',
    image: browser, width: 1520, height: 1120,
    alt: 'A local checkout in the WebKit browser pane with its Take over control.',
  },
  {
    id: 'ramble', title: 'Ramble',
    description: 'Turn a rough brief into tasks. Approve a task to start it in its own worktree.',
    image: ramble, width: 2560, height: 1600,
    alt: 'A planning conversation and the proposed tasks on a Ramble board.',
  },
];

export function FeatureGuide() {
  return (
    <ul className="features-list">
      {features.map(({ id, title, description, image, width, height, alt }) => (
        <li key={id} className={`feature feature-${id}`}>
          <a className="feature-photo" href={image} target="_blank" rel="noreferrer"
            aria-label={`Open the full-size ${title.toLowerCase()} screenshot`}>
            <img src={image} width={width} height={height} alt={alt} loading="lazy" />
            <span className="photo-expand" aria-hidden="true"><Expand size={15} /></span>
          </a>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ul>
  );
}
