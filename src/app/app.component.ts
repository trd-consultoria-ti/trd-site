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
import { WhatsAppIconComponent } from './shared/whatsapp-icon.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    TrdPressMotionDirective,
    WhatsAppIconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#main">Pular para o conteúdo principal</a>
    <div class="trd-scroll-progress" aria-hidden="true"></div>
    <div class="trd-ambient-backdrop" aria-hidden="true"></div>
    <div class="relative z-[1] flex min-h-[100dvh] w-full flex-col">
      <app-navbar (mobileMenuOpenChange)="mobileDrawerOpen.set($event)" />
      <main id="main" [attr.inert]="mobileDrawerOpen() ? '' : null" class="flex flex-1 flex-col min-h-[100dvh] w-full">
        <router-outlet />
      </main>
      <app-footer [attr.inert]="mobileDrawerOpen() ? '' : null" />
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
      <trd-whatsapp-icon [size]="21" />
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
  readonly mobileDrawerOpen = signal(false);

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
