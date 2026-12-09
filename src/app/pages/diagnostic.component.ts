import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { TrdLiquidGlassDirective } from '../core/liquid-glass';
import { TrdPressMotionDirective } from '../core/motion';
import { ThemeService } from '../core/theme.service';
import { ScopeSimulatorComponent } from '../features/scope-simulator.component';
import { TrdLogoComponent } from '../shared/trd-logo.component';

const DIAGNOSTIC_META_DESCRIPTION =
  'Monte em 45s o diagnóstico técnico do seu sistema próprio sob medida na TRD Consultoria, sem licença por usuário, e envie direto no WhatsApp corporativo.';

@Component({
  selector: 'app-diagnostic',
  standalone: true,
  imports: [
    RouterLink,
    TrdLogoComponent,
    ScopeSimulatorComponent,
    TrdLiquidGlassDirective,
    TrdPressMotionDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex flex-1 flex-col min-h-[100dvh] w-full',
  },
  template: `
    <!-- Minimalist Non-Floating Top Bar (Zero sticky/fixed overlays covering content during scroll) -->
    <div
      class="relative w-full px-3 sm:px-6"
      style="padding-top: max(0.625rem, env(safe-area-inset-top, 0px));"
    >
      <header
        trdLiquidGlass="chrome"
        class="glass-navbar mx-auto max-w-[1240px] rounded-full"
      >
        <div class="flex items-center justify-between gap-2 px-3.5 py-1.5 sm:gap-3 sm:px-6 sm:py-2">
          <a
            routerLink="/"
            trdPressMotion
            class="inline-flex min-h-[48px] shrink-0 items-center rounded-2xl pr-1 focus-visible:outline-2"
            style="background: transparent;"
            aria-label="TRD Consultoria, voltar ao site institucional"
          >
            <trd-logo />
          </a>

          <nav
            class="flex shrink-0 items-center gap-1.5 sm:gap-2.5"
            aria-label="Ações da página de diagnóstico"
          >
            <a
              routerLink="/"
              trdPressMotion
              class="inline-flex min-h-[48px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium text-secondary transition-colors hover:bg-black/[0.04] hover:text-ink dark:hover:bg-white/[0.07] sm:px-3.5 sm:text-sm"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="shrink-0"
                aria-hidden="true"
              >
                <path d="M19 12H5"></path>
                <path d="m12 19-7-7 7-7"></path>
              </svg>
              <span>Voltar ao site</span>
            </a>

            <button
              type="button"
              (click)="themeService.toggleTheme()"
              trdPressMotion
              class="glass-icon-btn inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full text-ink transition-transform hover:-translate-y-0.5 active:scale-95"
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
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4.5"></circle>
                  <path
                    d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"
                  ></path>
                </svg>
              } @else {
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"></path>
                </svg>
              }
            </button>
          </nav>
        </div>
      </header>
    </div>

    <!-- Focused Diagnostic Funnel Container -->
    <section
      aria-labelledby="diagnostic-page-heading"
      class="flex-1 pt-4 pb-10 sm:pt-6 sm:pb-14 lg:pt-8 lg:pb-16"
    >
      <div class="mx-auto w-full max-w-[1240px] px-4 min-[390px]:px-5 sm:px-8">
        <!-- Top Momento Zette Protagonist Stage (Subtle Ouro TRD #C9A227 trim, Bust beside "Diagnóstico rápido 45s", zero overlap) -->
        <div
          trdLiquidGlass="card"
          class="glass-panel zette-gold-moment mb-5 flex items-end justify-between gap-3 px-4 pt-4 pb-0 sm:mb-7 sm:items-center sm:gap-8 sm:px-7 sm:pt-5"
        >
          <div class="min-w-0 flex-1 pb-4 sm:pb-5">
            <span class="zette-gold-seal inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-wide">
              <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A227]" aria-hidden="true"></span>
              <span>Capi Zette • Sigilo NDA</span>
            </span>

            <h1
              id="diagnostic-page-heading"
              class="mt-2.5 text-[clamp(1.375rem,5.4vw,1.95rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.2rem] lg:text-[2.45rem]"
              style="text-wrap: balance;"
            >
              Diagnóstico rápido <span class="metric-mono text-[var(--accent-cyan)]">45s</span>
            </h1>

            <p class="mt-1.5 max-w-[54ch] text-[0.84rem] font-medium leading-snug text-ink sm:mt-2 sm:text-base">
              Seu sistema próprio sob medida,
              <span class="font-semibold text-[var(--accent-cyan)]">sem pagar licença por usuário</span>.
            </p>

            <p class="mt-1 hidden max-w-[56ch] text-sm leading-relaxed text-secondary sm:block">
              Toque nas opções prontas abaixo sem formulário longo e envie o resumo técnico direto no WhatsApp.
            </p>
          </div>

          <!-- Protagonist Capi Zette Bust (Unclipped head, glasses, navy polo + legible TRD Keystone logo & tablet) -->
          <div class="w-[108px] shrink-0 self-end sm:w-[144px] lg:w-[156px]">
            <div class="aspect-[360/462] w-full overflow-hidden">
              <img
                src="assets/zette/zette-hero-resolve-sm.webp"
                alt="Busto da Capi Zette vestindo camisa polo azul-marinho com logotipo TRD visível e segurando o tablet do diagnóstico"
                width="360"
                height="710"
                fetchpriority="high"
                loading="eager"
                decoding="async"
                class="block h-auto w-full select-none bg-transparent"
              />
            </div>
          </div>
        </div>

        <h2 class="sr-only">Simulador rápido de escopo e envio para WhatsApp</h2>
        <app-scope-simulator [quickMode]="true" />
      </div>
    </section>

    <!-- Discreet Institutional & LGPD Compliance Bar (Zero escape menus, zero visible phone) -->
    <footer
      class="mt-auto border-t border-[var(--glass-outline)]"
      style="padding-bottom: env(safe-area-inset-bottom, 0px);"
    >
      <div class="mx-auto flex w-full max-w-[1240px] flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-muted min-[390px]:px-5 sm:flex-row sm:items-center sm:px-8">
        <p class="leading-relaxed">
          TRD Consultoria e Serviços de TI LTDA • CNPJ
          <span class="metric-mono">43.065.207/0001-57</span> • Brasília, DF
        </p>
        <a
          routerLink="/privacidade"
          class="inline-flex min-h-[48px] items-center font-medium text-secondary transition-colors hover:text-ink"
        >
          Política de Privacidade e LGPD
        </a>
      </div>
    </footer>
  `,
})
export class DiagnosticComponent {
  readonly themeService = inject(ThemeService);
  private readonly meta = inject(Meta);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    const prevDescription = this.meta.getTag('name="description"')?.content ?? null;
    this.meta.updateTag({
      name: 'description',
      content: DIAGNOSTIC_META_DESCRIPTION,
    });

    this.destroyRef.onDestroy(() => {
      if (prevDescription !== null) {
        this.meta.updateTag({
          name: 'description',
          content: prevDescription,
        });
      }
    });
  }
}
