import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      dir="ltr"
      class="font-latin inline-flex items-center rounded-full border border-gold/20 bg-ink-elevated/60 px-3.5 py-1.5 text-xs font-medium text-sand-dim"
    >
      <ng-content />
    </span>
  `,
})
export class BadgeComponent {}
