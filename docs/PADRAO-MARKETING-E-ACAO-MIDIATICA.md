# Padrão de Marketing, Identidade Visual e Ação Midiática - TRD Consultoria

## 1. Regra 60-30-10 & Linguagem de Cores

### 60% Fundo/Respiro
- **Dark Mode:** `--bg-canvas: #0b0f19` (Obsidian Navy) com atmosfera cromática fixa. `#080D1A` (Deep Navy) é o tom institucional escuro do logo no Light Mode, não o fundo Dark.
- **Light Mode:** `--bg-canvas: #F8FAFC` com logo escuro transparente (ver Logotipo Keystone abaixo)

### 30% Estrutura/Cards
- **Liquid Glass:** no Light, vidro branco translúcido; no Dark, Deep Slate translúcido elevado sobre `#0b0f19`, sempre com transparência calculada e `backdrop-filter`
- **Tipografia:** Inter (leitura executiva) e JetBrains Mono (métricas numéricas)
- **Cards e superfícies:** Glass-panel, glass-card com bordas sutis e refração SVG live

### 10% Ação/Clique
- **Ciano:** caminho/seleções e botões primários — Light `#0E7490`; Dark `#06B6D4` (Electric Cyan `#22D3EE` no destaque/hover)
- **Verde WhatsApp (WCAG 2.1 AA, `.btn-whatsapp-pill` em `src/styles.scss`):** base `#116B32`, gradiente normal `#137939 -> #0E5A2A` (via `#116B32` a 52%), hover `#15803D -> #0D5225` (via `#116B32` a 52%), texto `#FFFFFF`. Uso exclusivo na porta final "Enviar no WhatsApp"

### Assinatura de Autoridade (<2%)
- **Ouro TRD (`#C9A227`):** restrito à assinatura de autoridade — Momento Zette, filetes finos de 1px e selos de autoridade/NDA, nunca competindo com o CTA nem usado como cor de ação

### Logotipo Keystone
- **Sempre com fundo 100% transparente** (nunca caixa branca)
- **Contraste dinâmico por tema (nunca misturar):**
  - **Light Mode:** fundo `--bg-canvas: #F8FAFC` + logo escuro transparente (`--trd-logo-primary: #080D1A`, subtítulo `#334155`)
  - **Dark Mode:** fundo `--bg-canvas: #0b0f19` + logo claro transparente (`--trd-logo-primary: #F8FAFC`, subtítulo `#CBD5E1`)

---

## 2. Diretrizes Invioláveis da Mascote Capi Zette (Site & Vídeos)

### Uniforme Oficial
- **Navy com logo branco TRD** sempre visível e legível
- **Óculos squircle preto** (não pode ser pequeno ou cortado)
- **Tablet preenchido** (nunca vazio)

### Regras de Posição
- **Nunca atrás de texto**
- **Nunca cortada por card/modal**
- **Nunca pequena a ponto de o logo da polo ficar ilegível**

### Site
- **Hero da Home:** Capi Zette protagonista à direita do título, busto da Capi Zette emergindo da sacada Liquid Glass
- **`/diagnostico`:** busto da Capi Zette ao lado de `"Diagnóstico rápido 45s"` + miniatura contextual no canto do card durante as etapas

---

## 3. Padrão Oficial de Vídeo v6 (9:16 Tela Cheia — Reels & Stories)

### Regras Técnicas
- **Tela cheia 9:16** sem modal
- **10–12s por Story** (máx. 15s)
- **Topo livre** (0–250px)
- **Legenda grande de alto contraste** na faixa médio-inferior
- **Nunca tampar rosto nem logo da polo**
- **Base limpa** para o Sticker de Link nativo
- **Zero botão falso**

### Cenários Diversos (Nunca Repetir)
- **TRD = sempre cenário corporativo novo**
- **Família Financeiro = sempre cenário residencial novo**
- **Stories nunca repetem o cenário do Reels do mesmo dia**

---

## 4. Arquitetura de Funis, Ordem de Disparo & Rastreio (Custo R$ 0,00)

### Ordem de Disparo
1. Subir `/diagnostico` → 2. Atualizar Bio + 3 Fixados → 3. Publicar Stories v6 → 4. Salvar Destaque "Raio-X 45s"

### Funil de Ações
- **TRD Consultoria:** atração (Reels/Stories) → `/diagnostico` (`45s`, sem cadastro obrigatório, comunicação em nome da `"nossa equipe"`) → WhatsApp com tag automática `[Origem: instagram/bio|stories|destaque]` via `UtmTrackingService`
- **Família Financeiro:** clareza de produto nos 2 primeiros segundos → teste grátis de 15 dias (`familiafinanceiro.com.br`)

---

## 5. Calendário Fechado de Dezembro 2026 (Nota 10/10)

- **Domingos de descanso**
- **24–25/12 pausa real**
- **23/12 e 30/12 felicitação pura sem CTA escondido**
- **Rodízio completo sem repetição** (incluindo ajustes finos: `12/12` Stories = showroom de loja; `15/12` Stories FF = sala de jantar)

---

## 6. Compliance Comercial Pétreo

- **Zero preços/cifras** em topo de funil e pré-apresentação
- **Zero oferta de SLA contratual, plantão ou suporte 24/7** (foco exclusivo em criação, manutenção e evolução de sistemas sob medida)
- **Zero menção a custos de hospedagem/servidores** no site público ou artes
- **Zero telefone visível** na página `/diagnostico` (número apenas no destino `wa.me`)

---

*Este padrão é regido pela Lei 9.609/98 (Lei do Software) e mantido sob o modelo Anti-SaaS da TRD Consultoria.*