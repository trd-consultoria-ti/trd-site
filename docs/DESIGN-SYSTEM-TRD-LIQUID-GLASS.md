# TRD Design System — Identidade Visual & Padrão iOS 26 Liquid Glass

> **Referência canônica** extraída do site institucional `trd-site` (Angular 19 + Tailwind CSS 3).
> Use este documento como contrato visual e técnico para garantir que **todos os sistemas, portais, painéis e produtos da TRD Consultoria** compartilhem a mesma identidade, ergonomia, óptica Liquid Glass, física de motion e padrão de acessibilidade.

---

## 1. Identidade Visual e Princípios

1. **Dark-First Corporativo com Paridade Light**: o tema padrão é **Dark (`#0b0f19` — Obsidian Navy)** com suporte completo a **Light (`#F8FAFC`)**, persistido em `localStorage['trd-theme']` e alternável sem flash inicial (script síncrono no `<head>` + `View Transitions API`).
2. **Estética iOS 26 Liquid Glass na Paleta TRD**: superfícies translúcidas com brilho especular duplo assimétrico a `135°` (catchlight branco no canto superior-esquerdo + contra-reflexo Fresnel em Ice/Electric Cyan no canto inferior-direito), lente convexa e bisel interno de 4 camadas.
3. **Hierarquia Executiva**: alto contraste tipográfico, números técnicos em fonte monoespaçada tabular (`JetBrains Mono`), botões curtos sempre em **linha única (`white-space: nowrap`)** e zero poluição visual.
4. **Performance como Requisito Visual**: `0` cascata de vidro-sobre-vidro (`backdrop-filter` aninhado proibido), contenção mobile TBDR (`< 768px`) e `CLS = 0` no primeiro paint.

---

## 2. Paleta de Cores e Tokens CSS

### 2.1 Cores de Marca (Tailwind `theme.extend.colors.trd`)

| Token Tailwind | Hex | Uso |
| :--- | :--- | :--- |
| `trd.obsidian` | `#0b0f19` | Canvas principal (Dark Mode) e texto sobre botões ciano |
| `trd.slate` | `#111827` | Superfície base (Dark Mode) |
| `trd.border` | `#1e293b` | Divisores estruturais (Dark Mode) |
| `trd.cyan` | `#06b6d4` | Acento primário Neural Cyan (Dark Mode) |
| `trd.electric` | `#22d3ee` | Acento hover/destaque Electric Cyan (Dark Mode) |
| `trd.cyanAccessible` | `#0891b2` | Referência AA em fundos claros (tokens Light usam `#0E7490` / `#0B5F78`) |

### 2.2 Tabela Semântica Light vs. Dark

| Token CSS | Light (`[data-theme="light"]`) | Dark (`[data-theme="dark"]` / `.dark`) | Papel |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F8FAFC` | `#0b0f19` | Fundo da página |
| `--bg-surface` | `#FFFFFF` | `#111827` | Superfície opaca de fallback |
| `--bg-elevated` | `rgba(255, 255, 255, 0.48)` | `rgba(17, 24, 39, 0.44)` | Camada elevada |
| `--ink-primary` | `#0F172A` | `#F8FAFC` | Títulos, labels, destaque |
| `--ink-secondary` | `#334155` | `#CBD5E1` | Corpo de texto |
| `--ink-muted` | `#475569` | `#94A3B8` | Metadados, legendas, placeholders |
| `--accent-cyan` | `#0E7490` | `#06B6D4` | CTA primário, bordas ativas |
| `--accent-cyan-strong` | `#0B5F78` | `#22D3EE` | Hover de CTA, focus ring |
| `--accent-cyan-soft` | `rgba(6, 182, 212, 0.14)` | `rgba(6, 182, 212, 0.18)` | Badges e highlights sutis |
| `--accent-cyan-border` | `rgba(14, 116, 144, 0.38)` | `rgba(34, 211, 238, 0.50)` | Borda ativa/hover |
| `--accent-ink` | `#FFFFFF` | `#0b0f19` | Texto sobre `--accent-cyan` |
| `--status-emerald` | `#059669` | `#34D399` | Sucesso, online, confirmação |
| `--status-amber` | `#B45309` | `#FBBF24` | Alerta, P2 Alto |
| `--status-red` | `#DC2626` | `#F87171` | Erro, crítico, P1 Crítico |
| `--lg-glass` | `rgba(255, 255, 255, 0.36)` | `rgba(15, 23, 42, 0.34)` | Base de `.glass-card` / `.glass-panel` |
| `--lg-glass-elevated` | `rgba(255, 255, 255, 0.48)` | `rgba(17, 24, 39, 0.42)` | Base de `.glass-panel-strong` |
| `--lg-glass-chrome` | `rgba(255, 255, 255, 0.40)` | `rgba(11, 15, 25, 0.38)` | Base de `.glass-navbar` |
| `--lg-edge` | `rgba(14, 116, 144, 0.20)` | `rgba(255, 255, 255, 0.20)` | Fio óptico externo do rim |
| `--lg-rim-shine` | `0.96` | `0.78` | Intensidade do brilho especular 135° |
| `--glass-subcard-bg` | `rgba(255, 255, 255, 0.52)` | `rgba(17, 24, 39, 0.42)` | Cápsulas internas sem `backdrop-filter` |
| `--glass-inset-surface` | `rgba(255, 255, 255, 0.50)` | `rgba(11, 15, 25, 0.46)` | Áreas recuadas (code/briefing/diagrama) |
| `--glass-border` | `rgba(255, 255, 255, 0.92)` | `rgba(255, 255, 255, 0.22)` | Borda principal de vidro |
| `--glass-outline` | `rgba(15, 23, 42, 0.11)` | `rgba(51, 65, 85, 0.68)` | Divisores internos (`border-t`, tabelas) |

### 2.3 Atmosfera Cromática Fixa (`.trd-ambient-backdrop`)

Para que o `backdrop-filter: blur(...) saturate(...)` refrate luz real e não pareça um fundo cinza chapado, o layout raiz mantém uma camada fixa `pointer-events: none; z-index: 0` com 4 pools radiais de luz:

```css
.trd-ambient-backdrop {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: var(--ambient-layer);
}
```

- **Dark Mode**: 3 pools em Neural/Electric Cyan (`rgba(6, 182, 212, 0.22–0.30)` e `rgba(34, 211, 238, 0.24)`) + 1 pool sutil Emerald (`rgba(52, 211, 153, 0.14)`).
- **Light Mode**: pools mais suaves em ciano (`0.18–0.26`) e esmeralda (`0.14`) sobre `#F8FAFC`.
- **Mobile (`< 768px`)**: simplificado para 1 único pool radial no topo (`100vw 42vh at 50% 0%`) para economizar fill-rate.

---

## 3. Tipografia e Escala

### 3.1 Fontes Self-Hosted (Zero dependência externa)

- **Primária (`font-sans`)**: `"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif` (Variable Font `400 800`, `font-display: swap`, preloaded `inter-var-latin.woff2`).
- **Técnica/Numérica (`font-mono` / `.metric-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` (pesos `400`, `500`, `600`, `700`, preloaded `JetBrainsMono-600.ttf`).

### 3.2 Regras Tipográficas

- **Títulos (`h1`–`h4`)**: `color: var(--ink-primary)`, `font-weight: 700`, `letter-spacing: -0.028em`, `line-height: 1.14`.
  - Hero `h1`: `2.15rem` (mobile) → `2.85rem` (`sm`) → `3.15rem` (`lg`), `tracking-[-0.03em]`.
  - Seções `h2`: `text-2xl sm:text-4xl font-bold`.
- **Corpo (`body`)**: `1rem (16px)`, `line-height: 1.65`, `color: var(--ink-secondary)`, `text-rendering: optimizeLegibility`, `-webkit-font-smoothing: antialiased`.
- **Métricas, SLAs, contadores, códigos e CNPJ (`.metric-mono`)**: sempre usar `font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1;` para evitar salto horizontal durante animações (como `<trd-odometer />`).

---

## 4. Arquitetura Óptica iOS 26 Liquid Glass

Implementada em `src/app/core/liquid-glass/` (`TrdLiquidGlassDirective`, `LiquidGlassEngineService`, `liquid-glass-optics.ts`) + `src/styles.scss`.

### 4.1 Hierarquia de Superfícies

| Tipo / Classe | `trdLiquidGlass` | `backdrop-filter` (Desktop) | Quando usar |
| :--- | :--- | :--- | :--- |
| **Navbar / Drawer** (`.glass-navbar`) | `"chrome"` | `blur(18px) url(#bezel) saturate(210%)` (Blink) / `blur(22px) saturate(220%)` | Barra fixa de navegação e drawers flutuantes |
| **Painel Destaque Fixo** (`.glass-panel-strong`) | `"overlay"` | `blur(18px) url(#bezel) saturate(210%)` (Blink) | Máximo de **3** superfícies simultâneas com refração SVG (`MAX_ACTIVE_BLINK_FILTERS = 3`). Usar apenas em painéis de destaque de altura estável (ex.: Hero Console, CTA final) |
| **Card / Painel Interativo** (`.glass-card`, `.glass-panel`, `.glass-panel-strong`) | `"card"` | `blur(22px–26px) saturate(220%–230%)` + `--lg-rim` + `--lg-sheen` | Cards de conteúdo, Bento grids, FAQ, tabelas e **formulários/simuladores grandes com altura dinâmica** |
| **Cápsula Interna** (`.glass-subcard`, `.glass-inset-surface`) | *(nenhum)* | `none` (proibido aninhar `backdrop-filter`) | Sub-blocos dentro de um painel de vidro |

### 4.2 Física dos Brilhos e Cantos

- **Rim especular calibrado (`computeRimMap`)**:
  - `RIM_WIDTH = 1.85px`, `EDGE_WIDTH = 0.72px`.
  - Projeção normal diagonal a `135°`: brilho branco puro mais forte no canto superior-esquerdo + contra-reflexo de Fresnel no canto inferior-direito com tint `rgb(196, 248, 255)` no Dark Mode e branco puro no Light Mode.
  - Suporte automático a `corner-shape: squircle` (expoente superelipse `4.265`) quando suportado pelo browser.
- **Refração de borda Blink (`GLASS_BEZEL_OPTIONS`)**:
  - `strength: 2.45`, `dispersion: 0.78`, `depth: 0.32`, `maxDepth: 38`, mapa de deslocamento em escala de cinza separado em X/Y (imune ao bug Display P3 do Chrome).
- **Bisel interno de 4 camadas (`--glass-specular`)**: combina 2 fios internos direcionais (`1px 1.5px` branco no topo-esquerdo + `-1px -1px` ciano no canto inferior-direito) e 2 brilhos difusos internos superior/inferior.

### 4.3 Guardrails Obrigatórios de Performance

1. **Zero vidro-sobre-vidro**: qualquer `.glass-card`, `.glass-chip`, `.glass-input` ou `.btn-glass-pill` dentro de `.glass-panel`, `.glass-panel-strong`, `.glass-card` ou `.glass-footer` recebe `backdrop-filter: none !important` (já enforçado em `styles.scss`).
2. **Contenção Mobile TBDR (`< 768px`)**:
   - No máximo 2 superfícies flutuantes com `backdrop-filter` (`glass-navbar` e `mobile-glass-drawer`).
   - Cards e painéis de conteúdo usam `0% backdrop-filter` e aplicam gradiente `border-box` diagonal `135°` (brilho branco no topo-esquerdo + Electric Cyan no canto inferior-direito) para manter a identidade com 60fps constantes.
3. **Painéis grandes e formulários interativos usam `"card"`, nunca `"overlay"`**: evita recomposição de `<feDisplacementMap>` em cada tecla/hover e evita alocação de mapas de refração ao redimensionar.
4. **Otimizações do motor (`liquid-glass-optics.ts` / `liquid-glass-engine.service.ts`)**:
   - `computeRimMap` pula matematicamente ~96% dos pixels internos (calcula apenas a faixa da borda e cantos).
   - `paintCalibratedRim` faz short-circuit O(1) via `data-lg-rim-key` e limita densidade para `1x` em superfícies com área `> 250.000 px²`.
   - `refitSurface(element)` recalcula apenas o elemento redimensionado (com debounce de `180ms` + `rAF`), sem disparar `syncAllSurfaces()` global.

---

## 5. Catálogo de Componentes Base

### 5.1 Botões (Regra Estrita: 1 Linha + Touch Target >= 46px)

Todos os botões e links de navegação usam **`white-space: nowrap`** e textos enxutos (2 a 3 palavras) para nunca quebrar linha em mobile (`360px`) ou desktop (`1024px+`).

- **`.btn-primary-pill`**: cápsula `9999px`, `min-height: 46px`, fundo `--accent-cyan` com domo luminoso superior (`inset 0 1.5px 1px rgba(255,255,255,0.65)`) e volume inferior; hover eleva `-1px` com `--accent-cyan-glow`; active `scale(0.975)`.
- **`.btn-glass-pill`**: cápsula `9999px`, `min-height: 46px`, `--lg-glass` + `--lg-sheen-strong` + `--glass-specular`; hover acende borda `--accent-cyan-border`.
- **`.glass-icon-btn`**: botão circular de lente flutuante (toggle de tema, menu mobile, ações de ícone), mínimo `44×44px`.
- **`.glass-chrome-pill`**: selo de status na navbar (ex.: indicador de disponibilidade com `.status-beacon-green`).

### 5.2 Controles e Entrada de Dados

- **Segmented Control (`.segmented-track` + `.segmented-btn`)**: estilo iOS 26 sem `backdrop-filter` aninhado; `min-height: 44px`, estado ativo com `.is-active` ou `[aria-selected="true"]` recebendo `--lg-glass-elevated` + `--accent-cyan-border`.
- **Inputs (`.glass-input`)**: `min-height: 46px`, `rounded-2xl`, foco com anel suave `0 0 0 3px rgba(34, 211, 238, 0.22)`.
- **Cards Selecionáveis (`.interactive-card`)**: elevação `-2px` no hover, `scale(0.975)` no active, destaque com `--accent-cyan-strong` quando `[aria-pressed="true"]` ou `.is-selected`.
- **Tabelas Executivas (`.trd-table`)**: zebra striping (`--table-zebra`), hover por linha (`--table-hover`), valores numéricos em `.metric-mono` e container `overflow-x-auto`.
- **Accordion WAI-ARIA (`.accordion-wrapper` / `.accordion-inner`)**: transição nativa via CSS Grid `grid-template-rows: 0fr -> 1fr` (zero `scrollHeight` em JS), combinada com `aria-expanded`, `aria-controls`, `aria-hidden` e `inert` no painel fechado.

### 5.3 Raios de Borda e Grid

- **Container principal**: `max-w-[1240px] mx-auto px-5 sm:px-8`.
- **Espaçamento vertical de seções**: `py-16 sm:py-20` (seções secundárias `py-12 sm:py-16`).
- **Raios padrão**:
  - Cards e painéis: `rounded-[22px]` (`rounded-glass`) / `rounded-[26px]` (`rounded-glass-lg`) — no mobile `< 768px`, `20px`.
  - Subcards e inputs: `rounded-2xl` (`16px`).
  - Botões, chips e badges: `rounded-full` (`9999px`).

---

## 6. Sistema de Motion e Microinterações

### 6.1 Curva Canônica

```css
--ios-spring: cubic-bezier(0.22, 1, 0.36, 1);
```

### 6.2 Primitivas Reutilizáveis (`src/app/core/motion/`)

| Primitiva | Seletor | Comportamento |
| :--- | :--- | :--- |
| **Press Motion** | `[trdPressMotion]` | Física tátil (`scale(0.975)` em `130ms var(--ios-spring)`), `touch-action: manipulation`, sem flash cinza no toque |
| **Magnetic** | `[trdMagnetic]` | Atração sutil ao cursor em CTAs primários desktop (`--mag-x`, `--mag-y`), desativada em touch/reduced-motion |
| **Spotlight Card** | `[trdSpotlightCard]` | Halo radial de luz acompanhando o ponteiro em cards desktop |
| **Odometer** | `<trd-odometer value="..." />` | Contagem animada em `.metric-mono` (`tabular-nums`) para KPIs e SLAs |

### 6.3 Regras de Movimento

- **Scroll Reveal**: ativo apenas em desktop (`>= 768px`) via `IntersectionObserver` com sweep fallback no scroll. Em mobile (`< 768px`), 100% dos elementos são visíveis no primeiro frame (`CLS = 0`).
- **Troca de Tema**: `ThemeService.setTheme()` usa `document.startViewTransition(...)` quando disponível e respeita `prefers-reduced-motion: reduce`.

---

## 7. Acessibilidade e Qualidade (WCAG AA)

1. **Contraste mínimo AA**: todos os textos primários, secundários, badges e acentos (incluindo `#0E7490` no Light Mode e `#06B6D4`/`#22D3EE` no Dark Mode) atendem contraste AA sobre superfícies translúcidas.
2. **Navegação por teclado**: `.skip-link` para conteúdo principal e `:focus-visible` com duplo anel (`2px var(--bg-canvas)` + `4px var(--accent-cyan-strong)`).
3. **Preferências do sistema**:
   - `@media (prefers-reduced-motion: reduce)`: desativa animações, transições elásticas e scroll suave.
   - `@media (prefers-reduced-transparency: reduce)` e `(prefers-contrast: more)`: `LiquidGlassEngineService` alterna superfícies para `data-lg-engine="reduced"` (modo opaco de alto contraste).
4. **Safe areas**: `viewport-fit=cover` + `padding-left/right: env(safe-area-inset-*, 0px)` no `body`.

---

## 8. Checklist de Adoção em Novos Sistemas TRD

Ao iniciar um novo sistema (CRM, ERP, portal de clientes, painel interno) que deva seguir o padrão TRD:

- [ ] **Fontes**: copiar `public/fonts/inter-var-*.woff2` e `JetBrainsMono-*.ttf` e fazer preload no `index.html`.
- [ ] **Script anti-FOUC**: incluir o IIFE de leitura de `localStorage['trd-theme']` (padrão `dark`, `theme-color` `#0b0f19` / `#F8FAFC`) no `<head>`.
- [ ] **Tailwind**: importar `darkMode: ['class', '[data-theme="dark"]']`, fontes, cores `trd.*` / semânticas, raios `glass`/`glass-lg` e curva `ios-spring` de [tailwind.config.js](../tailwind.config.js).
- [ ] **Tokens e Componentes CSS**: importar a camada de tokens `:root` / `[data-theme="dark"]`, `.trd-ambient-backdrop`, superfícies `.glass-*`, botões `.btn-*-pill`, `.segmented-*`, `.trd-table` e media queries mobile/a11y de [src/styles.scss](../src/styles.scss).
- [ ] **Motor Liquid Glass & Motion** (em projetos Angular): copiar `src/app/core/liquid-glass/`, `src/app/core/motion/` e `src/app/core/theme.service.ts`.
- [ ] **Marca**: reutilizar `TrdLogoComponent` (`src/app/shared/trd-logo.component.ts`) e `WhatsAppIconComponent` (`src/app/shared/whatsapp-icon.component.ts`).
- [ ] **Auditoria antes do deploy**: validar Light/Dark, Desktop (`1440px`) e Mobile (`390px`), confirmar `0` quebra de linha em botões e `0` `backdrop-filter` aninhado.
