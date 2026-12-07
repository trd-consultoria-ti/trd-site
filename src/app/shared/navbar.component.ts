import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  PLATFORM_ID,
  inject,
  output,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { TrdLiquidGlassDirective } from '../core/liquid-glass';
import { TrdMagneticDirective, TrdPressMotionDirective } from '../core/motion';
import { ThemeService } from '../core/theme.service';
import { TrdLogoComponent } from './trd-logo.component';

interface NavAnchor {
  label: string;
  fragment: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLink,
    TrdLogoComponent,
    TrdLiquidGlassDirective,
    TrdPressMotionDirective,
    TrdMagneticDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'sticky top-0 z-50 block w-full',
  },
  template: `
    <div
      class="w-full px-3 sm:px-6"
      style="padding-top: max(0.75rem, env(safe-area-inset-top, 0px));"
    >
      <header trdLiquidGlass="chrome" class="glass-navbar relative z-[55] mx-auto max-w-[1240px] rounded-full">
        <div class="flex items-center justify-between gap-2 px-4 py-2 sm:gap-3 sm:px-6">
        <a
          routerLink="/"
          (click)="handleHomeClick($event)"
          trdPressMotion
          class="inline-flex min-h-[44px] shrink-0 items-center rounded-2xl pr-1 focus-visible:outline-2"
          style="background: transparent;"
          aria-label="TRD Consultoria, voltar ao início"
        >
          <trd-logo [size]="31" />
        </a>

        <nav class="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Navegação institucional">
          @for (item of navItems; track item.fragment) {
            <a
              [href]="'/#' + item.fragment"
              (click)="navigateToSection($event, item.fragment)"
              trdPressMotion
              [class.nav-link-active]="activeSection() === item.fragment"
              [attr.aria-current]="activeSection() === item.fragment ? 'location' : null"
              class="nav-desktop-link inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-2.5 text-sm font-medium text-secondary transition-colors hover:bg-black/[0.04] hover:text-ink dark:hover:bg-white/[0.07] xl:px-3.5 xl:text-[0.925rem]"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="flex shrink-0 items-center gap-3">
          <span
            class="glass-chrome-pill hidden items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium text-secondary md:inline-flex lg:hidden xl:inline-flex"
            title="Agenda aberta para diagnóstico inicial gratuito sob sigilo (NDA)"
          >
            <span class="status-beacon-green shrink-0" aria-hidden="true"></span>
            <span class="font-semibold text-ink">Agenda aberta</span>
          </span>

          <button
            type="button"
            (click)="themeService.toggleTheme()"
            trdPressMotion
            class="glass-icon-btn inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full text-ink transition-transform hover:-translate-y-0.5 active:scale-95"
            [attr.aria-label]="
              themeService.isDark() ? 'Alternar para modo claro' : 'Alternar para modo escuro'
            "
            [attr.title]="
              themeService.isDark()
                ? 'Alternar para Liquid Glass Claro (Atalho: Alt + T ou Ctrl + M)'
                : 'Alternar para Liquid Glass Escuro (Atalho: Alt + T ou Ctrl + M)'
            "
          >
            @if (themeService.isDark()) {
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5"></circle>
                <path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"></path>
              </svg>
            } @else {
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"></path>
              </svg>
            }
          </button>

          <a
            href="/#arquitetura"
            (click)="navigateToSection($event, 'arquitetura')"
            trdPressMotion
            trdMagnetic
            class="btn-primary-pill hidden whitespace-nowrap sm:inline-flex"
          >
            Iniciar projeto
          </a>

          <button
            id="mobile-menu-trigger"
            type="button"
            (click)="toggleMobileMenu()"
            trdPressMotion
            class="glass-icon-btn inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full text-ink lg:hidden"
            [attr.aria-expanded]="mobileOpen() && !mobileClosing()"
            aria-controls="mobile-glass-drawer"
            [attr.aria-label]="mobileOpen() && !mobileClosing() ? 'Fechar menu de navegação' : 'Abrir menu de navegação'"
          >
            <span class="hamburger-icon" [class.is-open]="mobileOpen() && !mobileClosing()" aria-hidden="true">
              <span class="hamburger-line hamburger-line-top"></span>
              <span class="hamburger-line hamburger-line-mid"></span>
              <span class="hamburger-line hamburger-line-bot"></span>
            </span>
          </button>
        </div>
        </div>
      </header>

      @if (mobileOpen()) {
        <div
          class="mobile-nav-scrim lg:hidden"
          [class.is-closing]="mobileClosing()"
          (click)="closeMobileMenu()"
          aria-hidden="true"
        ></div>
        <div
          id="mobile-glass-drawer"
          trdLiquidGlass="overlay"
          class="mobile-glass-drawer px-5 pb-6 pt-4 lg:hidden"
          [class.is-closing]="mobileClosing()"
          role="dialog"
          aria-modal="true"
          aria-label="Menu móvel institucional"
        >
          <div class="mb-3 flex items-center justify-between rounded-2xl border border-[var(--glass-border)] bg-slate-900/[0.03] px-3.5 py-2 text-xs text-secondary dark:bg-white/[0.04]">
            <span class="font-medium">Diagnóstico inicial</span>
            <span class="inline-flex items-center gap-2 font-semibold text-ink">
              <span class="status-beacon-green shrink-0" aria-hidden="true"></span>
              <span>Agenda aberta</span>
            </span>
          </div>
          <nav class="flex flex-col gap-2">
            @for (item of navItems; track item.fragment) {
              <a
                [href]="'/#' + item.fragment"
                (click)="navigateToSection($event, item.fragment)"
                trdPressMotion
                class="mobile-nav-row flex min-h-[48px] items-center justify-between px-4 text-base font-medium text-ink"
              >
                <span>{{ item.label }}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M9 18l6-6-6-6"></path>
                </svg>
              </a>
            }
            <a
              href="/#arquitetura"
              (click)="navigateToSection($event, 'arquitetura')"
              trdPressMotion
              trdMagnetic
              class="btn-primary-pill mt-2 w-full"
            >
              Iniciar projeto
            </a>
          </nav>
        </div>
      }
    </div>
  `,
})
export class NavbarComponent implements AfterViewInit {
  readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly mobileMenuOpenChange = output<boolean>();

  readonly mobileOpen = signal(false);
  readonly mobileClosing = signal(false);
  readonly activeSection = signal<string | null>(null);

  // Blindagem contra reentrância de toque no drawer
  private isToggling = false;
  private toggleTimer: ReturnType<typeof setTimeout> | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;
  private spyObserver: IntersectionObserver | null = null;
  private scrollCleanup: (() => void) | null = null;
  private scrollRaf = 0;
  private desktopMqCleanup: (() => void) | null = null;

  readonly navItems: NavAnchor[] = [
    { label: 'Benefícios', fragment: 'beneficios' },
    { label: 'Como funciona', fragment: 'como-funciona' },
    { label: 'Resultados', fragment: 'experiencia' },
    { label: 'Simulador', fragment: 'arquitetura' },
    { label: 'Contato', fragment: 'contato' },
  ];

  constructor() {
    const routerSub = this.router.events
      .pipe(filter((ev): ev is NavigationEnd => ev instanceof NavigationEnd))
      .subscribe(() => {
        if (this.router.url === '/' || this.router.url.startsWith('/#')) {
          setTimeout(() => this.setupScrollspy(), 60);
        } else {
          this.teardownScrollspy();
          this.activeSection.set(null);
        }
      });

    this.destroyRef.onDestroy(() => {
      routerSub.unsubscribe();
      this.clearDrawerTimers();
      this.teardownScrollspy();
      this.desktopMqCleanup?.();
      this.desktopMqCleanup = null;
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const win = this.doc.defaultView;
    if (!win || typeof win.matchMedia !== 'function') return;

    const desktopMq = win.matchMedia('(min-width: 1024px)');
    const onDesktopChange = () => {
      if (desktopMq.matches) {
        this.closeMobileMenu(true);
        this.setupScrollspy();
      } else {
        this.teardownScrollspy();
        this.activeSection.set(null);
      }
    };

    onDesktopChange();
    desktopMq.addEventListener('change', onDesktopChange);
    this.desktopMqCleanup = () => desktopMq.removeEventListener('change', onDesktopChange);
  }

  private setupScrollspy(): void {
    this.teardownScrollspy();
    const win = this.doc.defaultView;
    if (!win || typeof IntersectionObserver === 'undefined') return;
    if (!win.matchMedia('(min-width: 1024px)').matches) return;
    if (!(this.router.url === '/' || this.router.url.startsWith('/#'))) return;

    const heroSection = this.doc.getElementById('inicio');
    const sections = this.navItems
      .map((item) => this.doc.getElementById(item.fragment))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    if (win.scrollY < 260) {
      this.activeSection.set(null);
    }

    const visibleRatios = new Map<string, number>();
    this.spyObserver = new IntersectionObserver(
      (entries) => {
        if (win.scrollY < 260) {
          visibleRatios.clear();
          this.activeSection.set(null);
          return;
        }

        for (const entry of entries) {
          const id = entry.target.id;
          if (id === 'inicio') {
            if (entry.isIntersecting && win.scrollY < 260) {
              visibleRatios.clear();
              this.activeSection.set(null);
            }
            continue;
          }
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }
        if (visibleRatios.size === 0) {
          if (win.scrollY < 260) {
            this.activeSection.set(null);
          }
          return;
        }
        let bestId: string | null = null;
        let bestRatio = -1;
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        this.activeSection.set(bestId);
      },
      {
        root: null,
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    if (heroSection) {
      this.spyObserver.observe(heroSection);
    }
    sections.forEach((sec) => this.spyObserver?.observe(sec));

    const onScroll = () => {
      if (this.scrollRaf) return;
      this.scrollRaf = win.requestAnimationFrame(() => {
        this.scrollRaf = 0;
        if (win.scrollY < 260) {
          visibleRatios.clear();
          this.activeSection.set(null);
        }
      });
    };
    win.addEventListener('scroll', onScroll, { passive: true });
    this.scrollCleanup = () => win.removeEventListener('scroll', onScroll);
  }

  private teardownScrollspy(): void {
    this.spyObserver?.disconnect();
    this.spyObserver = null;
    this.scrollCleanup?.();
    this.scrollCleanup = null;
    if (this.scrollRaf) {
      this.doc.defaultView?.cancelAnimationFrame(this.scrollRaf);
      this.scrollRaf = 0;
    }
  }

  private clearDrawerTimers(): void {
    if (this.toggleTimer !== null) {
      clearTimeout(this.toggleTimer);
      this.toggleTimer = null;
    }
    if (this.closeTimer !== null) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    this.isToggling = false;
  }

  toggleMobileMenu(): void {
    if (this.isToggling) return;
    if (this.mobileOpen() && !this.mobileClosing()) {
      this.closeMobileMenu();
      return;
    }
    this.clearDrawerTimers();
    this.isToggling = true;
    this.mobileClosing.set(false);
    this.mobileOpen.set(true);
    this.mobileMenuOpenChange.emit(true);

    setTimeout(() => {
      const firstLink = this.doc.querySelector<HTMLElement>('#mobile-glass-drawer nav a');
      firstLink?.focus();
    }, 60);

    this.toggleTimer = setTimeout(() => {
      this.isToggling = false;
      this.toggleTimer = null;
    }, 280);
  }

  closeMobileMenu(immediate = false, restoreFocus = false): void {
    this.clearDrawerTimers();
    if (!this.mobileOpen()) return;

    const finalizeClose = () => {
      this.mobileClosing.set(false);
      this.mobileOpen.set(false);
      this.mobileMenuOpenChange.emit(false);
      if (restoreFocus) {
        this.doc.getElementById('mobile-menu-trigger')?.focus();
      }
    };

    const prefersReduced =
      this.doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

    if (immediate || prefersReduced) {
      finalizeClose();
      return;
    }

    this.mobileClosing.set(true);
    this.closeTimer = setTimeout(() => {
      finalizeClose();
      this.closeTimer = null;
    }, 180);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.mobileOpen()) {
      this.closeMobileMenu(false, true);
    }
  }

  private getScrollBehavior(): ScrollBehavior {
    return this.doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
  }

  handleHomeClick(event: MouseEvent): void {
    this.closeMobileMenu(true);
    if (this.router.url === '/' || this.router.url.startsWith('/#')) {
      event.preventDefault();
      this.activeSection.set(null);
      this.doc.defaultView?.scrollTo({ top: 0, behavior: this.getScrollBehavior() });
    }
  }

  navigateToSection(event: MouseEvent, fragment: string): void {
    event.preventDefault();
    this.closeMobileMenu(true);

    const scrollTarget = () => {
      const el = this.doc.getElementById(fragment);
      if (el) {
        el.scrollIntoView({ behavior: this.getScrollBehavior(), block: 'start' });
      }
    };

    if (this.router.url === '/' || this.router.url.startsWith('/#')) {
      scrollTarget();
    } else {
      void this.router.navigate(['/'], { fragment }).then(() => {
        setTimeout(scrollTarget, 240);
      });
    }
  }
}
