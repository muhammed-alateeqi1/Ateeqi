import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-glass-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="glass relative h-full overflow-hidden rounded-card p-7 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-glow"
    >
      <ng-content />
    </div>
  `,
})
export class GlassCardComponent {}
