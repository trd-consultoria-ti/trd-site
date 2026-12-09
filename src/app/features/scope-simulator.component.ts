import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { ScopeModuleOption } from '../core/institutional.models';
import { TrdLiquidGlassDirective } from '../core/liquid-glass';
import { TrdMagneticDirective, TrdPressMotionDirective } from '../core/motion';
import { UtmTrackingService } from '../core/utm-tracking.service';
import { WhatsAppIconComponent } from '../shared/whatsapp-icon.component';

type OperationalContext = 'expansao' | 'regulado' | 'legado';
type QuickStepFocus = 'modules' | 'context' | 'optional' | 'preview';
type ClipboardCopyStatus = 'idle' | 'copied' | 'failed';

interface PersistedScopeState {
  readonly selectedIds: string[];
  readonly context: OperationalContext;
  readonly contactName: string;
  readonly companyName: string;
}

const SCOPE_SESSION_KEY = 'trd-diagnostic-choices-v1';
const DEFAULT_SELECTED_IDS: readonly string[] = ['crm-comercial', 'paineis-executivos'];
const DISPATCH_COOLDOWN_MS = 1800;
const VALID_CONTEXTS: ReadonlySet<OperationalContext> = new Set([
  'expansao',
  'regulado',
  'legado',
]);

@Component({
  selector: 'app-scope-simulator',
  standalone: true,
  imports: [
    TrdLiquidGlassDirective,
    TrdPressMotionDirective,
    TrdMagneticDirective,
    WhatsAppIconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div trdLiquidGlass="card" class="glass-panel-strong p-4 min-[390px]:p-5 sm:p-8 lg:p-10">
      <div class="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-10">
        <!-- Left column: Interactive Module & Context Builder -->
        <div class="lg:col-span-7">
          @if (quickMode()) {
            <!-- Contextual Zette Step Corner Guide (Fixed in top corner of the step card, subtle Ouro TRD #C9A227 trim, legible polo logo) -->
            <aside
              aria-label="Fala contextual da Capi Zette nesta etapa"
              class="zette-gold-moment mb-5 flex items-end justify-between gap-3 rounded-2xl bg-[var(--glass-inset-surface)] px-3.5 pt-2.5 pb-0 sm:px-4"
            >
              <div class="min-w-0 flex-1 pb-2.5">
                <p class="flex items-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-muted">
                  <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A227]" aria-hidden="true"></span>
                  <span>{{ zetteQuickCorner().stepLabel }}</span>
                </p>
                <p class="mt-0.5 text-[0.84rem] font-semibold leading-snug text-ink sm:text-[0.925rem]">
                  “{{ zetteQuickCorner().speech }}”
                </p>
              </div>

              <!-- Unclipped 76px/84px Zette Bust Miniature (TRD Keystone logo on navy polo 100% legible, never behind text) -->
              <div class="shrink-0 self-end">
                @if (isDiagnosed()) {
                  <div class="aspect-[480/560] w-[74px] overflow-hidden sm:w-[82px]">
                    <img
                      src="assets/zette/zette-beneficios-joinha.webp"
                      alt="Busto da Capi Zette com polo azul-marinho e logotipo TRD comemorando o resumo pronto"
                      width="480"
                      height="960"
                      loading="eager"
                      decoding="async"
                      class="block h-auto w-full select-none bg-transparent"
                    />
                  </div>
                } @else {
                  <img
                    src="assets/zette/zette-avatar-perfil.webp"
                    alt="Miniatura do busto da Capi Zette com uniforme azul-marinho e logotipo TRD acompanhando a etapa"
                    width="192"
                    height="192"
                    loading="eager"
                    decoding="async"
                    class="block h-[76px] w-[76px] select-none bg-transparent object-contain object-bottom sm:h-[84px] sm:w-[84px]"
                  />
                }
              </div>
            </aside>
          }

          <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="text-lg font-semibold text-ink min-[390px]:text-xl sm:text-2xl">
              {{
                quickMode()
                  ? '1. Toque nas áreas que deseja organizar'
                  : 'Quais áreas da sua empresa você quer organizar?'
              }}
            </h3>
            <span class="glass-chip px-3.5 py-1.5 text-xs font-semibold text-ink">
              <span class="metric-mono">{{ selectedIds().length }}</span>
              {{ selectedIds().length === 1 ? 'frente selecionada' : 'frentes selecionadas' }}
            </span>
          </div>
          @if (!quickMode()) {
            <p class="mt-2.5 text-[0.95rem] leading-relaxed text-secondary">
              Marque os módulos que fazem sentido para a sua rotina para visualizar os ganhos diretos e gerar o resumo pronto para conversar com o arquiteto responsável.
            </p>
          } @else {
            <p class="mt-1.5 text-sm leading-relaxed text-secondary">
              Escolha 1 ou mais opções prontas abaixo (leva cerca de 45s, sem digitar nada).
            </p>
          }

          <div
            [class]="
              quickMode()
                ? 'mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3'
                : 'mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4'
            "
            role="group"
            aria-label="Frentes operacionais do sistema"
          >
            @for (mod of modules; track mod.id; let last = $last) {
              <button
                type="button"
                (click)="toggleModule(mod.id)"
                [attr.aria-pressed]="isSelected(mod.id)"
                [class.is-selected]="isSelected(mod.id)"
                [class.scope-module-pop-a]="isPopping(mod.id, false)"
                [class.scope-module-pop-b]="isPopping(mod.id, true)"
                [class.sm:col-span-2]="last"
                [class.justify-center]="quickMode()"
                [class.p-3.5]="quickMode()"
                [class.sm:p-4]="quickMode()"
                [class.items-start]="!quickMode()"
                [class.p-4]="!quickMode()"
                [class.sm:p-5]="!quickMode()"
                class="interactive-card glass-subcard flex min-h-[56px] w-full flex-col text-left"
              >
                <div class="flex w-full items-center justify-between gap-3">
                  <div class="min-w-0">
                    <span class="block text-xs font-medium text-[var(--accent-cyan)]">{{ mod.domain }}</span>
                    <h4 class="mt-0.5 text-[0.95rem] font-semibold leading-snug text-ink sm:text-base">{{ mod.title }}</h4>
                  </div>
                  <span
                    class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors"
                    [class.border-[var(--accent-cyan)]]="isSelected(mod.id)"
                    [class.bg-[var(--accent-cyan)]]="isSelected(mod.id)"
                    [class.text-[var(--accent-ink)]]="isSelected(mod.id)"
                    [class.border-[var(--glass-outline)]]="!isSelected(mod.id)"
                    aria-hidden="true"
                  >
                    @if (isSelected(mod.id)) {
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                        <polyline class="check-draw-stroke" points="20 6 9 17 4 12"></polyline>
                      </svg>
                    }
                  </span>
                </div>
                @if (!quickMode()) {
                  <p class="mt-2.5 text-sm leading-relaxed text-secondary">{{ mod.summary }}</p>
                }
              </button>
            }
          </div>

          <!-- Context Selector -->
          <div [class]="quickMode() ? 'mt-6' : 'mt-7 sm:mt-8'">
            <span class="block text-sm font-semibold text-ink">
              {{ quickMode() ? '2. Momento atual da empresa' : 'Cenário atual da empresa' }}
            </span>
            <div class="segmented-track mt-2.5 w-full sm:w-auto" role="radiogroup" aria-label="Cenário atual da empresa">
              @for (ctx of contexts; track ctx.id) {
                <button
                  type="button"
                  role="radio"
                  trdPressMotion
                  [attr.aria-checked]="context() === ctx.id"
                  [class.is-active]="context() === ctx.id"
                  [class.min-h-\[48px\]]="quickMode()"
                  (click)="setContext(ctx.id)"
                  class="segmented-btn flex-1 sm:flex-initial"
                >
                  {{ ctx.label }}
                </button>
              }
            </div>
          </div>

          <!-- Optional Executive Identification (Collapsed by default in quickMode so mobile requires zero typing) -->
          @if (quickMode()) {
            <div class="mt-5">
              <button
                type="button"
                trdPressMotion
                (click)="toggleOptionalFields()"
                [attr.aria-expanded]="showOptionalFields()"
                aria-controls="quick-optional-ident"
                class="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] px-4 py-2 text-left text-xs font-semibold text-secondary transition-colors hover:border-[var(--accent-cyan-border)] hover:text-ink sm:text-[0.8125rem]"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="shrink-0 text-[var(--accent-cyan)] transition-transform"
                  [class.rotate-45]="showOptionalFields()"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14"></path>
                </svg>
                <span>
                  {{
                    showOptionalFields()
                      ? 'Ocultar identificação opcional'
                      : 'Adicionar nome ou empresa (opcional)'
                  }}
                </span>
              </button>

              @if (showOptionalFields()) {
                <div
                  id="quick-optional-ident"
                  class="scope-confirm-enter mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4"
                >
                  <div>
                    <label for="sim-exec-name-quick" class="block text-xs font-medium text-ink">
                      Seu nome (opcional)
                    </label>
                    <input
                      id="sim-exec-name-quick"
                      type="text"
                      maxlength="120"
                      [value]="contactName()"
                      (input)="onFieldInput('name', $event)"
                      placeholder="Ex.: Mariana Alves"
                      class="glass-input mt-1.5 min-h-[48px] w-full rounded-2xl px-4 text-sm placeholder:text-muted"
                    />
                  </div>
                  <div>
                    <label for="sim-company-quick" class="block text-xs font-medium text-ink">
                      Empresa (opcional)
                    </label>
                    <input
                      id="sim-company-quick"
                      type="text"
                      maxlength="120"
                      [value]="companyName()"
                      (input)="onFieldInput('company', $event)"
                      placeholder="Ex.: Grupo Horizonte"
                      class="glass-input mt-1.5 min-h-[48px] w-full rounded-2xl px-4 text-sm placeholder:text-muted"
                    />
                  </div>
                </div>
              }
            </div>
          } @else {
            <div class="mt-7 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
              <div>
                <label for="sim-exec-name" class="block text-sm font-medium text-ink">
                  Seu nome e cargo (opcional)
                </label>
                <input
                  id="sim-exec-name"
                  type="text"
                  maxlength="120"
                  [value]="contactName()"
                  (input)="onFieldInput('name', $event)"
                  placeholder="Ex.: Mariana Alves, Diretora de Operações"
                  class="glass-input mt-2 min-h-[48px] w-full rounded-2xl px-4 text-sm placeholder:text-muted"
                />
              </div>
              <div>
                <label for="sim-company" class="block text-sm font-medium text-ink">
                  Empresa ou instituição (opcional)
                </label>
                <input
                  id="sim-company"
                  type="text"
                  maxlength="120"
                  [value]="companyName()"
                  (input)="onFieldInput('company', $event)"
                  placeholder="Ex.: Grupo Horizonte Logística"
                  class="glass-input mt-2 min-h-[48px] w-full rounded-2xl px-4 text-sm placeholder:text-muted"
                />
              </div>
            </div>
          }
        </div>

        <!-- Right column: Operational Gains, Full-Height Preview & Dispatch -->
        <div class="glass-subcard flex flex-col justify-between rounded-[24px] p-4 min-[390px]:p-5 sm:p-7 lg:sticky lg:top-8 lg:col-span-5 lg:p-8">
          <div
            [class.scope-summary-slide-a]="summarySlide().active && !summarySlide().alt"
            [class.scope-summary-slide-b]="summarySlide().active && summarySlide().alt"
          >
            @if (!quickMode()) {
              <!-- Home Full Mode: Reactive Zette Guidance Card -->
              <aside
                aria-label="Orientação da Zette no simulador de escopo"
                class="mb-5 flex min-h-[154px] flex-col justify-center gap-2.5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] p-3.5 sm:min-h-[128px] sm:flex-row sm:items-center sm:gap-4 sm:p-4"
              >
                <div class="flex items-center gap-3 sm:contents">
                  <div class="flex h-[76px] w-[68px] shrink-0 items-end justify-center overflow-hidden rounded-2xl border border-[var(--accent-cyan-border)] bg-[var(--accent-cyan-soft)] sm:h-[100px] sm:w-[88px]">
                    <img
                      [src]="zetteSimulatorAsset()"
                      [class.zette-pose-celebrate]="isDiagnosed()"
                      [style.object-position]="isDiagnosed() ? '50% 30%' : '50% 6%'"
                      [alt]="
                        isDiagnosed()
                          ? 'Zette celebrando a conclusão do diagnóstico de escopo'
                          : 'Zette pensando e guiando a montagem do escopo do sistema'
                      "
                      width="420"
                      height="840"
                      loading="lazy"
                      decoding="async"
                      class="zette-bust-mask h-full w-full object-cover"
                    />
                  </div>
                  <div class="min-w-0 flex-1 sm:hidden">
                    <p class="text-[0.6875rem] font-semibold uppercase tracking-wide text-[var(--accent-cyan)]">
                      {{ zetteGuidance().label }}
                    </p>
                    <p class="mt-0.5 text-xs font-semibold leading-snug text-ink">
                      {{ zetteGuidance().headline }}
                    </p>
                  </div>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="hidden space-y-0.5 sm:block">
                    <p class="text-[0.6875rem] font-semibold uppercase tracking-wide text-[var(--accent-cyan)]">
                      {{ zetteGuidance().label }}
                    </p>
                    <p class="text-xs font-semibold leading-snug text-ink">
                      {{ zetteGuidance().headline }}
                    </p>
                  </div>
                  <p class="text-xs leading-relaxed text-secondary sm:mt-1 sm:text-sm">
                    {{ zetteGuidance().message }}
                  </p>
                </div>
              </aside>
            }

            <div class="flex flex-wrap items-center justify-between gap-2.5">
              <span class="text-sm font-semibold text-ink">O que sua empresa ganha</span>
              <span
                [class]="
                  quickMode()
                    ? 'inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-cyan-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-cyan)]'
                    : 'inline-flex items-center gap-1.5 rounded-full bg-[var(--status-emerald-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-emerald)]'
                "
              >
                <span
                  [class]="
                    quickMode()
                      ? 'h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]'
                      : 'h-1.5 w-1.5 rounded-full bg-[var(--status-emerald)]'
                  "
                  aria-hidden="true"
                ></span>
                Sistema 100% seu
              </span>
            </div>

            <!-- Operational Gains (60-30-10: Cyan path checkmarks in quickMode so green stays exclusive to final WhatsApp CTA) -->
            <div class="mt-4 sm:mt-5">
              <span class="text-xs font-medium text-muted">Resultados práticos na operação</span>
              <ul class="mt-3 space-y-3">
                @for (gain of operationalGains(); track gain) {
                  <li class="flex items-start gap-2.5 text-sm leading-snug text-secondary">
                    <svg
                      [class]="
                        quickMode()
                          ? 'mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]'
                          : 'mt-0.5 h-4 w-4 shrink-0 text-[var(--status-emerald)]'
                      "
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>{{ gain }}</span>
                  </li>
                }
              </ul>
            </div>

            <!-- Structured Technical Briefing Preview -->
            @if (!quickMode()) {
              <div class="mt-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] p-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-ink">Resumo pronto para envio</span>
                  <span class="text-xs text-muted">Atendimento sob sigilo (NDA)</span>
                </div>
                <pre class="metric-mono mt-2.5 max-h-44 overflow-y-auto whitespace-pre-wrap break-words text-xs leading-relaxed text-secondary">{{ briefingText() }}</pre>
              </div>

              <!-- Recommended Stack Pills (20% Technical Credibility in Background) -->
              <div class="mt-5">
                <span class="text-xs font-medium text-muted">Base tecnológica prevista (para validação do seu TI)</span>
                <div class="mt-2.5 flex flex-wrap gap-2">
                  @for (tech of recommendedStack(); track tech) {
                    <span class="rounded-full border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] px-2.5 py-0.5 text-[0.7rem] font-medium text-secondary">
                      {{ tech }}
                    </span>
                  }
                </div>
              </div>
            } @else {
              <!-- Full-height readable preview on 375px mobile (Zero top cut, zero cramped internal scrollbar) -->
              <div class="mt-4">
                <button
                  type="button"
                  (click)="toggleBriefingPreview()"
                  [attr.aria-expanded]="showBriefingPreview()"
                  aria-controls="quick-briefing-preview"
                  class="inline-flex min-h-[48px] items-center gap-1.5 text-xs font-semibold text-[var(--accent-cyan)] hover:underline"
                >
                  <span>
                    {{
                      showBriefingPreview()
                        ? 'Ocultar prévia da mensagem'
                        : 'Ver mensagem pronta que irá para o WhatsApp'
                    }}
                  </span>
                </button>
                @if (showBriefingPreview()) {
                  <div
                    id="quick-briefing-preview"
                    class="scope-confirm-enter mt-1.5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] p-4"
                  >
                    <p class="mb-2 text-[0.6875rem] font-semibold uppercase tracking-wider text-muted">
                      Texto integral do resumo
                    </p>
                    <pre class="metric-mono max-h-none overflow-visible whitespace-pre-wrap break-words text-[0.8125rem] leading-relaxed text-ink">{{ briefingText() }}</pre>
                  </div>
                }
              </div>
            }
          </div>

          <div [class]="quickMode() ? 'mt-5 space-y-3' : 'mt-7 space-y-3.5'">
            @if (hasNoSelection()) {
              <p
                role="alert"
                aria-live="polite"
                class="rounded-2xl border border-[var(--status-red-border)] bg-[var(--status-red-soft)] px-4 py-3 text-xs font-semibold leading-relaxed text-[var(--status-red)]"
              >
                Selecione pelo menos 1 frente operacional acima para liberar o envio do diagnóstico.
              </p>
            } @else if (validationWarning()) {
              <p
                role="alert"
                class="rounded-2xl border border-[var(--status-red-border)] bg-[var(--status-red-soft)] px-4 py-2.5 text-xs font-medium text-[var(--status-red)]"
              >
                {{ validationWarning() }}
              </p>
            }

            <div class="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <button
                type="button"
                trdPressMotion
                trdMagnetic
                [disabled]="hasNoSelection() || isDispatchCoolingDown()"
                [attr.aria-disabled]="hasNoSelection() || isDispatchCoolingDown()"
                [attr.aria-busy]="isDispatchCoolingDown() ? 'true' : null"
                (click)="dispatchBriefing('whatsapp')"
                [class]="
                  quickMode()
                    ? 'btn-whatsapp-pill w-full whitespace-nowrap sm:flex-1 lg:w-full'
                    : 'btn-primary-pill min-h-[48px] w-full whitespace-nowrap sm:flex-1 lg:w-full'
                "
              >
                <trd-whatsapp-icon [size]="quickMode() ? 20 : 18" />
                Enviar no WhatsApp
              </button>

              <button
                type="button"
                trdPressMotion
                [disabled]="hasNoSelection() || isDispatchCoolingDown()"
                [attr.aria-disabled]="hasNoSelection() || isDispatchCoolingDown()"
                [attr.aria-busy]="isDispatchCoolingDown() ? 'true' : null"
                (click)="dispatchBriefing('email')"
                class="btn-glass-pill min-h-[48px] w-full whitespace-nowrap sm:flex-1 lg:w-full"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="3"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
                Enviar por e-mail
              </button>
            </div>

            @if (quickMode() && !confirmationChannel() && !hasNoSelection()) {
              <p class="text-center text-xs leading-relaxed text-muted">
                Sem cadastro obrigatório • Atendimento direto sob sigilo (NDA)
              </p>
            }

            @if (confirmationChannel(); as channel) {
              <div
                role="status"
                aria-live="polite"
                [class]="
                  quickMode()
                    ? 'scope-confirm-enter rounded-2xl border border-[var(--accent-cyan-border)] bg-[var(--accent-cyan-soft)] p-4'
                    : 'scope-confirm-enter rounded-2xl border border-[var(--status-emerald)] bg-[var(--status-emerald-soft)] p-4'
                "
              >
                <div class="flex items-start gap-3">
                  <span
                    [class]="
                      quickMode()
                        ? 'mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-cyan)] text-[var(--accent-ink)]'
                        : 'mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--status-emerald)] text-white'
                    "
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                      <polyline class="check-draw-stroke" points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <div class="flex-1 text-sm">
                    <p class="font-semibold text-ink">
                      Briefing técnico preparado com sucesso para {{ channel === 'whatsapp' ? 'WhatsApp corporativo' : 'e-mail executivo' }}.
                    </p>
                    <p class="mt-1 text-xs leading-relaxed text-secondary">
                      @if (autoCopied() || copyStatus() === 'copied') {
                        O resumo arquitetural das <span class="metric-mono font-semibold">{{ selectedIds().length }}</span> frentes selecionadas foi copiado e direcionado ao canal oficial da engenharia TRD.
                      } @else {
                        O resumo arquitetural das <span class="metric-mono font-semibold">{{ selectedIds().length }}</span> frentes selecionadas está pronto e direcionado ao canal oficial da engenharia TRD.
                      }
                    </p>
                    <div class="mt-3 flex flex-wrap items-center gap-2.5">
                      <a
                        [href]="channel === 'whatsapp' ? whatsappHref() : mailtoHref()"
                        [attr.target]="channel === 'whatsapp' ? '_blank' : null"
                        [attr.rel]="channel === 'whatsapp' ? 'noopener' : null"
                        class="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-full border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] px-3.5 text-xs font-semibold text-ink"
                      >
                        @if (channel === 'whatsapp') {
                          <trd-whatsapp-icon [size]="15" />
                        }
                        {{ channel === 'whatsapp' ? 'Abrir WhatsApp' : 'Abrir e-mail' }}
                      </a>
                      <button
                        type="button"
                        (click)="copyBriefing()"
                        class="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-full px-3 text-xs font-semibold text-ink underline"
                      >
                        {{ copyStatus() === 'copied' ? 'Briefing copiado!' : 'Copiar briefing' }}
                      </button>
                    </div>
                    @if (copyStatus() === 'failed') {
                      <p
                        role="status"
                        aria-live="polite"
                        class="mt-2 text-xs leading-relaxed text-secondary"
                      >
                        Permissão da área de transferência indisponível neste navegador. Abra o canal no botão acima ou selecione o texto diretamente na prévia.
                      </p>
                    }
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ScopeSimulatorComponent {
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly utmTracking = inject(UtmTrackingService);
  private copiedTimer: ReturnType<typeof setTimeout> | null = null;
  private dispatchCooldownTimer: ReturnType<typeof setTimeout> | null = null;

  readonly modules: ScopeModuleOption[] = [
    {
      id: 'crm-comercial',
      title: 'Comercial e CRM',
      domain: 'Vendas corporativas e propostas',
      summary:
        'Funil adaptado ao ciclo real da empresa, histórico unificado de negociações, geração ágil de propostas e alertas no WhatsApp.',
      recommendedStack: ['Angular 19', 'Node.js', 'PostgreSQL 16', 'API WhatsApp Corporativo'],
      operationalGain:
        'Acesso ilimitado para toda a equipe comercial sem cobrança de licenças individuais por vendedor.',
    },
    {
      id: 'ordens-servico-campo',
      title: 'Ordens de Serviço e Campo',
      domain: 'Execução operacional e logística',
      summary:
        'Fila diária inteligente, alocação de técnicos ou frotas, checklists em dispositivos móveis e comprovantes em PDF.',
      recommendedStack: ['Angular 19 PWA', 'Java 21', 'Spring Boot 3', 'PostgreSQL 16'],
      operationalGain:
        'Eliminação de planilhas paralelas com rastreabilidade completa da abertura à conclusão de cada atendimento.',
    },
    {
      id: 'paineis-executivos',
      title: 'Painéis Executivos',
      domain: 'Governança e indicadores em tempo real',
      summary:
        'Consolidação de indicadores operacionais, conciliação automatizada de eventos e leitura clara em telas móveis ou desktop.',
      recommendedStack: ['Angular 19 Signals', 'Spring Boot 3', 'Views Materializadas SQL'],
      operationalGain:
        'Tomada de decisão baseada em dados íntegros atualizados em tempo real, sem espera por relatórios manuais.',
    },
    {
      id: 'integracoes-ia',
      title: 'Integrações e IA',
      domain: 'Automação documental e barramentos',
      summary:
        'Conexão segura com ERPs, sistemas governamentais ou bancários e extração inteligente de dados em documentos e PDFs.',
      recommendedStack: ['Java 21', 'Spring AI', 'Anthropic API', 'Filas Assíncronas'],
      operationalGain:
        'Automação de triagens repetitivas sob cláusula de retenção nula de dados sensíveis e conformidade LGPD.',
    },
    {
      id: 'sustentacao-legado',
      title: 'Sustentação de Sistema Legado',
      domain: 'Estabilização e acompanhamento contínuo',
      summary:
        'Assunção técnica documentada de software já em produção, otimização de banco SQL, correções estruturais e evolução contínua.',
      recommendedStack: ['Java 17/21', 'Spring Data JPA', 'PostgreSQL Tuning', 'Liquibase'],
      operationalGain:
        'Estabilização estrutural do sistema em produção, suporte direto em horário comercial e fim da dependência de pessoa única.',
    },
  ];

  readonly contexts: { id: OperationalContext; label: string; summary: string }[] = [
    {
      id: 'expansao',
      label: 'Em expansão',
      summary: 'Substituição de planilhas e ferramentas fragmentadas por plataforma própria escalável.',
    },
    {
      id: 'regulado',
      label: 'Ambiente regulado',
      summary: 'Exigência de trilha de auditoria imutável, segregação de perfis e governança estrita LGPD.',
    },
    {
      id: 'legado',
      label: 'Sistema legado',
      summary: 'Sistema vital em produção demandando diagnóstico SQL, documentação e acompanhamento contínuo.',
    },
  ];

  readonly quickMode = input<boolean>(false);

  readonly selectedIds = signal<string[]>([...DEFAULT_SELECTED_IDS]);
  readonly context = signal<OperationalContext>('expansao');
  readonly contactName = signal<string>('');
  readonly companyName = signal<string>('');
  readonly showOptionalFields = signal<boolean>(false);
  readonly showBriefingPreview = signal<boolean>(false);
  readonly activeQuickFocus = signal<QuickStepFocus>('modules');
  readonly validationWarning = signal<string | null>(null);
  readonly confirmationChannel = signal<'whatsapp' | 'email' | null>(null);
  readonly copyStatus = signal<ClipboardCopyStatus>('idle');
  readonly autoCopied = signal<boolean>(false);
  readonly isDispatchCoolingDown = signal<boolean>(false);
  readonly poppedModule = signal<{ id: string; alt: boolean } | null>(null);
  readonly summarySlide = signal<{ active: boolean; alt: boolean }>({ active: false, alt: false });

  constructor() {
    this.restoreSessionChoices();

    this.destroyRef.onDestroy(() => {
      if (this.copiedTimer !== null) {
        clearTimeout(this.copiedTimer);
        this.copiedTimer = null;
      }
      if (this.dispatchCooldownTimer !== null) {
        clearTimeout(this.dispatchCooldownTimer);
        this.dispatchCooldownTimer = null;
      }
    });
  }

  readonly selectedIdSet = computed(() => new Set(this.selectedIds()));
  readonly hasNoSelection = computed(() => this.selectedIds().length === 0);
  readonly isDiagnosed = computed(() => this.confirmationChannel() !== null);
  readonly zetteSimulatorAsset = computed(() =>
    this.isDiagnosed()
      ? 'assets/zette/zette-simulador-celebrando.webp'
      : 'assets/zette/zette-simulador-pensando.webp'
  );

  readonly selectedModules = computed(() => {
    const set = this.selectedIdSet();
    return this.modules.filter((m) => set.has(m.id));
  });

  readonly recommendedStack = computed(() => {
    const set = new Set<string>();
    for (const mod of this.selectedModules()) {
      for (const tech of mod.recommendedStack) {
        set.add(tech);
      }
    }
    if (this.context() === 'regulado') {
      set.add('Auditoria completa LGPD');
    }
    return Array.from(set);
  });

  readonly operationalGains = computed(() => {
    const gains = this.selectedModules().map((m) => m.operationalGain);
    gains.push(
      'Titularidade definitiva do código-fonte (Lei 9.609/98) e contrato formal assinado com NDA.'
    );
    return gains;
  });

  readonly zetteQuickCorner = computed(() => {
    if (this.hasNoSelection()) {
      return {
        stepLabel: 'Passo 1 • Atenção',
        speech: 'Marca pelo menos 1 frente que trava hoje.',
      };
    }

    if (this.isDiagnosed()) {
      return {
        stepLabel: 'Resumo pronto',
        speech: 'Tudo pronto! Te espero lá no WhatsApp.',
      };
    }

    switch (this.activeQuickFocus()) {
      case 'context': {
        const ctx = this.context();
        if (ctx === 'regulado') {
          return {
            stepLabel: 'Passo 2 • Cenário',
            speech: 'Perfeito: trilha LGPD e auditoria entram juntas.',
          };
        }
        if (ctx === 'legado') {
          return {
            stepLabel: 'Passo 2 • Cenário',
            speech: 'Entendi: foco em destravar seu sistema atual.',
          };
        }
        return {
          stepLabel: 'Passo 2 • Cenário',
          speech: 'Boa! Base própria no lugar das planilhas.',
        };
      }
      case 'optional':
        return {
          stepLabel: 'Opcional • Sem bloqueio',
          speech: 'Pode enviar mesmo em branco se preferir.',
        };
      case 'preview':
        return {
          stepLabel: 'Prévia • Sem surpresas',
          speech: 'Essa é a mensagem exata que vai pro WhatsApp.',
        };
      default:
        return {
          stepLabel: 'Passo 1 • Prioridades',
          speech: 'Marca o que trava hoje — sem digitar nada.',
        };
    }
  });

  readonly zetteGuidance = computed(() => {
    if (this.hasNoSelection()) {
      return {
        label: 'Zette · Guia de escopo',
        headline: 'Com calma, a gente resolve.',
        message:
          'Marque ao menos uma frente acima para montar o resumo técnico automaticamente antes de enviar.',
      };
    }

    if (this.confirmationChannel() !== null) {
      const wasCopied = this.autoCopied() || this.copyStatus() === 'copied';
      return {
        label: 'Zette · Resumo pronto',
        headline: 'Com calma, a gente resolve.',
        message: wasCopied
          ? 'Seu briefing já está organizado e copiado. É só concluir o envio para alinharmos os próximos passos com clareza.'
          : 'Seu briefing já está organizado para envio. É só concluir a abertura do canal para alinharmos os próximos passos com clareza.',
      };
    }

    return {
      label: 'Zette · Guia de escopo',
      headline: 'Com calma, a gente resolve.',
      message:
        'Não precisa fechar todos os detalhes técnicos agora — marque as prioridades da rotina e refinamos o desenho juntos na conversa.',
    };
  });

  readonly briefingText = computed(() => {
    const activeContext = this.contexts.find((c) => c.id === this.context());
    const moduleNames = this.selectedModules()
      .map((m) => `- ${m.title} (${m.domain})`)
      .join('\n');
    const stackLine = this.recommendedStack().join(', ');
    const safeName = this.sanitizeInlineText(this.contactName(), true);
    const safeCompany = this.sanitizeInlineText(this.companyName(), true);
    const identLines: string[] = [];
    if (safeName) {
      identLines.push(`Responsável: ${safeName}`);
    }
    if (safeCompany) {
      identLines.push(`Organização: ${safeCompany}`);
    }

    return [
      'Briefing Técnico Preliminar | TRD Consultoria',
      ...identLines,
      `Cenário operacional: ${activeContext?.label ?? 'Operação em expansão'}`,
      'Frentes selecionadas:',
      moduleNames || '- Definir em reunião de diagnóstico',
      `Arquitetura sugerida: ${stackLine}`,
      'Objetivo: Agendar diagnóstico técnico sênior sob confidencialidade (NDA).',
      this.utmTracking.originTag(),
    ].join('\n');
  });

  readonly whatsappHref = computed(
    () => `https://wa.me/5561999526374?text=${encodeURIComponent(this.briefingText())}`
  );

  readonly mailtoHref = computed(() => {
    const safeCompany = this.sanitizeInlineText(this.companyName(), true);
    const subject = safeCompany
      ? `Diagnóstico de Arquitetura TRD | ${safeCompany}`
      : 'Diagnóstico de Arquitetura e Escopo | TRD Consultoria';
    return `mailto:contato@trdconsultoria.com.br?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(this.briefingText())}`;
  });

  isSelected(id: string): boolean {
    return this.selectedIdSet().has(id);
  }

  isPopping(id: string, alt: boolean): boolean {
    const current = this.poppedModule();
    return current !== null && current.id === id && current.alt === alt;
  }

  toggleModule(id: string): void {
    this.resetConfirmationFeedback();
    this.validationWarning.set(null);
    this.activeQuickFocus.set('modules');
    this.selectedIds.update((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
    this.persistSessionChoices();
    const prevPop = this.poppedModule();
    this.poppedModule.set({
      id,
      alt: prevPop?.id === id ? !prevPop.alt : false,
    });
    this.summarySlide.update((prev) => ({ active: true, alt: !prev.alt }));
  }

  setContext(ctx: OperationalContext): void {
    this.activeQuickFocus.set('context');
    if (this.context() === ctx) return;
    this.resetConfirmationFeedback();
    this.context.set(ctx);
    this.persistSessionChoices();
    this.summarySlide.update((prev) => ({ active: true, alt: !prev.alt }));
  }

  toggleOptionalFields(): void {
    const next = !this.showOptionalFields();
    this.showOptionalFields.set(next);
    if (next) {
      this.activeQuickFocus.set('optional');
    }
  }

  toggleBriefingPreview(): void {
    const next = !this.showBriefingPreview();
    this.showBriefingPreview.set(next);
    if (next) {
      this.activeQuickFocus.set('preview');
    }
  }

  onFieldInput(field: 'name' | 'company', event: Event): void {
    const target = event.target as HTMLInputElement | null;
    const rawValue = target?.value ?? '';
    const safeValue = this.sanitizeInlineText(rawValue, false);
    if (target && target.value !== safeValue) {
      target.value = safeValue;
    }
    this.onFieldEdit(field, safeValue);
  }

  onFieldEdit(field: 'name' | 'company', value: string): void {
    this.resetConfirmationFeedback();
    this.activeQuickFocus.set('optional');
    const safeValue = this.sanitizeInlineText(value, false);
    if (field === 'name') {
      this.contactName.set(safeValue);
    } else {
      this.companyName.set(safeValue);
    }
    this.persistSessionChoices();
  }

  dispatchBriefing(channel: 'whatsapp' | 'email'): void {
    if (this.isDispatchCoolingDown()) {
      return;
    }

    if (this.hasNoSelection()) {
      this.validationWarning.set(
        'Selecione pelo menos 1 frente operacional acima para liberar o envio do diagnóstico.'
      );
      return;
    }

    this.isDispatchCoolingDown.set(true);
    if (this.dispatchCooldownTimer !== null) {
      clearTimeout(this.dispatchCooldownTimer);
    }
    this.dispatchCooldownTimer = setTimeout(() => {
      this.isDispatchCoolingDown.set(false);
      this.dispatchCooldownTimer = null;
    }, DISPATCH_COOLDOWN_MS);

    this.validationWarning.set(null);
    this.autoCopied.set(false);
    this.copyStatus.set('idle');
    void this.writeToClipboard(this.briefingText()).then(
      (copied) => {
        this.autoCopied.set(copied);
      },
      () => {
        this.autoCopied.set(false);
      }
    );
    this.confirmationChannel.set(channel);

    const win = this.doc.defaultView;
    if (!win) {
      return;
    }

    try {
      if (channel === 'whatsapp') {
        win.open(this.whatsappHref(), '_blank', 'noopener');
      } else {
        win.location.href = this.mailtoHref();
      }
    } catch {
      // Prevent browser pop-up blocker exceptions from breaking UI state
    }
  }

  async copyBriefing(): Promise<void> {
    const copied = await this.writeToClipboard(this.briefingText());
    if (copied) {
      this.autoCopied.set(true);
      this.setCopyStatusWithReset('copied', 3000);
      return;
    }

    this.setCopyStatusWithReset('failed', 5000);
    if (this.quickMode()) {
      this.showBriefingPreview.set(true);
    }
  }

  private setCopyStatusWithReset(status: ClipboardCopyStatus, durationMs: number): void {
    this.copyStatus.set(status);
    if (this.copiedTimer !== null) {
      clearTimeout(this.copiedTimer);
    }
    this.copiedTimer = setTimeout(() => {
      this.copyStatus.set('idle');
      this.copiedTimer = null;
    }, durationMs);
  }

  private resetConfirmationFeedback(): void {
    this.confirmationChannel.set(null);
    this.autoCopied.set(false);
    this.copyStatus.set('idle');
    if (this.copiedTimer !== null) {
      clearTimeout(this.copiedTimer);
      this.copiedTimer = null;
    }
  }

  private sanitizeInlineText(value: unknown, trimEdges: boolean): string {
    if (typeof value !== 'string') {
      return '';
    }
    const cleaned = value
      .replace(/[\r\n\t\u000B\u000C\u0085\u2028\u2029]+/g, ' ')
      .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202F\u2060-\u206F\uFEFF\[\]<>]/g, '')
      .replace(/ {2,}/g, ' ')
      .slice(0, 120);
    return trimEdges ? cleaned.trim() : cleaned;
  }

  private restoreSessionChoices(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      const storage = this.doc.defaultView?.sessionStorage;
      const raw = storage?.getItem(SCOPE_SESSION_KEY);
      if (!raw) {
        return;
      }
      const parsed = JSON.parse(raw) as Partial<PersistedScopeState> | null;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        this.selectedIds.set([...DEFAULT_SELECTED_IDS]);
        storage?.removeItem(SCOPE_SESSION_KEY);
        return;
      }
      const validIds = new Set(this.modules.map((m) => m.id));
      let shouldHealStorage = false;
      if (Array.isArray(parsed.selectedIds)) {
        const filtered = Array.from(
          new Set(
            parsed.selectedIds.filter(
              (id): id is string => typeof id === 'string' && validIds.has(id)
            )
          )
        );
        if (filtered.length > 0) {
          this.selectedIds.set(filtered);
          if (filtered.length !== parsed.selectedIds.length) {
            shouldHealStorage = true;
          }
        } else {
          this.selectedIds.set([...DEFAULT_SELECTED_IDS]);
          shouldHealStorage = true;
        }
      } else if ('selectedIds' in parsed) {
        this.selectedIds.set([...DEFAULT_SELECTED_IDS]);
        shouldHealStorage = true;
      }

      if (
        typeof parsed.context === 'string' &&
        VALID_CONTEXTS.has(parsed.context as OperationalContext)
      ) {
        this.context.set(parsed.context as OperationalContext);
      } else {
        this.context.set('expansao');
      }

      const name = this.sanitizeInlineText(parsed.contactName, true);
      const company = this.sanitizeInlineText(parsed.companyName, true);
      this.contactName.set(name);
      this.companyName.set(company);
      if (name || company) {
        this.showOptionalFields.set(true);
      }

      if (shouldHealStorage) {
        this.persistSessionChoices();
      }
    } catch {
      this.selectedIds.set([...DEFAULT_SELECTED_IDS]);
      try {
        this.doc.defaultView?.sessionStorage?.removeItem(SCOPE_SESSION_KEY);
      } catch {
        // Ignore restricted storage access
      }
    }
  }

  private persistSessionChoices(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      const payload: PersistedScopeState = {
        selectedIds: this.selectedIds(),
        context: this.context(),
        contactName: this.sanitizeInlineText(this.contactName(), true),
        companyName: this.sanitizeInlineText(this.companyName(), true),
      };
      this.doc.defaultView?.sessionStorage?.setItem(SCOPE_SESSION_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or restricted WebView errors
    }
  }

  private async writeToClipboard(text: string): Promise<boolean> {
    try {
      const nav = this.doc.defaultView?.navigator;
      if (!nav?.clipboard || typeof nav.clipboard.writeText !== 'function') {
        return false;
      }
      await nav.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
}
