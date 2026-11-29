import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TrdPressMotionDirective } from './core/motion';
import { ThemeService } from './core/theme.service';
import { FooterComponent } from './shared/footer.component';
import { NavbarComponent } from './shared/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, TrdPressMotionDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#main">Pular para o conteúdo principal</a>
    <div class="trd-scroll-progress" aria-hidden="true"></div>
    <div class="trd-ambient-backdrop" aria-hidden="true"></div>
    <div class="relative z-[1] flex min-h-[100dvh] w-full flex-col">
      <app-navbar />
      <main id="main" class="flex flex-1 flex-col min-h-[100dvh] w-full">
        <router-outlet />
      </main>
      <app-footer />
    </div>

    <!-- Floating WhatsApp Quick-Action (appears smoothly after scrolling past the Hero; stays under mobile drawer z-48) -->
    <a
      href="https://wa.me/5561999526374?text=Ol%C3%A1%20Thiago%2C%20estou%20no%20site%20da%20TRD%20Consultoria%20e%20gostaria%20de%20conversar%20sobre%20um%20sistema%20para%20a%20minha%20empresa."
      target="_blank"
      rel="noopener"
      trdPressMotion
      [class.is-visible]="showWhatsAppFab()"
      [attr.aria-hidden]="!showWhatsAppFab()"
      [attr.tabindex]="showWhatsAppFab() ? 0 : -1"
      aria-label="Falar com a TRD Consultoria no WhatsApp"
      class="trd-whatsapp-fab"
    >
      <span class="relative inline-flex shrink-0 items-center justify-center" aria-hidden="true">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
        <span class="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#059669] bg-[#4ade80]"></span>
      </span>
      <span class="hidden text-sm font-semibold tracking-[-0.01em] sm:inline">WhatsApp</span>
    </a>
  `,
})
export class AppComponent implements AfterViewInit {
  private readonly themeService = inject(ThemeService);
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly showWhatsAppFab = signal(false);

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const win = this.doc.defaultView;
    if (!win) return;

    let rafId = 0;
    const syncVisibility = () => {
      rafId = 0;
      const shouldShow = win.scrollY > 420;
      if (this.showWhatsAppFab() !== shouldShow) {
        this.showWhatsAppFab.set(shouldShow);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = win.requestAnimationFrame(syncVisibility);
    };

    syncVisibility();
    win.addEventListener('scroll', onScroll, { passive: true });
    this.destroyRef.onDestroy(() => {
      win.removeEventListener('scroll', onScroll);
      if (rafId) win.cancelAnimationFrame(rafId);
    });
  }

  @HostListener('window:keydown', ['$event'])
  handleGlobalShortcut(event: KeyboardEvent): void {
    const isAltT = event.altKey && (event.key === 't' || event.key === 'T');
    const isCtrlM = event.ctrlKey && (event.key === 'm' || event.key === 'M');
    if (isAltT || isCtrlM) {
      event.preventDefault();
      this.themeService.toggleTheme();
    }
  }
}
