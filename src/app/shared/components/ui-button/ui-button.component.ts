import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon.component';
import { IconName } from '../../../core/models/icon-name.model';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (href()) {
      <a [href]="href()" target="_blank" rel="noopener noreferrer" [class]="classes()">
        <span>{{ label() }}</span>
        @if (icon()) {
          <app-icon [name]="icon()!" class="h-4.5 w-4.5 rtl:-scale-x-100" />
        }
      </a>
    } @else if (routerLink()) {
      <a [routerLink]="routerLink()" [fragment]="fragment()" [class]="classes()">
        <span>{{ label() }}</span>
        @if (icon()) {
          <app-icon [name]="icon()!" class="h-4.5 w-4.5 rtl:-scale-x-100" />
        }
      </a>
    } @else {
      <button type="button" [class]="classes()">
        <span>{{ label() }}</span>
        @if (icon()) {
          <app-icon [name]="icon()!" class="h-4.5 w-4.5 rtl:-scale-x-100" />
        }
      </button>
    }
  `,
})
export class UiButtonComponent {
  readonly label = input.required<string>();
  readonly variant = input<ButtonVariant>('primary');
  readonly icon = input<IconName | undefined>(undefined);
  readonly href = input<string | undefined>(undefined);
  readonly routerLink = input<string | undefined>(undefined);
  readonly fragment = input<string | undefined>(undefined);

  private readonly base =
    'group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm md:text-base font-semibold transition-all duration-500 ease-out';

  private readonly variants: Record<ButtonVariant, string> = {
    primary:
      'bg-gradient-to-l from-gold-light via-gold to-bronze text-ink shadow-glow hover:shadow-[0_25px_70px_-15px_rgba(214,175,86,0.45)] hover:-translate-y-0.5',
    secondary: 'glass text-sand hover:border-gold/40 hover:-translate-y-0.5',
    ghost: 'text-sand-dim hover:text-gold',
  };

  readonly classes = computed(() => `${this.base} ${this.variants[this.variant()]}`);
}
