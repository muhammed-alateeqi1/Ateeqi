import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from '../../../core/models/icon-name.model';

@Component({
  selector: 'app-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      [attr.class]="class()"
    >
      @switch (name()) {
        @case ('web') {
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17M12 3.5c2.2 2.3 3.3 5.4 3.3 8.5s-1.1 6.2-3.3 8.5c-2.2-2.3-3.3-5.4-3.3-8.5S9.8 5.8 12 3.5Z" />
        }
        @case ('menu') {
          <path d="M7 3.5v6c0 1.2-1 2-2 2v9M9 3.5v8M7 3.5v8" />
          <path d="M16 3.5c-1.7 1-2.5 2.7-2.5 4.8 0 1.7.9 3 2 3.5v9" stroke-linecap="round" />
        }
        @case ('system') {
          <rect x="3.5" y="4.5" width="7.5" height="7.5" rx="2" />
          <rect x="13" y="4.5" width="7.5" height="7.5" rx="2" />
          <rect x="3.5" y="13" width="7.5" height="6.5" rx="2" />
          <rect x="13" y="13" width="7.5" height="6.5" rx="2" />
        }
        @case ('crm') {
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
          <circle cx="17" cy="7" r="2.2" />
          <path d="M15 19c.2-2.2 1.8-3.7 4-3.9" />
        }
        @case ('education') {
          <path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z" />
          <path d="M6.5 10.5v5c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-5" />
          <path d="M20 9v6" />
        }
        @case ('design') {
          <path d="M4 17.5 16.5 5a2 2 0 0 1 2.8 2.8L7 20.5l-4 1 1-4Z" />
          <path d="M14.5 6.5l3 3" />
        }
        @case ('consulting') {
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5v5l3 2" />
        }
        @case ('performance') {
          <path d="M3.5 19h17" />
          <path d="M6.5 19v-5M12 19v-9M17.5 19V7" />
        }
        @case ('speed') {
          <path d="M12 12 16 8" />
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 5.5v1.2M18.5 12h-1.2M5.5 12h1.2M12 17.3v1.2" />
        }
        @case ('sparkles') {
          <path d="M12 3.5 13.5 9l5.5 1.5-5.5 1.5L12 17.5 10.5 12 5 10.5 10.5 9 12 3.5Z" />
          <path d="M18.5 16.5 19 18l1.5.5L19 19l-.5 1.5L18 19l-1.5-.5L18 18l.5-1.5Z" />
        }
        @case ('responsive') {
          <rect x="3.5" y="5" width="13" height="9" rx="1.5" />
          <path d="M8 18.5h6" />
          <rect x="16.5" y="10" width="4.5" height="8" rx="1.2" />
        }
        @case ('code') {
          <path d="M9 7 4.5 12 9 17" />
          <path d="M15 7l4.5 5-4.5 5" />
        }
        @case ('target') {
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="0.8" fill="currentColor" />
        }
        @case ('support') {
          <path d="M4 13a8 8 0 0 1 16 0" />
          <rect x="3.2" y="13" width="4" height="5" rx="1.2" />
          <rect x="16.8" y="13" width="4" height="5" rx="1.2" />
          <path d="M7.2 18v.5a3 3 0 0 0 3 3h2.3" />
        }
        @case ('search') {
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M19.5 19.5 15.3 15.3" />
        }
        @case ('rocket') {
          <path d="M12 3.5c2.8.7 4.8 3.4 4.8 7.3 0 2.4-.8 4.3-1.8 5.7l-3-1.2-3 1.2c-1-1.4-1.8-3.3-1.8-5.7 0-3.9 2-6.6 4.8-7.3Z" />
          <path d="M9.5 16.5 8 20l2.5-1 1.5 1.5 1.5-1.5 2.5 1-1.5-3.5" />
          <circle cx="12" cy="10.5" r="1.4" />
        }
        @case ('telegram') {
          <path d="M3.5 11.8 19.8 4.6c.8-.4 1.6.2 1.3 1.1l-3.3 13.3c-.2.9-1.1 1.1-1.8.6l-4-3.1-2.3 2.2c-.5.5-1.2.2-1.2-.5l.2-3.9 9.8-9.1-12 7.7-3-1c-.8-.3-.8-1.4 0-1.6Z" />
        }
        @case ('instagram') {
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="16.8" cy="7.2" r="0.9" fill="currentColor" stroke="none" />
        }
        @case ('facebook') {
          <path
            d="M14.5 21v-7h2.4l.4-3h-2.8V9.2c0-.9.3-1.5 1.6-1.5h1.4V5.1c-.7-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3V11H8.5v3H11v7"
          />
        }
        @case ('email') {
          <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
          <path d="M4.5 7 12 13l7.5-6" />
        }
        @case ('arrow') {
          <path d="M5 12h14M13 6l6 6-6 6" />
        }
        @case ('check') {
          <path d="M5 13l4.5 4.5L19 8" />
        }
      }
    </svg>
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly class = input<string>('h-6 w-6');
}
