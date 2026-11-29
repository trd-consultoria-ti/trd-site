# TRD Design System — Especificação Completa de Identidade Visual & iOS 26 Liquid Glass

> **Documento canônico e 100% autocontido** extraído diretamente do código em produção do `trd-site` (Angular 19 + Tailwind CSS 3).
> Projetado para que **qualquer outro sistema, portal, CRM, ERP, dashboard ou aplicativo da TRD Consultoria** — em Angular, React, Next.js, Vue ou HTML/CSS puro — consiga reproduzir com **fidelidade absoluta** a mesma identidade visual, óptica iOS 26 Liquid Glass, física de motion, tipografia, acessibilidade e performance.

---

## Sumário

1. [Identidade Visual e Princípios](#1-identidade-visual-e-princípios)
2. [Setup Zero-to-One (Fontes, Anti-FOUC, Tailwind e ThemeService)](#2-setup-zero-to-one-fontes-anti-fouc-tailwind-e-themeservice)
3. [Paleta de Cores e Tokens CSS Completos (Light + Dark)](#3-paleta-de-cores-e-tokens-css-completos-light--dark)
4. [Marca TRD e Iconografia](#4-marca-trd-e-iconografia)
5. [Tipografia, Escala e Ritmo Espacial](#5-tipografia-escala-e-ritmo-espacial)
6. [Arquitetura Óptica iOS 26 Liquid Glass](#6-arquitetura-óptica-ios-26-liquid-glass)
7. [Catálogo Completo de Componentes UI (CSS + Anatomia)](#7-catálogo-completo-de-componentes-ui-css--anatomia)
8. [Estados Obrigatórios de Interface (Loading, Empty, Error, Feedback)](#8-estados-obrigatórios-de-interface-loading-empty-error-feedback)
9. [Sistema de Motion e Física Tátil (100% Composite-Only GPU)](#9-sistema-de-motion-e-física-tátil-100-composite-only-gpu)
10. [Adaptação para Sistemas Corporativos (CRM, ERP, Dashboards, Portais)](#10-adaptação-para-sistemas-corporativos-crm-erp-dashboards-portais)
11. [Acessibilidade e Overrides Obrigatórios (WCAG AA/AAA)](#11-acessibilidade-e-overrides-obrigatórios-wcag-aaaaa)
12. [Checklist de Conformidade antes do Deploy](#12-checklist-de-conformidade-antes-do-deploy)

---

## 1. Identidade Visual e Princípios

1. **Dark-First Corporativo com Paridade Light**: o tema padrão é **Dark (`#0b0f19` — Obsidian Navy)** com suporte integral a **Light (`#F8FAFC`)**, persistido em `localStorage['trd-theme']` e alternável sem flash inicial (FOUC = 0) via script síncrono no `<head>` + `View Transitions API`.
2. **Estética iOS 26 Liquid Glass na Paleta TRD**: superfícies translúcidas com brilho especular duplo assimétrico a `135°` (catchlight branco puro no canto superior-esquerdo + contra-reflexo de Fresnel em Ice/Electric Cyan no canto inferior-direito), lente convexa (`--lg-sheen` / `--lg-sheen-strong`) e bisel interno de 4 camadas (`--glass-specular`).
3. **Hierarquia Executiva**: alto contraste tipográfico (WCAG AA), números técnicos em fonte monoespaçada tabular (`JetBrains Mono`), botões curtos sempre em **linha única (`white-space: nowrap`)** e áreas de toque generosas (`>= 44px–46px`).
4. **Performance como Parte do Design**:
   - **Zero vidro-sobre-vidro** (`backdrop-filter` aninhado proibido em 100% dos viewports).
   - **Contenção Mobile TBDR (`< 768px`)**: no máximo 2 superfícies flutuantes com `backdrop-filter`; cards de conteúdo usam gradiente `border-box` diagonal `135°` a 60fps constantes.
   - **CLS = 0**: layout reservado para skeletons/carregamento e elementos mobile 100% visíveis no primeiro frame.

---

## 2. Setup Zero-to-One (Fontes, Anti-FOUC, Tailwind e ThemeService)

### 2.1 `<head>` — Preload de Fontes + Script Síncrono Anti-FOUC

Inclua no `<head>` do `index.html` (antes de qualquer bundle JS):

```html
<!doctype html>
<html lang="pt-BR" data-theme="dark" class="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#0b0f19">

  <!-- Self-hosted fonts preload (zero chamada externa ao Google Fonts) -->
  <link rel="preload" href="/fonts/inter-var-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/JetBrainsMono-600.ttf" as="font" type="font/ttf" crossorigin>

  <!-- Anti-FOUC: aplica tema salvo antes do primeiro paint -->
  <script>
    (function () {
      try {
        var saved = localStorage.getItem('trd-theme');
        var theme = saved === 'dark' || saved === 'light' ? saved : 'dark';
        var root = document.documentElement;
        root.setAttribute('data-theme', theme);
        root.classList.toggle('dark', theme === 'dark');
        root.style.colorScheme = theme;
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
          meta.setAttribute('content', theme === 'dark' ? '#0b0f19' : '#F8FAFC');
        }
      } catch (e) {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.documentElement.classList.add('dark');
      }
    })();
  </script>
</head>
```

### 2.2 `@font-face` (Self-Hosted)

Arquivos necessários em `public/fonts/`:
- `inter-var-latin.woff2` e `inter-var-latin-ext.woff2` (Variable Font `400 800`)
- `JetBrainsMono-400.ttf`, `JetBrainsMono-500.ttf`, `JetBrainsMono-600.ttf`, `JetBrainsMono-700.ttf`

```css
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 400 800;
  font-display: swap;
  src: url('/fonts/inter-var-latin-ext.woff2') format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF,
    U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020,
    U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 400 800;
  font-display: swap;
  src: url('/fonts/inter-var-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA,
    U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191,
    U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('/fonts/JetBrainsMono-400.ttf') format('truetype');
}
@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url('/fonts/JetBrainsMono-500.ttf') format('truetype');
}
@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url('/fonts/JetBrainsMono-600.ttf') format('truetype');
}
@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url('/fonts/JetBrainsMono-700.ttf') format('truetype');
}
```

### 2.3 `tailwind.config.js` Canônico

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./src/**/*.{html,ts,tsx,jsx,vue,scss}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Inter"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      colors: {
        trd: {
          obsidian: '#0b0f19',
          slate: '#111827',
          border: '#1e293b',
          cyan: '#06b6d4',
          electric: '#22d3ee',
          cyanAccessible: '#0891b2',
        },
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        elevated: 'var(--bg-elevated)',
        ink: 'var(--ink-primary)',
        secondary: 'var(--ink-secondary)',
        muted: 'var(--ink-muted)',
        accent: {
          DEFAULT: 'var(--accent-cyan)',
          strong: 'var(--accent-cyan-strong)',
          soft: 'var(--accent-cyan-soft)',
          ink: 'var(--accent-ink)',
        },
        hairline: 'var(--glass-border)',
      },
      borderRadius: {
        glass: '22px',
        'glass-lg': '26px',
      },
      transitionTimingFunction: {
        'ios-spring': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
```

### 2.4 Contrato de Troca de Tema (`ThemeService`)

- Chave única de persistência: `localStorage.getItem('trd-theme')` (`'dark' | 'light'`, fallback `'dark'`).
- Atributos sincronizados simultaneamente no `<html>`: `data-theme="dark|light"`, classe `.dark`, `style.colorScheme`, e `<meta name="theme-color">` (`#0b0f19` no dark, `#F8FAFC` no light).
- Transição suave via `document.startViewTransition(...)` quando suportada e `prefers-reduced-motion` não estiver ativo (`240ms var(--ios-spring)`).
- Atalho global recomendado em sistemas TRD: **`Alt + T`** alterna Light/Dark.

---

## 3. Paleta de Cores e Tokens CSS Completos (Light + Dark)

### 3.1 Tabela de Referência Rápida

| Categoria | Token CSS | Light Mode | Dark Mode | Uso |
| :--- | :--- | :--- | :--- | :--- |
| **Canvas** | `--bg-canvas` | `#F8FAFC` | `#0b0f19` | Fundo global da aplicação |
| **Surface** | `--bg-surface` | `#FFFFFF` | `#111827` | Fallback opaco / alto contraste |
| **Elevated** | `--bg-elevated` | `rgba(255, 255, 255, 0.48)` | `rgba(17, 24, 39, 0.44)` | Elementos elevados / SVG nodes |
| **Ink Primary** | `--ink-primary` | `#0F172A` | `#F8FAFC` | Títulos, labels, texto principal |
| **Ink Secondary** | `--ink-secondary` | `#334155` | `#CBD5E1` | Parágrafos, corpo de texto |
| **Ink Muted** | `--ink-muted` | `#475569` | `#94A3B8` | Metadados, placeholders, legendas |
| **Accent** | `--accent-cyan` | `#0E7490` | `#06B6D4` | CTA primário, ícones de destaque |
| **Accent Strong** | `--accent-cyan-strong` | `#0B5F78` | `#22D3EE` | Hover CTA, focus ring, seleção |
| **Accent Soft** | `--accent-cyan-soft` | `rgba(6, 182, 212, 0.14)` | `rgba(6, 182, 212, 0.18)` | Badges, destaque sutil |
| **Accent Border** | `--accent-cyan-border` | `rgba(14, 116, 144, 0.38)` | `rgba(34, 211, 238, 0.50)` | Borda hover/ativa |
| **Accent Ink** | `--accent-ink` | `#FFFFFF` | `#0b0f19` | Texto sobre `--accent-cyan` |
| **Success** | `--status-emerald` | `#059669` | `#34D399` | Online, sucesso, SLA P4 |
| **Warning** | `--status-amber` | `#B45309` | `#FBBF24` | Alerta, atenção, SLA P2 |
| **Danger** | `--status-red` | `#DC2626` | `#F87171` | Erro, crítico, SLA P1 |
| **Glass Base** | `--lg-glass` | `rgba(255, 255, 255, 0.36)` | `rgba(15, 23, 42, 0.34)` | `.glass-card`, `.glass-panel` |
| **Glass Strong** | `--lg-glass-elevated` | `rgba(255, 255, 255, 0.48)` | `rgba(17, 24, 39, 0.42)` | `.glass-panel-strong` |
| **Glass Chrome** | `--lg-glass-chrome` | `rgba(255, 255, 255, 0.40)` | `rgba(11, 15, 25, 0.38)` | `.glass-navbar`, `.glass-footer` |
| **Rim Edge** | `--lg-edge` | `rgba(14, 116, 144, 0.20)` | `rgba(255, 255, 255, 0.20)` | Fio óptico externo do rim |
| **Rim Shine** | `--lg-rim-shine` | `0.96` | `0.78` | Intensidade do brilho 135° |

### 3.2 Blocos CSS Prontos para Copiar (`:root` + `[data-theme="dark"]`)

```css
:root,
[data-theme="light"] {
  --bg-canvas: #F8FAFC;
  --bg-surface: #FFFFFF;
  --bg-elevated: rgba(255, 255, 255, 0.48);

  /* iOS 26 Liquid Glass Optical Tokens — Light Mode */
  --lg-glass: rgba(255, 255, 255, 0.36);
  --lg-glass-elevated: rgba(255, 255, 255, 0.48);
  --lg-glass-chrome: rgba(255, 255, 255, 0.4);
  --lg-edge: rgba(14, 116, 144, 0.2);
  --lg-rim-shine: 0.96;
  --lg-sheen: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.82) 0%,
    rgba(255, 255, 255, 0.16) 34%,
    rgba(6, 182, 212, 0.045) 68%,
    rgba(255, 255, 255, 0.54) 100%
  );
  --lg-sheen-strong: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.92) 0%,
    rgba(255, 255, 255, 0.22) 36%,
    rgba(6, 182, 212, 0.06) 68%,
    rgba(255, 255, 255, 0.64) 100%
  );
  --lg-shadow:
    0 20px 44px -16px rgba(15, 23, 42, 0.16),
    0 6px 18px -6px rgba(8, 145, 178, 0.12),
    0 0 0 1px rgba(14, 116, 144, 0.14),
    inset 1.5px 1.5px 1px 0 rgba(255, 255, 255, 1),
    inset -1px -1.5px 1.5px 0 rgba(14, 116, 144, 0.12),
    inset 0 10px 24px -10px rgba(255, 255, 255, 0.82);

  --glass-bg: var(--lg-glass);
  --glass-bg-strong: var(--lg-glass-elevated);
  --glass-nav-bg: var(--lg-glass-chrome);
  --glass-subcard-bg: rgba(255, 255, 255, 0.52);
  --glass-inset-surface: rgba(255, 255, 255, 0.5);
  --glass-input-bg: rgba(255, 255, 255, 0.52);
  --glass-border: rgba(255, 255, 255, 0.92);
  --glass-outline: rgba(15, 23, 42, 0.11);
  --glass-specular:
    inset 1.5px 1.5px 1px 0 rgba(255, 255, 255, 1),
    inset -1px -1.5px 1.5px 0 rgba(14, 116, 144, 0.12),
    inset 0 12px 26px -10px rgba(255, 255, 255, 0.82),
    inset 0 -10px 22px -12px rgba(14, 116, 144, 0.1);
  --glass-shadow:
    0 22px 48px -16px rgba(15, 23, 42, 0.16),
    0 8px 20px -6px rgba(8, 145, 178, 0.11),
    0 0 0 1px rgba(14, 116, 144, 0.14);
  --glass-shadow-subtle:
    0 12px 28px -12px rgba(15, 23, 42, 0.13),
    0 0 0 1px rgba(14, 116, 144, 0.13);

  --ink-primary: #0F172A;
  --ink-secondary: #334155;
  --ink-muted: #475569;

  --trd-logo-primary: #080D1A;
  --trd-logo-subtitle: #334155;

  --accent-cyan: #0E7490;
  --accent-cyan-strong: #0B5F78;
  --accent-cyan-soft: rgba(6, 182, 212, 0.14);
  --accent-cyan-border: rgba(14, 116, 144, 0.38);
  --accent-cyan-glow: 0 14px 30px -8px rgba(6, 182, 212, 0.48);
  --accent-ink: #FFFFFF;

  --status-emerald: #059669;
  --status-emerald-soft: rgba(5, 150, 105, 0.13);
  --status-amber: #B45309;
  --status-amber-soft: rgba(180, 83, 9, 0.13);
  --status-red: #DC2626;
  --status-red-soft: rgba(220, 38, 38, 0.12);

  --table-zebra: rgba(15, 23, 42, 0.03);
  --table-hover: rgba(6, 182, 212, 0.08);

  --skeleton-base: rgba(15, 23, 42, 0.08);
  --skeleton-highlight: rgba(255, 255, 255, 0.72);

  --ios-spring: cubic-bezier(0.22, 1, 0.36, 1);

  --ambient-layer:
    radial-gradient(680px 480px at 8% 10%, rgba(6, 182, 212, 0.26), transparent 66%),
    radial-gradient(620px 460px at 84% 18%, rgba(34, 211, 238, 0.24), transparent 64%),
    radial-gradient(660px 500px at 78% 58%, rgba(8, 145, 178, 0.18), transparent 68%),
    radial-gradient(560px 440px at 16% 82%, rgba(5, 150, 105, 0.14), transparent 70%);

  color-scheme: light;
}

[data-theme="dark"],
.dark {
  --bg-canvas: #0b0f19;
  --bg-surface: #111827;
  --bg-elevated: rgba(17, 24, 39, 0.44);

  /* iOS 26 Liquid Glass Optical Tokens — Dark Mode (Obsidian Navy + Neural/Electric Cyan) */
  --lg-glass: rgba(15, 23, 42, 0.34);
  --lg-glass-elevated: rgba(17, 24, 39, 0.42);
  --lg-glass-chrome: rgba(11, 15, 25, 0.38);
  --lg-edge: rgba(255, 255, 255, 0.2);
  --lg-rim-shine: 0.78;
  --lg-sheen: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.13) 0%,
    rgba(255, 255, 255, 0.035) 28%,
    rgba(6, 182, 212, 0.015) 62%,
    rgba(34, 211, 238, 0.075) 100%
  );
  --lg-sheen-strong: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.17) 0%,
    rgba(255, 255, 255, 0.045) 30%,
    rgba(6, 182, 212, 0.025) 62%,
    rgba(34, 211, 238, 0.1) 100%
  );
  --lg-shadow:
    0 24px 52px -16px rgba(0, 0, 0, 0.84),
    0 8px 26px -10px rgba(6, 182, 212, 0.18),
    inset 1px 1.5px 1px 0 rgba(255, 255, 255, 0.48),
    inset -1px -1px 1px 0 rgba(34, 211, 238, 0.24),
    inset 0 10px 26px -12px rgba(255, 255, 255, 0.1);

  --glass-bg: var(--lg-glass);
  --glass-bg-strong: var(--lg-glass-elevated);
  --glass-nav-bg: var(--lg-glass-chrome);
  --glass-subcard-bg: rgba(17, 24, 39, 0.42);
  --glass-inset-surface: rgba(11, 15, 25, 0.46);
  --glass-input-bg: rgba(15, 23, 42, 0.46);
  --glass-border: rgba(255, 255, 255, 0.22);
  --glass-outline: rgba(51, 65, 85, 0.68);
  --glass-specular:
    inset 1px 1.5px 1px 0 rgba(255, 255, 255, 0.44),
    inset -1px -1px 1px 0 rgba(34, 211, 238, 0.22),
    inset 0 10px 26px -12px rgba(255, 255, 255, 0.1),
    inset 0 -12px 26px -14px rgba(6, 182, 212, 0.12);
  --glass-shadow:
    0 24px 52px -16px rgba(0, 0, 0, 0.85),
    0 6px 22px -6px rgba(6, 182, 212, 0.15),
    0 0 0 1px rgba(148, 163, 184, 0.14);
  --glass-shadow-subtle:
    0 12px 30px -14px rgba(0, 0, 0, 0.72),
    0 0 0 1px rgba(148, 163, 184, 0.12);

  --ink-primary: #F8FAFC;
  --ink-secondary: #CBD5E1;
  --ink-muted: #94A3B8;

  --trd-logo-primary: #F8FAFC;
  --trd-logo-subtitle: #CBD5E1;

  --accent-cyan: #06B6D4;
  --accent-cyan-strong: #22D3EE;
  --accent-cyan-soft: rgba(6, 182, 212, 0.18);
  --accent-cyan-border: rgba(34, 211, 238, 0.5);
  --accent-cyan-glow: 0 0 30px -4px rgba(34, 211, 238, 0.56), 0 12px 26px -8px rgba(6, 182, 212, 0.52);
  --accent-ink: #0b0f19;

  --status-emerald: #34D399;
  --status-emerald-soft: rgba(52, 211, 153, 0.16);
  --status-amber: #FBBF24;
  --status-amber-soft: rgba(251, 191, 36, 0.16);
  --status-red: #F87171;
  --status-red-soft: rgba(248, 113, 113, 0.16);

  --table-zebra: rgba(255, 255, 255, 0.035);
  --table-hover: rgba(34, 211, 238, 0.09);

  --skeleton-base: rgba(30, 41, 59, 0.55);
  --skeleton-highlight: rgba(51, 65, 85, 0.65);

  --ios-spring: cubic-bezier(0.22, 1, 0.36, 1);

  --ambient-layer:
    radial-gradient(720px 520px at 8% 10%, rgba(6, 182, 212, 0.3), transparent 64%),
    radial-gradient(660px 520px at 78% 22%, rgba(34, 211, 238, 0.24), transparent 62%),
    radial-gradient(700px 520px at 80% 62%, rgba(6, 182, 212, 0.22), transparent 66%),
    radial-gradient(600px 460px at 16% 84%, rgba(52, 211, 153, 0.14), transparent 68%);

  color-scheme: dark;
}
```

### 3.3 Atmosfera Cromática Fixa (Obrigatória no Root Layout)

Coloque `<div class="trd-ambient-backdrop" aria-hidden="true"></div>` como primeiro filho do shell da aplicação, com conteúdo principal em `position: relative; z-index: 1`:

```css
.trd-ambient-backdrop {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: var(--ambient-layer);
}
```

---

## 4. Marca TRD e Iconografia

### 4.1 Símbolo Oficial TRD (Cubo Isométrico Hexagonal SVG)

- Proporção exata: `viewBox="0 0 200 231"` (`height = Math.round(size * 231 / 200)`).
- Sempre usar **`maskId` único por instância** (ex.: `trd-ks-mask-1`, `trd-ks-mask-2`) para evitar conflito quando a marca aparece na Navbar e no Footer/Sidebar simultaneamente.
- Cor dinâmica via `fill="var(--trd-logo-primary)"` (`#080D1A` no Light, `#F8FAFC` no Dark). **Nunca** colocar caixa branca atrás do logo.

```html
<svg width="34" height="39" viewBox="0 0 200 231" role="img" aria-label="Símbolo oficial TRD Consultoria" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <mask id="trd-ks-mask-1">
      <polygon points="100,0 200,57.75 200,173.25 100,231 0,173.25 0,57.75" fill="#ffffff" />
      <path d="M100 115.5V0 M100 115.5L0 173.25 M100 115.5L200 173.25" stroke="#000000" stroke-width="13" fill="none" />
    </mask>
  </defs>
  <g mask="url(#trd-ks-mask-1)" fill="var(--trd-logo-primary)">
    <polygon points="100,115.5 0,173.25 0,57.75 100,0" />
    <polygon points="100,115.5 200,173.25 200,57.75 100,0" />
    <polygon points="100,115.5 0,173.25 100,231 200,173.25" />
  </g>
</svg>
```

- **Wordmark**:
  - `TRD`: `1.15rem`, `font-weight: 800`, `letter-spacing: -0.02em`, `color: var(--trd-logo-primary)`.
  - `CONSULTORIA & SERVIÇOS DE TI` (ou nome do produto em sistemas derivados): `0.65rem`, `font-weight: 600`, `letter-spacing: 0.04em`, `color: var(--trd-logo-subtitle)`, `white-space: nowrap`.
  - Responsividade: abaixo de `430px` reduz para `1.05rem` / `0.53rem`; abaixo de `374px` (ou em modo `compact`) oculta o subtítulo.

### 4.2 Padrão de Ícones UI e Logos de Terceiros

- **Ícones de Interface**: SVG inline minimalista (estilo Lucide/Feather), `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"` a `"2.4"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, sempre com `aria-hidden="true"` quando decorativos.
- **Ícone de WhatsApp**: usar o componente dedicado `<trd-whatsapp-icon [size]="18" />` (glifo oficial preenchido).
- **Logos de clientes/parceiros em Dark Mode (proibido fundo branco sólido)**:

```css
.client-logo-slot { background: transparent !important; display: inline-flex; align-items: center; justify-content: center; }
[data-theme="dark"] .logo-mono-invert, .dark .logo-mono-invert { filter: brightness(0) invert(1) opacity(0.94); }
[data-theme="dark"] .logo-optical-invert, .dark .logo-optical-invert { filter: invert(1) hue-rotate(180deg) brightness(1.16) contrast(1.04); }
[data-theme="dark"] .logo-cvm-boost, .dark .logo-cvm-boost { filter: brightness(1.75) saturate(1.15); }
```

---

## 5. Tipografia, Escala e Ritmo Espacial

```css
html {
  scroll-padding-top: 6rem;
  overflow-x: clip;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif;
  font-size: 16px;
}

body {
  margin: 0;
  min-height: 100dvh;
  overflow-x: clip;
  padding-left: env(safe-area-inset-left, 0px);
  padding-right: env(safe-area-inset-right, 0px);
  background-color: var(--bg-canvas);
  color: var(--ink-secondary);
  font-size: 1rem;
  line-height: 1.65;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

::selection {
  background-color: rgba(6, 182, 212, 0.28);
  color: var(--ink-primary);
}

h1, h2, h3, h4 {
  color: var(--ink-primary);
  letter-spacing: -0.028em;
  line-height: 1.14;
  font-weight: 700;
}

.metric-mono {
  font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}
```

### Escala de Layout e Raios

| Elemento | Padrão |
| :--- | :--- |
| Container máximo (site/portal) | `max-w-[1240px] mx-auto px-5 sm:px-8` |
| Container máximo (app/dashboard) | `max-w-[1440px]` ou `w-full` com sidebar fixa `260px` |
| Espaçamento vertical de seção | `py-16 sm:py-20` (secundárias `py-12 sm:py-16`) |
| Raio `.glass-panel-strong` | `26px` (desktop) / `20px` (mobile `< 768px`) |
| Raio `.glass-panel` | `24px` (desktop) / `18px` (mobile) |
| Raio `.glass-card` | `22px` (desktop) / `18px` (mobile) |
| Raio `.glass-subcard` / `.glass-input` | `16px` (`rounded-2xl`) / `14px` (mobile) |
| Raio botões / chips / badges | `9999px` (`rounded-full`) |
| Progressive enhancement | `@supports (corner-shape: squircle)` aplica `corner-shape: squircle;` em `.glass-panel`, `.glass-card`, `.glass-panel-strong`, `.glass-subcard` |

---

## 6. Arquitetura Óptica iOS 26 Liquid Glass

Implementada em `src/app/core/liquid-glass/` (`liquid-glass-optics.ts`, `liquid-glass-engine.service.ts`, `liquid-glass.directive.ts`).

### 6.1 Hierarquia de Camadas (`trdLiquidGlass`)

| Kind | Prioridade | `backdrop-filter` Desktop | Refração SVG Blink (`--lg-filter`) | Quando usar |
| :--- | :---: | :--- | :---: | :--- |
| `"chrome"` | `2` | `blur(22px) saturate(220%)` | Sim (até 3 globais) | Navbar fixa, Topbar, Sidebar flutuante |
| `"overlay"` | `3` | `blur(26px) saturate(230%)` | Sim (até 3 globais) | Painéis de destaque de altura estável (Hero Console, Modais, CTA final) |
| `"card"` | `1` | `blur(22px–26px) saturate(220%–230%)` | Não (usa `--lg-rim` + `--lg-sheen` + `--glass-specular`) | Cards de conteúdo, Bento grids, tabelas, FAQ, **formulários e simuladores grandes/dinâmicos** |
| *(sem diretiva)* | `0` | `none` | Não | `.glass-subcard`, `.glass-inset-surface` (cápsulas internas) |

### 6.2 Parâmetros Matemáticos da Óptica (`liquid-glass-optics.ts`)

- **Rim Especular Direcional (`computeRimMap`)**:
  - `RIM_WIDTH = 1.85` px, `EDGE_WIDTH = 0.72` px.
  - Projeção normal diagonal `135°`: `diag = clamp((nx + ny) * Math.SQRT1_2, -1, 1)`.
  - Intensidade assimétrica: canto superior-esquerdo (`diag <= 0`) com peso `1.0 * absDiag^1.2 + max(0, absDiag - 0.58) * 0.55` em branco puro `(255, 255, 255)`; canto inferior-direito (`diag > 0`) com contra-reflexo de Fresnel `0.72 * absDiag^1.45` em Ice-Cyan `(196, 248, 255)` no Dark Mode e branco puro no Light Mode.
- **Refração de Borda Snell (`GLASS_BEZEL_OPTIONS`, `n = 1.5`)**:
  ```ts
  export const GLASS_BEZEL_OPTIONS = {
    strength: 2.45,
    dispersion: 0.78,
    depth: 0.32,
    maxDepth: 38,
    relative: true,
    bezel: true,
  };
  ```
  - Usa mapas separados em escala de cinza (`across`, `down`, `alphaMask`) com `0.5` alpha ortogonal para imunidade ao bug Display P3 do Chrome.
- **Superelipse nativa**: quando `CSS.supports('corner-shape', 'squircle')` é verdadeiro, usa expoente `4.265`; caso contrário `2`.

### 6.3 CSS Completo das Superfícies de Vidro (Desktop)

> **Importante:** envolver em `@layer components { ... }` quando usar Tailwind para que utilitários (`hidden sm:inline-flex`, `border-*`, `rounded-*`) sempre possam sobrescrever.

```css
@layer components {
  .lg-surface {
    position: relative;
    background-image: var(--lg-rim, none), var(--lg-surface-sheen, var(--lg-sheen));
    background-origin: border-box;
    background-clip: border-box, padding-box;
    background-size: 100% 100%;
    background-repeat: no-repeat;
  }

  .lg-surface[data-lg-rim] {
    border-color: transparent;
  }

  .glass-navbar {
    --lg-surface-sheen: var(--lg-sheen-strong);
    background-color: var(--lg-glass-chrome);
    background-image: var(--lg-rim, none), var(--lg-sheen-strong);
    background-origin: border-box;
    background-clip: border-box, padding-box;
    -webkit-backdrop-filter: blur(22px) saturate(220%);
    backdrop-filter: blur(22px) saturate(220%);
    border: 1px solid var(--glass-border);
    box-shadow: var(--lg-shadow), inset 0 0 0 0.5px var(--lg-edge);
  }

  .glass-panel,
  .glass-card {
    --lg-surface-sheen: var(--lg-sheen);
    background-color: var(--lg-glass);
    background-image: var(--lg-rim, none), var(--lg-sheen);
    background-origin: border-box;
    background-clip: border-box, padding-box;
    -webkit-backdrop-filter: blur(22px) saturate(220%);
    backdrop-filter: blur(22px) saturate(220%);
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-specular), var(--glass-shadow);
    border-radius: 22px;
  }
  .glass-panel { border-radius: 24px; }

  .glass-panel-strong {
    --lg-surface-sheen: var(--lg-sheen-strong);
    background-color: var(--lg-glass-elevated);
    background-image: var(--lg-rim, none), var(--lg-sheen-strong);
    background-origin: border-box;
    background-clip: border-box, padding-box;
    -webkit-backdrop-filter: blur(26px) saturate(230%);
    backdrop-filter: blur(26px) saturate(230%);
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-specular), var(--glass-shadow);
    border-radius: 26px;
  }

  .glass-subcard {
    background-color: rgba(255, 255, 255, 0.56);
    background-image: linear-gradient(135deg, rgba(255, 255, 255, 0.68) 0%, rgba(255, 255, 255, 0.14) 45%, rgba(6, 182, 212, 0.03) 100%);
    border: 1px solid rgba(255, 255, 255, 0.8);
    box-shadow:
      inset 1px 1px 0 rgba(255, 255, 255, 0.96),
      inset -0.75px -0.75px 0 rgba(14, 116, 144, 0.08),
      0 6px 18px -10px rgba(15, 23, 42, 0.1),
      0 0 0 0.5px rgba(15, 23, 42, 0.06);
    border-radius: 16px;
  }

  [data-theme="dark"] .glass-subcard,
  .dark .glass-subcard {
    background-color: rgba(15, 23, 42, 0.48);
    background-image: linear-gradient(135deg, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.015) 42%, rgba(34, 211, 238, 0.045) 100%);
    border-color: rgba(255, 255, 255, 0.13);
    box-shadow:
      inset 1px 1px 0.5px 0 rgba(255, 255, 255, 0.24),
      inset -1px -1px 0.5px 0 rgba(34, 211, 238, 0.14),
      0 8px 20px -10px rgba(0, 0, 0, 0.65);
  }

  /* Proibição universal de cascata vidro-sobre-vidro */
  .glass-panel .glass-card,
  .glass-panel .glass-panel,
  .glass-panel .glass-panel-strong,
  .glass-panel .glass-chip,
  .glass-panel .glass-input,
  .glass-panel .btn-glass-pill,
  .glass-panel-strong .glass-card,
  .glass-panel-strong .glass-panel,
  .glass-panel-strong .glass-chip,
  .glass-panel-strong .glass-input,
  .glass-panel-strong .btn-glass-pill,
  .glass-card .glass-chip,
  .glass-card .glass-input,
  .glass-card .btn-glass-pill,
  .glass-footer .glass-chip {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}

/* Refração SVG ao vivo (Chrome / Edge / Android TWA) — isola WebKit Bug 245510 */
@supports (backdrop-filter: url(#trd-lg-probe)) {
  .lg-surface[data-lg-engine="blink"][data-lg-kind="chrome"],
  .lg-surface[data-lg-engine="blink"][data-lg-kind="overlay"] {
    backdrop-filter: blur(18px) var(--lg-filter, saturate(210%)) saturate(210%);
  }
}
```

### 6.4 Contenção Mobile TBDR (`@media (max-width: 767px)`)

No mobile, `backdrop-filter` fica restrito **exclusivamente** a `.glass-navbar` e `#mobile-glass-drawer`. Todos os cards e painéis de conteúdo usam `backdrop-filter: none !important` e preservam o brilho duplo `135°` em `border-box`:

```css
@media (max-width: 767px) {
  :root, [data-theme="light"] {
    --ambient-layer: radial-gradient(100vw 42vh at 50% 0%, rgba(6, 182, 212, 0.16), transparent 72%);
  }
  [data-theme="dark"], .dark {
    --ambient-layer: radial-gradient(100vw 42vh at 50% 0%, rgba(34, 211, 238, 0.16), transparent 72%);
  }

  .glass-card, .glass-panel, .glass-panel-strong:not(#mobile-glass-drawer),
  .glass-subcard, .glass-chip, .glass-input, .btn-glass-pill, .segmented-track, .glass-footer {
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
  }

  /* Light Mobile Card */
  .glass-card, .glass-panel {
    border-radius: 18px;
    background:
      radial-gradient(120% 90% at 10% 0%, rgba(255, 255, 255, 0.85), transparent 54%) padding-box,
      radial-gradient(110% 85% at 88% 100%, rgba(6, 182, 212, 0.065), transparent 56%) padding-box,
      linear-gradient(180deg, #FFFFFF 0%, #F5F9FD 100%) padding-box,
      linear-gradient(135deg, #FFFFFF 0%, rgba(8, 145, 178, 0.24) 36%, rgba(15, 23, 42, 0.08) 68%, rgba(6, 182, 212, 0.3) 100%) border-box;
    border: 1px solid transparent;
  }

  /* Dark Mobile Card */
  [data-theme="dark"] .glass-card, [data-theme="dark"] .glass-panel,
  .dark .glass-card, .dark .glass-panel {
    background:
      radial-gradient(115% 85% at 8% 0%, rgba(255, 255, 255, 0.11), transparent 52%) padding-box,
      radial-gradient(110% 85% at 92% 100%, rgba(34, 211, 238, 0.09), transparent 56%) padding-box,
      linear-gradient(160deg, #162135 0%, #0E1523 100%) padding-box,
      linear-gradient(135deg, rgba(255, 255, 255, 0.52) 0%, rgba(255, 255, 255, 0.1) 28%, rgba(30, 41, 59, 0.72) 66%, rgba(34, 211, 238, 0.38) 100%) border-box;
    box-shadow: 0 18px 38px -12px rgba(0, 0, 0, 0.8), inset 1px 1px 0.5px 0 rgba(255, 255, 255, 0.24), inset -0.75px -0.75px 0.5px 0 rgba(34, 211, 238, 0.16);
  }
}
```

### 6.5 Guardrails Críticos de Performance

1. **Interior-Skip em `computeRimMap`**: pula ~96% dos pixels internos (só calcula SDF na faixa de borda e cantos).
2. **Cap de densidade por área**: superfícies com `width * height > 250_000` usam `density = 1` (4× menos pixels no PNG base64).
3. **Cache O(1) por elemento**: `element.dataset['lgRimKey']` evita recomputar ou tocar no `style` quando dimensões/tema não mudaram.
4. **Refit isolado**: `refitSurface(element)` atualiza apenas o nó redimensionado (debounce `180ms` + `rAF`), nunca dispara `syncAllSurfaces()` global.
5. **Regra de ouro**: painéis grandes e formulários interativos usam **`trdLiquidGlass="card"`**, jamais `"overlay"`.

---

## 7. Catálogo Completo de Componentes UI (CSS + Anatomia)

### 7.1 Botões (Linha Única Obrigatória + `>= 46px`)

```css
.btn-primary-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  min-height: 46px;
  padding: 0.65rem 1.45rem;
  border-radius: 9999px;
  background-color: var(--accent-cyan);
  background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.26) 0%, rgba(255, 255, 255, 0.04) 48%, rgba(8, 51, 68, 0.14) 100%);
  color: var(--accent-ink);
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.2;
  border: 1px solid rgba(165, 243, 252, 0.55);
  box-shadow:
    inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.65),
    inset 0 -2px 3px 0 rgba(8, 51, 68, 0.34),
    0 10px 26px -8px rgba(6, 182, 212, 0.55);
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease, transform 180ms var(--ios-spring), box-shadow 200ms ease;
}
.btn-primary-pill:hover {
  background-color: var(--accent-cyan-strong);
  border-color: rgba(207, 250, 254, 0.78);
  box-shadow: inset 0 1.5px 1.5px 0 rgba(255, 255, 255, 0.78), inset 0 -2px 3px 0 rgba(8, 51, 68, 0.28), var(--accent-cyan-glow);
  transform: translateY(-1px);
}
.btn-primary-pill:active { transform: translateY(0) scale(0.975); }

.btn-glass-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  min-height: 46px;
  padding: 0.65rem 1.35rem;
  border-radius: 9999px;
  background-color: var(--lg-glass);
  background-image: var(--lg-sheen-strong);
  -webkit-backdrop-filter: blur(20px) saturate(220%);
  backdrop-filter: blur(20px) saturate(220%);
  color: var(--ink-primary);
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.2;
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-specular), var(--glass-shadow-subtle);
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
  transition: border-color 180ms ease, background-color 180ms ease, color 180ms ease, transform 180ms var(--ios-spring), box-shadow 180ms ease;
}
.btn-glass-pill:hover {
  border-color: var(--accent-cyan-border);
  background-color: var(--lg-glass-elevated);
  box-shadow: var(--glass-specular), 0 0 22px -5px rgba(34, 211, 238, 0.34);
  transform: translateY(-1px);
}
.btn-glass-pill:active { transform: translateY(0) scale(0.975); }
```

### 7.2 Inputs, Chips, Segmented Controls e Cards Selecionáveis

```css
.glass-chip {
  background-color: var(--lg-glass);
  background-image: var(--lg-sheen);
  -webkit-backdrop-filter: blur(18px) saturate(220%);
  backdrop-filter: blur(18px) saturate(220%);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-specular), var(--glass-shadow-subtle);
  border-radius: 9999px;
}

.glass-input {
  background-color: var(--glass-input-bg);
  background-image: var(--lg-sheen);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-specular), var(--glass-shadow-subtle);
  color: var(--ink-primary);
  transition: border-color 180ms ease, box-shadow 180ms ease, background-color 180ms ease;
}
.glass-input:hover { border-color: var(--accent-cyan-border); }
.glass-input:focus {
  outline: none;
  border-color: var(--accent-cyan-strong);
  box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.22), var(--glass-specular);
}

.segmented-track {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  padding: 0.3rem;
  border-radius: 20px;
  background-color: rgba(15, 23, 42, 0.055);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65);
}
[data-theme="dark"] .segmented-track, .dark .segmented-track {
  background-color: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.segmented-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0.5rem 1rem;
  border-radius: 15px;
  font-size: 0.875rem;
  font-weight: 550;
  color: var(--ink-secondary);
  background: transparent;
  border: 1px solid transparent;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 180ms ease, color 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
}
.segmented-btn[aria-selected="true"], .segmented-btn.is-active {
  background-color: var(--lg-glass-elevated);
  background-image: var(--lg-sheen-strong);
  color: var(--ink-primary);
  border-color: var(--accent-cyan-border);
  box-shadow: var(--glass-specular), 0 6px 16px -6px rgba(6, 182, 212, 0.32);
  font-weight: 600;
}

.interactive-card {
  cursor: pointer;
  transition: border-color 220ms ease, background-color 220ms ease, transform 240ms var(--ios-spring), box-shadow 220ms ease;
}
.interactive-card:hover { border-color: var(--accent-cyan-border); transform: translateY(-2px); }
.interactive-card:active { transform: translateY(0) scale(0.975); }
.interactive-card[aria-pressed="true"], .interactive-card.is-selected {
  border-color: var(--accent-cyan-strong);
  background-color: var(--lg-glass-elevated);
  box-shadow: var(--glass-specular), 0 0 0 1px var(--accent-cyan-border), var(--glass-shadow-subtle);
}
```

### 7.3 Tabelas Executivas e Accordion WAI-ARIA (CSS Grid `0fr -> 1fr`)

```css
/* Tabela zebra com hover sutil */
.trd-table tbody tr:nth-child(even) { background-color: var(--table-zebra); }
.trd-table tbody tr { transition: background-color 160ms ease; }
.trd-table tbody tr:hover { background-color: var(--table-hover); }

/* Accordion sem scrollHeight em JS + ocultação semântica */
.accordion-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ios-spring);
}
.accordion-wrapper[data-open="true"] { grid-template-rows: 1fr; }
.accordion-inner {
  overflow: hidden;
  min-height: 0;
  visibility: hidden;
  transition: visibility 0s linear 320ms;
}
.accordion-wrapper[data-open="true"] .accordion-inner {
  visibility: visible;
  transition-delay: 0s;
}
.accordion-chevron { transition: transform 320ms var(--ios-spring), color 220ms ease; }
.accordion-chevron.is-open { transform: rotate(180deg); color: var(--accent-cyan); }
```

---

## 8. Estados Obrigatórios de Interface (Loading, Empty, Error, Feedback)

Toda tela, listagem ou requisição assíncrona em sistemas TRD deve implementar os **4 estados explícitos**:

1. **Loading (`CLS = 0`)**: reservar exatamente a altura/grid final usando `.skeleton-box`:
   ```css
   @keyframes skeletonPulse {
     0%, 100% { background-color: var(--skeleton-base); }
     50% { background-color: var(--skeleton-highlight); }
   }
   .skeleton-box {
     border-radius: 14px;
     background-color: var(--skeleton-base);
     animation: skeletonPulse 1.6s ease-in-out infinite;
   }
   ```
   Marcar o container com `aria-busy="true"`.
2. **Empty State**: painel `.glass-panel p-8 text-center` com mensagem objetiva explicando o motivo (ex.: nenhum filtro correspondente) + botão `.btn-glass-pill` para limpar filtro ou criar primeiro registro.
3. **Error State**: painel `.glass-panel` com badge/ícone em `--status-red` / `--status-red-soft` (ou `--status-amber-soft` para validação de formulário com `role="alert"`), explicando a ação corretiva e oferecendo botão `.btn-primary-pill` de retry (`Recarregar dados`).
4. **Feedback / Confirmação**: container `role="status" aria-live="polite"` com `border-[var(--status-emerald)] bg-[var(--status-emerald-soft)]`, ícone check animado (`.check-draw-stroke`) ou pulso online (`.status-beacon-green`).

---

## 9. Sistema de Motion e Física Tátil (100% Composite-Only GPU)

> **Regra universal:** animar apenas `transform`, `opacity` e `grid-template-rows` (nunca `top`, `left`, `width`, `height`, `margin`).

- **Curva canônica**: `--ios-spring: cubic-bezier(0.22, 1, 0.36, 1)`.
- **Durações padrão**:
  - Micro-feedback / press: `130ms`–`180ms`
  - Hover / switch de abas / modais / drawers: `220ms`–`320ms`
  - Entradas de página / scroll reveal / odometer: `580ms`–`680ms`
- **Primitivas prontas (`src/app/core/motion/`)**:
  - `[trdPressMotion]` / `.emil-press`: `scale(0.975)` em `130ms`, `touch-action: manipulation`, `-webkit-tap-highlight-color: transparent`.
  - `[trdMagnetic]`: atração suave ao ponteiro em CTAs primários desktop (`--mag-x`, `--mag-y`), desativada em touch.
  - `[trdSpotlightCard]`: feixe radial cyan/branco na borda e superfície do card seguindo `--mouse-x`/`--mouse-y` via `::before`/`::after` + `mask-composite: exclude` (somente `@media (hover: hover) and (pointer: fine)`).
  - `<trd-odometer />`: fita numérica vertical (`translate3d(0, -80%, 0) -> 0%`) em `.metric-mono` com `CLS = 0`.
  - `.trd-scroll-progress`: barra ultrafina de `2px` no topo usando `animation-timeline: scroll(root block)` (0 JS, 100% GPU).
  - **Scroll Reveal**: ativo apenas em `>= 768px` (`IntersectionObserver`); em `< 768px`, `opacity: 1 !important; transform: none !important` garante 0 blanking.

---

## 10. Adaptação para Sistemas Corporativos (CRM, ERP, Dashboards, Portais)

Ao aplicar este Design System em aplicações web internas (não apenas landing pages):

| Zona do App | Classe / Diretiva | Diretriz |
| :--- | :--- | :--- |
| **Topbar fixa** | `.glass-navbar` + `trdLiquidGlass="chrome"` | Altura `64px`–`70px`, busca rápida `.glass-input`, notificações e toggle de tema em `.glass-icon-btn` |
| **Sidebar desktop** | `.glass-panel` (`trdLiquidGlass="card"`) | Largura `256px`–`268px`, `<trd-logo />` no topo, links com `.nav-desktop-link` / `.nav-link-active` |
| **Drawer mobile** | `#mobile-glass-drawer.mobile-glass-drawer` + `.mobile-nav-scrim` | Scrim sem `backdrop-filter`; drawer com `blur(18px) saturate(215%)` |
| **KPI Cards** | `.glass-card` + `trdLiquidGlass="card"` + `trdSpotlightCard` | Valores em `.metric-mono text-2xl font-bold`, variação em badges `--status-emerald-soft` / `--status-red-soft` |
| **Tabelas / Listagens** | `.glass-panel` + `.trd-table` | Filtros em `.segmented-track` + `.glass-input`, paginação em `.glass-icon-btn`, sem `backdrop-filter` interno |
| **Formulários / Wizards** | `.glass-panel-strong` + **`trdLiquidGlass="card"`** | Subgrupos em `.glass-subcard`, inputs `.glass-input` (`min-h-[46px]`), ações `.btn-primary-pill` + `.btn-glass-pill` |
| **Modais / Dialogs** | `.glass-panel-strong` + `trdLiquidGlass="overlay"` | Máximo 1 modal aberto por vez, foco aprisionado, fecha com `Esc` |

### Escala Oficial de `z-index`

| Camada | `z-index` |
| :--- | :---: |
| `.trd-ambient-backdrop` | `0` |
| Conteúdo principal (`<main>`) | `1` |
| Ações flutuantes (`.trd-whatsapp-fab` / Quick Actions) | `40` |
| Scrim de drawer/modal (`.mobile-nav-scrim`) | `48` |
| Navbar fixa (`.glass-navbar`) | `50` |
| Drawer / Modal flutuante (`.mobile-glass-drawer`) | `52` |
| Barra de progresso / Toasts (`.trd-scroll-progress`) | `60` |
| `.skip-link` (ao receber foco) | `100` |

---

## 11. Acessibilidade e Overrides Obrigatórios (WCAG AA/AAA)

Incluir integralmente no stylesheet global de todo sistema TRD:

```css
/* Skip link + Focus ring duplo de alto contraste */
.skip-link {
  position: fixed; top: -120px; left: 1rem; z-index: 100; min-height: 44px;
  display: inline-flex; align-items: center; padding: 0.65rem 1.25rem; border-radius: 9999px;
  background-color: var(--accent-cyan); color: var(--accent-ink); font-weight: 600; text-decoration: none;
  transition: top 180ms var(--ios-spring);
}
.skip-link:focus { top: 1rem; outline: 2px solid var(--accent-cyan-strong); outline-offset: 3px; }

:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--bg-canvas), 0 0 0 4px var(--accent-cyan-strong);
}

/* Transparência reduzida / Alto contraste: fallback opaco automático */
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  .trd-ambient-backdrop { display: none !important; }
  .glass-navbar, .mobile-glass-drawer, .glass-footer, .glass-panel, .glass-card,
  .glass-panel-strong, .glass-subcard, .glass-chip, .glass-chrome-pill,
  .glass-icon-btn, .glass-input, .btn-glass-pill, .segmented-track {
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
    background-color: var(--bg-surface) !important;
    background-image: none !important;
    border: 1.5px solid var(--glass-outline) !important;
  }
}

/* Movimento reduzido: desativa animações, transições e view-transitions */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  ::view-transition-group(root), ::view-transition-old(root), ::view-transition-new(root) {
    animation: none !important;
  }
}
```

---

## 12. Checklist de Conformidade antes do Deploy

- [ ] **Fontes self-hosted** (`Inter` variable + `JetBrains Mono`) carregadas com `preload` e `font-display: swap`.
- [ ] **Script anti-FOUC** no `<head>` sincronizando `data-theme`, `.dark`, `colorScheme` e `meta[name="theme-color"]`.
- [ ] **Atmosfera fixa** (`.trd-ambient-backdrop`) presente atrás de todo conteúdo translúcido.
- [ ] **Botões e abas**: `white-space: nowrap`, texto curto (sem quebra de linha em `360px` ou `1024px`) e `min-height >= 44px–46px`.
- [ ] **Zero vidro-sobre-vidro**: nenhum elemento interno dentro de painel/card usa `backdrop-filter`.
- [ ] **Formulários e cards grandes** usam `trdLiquidGlass="card"` (nunca `"overlay"`).
- [ ] **Mobile `< 768px`**: no máximo 2 superfícies com `backdrop-filter`, cards usando gradiente `border-box` diagonal `135°` e `opacity: 1` no primeiro paint.
- [ ] **4 estados de UI** implementados em telas assíncronas (Loading skeleton `CLS = 0`, Empty, Error c/ retry, Feedback `aria-live="polite"`).
- [ ] **Validação visual real**: conferido em **Dark + Light**, **Desktop (`1440px`) + Mobile (`390px`)**, teclado (`Tab` / `:focus-visible`) e contraste WCAG AA.
