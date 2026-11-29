import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { ProcessStep } from '../core/institutional.models';
import { TrdLiquidGlassDirective } from '../core/liquid-glass';
import {
  TrdMagneticDirective,
  TrdOdometerComponent,
  TrdPressMotionDirective,
  TrdSpotlightCardDirective,
} from '../core/motion';
import { CommercialFaqComponent } from '../features/commercial-faq.component';
import { HeroConsoleComponent } from '../features/hero-console.component';
import { PortfolioShowcaseComponent } from '../features/portfolio-showcase.component';
import { ScopeSimulatorComponent } from '../features/scope-simulator.component';
import { WhatsAppIconComponent } from '../shared/whatsapp-icon.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroConsoleComponent,
    PortfolioShowcaseComponent,
    ScopeSimulatorComponent,
    CommercialFaqComponent,
    TrdLiquidGlassDirective,
    TrdPressMotionDirective,
    TrdMagneticDirective,
    TrdSpotlightCardDirective,
    TrdOdometerComponent,
    WhatsAppIconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- 1. HERO (1st screen, subtle load entrance, live interactive Liquid Glass app-frame) -->
    <section id="inicio" class="relative flex min-h-[calc(100svh-70px)] items-center py-10 sm:py-14 lg:py-16">
      <div class="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <!-- Hero Copy & Primary Actions -->
          <div class="hero-enter lg:col-span-6">
            <div class="glass-chip inline-flex items-center gap-2.5 px-4 py-1.5 text-xs font-semibold text-ink">
              <span class="h-2 w-2 rounded-full bg-[var(--status-emerald)]" aria-hidden="true"></span>
              <span>Sistemas próprios e suporte sênior • Brasília com atuação nacional</span>
            </div>

            <h1 class="mt-5 text-[2.15rem] font-bold tracking-[-0.03em] text-ink sm:text-[2.85rem] lg:text-[3.15rem]">
              Seu sistema próprio, feito para a sua operação — sem pagar licença por usuário
            </h1>

            <p class="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-[1.0625rem]">
              Substituímos planilhas frágeis e softwares engessados por plataformas 100% suas — ou assumimos a estabilidade do sistema que você já usa, com resposta garantida em contrato e propriedade intelectual integral.
            </p>

            <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#arquitetura"
                (click)="scrollToSection($event, 'arquitetura')"
                trdPressMotion
                trdMagnetic
                class="btn-primary-pill w-full sm:w-auto"
              >
                Montar meu projeto
              </a>
              <a
                href="#experiencia"
                (click)="scrollToSection($event, 'experiencia')"
                trdPressMotion
                class="btn-glass-pill w-full sm:w-auto"
              >
                Ver resultados reais
              </a>
            </div>

            <dl class="mt-9 grid grid-cols-3 gap-4 border-t border-[var(--glass-outline)] pt-6">
              <div class="sla-metric-item">
                <dt class="text-xs font-medium text-muted">Resposta em urgências</dt>
                <dd class="metric-mono mt-1 text-lg font-bold text-ink sm:text-xl">
                  <trd-odometer value="< 2h" [eager]="true" />
                </dd>
              </div>
              <div class="sla-metric-item">
                <dt class="text-xs font-medium text-muted">Sistema no seu nome</dt>
                <dd class="metric-mono mt-1 text-lg font-bold text-ink sm:text-xl">
                  <trd-odometer value="100%" [eager]="true" />
                </dd>
              </div>
              <div class="sla-metric-item">
                <dt class="text-xs font-medium text-muted">Operação disponível</dt>
                <dd class="metric-mono mt-1 text-lg font-bold text-ink sm:text-xl">
                  <trd-odometer value="99.9%" [eager]="true" />
                </dd>
              </div>
            </dl>
          </div>

          <!-- Live Interactive Liquid Glass App-Frame Showcase -->
          <div class="hero-enter-delayed lg:col-span-6">
            <app-hero-console />
          </div>
        </div>
      </div>
    </section>

    <!-- 2. BENEFÍCIOS (Asymmetric Bento Layout — 7/5 & 5/7) -->
    <section id="beneficios" class="py-16 sm:py-20">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div class="max-w-3xl">
          <h2 class="text-2xl font-bold text-ink sm:text-4xl">
            Pare de adaptar sua empresa a ferramentas engessadas — ou depender de sistemas que travam
          </h2>
          <p class="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
            Escolha o formato ideal para o momento da sua empresa: construímos o seu software definitivo do zero ou assumimos a estabilidade do sistema que você já opera.
          </p>
        </div>

        <!-- Two Clear Commercial Offers (80% Business Value, ZERO Prices) -->
        <div class="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article
            trdLiquidGlass="card"
            trdSpotlightCard
            class="arch-service-card glass-panel-strong flex flex-col justify-between border-[var(--accent-cyan-border)] p-6 sm:p-8"
          >
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="rounded-full bg-[var(--accent-cyan-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-cyan)]">
                  Mais procurado • Sistema Novo
                </span>
                <span class="text-xs font-medium text-muted">Usuários ilimitados</span>
              </div>

              <h3 class="mt-4 text-xl font-bold text-ink sm:text-2xl">
                Sistema Próprio Sob Medida
              </h3>
              <p class="mt-2.5 text-[0.95rem] leading-relaxed text-secondary">
                Ideal para empresas que cresceram em planilhas, sistemas engessados ou ferramentas cobradas por usuário e querem uma plataforma com a cara da sua operação.
              </p>

              <ul class="mt-5 space-y-2.5 text-sm text-secondary">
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

            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--glass-outline)] pt-5">
              <span class="text-xs font-medium text-muted">CRM • Ordens de Serviço • Portais • Gestão</span>
              <a
                href="#arquitetura"
                (click)="scrollToSection($event, 'arquitetura')"
                trdPressMotion
                trdMagnetic
                class="btn-primary-pill w-full sm:w-auto"
              >
                Montar meu sistema
              </a>
            </div>
          </article>

          <article
            trdLiquidGlass="card"
            trdSpotlightCard
            class="arch-service-card glass-card flex flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="glass-chip px-3.5 py-1 text-xs font-semibold text-ink">
                  Sistema já em operação
                </span>
                <span class="metric-mono text-xs font-semibold text-[var(--status-emerald)]">Urgência &lt; 2h</span>
              </div>

              <h3 class="mt-4 text-xl font-bold text-ink sm:text-2xl">
                Resgate, Velocidade e Suporte com SLA
              </h3>
              <p class="mt-2.5 text-[0.95rem] leading-relaxed text-secondary">
                Ideal para empresas que já possuem um sistema vital rodando, mas sofrem com lentidão, quedas inesperadas, código sem documentação ou dependência de um único programador.
              </p>

              <ul class="mt-5 space-y-2.5 text-sm text-secondary">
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
                  <span><strong class="text-ink">Retaguarda sênior previsível:</strong> atendimento prioritário e evolução planejada mês a mês</span>
                </li>
              </ul>
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--glass-outline)] pt-5">
              <span class="text-xs font-medium text-muted">Estabilização • Tuning • Evolução contínua</span>
              <a
                href="#arquitetura"
                (click)="scrollToSection($event, 'arquitetura')"
                trdPressMotion
                class="btn-glass-pill w-full sm:w-auto"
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
                  <span class="text-xs font-semibold text-[var(--status-amber)]">Penaliza escala</span>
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
                  Arquitetura limpa, testes automatizados, código documentado em seu nome e acordo formal de SLA.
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

    <!-- 3. EXPERIÊNCIA & AUTORIDADE (Componente dedicado) -->
    <app-portfolio-showcase />

    <!-- 4. COMO FUNCIONA (4 Interactive Engineering Phases + Formal SLA Matrix) -->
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
                  (click)="scrollToSection($event, 'arquitetura')"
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

    <!-- 5. SIMULADOR DE ESCOPO E ARQUITETURA (@defer (on idle) — 100% Benefícios, ZERO Preços) -->
    <section id="arquitetura" class="py-16 sm:py-20">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div class="mb-8 max-w-3xl">
          <h2 class="text-2xl font-bold text-ink sm:text-4xl">
            Monte o escopo do seu sistema em 1 minuto
          </h2>
          <p class="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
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

    <!-- 7. CTA EXECUTIVO (#contato) -->
    <section id="contato" class="pt-6 pb-8 sm:pt-10">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div trdLiquidGlass="overlay" class="glass-panel-strong p-8 sm:p-12">
          <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div class="lg:col-span-7">
              <span class="glass-chip inline-flex items-center gap-2 px-3.5 py-1 text-xs font-semibold text-ink">
                <span class="status-beacon-green shrink-0" aria-hidden="true"></span>
                Diagnóstico inicial gratuito e sob sigilo (NDA)
              </span>
              <h2 class="mt-4 text-2xl font-bold text-ink sm:text-4xl">
                Transforme a sua operação em um sistema próprio que trabalha por você
              </h2>
              <p class="mt-4 max-w-2xl text-base leading-relaxed text-secondary">
                Converse diretamente com o sócio-arquiteto em uma reunião objetiva e sem compromisso para desenhar o melhor caminho — seja para criar seu sistema sob medida ou estabilizar o que você já usa hoje.
              </p>
              <div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted">
                <span>• Atendimento direto com o arquiteto sênior</span>
                <span>• Sem taxa por usuário</span>
                <span>• Resposta rápida no WhatsApp</span>
              </div>
            </div>

            <div class="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col xl:flex-row xl:justify-end">
              <a
                href="https://wa.me/5561999526374?text=Ol%C3%A1%20Thiago%2C%20vim%20pelo%20site%20da%20TRD%20Consultoria%20e%20gostaria%20de%20conversar%20sobre%20um%20sistema%20sob%20medida%20ou%20suporte%20para%20a%20minha%20empresa."
                target="_blank"
                rel="noopener"
                trdPressMotion
                trdMagnetic
                class="btn-primary-pill w-full sm:w-auto"
              >
                <trd-whatsapp-icon [size]="18" />
                Chamar no WhatsApp
              </a>
              <a
                href="mailto:contato@trdconsultoria.com.br?subject=Diagn%C3%B3stico%20de%20Projeto%20%7C%20TRD%20Consultoria"
                trdPressMotion
                class="btn-glass-pill w-full sm:w-auto"
              >
                Enviar e-mail
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HomeComponent implements AfterViewInit {
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly activeStepIndex = signal<number>(0);
  readonly stepSlide = signal<{ active: boolean; alt: boolean }>({ active: false, alt: false });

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

  selectStep(index: number): void {
    if (this.activeStepIndex() === index) return;
    this.activeStepIndex.set(index);
    this.stepSlide.update((prev) => ({ active: true, alt: !prev.alt }));
  }

  readonly processSteps: ProcessStep[] = [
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

  scrollToSection(event: MouseEvent, id: string): void {
    event.preventDefault();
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
