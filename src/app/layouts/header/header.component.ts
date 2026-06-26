import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioContentService } from '../../core/services/portfolio-content.service';
import { UiButtonComponent } from '../../shared/components/ui-button/ui-button.component';

interface NavItem {
  label: string;
  fragment: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, UiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  private readonly content = inject(PortfolioContentService);
  readonly site = this.content.site;

  readonly isScrolled = signal(false);
  readonly isMenuOpen = signal(false);

  readonly navItems: NavItem[] = [
    { label: 'عني', fragment: 'about' },
    { label: 'الخدمات', fragment: 'services' },
    { label: 'أعمالي', fragment: 'projects' },
    { label: 'آلية العمل', fragment: 'process' },
    { label: 'المهارات', fragment: 'skills' },
    { label: 'تواصل', fragment: 'contact' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 24);
  }

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
