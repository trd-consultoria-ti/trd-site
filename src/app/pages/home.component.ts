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
  TrdLiquidGlassDirective,
} from '../core/liquid-glass';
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
    TrdLiquidGlassDirective,
    TrdPressMotionDirective,
    TrdMagneticDirective,
    TrdOdometerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- 1. HERO (1st screen: immediate presence, TRD signature typography + Zette Liquid Glass Showcase) -->
    <section
      id="inicio"
      class="relative pt-4 pb-10 sm:pt-6 sm:pb-14 lg:pt-8 lg:pb-20 xl:pt-10 xl:pb-24"
    >
      <div class="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div class="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          <!-- Hero Copy & Primary Actions -->
          <div class="hero-enter lg:col-span-7">
            <div class="glass-chip inline-flex items-center gap-2.5 px-3.5 py-1.5 text-xs font-semibold text-ink sm:px-4">
              <span class="status-beacon-green shrink-0" aria-hidden="true"></span>
              <span>Sistemas próprios e suporte sênior • Brasília com atuação nacional</span>
            </div>

            <h1
              class="mt-4 max-w-[21ch] text-[clamp(1.85rem,6.2vw,2.35rem)] font-bold leading-[1.09] tracking-[-0.032em] text-ink sm:text-[2.65rem] lg:text-[clamp(2.85rem,3.5vw,3.4rem)] lg:leading-[1.07]"
              style="text-wrap: balance;"
            >
              Seu sistema próprio, feito para a sua operação —
              <span class="hero-accent-text">sem pagar licença por usuário</span>
            </h1>

            <p class="mt-4 max-w-[56ch] text-[0.95rem] leading-relaxed text-secondary sm:mt-5 sm:text-[1.0625rem]">
              Substituímos planilhas frágeis e softwares engessados por plataformas 100% suas — ou assumimos a estabilidade do sistema que você já usa, com suporte direto de quem construiu e propriedade intelectual integral.
            </p>

            <div class="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#arquitetura"
                (click)="scrollToSection($event, 'arquitetura')"
                trdPressMotion
                trdMagnetic
                class="btn-primary-pill min-h-[48px] w-full sm:w-auto"
              >
                Montar meu projeto
              </a>
              <a
                href="#experiencia"
                (click)="scrollToSection($event, 'experiencia')"
                trdPressMotion
                class="btn-glass-pill min-h-[48px] w-full sm:w-auto"
              >
                Ver resultados reais
              </a>
            </div>

            <!-- Mobile Hero Balcony Showcase (< 768px: Zette bust-only emerging from Liquid Glass balcony + tablet & Hero proof pillars) -->
            <div class="zette-balcony-stage zette-balcony-stage--mobile mt-4 md:hidden">
              <div class="zette-bust-viewport zette-bust-viewport--mobile">
                <img
                  src="assets/zette/zette-hero-resolve-sm.webp"
                  alt="Busto da Zette, mascote oficial da TRD Consultoria, vestindo polo azul-marinho e apresentando o painel do sistema próprio no tablet"
                  width="360"
                  height="710"
                  decoding="async"
                  class="zette-hero-bust-img"
                />
              </div>

              <div
                class="zette-balcony-parapet zette-balcony-parapet--mobile"
                data-lg-engine="layer0"
                aria-label="Destaques do sistema próprio TRD"
              >
                <div class="zette-balcony-sill" aria-hidden="true"></div>
                <div class="zette-balcony-caption">
                  <span class="status-beacon-green shrink-0" aria-hidden="true"></span>
                  <span>Painel entregue no seu CNPJ • Sem taxa por usuário</span>
                </div>
                <div class="zette-balcony-pillars">
                  <div class="zette-balcony-pillar">
                    <span class="zette-float-icon zette-float-icon--emerald" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                        <polyline points="9 12 11 14 15 10"></polyline>
                      </svg>
                    </span>
                    <div class="min-w-0">
                      <p class="text-xs font-bold leading-tight text-ink">100% Código Próprio</p>
                      <p class="metric-mono mt-0.5 text-[0.6875rem] font-medium text-muted">Lei 9.609/98</p>
                    </div>
                  </div>

                  <div class="zette-balcony-pillar">
                    <span class="zette-float-icon zette-float-icon--cyan" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                        <polyline points="2 17 12 22 22 17"></polyline>
                        <polyline points="2 12 12 17 22 12"></polyline>
                      </svg>
                    </span>
                    <div class="min-w-0">
                      <p class="text-xs font-bold leading-tight text-ink">Zero licença</p>
                      <p class="mt-0.5 text-[0.6875rem] font-medium text-muted">Base no seu CNPJ</p>
                    </div>
                  </div>
                </div>
              </div>
              <div class="zette-balcony-slab" aria-hidden="true"></div>
            </div>

            <dl class="mt-6 grid grid-cols-1 gap-3.5 border-t border-[var(--glass-outline)] pt-5 min-[420px]:grid-cols-3 min-[420px]:gap-3 sm:mt-8 sm:gap-0 sm:divide-x sm:divide-[var(--glass-outline)] sm:pt-6">
              <div class="hero-metric-item min-w-0 break-words sm:pr-4">
                <dt class="text-xs font-medium text-muted">Atendimento direto</dt>
                <dd class="mt-1 text-base font-bold text-ink sm:text-lg">
                  Com quem construiu
                </dd>
              </div>
              <div class="hero-metric-item min-w-0 break-words sm:px-4">
                <dt class="text-xs font-medium text-muted">Sistema no seu nome</dt>
                <dd class="metric-mono mt-1 text-lg font-bold text-ink sm:text-xl">
                  <trd-odometer value="100%" [eager]="true" />
                </dd>
              </div>
              <div class="hero-metric-item min-w-0 break-words sm:pl-4">
                <dt class="text-xs font-medium text-muted">Acompanhamento</dt>
                <dd class="mt-1 text-base font-bold text-ink sm:text-lg">
                  Horário comercial
                </dd>
              </div>
            </dl>
          </div>

          <!-- Zette Protagonist Showcase (Tablet & Desktop >= 768px: Bust-only emerging from architectural Liquid Glass Balcony with tablet & Hero value pillars) -->
          <div class="hidden md:block lg:col-span-5">
            <div class="zette-balcony-stage mx-auto w-full max-w-[440px] lg:max-w-[460px]">
              <div class="zette-bust-viewport">
                <img
                  src="assets/zette/zette-hero-resolve.webp"
                  alt="Busto da Zette, mascote oficial da TRD Consultoria, vestindo polo azul-marinho com símbolo Keystone e apresentando o sistema próprio no tablet"
                  width="580"
                  height="1144"
                  decoding="async"
                  fetchpriority="high"
                  class="zette-hero-bust-img"
                />
              </div>

              <div
                trdLiquidGlass="overlay"
                class="zette-balcony-parapet"
                aria-label="Garantias do sistema próprio TRD"
              >
                <div class="zette-balcony-sill" aria-hidden="true"></div>
                <div class="zette-balcony-caption">
                  <span class="status-beacon-green shrink-0" aria-hidden="true"></span>
                  <span>Painel entregue no seu CNPJ • Sem mensalidade por usuário</span>
                </div>

                <div class="zette-balcony-pillars">
                  <div class="zette-balcony-pillar">
                    <span class="zette-float-icon zette-float-icon--emerald" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                        <polyline points="9 12 11 14 15 10"></polyline>
                      </svg>
                    </span>
                    <div class="min-w-0">
                      <p class="text-xs font-bold leading-tight text-ink sm:text-[0.8125rem]">100% Código Próprio</p>
                      <p class="metric-mono mt-0.5 text-[0.6875rem] font-medium text-muted">Lei 9.609/98</p>
                    </div>
                  </div>

                  <div class="zette-balcony-pillar">
                    <span class="zette-float-icon zette-float-icon--cyan" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                        <polyline points="2 17 12 22 22 17"></polyline>
                        <polyline points="2 12 12 17 22 12"></polyline>
                      </svg>
                    </span>
                    <div class="min-w-0">
                      <p class="text-xs font-bold leading-tight text-ink sm:text-[0.8125rem]">Zero licença por usuário</p>
                      <p class="mt-0.5 text-[0.6875rem] font-medium text-muted">Base no seu CNPJ</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="zette-balcony-slab" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Divisor Óptico 1A -> 1B -->
    <div class="mx-auto max-w-[1040px] px-5 sm:px-8" aria-hidden="true">
      <div class="h-px w-full bg-gradient-to-r from-transparent via-[var(--accent-cyan-border)] to-transparent opacity-70"></div>
    </div>

    <!-- 2. CONSOLE OPERACIONAL INTERATIVO (Ato 1B: inversão de eixo Desktop — Console esq / Copy dir) -->
    <section id="console" class="py-14 sm:py-20 lg:py-24" aria-labelledby="console-heading">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div class="order-1 lg:order-2 lg:col-span-5">
            <span class="metric-mono inline-block text-xs font-semibold tracking-wider text-[var(--accent-cyan)]">
              00 // CONSOLE OPERACIONAL
            </span>
            <h2
              id="console-heading"
              class="mt-3 text-[clamp(1.5rem,5.2vw,1.85rem)] font-bold leading-[1.12] text-ink sm:text-[2.15rem] lg:text-[2.5rem]"
              style="text-wrap: balance;"
            >
              Veja na prática como sua operação ganha controle em um só lugar
            </h2>
            <p class="mt-4 max-w-[60ch] text-base leading-relaxed text-secondary sm:text-lg">
              Alterne entre um sistema próprio sob medida e o suporte contínuo para aplicações em produção. Clique nos módulos ao lado para inspecionar cada fluxo.
            </p>

            <ul class="mt-6 space-y-3 text-sm text-secondary">
              <li class="flex items-start gap-2.5">
                <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-emerald)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Fluxos sob medida para comercial, equipes em campo e painel executivo</span>
              </li>
              <li class="flex items-start gap-2.5">
                <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-emerald)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Base de dados exclusiva, trilha LGPD e propriedade intelectual no seu CNPJ</span>
              </li>
              <li class="flex items-start gap-2.5">
                <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-emerald)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Acompanhamento técnico próximo em horário comercial, direto com quem construiu</span>
              </li>
            </ul>
          </div>

          <div class="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <app-hero-console />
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
    <section id="arquitetura" class="py-20 lg:py-28">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div class="mb-10 max-w-3xl sm:mb-12">
          <span class="metric-mono inline-block text-xs font-semibold tracking-wider text-[var(--accent-cyan)]">
            04 // DIAGNÓSTICO DE ESCOPO
          </span>
          <h2 class="mt-3 text-[clamp(1.5rem,5.2vw,1.85rem)] font-bold leading-[1.12] text-ink sm:text-[2.15rem] lg:text-[2.5rem]">
            Monte o escopo do seu sistema em 1 minuto
          </h2>
          <p class="mt-4 max-w-[60ch] text-base leading-relaxed text-secondary sm:text-lg">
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
