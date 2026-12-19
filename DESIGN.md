# DESIGN.md — Direção Visual Gestra ERP

Sistema de design e direção de arte para o **Gestra ERP**, concebido para transmitir precisão operacional, densidade de software de gestão real e calor cromático próprio da identidade Gestra (laranja vibrante, marrom/preto espresso e creme arquitetônico), sem artifícios de template promocional nem painéis de customização de demonstração.

---

## 1. Referências de Mercado e O Que Aproveitamos (5 Pilares)

1. **Tipografia (Linear & Mercury):**
   - Combinação de uma face **grotesca forte e autoral para títulos** (`Familjen Grotesk`, tracking negativo `-0.025em`) com uma **sans neo-grotesca limpa e técnica para leitura e dados** (`Instrument Sans`), utilizando pesos intermediários (`460`, `520`, `600`, `660`) em vez de depender apenas de negrito pesado.
   - Números estritamente tabulares (`font-variant-numeric: tabular-nums lining-nums`) estilo **Stripe Dashboard** em todas as colunas financeiras, KPIs, contadores, datas, SKUs e códigos fiscais, eliminando desalinhamento vertical entre dígitos.
2. **Espaçamento e Densidade (Stripe Dashboard & Attio):**
   - Filosofia *"dados densos, moldura limpa"*: escala estrita em múltiplos de `4px`, cabeçalho compacto (`56px`), títulos de página concisos sem excesso de altura vertical e cards de KPI enxutos para que tabelas, gráficos e filas operacionais apareçam acima da dobra em `1440×900`.
   - Tabelas com cabeçalho estruturado, altura de linha equilibrada (`46px`), separação clara entre colunas numéricas à direita e colunas de status à esquerda.
3. **Hierarquia Visual (Linear & Attio):**
   - Estrutura guiada por superfícies e bordas *hairline* de `1px` (`#E6DED3`) em vez de sombras difusas exageradas ou cantos hiper-arredondados.
   - Três níveis claros de informação em cada célula e card: dado primário em tinta espresso (`#181310`), metadado operacional em tom secundário (`#574C43`) e rótulo auxiliar discreto (`#75685D`), sem serifas itálicas publicitárias.
4. **Cor e Atmosfera (Identidade Gestra + Disciplina Mercury/Linear):**
   - Contraste arquitetônico entre a **sidebar em marrom-preto espresso quente** (`#14100D`) e a **área de trabalho em creme/off-white** (`#F7F3ED`) com superfícies de dados em branco puro (`#FFFFFF`).
   - **Laranja Gestra (`#FF6B1A`)** usado com disciplina cirúrgica: ação primária da tela, indicador de navegação ativa, série principal dos gráficos e foco de teclado — evitando poluição cromática para que alertas e status semânticos sejam lidos instantaneamente.
5. **Movimento e Microinterações (Linear & Stripe):**
   - Resposta imediata em `120ms–160ms` para hover de botões, linhas de tabela e controles; transições suaves de entrada de telas, drawers e modais (`180ms–220ms cubic-bezier(0.22, 1, 0.36, 1)`) animando apenas `transform` e `opacity`.
   - Zero animações decorativas em loop; suporte integral a `prefers-reduced-motion: reduce`.

---

## 2. Paleta de Cores (Identidade Gestra)

### Marca — Laranja Vibrante
| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--brand` | `#FF6B1A` | Botão primário, série atual de gráficos, indicador ativo |
| `--brand-hover` | `#E85A0C` | Hover de botão primário e links de ação |
| `--brand-active` | `#CC4B06` | Estado pressionado (`:active`) |
| `--brand-deep` | `#A63C06` | Texto e ícones de destaque sobre fundos claros (contraste AA ≥ 5.7:1) |
| `--brand-soft` | `#FFF2E8` | Superfície sutil de seleção, hover contextual e chips da marca |
| `--brand-soft-2` | `#FFE1CA` | Mini-barras secundárias e realces gráficos |
| `--brand-ring` | `rgba(255, 107, 26, 0.26)` | Halo de foco em campos de formulário |

### Marrom / Preto Quente (Espresso Ink & Sidebar)
| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--sidebar-bg` | `#14100D` | Fundo principal da sidebar |
| `--sidebar-surface` | `#1E1814` | Seletor de unidade/empresa e blocos internos da sidebar |
| `--sidebar-hover` | `#27201B` | Hover de itens da sidebar |
| `--sidebar-border` | `rgba(250, 244, 236, 0.08)` | Divisórias *hairline* da sidebar |
| `--sidebar-text` | `#F5EFE8` | Texto principal na sidebar |
| `--sidebar-muted` | `#A39589` | Rótulos secundários e itens inativos na sidebar (contraste AA ≥ 5.4:1) |
| `--text` | `#181310` | Títulos, valores de KPI e células principais |
| `--text-secondary` | `#574C43` | Subtítulos, textos de apoio e dados secundários (contraste ≥ 7.8:1) |
| `--text-muted` | `#75685D` | Cabeçalhos de coluna, legendas e metadados (contraste AA ≥ 4.9:1) |

### Creme / Off-White & Superfícies de Dados
| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--bg` | `#F7F3ED` | Canvas geral da aplicação |
| `--bg-subtle` | `#EFE9E0` | Colunas do Kanban, trilhos de filtros e barras de progresso vazias |
| `--surface` | `#FFFFFF` | Cards, tabelas, modais, drawers e inputs focados |
| `--surface-warm` | `#FAF7F2` | Cabeçalho de tabelas (`thead`), hover de linhas e caixas de resumo |
| `--border` | `#E5DDD2` | Borda estrutural padrão de `1px` |
| `--border-strong` | `#D2C7B8` | Borda em hover, inputs e divisórias enfatizadas |

### Cores Semânticas Operacionais
- **Sucesso (`ok`):** Texto `#13653F` • Fundo `#E8F5EE` • Ponto `#1B8A57` (Faturado, Autorizada, Ativo, Saudável)
- **Informação (`info`):** Texto `#184F8C` • Fundo `#EAF1FA` • Ponto `#2569B8` (Em preparação, Serviço, Em processamento)
- **Atenção (`warn`):** Texto `#8F4706` • Fundo `#FEF1E1` • Ponto `#D97316` (Orçamento, Abaixo do mínimo, Agendada)
- **Crítico (`danger`):** Texto `#A6261C` • Fundo `#FCECE9` • Ponto `#D1382C` (Cancelado, Sem estoque, Exclusão)

---

## 3. Tipografia e Números Tabulares

- **Títulos e Valores de Destaque (`--font-display`):** `"Familjen Grotesk"`, auto-hospedada em `./assets/fonts/` (`woff2` variável 400–700).
  - Título de tela (`h1.page-title`): `22px–24px`, peso `680`, `line-height: 1.15`, `letter-spacing: -0.025em`, `text-wrap: balance`.
  - Valor de KPI (`.kpi-value`) e total de gráfico (`.chart-big-num`): `24px–26px`, peso `680`, `letter-spacing: -0.025em`, números tabulares.
  - Título de card (`h2.card-title`): `15px`, peso `650`, `letter-spacing: -0.015em`.
- **Interface, Tabelas, Formulários e Corpo (`--font-sans`):** `"Instrument Sans"`, auto-hospedada em `./assets/fonts/` (`woff2` variável 400–700).
  - Texto padrão e células de tabela: `13px`, peso `450` (primário `580`), `line-height: 1.45`.
  - Cabeçalhos de tabela (`th`): `11px`, peso `620`, `letter-spacing: 0.06em`, caixa alta, cor `--text-muted`.
  - Subtítulos e metadados: `12px–12.5px`, peso `450`, cor `--text-secondary` / `--text-muted`.
- **Regra Tabular Obrigatória:**
  - `font-variant-numeric: tabular-nums lining-nums` e `font-feature-settings: "tnum" 1, "lnum" 1` aplicados globalmente em `.tabular`, `.kpi-value`, `.data-table td`, `.nav-badge`, `.kanban-count`, `.chart-big-num`, `.chart-stat-val`, `.line-subtotal` e totais financeiros.
  - Colunas monetárias, quantidades, percentuais e saldos sempre alinhados à direita (`.text-right`) tanto no `<th>` quanto no `<td>`.

---

## 4. Escala de Espaçamento e Layout (Grid 4px)

| Token | Valor | Aplicação |
| :--- | :--- | :--- |
| `--sp-1` | `4px` | Espaço interno de controles segmentados, micro-gaps entre linhas de célula |
| `--sp-2` | `8px` | Gap entre botões de ação, pílulas de filtro e ícones |
| `--sp-3` | `12px` | Padding de células de tabela (`10px 14px`), cards Kanban e itens de lista |
| `--sp-4` | `16px` | Padding de KPI cards (`14px 16px`), gap entre cards e grids |
| `--sp-5` | `20px` | Padding interno de cards principais (`18px 20px`) |
| `--sp-6` | `24px` | Padding lateral da área de conteúdo (`20px 24px 32px`) |
| `--sp-8` | `32px` | Respiro inferior de página |

- **Dimensões Estruturais:**
  - Largura da Sidebar (`--sidebar-w`): `248px`
  - Altura do Topo (`--header-h`): `56px`
  - Largura máxima de conteúdo: `1440px`

---

## 5. Raios de Borda e Sombras

### Raios de Borda
- `--radius-xs: 6px` — Badges de status, atalho `⌘K`, botões de ação em linha (`.row-btn`)
- `--radius-sm: 8px` — Botões, inputs, selects, itens do menu lateral, abas e filtros
- `--radius-md: 10px` — Cards de KPI, cards do Kanban, linhas de entrega e blocos de resumo
- `--radius-lg: 12px` — Cards principais de gráficos, listagens e containers de tabela
- `--radius-xl: 14px` — Modais, popovers de notificação e resultados de busca global

### Sombras
- `--shadow-xs: 0 1px 2px rgba(24, 18, 14, 0.04)` — Botões secundários e inputs
- `--shadow-sm: 0 1px 2px rgba(24, 18, 14, 0.04), 0 2px 6px rgba(24, 18, 14, 0.025)` — Cards em repouso
- `--shadow-md: 0 8px 20px -6px rgba(24, 18, 14, 0.09), 0 2px 6px rgba(24, 18, 14, 0.04)` — Hover de cards clicáveis e Kanban
- `--shadow-lg: 0 20px 44px -10px rgba(20, 14, 10, 0.22), 0 4px 12px rgba(20, 14, 10, 0.08)` — Modais, drawers e popovers
- `--shadow-primary: 0 1px 2px rgba(24, 18, 14, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.2)` — Botão primário com acabamento tátil

---

## 6. Estados de Interação e Acessibilidade

- **Hover:** Transição explícita de `background-color`, `border-color`, `color`, `box-shadow` e `transform` em `140ms cubic-bezier(0.2, 0, 0, 1)`. Linhas de tabela recebem `--surface-warm`; botões secundários destacam `--border-strong`.
- **Foco (`:focus-visible`):** Nunca remover foco sem substituto. Todos os controles interativos exibem anel nítido de teclado `box-shadow: 0 0 0 2px var(--surface), 0 0 0 4px var(--brand)` (na sidebar escura: `0 0 0 2px var(--sidebar-bg), 0 0 0 4px var(--brand)`). Inputs exibem `border-color: var(--brand)` + `box-shadow: 0 0 0 3px var(--brand-ring)`.
- **Ativo (`:active`):** Feedback mecânico discreto `transform: translateY(0.5px)` em botões, fundo `--brand-active` no primário.
- **Desabilitado (`:disabled`):** `opacity: 0.45`, `cursor: not-allowed`, `pointer-events: none`, sem elevação.
- **Áreas de Clique e Responsividade:** Alvos interativos confortáveis (`36px` padrão para botões/inputs, `32px` para ações compactas de tabela), tabelas com rolagem horizontal limpa sem quebrar o grid em telas menores e menu lateral retrátil com overlay abaixo de `960px`.
