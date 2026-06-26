import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioContentService } from '../../../../core/services/portfolio-content.service';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { GlassCardComponent } from '../../../../shared/components/glass-card/glass-card.component';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-why-choose',
  standalone: true,
  imports: [SectionHeadingComponent, GlassCardComponent, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './why-choose.component.html',
})
export class WhyChooseComponent {
  private readonly content = inject(PortfolioContentService);
  readonly items = this.content.whyItems;
}
