import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioContentService } from '../../../../core/services/portfolio-content.service';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { GlassCardComponent } from '../../../../shared/components/glass-card/glass-card.component';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [SectionHeadingComponent, GlassCardComponent, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services.component.html',
})
export class ServicesComponent {
  private readonly content = inject(PortfolioContentService);
  readonly services = this.content.services;
}
