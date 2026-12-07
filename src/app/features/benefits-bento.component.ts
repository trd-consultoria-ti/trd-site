import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { TrdLiquidGlassDirective } from '../core/liquid-glass';
import {
  TrdMagneticDirective,
  TrdPressMotionDirective,
  TrdSpotlightCardDirective,
} from '../core/motion';

@Component({
  selector: 'app-benefits-bento',
  standalone: true,
  imports: [
    TrdLiquidGlassDirective,
    TrdPressMotionDirective,
    TrdMagneticDirective,
    TrdSpotlightCardDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="beneficios" class="py-20 lg:py-28">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div class="lg:col-span-8">
            <span class="metric-mono inline-block text-xs font-semibold tracking-wider text-[var(--accent-cyan)]">
              01 // ARQUITETURA DE VALOR
            </span>
            <h2 class="mt-3 text-[clamp(1.5rem,5.2vw,1.85rem)] font-bold leading-[1.12] text-ink sm:text-[2.15rem] lg:text-[2.5rem]">
              Pare de adaptar sua empresa a ferramentas engessadas — ou depender de sistemas que travam
            </h2>
          </div>
          <p class="max-w-[44ch] text-base leading-relaxed text-secondary lg:col-span-4 lg:text-right">
            Escolha o formato ideal para o momento da sua empresa: construímos o seu software definitivo do zero ou assumimos a estabilidade do sistema que você já opera.
          </p>
        </div>

        <!-- Two Clear Commercial Offers (Asymmetric 7/5 Hierarchy, ZERO Prices) -->
        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          <article
            trdLiquidGlass="card"
            trdSpotlightCard
            class="arch-service-card glass-panel-strong flex flex-col justify-between border-[var(--accent-cyan-border)] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="rounded-full bg-[var(--accent-cyan-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-cyan)]">
                    Mais procurado • Sistema Novo
                  </span>
                  <span class="text-xs font-medium text-muted">Usuários ilimitados</span>
                </div>
                <div class="flex h-20 w-20 shrink-0 items-end justify-center overflow-hidden rounded-2xl border border-[var(--accent-cyan-border)] bg-[var(--accent-cyan-soft)] md:hidden">
                  <img
                    src="assets/zette/zette-beneficios-apontando.webp"
                    alt="Zette apontando os ganhos do sistema próprio sob medida"
                    width="480"
                    height="960"
                    loading="lazy"
                    decoding="async"
                    class="zette-bust-mask h-20 w-20 object-cover object-[44%_38%]"
                  />
                </div>
              </div>

              <h3 class="mt-4 text-xl font-bold text-ink sm:text-2xl">
                Sistema Próprio Sob Medida
              </h3>
              <p class="mt-2.5 max-w-[60ch] text-[0.95rem] leading-relaxed text-secondary">
                Ideal para empresas que cresceram em planilhas, sistemas engessados ou ferramentas cobradas por usuário e querem uma plataforma com a cara da sua operação.
              </p>

              <div class="mt-5 grid grid-cols-1 items-end gap-5 md:grid-cols-12">
                <div class="hidden justify-center md:col-span-4 md:flex lg:col-span-3">
                  <img
                    src="assets/zette/zette-beneficios-apontando.webp"
                    alt="Zette apontando os benefícios de um sistema próprio sem mensalidade por usuário"
                    width="480"
                    height="960"
                    loading="lazy"
                    decoding="async"
                    class="zette-cutout-img h-[120px] lg:h-[172px]"
                  />
                </div>
                <ul class="space-y-2.5 text-sm text-secondary md:col-span-8 lg:col-span-9">
                  <li class="flex items-start gap-2.5">
                    <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-emerald)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span><strong class="text-ink">Zero taxa por usuário:</strong> cresça sua equipe, filiais e portais de clientes sem aumentar mensalidade</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-emerald)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span><strong class="text-ink">Prévias navegáveis toda semana:</strong> você acompanha e valida cada tela antes de ir para o ar</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-emerald)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span><strong class="text-ink">100% no CNPJ da sua empresa:</strong> código-fonte e banco de dados transferidos em contrato</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--glass-outline)] pt-5">
              <span class="text-xs font-medium text-muted">CRM • Ordens de Serviço • Portais • Gestão</span>
              <a
                href="#arquitetura"
                (click)="onNavigate($event, 'arquitetura')"
                trdPressMotion
                trdMagnetic
                class="btn-primary-pill min-h-[48px] w-full sm:w-auto"
              >
                Montar meu sistema
              </a>
            </div>
          </article>

          <article
            trdLiquidGlass="card"
            trdSpotlightCard
            class="arch-service-card glass-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="glass-chip px-3.5 py-1 text-xs font-semibold text-ink">
                  Sistema já em operação
                </span>
                <span class="text-xs font-semibold text-[var(--status-emerald)]">Suporte direto</span>
              </div>

              <h3 class="mt-4 text-xl font-bold text-ink sm:text-2xl">
                Resgate, Velocidade e Suporte Contínuo
              </h3>
              <p class="mt-2.5 text-[0.95rem] leading-relaxed text-secondary">
                Ideal para empresas que já possuem um sistema vital rodando, mas sofrem com lentidão, quedas inesperadas, código sem documentação ou dependência de um único programador.
              </p>

              <div class="mt-5 flex items-end justify-between gap-4">
                <ul class="min-w-0 flex-1 space-y-2.5 text-sm text-secondary">
                  <li class="flex items-start gap-2.5">
                    <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span><strong class="text-ink">Fim da lentidão sem parar a operação:</strong> diagnosticamos e destravamos telas e relatórios críticos</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span><strong class="text-ink">Sigilo antes do primeiro acesso:</strong> acordo de confidencialidade (NDA) assinado via Gov.br</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <svg class="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span><strong class="text-ink">Suporte sênior próximo:</strong> canal de atendimento em horário comercial e evolução planejada mês a mês</span>
                  </li>
                </ul>

                <div class="hidden shrink-0 lg:flex">
                  <img
                    src="assets/zette/zette-beneficios-joinha.webp"
                    alt="Zette fazendo sinal positivo representando estabilidade e suporte contínuo"
                    width="480"
                    height="960"
                    loading="lazy"
                    decoding="async"
                    class="zette-cutout-img h-[148px]"
                  />
                </div>
              </div>
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--glass-outline)] pt-5">
              <span class="text-xs font-medium text-muted">Estabilização • Tuning • Evolução contínua</span>
              <a
                href="#arquitetura"
                (click)="onNavigate($event, 'arquitetura')"
                trdPressMotion
                class="btn-glass-pill min-h-[48px] w-full sm:w-auto"
              >
                Estabilizar sistema
              </a>
            </div>
          </article>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <!-- Bento Card 1 (Wide 7 cols): 100% IP Ownership + Architectural Hub Diagram -->
          <article trdLiquidGlass="card" trdSpotlightCard class="arch-service-card glass-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="glass-chip px-3.5 py-1 text-xs font-semibold text-[var(--accent-cyan)]">
                  Patrimônio tecnológico definitivo
                </span>
                <span class="metric-mono text-xs font-semibold text-muted">Lei Federal 9.609/98</span>
              </div>

              <h3 class="mt-4 text-xl font-bold text-ink sm:text-2xl">
                Todas as áreas conectadas a um núcleo único no seu nome
              </h3>
              <p class="mt-3 text-[0.95rem] leading-relaxed text-secondary">
                Vendas, operação de campo, integrações e diretoria falando a mesma língua em uma base exclusiva da sua empresa — pronta para crescer sem barreiras de licenciamento.
              </p>
            </div>

            <!-- Inline Architectural Hub Diagram -->
            <div class="mt-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-inset-surface)] p-4">
              <svg
                viewBox="0 0 620 148"
                class="h-auto w-full"
                role="img"
                aria-label="Diagrama de arquitetura proprietária conectando entradas operacionais ao núcleo TRD e saídas auditáveis"
              >
                <!-- Connection lines -->
                <path class="arch-flow-dash" d="M168 36 C210 36, 214 74, 248 74" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" stroke-dasharray="4 3" />
                <path d="M168 74 L248 74" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" />
                <path class="arch-flow-dash" d="M168 112 C210 112, 214 74, 248 74" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" stroke-dasharray="4 3" />

                <path d="M388 74 C422 74, 426 36, 456 36" fill="none" stroke="var(--status-emerald)" stroke-width="1.8" />
                <path d="M388 74 L456 74" fill="none" stroke="var(--status-emerald)" stroke-width="1.8" />
                <path d="M388 74 C422 74, 426 112, 456 112" fill="none" stroke="var(--status-emerald)" stroke-width="1.8" />

                <!-- Input nodes -->
                <rect x="8" y="18" width="160" height="34" rx="11" fill="var(--bg-elevated)" stroke="var(--glass-outline)" />
                <text x="88" y="39" text-anchor="middle" fill="var(--ink-primary)" font-size="11.5" font-weight="600">Vendas e Atendimento</text>

                <rect x="8" y="57" width="160" height="34" rx="11" fill="var(--bg-elevated)" stroke="var(--glass-outline)" />
                <text x="88" y="78" text-anchor="middle" fill="var(--ink-primary)" font-size="11.5" font-weight="600">Operação e Campo</text>

                <rect x="8" y="96" width="160" height="34" rx="11" fill="var(--bg-elevated)" stroke="var(--glass-outline)" />
                <text x="88" y="117" text-anchor="middle" fill="var(--ink-primary)" font-size="11.5" font-weight="600">Integrações Externas</text>

                <!-- Core Hub -->
                <rect x="248" y="34" width="140" height="80" rx="18" fill="var(--accent-cyan-soft)" stroke="var(--accent-cyan)" stroke-width="1.6" />
                <text x="318" y="68" text-anchor="middle" fill="var(--ink-primary)" font-size="12.5" font-weight="700">Núcleo Próprio</text>
                <text x="318" y="88" text-anchor="middle" fill="var(--ink-secondary)" font-size="10.5" font-weight="500">Repositório 100% seu</text>

                <!-- Output nodes -->
                <rect x="456" y="18" width="156" height="34" rx="11" fill="var(--bg-elevated)" stroke="var(--glass-outline)" />
                <text x="534" y="39" text-anchor="middle" fill="var(--ink-primary)" font-size="11.5" font-weight="600">Operadores Ilimitados</text>

                <rect x="456" y="57" width="156" height="34" rx="11" fill="var(--bg-elevated)" stroke="var(--glass-outline)" />
                <text x="534" y="78" text-anchor="middle" fill="var(--ink-primary)" font-size="11.5" font-weight="600">PostgreSQL Isolado</text>

                <rect x="456" y="96" width="156" height="34" rx="11" fill="var(--bg-elevated)" stroke="var(--glass-outline)" />
                <text x="534" y="117" text-anchor="middle" fill="var(--ink-primary)" font-size="11.5" font-weight="600">Auditoria e LGPD</text>
              </svg>
            </div>
          </article>

          <!-- Bento Card 2 (Compact 5 cols): Contrast vs Spreadsheets, Per-Seat SaaS, Freelancers -->
          <article trdLiquidGlass="card" trdSpotlightCard class="arch-service-card glass-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <span class="glass-chip px-3.5 py-1 text-xs font-semibold text-ink">
                Comparativo estrutural
              </span>
              <h3 class="mt-4 text-xl font-bold text-ink">
                Onde os modelos convencionais travam a sua empresa
              </h3>
            </div>

            <div class="mt-5 space-y-3">
              <div class="glass-subcard p-3.5">
                <div class="flex items-center justify-between">
                  <strong class="text-sm font-semibold text-ink">Planilhas descentralizadas</strong>
                  <span class="text-xs font-semibold text-[var(--status-red)]">Alto risco</span>
                </div>
                <p class="mt-1 text-xs leading-relaxed text-secondary">
                  Versões conflitantes, perda de histórico comercial e ausência total de trilha de auditoria.
                </p>
              </div>

              <div class="glass-subcard p-3.5">
                <div class="flex items-center justify-between">
                  <strong class="text-sm font-semibold text-ink">SaaS engessado por usuário</strong>
                  <span class="text-xs font-semibold text-[var(--status-red)]">Penaliza escala</span>
                </div>
                <p class="mt-1 text-xs leading-relaxed text-secondary">
                  Fluxos genéricos que obrigam sua operação a se adaptar à ferramenta e restringem novos acessos.
                </p>
              </div>

              <div class="glass-subcard p-3.5">
                <div class="flex items-center justify-between">
                  <strong class="text-sm font-semibold text-ink">Código freelance sem governança</strong>
                  <span class="text-xs font-semibold text-[var(--status-red)]">Dependência crítica</span>
                </div>
                <p class="mt-1 text-xs leading-relaxed text-secondary">
                  Falta de documentação, telas lentas que travam conforme a empresa cresce e abandono após a entrega inicial.
                </p>
              </div>

              <div class="rounded-2xl border border-[var(--accent-cyan)] bg-[var(--accent-cyan-soft)] p-3.5">
                <div class="flex items-center justify-between">
                  <strong class="text-sm font-semibold text-ink">Engenharia Sênior TRD</strong>
                  <span class="text-xs font-semibold text-[var(--status-emerald)]">Governança total</span>
                </div>
                <p class="mt-1 text-xs leading-relaxed text-secondary">
                  Arquitetura limpa, testes automatizados, código documentado em seu nome e acompanhamento contínuo do sistema.
                </p>
              </div>
            </div>
          </article>

          <!-- Bento Card 3 (Compact 5 cols): Legal Safety, NDA & Damage Cap -->
          <article trdLiquidGlass="card" trdSpotlightCard class="arch-service-card glass-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <span class="glass-chip px-3.5 py-1 text-xs font-semibold text-ink">
                Blindagem jurídica corporativa
              </span>
              <h3 class="mt-4 text-xl font-bold text-ink">
                Contrato formal, sigilo NDA e conformidade LGPD nativa
              </h3>
              <p class="mt-3 text-[0.95rem] leading-relaxed text-secondary">
                Toda atuação de desenvolvimento ou suporte é formalizada em contrato pessoa jurídica assinado digitalmente via Gov.br, com sigilo garantido e proteção rigorosa dos dados da sua empresa.
              </p>
            </div>

            <ul class="mt-6 space-y-2.5 border-t border-[var(--glass-outline)] pt-5 text-sm text-secondary">
              <li class="flex items-center gap-2.5">
                <span class="h-2 w-2 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true"></span>
                <span>Termo de confidencialidade (NDA) antes de qualquer acesso</span>
              </li>
              <li class="flex items-center gap-2.5">
                <span class="h-2 w-2 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true"></span>
                <span>Seus dados e regras de negócio nunca são expostos ou reutilizados</span>
              </li>
              <li class="flex items-center gap-2.5">
                <span class="h-2 w-2 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true"></span>
                <span>Documentação clara e manual de operação entregues com o sistema</span>
              </li>
            </ul>
          </article>

          <!-- Bento Card 4 (Wide 7 cols): Direct Senior Execution & Principal Architect -->
          <article trdLiquidGlass="card" trdSpotlightCard class="arch-service-card glass-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div class="flex flex-col gap-6 sm:flex-row sm:items-start">
              <img
                src="assets/thiago-duarte.jpg"
                alt="Thiago Rocha Duarte, Sócio-Diretor e Principal Systems Architect da TRD Consultoria"
                width="104"
                height="104"
                loading="lazy"
                class="h-24 w-24 shrink-0 rounded-2xl border border-[var(--glass-border)] object-cover shadow-sm"
              />
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="glass-chip px-3 py-1 text-xs font-semibold text-ink">
                    Execução sênior sem intermediários
                  </span>
                  <span class="rounded-full bg-[var(--status-emerald-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-emerald)]">
                    Anthropic Certified Architect
                  </span>
                </div>
                <h3 class="mt-3 text-xl font-bold text-ink sm:text-2xl">
                  Liderança direta de quem já operou sistemas federais e financeiros críticos
                </h3>
                <p class="mt-2.5 text-[0.95rem] leading-relaxed text-secondary">
                  Na TRD Consultoria você trata diretamente com <strong>Thiago Rocha Duarte</strong> (Sócio-Diretor e Principal Systems Architect) e especialistas seniores em Java, Angular, Python e PostgreSQL. Sem repasse para equipes juniores e sem burocracia comercial.
                </p>
              </div>
            </div>

            <div class="mt-6 grid grid-cols-1 gap-3 border-t border-[var(--glass-outline)] pt-5 sm:grid-cols-3">
              <div class="glass-subcard p-3.5">
                <span class="text-xs text-muted">Arquitetura Backend</span>
                <p class="mt-1 text-sm font-semibold text-ink">Java 21, Spring Boot e Node.js</p>
              </div>
              <div class="glass-subcard p-3.5">
                <span class="text-xs text-muted">Persistência e Tuning</span>
                <p class="mt-1 text-sm font-semibold text-ink">PostgreSQL, Oracle e Liquibase</p>
              </div>
              <div class="glass-subcard p-3.5">
                <span class="text-xs text-muted">Interfaces Executivas</span>
                <p class="mt-1 text-sm font-semibold text-ink">Angular 19 e Design Acessível</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
})
export class BenefitsBentoComponent {
  readonly navigateSection = output<string>();

  onNavigate(event: MouseEvent, sectionId: string): void {
    event.preventDefault();
    this.navigateSection.emit(sectionId);
  }
}
