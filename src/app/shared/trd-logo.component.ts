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
      [class]="
        compact()
          ? 'block h-6 w-auto bg-transparent'
          : 'block h-[25px] w-auto bg-transparent min-[360px]:h-7 sm:h-8'
      "
    />
  `,
})
export class TrdLogoComponent {
  readonly themeService = inject(ThemeService);
  readonly compact = input<boolean>(false);
}
