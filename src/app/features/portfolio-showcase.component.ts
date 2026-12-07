import { httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  InstitutionalPayload,
  LogoContrastMode,
  PortfolioCase,
  PortfolioCategory,
} from '../core/institutional.models';
import { TrdLiquidGlassDirective } from '../core/liquid-glass';
import {
  TrdMagneticDirective,
  TrdOdometerComponent,
  TrdPressMotionDirective,
  TrdSpotlightCardDirective,
} from '../core/motion';
import { ThemeService } from '../core/theme.service';

@Component({
  selector: 'app-portfolio-showcase',
  standalone: true,
  imports: [
    FormsModule,
    TrdLiquidGlassDirective,
    TrdPressMotionDirective,
    TrdMagneticDirective,
    TrdSpotlightCardDirective,
    TrdOdometerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experiencia" class="py-20 lg:py-28">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div class="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div class="lg:col-span-7">
            <span class="metric-mono inline-block text-xs font-semibold tracking-wider text-[var(--accent-cyan)]">
              02 // ENGENHARIA COMPROVADA
            </span>
            <h2 class="mt-3 text-[clamp(1.5rem,5.2vw,1.85rem)] font-bold leading-[1.12] text-ink sm:text-[2.15rem] lg:text-[2.5rem]">
              Experiência comprovada em ecossistemas regulados e plataformas próprias
            </h2>
            <p class="mt-4 max-w-[60ch] text-base leading-relaxed text-secondary sm:text-lg">
              Bagagem técnica consolidada em órgãos de Estado, mercado de capitais, bureaus de crédito de alta concorrência e softwares sob medida em produção.
            </p>
          </div>

          <div class="lg:col-span-5">
            <!-- Desktop & Tablet Editorial Corporate Frame (3:2) -->
            <figure class="glass-card hidden p-2 md:block">
              <img
                src="assets/zette/zette-portfolio-empresa.webp"
                alt="Zette em ambiente corporativo executivo apresentando resultados de sistemas em produção"
                width="840"
                height="560"
                loading="lazy"
                decoding="async"
                class="aspect-[3/2] w-full rounded-[16px] object-cover"
              />
              <figcaption class="metric-mono px-2.5 pt-2 pb-1 text-[0.7rem] font-medium text-muted">
                Brasília • Atuação em ecossistemas críticos nacionais
              </figcaption>
            </figure>

            <!-- Mobile Adapted Editorial Showcase (< 768px: 16:9 proportional mobile frame preserving Zette's head, glasses & tablet) -->
            <figure class="glass-card p-2 md:hidden">
              <img
                src="assets/zette/zette-portfolio-empresa.webp"
                alt="Zette em ambiente corporativo executivo apresentando resultados de sistemas em produção"
                width="840"
                height="560"
                loading="lazy"
                decoding="async"
                class="aspect-[16/9] max-h-[200px] w-full rounded-2xl object-cover object-[52%_18%]"
              />
              <figcaption class="metric-mono px-2 pt-2 pb-0.5 text-[0.7rem] font-medium leading-snug text-secondary">
                Brasília • Atuação em ecossistemas críticos nacionais
              </figcaption>
            </figure>
          </div>
        </div>

        <!-- Single Continuous Institutional Authority Ribbon (NO repeated individual boxes, CLS = 0) -->
        @if (portfolioResource.isLoading()) {
          <div
            class="mt-8 grid grid-cols-2 items-center gap-x-4 gap-y-5 border-y border-[var(--glass-outline)] py-5 sm:grid-cols-4 lg:grid-cols-7"
            aria-hidden="true"
          >
            @for (slot of [1, 2, 3, 4, 5, 6, 7]; track slot) {
              <div class="flex flex-col items-center justify-between gap-2.5 px-2 text-center">
                <div class="skeleton-box h-11 w-full"></div>
                <div class="skeleton-box h-3.5 w-20"></div>
              </div>
            }
          </div>
        } @else if (portfolioResource.hasValue()) {
          <div
            class="mt-8 grid grid-cols-2 items-center gap-x-4 gap-y-5 border-y border-[var(--glass-outline)] py-5 sm:grid-cols-4 lg:grid-cols-7"
            aria-label="Ecossistemas e instituições de referência técnica"
          >
            @for (logo of portfolioResource.value().authorityLogos; track logo.id) {
              <div class="flex flex-col items-center justify-between gap-2.5 px-2 text-center">
                <div class="client-logo-slot h-11 w-full">
                  <img
                    [src]="logo.src"
                    [alt]="logo.name"
                    [class]="logoClass(logo.contrastMode, logo.aspect)"
                    width="108"
                    height="44"
                    loading="eager"
                  />
                </div>
                <span class="text-xs font-medium leading-tight text-secondary">{{ logo.name }}</span>
              </div>
            }
          </div>
        }

        <!-- Interactive Category Segmented Control + Search Filter -->
        <div class="mt-9 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div class="segmented-track grid w-full grid-cols-2 gap-1.5 sm:inline-flex sm:w-auto" role="tablist" aria-label="Filtrar portfólio por domínio">
            @for (cat of categories; track cat.id) {
              <button
                type="button"
                role="tab"
                trdPressMotion
                [attr.aria-selected]="selectedCategory() === cat.id"
                [class.is-active]="selectedCategory() === cat.id"
                (click)="selectedCategory.set(cat.id)"
                class="segmented-btn !min-h-[44px]"
              >
                {{ cat.label }}
              </button>
            }
          </div>

          <div class="relative w-full lg:w-80">
            <label for="portfolio-search" class="sr-only">Buscar projetos por nome ou tecnologia</label>
            <input
              id="portfolio-search"
              type="search"
              [ngModel]="searchQuery()"
              (ngModelChange)="searchQuery.set($event)"
              placeholder="Buscar órgão, case ou stack..."
              class="glass-input min-h-[48px] w-full rounded-full pl-10 pr-10 text-sm placeholder:text-muted"
            />
            <svg
              class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            @if (searchQuery()) {
              <button
                type="button"
                trdPressMotion
                (click)="searchQuery.set('')"
                aria-label="Limpar texto da busca"
                class="absolute inset-y-0 right-0.5 my-auto inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-muted hover:text-ink"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                  <path d="M18 6L6 18M6 6l12 12"></path>
                </svg>
              </button>
            }
          </div>
        </div>

        <!-- 4 REAL STATES OF httpResource -->
        @if (portfolioResource.isLoading()) {
          <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12" aria-busy="true" aria-label="Carregando casos reais">
            <div class="glass-panel p-7 lg:col-span-7">
              <div class="skeleton-box h-6 w-40"></div>
              <div class="skeleton-box mt-4 h-8 w-3/4"></div>
              <div class="skeleton-box mt-4 h-16 w-full"></div>
              <div class="mt-6 flex gap-2">
                <div class="skeleton-box h-7 w-20"></div>
                <div class="skeleton-box h-7 w-24"></div>
                <div class="skeleton-box h-7 w-20"></div>
              </div>
            </div>
            <div class="glass-panel p-7 lg:col-span-5">
              <div class="skeleton-box h-6 w-36"></div>
              <div class="skeleton-box mt-4 h-8 w-2/3"></div>
              <div class="skeleton-box mt-4 h-16 w-full"></div>
              <div class="mt-6 flex gap-2">
                <div class="skeleton-box h-7 w-20"></div>
                <div class="skeleton-box h-7 w-24"></div>
              </div>
            </div>
          </div>
        } @else if (portfolioResource.error()) {
          <div class="glass-panel mt-8 flex flex-col items-center justify-center p-10 text-center" role="alert">
            <div class="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--status-red-soft)] text-[var(--status-red)]">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
            </div>
            <h3 class="mt-4 text-xl font-semibold text-ink">
              Não foi possível carregar o catálogo institucional agora
            </h3>
            <p class="mt-2 max-w-md text-sm text-secondary">
              Verifique sua conexão de rede e acione a sincronização abaixo para recarregar os casos técnicos verificados.
            </p>
            <button
              type="button"
              trdPressMotion
              trdMagnetic
              (click)="reloadPortfolio()"
              class="btn-primary-pill mt-6"
            >
              Recarregar dados
            </button>
          </div>
        } @else if (filteredCases().length === 0) {
          <div class="glass-panel mt-8 flex flex-col items-center justify-center p-10 text-center" role="status">
            <div class="inline-flex h-16 w-16 items-center justify-center rounded-3xl border border-[var(--glass-border)] bg-[var(--bg-elevated)] text-[var(--accent-cyan)]">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7"></circle>
                <path d="m20 20-3.5-3.5"></path>
                <path d="M8.5 11h5"></path>
              </svg>
            </div>
            <h3 class="mt-4 text-xl font-semibold text-ink">
              Nenhum projeto encontrado para este filtro
            </h3>
            <p class="mt-2 max-w-md text-sm leading-relaxed text-secondary">
              Não encontramos entregas correspondentes ao termo <strong>"{{ searchQuery() }}"</strong> na categoria selecionada. Restaure os filtros para visualizar todo o acervo técnico.
            </p>
            <button
              type="button"
              trdPressMotion
              trdMagnetic
              (click)="clearFilters()"
              class="btn-primary-pill mt-6"
            >
              Limpar filtro
            </button>
          </div>
        } @else {
          <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
            @for (item of filteredCases(); track item.id) {
              <article
                trdLiquidGlass="card"
                trdSpotlightCard
                [class]="'portfolio-case-card arch-service-card glass-card col-span-1 flex flex-col justify-between p-6 sm:p-7 md:col-span-12 ' + (isUnfiltered() ? item.gridSpan : 'md:col-span-6')"
              >
                <div>
                  <div class="flex items-start justify-between gap-4">
                    <div>
                      <span class="inline-block rounded-full bg-[var(--accent-cyan-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-cyan)]">
                        {{ item.sector }}
                      </span>
                      <h3 class="mt-3 text-xl font-bold text-ink">
                        {{ item.organization }}
                      </h3>
                    </div>

                    <div class="client-logo-slot h-11 w-20 shrink-0">
                      <img
                        [src]="resolveCaseLogo(item)"
                        [alt]="'Marca ' + item.organization"
                        [class]="logoClass(item.contrastMode, item.aspect)"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <p class="mt-3.5 text-[0.95rem] leading-relaxed text-secondary">
                    {{ item.summary }}
                  </p>

                  <div class="glass-subcard mt-4 p-3.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-semibold text-ink">Resultado de engenharia</span>
                      <span class="metric-mono text-xs font-bold text-[var(--accent-cyan)]">
                        <trd-odometer [value]="item.metricValue" />
                      </span>
                    </div>
                    <p class="mt-1 text-xs leading-relaxed text-secondary">
                      {{ item.outcome }}
                    </p>
                  </div>
                </div>

                <div class="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--glass-outline)] pt-4">
                  <div class="flex flex-wrap gap-1.5">
                    @for (tech of item.stack; track tech) {
                      <span class="rounded-full border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] px-2.5 py-1 text-xs font-medium text-ink">
                        {{ tech }}
                      </span>
                    }
                  </div>
                  <span class="text-xs font-medium text-muted">{{ item.metricNote }}</span>
                </div>
              </article>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export class PortfolioShowcaseComponent {
  readonly themeService = inject(ThemeService);

  readonly selectedCategory = signal<PortfolioCategory>('todos');
  readonly searchQuery = signal<string>('');
  readonly apiEndpoint = signal<string>('/api/institutional.json');
  readonly portfolioResource = httpResource<InstitutionalPayload>(() => this.apiEndpoint());

  readonly categories: { id: PortfolioCategory; label: string }[] = [
    { id: 'todos', label: 'Todos os projetos' },
    { id: 'missao-critica', label: 'Governo e Regulação' },
    { id: 'sob-medida', label: 'Sistemas Sob Medida' },
    { id: 'ia-arquitetura', label: 'Dados e Inteligência' },
  ];

  readonly isUnfiltered = computed(
    () => this.selectedCategory() === 'todos' && this.searchQuery().trim().length === 0
  );

  readonly filteredCases = computed<PortfolioCase[]>(() => {
    if (!this.portfolioResource.hasValue()) {
      return [];
    }
    const allCases = this.portfolioResource.value().cases;
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return allCases.filter((item) => {
      const matchesCat = category === 'todos' || item.category === category;
      if (!matchesCat) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = [
        item.organization,
        item.sector,
        item.summary,
        item.outcome,
        ...item.stack,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  });

  resolveCaseLogo(item: PortfolioCase): string {
    if (item.contrastMode === 'dual-asset' && item.logoDark) {
      return this.themeService.isDark() ? item.logoDark : item.logo;
    }
    return item.logo;
  }

  logoClass(mode: LogoContrastMode, aspect: 'square' | 'wide'): string {
    const sizeClass =
      aspect === 'square'
        ? 'max-h-10 max-w-[42px] w-auto h-auto object-contain'
        : 'max-h-7 max-w-[108px] w-auto h-auto object-contain';

    switch (mode) {
      case 'mono-invert':
        return `${sizeClass} logo-mono-invert`;
      case 'optical-invert':
        return `${sizeClass} logo-optical-invert`;
      case 'cvm-boost':
        return `${sizeClass} logo-cvm-boost`;
      default:
        return sizeClass;
    }
  }

  clearFilters(): void {
    this.selectedCategory.set('todos');
    this.searchQuery.set('');
  }

  reloadPortfolio(): void {
    this.apiEndpoint.set('/api/institutional.json');
    this.portfolioResource.reload();
  }
}
