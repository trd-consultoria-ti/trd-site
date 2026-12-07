import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { ThemeService } from '../core/theme.service';

@Component({
  selector: 'trd-logo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'trd-logo-root inline-flex items-center bg-transparent select-none',
  },
  template: `
    <img
      [src]="
        themeService.isDark()
          ? 'assets/branding/trd_lockup_white_transparent.svg'
          : 'assets/branding/trd_lockup_dark_transparent.svg'
      "
      alt="TRD Consultoria e Serviços de TI"
      width="144"
      height="36"
      decoding="async"
      class="block w-auto bg-transparent"
      [class.h-[25px]]="!compact()"
      [class.min-[360px]:h-[28px]]="!compact()"
      [class.sm:h-[32px]]="!compact()"
      [class.h-[24px]]="compact()"
    />
  `,
})
export class TrdLogoComponent {
  readonly themeService = inject(ThemeService);
  readonly compact = input<boolean>(false);
  readonly size = input<number>(34);
}
