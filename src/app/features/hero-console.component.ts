import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TrdLiquidGlassDirective } from '../core/liquid-glass';
import { TrdOdometerComponent, TrdPressMotionDirective } from '../core/motion';

type HeroFrameView = 'hub' | 'suporte';

@Component({
  selector: 'app-hero-console',
  standalone: true,
  imports: [TrdLiquidGlassDirective, TrdPressMotionDirective, TrdOdometerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      trdLiquidGlass="overlay"
      class="glass-panel-strong overflow-hidden p-4"
      role="region"
      aria-label="Demonstração interativa de arquitetura TRD"
    >
      <!-- Window Header + Switcher -->
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--glass-outline)] pb-3.5">
        <div class="flex min-w-0 items-center gap-1.5">
          <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[#EF4444]/80" aria-hidden="true"></span>
          <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F59E0B]/80" aria-hidden="true"></span>
          <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-[#10B981]/80" aria-hidden="true"></span>
          <span class="ml-1 truncate whitespace-nowrap text-xs font-semibold text-muted">Console Operacional TRD</span>
        </div>

        <div class="segmented-track w-full sm:w-auto" role="tablist" aria-label="Alternar visão do sistema">
          <button
            type="button"
            role="tab"
            trdPressMotion
            [attr.aria-selected]="heroView() === 'hub'"
            [class.is-active]="heroView() === 'hub'"
            (click)="setHeroView('hub')"
            class="segmented-btn flex-1 sm:flex-initial !min-h-[44px] !px-2.5 !py-1.5 !text-xs"
          >
            Sistema Próprio
          </button>
          <button
            type="button"
            role="tab"
            trdPressMotion
            [attr.aria-selected]="heroView() === 'suporte'"
            [class.is-active]="heroView() === 'suporte'"
            (click)="setHeroView('suporte')"
            class="segmented-btn flex-1 sm:flex-initial !min-h-[44px] !px-2.5 !py-1.5 !text-xs"
          >
            Suporte Contínuo
          </button>
        </div>
      </div>

      @if (heroView() === 'hub') {
        <!-- View 1: Custom Operational Hub -->
        <div class="hero-frame-panel mt-4 space-y-3.5" role="tabpanel" aria-label="Sistema Próprio Sob Medida">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-semibold text-ink">Operação Centralizada sem Custo por Usuário</h3>
              <p class="text-xs text-muted">Vendas, campo e diretoria no mesmo sistema, com base exclusiva</p>
            </div>
            <span class="inline-flex items-center gap-1.5 rounded-full bg-[var(--status-emerald-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-emerald)]">
              <span class="h-1.5 w-1.5 rounded-full bg-[var(--status-emerald)]" aria-hidden="true"></span>
              100% seu
            </span>
          </div>

          <div class="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-3 min-[360px]:gap-2 sm:gap-2.5">
            <div class="glass-subcard min-w-0 p-2.5 sm:p-3">
              <span class="block break-words text-xs text-muted">Ordens ativas</span>
              <p class="metric-mono mt-1 text-base font-bold text-ink">
                <trd-odometer value="148" [eager]="true" />
              </p>
              <span class="block break-words text-[0.7rem] font-medium text-[var(--status-emerald)]">Fluxo sincronizado</span>
            </div>
            <div class="glass-subcard min-w-0 p-2.5 sm:p-3">
              <span class="block break-words text-xs text-muted">Licenças externas</span>
              <p class="metric-mono mt-1 text-base font-bold text-ink">
                <trd-odometer value="0" [eager]="true" />
              </p>
              <span class="block break-words text-[0.7rem] font-medium text-secondary">Lei 9.609/98</span>
            </div>
            <div class="glass-subcard min-w-0 p-2.5 sm:p-3">
              <span class="block break-words text-xs text-muted">Auditoria LGPD</span>
              <p class="metric-mono mt-1 text-base font-bold text-ink">Ativa</p>
              <span class="block break-words text-[0.7rem] font-medium text-secondary">Trilha imutável</span>
            </div>
          </div>

          <div class="space-y-2">
            @for (flow of hubFlows; track flow.code; let idx = $index) {
              <button
                type="button"
                trdPressMotion
                (click)="selectHubFlow(idx)"
                [class.is-selected]="selectedFlowIndex() === idx"
                class="interactive-card glass-subcard flex min-h-[48px] w-full flex-col items-start gap-2 px-3.5 py-3 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-2.5"
              >
                <div class="w-full min-w-0 sm:flex-1">
                  <div class="flex items-start gap-2 sm:items-center">
                    <span class="metric-mono shrink-0 whitespace-nowrap pt-0.5 text-xs font-semibold text-[var(--accent-cyan)] sm:pt-0">{{ flow.code }}</span>
                    <span class="text-sm font-semibold leading-snug text-ink sm:truncate">{{ flow.title }}</span>
                  </div>
                  <p class="mt-0.5 text-xs leading-relaxed text-muted sm:mt-0 sm:truncate">{{ flow.detail }}</p>
                </div>
                <span
                  class="shrink-0 self-start rounded-full px-2.5 py-1 text-xs font-semibold sm:self-center"
                  [class.bg-[var(--status-emerald-soft)]]="flow.tone === 'emerald'"
                  [class.text-[var(--status-emerald)]]="flow.tone === 'emerald'"
                  [class.bg-[var(--accent-cyan-soft)]]="flow.tone === 'cyan'"
                  [class.text-[var(--accent-cyan)]]="flow.tone === 'cyan'"
                >
                  {{ flow.status }}
                </span>
              </button>
            }
          </div>

          <div
            class="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] px-3.5 py-2.5 text-xs text-secondary"
            [class.scope-summary-slide-a]="flowSlide().active && !flowSlide().alt"
            [class.scope-summary-slide-b]="flowSlide().active && flowSlide().alt"
          >
            <strong class="font-semibold text-ink">Inspeção do módulo:</strong>
            {{ hubFlows[selectedFlowIndex()].inspection }}
          </div>
        </div>
      } @else {
        <!-- View 2: Stability & Direct Support -->
        <div class="hero-frame-panel mt-4 space-y-3.5" role="tabpanel" aria-label="Estabilidade e Suporte Contínuo">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-semibold text-ink">Estabilidade e Resgate de Sistemas Atuais</h3>
              <p class="text-xs text-muted">Aceleramos sistemas lentos, eliminamos quedas e assumimos o suporte</p>
            </div>
            <span class="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-cyan-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-cyan)]">
              Suporte direto
            </span>
          </div>

          <div class="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-3 min-[360px]:gap-2 sm:gap-2.5">
            <div class="glass-subcard min-w-0 p-2.5 sm:p-3">
              <span class="block break-words text-xs text-muted">Tempo de tela crítica</span>
              <p class="metric-mono mt-1 text-base font-bold text-[var(--status-emerald)]">
                <trd-odometer value="14 ms" [eager]="true" />
              </p>
              <span class="block break-words text-[0.7rem] text-muted">Antes: <span class="metric-mono">4.821 ms</span></span>
            </div>
            <div class="glass-subcard min-w-0 p-2.5 sm:p-3">
              <span class="block break-words text-xs text-muted">Paradas na operação</span>
              <p class="metric-mono mt-1 text-base font-bold text-ink">
                <trd-odometer value="0" [eager]="true" />
              </p>
              <span class="block break-words text-[0.7rem] text-muted">Prevenção contínua</span>
            </div>
            <div class="glass-subcard min-w-0 p-2.5 sm:p-3">
              <span class="block break-words text-xs text-muted">Sigilo e LGPD</span>
              <p class="metric-mono mt-1 text-base font-bold text-ink">NDA</p>
              <span class="block break-words text-[0.7rem] text-muted">Antes do acesso</span>
            </div>
          </div>

          <div class="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] p-3.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-ink">Ganho real em operação financeira regulada</span>
              <span class="metric-mono text-[var(--status-emerald)]">340x mais rápido</span>
            </div>
            <ul class="mt-2 space-y-1 text-xs leading-relaxed text-secondary">
              <li>• Relatório de fechamento reduzido de <strong class="text-ink">4,8 segundos</strong> para <strong class="text-ink">0,01 segundo</strong></li>
              <li>• Gargalo de banco corrigido sem parar o atendimento da equipe</li>
              <li>• Suporte direto com quem construiu, em canal de atendimento em horário comercial</li>
            </ul>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-subcard-bg)] px-3.5 py-2.5 text-xs text-secondary">
            <span>Contrato formal com assinatura digital Gov.br e garantia jurídica completa</span>
            <span class="font-semibold text-ink">Acompanhamento contínuo</span>
          </div>
        </div>
      }
    </div>
  `,
})
export class HeroConsoleComponent {
  readonly heroView = signal<HeroFrameView>('hub');
  readonly selectedFlowIndex = signal<number>(0);
  readonly flowSlide = signal<{ active: boolean; alt: boolean }>({ active: false, alt: false });

  readonly hubFlows = [
    {
      code: 'CRM-01',
      title: 'Propostas comerciais e funil B2B',
      detail: 'Geração de minuta PDF e disparo automático no WhatsApp',
      status: 'Operacional',
      tone: 'emerald' as const,
      inspection:
        'Acesso multi-perfil sem cobrança por operador, integrado ao histórico completo do cliente.',
    },
    {
      code: 'OPS-04',
      title: 'Ordens de serviço e equipes externas',
      detail: 'Roteirização diária, checklist técnico e baixa em tempo real',
      status: 'Sincronizado',
      tone: 'cyan' as const,
      inspection:
        'Banco de dados exclusivo da sua empresa com backup diário automático e controle total de registros.',
    },
    {
      code: 'GOV-09',
      title: 'Painel executivo e trilha LGPD',
      detail: 'Indicadores consolidados para diretoria e auditoria de eventos',
      status: 'Auditado',
      tone: 'emerald' as const,
      inspection:
        'Registro imutável de alterações sensíveis com código-fonte documentado no repositório da empresa.',
    },
  ];

  setHeroView(view: HeroFrameView): void {
    if (this.heroView() === view) return;
    this.heroView.set(view);
  }

  selectHubFlow(index: number): void {
    if (this.selectedFlowIndex() === index) return;
    this.selectedFlowIndex.set(index);
    this.flowSlide.update((prev) => ({ active: true, alt: !prev.alt }));
  }
}
