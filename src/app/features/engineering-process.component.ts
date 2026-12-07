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
    <section id="como-funciona" class="py-20 lg:py-28">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <!-- Left Sticky Guide Column with Capi Zette -->
          <div class="lg:sticky lg:top-28 lg:col-span-4">
            <span class="metric-mono inline-block text-xs font-semibold tracking-wider text-[var(--accent-cyan)]">
              03 // MÉTODO EM 4 MARCOS
            </span>
            <h2 class="mt-3 text-[clamp(1.5rem,5.2vw,1.85rem)] font-bold leading-[1.12] text-ink sm:text-[2.15rem] lg:text-[2.35rem]">
              Do primeiro diagnóstico ao sistema rodando na mão da sua equipe
            </h2>
            <p class="mt-4 max-w-[46ch] text-base leading-relaxed text-secondary">
              Processo transparente em quatro etapas: você acompanha entregas navegáveis toda semana, valida com sua equipe e recebe o sistema 100% no nome da sua empresa.
            </p>

            <!-- Desktop Zette Guide (lg+) -->
            <div class="mt-7 hidden flex-col items-center lg:flex">
              <img
                src="assets/zette/zette-processo-explica.webp"
                alt="Zette ajustando os óculos explicando as quatro etapas semanais do projeto"
                width="520"
                height="1040"
                loading="lazy"
                decoding="async"
                class="zette-cutout-img h-[268px]"
              />
              <div class="zette-stage-floor" aria-hidden="true"></div>
              <p class="mt-3 text-center text-xs font-medium text-muted">
                Prévias navegáveis toda semana, sem caixa-preta
              </p>
            </div>

            <!-- Mobile & Tablet Compact Banner (< 1024px) -->
            <div class="mt-5 flex items-center gap-3.5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] p-3.5 lg:hidden">
              <div class="flex h-20 w-20 shrink-0 items-end justify-center overflow-hidden rounded-xl border border-[var(--accent-cyan-border)] bg-[var(--accent-cyan-soft)] sm:h-24 sm:w-24">
                <img
                  src="assets/zette/zette-processo-explica.webp"
                  alt="Zette explicando as etapas do método de engenharia"
                  width="520"
                  height="1040"
                  loading="lazy"
                  decoding="async"
                  class="zette-bust-mask h-20 w-20 object-cover object-[50%_18%] sm:h-24 sm:w-24"
                />
              </div>
              <p class="text-sm font-medium leading-snug text-ink">
                Prévias navegáveis toda semana, sem caixa-preta e com entregas validadas pela sua equipe.
              </p>
            </div>
          </div>

          <!-- Right Interactive Master-Detail Column -->
          <div class="lg:col-span-8">
            <!-- Desktop 4-Step Horizontal Selector Bar + Detail Panel (lg+) -->
            <div class="hidden lg:block">
              <div class="grid grid-cols-4 gap-3" role="tablist" aria-label="Etapas do método de engenharia">
                @for (step of processSteps; track step.id; let i = $index) {
                  <button
                    type="button"
                    role="tab"
                    trdPressMotion
                    [id]="'method-tab-' + step.id"
                    [attr.aria-selected]="activeStepIndex() === i"
                    [class.is-selected]="activeStepIndex() === i"
                    (click)="selectStep(i)"
                    class="interactive-card glass-card flex min-h-[56px] flex-col items-start justify-between gap-1.5 p-4 text-left"
                  >
                    <span
                      class="metric-mono inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold"
                      [class.bg-[var(--accent-cyan)]]="activeStepIndex() === i"
                      [class.text-[var(--accent-ink)]]="activeStepIndex() === i"
                      [class.bg-[var(--bg-elevated)]]="activeStepIndex() !== i"
                      [class.text-ink]="activeStepIndex() !== i"
                    >
                      {{ step.index }}
                    </span>
                    <span class="text-sm font-semibold leading-snug text-ink">{{ step.title }}</span>
                  </button>
                }
              </div>

              <div
                trdLiquidGlass="card"
                class="glass-panel-strong mt-4 flex flex-col justify-between p-7 xl:p-8"
                role="tabpanel"
                [attr.aria-labelledby]="'method-tab-' + processSteps[activeStepIndex()].id"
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
                    <p class="mt-3 max-w-[60ch] text-base leading-relaxed text-secondary">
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
                      class="btn-glass-pill min-h-[48px]"
                    >
                      Montar meu projeto
                    </a>
                  </div>
                }
              </div>
            </div>

            <!-- Mobile & Tablet WAI-ARIA Vertical Accordion (< 1024px) -->
            <div class="flex flex-col gap-3 lg:hidden" role="region" aria-label="Etapas do método de engenharia">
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
                      class="flex min-h-[52px] w-full items-center justify-between gap-3 text-left"
                    >
                      <span class="flex min-w-0 items-center gap-3.5">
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
                          <span class="block text-base font-semibold text-ink">{{ step.title }}</span>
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
                      <div class="mt-3.5 space-y-3 border-t border-[var(--glass-outline)] pt-3.5 text-sm leading-relaxed text-secondary">
                        <p>{{ step.description }}</p>
                        <ul class="space-y-2 text-xs text-secondary">
                          @for (deliv of step.deliverables; track deliv) {
                            <li class="flex items-start gap-2">
                              <svg class="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <polyline points="20 6 9 17 4 12"></polyline>
                              </svg>
                              <span>{{ deliv }}</span>
                            </li>
                          }
                        </ul>
                        <div class="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--glass-outline)] pt-3 text-xs">
                          <span class="metric-mono font-semibold text-[var(--accent-cyan)]">{{ step.artifactCode }}</span>
                          <span class="font-medium text-ink">{{ step.checkpoint }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- Open 3-Column Editorial Support Strip (Zero Box-in-Box) -->
        <div class="mt-14 border-t border-[var(--glass-outline)] pt-10">
          <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 class="text-lg font-bold text-ink sm:text-xl">
                Acompanhamento contínuo e suporte direto com quem construiu
              </h3>
              <p class="mt-1 max-w-[60ch] text-sm text-secondary">
                Sem fila de chamados genéricos nem repasse para terceiros — atendimento próximo em horário comercial para operações assistidas.
              </p>
            </div>
            <span class="metric-mono text-xs font-medium text-muted">Atendimento em horário comercial</span>
          </div>

          <div class="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <div class="h-0.5 w-12 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true"></div>
              <h4 class="mt-4 text-base font-semibold text-ink">Suporte direto com quem construiu</h4>
              <p class="mt-2 text-sm leading-relaxed text-secondary">
                Você conversa diretamente com a engenharia sênior que conhece a arquitetura, o banco de dados e as regras da sua operação.
              </p>
            </div>

            <div>
              <div class="h-0.5 w-12 rounded-full bg-[var(--status-emerald)]" aria-hidden="true"></div>
              <h4 class="mt-4 text-base font-semibold text-ink">Canal de atendimento em horário comercial</h4>
              <p class="mt-2 text-sm leading-relaxed text-secondary">
                Atendimento organizado via WhatsApp corporativo e e-mail institucional, de segunda a sexta, das 08h às 19h (horário de Brasília).
              </p>
            </div>

            <div>
              <div class="h-0.5 w-12 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true"></div>
              <h4 class="mt-4 text-base font-semibold text-ink">Acompanhamento contínuo do sistema</h4>
              <p class="mt-2 text-sm leading-relaxed text-secondary">
                Manutenção preventiva, ajustes de performance, atualizações de segurança e novas funcionalidades planejadas conforme a empresa cresce.
              </p>
            </div>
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
      id: 'entrega-suporte',
      index: '04',
      title: 'Sistema no Seu Nome e Suporte',
      subtitle: 'Propriedade 100% sua e suporte sênior opcional',
      description:
        'Com a plataforma rodando em produção, transferimos 100% da propriedade do código para a sua empresa (Lei 9.609/98) e disponibilizamos acompanhamento contínuo com suporte direto em horário comercial.',
      deliverables: [
        'Código-fonte completo e documentado sob titularidade da sua empresa',
        'Rotinas automáticas de backup e manual simples de operação',
        'Garantia integral sobre tudo o que foi homologado e entregue',
        'Plano opcional de acompanhamento contínuo e suporte direto com quem construiu',
      ],
      checkpoint: 'Sua empresa dona da própria tecnologia, sem dependência forçada',
      artifactCode: '100% seu + Suporte',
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
