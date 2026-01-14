export interface PortfolioSection {
  id: string;
  title: string;
  theme: 'blue' | 'paper';
}

export const sections: PortfolioSection[] = [
  { id: 'cover', title: 'Cover', theme: 'blue' },
  { id: 'toc', title: 'Table of Contents', theme: 'paper' },
  { id: 'intro', title: 'Introduction', theme: 'blue' },
  { id: 'about', title: 'About Me', theme: 'paper' },
  { id: 'projects', title: 'Projects', theme: 'blue' },
  { id: 'resume', title: 'Resume', theme: 'paper' }, // Added Resume section
  { id: 'contact', title: 'Contact', theme: 'paper' },
  { id: 'thanks', title: 'Thank You', theme: 'blue' },
];
