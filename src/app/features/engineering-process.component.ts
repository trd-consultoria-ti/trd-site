import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { ProcessStep } from '../core/institutional.models';
import { TrdLiquidGlassDirective } from '../core/liquid-glass';
import { TrdPressMotionDirective } from '../core/motion';

@Component({
  selector: 'app-engineering-process',
  standalone: true,
  imports: [TrdLiquidGlassDirective, TrdPressMotionDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="como-funciona" class="py-16 sm:py-20">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div class="max-w-3xl">
          <h2 class="text-2xl font-bold text-ink sm:text-4xl">
            Do primeiro diagnóstico ao sistema rodando na mão da sua equipe
          </h2>
          <p class="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
            Processo transparente em quatro etapas: você acompanha entregas navegáveis toda semana, valida com sua equipe e recebe o sistema 100% no nome da sua empresa.
          </p>
        </div>

        <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <!-- Step Selector (Smooth CSS Grid 0fr -> 1fr WAI-ARIA Disclosure Accordion) -->
          <div class="flex flex-col gap-3 lg:col-span-5" role="region" aria-label="Etapas do método de engenharia">
            @for (step of processSteps; track step.id; let i = $index) {
              <div
                class="method-step-item interactive-card glass-card flex w-full flex-col items-stretch p-4 text-left sm:p-5"
                [class.is-selected]="activeStepIndex() === i"
              >
                <h3 class="m-0">
                  <button
                    type="button"
                    trdPressMotion
                    [id]="'method-trigger-' + step.id"
                    [attr.aria-expanded]="activeStepIndex() === i"
                    [attr.aria-controls]="'method-panel-' + step.id"
                    (click)="selectStep(i)"
                    class="flex min-h-[48px] w-full items-center justify-between gap-3 text-left"
                  >
                    <span class="flex min-w-0 items-center gap-4">
                      <span
                        class="metric-mono inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-bold"
                        [class.bg-[var(--accent-cyan)]]="activeStepIndex() === i"
                        [class.text-[var(--accent-ink)]]="activeStepIndex() === i"
                        [class.bg-[var(--bg-elevated)]]="activeStepIndex() !== i"
                        [class.text-ink]="activeStepIndex() !== i"
                      >
                        {{ step.index }}
                      </span>
                      <span class="block min-w-0">
                        <span class="block text-base font-semibold text-ink sm:text-lg">{{ step.title }}</span>
                        <span class="mt-0.5 block text-xs font-normal text-muted">{{ step.subtitle }}</span>
                      </span>
                    </span>
                    <svg
                      class="accordion-chevron h-4 w-4 shrink-0 text-muted"
                      [class.is-open]="activeStepIndex() === i"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </button>
                </h3>

                <div
                  class="accordion-wrapper"
                  role="region"
                  [id]="'method-panel-' + step.id"
                  [attr.aria-labelledby]="'method-trigger-' + step.id"
                  [attr.data-open]="activeStepIndex() === i"
                  [attr.aria-hidden]="activeStepIndex() !== i"
                  [attr.inert]="activeStepIndex() !== i ? '' : null"
                >
                  <div class="accordion-inner">
                    <div class="mt-3.5 border-t border-[var(--glass-outline)] pt-3 text-xs leading-relaxed text-secondary">
                      <p class="lg:hidden">{{ step.description }}</p>
                      <div class="mt-2 flex flex-wrap items-center justify-between gap-2 lg:mt-0">
                        <span class="metric-mono font-semibold text-[var(--accent-cyan)]">{{ step.artifactCode }}</span>
                        <span class="font-medium text-ink">{{ step.checkpoint }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>

          <!-- Active Step Detail Panel -->
          <div
            trdLiquidGlass="card"
            class="glass-panel-strong flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
            role="region"
            [attr.aria-labelledby]="'method-trigger-' + processSteps[activeStepIndex()].id"
          >
            @if (processSteps[activeStepIndex()]; as step) {
              <div
                [class.scope-summary-slide-a]="stepSlide().active && !stepSlide().alt"
                [class.scope-summary-slide-b]="stepSlide().active && stepSlide().alt"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="glass-chip px-3.5 py-1 text-xs font-semibold text-[var(--accent-cyan)]">
                    Etapa <span class="metric-mono">{{ step.index }}</span> de <span class="metric-mono">04</span>
                  </span>
                  <span class="metric-mono text-xs font-medium text-muted">{{ step.artifactCode }}</span>
                </div>

                <h3 class="mt-4 text-2xl font-bold text-ink">
                  {{ step.title }}
                </h3>
                <p class="mt-3 text-base leading-relaxed text-secondary">
                  {{ step.description }}
                </p>

                <div class="mt-6">
                  <h4 class="text-sm font-semibold text-ink">O que sua empresa recebe nesta etapa</h4>
                  <ul class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    @for (deliv of step.deliverables; track deliv) {
                      <li class="glass-subcard flex items-start gap-2.5 p-3.5 text-sm text-secondary">
                        <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>{{ deliv }}</span>
                      </li>
                    }
                  </ul>
                </div>
              </div>

              <div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--glass-outline)] pt-5">
                <div>
                  <span class="text-xs font-medium text-muted">Marco de aprovação</span>
                  <p class="mt-0.5 text-sm font-semibold text-ink">{{ step.checkpoint }}</p>
                </div>
                <a
                  href="#arquitetura"
                  (click)="onNavigate($event, 'arquitetura')"
                  trdPressMotion
                  class="btn-glass-pill"
                >
                  Montar meu projeto
                </a>
              </div>
            }
          </div>
        </div>

        <!-- Compact SLA Severity Governance Table -->
        <div trdLiquidGlass="card" class="glass-panel mt-8 overflow-hidden p-6 sm:p-8">
          <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 class="text-lg font-bold text-ink sm:text-xl">
                Matriz formal de severidade e tempos de resposta em contrato
              </h3>
              <p class="mt-1 text-sm text-secondary">
                Compromissos objetivos de primeira resposta qualificada em horário comercial para operações assistidas.
              </p>
            </div>
            <span class="text-xs font-medium text-muted">Cobertura nacional em dias úteis</span>
          </div>

          <div class="mt-5 overflow-x-auto">
            <table class="trd-table w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr class="border-b border-[var(--glass-outline)] text-xs font-semibold text-muted">
                  <th scope="col" class="py-3 pr-4">Nível</th>
                  <th scope="col" class="py-3 px-4">Cenário operacional</th>
                  <th scope="col" class="py-3 px-4">Primeira resposta</th>
                  <th scope="col" class="py-3 pl-4">Canal de acionamento</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--glass-outline)]">
                <tr>
                  <td class="py-3.5 pr-4">
                    <span class="inline-flex rounded-full bg-[var(--status-red-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--status-red)]">
                      P1 Crítico
                    </span>
                  </td>
                  <td class="py-3.5 px-4 text-secondary">Indisponibilidade total da aplicação principal ou banco de dados</td>
                  <td class="metric-mono py-3.5 px-4 font-semibold text-ink">&lt; 2h úteis</td>
                  <td class="py-3.5 pl-4 text-secondary">Linha direta prioritária com a arquitetura sênior</td>
                </tr>
                <tr>
                  <td class="py-3.5 pr-4">
                    <span class="inline-flex rounded-full bg-[var(--status-amber-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--status-amber)]">
                      P2 Alto
                    </span>
                  </td>
                  <td class="py-3.5 px-4 text-secondary">Degradação severa de performance ou falha em integração crítica</td>
                  <td class="metric-mono py-3.5 px-4 font-semibold text-ink">&lt; 4h úteis</td>
                  <td class="py-3.5 pl-4 text-secondary">Atendimento prioritário com engenheiro sênior</td>
                </tr>
                <tr>
                  <td class="py-3.5 pr-4">
                    <span class="inline-flex rounded-full bg-[var(--accent-cyan-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-cyan)]">
                      P3 Médio
                    </span>
                  </td>
                  <td class="py-3.5 px-4 text-secondary">Inconsistência pontual em módulo secundário com contorno ativo</td>
                  <td class="metric-mono py-3.5 px-4 font-semibold text-ink">&lt; 8h úteis</td>
                  <td class="py-3.5 pl-4 text-secondary">Atendimento programado com prazo definido</td>
                </tr>
                <tr>
                  <td class="py-3.5 pr-4">
                    <span class="inline-flex rounded-full bg-[var(--status-emerald-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--status-emerald)]">
                      P4 Evolutivo
                    </span>
                  </td>
                  <td class="py-3.5 px-4 text-secondary">Novas funcionalidades, relatórios executivos e melhorias planejadas</td>
                  <td class="metric-mono py-3.5 px-4 font-semibold text-ink">Ciclo de sprint</td>
                  <td class="py-3.5 pl-4 text-secondary">Comitê técnico de evolução</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class EngineeringProcessComponent {
  readonly navigateSection = output<string>();

  readonly activeStepIndex = signal<number>(0);
  readonly stepSlide = signal<{ active: boolean; alt: boolean }>({ active: false, alt: false });

  readonly processSteps: readonly ProcessStep[] = [
    {
      id: 'diagnostico',
      index: '01',
      title: 'Diagnóstico da Operação',
      subtitle: 'Entendemos sua rotina, gargalos e prioridades antes de programar',
      description:
        'Conversa objetiva com os decisores da sua empresa para mapear onde hoje há retrabalho, planilhas paralelas ou lentidão — com acordo de confidencialidade (NDA) assinado antes de qualquer acesso.',
      deliverables: [
        'Mapa claro dos fluxos, telas e perfis da sua equipe',
        'Levantamento de riscos e gargalos que travam a operação',
        'Priorização dos módulos que trazem retorno mais rápido',
        'Plano de entregas fechado com prazos e marcos claros',
      ],
      checkpoint: 'Aprovação do plano do projeto com contrato digital via Gov.br',
      artifactCode: 'Escopo fechado',
    },
    {
      id: 'sprints',
      index: '02',
      title: 'Construção com Prévias Semanais',
      subtitle: 'Você acompanha o sistema tomando forma e testa cada entrega',
      description:
        'Desenvolvimento conduzido diretamente por engenheiros seniores, sem repasse para equipes juniores. A cada ciclo você acessa um ambiente de prévia para validar telas e fluxos reais.',
      deliverables: [
        'Telas rápidas e fáceis de usar no computador e no celular',
        'Integrações ativas com WhatsApp, PDFs, ERPs e sistemas atuais',
        'Banco de dados dedicado e protegido exclusivamente para sua empresa',
        'Demonstrações navegáveis a cada ciclo para ajustes sem surpresas',
      ],
      checkpoint: 'Validação prática do sistema em ambiente de testes',
      artifactCode: 'Entregas semanais',
    },
    {
      id: 'homologacao',
      index: '03',
      title: 'Testes, Segurança e Treinamento',
      subtitle: 'Tudo validado com sua equipe antes de ir para o ar',
      description:
        'Antes da virada oficial, testamos todos os fluxos críticos, garantimos velocidade mesmo com vários usuários simultâneos, validamos a conformidade LGPD e treinamos os líderes da sua equipe.',
      deliverables: [
        'Testes completos nos fluxos de venda, operação e financeiro',
        'Ajuste fino de velocidade para evitar travamentos em horários de pico',
        'Controle de permissões, histórico de alterações e segurança LGPD',
        'Treinamento direto e prático para sua equipe operar com confiança',
      ],
      checkpoint: 'Aprovação final da sua equipe após uso assistido',
      artifactCode: 'Virada segura',
    },
    {
      id: 'entrega-sla',
      index: '04',
      title: 'Sistema no Seu Nome e Suporte',
      subtitle: 'Propriedade 100% sua e retaguarda sênior opcional',
      description:
        'Com a plataforma rodando em produção, transferimos 100% da propriedade do código para a sua empresa (Lei 9.609/98) e disponibilizamos suporte contínuo com tempo de resposta garantido em contrato.',
      deliverables: [
        'Código-fonte completo e documentado sob titularidade da sua empresa',
        'Rotinas automáticas de backup e manual simples de operação',
        'Garantia integral sobre tudo o que foi homologado e entregue',
        'Plano opcional de suporte e evolução contínua com SLA de urgência < 2h',
      ],
      checkpoint: 'Sua empresa dona da própria tecnologia, sem dependência forçada',
      artifactCode: '100% seu + SLA',
    },
  ];

  selectStep(index: number): void {
    if (this.activeStepIndex() === index) return;
    this.activeStepIndex.set(index);
    this.stepSlide.update((prev) => ({ active: true, alt: !prev.alt }));
  }

  onNavigate(event: MouseEvent, sectionId: string): void {
    event.preventDefault();
    this.navigateSection.emit(sectionId);
  }
}
