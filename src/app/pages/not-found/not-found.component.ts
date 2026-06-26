import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiButtonComponent } from '../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [UiButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-screen flex-col items-center justify-center gap-5 px-5 text-center">
      <span class="text-gradient-gold text-7xl font-extrabold">404</span>
      <h1 class="text-2xl font-bold text-sand">هذه الصفحة غير موجودة</h1>
      <p class="max-w-sm text-sm text-sand-dim">يبدو أن الرابط الذي وصلت منه غير صحيح أو تم نقل الصفحة.</p>
      <app-button label="العودة للرئيسية" variant="primary" routerLink="/" />
    </div>
  `,
})
export class NotFoundComponent {}
