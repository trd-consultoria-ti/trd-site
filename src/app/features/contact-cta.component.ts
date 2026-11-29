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
export class ContactCtaComponent {}
