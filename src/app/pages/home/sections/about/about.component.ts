import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { IconComponent } from '../../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SectionHeadingComponent, RevealDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.component.html',
})
export class AboutComponent {
  readonly highlights = [
    'هندسة برمجيات وواجهات مستخدم',
    'تجربة وتصميم UI/UX',
    'تطوير الواجهات الأمامية',
    'أنظمة تعليمية وتدريبية',
    'أنظمة CRM وإدارة عملاء',
    'التحول الرقمي للمشاريع',
  ];
}
