import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TrdLiquidGlassDirective } from '../core/liquid-glass';
import { TrdMagneticDirective, TrdPressMotionDirective } from '../core/motion';
import { WhatsAppIconComponent } from '../shared/whatsapp-icon.component';

@Component({
  selector: 'app-contact-cta',
  standalone: true,
  imports: [
    TrdLiquidGlassDirective,
    TrdPressMotionDirective,
    TrdMagneticDirective,
    WhatsAppIconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contato" class="pt-10 pb-16 sm:pt-14 sm:pb-20">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div trdLiquidGlass="overlay" class="glass-panel-strong relative overflow-hidden p-6 sm:p-10 lg:p-12">
          <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div class="relative z-10 lg:col-span-7">
              <span class="glass-chip inline-flex items-center gap-2 px-3.5 py-1 text-xs font-semibold text-ink">
                <span class="status-beacon-green shrink-0" aria-hidden="true"></span>
                Diagnóstico inicial gratuito e sob sigilo (NDA)
              </span>
              <h2 class="mt-4 text-[clamp(1.5rem,5.2vw,1.85rem)] font-bold leading-[1.12] text-ink sm:text-[2.15rem] lg:text-[2.5rem]">
                Transforme a sua operação em um sistema próprio que trabalha por você
              </h2>
              <p class="mt-4 max-w-[56ch] text-base leading-relaxed text-secondary">
                Converse diretamente com o sócio-arquiteto em uma reunião objetiva e sem compromisso para desenhar o melhor caminho — seja para criar seu sistema sob medida ou estabilizar o que você já usa hoje.
              </p>

              <!-- Official Circular Badge (Single Zette presence on Mobile/Tablet; paired with welcoming pose on Desktop) -->
              <div class="mt-6 flex items-center gap-3.5">
                <div class="relative h-12 w-12 shrink-0 sm:h-14 sm:w-14">
                  <img
                    src="assets/zette/zette-avatar-perfil.webp"
                    width="192"
                    height="192"
                    alt="Zette, anfitriã digital da TRD Consultoria"
                    loading="lazy"
                    decoding="async"
                    class="h-full w-full rounded-full border-2 border-[var(--accent-cyan-border)] bg-[var(--accent-cyan-soft)] object-cover shadow-sm"
                  />
                  <span class="pointer-events-none absolute right-0 bottom-0 inline-flex items-center justify-center rounded-full bg-[var(--bg-canvas)] p-[2px]" aria-hidden="true">
                    <span class="status-beacon-green"></span>
                  </span>
                </div>
                <p class="text-xs font-medium leading-snug text-secondary sm:text-sm">
                  Atendimento conduzido diretamente por <strong class="text-ink">Thiago Rocha Duarte</strong> &bull; Segunda a sexta, das 08h às 19h (Brasília)
                </p>
              </div>

              <div class="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://wa.me/5561999526374?text=Ol%C3%A1%20Thiago%2C%20vim%20pelo%20site%20da%20TRD%20Consultoria%20e%20gostaria%20de%20conversar%20sobre%20um%20sistema%20sob%20medida%20ou%20suporte%20para%20a%20minha%20empresa."
                  target="_blank"
                  rel="noopener"
                  trdPressMotion
                  trdMagnetic
                  class="btn-primary-pill min-h-[48px] w-full sm:w-auto"
                >
                  <trd-whatsapp-icon [size]="18" />
                  Chamar no WhatsApp
                </a>
                <a
                  href="mailto:contato@trdconsultoria.com.br?subject=Diagn%C3%B3stico%20de%20Projeto%20%7C%20TRD%20Consultoria"
                  trdPressMotion
                  class="btn-glass-pill min-h-[48px] w-full sm:w-auto"
                >
                  Enviar e-mail
                </a>
              </div>
            </div>

            <!-- Desktop Welcoming Zette Stage (lg+ only -> zero halo, clean RGBA over card + subtle contact shadow) -->
            <div class="relative hidden items-end justify-center lg:col-span-5 lg:flex">
              <div class="relative z-10 flex flex-col items-center">
                <img
                  src="assets/zette/zette-cta-acolhendo.webp"
                  alt="Zette com a mão no peito transmitindo confiança e atendimento direto sob sigilo NDA"
                  width="520"
                  height="1040"
                  loading="lazy"
                  decoding="async"
                  class="zette-cutout-img h-[285px]"
                />
                <div class="zette-stage-floor" aria-hidden="true"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactCtaComponent {}
