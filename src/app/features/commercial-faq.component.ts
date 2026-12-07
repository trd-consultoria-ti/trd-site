import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TrdLiquidGlassDirective } from '../core/liquid-glass';
import { TrdPressMotionDirective } from '../core/motion';

interface CommercialFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

@Component({
  selector: 'app-commercial-faq',
  standalone: true,
  imports: [TrdLiquidGlassDirective, TrdPressMotionDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="duvidas" class="py-20 lg:py-24">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div class="lg:sticky lg:top-28 lg:col-span-4">
            <span class="metric-mono inline-block text-xs font-semibold tracking-wider text-[var(--accent-cyan)]">
              05 // CLAREZA CONTRATUAL
            </span>
            <h2 class="mt-3 text-[clamp(1.5rem,5.2vw,1.85rem)] font-bold leading-[1.12] text-ink sm:text-[2.15rem] lg:text-[2.25rem]">
              Perguntas que todo decisor faz antes de iniciar
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
              Respostas diretas sobre prazos, propriedade do sistema, suporte e como funciona o primeiro diagnóstico sem compromisso.
            </p>

            <!-- Desktop Sticky Zette (lg+) -->
            <div class="mt-7 hidden justify-center lg:flex">
              <img
                src="assets/zette/zette-faq-transparencia.webp"
                alt="Zette, mascote oficial da TRD Consultoria, segurando o tablet pronta para esclarecer dúvidas contratuais"
                width="520"
                height="1040"
                loading="lazy"
                decoding="async"
                class="zette-faq-img"
              />
            </div>

            <!-- Mobile & Tablet Compact Horizontal Header (< 1024px) -->
            <div class="mt-5 flex items-center gap-4 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] p-3.5 lg:hidden">
              <div class="flex h-[72px] w-[72px] shrink-0 items-end justify-center overflow-hidden rounded-xl border border-[var(--accent-cyan-border)] bg-[var(--accent-cyan-soft)] sm:h-[88px] sm:w-[88px]">
                <img
                  src="assets/zette/zette-faq-transparencia.webp"
                  alt="Zette pronta para esclarecer dúvidas antes do diagnóstico"
                  width="520"
                  height="1040"
                  loading="lazy"
                  decoding="async"
                  class="zette-bust-mask h-[72px] w-[72px] object-cover object-top sm:h-[88px] sm:w-[88px]"
                />
              </div>
              <p class="text-sm font-medium leading-snug text-ink">
                Tire suas dúvidas antes do diagnóstico gratuito sob NDA.
              </p>
            </div>
          </div>

          <div class="space-y-3 lg:col-span-8" role="region" aria-label="Dúvidas frequentes sobre contratação">
            @for (faq of faqs; track faq.id; let i = $index) {
              <div
                trdLiquidGlass="card"
                class="glass-card p-5 transition-colors sm:p-6"
                [class.border-[var(--accent-cyan-border)]]="openFaqIndex() === i"
                [class.border-l-[3px]]="openFaqIndex() === i"
                [class.border-l-[var(--accent-cyan)]]="openFaqIndex() === i"
              >
                <h3 class="m-0">
                  <button
                    type="button"
                    trdPressMotion
                    [id]="'faq-trigger-' + faq.id"
                    [attr.aria-expanded]="openFaqIndex() === i"
                    [attr.aria-controls]="'faq-panel-' + faq.id"
                    (click)="toggleFaq(i)"
                    class="flex min-h-[48px] w-full items-center justify-between gap-4 text-left text-base font-semibold text-ink sm:text-[1.05rem]"
                  >
                    <span>{{ faq.question }}</span>
                    <svg
                      class="accordion-chevron h-5 w-5 shrink-0 text-muted"
                      [class.is-open]="openFaqIndex() === i"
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
                  [id]="'faq-panel-' + faq.id"
                  [attr.aria-labelledby]="'faq-trigger-' + faq.id"
                  [attr.data-open]="openFaqIndex() === i"
                  [attr.aria-hidden]="openFaqIndex() !== i"
                  [attr.inert]="openFaqIndex() !== i ? '' : null"
                >
                  <div class="accordion-inner">
                    <p class="mt-3.5 border-t border-[var(--glass-outline)] pt-3.5 text-sm leading-relaxed text-secondary sm:text-[0.95rem]">
                      {{ faq.answer }}
                    </p>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class CommercialFaqComponent {
  readonly openFaqIndex = signal<number | null>(0);

  readonly faqs: readonly CommercialFaqItem[] = [
    {
      id: 'prazo',
      question: 'Quanto tempo leva para ver o meu sistema funcionando?',
      answer:
        'Você não espera meses no escuro: definimos um plano por marcos antes de começar e entregamos prévias navegáveis já nas primeiras semanas, permitindo que sua equipe teste e aprove cada evolução na prática.',
    },
    {
      id: 'licenca',
      question: 'Vou pagar mensalidade por usuário ou taxa de licença depois?',
      answer:
        'Não. Diferente de softwares de prateleira que cobram por assento, o sistema sob medida nasce sem taxa por usuário. Você pode adicionar novos vendedores, operadores, filiais ou clientes sem multiplicar custos mensais.',
    },
    {
      id: 'propriedade',
      question: 'O sistema fica mesmo no nome da minha empresa? E se eu quiser mudar de fornecedor?',
      answer:
        'Sim. A propriedade intelectual do código-fonte e do banco de dados é transferida integralmente para o CNPJ da sua empresa em contrato (Lei Federal 9.609/98), com código organizado e documentado — zero aprisionamento.',
    },
    {
      id: 'investimento',
      question: 'Como funciona o orçamento e a contratação?',
      answer:
        'Fazemos um diagnóstico inicial gratuito e sob sigilo (NDA) para entender o que traz retorno mais rápido. Em seguida, apresentamos uma proposta com escopo fechado, cronograma claro e contrato formal pessoa jurídica assinado digitalmente via Gov.br.',
    },
    {
      id: 'suporte',
      question: 'Vocês continuam dando suporte depois que o sistema entra no ar?',
      answer:
        'Sim. Todo projeto conta com garantia sobre o escopo entregue e treinamento para sua equipe. Se desejar continuidade, oferecemos planos opcionais de acompanhamento contínuo e evolução mensal, com suporte direto com quem construiu em canal de atendimento em horário comercial.',
    },
  ];

  toggleFaq(index: number): void {
    this.openFaqIndex.update((current) => (current === index ? null : index));
  }
}
