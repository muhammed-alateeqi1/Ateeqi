import { IconName } from './icon-name.model';

export interface Project {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  icon: IconName;
  coverFrom: string;
  coverTo: string;
  technologies: string[];
  problem: string;
  solution: string;
  result: string;
}
