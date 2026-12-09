import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ScopeModuleOption } from '../core/institutional.models';
import { TrdLiquidGlassDirective } from '../core/liquid-glass';
import { TrdMagneticDirective, TrdPressMotionDirective } from '../core/motion';
import { WhatsAppIconComponent } from '../shared/whatsapp-icon.component';

type OperationalContext = 'expansao' | 'regulado' | 'legado';

@Component({
  selector: 'app-scope-simulator',
  standalone: true,
  imports: [
    FormsModule,
    TrdLiquidGlassDirective,
    TrdPressMotionDirective,
    TrdMagneticDirective,
    WhatsAppIconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div trdLiquidGlass="card" class="glass-panel-strong p-5 sm:p-8 lg:p-10">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <!-- Left column: Interactive Module & Context Builder -->
        <div class="lg:col-span-7">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="text-xl font-semibold text-ink sm:text-2xl">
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
              Escolha 1 ou mais opções prontas abaixo (leva menos de 45 segundos, sem digitar nada).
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
                      [ngModel]="contactName()"
                      (ngModelChange)="onFieldEdit('name', $event)"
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
                      [ngModel]="companyName()"
                      (ngModelChange)="onFieldEdit('company', $event)"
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
                  [ngModel]="contactName()"
                  (ngModelChange)="onFieldEdit('name', $event)"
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
                  [ngModel]="companyName()"
                  (ngModelChange)="onFieldEdit('company', $event)"
                  placeholder="Ex.: Grupo Horizonte Logística"
                  class="glass-input mt-2 min-h-[48px] w-full rounded-2xl px-4 text-sm placeholder:text-muted"
                />
              </div>
            </div>
          }
        </div>

        <!-- Right column: Reactive Zette Guide, Operational Gains & Dispatch -->
        <div class="glass-subcard flex flex-col justify-between rounded-[24px] p-5 sm:p-7 lg:sticky lg:top-28 lg:col-span-5 lg:p-8">
          <div
            [class.scope-summary-slide-a]="summarySlide().active && !summarySlide().alt"
            [class.scope-summary-slide-b]="summarySlide().active && summarySlide().alt"
          >
            <!-- Reactive Zette Guidance Card (pensando -> celebrando via Signal, CLS = 0) -->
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
            <div class="flex flex-wrap items-center justify-between gap-2.5">
              <span class="text-sm font-semibold text-ink">O que sua empresa ganha</span>
              <span class="inline-flex items-center gap-1.5 rounded-full bg-[var(--status-emerald-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-emerald)]">
                <span class="h-1.5 w-1.5 rounded-full bg-[var(--status-emerald)]" aria-hidden="true"></span>
                Sistema 100% seu
              </span>
            </div>

            <!-- Operational Gains FIRST (80% Business Value) -->
            <div class="mt-5">
              <span class="text-xs font-medium text-muted">Resultados práticos na operação</span>
              <ul class="mt-3 space-y-3">
                @for (gain of operationalGains(); track gain) {
                  <li class="flex items-start gap-2.5 text-sm leading-snug text-secondary">
                    <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-emerald)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>{{ gain }}</span>
                  </li>
                }
              </ul>
            </div>

            <!-- Structured Technical Briefing Preview (Compact disclosure in quickMode, expanded on Home) -->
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
                    class="scope-confirm-enter mt-1.5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] p-3.5"
                  >
                    <pre class="metric-mono max-h-40 overflow-y-auto whitespace-pre-wrap break-words text-xs leading-relaxed text-secondary">{{ briefingText() }}</pre>
                  </div>
                }
              </div>
            }
          </div>

          <div [class]="quickMode() ? 'mt-5 space-y-3' : 'mt-7 space-y-3.5'">
            @if (validationWarning()) {
              <p role="alert" class="rounded-2xl border border-[var(--status-red)]/35 bg-[var(--status-red-soft)] px-4 py-2.5 text-xs font-medium text-[var(--status-red)]">
                {{ validationWarning() }}
              </p>
            }

            <div class="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <button
                type="button"
                trdPressMotion
                trdMagnetic
                (click)="dispatchBriefing('whatsapp')"
                [class]="
                  quickMode()
                    ? 'btn-primary-pill min-h-[52px] w-full whitespace-nowrap text-base sm:flex-1 lg:w-full'
                    : 'btn-primary-pill min-h-[48px] w-full whitespace-nowrap sm:flex-1 lg:w-full'
                "
              >
                <trd-whatsapp-icon [size]="quickMode() ? 20 : 18" />
                Enviar no WhatsApp
              </button>

              <button
                type="button"
                trdPressMotion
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

            @if (quickMode() && !confirmationChannel()) {
              <p class="text-center text-xs leading-relaxed text-muted">
                Sem cadastro obrigatório • Atendimento direto sob sigilo (NDA) em
                <span class="metric-mono font-medium text-secondary">(61) 99952-6374</span>
              </p>
            }

            @if (confirmationChannel(); as channel) {
              <div
                role="status"
                aria-live="polite"
                class="scope-confirm-enter rounded-2xl border border-[var(--status-emerald)] bg-[var(--status-emerald-soft)] p-4"
              >
                <div class="flex items-start gap-3">
                  <span class="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--status-emerald)] text-white" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                      <polyline class="check-draw-stroke" points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <div class="flex-1 text-sm">
                    <p class="font-semibold text-ink">
                      Briefing técnico preparado com sucesso para {{ channel === 'whatsapp' ? 'WhatsApp corporativo' : 'e-mail executivo' }}.
                    </p>
                    <p class="mt-1 text-xs leading-relaxed text-secondary">
                      O resumo arquitetural das <span class="metric-mono font-semibold">{{ selectedIds().length }}</span> frentes selecionadas foi copiado e direcionado ao canal oficial da engenharia TRD.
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
                        {{ copiedFeedback() ? 'Briefing copiado!' : 'Copiar briefing' }}
                      </button>
                    </div>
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
  private readonly destroyRef = inject(DestroyRef);
  private copiedTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copiedTimer !== null) {
        clearTimeout(this.copiedTimer);
        this.copiedTimer = null;
      }
    });
  }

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

  readonly selectedIds = signal<string[]>(['crm-comercial', 'paineis-executivos']);
  readonly context = signal<OperationalContext>('expansao');
  readonly contactName = signal<string>('');
  readonly companyName = signal<string>('');
  readonly showOptionalFields = signal<boolean>(false);
  readonly showBriefingPreview = signal<boolean>(false);
  readonly validationWarning = signal<string | null>(null);
  readonly confirmationChannel = signal<'whatsapp' | 'email' | null>(null);
  readonly copiedFeedback = signal<boolean>(false);
  readonly poppedModule = signal<{ id: string; alt: boolean } | null>(null);
  readonly summarySlide = signal<{ active: boolean; alt: boolean }>({ active: false, alt: false });

  readonly selectedIdSet = computed(() => new Set(this.selectedIds()));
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

  readonly zetteGuidance = computed(() => {
    if (this.selectedIds().length === 0) {
      return {
        label: 'Zette · Guia de escopo',
        headline: 'Com calma, a gente resolve.',
        message:
          'Marque ao menos uma frente acima para montar o resumo técnico automaticamente antes de enviar.',
      };
    }

    if (this.confirmationChannel() !== null) {
      return {
        label: 'Zette · Resumo pronto',
        headline: 'Com calma, a gente resolve.',
        message:
          'Seu briefing já está organizado e copiado. É só concluir o envio para alinharmos os próximos passos com clareza.',
      };
    }

    return {
      label: 'Zette · Guia de escopo',
      headline: 'Com calma, a gente resolve.',
      message: this.quickMode()
        ? 'Sem formulário extenso: basta marcar suas prioridades acima e tocar em Enviar no WhatsApp.'
        : 'Não precisa fechar todos os detalhes técnicos agora — marque as prioridades da rotina e refinamos o desenho juntos na conversa.',
    };
  });

  readonly briefingText = computed(() => {
    const activeContext = this.contexts.find((c) => c.id === this.context());
    const moduleNames = this.selectedModules()
      .map((m) => `- ${m.title} (${m.domain})`)
      .join('\n');
    const stackLine = this.recommendedStack().join(', ');
    const identLines: string[] = [];
    if (this.contactName().trim()) {
      identLines.push(`Responsável: ${this.contactName().trim()}`);
    }
    if (this.companyName().trim()) {
      identLines.push(`Organização: ${this.companyName().trim()}`);
    }

    return [
      'Briefing Técnico Preliminar | TRD Consultoria',
      ...identLines,
      `Cenário operacional: ${activeContext?.label ?? 'Operação em expansão'}`,
      'Frentes selecionadas:',
      moduleNames || '- Definir em reunião de diagnóstico',
      `Arquitetura sugerida: ${stackLine}`,
      'Objetivo: Agendar diagnóstico técnico sênior sob confidencialidade (NDA).',
    ].join('\n');
  });

  readonly whatsappHref = computed(
    () => `https://wa.me/5561999526374?text=${encodeURIComponent(this.briefingText())}`
  );

  readonly mailtoHref = computed(() => {
    const subject = this.companyName().trim()
      ? `Diagnóstico de Arquitetura TRD | ${this.companyName().trim()}`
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
    this.confirmationChannel.set(null);
    this.validationWarning.set(null);
    this.selectedIds.update((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
    const prevPop = this.poppedModule();
    this.poppedModule.set({
      id,
      alt: prevPop?.id === id ? !prevPop.alt : false,
    });
    this.summarySlide.update((prev) => ({ active: true, alt: !prev.alt }));
  }

  setContext(ctx: OperationalContext): void {
    if (this.context() === ctx) return;
    this.confirmationChannel.set(null);
    this.context.set(ctx);
    this.summarySlide.update((prev) => ({ active: true, alt: !prev.alt }));
  }

  toggleOptionalFields(): void {
    this.showOptionalFields.update((open) => !open);
  }

  toggleBriefingPreview(): void {
    this.showBriefingPreview.update((open) => !open);
  }

  onFieldEdit(field: 'name' | 'company', value: string): void {
    this.confirmationChannel.set(null);
    if (field === 'name') {
      this.contactName.set(value);
    } else {
      this.companyName.set(value);
    }
  }

  dispatchBriefing(channel: 'whatsapp' | 'email'): void {
    if (this.selectedIds().length === 0) {
      this.validationWarning.set(
        'Selecione ao menos uma frente operacional acima para compor a arquitetura recomendada.'
      );
      return;
    }

    this.validationWarning.set(null);
    this.copyBriefingSilently();
    this.confirmationChannel.set(channel);

    const win = this.doc.defaultView;
    if (!win) {
      return;
    }

    if (channel === 'whatsapp') {
      win.open(this.whatsappHref(), '_blank', 'noopener');
    } else {
      win.location.href = this.mailtoHref();
    }
  }

  copyBriefing(): void {
    this.copyBriefingSilently();
    this.copiedFeedback.set(true);
    if (this.copiedTimer !== null) {
      clearTimeout(this.copiedTimer);
    }
    this.copiedTimer = setTimeout(() => {
      this.copiedFeedback.set(false);
      this.copiedTimer = null;
    }, 3000);
  }

  private copyBriefingSilently(): void {
    try {
      const nav = this.doc.defaultView?.navigator;
      if (nav?.clipboard?.writeText) {
        void nav.clipboard.writeText(this.briefingText());
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }
}
