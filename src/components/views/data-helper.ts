import { talks, works, courses, books, projects } from '../../data/content';
export function entriesList(kind: 'talks' | 'works' | 'courses' | 'books' | 'projects') {
  if (kind === 'talks') return talks;
  if (kind === 'works') return works;
  if (kind === 'courses') return courses;
  if (kind === 'books') return books;
  return projects;
}
