import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import {
  TrdMagneticDirective,
  TrdOdometerComponent,
  TrdPressMotionDirective,
} from '../core/motion';
import { BenefitsBentoComponent } from '../features/benefits-bento.component';
import { CommercialFaqComponent } from '../features/commercial-faq.component';
import { ContactCtaComponent } from '../features/contact-cta.component';
import { EngineeringProcessComponent } from '../features/engineering-process.component';
import { HeroConsoleComponent } from '../features/hero-console.component';
import { PortfolioShowcaseComponent } from '../features/portfolio-showcase.component';
import { ScopeSimulatorComponent } from '../features/scope-simulator.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroConsoleComponent,
    BenefitsBentoComponent,
    PortfolioShowcaseComponent,
    EngineeringProcessComponent,
    ScopeSimulatorComponent,
    CommercialFaqComponent,
    ContactCtaComponent,
    TrdPressMotionDirective,
    TrdMagneticDirective,
    TrdOdometerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- 1. HERO (1st screen, subtle load entrance, live interactive Liquid Glass app-frame) -->
    <section id="inicio" class="relative flex min-h-[calc(100svh-70px)] items-center py-8 sm:py-12 lg:py-10">
      <div class="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          <!-- Hero Copy & Primary Actions -->
          <div class="hero-enter lg:col-span-5">
            <div class="glass-chip inline-flex items-center gap-2.5 px-4 py-1.5 text-xs font-semibold text-ink">
              <span class="h-2 w-2 shrink-0 rounded-full bg-[var(--status-emerald)]" aria-hidden="true"></span>
              <span>Sistemas próprios e suporte sênior • Brasília com atuação nacional</span>
            </div>

            <h1 class="mt-4 text-[2.05rem] font-bold tracking-[-0.03em] text-ink sm:text-[2.7rem] lg:text-[2.65rem] xl:text-[2.95rem]">
              Seu sistema próprio, feito para a sua operação — sem pagar licença por usuário
            </h1>

            <p class="mt-4 max-w-xl text-base leading-relaxed text-secondary sm:text-[1.0625rem]">
              Substituímos planilhas frágeis e softwares engessados por plataformas 100% suas — ou assumimos a estabilidade do sistema que você já usa, com suporte direto de quem construiu e propriedade intelectual integral.
            </p>

            <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#arquitetura"
                (click)="scrollToSection($event, 'arquitetura')"
                trdPressMotion
                trdMagnetic
                class="btn-primary-pill w-full sm:w-auto"
              >
                Montar meu projeto
              </a>
              <a
                href="#experiencia"
                (click)="scrollToSection($event, 'experiencia')"
                trdPressMotion
                class="btn-glass-pill w-full sm:w-auto"
              >
                Ver resultados reais
              </a>
            </div>

            <!-- Mobile Zette (abaixo dos botões principais, preservando a dobra inicial) -->
            <div class="mt-5 flex justify-center lg:hidden">
              <img
                src="assets/zette-hero-tablet.png"
                alt="Zette, mascote oficial da TRD Consultoria, vestindo polo azul-marinho com símbolo Keystone e segurando um tablet"
                width="360"
                height="710"
                decoding="async"
                fetchpriority="low"
                class="zette-hero-img zette-hero-img--mobile"
              />
            </div>

            <dl class="mt-7 grid grid-cols-1 gap-3 border-t border-[var(--glass-outline)] pt-5 min-[360px]:grid-cols-3 min-[360px]:gap-2.5 sm:mt-8 sm:gap-4 sm:pt-6">
              <div class="hero-metric-item min-w-0 break-words">
                <dt class="text-xs font-medium text-muted">Atendimento direto</dt>
                <dd class="mt-1 text-base font-bold text-ink sm:text-lg">
                  Com quem construiu
                </dd>
              </div>
              <div class="hero-metric-item min-w-0 break-words">
                <dt class="text-xs font-medium text-muted">Sistema no seu nome</dt>
                <dd class="metric-mono mt-1 text-lg font-bold text-ink sm:text-xl">
                  <trd-odometer value="100%" [eager]="true" />
                </dd>
              </div>
              <div class="hero-metric-item min-w-0 break-words">
                <dt class="text-xs font-medium text-muted">Acompanhamento</dt>
                <dd class="mt-1 text-base font-bold text-ink sm:text-lg">
                  Horário comercial
                </dd>
              </div>
            </dl>
          </div>

          <!-- Live Interactive Liquid Glass App-Frame Showcase + Desktop Zette -->
          <div class="hero-enter-delayed lg:col-span-7">
            <div class="lg:flex lg:items-end lg:gap-3">
              <div class="min-w-0 flex-1">
                <app-hero-console />
              </div>
              <div class="hidden shrink-0 self-end lg:flex lg:items-end">
                <img
                  src="assets/zette-hero-tablet.png"
                  alt="Zette, mascote oficial da TRD Consultoria, vestindo polo azul-marinho com símbolo Keystone e apresentando o console com um tablet"
                  width="360"
                  height="710"
                  decoding="async"
                  fetchpriority="low"
                  class="zette-hero-img zette-hero-img--desktop"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. BENEFÍCIOS & OFERTAS (Componente dedicado) -->
    <app-benefits-bento (navigateSection)="scrollToSectionById($event)" />

    <!-- 3. EXPERIÊNCIA & AUTORIDADE (Componente dedicado) -->
    <app-portfolio-showcase />

    <!-- 4. COMO FUNCIONA & SUPORTE CONTÍNUO (Componente dedicado) -->
    <app-engineering-process (navigateSection)="scrollToSectionById($event)" />

    <!-- 5. SIMULADOR DE ESCOPO E ARQUITETURA (@defer (on idle) — 100% Benefícios, ZERO Preços) -->
    <section id="arquitetura" class="py-20 sm:py-24">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div class="mb-10 max-w-3xl sm:mb-12">
          <h2 class="text-2xl font-bold text-ink sm:text-4xl">
            Monte o escopo do seu sistema em 1 minuto
          </h2>
          <p class="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
            Selecione as áreas da sua empresa que precisam de controle, veja os ganhos diretos para a operação e envie seu pedido pronto para o nosso arquiteto responsável.
          </p>
        </div>

        @defer (on idle; prefetch on idle) {
          <app-scope-simulator />
        } @placeholder {
          <div class="glass-panel p-8">
            <div class="skeleton-box h-7 w-64"></div>
            <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="skeleton-box h-24 w-full"></div>
              <div class="skeleton-box h-24 w-full"></div>
            </div>
          </div>
        } @loading (minimum 120ms) {
          <div class="glass-panel p-8" aria-busy="true">
            <div class="skeleton-box h-7 w-64"></div>
            <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="skeleton-box h-24 w-full"></div>
              <div class="skeleton-box h-24 w-full"></div>
            </div>
          </div>
        }
      </div>
    </section>

    <!-- 6. DÚVIDAS FREQUENTES (Componente dedicado) -->
    <app-commercial-faq />

    <!-- 7. CTA EXECUTIVO (#contato — Componente dedicado) -->
    <app-contact-cta />
  `,
})
export class HomeComponent implements AfterViewInit {
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private cardObserver: IntersectionObserver | null = null;
  private portfolioMutationObserver: MutationObserver | null = null;
  private scrollListenerCleanup: (() => void) | null = null;
  private scrollRaf = 0;

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.cardObserver?.disconnect();
      this.cardObserver = null;
      this.portfolioMutationObserver?.disconnect();
      this.portfolioMutationObserver = null;
      this.scrollListenerCleanup?.();
      this.scrollListenerCleanup = null;
      if (this.scrollRaf) {
        cancelAnimationFrame(this.scrollRaf);
        this.scrollRaf = 0;
      }
    });
  }

  scrollToSection(event: MouseEvent, id: string): void {
    event.preventDefault();
    this.scrollToSectionById(id);
  }

  scrollToSectionById(id: string): void {
    const target = this.doc.getElementById(id);
    if (target) {
      const behavior: ScrollBehavior = this.doc.defaultView?.matchMedia?.(
        '(prefers-reduced-motion: reduce)'
      ).matches
        ? 'auto'
        : 'smooth';
      target.scrollIntoView({ behavior, block: 'start' });
    }
  }

  private revealCard(card: Element): void {
    card.classList.remove('reveal-pending');
    card.classList.add('is-revealed');
    this.cardObserver?.unobserve(card);
  }

  private prepareCardForReveal(card: HTMLElement): void {
    if (this.isMobileViewport()) return;
    if (card.dataset['motionObserved']) return;
    card.dataset['motionObserved'] = 'true';

    const win = this.doc.defaultView;
    const viewportHeight = win?.innerHeight ?? 800;
    const rect = card.getBoundingClientRect();

    // Já visível ou acima da dobra: mantém 100% visível sem ocultar (CLS = 0)
    if (rect.top <= viewportHeight * 1.02) {
      card.classList.add('is-revealed');
      return;
    }

    card.classList.add('reveal-pending');
    this.cardObserver?.observe(card);
  }

  private isMobileViewport(): boolean {
    const win = this.doc.defaultView;
    if (!win) return true;
    return typeof win.matchMedia === 'function'
      ? win.matchMedia('(max-width: 767px)').matches
      : win.innerWidth < 768;
  }

  private sweepPassedCards(): void {
    const win = this.doc.defaultView;
    const viewportHeight = win?.innerHeight ?? 800;
    const pending = this.doc.querySelectorAll<HTMLElement>('.reveal-pending');
    pending.forEach((card) => {
      if (card.getBoundingClientRect().top <= viewportHeight + 60) {
        this.revealCard(card);
      }
    });
  }

  private observePortfolioCards(): void {
    if (!this.cardObserver) return;
    const cards = this.doc.querySelectorAll<HTMLElement>('.portfolio-case-card');
    cards.forEach((card) => this.prepareCardForReveal(card));
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // Mobile (< 768px): 100% visível no primeiro ciclo de pintura, zero coupling com IntersectionObserver
    if (this.isMobileViewport()) return;

    const win = this.doc.defaultView;
    const prefersReduced =
      typeof win !== 'undefined' &&
      win !== null &&
      typeof win.matchMedia === 'function' &&
      win.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    // Scroll Reveal Off-Thread via IntersectionObserver + fallback passivo contra fast fling scroll
    if (typeof IntersectionObserver !== 'undefined') {
      this.cardObserver = new IntersectionObserver(
        (entries) => {
          const viewportHeight = this.doc.defaultView?.innerHeight ?? 800;
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top <= viewportHeight) {
              this.revealCard(entry.target);
            }
          });
        },
        {
          root: null,
          rootMargin: '0px 0px -20px 0px',
          threshold: 0.05,
        }
      );

      this.doc
        .querySelectorAll<HTMLElement>('.arch-service-card, .method-step-item')
        .forEach((card) => this.prepareCardForReveal(card));

      this.observePortfolioCards();

      const expContainer = this.doc.getElementById('experiencia');
      if (expContainer && typeof MutationObserver !== 'undefined') {
        this.portfolioMutationObserver = new MutationObserver(() => {
          this.observePortfolioCards();
        });
        this.portfolioMutationObserver.observe(expContainer, {
          childList: true,
          subtree: true,
        });
      }

      if (win) {
        const onScroll = () => {
          if (this.scrollRaf) return;
          this.scrollRaf = requestAnimationFrame(() => {
            this.scrollRaf = 0;
            this.sweepPassedCards();
          });
        };
        win.addEventListener('scroll', onScroll, { passive: true });
        this.scrollListenerCleanup = () => win.removeEventListener('scroll', onScroll);
      }
    }
  }
}
