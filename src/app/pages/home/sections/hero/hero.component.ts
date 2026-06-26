import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiButtonComponent } from '../../../../shared/components/ui-button/ui-button.component';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [UiButtonComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  readonly stats = [
    { value: '+7', label: 'مشاريع رقمية منجزة' },
    { value: '+4', label: 'قطاعات أعمال مختلفة' },
    { value: '100%', label: 'تركيز على نتائجك' },
  ];
}
