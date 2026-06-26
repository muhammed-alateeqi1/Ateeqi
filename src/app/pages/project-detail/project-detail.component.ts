import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { PortfolioContentService } from '../../core/services/portfolio-content.service';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { BadgeComponent } from '../../shared/components/badge/badge.component';
import { UiButtonComponent } from '../../shared/components/ui-button/ui-button.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink, IconComponent, BadgeComponent, UiButtonComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail.component.html',
})
export class ProjectDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly content = inject(PortfolioContentService);

  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')), {
    initialValue: '',
  });

  readonly project = computed(() => this.content.getProjectBySlug(this.slug()));

  readonly otherProjects = computed(() =>
    this.content
      .projects()
      .filter((project) => project.slug !== this.slug())
      .slice(0, 3),
  );
}
