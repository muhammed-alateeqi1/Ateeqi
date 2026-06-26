import { IconName } from './icon-name.model';

export interface ProcessStep {
  index: string;
  icon: IconName;
  title: string;
  description: string;
}
