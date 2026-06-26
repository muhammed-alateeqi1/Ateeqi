import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="containerClasses()">
      <span class="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-light">
        {{ eyebrow() }}
      </span>
      <h2 class="mt-5 text-3xl font-extrabold leading-tight text-sand md:text-4xl lg:text-5xl">
        {{ title() }}
      </h2>
      @if (description()) {
        <p class="mt-4 text-base leading-relaxed text-sand-dim md:text-lg">
          {{ description() }}
        </p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input<string | undefined>(undefined);
  readonly align = input<'center' | 'start'>('center');

  readonly containerClasses = computed(() =>
    this.align() === 'start' ? 'max-w-2xl text-start' : 'mx-auto max-w-2xl text-center',
  );
}
