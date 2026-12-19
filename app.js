/* ==========================================================================
   GESTRA ERP — INTEGRATED COMMERCIAL DEMO (V2)
   Fully persistent client-side ERP using localStorage.
   All companies, people, products, documents, and numbers are 100% fictional.
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "gestra_erp_demo_v2";

  const BRL = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });

  const BRL_FULL = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const STATUS_META = {
    agendada: { label: "Agendada", badge: "badge-neutral", next: "separando", nextLabel: "Iniciar separação" },
    separando: { label: "Separando", badge: "badge-warn", next: "em_rota", nextLabel: "Despachar em rota" },
    em_rota: { label: "Em rota", badge: "badge-brand", next: "concluida", nextLabel: "Confirmar entrega" },
    concluida: { label: "Concluída", badge: "badge-ok", next: null, nextLabel: "Entrega concluída" },
  };

  // ==========================================================================
  // SEED DATA BY SEGMENT (100% FICTIONAL & INTERNALLY COHERENT)
  // ==========================================================================
  function createSeed(preset = "distribuidora") {
    const commonProfile = {
      name: "Carlos Mendes",
      role: "Diretor Comercial",
      email: "carlos.mendes@gestra-demo.example",
      phone: "(11) 90000-1020",
      defaultView: "inicio",
    };

    const commonPrefs = {
      sidebarTheme: "dark",
      accent: "orange",
      widgets: {
        "widget-kpis": true,
        "widget-chart": true,
        "widget-deliveries": true,
        "widget-modules": true,
        "widget-donut": true,
        "widget-activities": true,
      },
    };

    const presets = {
      distribuidora: {
        company: {
          name: "Horizonte Alimentos",
          segment: "Distribuidora",
          cnpj: "12.345.678/0001-90",
          city: "Campinas - SP",
          email: "contato@horizonte-demo.example",
          monthlyGoal: 120000,
        },
        baselineMonthly: [
          { label: "Jul", rev: 92400, cost: 64200 },
          { label: "Ago", rev: 98100, cost: 67800 },
          { label: "Set", rev: 103500, cost: 70400 },
          { label: "Out", rev: 109200, cost: 73900 },
          { label: "Nov", rev: 115800, cost: 77100 },
        ],
        clients: [
          { id: "CLI-101", name: "Padaria Bella Vista", doc: "21.304.512/0001-44", email: "compras@bellavista-demo.example", phone: "(19) 90001-1122", city: "Campinas - SP", address: "Av. das Américas, 1.420 — Centro", status: "Ativo", notes: "Entregas preferencialmente pela manhã." },
          { id: "CLI-102", name: "Mercado Bom Preço", doc: "34.112.908/0001-18", email: "estoque@bompreco-demo.example", phone: "(19) 90002-3344", city: "Valinhos - SP", address: "Rua Sete de Setembro, 902 — Vila Nova", status: "Ativo", notes: "Pedido recorrente quinzenal." },
          { id: "CLI-103", name: "Café & Prosa Bistro", doc: "45.887.201/0001-72", email: "gestao@cafeprosa-demo.example", phone: "(19) 90003-5566", city: "Campinas - SP", address: "Al. Santos, 415 — Cambuí", status: "Ativo", notes: "Assinatura mensal de café especial." },
          { id: "CLI-104", name: "Hotel Mirante Sul", doc: "56.220.419/0001-09", email: "suprimentos@mirantesul-demo.example", phone: "(19) 90004-7788", city: "Vinhedo - SP", address: "Av. Beira Lago, 88 — Lagoa", status: "Ativo", notes: "Faturamento via boleto 28 dias." },
          { id: "CLI-105", name: "Empório Serra Verde", doc: "67.441.803/0001-65", email: "contato@serraverde-demo.example", phone: "(19) 90005-9900", city: "Jundiaí - SP", address: "Rua da Serra, 210 — Centro", status: "Lead", notes: "Aguardando tabela de atacado." },
          { id: "CLI-106", name: "Restaurante Sabor da Praça", doc: "78.552.190/0001-31", email: "financeiro@sabordapraca-demo.example", phone: "(19) 90006-4411", city: "Indaiatuba - SP", address: "Praça da Matriz, 45 — Centro", status: "Inativo", notes: "Sem pedidos nos últimos 90 dias." },
        ],
        products: [
          { id: "PRD-01", sku: "ALI-101", name: "Farinha Especial Tipo 1 (25kg)", type: "Produto", category: "Produtos", cost: 88, price: 138, stock: 64, minStock: 20, status: "Ativo" },
          { id: "PRD-02", sku: "CAF-204", name: "Café Torrado em Grãos (5kg)", type: "Produto", category: "Recorrente", cost: 185, price: 295, stock: 12, minStock: 18, status: "Ativo" },
          { id: "PRD-03", sku: "BEB-308", name: "Fardo Suco Integral 1L (12 un)", type: "Produto", category: "Produtos", cost: 64, price: 109, stock: 42, minStock: 15, status: "Ativo" },
          { id: "PRD-04", sku: "INS-410", name: "Azeite Extra Virgem Galão 5L", type: "Produto", category: "Produtos", cost: 142, price: 229, stock: 6, minStock: 10, status: "Ativo" },
          { id: "PRD-05", sku: "EMB-512", name: "Kit Embalagens Kraft (500 un)", type: "Produto", category: "Outros", cost: 110, price: 175, stock: 28, minStock: 10, status: "Ativo" },
          { id: "SRV-01", sku: "SRV-901", name: "Consultoria de Reposição & Mix", type: "Serviço", category: "Serviços", cost: 180, price: 680, stock: 0, minStock: 0, status: "Ativo" },
          { id: "SRV-02", sku: "SRV-902", name: "Plano Logístico Mensal VIP", type: "Serviço", category: "Recorrente", cost: 240, price: 950, stock: 0, minStock: 0, status: "Ativo" },
        ],
        sales: [
          { id: "PED-4821", clientId: "CLI-101", date: "2026-12-18", payment: "Pix", status: "Faturado", discount: 120, stockDeducted: true, invoiceNum: "NF-e 004.892", items: [{ productId: "PRD-01", qty: 24, price: 138 }, { productId: "PRD-04", qty: 6, price: 229 }] },
          { id: "PED-4822", clientId: "CLI-102", date: "2026-12-18", payment: "Boleto", status: "Faturado", discount: 0, stockDeducted: true, invoiceNum: "NF-e 004.891", items: [{ productId: "PRD-03", qty: 32, price: 109 }, { productId: "PRD-05", qty: 14, price: 175 }] },
          { id: "PED-4823", clientId: "CLI-103", date: "2026-12-19", payment: "Cartão", status: "Faturado", discount: 0, stockDeducted: true, invoiceNum: "NF-e 004.890", items: [{ productId: "PRD-02", qty: 10, price: 295 }, { productId: "SRV-02", qty: 1, price: 950 }] },
          { id: "PED-4824", clientId: "CLI-104", date: "2026-12-19", payment: "Boleto", status: "Aprovado", discount: 200, stockDeducted: true, invoiceNum: null, items: [{ productId: "PRD-03", qty: 20, price: 109 }, { productId: "PRD-01", qty: 16, price: 138 }, { productId: "SRV-01", qty: 2, price: 680 }] },
          { id: "PED-4825", clientId: "CLI-102", date: "2026-12-17", payment: "Transferência", status: "Faturado", discount: 0, stockDeducted: true, invoiceNum: "NF-e 004.889", items: [{ productId: "PRD-01", qty: 40, price: 138 }, { productId: "PRD-02", qty: 12, price: 295 }] },
          { id: "PED-4826", clientId: "CLI-105", date: "2026-12-19", payment: "Pix", status: "Orçamento", discount: 150, stockDeducted: false, invoiceNum: null, items: [{ productId: "PRD-04", qty: 8, price: 229 }, { productId: "PRD-05", qty: 12, price: 175 }] },
          { id: "PED-4820", clientId: "CLI-101", date: "2026-12-12", payment: "Pix", status: "Faturado", discount: 0, stockDeducted: true, invoiceNum: "NF-e 004.885", items: [{ productId: "PRD-01", qty: 30, price: 138 }, { productId: "PRD-03", qty: 18, price: 109 }] },
          { id: "PED-4818", clientId: "CLI-104", date: "2026-12-09", payment: "Boleto", status: "Faturado", discount: 300, stockDeducted: true, invoiceNum: "NF-e 004.882", items: [{ productId: "PRD-02", qty: 16, price: 295 }, { productId: "SRV-02", qty: 2, price: 950 }] },
          { id: "PED-4815", clientId: "CLI-103", date: "2026-12-04", payment: "Cartão", status: "Faturado", discount: 0, stockDeducted: true, invoiceNum: "NF-e 004.878", items: [{ productId: "PRD-02", qty: 14, price: 295 }, { productId: "PRD-05", qty: 10, price: 175 }] },
        ],
        deliveries: [
          { id: "ENT-204", orderId: "PED-4821", clientId: "CLI-101", summary: "24x Farinha Especial + 6x Azeite 5L", type: "Entrega", time: "10:30", day: "Hoje", status: "em_rota", owner: "Rafael Souza", vehicle: "Fiorino • ABC-1D23", step: 2 },
          { id: "ENT-205", orderId: "PED-4822", clientId: "CLI-102", summary: "32x Suco Integral + 14x Embalagens", type: "Entrega", time: "11:45", day: "Hoje", status: "em_rota", owner: "Diego Lima", vehicle: "Van Express • EFG-4H56", step: 2 },
          { id: "ENT-206", orderId: "PED-4823", clientId: "CLI-103", summary: "10x Café Torrado + Plano Logístico", type: "Entrega", time: "14:00", day: "Hoje", status: "separando", owner: "Marina Costa", vehicle: "Rota Centro", step: 1 },
          { id: "ENT-207", orderId: "PED-4824", clientId: "CLI-104", summary: "Lote bebidas + farinha + consultoria", type: "Serviço", time: "16:15", day: "Hoje", status: "agendada", owner: "Lucas Pereira", vehicle: "Equipe Externa 01", step: 0 },
          { id: "ENT-208", orderId: "PED-4826", clientId: "CLI-105", summary: "Cotação separada para aprovação", type: "Entrega", time: "09:00", day: "Amanhã", status: "agendada", owner: "A definir", vehicle: "Rota Jundiaí", step: 0 },
        ],
        stockMovements: [
          { id: "MOV-101", date: "19/12/2026 09:42", productId: "PRD-02", type: "Saída", qty: -10, before: 22, after: 12, reason: "Venda #PED-4823", user: "Sistema" },
          { id: "MOV-102", date: "18/12/2026 16:18", productId: "PRD-04", type: "Saída", qty: -6, before: 12, after: 6, reason: "Venda #PED-4821", user: "Sistema" },
          { id: "MOV-103", date: "18/12/2026 11:05", productId: "PRD-01", type: "Entrada", qty: 50, before: 38, after: 88, reason: "Reposição fornecedor • NF 7741", user: "Carlos Mendes" },
          { id: "MOV-104", date: "17/12/2026 14:22", productId: "PRD-03", type: "Entrada", qty: 40, before: 34, after: 74, reason: "Compra mensal • NF 7729", user: "Carlos Mendes" },
        ],
      },
      servicos: {
        company: {
          name: "Vértice Serviços Técnicos",
          segment: "Serviços Técnicos",
          cnpj: "22.981.334/0001-55",
          city: "Curitiba - PR",
          email: "contato@vertice-demo.example",
          monthlyGoal: 95000,
        },
        baselineMonthly: [
          { label: "Jul", rev: 71200, cost: 41800 },
          { label: "Ago", rev: 75400, cost: 43200 },
          { label: "Set", rev: 80100, cost: 45900 },
          { label: "Out", rev: 83600, cost: 47200 },
          { label: "Nov", rev: 88900, cost: 49400 },
        ],
        clients: [
          { id: "CLI-101", name: "Clínica Vida Plena", doc: "31.224.810/0001-12", email: "ti@vidaplena-demo.example", phone: "(41) 90011-2233", city: "Curitiba - PR", address: "Rua Floriano Peixoto, 318 — Batel", status: "Ativo", notes: "Contrato SLA 4h." },
          { id: "CLI-102", name: "Escritório Prado & Assoc.", doc: "42.119.302/0001-88", email: "adm@prado-demo.example", phone: "(41) 90012-4455", city: "Curitiba - PR", address: "Av. Cândido de Abreu, 700 — Centro", status: "Ativo", notes: "Renovação anual em março." },
          { id: "CLI-103", name: "Colégio Horizonte Sul", doc: "53.442.901/0001-20", email: "infra@horizontesul-demo.example", phone: "(41) 90013-6677", city: "São José dos Pinhais - PR", address: "Rua Quinze, 1200 — Centro", status: "Ativo", notes: "Atendimento fora do horário de aula." },
          { id: "CLI-104", name: "Laboratório Nova Ciência", doc: "64.881.552/0001-41", email: "compras@novaciencia-demo.example", phone: "(41) 90014-8899", city: "Curitiba - PR", address: "Rua XV de Novembro, 480 — Centro", status: "Lead", notes: "Solicitou proposta de manutenção." },
        ],
        products: [
          { id: "PRD-01", sku: "PEC-101", name: "Terminal Biométrico Pro", type: "Produto", category: "Produtos", cost: 520, price: 890, stock: 8, minStock: 5, status: "Ativo" },
          { id: "PRD-02", sku: "PEC-202", name: "Roteador Corporativo Dual", type: "Produto", category: "Produtos", cost: 340, price: 620, stock: 3, minStock: 6, status: "Ativo" },
          { id: "PRD-03", sku: "PEC-303", name: "Nobreak 1500VA Senoidal", type: "Produto", category: "Produtos", cost: 680, price: 1180, stock: 11, minStock: 4, status: "Ativo" },
          { id: "SRV-01", sku: "MAN-501", name: "Manutenção Preventiva Mensal", type: "Serviço", category: "Recorrente", cost: 650, price: 2450, stock: 0, minStock: 0, status: "Ativo" },
          { id: "SRV-02", sku: "INS-502", name: "Instalação e Configuração On-site", type: "Serviço", category: "Serviços", cost: 420, price: 1480, stock: 0, minStock: 0, status: "Ativo" },
          { id: "SRV-03", sku: "AUD-503", name: "Diagnóstico de Rede & Segurança", type: "Serviço", category: "Serviços", cost: 550, price: 2200, stock: 0, minStock: 0, status: "Ativo" },
        ],
        sales: [
          { id: "PED-4821", clientId: "CLI-101", date: "2026-12-19", payment: "Boleto", status: "Faturado", discount: 0, stockDeducted: true, invoiceNum: "NFS-e 001.204", items: [{ productId: "SRV-01", qty: 2, price: 2450 }, { productId: "PRD-02", qty: 3, price: 620 }] },
          { id: "PED-4822", clientId: "CLI-102", date: "2026-12-18", payment: "Pix", status: "Faturado", discount: 180, stockDeducted: true, invoiceNum: "NFS-e 001.203", items: [{ productId: "SRV-03", qty: 2, price: 2200 }, { productId: "PRD-03", qty: 2, price: 1180 }] },
          { id: "PED-4823", clientId: "CLI-103", date: "2026-12-17", payment: "Transferência", status: "Aprovado", discount: 0, stockDeducted: true, invoiceNum: null, items: [{ productId: "PRD-01", qty: 4, price: 890 }, { productId: "SRV-02", qty: 3, price: 1480 }] },
          { id: "PED-4824", clientId: "CLI-104", date: "2026-12-19", payment: "Boleto", status: "Orçamento", discount: 250, stockDeducted: false, invoiceNum: null, items: [{ productId: "SRV-01", qty: 1, price: 2450 }, { productId: "SRV-02", qty: 2, price: 1480 }] },
          { id: "PED-4818", clientId: "CLI-101", date: "2026-12-08", payment: "Boleto", status: "Faturado", discount: 0, stockDeducted: true, invoiceNum: "NFS-e 001.199", items: [{ productId: "SRV-01", qty: 3, price: 2450 }, { productId: "PRD-03", qty: 2, price: 1180 }] },
        ],
        deliveries: [
          { id: "OS-118", orderId: "PED-4821", clientId: "CLI-101", summary: "Manutenção preventiva + troca de roteadores", type: "Serviço", time: "10:30", day: "Hoje", status: "em_rota", owner: "Marina Costa", vehicle: "Equipe Técnica 02", step: 2 },
          { id: "OS-119", orderId: "PED-4823", clientId: "CLI-103", summary: "Instalação de 4 terminais biométricos", type: "Serviço", time: "14:00", day: "Hoje", status: "separando", owner: "Lucas Pereira", vehicle: "Equipe Técnica 01", step: 1 },
          { id: "OS-120", orderId: "PED-4824", clientId: "CLI-104", summary: "Visita técnica inicial para diagnóstico", type: "Serviço", time: "09:30", day: "Amanhã", status: "agendada", owner: "A definir", vehicle: "Rota Centro", step: 0 },
        ],
        stockMovements: [
          { id: "MOV-101", date: "19/12/2026 08:30", productId: "PRD-02", type: "Saída", qty: -3, before: 6, after: 3, reason: "Venda #PED-4821", user: "Sistema" },
          { id: "MOV-102", date: "17/12/2026 15:10", productId: "PRD-01", type: "Entrada", qty: 10, before: 2, after: 12, reason: "Reposição distribuidor", user: "Carlos Mendes" },
        ],
      },
      industria: {
        company: {
          name: "Atelier Lume Mobiliário",
          segment: "Indústria Leve",
          cnpj: "44.109.772/0001-63",
          city: "Bento Gonçalves - RS",
          email: "comercial@lume-demo.example",
          monthlyGoal: 150000,
        },
        baselineMonthly: [
          { label: "Jul", rev: 112000, cost: 72400 },
          { label: "Ago", rev: 121500, cost: 76900 },
          { label: "Set", rev: 128000, cost: 80100 },
          { label: "Out", rev: 134400, cost: 83800 },
          { label: "Nov", rev: 141200, cost: 86900 },
        ],
        clients: [
          { id: "CLI-101", name: "Studio Arquitetura Norte", doc: "19.332.104/0001-55", email: "projetos@norte-demo.example", phone: "(54) 90021-1010", city: "Porto Alegre - RS", address: "Rua Padre Chagas, 140 — Moinhos", status: "Ativo", notes: "Especifica madeira freijó natural." },
          { id: "CLI-102", name: "Hotel Casa do Vale", doc: "29.443.215/0001-66", email: "compras@casadovale-demo.example", phone: "(54) 90022-2020", city: "Gramado - RS", address: "Av. Borges, 910 — Centro", status: "Ativo", notes: "Lote de 12 suítes em produção." },
          { id: "CLI-103", name: "Galeria Forma Contemporânea", doc: "39.554.326/0001-77", email: "loja@forma-demo.example", phone: "(51) 90023-3030", city: "Porto Alegre - RS", address: "Av. Nilo Peçanha, 520", status: "Ativo", notes: "Showroom parceiro." },
        ],
        products: [
          { id: "PRD-01", sku: "MES-01", name: "Mesa Jantar Freijó 2,40m", type: "Produto", category: "Produtos", cost: 2800, price: 5400, stock: 5, minStock: 3, status: "Ativo" },
          { id: "PRD-02", sku: "CAD-02", name: "Cadeira Curva Estofada Linho", type: "Produto", category: "Produtos", cost: 540, price: 1120, stock: 10, minStock: 12, status: "Ativo" },
          { id: "PRD-03", sku: "BUF-03", name: "Aparador Ripado Terracota", type: "Produto", category: "Outros", cost: 1650, price: 3250, stock: 4, minStock: 3, status: "Ativo" },
          { id: "SRV-01", sku: "MON-01", name: "Montagem Especializada & Nivelamento", type: "Serviço", category: "Serviços", cost: 350, price: 980, stock: 0, minStock: 0, status: "Ativo" },
        ],
        sales: [
          { id: "PED-4821", clientId: "CLI-102", date: "2026-12-18", payment: "Transferência", status: "Faturado", discount: 600, stockDeducted: true, invoiceNum: "NF-e 004.892", items: [{ productId: "PRD-01", qty: 4, price: 5400 }, { productId: "PRD-02", qty: 16, price: 1120 }, { productId: "SRV-01", qty: 2, price: 980 }] },
          { id: "PED-4822", clientId: "CLI-101", date: "2026-12-19", payment: "Pix", status: "Aprovado", discount: 0, stockDeducted: true, invoiceNum: null, items: [{ productId: "PRD-03", qty: 3, price: 3250 }, { productId: "SRV-01", qty: 1, price: 980 }] },
          { id: "PED-4823", clientId: "CLI-103", date: "2026-12-15", payment: "Boleto", status: "Faturado", discount: 400, stockDeducted: true, invoiceNum: "NF-e 004.888", items: [{ productId: "PRD-01", qty: 2, price: 5400 }, { productId: "PRD-02", qty: 8, price: 1120 }] },
        ],
        deliveries: [
          { id: "ENT-204", orderId: "PED-4821", clientId: "CLI-102", summary: "4 mesas + 16 cadeiras + montagem", type: "Entrega", time: "09:00", day: "Hoje", status: "em_rota", owner: "Equipe Frota 01", vehicle: "Caminhão Baú • LME-2A10", step: 2 },
          { id: "ENT-205", orderId: "PED-4822", clientId: "CLI-101", summary: "3 aparadores ripados em acabamento", type: "Serviço", time: "15:00", day: "Amanhã", status: "separando", owner: "Marcenaria B", vehicle: "Van Sob Medida", step: 1 },
        ],
        stockMovements: [
          { id: "MOV-101", date: "18/12/2026 17:00", productId: "PRD-02", type: "Saída", qty: -16, before: 26, after: 10, reason: "Venda #PED-4821", user: "Sistema" },
        ],
      },
    };

    const p = presets[preset] || presets.distribuidora;
    return {
      version: 2,
      presetKey: preset,
      company: { ...p.company },
      profile: { ...commonProfile },
      prefs: JSON.parse(JSON.stringify(commonPrefs)),
      baselineMonthly: p.baselineMonthly.map((m) => ({ ...m })),
      clients: p.clients.map((c) => ({ ...c })),
      products: p.products.map((pr) => ({ ...pr })),
      sales: p.sales.map((s) => ({ ...s, items: s.items.map((it) => ({ ...it })) })),
      deliveries: p.deliveries.map((d) => ({ ...d })),
      stockMovements: p.stockMovements.map((m) => ({ ...m })),
      invoices: p.sales
        .filter((s) => s.invoiceNum)
        .map((s) => {
          const cli = p.clients.find((c) => c.id === s.clientId);
          const total = calcSaleTotalRaw(s);
          return {
            num: s.invoiceNum,
            model: s.invoiceNum.startsWith("NFS") ? "NFS-e" : "NF-e (55)",
            clientName: cli ? cli.name : "Cliente Demo",
            orderId: s.id,
            date: formatDateBR(s.date),
            value: total,
            status: "Autorizada",
          };
        }),
      activities: [
        { id: "ACT-1", icon: "ok", text: `Base demonstrativa <strong>${p.company.name}</strong> carregada.`, time: "Agora mesmo" },
        { id: "ACT-2", icon: "info", text: `Venda <strong>#${p.sales[0]?.id}</strong> registrada e vinculada ao painel.`, time: "Hoje, 09:42" },
        { id: "ACT-3", icon: "warn", text: `Itens abaixo do estoque mínimo sinalizados no módulo <strong>Estoque</strong>.`, time: "Hoje, 08:15" },
      ],
      seq: { client: 120, product: 600, sale: 4830, delivery: 220, move: 150, invoice: 4900, act: 20 },
    };
  }

  function calcSaleTotalRaw(sale) {
    const sub = (sale.items || []).reduce((acc, it) => acc + Number(it.qty) * Number(it.price), 0);
    return Math.max(0, sub - (Number(sale.discount) || 0));
  }

  // ==========================================================================
  // PERSISTENCE (localStorage)
  // ==========================================================================
  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === 2 && Array.isArray(parsed.clients) && Array.isArray(parsed.products)) {
          return parsed;
        }
      }
    } catch (_) {
      /* ignore corrupt storage */
    }
    const seed = createSeed("distribuidora");
    saveStore(seed);
    return seed;
  }

  function saveStore(target = store) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(target));
    } catch (_) {
      /* ignore quota errors */
    }
  }

  let store = loadStore();

  // Ephemeral UI state
  const ui = {
    view: store.profile.defaultView || "inicio",
    period: "30d",
    compare: true,
    deliveryFilter: "todas",
    clientFilter: "todos",
    clientSearch: "",
    catalogFilter: "todos",
    catalogSearch: "",
    salesFilter: "todos",
    salesSearch: "",
    stockFilter: "todos",
    stockSearch: "",
    activeDonutKey: null,
    selectedDeliveryId: null,
    selectedClientId: null,
    selectedSaleId: null,
    confirmCallback: null,
  };

  // ==========================================================================
  // HELPERS
  // ==========================================================================
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[m]);
  }

  function initials(name) {
    return (name || "GE")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => (w[0] || "").toUpperCase())
      .join("");
  }

  function todayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  function formatDateBR(iso) {
    if (!iso) return "—";
    if (iso.includes("/")) return iso;
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  }

  function nowTimeBR() {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function getClient(id) {
    return store.clients.find((c) => c.id === id);
  }

  function getProduct(id) {
    return store.products.find((p) => p.id === id);
  }

  function saleSubtotal(sale) {
    return (sale.items || []).reduce((acc, it) => acc + Number(it.qty) * Number(it.price), 0);
  }

  function saleTotal(sale) {
    return Math.max(0, saleSubtotal(sale) - (Number(sale.discount) || 0));
  }

  function saleCost(sale) {
    return (sale.items || []).reduce((acc, it) => {
      const prod = getProduct(it.productId);
      const unitCost = prod ? Number(prod.cost) : Number(it.price) * 0.62;
      return acc + unitCost * Number(it.qty);
    }, 0);
  }

  function activeSales() {
    return store.sales.filter((s) => s.status !== "Cancelado");
  }

  function lowStockProducts() {
    return store.products.filter((p) => p.type === "Produto" && p.stock <= p.minStock);
  }

  function addActivity(icon, htmlText) {
    store.activities.unshift({
      id: `ACT-${store.seq.act++}`,
      icon,
      text: htmlText,
      time: `Agora • ${new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`,
    });
    if (store.activities.length > 20) store.activities.length = 20;
  }

  function showToast(message) {
    const container = $("#toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>${escapeHtml(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.classList.add("leaving");
      setTimeout(() => el.remove(), 200);
    }, 2800);
  }

  function openConfirm(title, message, onConfirm, okLabel = "Excluir") {
    $("#confirmTitle").textContent = title;
    $("#confirmMessage").textContent = message;
    $("#confirmOkBtn").textContent = okLabel;
    ui.confirmCallback = onConfirm;
    closeOverlays(true);
    $("#backdrop").classList.add("open");
    $("#confirmModal").classList.add("open");
  }

  function badgeForSaleStatus(status) {
    if (status === "Faturado") return "badge-ok";
    if (status === "Aprovado") return "badge-brand";
    if (status === "Cancelado") return "badge-danger";
    return "badge-warn";
  }

  function badgeForClientStatus(status) {
    if (status === "Ativo") return "badge-ok";
    if (status === "Lead") return "badge-brand";
    return "badge-neutral";
  }

  // ==========================================================================
  // NAVIGATION & OVERLAYS
  // ==========================================================================
  function navigate(viewName) {
    ui.view = viewName;
    $$(".view-panel").forEach((p) => p.classList.toggle("active", p.id === `view-${viewName}`));
    $$(".nav-item").forEach((btn) => btn.classList.toggle("active", btn.dataset.nav === viewName));
    $("#sidebar").classList.remove("open");
    $("#sidebarOverlay").classList.remove("open");
    $("#globalSearchResults").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeOverlays(keepConfirmCallback = false) {
    $("#backdrop").classList.remove("open");
    $$(".drawer, .modal").forEach((el) => el.classList.remove("open"));
    ui.selectedDeliveryId = null;
    ui.selectedClientId = null;
    ui.selectedSaleId = null;
    if (!keepConfirmCallback) ui.confirmCallback = null;
  }

  // ==========================================================================
  // APPLY COMPANY, PROFILE, THEME & WIDGETS
  // ==========================================================================
  function applyBrandAndPrefs() {
    // Company
    $("#tenantAvatar").textContent = initials(store.company.name);
    $("#tenantName").textContent = store.company.name;
    $("#tenantSegment").textContent = `${store.company.segment} • Demo`;
    $("#heroCompanyLabel").textContent = `${store.company.name} • Painel Executivo`;

    $("#cfgCompanyName").value = store.company.name;
    $("#cfgSegment").value = store.company.segment;
    $("#cfgDoc").value = store.company.cnpj || "";
    $("#cfgCity").value = store.company.city || "";
    $("#cfgEmail").value = store.company.email || "";
    $("#cfgGoal").value = store.company.monthlyGoal || 120000;

    // Profile
    const firstName = (store.profile.name || "Gestor").split(/\s+/)[0];
    const uInit = initials(store.profile.name);
    $("#sidebarUserAvatar").textContent = uInit;
    $("#sidebarUserName").textContent = store.profile.name;
    $("#sidebarUserRole").textContent = store.profile.role;
    $("#heroGreeting").textContent = `Olá, ${firstName} — acompanhe vendas, clientes, estoque, entregas e indicadores financeiros integrados em tempo real.`;

    $("#profilePreviewAvatar").textContent = uInit;
    $("#profilePreviewName").textContent = store.profile.name;
    $("#profilePreviewRole").textContent = store.profile.role;
    $("#profilePreviewEmail").textContent = store.profile.email;

    $("#profName").value = store.profile.name;
    $("#profRole").value = store.profile.role;
    $("#profEmail").value = store.profile.email;
    $("#profPhone").value = store.profile.phone || "";
    $("#profDefaultView").value = store.profile.defaultView || "inicio";

    // Theme & Accent (locked to Gestra production identity)
    document.documentElement.setAttribute("data-sidebar-theme", "dark");
    document.documentElement.setAttribute("data-accent", "orange");

    // Ensure all dashboard panels stay visible
    Object.keys(store.prefs.widgets || {}).forEach((id) => {
      const el = $(`#${id}`);
      if (el) el.classList.remove("hidden-widget");
    });
  }

  // ==========================================================================
  // SIDEBAR BADGES & NOTIFICATIONS
  // ==========================================================================
  function renderBadgesAndNotifs() {
    const low = lowStockProducts();
    const pendingDel = store.deliveries.filter((d) => d.status !== "concluida").length;
    const actSales = activeSales().length;

    $("#badgeClientes").textContent = store.clients.length;
    $("#badgeCatalogo").textContent = store.products.length;
    $("#badgeVendas").textContent = actSales;
    $("#badgeEntregas").textContent = pendingDel;

    const estBadge = $("#badgeEstoque");
    estBadge.textContent = low.length > 0 ? `${low.length}!` : store.products.filter((p) => p.type === "Produto").length;
    estBadge.classList.toggle("nav-badge-warn", low.length > 0);

    // Module launcher counters
    $("#modClientesKpi").textContent = `${store.clients.length} cadastrados • ${store.clients.filter((c) => c.status === "Ativo").length} ativos`;
    $("#modCatalogoKpi").textContent = `${store.products.filter((p) => p.type === "Produto").length} produtos • ${store.products.filter((p) => p.type === "Serviço").length} serviços`;
    const revSum = activeSales().reduce((a, s) => a + saleTotal(s), 0);
    $("#modVendasKpi").textContent = `${actSales} vendas ativas • ${BRL.format(revSum)}`;
    $("#modEstoqueKpi").textContent = low.length > 0 ? `${low.length} item(ns) abaixo do mínimo` : "Todos os níveis normais";

    // Notification popover
    const notifs = [];
    low.forEach((p) => notifs.push({ icon: "warn", text: `<strong>${escapeHtml(p.name)}</strong> com estoque baixo (${p.stock}/${p.minStock}).`, time: "Alerta de estoque" }));
    store.deliveries
      .filter((d) => d.status === "em_rota")
      .slice(0, 2)
      .forEach((d) => {
        const c = getClient(d.clientId);
        notifs.push({ icon: "info", text: `<strong>#${d.id}</strong> em rota para ${escapeHtml(c?.name || "cliente")}.`, time: `${d.day}, ${d.time}` });
      });
    store.activities.slice(0, 2).forEach((a) => notifs.push({ icon: a.icon, text: a.text, time: a.time }));

    $("#notifCountLabel").textContent = `${notifs.length} alertas`;
    $("#notifDot").style.display = notifs.length ? "block" : "none";
    $("#notifList").innerHTML = notifs
      .slice(0, 5)
      .map(
        (n) => `
        <div class="notif-item">
          <div class="notif-icon" style="background:${n.icon === "warn" ? "var(--warn-bg)" : "var(--brand-soft)"};color:${n.icon === "warn" ? "var(--warn-text)" : "var(--brand-deep)"}">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <div class="notif-body"><p>${n.text}</p><small>${escapeHtml(n.time)}</small></div>
        </div>
      `
      )
      .join("");
  }

  // ==========================================================================
  // DASHBOARD COMPUTED SERIES, KPIs, SALES CHART & DONUT
  // ==========================================================================
  function getPeriodSeries() {
    const sales = activeSales();
    const liveRev = sales.reduce((a, s) => a + saleTotal(s), 0);
    const liveCount = sales.length;
    const baseRevPrev = store.baselineMonthly.reduce((a, m) => a + m.rev, 0) / Math.max(1, store.baselineMonthly.length);
    const prevMonth = store.baselineMonthly[store.baselineMonthly.length - 1]?.rev || 90000;

    if (ui.period === "7d") {
      const weights = [0.11, 0.14, 0.16, 0.13, 0.2, 0.15, 0.11];
      const labels = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
      const current = weights.map((w) => Math.round(liveRev * 0.42 * w + w * 28000));
      const rev = current.reduce((a, b) => a + b, 0);
      const previous = current.map((v) => Math.round(v * 0.89));
      const prevRev = previous.reduce((a, b) => a + b, 0);
      return { labels, current, previous, rev, prevRev, orders: Math.max(1, Math.round(liveCount * 0.6) + 12), unit: "dia", desc: "últimos 7 dias", goalTarget: Math.round(store.company.monthlyGoal / 4) };
    }
    if (ui.period === "90d") {
      const m = store.baselineMonthly.slice(-2);
      const current = [...m.map((x) => x.rev), Math.round(liveRev + prevMonth * 0.72)];
      const labels = [...m.map((x) => x.label), "Dez (atual)"];
      const rev = current.reduce((a, b) => a + b, 0);
      const previous = current.map((v) => Math.round(v * 0.88));
      const prevRev = previous.reduce((a, b) => a + b, 0);
      return { labels, current, previous, rev, prevRev, orders: liveCount + 186, unit: "mês", desc: "último trimestre", goalTarget: store.company.monthlyGoal * 3 };
    }
    if (ui.period === "12m") {
      const current = [...store.baselineMonthly.map((x) => x.rev), Math.round(liveRev + prevMonth * 0.72)];
      const labels = [...store.baselineMonthly.map((x) => x.label), "Dez"];
      const rev = current.reduce((a, b) => a + b, 0);
      const previous = current.map((v) => Math.round(v * 0.85));
      const prevRev = previous.reduce((a, b) => a + b, 0);
      return { labels, current, previous, rev, prevRev, orders: liveCount + 520, unit: "mês", desc: "últimos 6 meses", goalTarget: store.company.monthlyGoal * 6 };
    }
    // 30d default — anchored directly to real active sales
    const curPoints = [0.68, 0.74, 0.81, 0.86, 0.92, 1.0].map((f, idx, arr) =>
      idx === arr.length - 1 ? Math.round(liveRev) : Math.round((liveRev * 0.65 * f) / arr.length + baseRevPrev * 0.09 * f)
    );
    const total30 = liveRev;
    const labels = ["S1", "S2", "S3", "S4", "S5", "Atual"];
    const previous = curPoints.map((v) => Math.round(v * 0.86));
    const prevRev = Math.round(total30 * 0.86);
    return { labels, current: curPoints, previous, rev: total30, prevRev, orders: liveCount, unit: "semana", desc: "vendas ativas no período", goalTarget: store.company.monthlyGoal };
  }

  function renderMiniBars(id, values) {
    const el = $(id);
    if (!el) return;
    const max = Math.max(1, ...values);
    el.innerHTML = values
      .slice(-7)
      .map((v, i, arr) => {
        const h = Math.max(18, Math.round((v / max) * 100));
        const cls = i === arr.length - 1 ? "hi" : i === arr.length - 2 ? "mid" : "";
        return `<span class="${cls}" style="height:${h}%"></span>`;
      })
      .join("");
  }

  function renderKPIs() {
    const series = getPeriodSeries();
    const deltaPct = series.prevRev > 0 ? (((series.rev - series.prevRev) / series.prevRev) * 100).toFixed(1).replace(".", ",") : "0,0";
    const sign = series.rev >= series.prevRev ? "+" : "";
    const ticket = series.orders > 0 ? Math.round(series.rev / series.orders) : 0;
    const pendingDeliveries = store.deliveries.filter((d) => d.status !== "concluida").length;
    const low = lowStockProducts();
    const totalUnits = store.products.filter((p) => p.type === "Produto").reduce((a, p) => a + p.stock, 0);

    $("#kpiRevVal").textContent = BRL.format(series.rev);
    $("#kpiRevTrend").textContent = `${sign}${deltaPct}%`;
    $("#kpiRevMeta").textContent = `vs. ${BRL.format(series.prevRev)} anterior`;

    $("#kpiOrdersVal").textContent = series.orders;
    $("#kpiOrdersTrend").textContent = `${activeSales().filter((s) => s.status === "Faturado").length} fat.`;
    $("#kpiOrdersMeta").textContent = `${pendingDeliveries} entregas/OS na fila`;

    $("#kpiTicketVal").textContent = BRL.format(ticket);
    $("#kpiTicketTrend").textContent = `${store.clients.filter((c) => c.status === "Ativo").length} cli.`;
    $("#kpiTicketMeta").textContent = "Baseado nas vendas ativas";

    $("#kpiStockVal").textContent = low.length;
    const sb = $("#kpiStockBadge");
    sb.textContent = low.length > 0 ? "Atenção" : "Saudável";
    sb.className = `trend-pill ${low.length > 0 ? "trend-warn" : "trend-up"}`;
    $("#kpiStockMeta").textContent = `${totalUnits} unidades em estoque`;

    renderMiniBars("#barsRev", series.current);
    renderMiniBars("#barsOrders", [22, 28, 25, 34, 30, 42, Math.max(12, series.orders * 4)]);
    renderMiniBars("#barsTicket", series.current.map((v) => Math.max(10, v * 0.6)));
    renderMiniBars("#barsFiscal", store.products.filter((p) => p.type === "Produto").map((p) => Math.max(5, p.stock)));
  }

  function smoothPath(points) {
    if (!points.length) return "";
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i === 0 ? i : i - 1];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2 < points.length ? i + 2 : i + 1];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function renderSalesChart() {
    const svg = $("#salesChartSvg");
    const s = getPeriodSeries();
    const { current, previous, labels, rev, prevRev, desc, unit, goalTarget } = s;

    const deltaPct = prevRev > 0 ? (((rev - prevRev) / prevRev) * 100).toFixed(1).replace(".", ",") : "0,0";
    $("#chartSubtitle").textContent = `Evolução integrada (${desc})`;
    $("#chartTotal").textContent = BRL.format(rev);
    $("#chartDelta").textContent = `+${deltaPct}% vs. anterior`;
    $("#legendPrev").style.opacity = ui.compare ? "1" : "0.35";

    const maxVal = Math.max(1000, ...current, ...previous) * 1.15;
    const minVal = Math.max(0, Math.min(...current, ...previous) * 0.65);
    const span = Math.max(1, maxVal - minVal);

    const bestIdx = current.indexOf(Math.max(...current));
    const avg = Math.round(current.reduce((a, b) => a + b, 0) / current.length);
    const goalPct = goalTarget > 0 ? Math.round((rev / goalTarget) * 100) : 0;

    $("#statBest").textContent = `${labels[bestIdx]} • ${BRL.format(current[bestIdx])}`;
    $("#statAvg").textContent = `${BRL.format(avg)} / ${unit}`;
    $("#statGoalLabel").textContent = `Meta (${goalPct}% de ${BRL.format(goalTarget)})`;
    $("#goalBarFill").style.width = `${Math.min(100, goalPct)}%`;

    const W = 720, H = 245, padL = 56, padR = 18, padT = 18, padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const xAt = (i) => padL + (plotW * i) / Math.max(1, current.length - 1);
    const yAt = (val) => padT + plotH - ((val - minVal) / span) * plotH;

    const curPts = current.map((v, i) => ({ x: xAt(i), y: yAt(v), v, label: labels[i], prev: previous[i] }));
    const prevPts = previous.map((v, i) => ({ x: xAt(i), y: yAt(v), v }));

    const linePath = smoothPath(curPts);
    const areaPath = `${linePath} L ${curPts[curPts.length - 1].x} ${padT + plotH} L ${curPts[0].x} ${padT + plotH} Z`;
    const prevPath = smoothPath(prevPts);
    const brand = getComputedStyle(document.documentElement).getPropertyValue("--brand").trim() || "#ff6b1a";

    let gridHtml = "";
    for (let k = 0; k <= 4; k++) {
      const y = padT + (plotH * k) / 4;
      const val = maxVal - (span * k) / 4;
      const txt = val >= 1000 ? `R$ ${(val / 1000).toFixed(0)}k` : `R$ ${Math.round(val)}`;
      gridHtml += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgba(28,20,14,0.075)" stroke-dasharray="3 3"/>
                   <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#75685d" font-size="11" font-family="Instrument Sans, sans-serif" style="font-variant-numeric:tabular-nums">${txt}</text>`;
    }
    const xLabelsHtml = labels.map((lbl, i) => `<text x="${xAt(i).toFixed(1)}" y="${H - 7}" text-anchor="middle" fill="#75685d" font-size="11" font-family="Instrument Sans, sans-serif">${lbl}</text>`).join("");
    const bandW = plotW / Math.max(1, curPts.length - 1);
    const hitsHtml = curPts.map((pt, i) => `<rect class="chart-hit" data-idx="${i}" x="${(pt.x - bandW / 2).toFixed(1)}" y="${padT}" width="${bandW.toFixed(1)}" height="${plotH}" fill="transparent" style="cursor:crosshair"/>`).join("");
    const last = curPts[curPts.length - 1];

    svg.innerHTML = `
      <defs>
        <linearGradient id="gestraAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${brand}" stop-opacity="0.20"/>
          <stop offset="100%" stop-color="${brand}" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      ${gridHtml}${xLabelsHtml}
      <path d="${areaPath}" fill="url(#gestraAreaGrad)"/>
      ${ui.compare ? `<path d="${prevPath}" fill="none" stroke="#a8998c" stroke-width="1.75" stroke-dasharray="4 4" stroke-linecap="round"/>` : ""}
      <path d="${linePath}" fill="none" stroke="${brand}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <line id="hoverGuide" x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" stroke="${brand}" stroke-opacity="0" stroke-width="1.25" stroke-dasharray="3 3"/>
      <circle id="hoverDot" cx="${last.x}" cy="${last.y}" r="5" fill="#fff" stroke="${brand}" stroke-width="2.6"/>
      ${hitsHtml}
    `;

    const tooltip = $("#chartTooltip");
    const container = $("#salesChartContainer");
    const guide = $("#hoverGuide", svg);
    const dot = $("#hoverDot", svg);

    $$(".chart-hit", svg).forEach((hit) => {
      hit.addEventListener("mouseenter", () => {
        const pt = curPts[Number(hit.dataset.idx)];
        guide.setAttribute("x1", pt.x);
        guide.setAttribute("x2", pt.x);
        guide.setAttribute("stroke-opacity", "0.55");
        dot.setAttribute("cx", pt.x);
        dot.setAttribute("cy", pt.y);
        dot.setAttribute("r", "7");
        $("#ttLabel").textContent = pt.label;
        $("#ttVal").textContent = BRL.format(pt.v);
        $("#ttPrev").textContent = ui.compare ? `Anterior: ${BRL.format(pt.prev)}` : "Período atual";
        const rect = container.getBoundingClientRect();
        tooltip.style.left = `${Math.max(82, Math.min(rect.width - 82, (pt.x / W) * rect.width))}px`;
        tooltip.style.top = `${Math.max(58, (pt.y / H) * rect.height)}px`;
        tooltip.classList.add("visible");
      });
    });

    svg.addEventListener("mouseleave", () => {
      guide.setAttribute("stroke-opacity", "0");
      dot.setAttribute("cx", last.x);
      dot.setAttribute("cy", last.y);
      dot.setAttribute("r", "5");
      tooltip.classList.remove("visible");
    });
  }

  function computeCategoryTotals() {
    const map = { Produtos: 0, Serviços: 0, Recorrente: 0, Outros: 0 };
    activeSales().forEach((s) => {
      (s.items || []).forEach((it) => {
        const prod = getProduct(it.productId);
        const cat = prod?.category && map[prod.category] !== undefined ? prod.category : "Produtos";
        map[cat] += Number(it.qty) * Number(it.price);
      });
    });
    return map;
  }

  function renderDonut() {
    const svg = $("#donutSvg");
    const legend = $("#donutLegend");
    const brand = getComputedStyle(document.documentElement).getPropertyValue("--brand").trim() || "#ff6b1a";
    const colors = { Produtos: brand, Serviços: "#241c17", Recorrente: "#ff9f68", Outros: "#d8cdc0" };
    const totals = computeCategoryTotals();
    const grand = Object.values(totals).reduce((a, b) => a + b, 0) || 1;
    const items = Object.entries(totals)
      .filter(([, v]) => v > 0)
      .map(([key, value]) => ({ key, value, pct: Math.round((value / grand) * 100), color: colors[key] }));

    const r = 68, cx = 100, cy = 100, c = 2 * Math.PI * r;
    let offset = 0;
    svg.innerHTML = items
      .map((item) => {
        const dash = (item.value / grand) * c;
        const isActive = !ui.activeDonutKey || ui.activeDonutKey === item.key;
        const el = `<circle class="donut-slice" data-key="${item.key}" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${item.color}" stroke-width="${ui.activeDonutKey === item.key ? 28 : 22}" stroke-dasharray="${dash.toFixed(2)} ${(c - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})" opacity="${isActive ? 1 : 0.28}" style="cursor:pointer;transition:stroke-width 180ms ease, opacity 180ms ease"/>`;
        offset += dash;
        return el;
      })
      .join("");

    const active = items.find((i) => i.key === ui.activeDonutKey);
    $("#donutCenterVal").textContent = active ? `${active.pct}%` : BRL.format(grand === 1 && activeSales().length === 0 ? 0 : grand);
    $("#donutCenterLabel").textContent = active ? active.key : "Total em vendas";

    legend.innerHTML = items
      .map(
        (item) => `
        <button type="button" class="donut-legend-row ${ui.activeDonutKey === item.key ? "active" : ""}" data-key="${item.key}">
          <div class="donut-legend-left"><span class="swatch" style="background:${item.color}"></span><span>${item.key}</span></div>
          <div class="donut-legend-val"><strong>${item.pct}%</strong><span>${BRL.format(item.value)}</span></div>
        </button>
      `
      )
      .join("");

    $$("[data-key]", svg).concat($$("[data-key]", legend)).forEach((el) => {
      el.addEventListener("click", () => {
        ui.activeDonutKey = ui.activeDonutKey === el.dataset.key ? null : el.dataset.key;
        renderDonut();
      });
    });
  }

  function renderFeaturedDeliveries() {
    const list = $("#featuredDeliveryList");
    let items = store.deliveries.filter((d) => d.status !== "concluida");
    if (ui.deliveryFilter !== "todas") items = items.filter((d) => d.status === ui.deliveryFilter);

    const totalQueue = store.deliveries.filter((d) => d.status !== "concluida").length;
    const enRoute = store.deliveries.filter((d) => d.status === "em_rota").length;
    $("#deliveriesCountPill").textContent = `${totalQueue} na fila`;
    $("#deliveriesSummary").innerHTML = `<strong>${enRoute} em rota</strong> • SLA médio 98% no prazo`;

    if (!items.length) {
      list.innerHTML = `<div class="empty-state" style="padding:26px 12px"><strong>Fila limpa</strong><p style="margin:0">Nenhuma entrega nesta categoria.</p></div>`;
      return;
    }

    list.innerHTML = items
      .slice(0, 5)
      .map((d) => {
        const meta = STATUS_META[d.status];
        const cli = getClient(d.clientId);
        const sale = store.sales.find((s) => s.id === d.orderId);
        const val = sale ? saleTotal(sale) : 0;
        return `
          <button class="delivery-item" data-delivery-id="${d.id}" type="button">
            <div class="delivery-time"><strong>${d.time}</strong><span>${d.day}</span></div>
            <div class="delivery-body">
              <div class="delivery-title">${escapeHtml(cli?.name || "Cliente Demo")}</div>
              <div class="delivery-meta">#${d.id} • ${escapeHtml(d.summary)}</div>
            </div>
            <div class="delivery-right">
              <span class="badge ${meta.badge}">${meta.label}</span>
              <span class="cell-sub tabular">${BRL.format(val)}</span>
            </div>
          </button>
        `;
      })
      .join("");

    $$(".delivery-item", list).forEach((btn) => btn.addEventListener("click", () => openDeliveryDrawer(btn.dataset.deliveryId)));
  }

  function renderRecentAndActivities() {
    $("#recentMovementsBody").innerHTML = store.sales
      .slice(0, 5)
      .map((s) => {
        const cli = getClient(s.clientId);
        return `
          <tr tabindex="0" role="button" aria-label="Ver pedido #${escapeHtml(s.id)}" data-open-sale="${s.id}">
            <td><span class="cell-code" translate="no">#${s.id}</span></td>
            <td><div class="cell-main">${escapeHtml(cli?.name || "Cliente removido")}</div></td>
            <td class="tabular">${formatDateBR(s.date)}</td>
            <td class="text-right tabular"><strong>${BRL_FULL.format(saleTotal(s))}</strong></td>
            <td><span class="badge ${badgeForSaleStatus(s.status)}">${s.status}</span></td>
          </tr>
        `;
      })
      .join("");
    $$("[data-open-sale]", $("#recentMovementsBody")).forEach((tr) => {
      tr.addEventListener("click", () => openSaleDrawer(tr.dataset.openSale));
      tr.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openSaleDrawer(tr.dataset.openSale);
        }
      });
    });

    const iconChar = { ok: "✓", warn: "!", info: "●", danger: "×" };
    $("#activityFeed").innerHTML = store.activities
      .slice(0, 6)
      .map(
        (a) => `
        <div class="activity-row">
          <div class="activity-dot ${a.icon || "info"}" aria-hidden="true">${iconChar[a.icon] || "●"}</div>
          <div class="activity-text"><p>${a.text}</p><small>${escapeHtml(a.time)}</small></div>
        </div>
      `
      )
      .join("");
  }

  // ==========================================================================
  // MODULE 2: CLIENTES (FULL CRUD)
  // ==========================================================================
  function renderClients() {
    const q = ui.clientSearch.trim().toLowerCase();
    const list = store.clients.filter((c) => {
      if (ui.clientFilter !== "todos" && c.status !== ui.clientFilter) return false;
      if (!q) return true;
      return [c.name, c.doc, c.email, c.city, c.phone].some((f) => (f || "").toLowerCase().includes(q));
    });

    const actives = store.clients.filter((c) => c.status === "Ativo").length;
    const leads = store.clients.filter((c) => c.status === "Lead").length;
    const totalRev = activeSales().reduce((a, s) => a + saleTotal(s), 0);
    const avg = store.clients.length ? Math.round(totalRev / store.clients.length) : 0;

    $("#cliTotalKpi").textContent = store.clients.length;
    $("#cliActiveKpi").textContent = actives;
    $("#cliLeadsKpi").textContent = leads;
    $("#cliAvgRevKpi").textContent = BRL.format(avg);

    const body = $("#clientsTableBody");
    if (!list.length) {
      body.innerHTML = `<tr><td colspan="7"><div class="empty-state"><strong>Nenhum cliente encontrado</strong><p>Ajuste a busca ou cadastre uma nova conta.</p></div></td></tr>`;
      return;
    }

    body.innerHTML = list
      .map((c) => {
        const spent = activeSales()
          .filter((s) => s.clientId === c.id)
          .reduce((a, s) => a + saleTotal(s), 0);
        return `
          <tr>
            <td>
              <div class="entity-cell">
                <div class="entity-avatar">${initials(c.name)}</div>
                <div>
                  <div class="cell-main">${escapeHtml(c.name)}</div>
                  <div class="cell-sub">${escapeHtml(c.id)}</div>
                </div>
              </div>
            </td>
            <td class="tabular">${escapeHtml(c.doc || "—")}</td>
            <td><div class="cell-main" style="font-weight:500">${escapeHtml(c.email)}</div><div class="cell-sub">${escapeHtml(c.phone || "")}</div></td>
            <td class="nowrap">${escapeHtml(c.city || "—")}</td>
            <td class="text-right tabular"><strong>${BRL_FULL.format(spent)}</strong></td>
            <td><span class="badge ${badgeForClientStatus(c.status)}">${c.status}</span></td>
            <td class="text-right">
              <div class="row-actions">
                <button class="row-btn brand" data-view-client="${c.id}" title="Ver histórico" aria-label="Ver histórico de ${escapeHtml(c.name)}"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg></button>
                <button class="row-btn" data-edit-client="${c.id}" title="Editar" aria-label="Editar ${escapeHtml(c.name)}"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>
                <button class="row-btn danger" data-del-client="${c.id}" title="Excluir" aria-label="Excluir ${escapeHtml(c.name)}"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg></button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    $$("[data-view-client]", body).forEach((b) => b.addEventListener("click", () => openClientDrawer(b.dataset.viewClient)));
    $$("[data-edit-client]", body).forEach((b) => b.addEventListener("click", () => openClientModal(b.dataset.editClient)));
    $$("[data-del-client]", body).forEach((b) => b.addEventListener("click", () => deleteClient(b.dataset.delClient)));
  }

  function openClientModal(id = null) {
    closeOverlays();
    const cli = id ? getClient(id) : null;
    $("#clientModalTitle").textContent = cli ? `Editar cliente • ${cli.id}` : "Novo cliente";
    $("#cliId").value = cli?.id || "";
    $("#cliName").value = cli?.name || "";
    $("#cliDoc").value = cli?.doc || "";
    $("#cliEmail").value = cli?.email || "";
    $("#cliPhone").value = cli?.phone || "";
    $("#cliCity").value = cli?.city || "";
    $("#cliAddress").value = cli?.address || "";
    $("#cliStatus").value = cli?.status || "Ativo";
    $("#cliNotes").value = cli?.notes || "";
    $("#backdrop").classList.add("open");
    $("#clientModal").classList.add("open");
    setTimeout(() => $("#cliName").focus(), 100);
  }

  function openClientDrawer(id) {
    const c = getClient(id);
    if (!c) return;
    ui.selectedClientId = id;
    const history = store.sales.filter((s) => s.clientId === id);
    const total = history.filter((s) => s.status !== "Cancelado").reduce((a, s) => a + saleTotal(s), 0);

    $("#clientDrawerTitle").textContent = c.name;
    $("#clientDrawerBody").innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
        <span class="badge ${badgeForClientStatus(c.status)}">${c.status}</span>
        <span class="cell-sub">${c.id} • ${escapeHtml(c.doc || "Sem documento")}</span>
      </div>
      <div class="detail-kv">
        <div class="kv-box"><span>Total comprado</span><strong class="tabular">${BRL_FULL.format(total)}</strong></div>
        <div class="kv-box"><span>Pedidos</span><strong>${history.length} registro(s)</strong></div>
        <div class="kv-box"><span>E-mail</span><strong style="font-size:12px;word-break:break-word">${escapeHtml(c.email)}</strong></div>
        <div class="kv-box"><span>Telefone</span><strong>${escapeHtml(c.phone || "—")}</strong></div>
      </div>
      <div class="kv-box" style="margin-bottom:16px">
        <span>Endereço & Cidade</span>
        <strong>${escapeHtml(c.address || "—")} ${c.city ? `• ${escapeHtml(c.city)}` : ""}</strong>
      </div>
      ${c.notes ? `<div class="kv-box" style="margin-bottom:16px"><span>Observações</span><strong style="font-weight:500">${escapeHtml(c.notes)}</strong></div>` : ""}
      <strong style="font-size:13px;display:block;margin-bottom:10px">Histórico de compras</strong>
      ${
        history.length
          ? `<div class="activity-list">${history
              .map(
                (s) => `
              <div class="activity-row" style="justify-content:space-between;align-items:center">
                <div><strong>#${s.id}</strong><div class="cell-sub">${formatDateBR(s.date)} • ${s.payment}</div></div>
                <div style="text-align:right"><strong class="tabular">${BRL_FULL.format(saleTotal(s))}</strong><div><span class="badge ${badgeForSaleStatus(s.status)}">${s.status}</span></div></div>
              </div>
            `
              )
              .join("")}</div>`
          : `<p class="cell-sub">Nenhuma venda registrada para este cliente ainda.</p>`
      }
    `;
    $("#backdrop").classList.add("open");
    $("#clientDrawer").classList.add("open");
  }

  function deleteClient(id) {
    const c = getClient(id);
    if (!c) return;
    const count = store.sales.filter((s) => s.clientId === id).length;
    openConfirm(
      "Excluir cliente?",
      `Deseja remover “${c.name}”?${count ? ` Existem ${count} venda(s) vinculadas que permanecerão no histórico.` : ""}`,
      () => {
        store.clients = store.clients.filter((x) => x.id !== id);
        addActivity("danger", `Cliente <strong>${escapeHtml(c.name)}</strong> excluído.`);
        saveStore();
        renderAll();
        showToast("Cliente excluído.");
      }
    );
  }

  // ==========================================================================
  // MODULE 3: PRODUTOS & SERVIÇOS (FULL CRUD)
  // ==========================================================================
  function renderCatalog() {
    const q = ui.catalogSearch.trim().toLowerCase();
    const list = store.products.filter((p) => {
      if (ui.catalogFilter !== "todos" && p.type !== ui.catalogFilter) return false;
      if (!q) return true;
      return [p.sku, p.name, p.category, p.type].some((f) => (f || "").toLowerCase().includes(q));
    });

    const prods = store.products.filter((p) => p.type === "Produto");
    const servs = store.products.filter((p) => p.type === "Serviço");
    const avgMargin = store.products.length
      ? Math.round(store.products.reduce((a, p) => a + (p.price > 0 ? ((p.price - p.cost) / p.price) * 100 : 0), 0) / store.products.length)
      : 0;

    $("#catTotalKpi").textContent = store.products.length;
    $("#catProdKpi").textContent = prods.length;
    $("#catServKpi").textContent = servs.length;
    $("#catMarginKpi").textContent = `${avgMargin}%`;

    const body = $("#catalogTableBody");
    if (!list.length) {
      body.innerHTML = `<tr><td colspan="9"><div class="empty-state"><strong>Nenhum item encontrado</strong><p>Cadastre um novo produto ou serviço para começar.</p></div></td></tr>`;
      return;
    }

    body.innerHTML = list
      .map((p) => {
        const margin = p.price > 0 ? Math.round(((p.price - p.cost) / p.price) * 100) : 0;
        const stockCell =
          p.type === "Serviço"
            ? `<span class="cell-sub">Não aplica</span>`
            : `<span class="badge ${p.stock === 0 ? "badge-danger" : p.stock <= p.minStock ? "badge-warn" : "badge-ok"}">${p.stock} un</span>`;
        return `
          <tr>
            <td><div class="cell-main">${escapeHtml(p.name)}</div><div class="cell-sub tabular" translate="no">${escapeHtml(p.sku)}</div></td>
            <td><span class="badge ${p.type === "Produto" ? "badge-brand" : "badge-info"}">${p.type}</span></td>
            <td>${escapeHtml(p.category)}</td>
            <td class="text-right tabular">${BRL_FULL.format(p.cost)}</td>
            <td class="text-right tabular"><strong>${BRL_FULL.format(p.price)}</strong></td>
            <td class="text-right tabular">${margin}%</td>
            <td>${stockCell}</td>
            <td><span class="badge ${p.status === "Ativo" ? "badge-ok" : "badge-neutral"}">${p.status}</span></td>
            <td class="text-right">
              <div class="row-actions">
                <button class="row-btn" data-edit-prod="${p.id}" title="Editar" aria-label="Editar ${escapeHtml(p.name)}"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>
                <button class="row-btn danger" data-del-prod="${p.id}" title="Excluir" aria-label="Excluir ${escapeHtml(p.name)}"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg></button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    $$("[data-edit-prod]", body).forEach((b) => b.addEventListener("click", () => openProductModal(b.dataset.editProd)));
    $$("[data-del-prod]", body).forEach((b) => b.addEventListener("click", () => deleteProduct(b.dataset.delProd)));
  }

  function openProductModal(id = null) {
    closeOverlays();
    const p = id ? getProduct(id) : null;
    $("#productModalTitle").textContent = p ? `Editar • ${p.sku}` : "Novo item do catálogo";
    $("#prodId").value = p?.id || "";
    $("#prodSku").value = p?.sku || `PRD-${store.seq.product}`;
    $("#prodType").value = p?.type || "Produto";
    $("#prodName").value = p?.name || "";
    $("#prodCategory").value = p?.category || "Produtos";
    $("#prodStatus").value = p?.status || "Ativo";
    $("#prodCost").value = p?.cost ?? 0;
    $("#prodPrice").value = p?.price ?? "";
    $("#prodStock").value = p?.stock ?? 10;
    $("#prodMinStock").value = p?.minStock ?? 5;
    toggleProductStockFields();
    $("#backdrop").classList.add("open");
    $("#productModal").classList.add("open");
    setTimeout(() => $("#prodName").focus(), 100);
  }

  function toggleProductStockFields() {
    const isProd = $("#prodType").value === "Produto";
    $("#prodStockFields").style.display = isProd ? "grid" : "none";
  }

  function deleteProduct(id) {
    const p = getProduct(id);
    if (!p) return;
    openConfirm("Excluir item do catálogo?", `Remover “${p.name}” (${p.sku}) do catálogo?`, () => {
      store.products = store.products.filter((x) => x.id !== id);
      addActivity("danger", `Item <strong>${escapeHtml(p.name)}</strong> removido do catálogo.`);
      saveStore();
      renderAll();
      showToast("Item excluído do catálogo.");
    });
  }

  // ==========================================================================
  // MODULE 4: VENDAS (MULTI-ITEM, EDIT, STATUS, CANCEL, DELETE)
  // ==========================================================================
  function renderSales() {
    const q = ui.salesSearch.trim().toLowerCase();
    const list = store.sales.filter((s) => {
      if (ui.salesFilter !== "todos" && s.status !== ui.salesFilter) return false;
      if (!q) return true;
      const cli = getClient(s.clientId);
      return [s.id, cli?.name, s.payment, s.status].some((f) => (f || "").toLowerCase().includes(q));
    });

    const active = activeSales();
    $("#vendasTotalVal").textContent = BRL.format(active.reduce((a, s) => a + saleTotal(s), 0));
    $("#vendasBilledVal").textContent = store.sales.filter((s) => s.status === "Faturado").length;
    $("#vendasApprovedVal").textContent = store.sales.filter((s) => s.status === "Aprovado").length;
    $("#vendasPendingVal").textContent = store.sales.filter((s) => s.status === "Orçamento").length;

    const body = $("#salesTableBody");
    if (!list.length) {
      body.innerHTML = `<tr><td colspan="8"><div class="empty-state"><strong>Nenhuma venda encontrada</strong><p>Clique em “+ Nova venda” para registrar um pedido integrado.</p></div></td></tr>`;
      return;
    }

    body.innerHTML = list
      .map((s) => {
        const cli = getClient(s.clientId);
        const qtyItems = (s.items || []).reduce((a, i) => a + Number(i.qty), 0);
        return `
          <tr>
            <td><span class="cell-code" translate="no">#${s.id}</span></td>
            <td><div class="cell-main">${escapeHtml(cli?.name || "Cliente removido")}</div><div class="cell-sub tabular">${s.invoiceNum ? escapeHtml(s.invoiceNum) : "Sem NF-e"}</div></td>
            <td class="tabular">${qtyItems} un • ${(s.items || []).length} linha(s)</td>
            <td>${escapeHtml(s.payment)}</td>
            <td class="tabular">${formatDateBR(s.date)}</td>
            <td class="text-right tabular"><strong>${BRL_FULL.format(saleTotal(s))}</strong></td>
            <td><span class="badge ${badgeForSaleStatus(s.status)}">${s.status}</span></td>
            <td class="text-right">
              <div class="row-actions">
                <button class="row-btn brand" data-view-sale="${s.id}" title="Ver detalhes" aria-label="Ver detalhes do pedido #${escapeHtml(s.id)}"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg></button>
                <button class="row-btn" data-edit-sale="${s.id}" title="Editar" aria-label="Editar pedido #${escapeHtml(s.id)}"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>
                <button class="row-btn danger" data-del-sale="${s.id}" title="Excluir" aria-label="Excluir pedido #${escapeHtml(s.id)}"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg></button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    $$("[data-view-sale]", body).forEach((b) => b.addEventListener("click", () => openSaleDrawer(b.dataset.viewSale)));
    $$("[data-edit-sale]", body).forEach((b) => b.addEventListener("click", () => openSaleModal(b.dataset.editSale)));
    $$("[data-del-sale]", body).forEach((b) => b.addEventListener("click", () => deleteSale(b.dataset.delSale)));
  }

  function addSaleLineRow(item = null) {
    const box = $("#saleLineItems");
    const prodOptions = store.products
      .map((p) => `<option value="${p.id}" ${item?.productId === p.id ? "selected" : ""}>${escapeHtml(p.name)} (${p.type === "Produto" ? `${p.stock} em est.` : "Serviço"})</option>`)
      .join("");
    const firstProd = item ? getProduct(item.productId) : store.products[0];
    const row = document.createElement("div");
    row.className = "line-item-row";
    row.innerHTML = `
      <select class="form-control line-prod" name="lineProd" aria-label="Produto ou serviço">${prodOptions}</select>
      <input class="form-control line-qty" name="lineQty" aria-label="Quantidade" type="number" inputmode="numeric" min="1" step="1" value="${item?.qty || 1}" title="Quantidade" autocomplete="off" />
      <input class="form-control line-price" name="linePrice" aria-label="Preço unitário" type="number" inputmode="decimal" min="0" step="0.01" value="${item?.price ?? firstProd?.price ?? 0}" title="Preço unitário" autocomplete="off" />
      <span class="line-subtotal">R$ 0,00</span>
      <button type="button" class="row-btn danger line-remove" title="Remover item" aria-label="Remover item">×</button>
    `;
    box.appendChild(row);

    const sel = $(".line-prod", row);
    const priceIn = $(".line-price", row);
    sel.addEventListener("change", () => {
      const p = getProduct(sel.value);
      if (p) priceIn.value = p.price;
      recalcSaleModalTotals();
    });
    $(".line-qty", row).addEventListener("input", recalcSaleModalTotals);
    priceIn.addEventListener("input", recalcSaleModalTotals);
    $(".line-remove", row).addEventListener("click", () => {
      if ($$(".line-item-row", box).length > 1) {
        row.remove();
        recalcSaleModalTotals();
      }
    });
    recalcSaleModalTotals();
  }

  function recalcSaleModalTotals() {
    let sub = 0;
    const warnings = [];
    $$("#saleLineItems .line-item-row").forEach((row) => {
      const pid = $(".line-prod", row).value;
      const qty = Math.max(0, Number($(".line-qty", row).value) || 0);
      const price = Math.max(0, Number($(".line-price", row).value) || 0);
      const lineSub = qty * price;
      sub += lineSub;
      $(".line-subtotal", row).textContent = BRL_FULL.format(lineSub);
      const p = getProduct(pid);
      if (p && p.type === "Produto" && qty > p.stock && !$("#saleEditId").value) {
        warnings.push(`${p.name}: pedido ${qty}, saldo ${p.stock}`);
      }
    });
    const discount = Math.max(0, Number($("#saleDiscount").value) || 0);
    const total = Math.max(0, sub - discount);
    $("#saleSubtotalLabel").textContent = BRL_FULL.format(sub);
    $("#saleDiscountLabel").textContent = BRL_FULL.format(discount);
    $("#saleTotalLabel").textContent = BRL_FULL.format(total);
    $("#saleStockWarning").textContent = warnings.length ? `Aviso de estoque: ${warnings.join(" • ")}` : "";
  }

  function openSaleModal(editId = null, presetClientId = null) {
    if (!store.clients.length || !store.products.length) {
      showToast("Cadastre ao menos 1 cliente e 1 produto/serviço antes de vender.");
      return;
    }
    closeOverlays();
    const sale = editId ? store.sales.find((s) => s.id === editId) : null;
    $("#saleModalTitle").textContent = sale ? `Editar pedido #${sale.id}` : "Registrar nova venda";
    $("#saleSubmitBtn").textContent = sale ? "Atualizar venda" : "Confirmar venda";
    $("#saleEditId").value = sale?.id || "";

    $("#saleClientSelect").innerHTML = store.clients
      .map((c) => `<option value="${c.id}" ${(sale?.clientId || presetClientId) === c.id ? "selected" : ""}>${escapeHtml(c.name)}</option>`)
      .join("");
    $("#salePayment").value = sale?.payment || "Pix";
    $("#saleStatus").value = sale?.status && sale.status !== "Cancelado" ? sale.status : "Aprovado";
    $("#saleDiscount").value = sale?.discount || 0;

    $("#saleAutomationsBox").style.display = sale ? "none" : "block";
    $("#saleLineItems").innerHTML = "";
    if (sale && sale.items?.length) {
      sale.items.forEach((it) => addSaleLineRow(it));
    } else {
      addSaleLineRow();
    }

    $("#backdrop").classList.add("open");
    $("#saleModal").classList.add("open");
  }

  function openSaleDrawer(id) {
    const s = store.sales.find((x) => x.id === id);
    if (!s) return;
    ui.selectedSaleId = id;
    const cli = getClient(s.clientId);
    const total = saleTotal(s);
    const sub = saleSubtotal(s);
    const profit = total - saleCost(s);
    const nextMap = { Orçamento: "Aprovado", Aprovado: "Faturado" };
    const nextStatus = nextMap[s.status];

    $("#saleDrawerTitle").textContent = `Pedido #${s.id}`;
    $("#saleDrawerBody").innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <span class="badge ${badgeForSaleStatus(s.status)}">${s.status}</span>
        <span class="cell-sub">${formatDateBR(s.date)} • ${escapeHtml(s.payment)}</span>
      </div>
      <h4 style="margin:0 0 4px;font-size:18px">${escapeHtml(cli?.name || "Cliente removido")}</h4>
      <p class="cell-sub" style="margin:0 0 14px">${s.invoiceNum ? `Nota vinculada: ${s.invoiceNum}` : "Aguardando emissão fiscal"}</p>

      <div class="detail-kv">
        <div class="kv-box"><span>Total</span><strong class="tabular">${BRL_FULL.format(total)}</strong></div>
        <div class="kv-box"><span>Margem estimada</span><strong class="tabular">${BRL_FULL.format(profit)}</strong></div>
        <div class="kv-box"><span>Subtotal</span><strong class="tabular">${BRL_FULL.format(sub)}</strong></div>
        <div class="kv-box"><span>Desconto</span><strong class="tabular">${BRL_FULL.format(s.discount || 0)}</strong></div>
      </div>

      <strong style="font-size:13px;display:block;margin:14px 0 8px">Itens do pedido</strong>
      <div class="activity-list">
        ${(s.items || [])
          .map((it) => {
            const p = getProduct(it.productId);
            return `
              <div class="activity-row" style="justify-content:space-between">
                <div><strong>${escapeHtml(p?.name || "Item removido")}</strong><div class="cell-sub">${it.qty} × ${BRL_FULL.format(it.price)}</div></div>
                <strong class="tabular">${BRL_FULL.format(it.qty * it.price)}</strong>
              </div>
            `;
          })
          .join("")}
      </div>

      ${
        s.status !== "Cancelado"
          ? `<button class="btn btn-secondary btn-sm" id="cancelSaleInsideDrawer" style="margin-top:16px;color:var(--danger-text);border-color:rgba(217,67,54,0.3)">Cancelar venda ${s.stockDeducted ? "(estorna estoque)" : ""}</button>`
          : ""
      }
    `;

    const adv = $("#saleDrawerAdvanceBtn");
    adv.textContent = nextStatus ? `Mover para ${nextStatus} →` : s.status;
    adv.disabled = !nextStatus;
    adv.style.opacity = nextStatus ? "1" : "0.5";

    const cancelBtn = $("#cancelSaleInsideDrawer");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        openConfirm(
          `Cancelar pedido #${s.id}?`,
          s.stockDeducted
            ? "O pedido será marcado como Cancelado e os produtos físicos voltarão automaticamente para o estoque."
            : "O pedido será marcado como Cancelado.",
          () => {
            s.status = "Cancelado";
            if (s.stockDeducted) {
              restoreStockForSale(s, `Estorno cancelamento #${s.id}`);
              s.stockDeducted = false;
            }
            addActivity("warn", `Venda <strong>#${s.id}</strong> cancelada.`);
            saveStore();
            renderAll();
            showToast(`Pedido #${s.id} cancelado.`);
          },
          "Cancelar venda"
        );
      });
    }

    $("#backdrop").classList.add("open");
    $("#saleDrawer").classList.add("open");
  }

  function restoreStockForSale(sale, reason) {
    (sale.items || []).forEach((it) => {
      const p = getProduct(it.productId);
      if (p && p.type === "Produto") {
        const before = p.stock;
        p.stock += Number(it.qty);
        store.stockMovements.unshift({
          id: `MOV-${store.seq.move++}`,
          date: nowTimeBR(),
          productId: p.id,
          type: "Entrada",
          qty: Number(it.qty),
          before,
          after: p.stock,
          reason,
          user: store.profile.name,
        });
      }
    });
  }

  function createInvoiceForSale(sale) {
    if (sale.invoiceNum) return sale.invoiceNum;
    const hasServiceOnly = (sale.items || []).every((it) => getProduct(it.productId)?.type === "Serviço");
    const num = hasServiceOnly ? `NFS-e 001.${store.seq.invoice++}` : `NF-e 004.${store.seq.invoice++}`;
    const cli = getClient(sale.clientId);
    sale.invoiceNum = num;
    store.invoices.unshift({
      num,
      model: hasServiceOnly ? "NFS-e" : "NF-e (55)",
      clientName: cli?.name || "Cliente Demo",
      orderId: sale.id,
      date: formatDateBR(todayISO()),
      value: saleTotal(sale),
      status: "Autorizada",
    });
    return num;
  }

  function deleteSale(id) {
    const s = store.sales.find((x) => x.id === id);
    if (!s) return;
    openConfirm(
      `Excluir pedido #${s.id}?`,
      s.stockDeducted
        ? "Esta ação remove o pedido e devolve ao estoque os produtos baixados."
        : "Esta ação remove permanentemente o registro de venda da demonstração.",
      () => {
        if (s.stockDeducted) restoreStockForSale(s, `Estorno exclusão #${s.id}`);
        store.sales = store.sales.filter((x) => x.id !== id);
        store.deliveries = store.deliveries.filter((d) => d.orderId !== id);
        addActivity("danger", `Venda <strong>#${s.id}</strong> excluída.`);
        saveStore();
        renderAll();
        showToast(`Pedido #${s.id} excluído.`);
      }
    );
  }

  // ==========================================================================
  // MODULE 5: ESTOQUE
  // ==========================================================================
  function renderStock() {
    const prods = store.products.filter((p) => p.type === "Produto");
    const low = lowStockProducts();
    const totalUnits = prods.reduce((a, p) => a + p.stock, 0);
    const costVal = prods.reduce((a, p) => a + p.stock * p.cost, 0);
    const saleVal = prods.reduce((a, p) => a + p.stock * p.price, 0);

    $("#estUnitsKpi").textContent = totalUnits;
    $("#estLowKpi").textContent = low.length;
    $("#estCostValKpi").textContent = BRL.format(costVal);
    $("#estSaleValKpi").textContent = BRL.format(saleVal);

    const banner = $("#lowStockBanner");
    if (low.length) {
      banner.style.display = "flex";
      $("#lowStockBannerText").innerHTML = `<strong>${low.length} produto(s) abaixo do mínimo:</strong> ${low.slice(0, 3).map((p) => `${escapeHtml(p.name)} (${p.stock}/${p.minStock})`).join(", ")}.`;
    } else {
      banner.style.display = "none";
    }

    const q = ui.stockSearch.trim().toLowerCase();
    const list = prods.filter((p) => {
      const isLow = p.stock <= p.minStock;
      if (ui.stockFilter === "baixo" && !isLow) return false;
      if (ui.stockFilter === "normal" && isLow) return false;
      if (!q) return true;
      return [p.sku, p.name, p.category].some((f) => (f || "").toLowerCase().includes(q));
    });

    $("#stockTableBody").innerHTML = list
      .map((p) => {
        const ratio = p.minStock > 0 ? Math.min(100, Math.round((p.stock / (p.minStock * 2.5)) * 100)) : 100;
        const level = p.stock === 0 ? "crit" : p.stock <= p.minStock ? "warn" : "ok";
        const badge = level === "crit" ? "badge-danger" : level === "warn" ? "badge-warn" : "badge-ok";
        const statusLbl = level === "crit" ? "Zerado" : level === "warn" ? "Baixo" : "Normal";
        return `
          <tr>
            <td><div class="cell-main">${escapeHtml(p.name)}</div><div class="cell-sub">${escapeHtml(p.sku)}</div></td>
            <td>${escapeHtml(p.category)}</td>
            <td><div class="stock-meter"><div class="stock-meter-fill ${level}" style="width:${ratio}%"></div></div></td>
            <td class="text-right tabular"><strong>${p.stock}</strong></td>
            <td class="text-right tabular">${p.minStock}</td>
            <td class="text-right tabular">${BRL_FULL.format(p.stock * p.cost)}</td>
            <td><span class="badge ${badge}">${statusLbl}</span></td>
            <td class="text-right">
              <button class="btn-ghost" data-quick-move="${p.id}">Movimentar</button>
            </td>
          </tr>
        `;
      })
      .join("");

    $$("[data-quick-move]", $("#stockTableBody")).forEach((b) => b.addEventListener("click", () => openStockMoveModal(b.dataset.quickMove)));

    // Movements ledger
    $("#stockMovementsBody").innerHTML = store.stockMovements
      .map((m) => {
        const p = getProduct(m.productId);
        const cls = m.type === "Entrada" ? "badge-ok" : m.type === "Saída" ? "badge-warn" : "badge-info";
        return `
          <tr>
            <td class="tabular">${escapeHtml(m.date)}</td>
            <td><strong>${escapeHtml(p?.name || "Produto removido")}</strong></td>
            <td><span class="badge ${cls}">${m.type}</span></td>
            <td class="text-right tabular"><strong>${m.qty > 0 ? `+${m.qty}` : m.qty}</strong></td>
            <td class="tabular">${m.before} → <strong>${m.after}</strong></td>
            <td>${escapeHtml(m.reason)}</td>
            <td>${escapeHtml(m.user)}</td>
          </tr>
        `;
      })
      .join("");
  }

  function openStockMoveModal(productId = null) {
    const prods = store.products.filter((p) => p.type === "Produto");
    if (!prods.length) {
      showToast("Cadastre um produto físico para movimentar estoque.");
      return;
    }
    closeOverlays();
    $("#smProduct").innerHTML = prods
      .map((p) => `<option value="${p.id}" ${p.id === productId ? "selected" : ""}>${escapeHtml(p.name)} (saldo: ${p.stock})</option>`)
      .join("");
    $("#smType").value = "Entrada";
    $("#smQty").value = 15;
    $("#smReason").value = "";
    $("#backdrop").classList.add("open");
    $("#stockMoveModal").classList.add("open");
  }

  // ==========================================================================
  // MODULE 6: KANBAN ENTREGAS & MODULE 7: FISCAL
  // ==========================================================================
  function renderKanban() {
    const cols = [
      { key: "agendada", title: "Agendadas", dot: "var(--warn-dot)" },
      { key: "separando", title: "Em preparação", dot: "var(--info-dot)" },
      { key: "em_rota", title: "Em rota / Execução", dot: "var(--brand)" },
      { key: "concluida", title: "Concluídas", dot: "var(--ok-dot)" },
    ];
    $("#kanbanBoard").innerHTML = cols
      .map((col) => {
        const cards = store.deliveries.filter((d) => d.status === col.key);
        return `
          <div class="kanban-col">
            <div class="kanban-col-head">
              <h2 class="kanban-col-title"><span class="kanban-stage-dot" style="background:${col.dot}" aria-hidden="true"></span>${col.title}</h2>
              <span class="kanban-count">${cards.length}</span>
            </div>
            ${
              cards.length
                ? cards
                    .map((d) => {
                      const sm = STATUS_META[d.status];
                      const cli = getClient(d.clientId);
                      return `
                        <div class="kanban-card" tabindex="0" role="button" aria-label="Ver detalhes de ${escapeHtml(d.type)} #${escapeHtml(d.id)}" data-open-delivery="${d.id}">
                          <div class="kanban-card-top"><span class="kanban-id" translate="no">#${d.id} • ${d.type}</span><span class="cell-sub tabular">${d.day}, ${d.time}</span></div>
                          <h3>${escapeHtml(cli?.name || "Cliente Demo")}</h3>
                          <p>${escapeHtml(d.summary)}</p>
                          <div class="kanban-card-foot">
                            <span class="kanban-owner"><span class="kanban-owner-avatar" aria-hidden="true">${initials(d.owner)}</span><span>${escapeHtml(d.owner)}</span></span>
                            ${sm.next ? `<button class="btn-ghost" type="button" data-advance-id="${d.id}" style="height:26px;padding:0 8px;font-size:11.5px">Avançar →</button>` : `<span class="badge badge-ok">Finalizada</span>`}
                          </div>
                        </div>
                      `;
                    })
                    .join("")
                : `<div class="kanban-empty">Sem itens nesta etapa</div>`
            }
          </div>
        `;
      })
      .join("");
    $$("[data-advance-id]", $("#kanbanBoard")).forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        advanceDeliveryStatus(b.dataset.advanceId);
      })
    );
    $$("[data-open-delivery]", $("#kanbanBoard")).forEach((card) => {
      card.addEventListener("click", () => openDeliveryDrawer(card.dataset.openDelivery));
      card.addEventListener("keydown", (e) => {
        if (e.target !== card) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openDeliveryDrawer(card.dataset.openDelivery);
        }
      });
    });
  }

  function advanceDeliveryStatus(id) {
    const d = store.deliveries.find((x) => x.id === id);
    if (!d) return;
    const next = STATUS_META[d.status].next;
    if (!next) return;
    d.status = next;
    d.step = Math.min(3, d.step + 1);
    const cli = getClient(d.clientId);
    addActivity("ok", `Entrega <strong>#${d.id}</strong> (${escapeHtml(cli?.name || "")}) → ${STATUS_META[next].label}.`);
    saveStore();
    renderAll();
    showToast(`#${d.id} atualizado para “${STATUS_META[next].label}”.`);
    if (ui.selectedDeliveryId === id) openDeliveryDrawer(id);
  }

  function openDeliveryDrawer(id) {
    const d = store.deliveries.find((x) => x.id === id);
    if (!d) return;
    ui.selectedDeliveryId = id;
    const sm = STATUS_META[d.status];
    const cli = getClient(d.clientId);
    const sale = store.sales.find((s) => s.id === d.orderId);

    $("#drawerDeliveryTitle").textContent = `${d.type} #${d.id}`;
    $("#deliveryDrawerBody").innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <span class="badge ${sm.badge}">${sm.label}</span>
        <span class="cell-sub">Pedido #${d.orderId}</span>
      </div>
      <h4 style="margin:4px 0 4px;font-size:19px">${escapeHtml(cli?.name || "Cliente Demo")}</h4>
      <p style="margin:0;color:var(--text-secondary);font-size:13px">${escapeHtml(d.summary)}</p>
      <div class="detail-kv">
        <div class="kv-box"><span>Previsão</span><strong>${d.day}, ${d.time}</strong></div>
        <div class="kv-box"><span>Valor pedido</span><strong class="tabular">${BRL_FULL.format(sale ? saleTotal(sale) : 0)}</strong></div>
        <div class="kv-box"><span>Responsável</span><strong>${escapeHtml(d.owner)}</strong></div>
        <div class="kv-box"><span>Veículo / Equipe</span><strong>${escapeHtml(d.vehicle)}</strong></div>
      </div>
      <div class="kv-box" style="margin-bottom:18px"><span>Endereço</span><strong>${escapeHtml(cli?.address || "—")} ${cli?.city ? `• ${escapeHtml(cli.city)}` : ""}</strong></div>
      <div class="timeline">
        <div class="timeline-step ${d.step >= 0 ? "done" : ""}"><span class="t-dot"></span><div><strong>Agendada</strong><span>Vinculada automaticamente ao pedido</span></div></div>
        <div class="timeline-step ${d.step >= 1 ? "done" : ""}"><span class="t-dot"></span><div><strong>Separação / preparação</strong><span>Conferência de itens e estoque</span></div></div>
        <div class="timeline-step ${d.step >= 2 ? "done" : ""}"><span class="t-dot"></span><div><strong>Em rota / execução</strong><span>Equipe em deslocamento</span></div></div>
        <div class="timeline-step ${d.step >= 3 ? "done" : ""}"><span class="t-dot"></span><div><strong>Concluída</strong><span>Entrega finalizada</span></div></div>
      </div>
    `;
    const advBtn = $("#drawerAdvanceBtn");
    advBtn.textContent = sm.next ? `${sm.nextLabel} →` : "Concluída";
    advBtn.disabled = !sm.next;
    advBtn.style.opacity = sm.next ? "1" : "0.55";
    $("#backdrop").classList.add("open");
    $("#deliveryDrawer").classList.add("open");
  }

  function renderFiscal() {
    $("#fiscalTableBody").innerHTML = store.invoices
      .map(
        (f) => `
        <tr>
          <td><span class="cell-code" translate="no">${escapeHtml(f.num)}</span></td>
          <td>${escapeHtml(f.model)}</td>
          <td><div class="cell-main">${escapeHtml(f.clientName)}</div></td>
          <td class="tabular" translate="no">#${escapeHtml(f.orderId || "—")}</td>
          <td class="tabular">${escapeHtml(f.date)}</td>
          <td class="text-right tabular"><strong>${BRL_FULL.format(f.value)}</strong></td>
          <td><span class="badge ${f.status === "Autorizada" ? "badge-ok" : "badge-info"}">${f.status}</span></td>
        </tr>
      `
      )
      .join("");
  }

  // ==========================================================================
  // MODULE 8: RELATÓRIOS FINANCEIROS E COMERCIAIS
  // ==========================================================================
  function renderReports() {
    const active = activeSales();
    const billed = active.filter((s) => s.status === "Faturado");
    const pipeline = active.filter((s) => s.status !== "Faturado");

    const billedRev = billed.reduce((a, s) => a + saleTotal(s), 0);
    const pipelineRev = pipeline.reduce((a, s) => a + saleTotal(s), 0);
    const totalRev = active.reduce((a, s) => a + saleTotal(s), 0);
    const totalCost = active.reduce((a, s) => a + saleCost(s), 0);
    const grossProfit = totalRev - totalCost;
    const marginPct = totalRev > 0 ? Math.round((grossProfit / totalRev) * 100) : 0;
    const fixedOpex = Math.round(store.company.monthlyGoal * 0.14);
    const netResult = grossProfit - fixedOpex;

    $("#repBilledKpi").textContent = BRL.format(billedRev);
    $("#repPipelineKpi").textContent = BRL.format(pipelineRev);
    $("#repProfitKpi").textContent = BRL.format(grossProfit);
    $("#repMarginMeta").textContent = `Margem bruta ${marginPct}%`;
    $("#repNetKpi").textContent = BRL.format(netResult);

    // Dual bar chart (baseline + current live month)
    const months = [...store.baselineMonthly, { label: "Dez*", rev: totalRev, cost: Math.round(totalCost + fixedOpex) }];
    const maxV = Math.max(1000, ...months.flatMap((m) => [m.rev, m.cost]));
    $("#reportsDualChart").innerHTML = months
      .map(
        (m) => `
        <div class="dual-bar-col">
          <span class="dual-bar-val">${m.rev >= 1000 ? `R$ ${Math.round(m.rev / 1000)}k` : BRL.format(m.rev)}</span>
          <div class="dual-bars-pair">
            <div class="dual-bar rev" style="height:${Math.max(6, Math.round((m.rev / maxV) * 100))}%" title="Receita: ${BRL.format(m.rev)}"></div>
            <div class="dual-bar cost" style="height:${Math.max(6, Math.round((m.cost / maxV) * 100))}%" title="Custos: ${BRL.format(m.cost)}"></div>
          </div>
          <span class="bar-label">${m.label}</span>
        </div>
      `
      )
      .join("");

    // Top Clients
    const cliMap = {};
    active.forEach((s) => {
      const name = getClient(s.clientId)?.name || "Cliente removido";
      cliMap[name] = (cliMap[name] || 0) + saleTotal(s);
    });
    const topCli = Object.entries(cliMap).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const maxCli = topCli[0]?.[1] || 1;
    $("#topClientsList").innerHTML = topCli.length
      ? topCli
          .map(
            ([name, val]) => `
            <div class="rank-row">
              <div class="rank-head"><strong>${escapeHtml(name)}</strong><span class="tabular">${BRL.format(val)}</span></div>
              <div class="goal-bar"><div class="goal-bar-fill" style="width:${Math.round((val / maxCli) * 100)}%"></div></div>
            </div>
          `
          )
          .join("")
      : `<p class="cell-sub">Sem vendas ativas ainda.</p>`;

    // DRE Resumido
    $("#dreTableBox").innerHTML = `
      <div class="activity-list">
        <div class="activity-row" style="justify-content:space-between"><span>Receita bruta ativa</span><strong class="tabular">${BRL_FULL.format(totalRev)}</strong></div>
        <div class="activity-row" style="justify-content:space-between"><span>(−) Custo dos produtos / serviços</span><strong class="tabular" style="color:var(--danger-text)">${BRL_FULL.format(-totalCost)}</strong></div>
        <div class="activity-row" style="justify-content:space-between;background:var(--brand-soft);border-color:rgba(255,107,26,0.2)"><strong>(=) Lucro bruto estimado</strong><strong class="tabular">${BRL_FULL.format(grossProfit)} (${marginPct}%)</strong></div>
        <div class="activity-row" style="justify-content:space-between"><span>(−) Despesas fixas estimadas (demo)</span><strong class="tabular" style="color:var(--danger-text)">${BRL_FULL.format(-fixedOpex)}</strong></div>
        <div class="activity-row" style="justify-content:space-between;background:var(--sidebar-bg);color:#fff"><strong>(=) Resultado operacional</strong><strong class="tabular">${BRL_FULL.format(netResult)}</strong></div>
      </div>
    `;

    // Payment breakdown
    const payMap = {};
    active.forEach((s) => (payMap[s.payment] = (payMap[s.payment] || 0) + saleTotal(s)));
    const payArr = Object.entries(payMap).sort((a, b) => b[1] - a[1]);
    $("#paymentBreakdownBox").innerHTML = payArr
      .map(
        ([k, v]) => `
        <div class="rank-row">
          <div class="rank-head"><strong>${escapeHtml(k)}</strong><span class="tabular">${BRL.format(v)} (${totalRev ? Math.round((v / totalRev) * 100) : 0}%)</span></div>
          <div class="goal-bar"><div class="goal-bar-fill" style="width:${totalRev ? Math.round((v / totalRev) * 100) : 0}%"></div></div>
        </div>
      `
      )
      .join("");

    // Top products/services
    const pMap = {};
    active.forEach((s) => {
      (s.items || []).forEach((it) => {
        const name = getProduct(it.productId)?.name || "Item removido";
        if (!pMap[name]) pMap[name] = { qty: 0, rev: 0 };
        pMap[name].qty += Number(it.qty);
        pMap[name].rev += Number(it.qty) * Number(it.price);
      });
    });
    const topProd = Object.entries(pMap).sort((a, b) => b[1].rev - a[1].rev).slice(0, 6);
    const maxP = topProd[0]?.[1]?.rev || 1;
    $("#topProductsList").innerHTML = topProd
      .map(
        ([name, obj]) => `
        <div class="rank-row">
          <div class="rank-head"><strong>${escapeHtml(name)} <span class="cell-sub">(${obj.qty} un)</span></strong><span class="tabular">${BRL.format(obj.rev)}</span></div>
          <div class="goal-bar"><div class="goal-bar-fill" style="width:${Math.round((obj.rev / maxP) * 100)}%"></div></div>
        </div>
      `
      )
      .join("");

    // Channels / Categories
    const cats = computeCategoryTotals();
    const catGrand = Object.values(cats).reduce((a, b) => a + b, 0) || 1;
    $("#channelBreakdownBox").innerHTML = Object.entries(cats)
      .sort((a, b) => b[1] - a[1])
      .map(
        ([k, v]) => `
        <div class="rank-row">
          <div class="rank-head"><strong>${k}</strong><span class="tabular">${BRL.format(v)} (${Math.round((v / catGrand) * 100)}%)</span></div>
          <div class="goal-bar"><div class="goal-bar-fill" style="width:${Math.round((v / catGrand) * 100)}%"></div></div>
        </div>
      `
      )
      .join("");
  }

  function renderStorageStats() {
    $("#storageStatsBox").innerHTML = `
      <div class="kv-box"><span>Clientes</span><strong>${store.clients.length}</strong></div>
      <div class="kv-box"><span>Produtos & Serviços</span><strong>${store.products.length}</strong></div>
      <div class="kv-box"><span>Vendas</span><strong>${store.sales.length}</strong></div>
      <div class="kv-box"><span>Movimentações estoque</span><strong>${store.stockMovements.length}</strong></div>
    `;
  }

  function renderAll() {
    applyBrandAndPrefs();
    renderBadgesAndNotifs();
    renderKPIs();
    renderSalesChart();
    renderDonut();
    renderFeaturedDeliveries();
    renderRecentAndActivities();
    renderClients();
    renderCatalog();
    renderSales();
    renderStock();
    renderKanban();
    renderFiscal();
    renderReports();
    renderStorageStats();
  }

  // ==========================================================================
  // GLOBAL SEARCH QUICK-JUMP
  // ==========================================================================
  function renderGlobalSearch(query) {
    const box = $("#globalSearchResults");
    const q = query.trim().toLowerCase();
    if (!q) {
      box.classList.remove("open");
      return;
    }
    const mods = [
      { id: "inicio", name: "Visão Geral" },
      { id: "clientes", name: "Clientes" },
      { id: "catalogo", name: "Produtos e Serviços" },
      { id: "vendas", name: "Vendas" },
      { id: "estoque", name: "Estoque" },
      { id: "entregas", name: "Fila de Entrega/Serviços" },
      { id: "fiscal", name: "Fiscal" },
      { id: "relatorios", name: "Relatórios" },
      { id: "configuracoes", name: "Configurações" },
    ].filter((m) => m.name.toLowerCase().includes(q));

    const clis = store.clients.filter((c) => c.name.toLowerCase().includes(q) || (c.city || "").toLowerCase().includes(q)).slice(0, 3);
    const prods = store.products.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)).slice(0, 3);
    const sales = store.sales.filter((s) => s.id.toLowerCase().includes(q)).slice(0, 3);

    let html = "";
    if (mods.length) html += `<div class="sr-group-label">Módulos</div>` + mods.map((m) => `<button class="sr-item" data-sr-nav="${m.id}"><div><strong>${m.name}</strong><span>Abrir módulo</span></div><span>→</span></button>`).join("");
    if (clis.length) html += `<div class="sr-group-label">Clientes</div>` + clis.map((c) => `<button class="sr-item" data-sr-cli="${c.id}"><div><strong>${escapeHtml(c.name)}</strong><span>${escapeHtml(c.city || c.email)}</span></div><span>${c.status}</span></button>`).join("");
    if (prods.length) html += `<div class="sr-group-label">Produtos & Serviços</div>` + prods.map((p) => `<button class="sr-item" data-sr-prod="${p.id}"><div><strong>${escapeHtml(p.name)}</strong><span>${escapeHtml(p.sku)} • ${p.type}</span></div><strong>${BRL.format(p.price)}</strong></button>`).join("");
    if (sales.length) html += `<div class="sr-group-label">Vendas</div>` + sales.map((s) => `<button class="sr-item" data-sr-sale="${s.id}"><div><strong>#${s.id}</strong><span>${escapeHtml(getClient(s.clientId)?.name || "")}</span></div><strong>${BRL.format(saleTotal(s))}</strong></button>`).join("");

    if (!html) html = `<div style="padding:16px;text-align:center;color:var(--text-muted);font-size:13px">Nenhum resultado para “${escapeHtml(query)}”</div>`;
    box.innerHTML = html;
    box.classList.add("open");

    $$("[data-sr-nav]", box).forEach((b) => b.addEventListener("click", () => navigate(b.dataset.srNav)));
    $$("[data-sr-cli]", box).forEach((b) => b.addEventListener("click", () => { box.classList.remove("open"); openClientDrawer(b.dataset.srCli); }));
    $$("[data-sr-prod]", box).forEach((b) => b.addEventListener("click", () => { box.classList.remove("open"); navigate("catalogo"); openProductModal(b.dataset.srProd); }));
    $$("[data-sr-sale]", box).forEach((b) => b.addEventListener("click", () => { box.classList.remove("open"); openSaleDrawer(b.dataset.srSale); }));
  }

  // ==========================================================================
  // EXPORTS
  // ==========================================================================
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportSalesCSV() {
    const header = "Pedido;Cliente;Data;Pagamento;Status;Total\n";
    const rows = store.sales
      .map((s) => `${s.id};"${getClient(s.clientId)?.name || "Cliente"}";${formatDateBR(s.date)};${s.payment};${s.status};${saleTotal(s).toFixed(2).replace(".", ",")}`)
      .join("\n");
    downloadFile("gestra-relatorio-vendas.csv", "\uFEFF" + header + rows, "text/csv;charset=utf-8");
    showToast("Relatório CSV exportado com sucesso!");
  }

  function switchSegmentPreset(key) {
    const keepPrefs = store.prefs;
    const keepProfile = store.profile;
    store = createSeed(key);
    store.prefs = keepPrefs;
    store.profile = keepProfile;
    saveStore();
    closeOverlays();
    renderAll();
    showToast(`Cenário adaptado para ${store.company.name} (${store.company.segment}).`);
  }

  // ==========================================================================
  // EVENT BINDINGS
  // ==========================================================================
  function bindEvents() {
    // Navigation
    $$("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        navigate(btn.dataset.nav);
      });
      if (btn.tagName !== "BUTTON" && btn.tagName !== "A") {
        btn.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            navigate(btn.dataset.nav);
          }
        });
      }
    });

    $("#menuToggleBtn").addEventListener("click", () => {
      $("#sidebar").classList.add("open");
      $("#sidebarOverlay").classList.add("open");
    });
    $("#sidebarCloseBtn").addEventListener("click", () => {
      $("#sidebar").classList.remove("open");
      $("#sidebarOverlay").classList.remove("open");
    });
    $("#sidebarOverlay").addEventListener("click", () => {
      $("#sidebar").classList.remove("open");
      $("#sidebarOverlay").classList.remove("open");
    });

    // Quick tenant switcher cycles segment
    $("#tenantSwitcherBtn").addEventListener("click", () => {
      const order = ["distribuidora", "servicos", "industria"];
      const next = order[(order.indexOf(store.presetKey) + 1) % order.length];
      switchSegmentPreset(next);
    });

    $("#sidebarProfileBtn").addEventListener("click", () => {
      navigate("configuracoes");
      activateSubTab("#settingsTabs", "cfg-tab-", "perfil");
    });

    // Global search
    $("#globalSearch").addEventListener("input", (e) => renderGlobalSearch(e.target.value));
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        $("#globalSearch").focus();
      } else if (e.key === "Escape") {
        closeOverlays();
        $("#notifPopover").classList.remove("open");
        $("#globalSearchResults").classList.remove("open");
      }
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".popover-anchor")) $("#notifPopover").classList.remove("open");
      if (!e.target.closest(".search-wrap")) $("#globalSearchResults").classList.remove("open");
    });

    // Notifications
    $("#notifBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      $("#notifPopover").classList.toggle("open");
    });

    // Close overlays
    $("#backdrop").addEventListener("click", () => closeOverlays());
    $$("[data-close-overlay]").forEach((b) => b.addEventListener("click", () => closeOverlays()));
    $("#confirmOkBtn").addEventListener("click", () => {
      const fn = ui.confirmCallback;
      closeOverlays();
      if (fn) fn();
    });

    // Optional customize drawer (guarded when removed from production UI)
    $("#openCustomDrawerBtn")?.addEventListener("click", () => {
      closeOverlays();
      $("#backdrop").classList.add("open");
      $("#customDrawer")?.classList.add("open");
    });
    $("#headerCustomizeBtn")?.addEventListener("click", () => {
      closeOverlays();
      $("#backdrop").classList.add("open");
      $("#customDrawer")?.classList.add("open");
    });
    $("#goToFullSettingsBtn")?.addEventListener("click", () => {
      closeOverlays();
      navigate("configuracoes");
    });

    // Period & chart compare
    $$("[data-period]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.period = btn.dataset.period;
        $$("[data-period]").forEach((b) => b.classList.toggle("active", b === btn));
        renderKPIs();
        renderSalesChart();
        renderDonut();
      });
    });
    $("#compareToggleBtn").addEventListener("click", () => {
      ui.compare = !ui.compare;
      $("#compareToggleBtn").classList.toggle("active", ui.compare);
      renderSalesChart();
    });

    // Delivery filters + drawer advance
    $$("#deliveryFilters [data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.deliveryFilter = btn.dataset.filter;
        $$("#deliveryFilters [data-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderFeaturedDeliveries();
      });
    });
    $("#drawerAdvanceBtn").addEventListener("click", () => {
      if (ui.selectedDeliveryId) advanceDeliveryStatus(ui.selectedDeliveryId);
    });
    $("#simulateRouteBtn").addEventListener("click", () => showToast("Rotas otimizadas! Economia estimada de 18 km no turno (demo)."));

    // Clients CRUD events
    $("#newClientBtn").addEventListener("click", () => openClientModal());
    $("#clientSearch").addEventListener("input", (e) => { ui.clientSearch = e.target.value; renderClients(); });
    $$("#clientStatusFilters [data-cfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.clientFilter = btn.dataset.cfilter;
        $$("#clientStatusFilters [data-cfilter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderClients();
      });
    });
    $("#clientForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = $("#cliId").value;
      const payload = {
        name: $("#cliName").value.trim(),
        doc: $("#cliDoc").value.trim(),
        email: $("#cliEmail").value.trim(),
        phone: $("#cliPhone").value.trim(),
        city: $("#cliCity").value.trim(),
        address: $("#cliAddress").value.trim(),
        status: $("#cliStatus").value,
        notes: $("#cliNotes").value.trim(),
      };
      if (id) {
        const idx = store.clients.findIndex((c) => c.id === id);
        if (idx >= 0) store.clients[idx] = { ...store.clients[idx], ...payload };
        addActivity("info", `Cliente <strong>${escapeHtml(payload.name)}</strong> atualizado.`);
        showToast("Cliente atualizado com sucesso!");
      } else {
        const newId = `CLI-${store.seq.client++}`;
        store.clients.unshift({ id: newId, ...payload });
        addActivity("ok", `Novo cliente cadastrado: <strong>${escapeHtml(payload.name)}</strong>.`);
        showToast(`Cliente ${payload.name} cadastrado!`);
      }
      saveStore();
      closeOverlays();
      renderAll();
    });
    $("#clientDrawerEditBtn").addEventListener("click", () => {
      const id = ui.selectedClientId;
      if (id) openClientModal(id);
    });
    $("#clientDrawerNewSaleBtn").addEventListener("click", () => {
      const id = ui.selectedClientId;
      openSaleModal(null, id);
    });

    // Catalog CRUD events
    $("#newProductBtn").addEventListener("click", () => openProductModal());
    $("#prodType").addEventListener("change", toggleProductStockFields);
    $("#catalogSearch").addEventListener("input", (e) => { ui.catalogSearch = e.target.value; renderCatalog(); });
    $$("#catalogTypeFilters [data-tfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.catalogFilter = btn.dataset.tfilter;
        $$("#catalogTypeFilters [data-tfilter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderCatalog();
      });
    });
    $("#productForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = $("#prodId").value;
      const type = $("#prodType").value;
      const payload = {
        sku: $("#prodSku").value.trim(),
        name: $("#prodName").value.trim(),
        type,
        category: $("#prodCategory").value,
        status: $("#prodStatus").value,
        cost: Number($("#prodCost").value) || 0,
        price: Number($("#prodPrice").value) || 0,
        stock: type === "Produto" ? Math.max(0, Math.round(Number($("#prodStock").value) || 0)) : 0,
        minStock: type === "Produto" ? Math.max(0, Math.round(Number($("#prodMinStock").value) || 0)) : 0,
      };
      if (id) {
        const idx = store.products.findIndex((p) => p.id === id);
        if (idx >= 0) store.products[idx] = { ...store.products[idx], ...payload };
        addActivity("info", `Item <strong>${escapeHtml(payload.name)}</strong> atualizado.`);
        showToast("Item do catálogo atualizado!");
      } else {
        const newId = `${type === "Serviço" ? "SRV" : "PRD"}-${store.seq.product++}`;
        store.products.unshift({ id: newId, ...payload });
        if (type === "Produto" && payload.stock > 0) {
          store.stockMovements.unshift({
            id: `MOV-${store.seq.move++}`,
            date: nowTimeBR(),
            productId: newId,
            type: "Entrada",
            qty: payload.stock,
            before: 0,
            after: payload.stock,
            reason: "Estoque inicial no cadastro",
            user: store.profile.name,
          });
        }
        addActivity("ok", `Novo ${type.toLowerCase()}: <strong>${escapeHtml(payload.name)}</strong>.`);
        showToast(`${type} cadastrado com sucesso!`);
      }
      saveStore();
      closeOverlays();
      renderAll();
    });

    // Sales events
    $("#newSaleBtn").addEventListener("click", () => openSaleModal());
    $("#vendasNewSaleBtn").addEventListener("click", () => openSaleModal());
    $("#addSaleLineBtn").addEventListener("click", () => addSaleLineRow());
    $("#saleDiscount").addEventListener("input", recalcSaleModalTotals);
    $("#salesSearch").addEventListener("input", (e) => { ui.salesSearch = e.target.value; renderSales(); });
    $$("#salesStatusFilters [data-sfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.salesFilter = btn.dataset.sfilter;
        $$("#salesStatusFilters [data-sfilter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderSales();
      });
    });

    $("#saleForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = $("#saleEditId").value;
      const clientId = $("#saleClientSelect").value;
      const payment = $("#salePayment").value;
      const status = $("#saleStatus").value;
      const discount = Math.max(0, Number($("#saleDiscount").value) || 0);
      const items = $$("#saleLineItems .line-item-row").map((row) => ({
        productId: $(".line-prod", row).value,
        qty: Math.max(1, Math.round(Number($(".line-qty", row).value) || 1)),
        price: Math.max(0, Number($(".line-price", row).value) || 0),
      }));

      if (editId) {
        const s = store.sales.find((x) => x.id === editId);
        if (s) {
          s.clientId = clientId;
          s.payment = payment;
          s.status = status;
          s.discount = discount;
          s.items = items;
          if (status === "Faturado" && !s.invoiceNum) createInvoiceForSale(s);
          addActivity("info", `Venda <strong>#${s.id}</strong> atualizada (${BRL.format(saleTotal(s))}).`);
          showToast(`Pedido #${s.id} atualizado!`);
        }
      } else {
        const id = `PED-${store.seq.sale++}`;
        const deduct = $("#saleDeductStock").checked && status !== "Orçamento";
        const createDel = $("#saleCreateDelivery").checked;
        const emitInv = $("#saleEmitInvoice").checked && status === "Faturado";

        const sale = { id, clientId, date: todayISO(), payment, status, discount, stockDeducted: false, invoiceNum: null, items };
        if (deduct) {
          items.forEach((it) => {
            const p = getProduct(it.productId);
            if (p && p.type === "Produto") {
              const before = p.stock;
              p.stock = Math.max(0, p.stock - it.qty);
              store.stockMovements.unshift({
                id: `MOV-${store.seq.move++}`,
                date: nowTimeBR(),
                productId: p.id,
                type: "Saída",
                qty: -it.qty,
                before,
                after: p.stock,
                reason: `Venda #${id}`,
                user: store.profile.name,
              });
            }
          });
          sale.stockDeducted = true;
        }
        if (emitInv) createInvoiceForSale(sale);
        store.sales.unshift(sale);

        if (createDel) {
          const hasProd = items.some((it) => getProduct(it.productId)?.type === "Produto");
          const summary = items.map((it) => `${it.qty}x ${getProduct(it.productId)?.name || "Item"}`).join(", ");
          store.deliveries.unshift({
            id: `${hasProd ? "ENT" : "OS"}-${store.seq.delivery++}`,
            orderId: id,
            clientId,
            summary: summary.slice(0, 62),
            type: hasProd ? "Entrega" : "Serviço",
            time: "17:30",
            day: "Hoje",
            status: "agendada",
            owner: "A definir",
            vehicle: "A roteirizar",
            step: 0,
          });
        }
        const cli = getClient(clientId);
        addActivity("ok", `Nova venda <strong>#${id}</strong> para ${escapeHtml(cli?.name || "cliente")} (${BRL.format(saleTotal(sale))}).`);
        showToast(`Venda #${id} registrada${sale.stockDeducted ? " com baixa de estoque!" : "!"}`);
      }

      saveStore();
      closeOverlays();
      renderAll();
    });

    $("#saleDrawerEditBtn").addEventListener("click", () => {
      if (ui.selectedSaleId) openSaleModal(ui.selectedSaleId);
    });
    $("#saleDrawerAdvanceBtn").addEventListener("click", () => {
      const s = store.sales.find((x) => x.id === ui.selectedSaleId);
      if (!s) return;
      if (s.status === "Orçamento") s.status = "Aprovado";
      else if (s.status === "Aprovado") {
        s.status = "Faturado";
        createInvoiceForSale(s);
      }
      addActivity("ok", `Pedido <strong>#${s.id}</strong> avançou para ${s.status}.`);
      saveStore();
      renderAll();
      openSaleDrawer(s.id);
      showToast(`Pedido #${s.id} agora está "${s.status}".`);
    });

    // Stock events
    $("#newStockMoveBtn").addEventListener("click", () => openStockMoveModal());
    $("#restockFirstLowBtn").addEventListener("click", () => openStockMoveModal(lowStockProducts()[0]?.id));
    $("#stockSearch").addEventListener("input", (e) => { ui.stockSearch = e.target.value; renderStock(); });
    $$("#stockLevelFilters [data-stfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.stockFilter = btn.dataset.stfilter;
        $$("#stockLevelFilters [data-stfilter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderStock();
      });
    });
    $("#stockMoveForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const pid = $("#smProduct").value;
      const type = $("#smType").value;
      const qtyInput = Math.max(0, Math.round(Number($("#smQty").value) || 0));
      const reason = $("#smReason").value.trim() || "Movimentação manual";
      const p = getProduct(pid);
      if (!p) return;

      const before = p.stock;
      let delta = 0;
      if (type === "Entrada") {
        p.stock += qtyInput;
        delta = qtyInput;
      } else if (type === "Saída") {
        p.stock = Math.max(0, p.stock - qtyInput);
        delta = p.stock - before;
      } else {
        p.stock = qtyInput;
        delta = p.stock - before;
      }

      store.stockMovements.unshift({
        id: `MOV-${store.seq.move++}`,
        date: nowTimeBR(),
        productId: p.id,
        type,
        qty: delta,
        before,
        after: p.stock,
        reason,
        user: store.profile.name,
      });
      addActivity(type === "Saída" ? "warn" : "ok", `Estoque <strong>${escapeHtml(p.name)}</strong>: ${before} → ${p.stock} (${type}).`);
      saveStore();
      closeOverlays();
      renderAll();
      showToast(`Estoque de ${p.name} atualizado para ${p.stock} un.`);
    });

    // Fiscal simulated buttons
    $("#emitInvoiceBtn").addEventListener("click", () => {
      const targetSale = store.sales.find((s) => s.status !== "Cancelado" && !s.invoiceNum);
      if (targetSale) {
        targetSale.status = "Faturado";
        const num = createInvoiceForSale(targetSale);
        addActivity("ok", `Nota <strong>${num}</strong> autorizada para #${targetSale.id}.`);
        showToast(`${num} autorizada e vinculada ao pedido #${targetSale.id}!`);
      } else {
        const num = `NF-e 004.${store.seq.invoice++}`;
        store.invoices.unshift({ num, model: "NF-e (55)", clientName: "Cliente Demonstração S.A.", orderId: "AVULSA", date: formatDateBR(todayISO()), value: 2490, status: "Autorizada" });
        addActivity("ok", `Nota avulsa <strong>${num}</strong> autorizada.`);
        showToast(`${num} autorizada (simulação)!`);
      }
      saveStore();
      renderAll();
    });
    $("#downloadXmlBtn").addEventListener("click", () => {
      downloadFile("gestra-xml-lote-demo.xml", `<?xml version="1.0" encoding="UTF-8"?><lote empresa="${escapeHtml(store.company.name)}" notas="${store.invoices.length}" demonstracao="true"/>`, "application/xml");
      showToast("Lote XML demonstrativo baixado!");
    });

    // Reports export
    $("#exportCsvBtn").addEventListener("click", exportSalesCSV);
    $("#exportPdfBtn").addEventListener("click", () => window.print());

    // Sub-tabs helper
    function bindTabs(containerSel, prefix) {
      $$(`${containerSel} [class*="tab-btn"]`).forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = Object.values(btn.dataset)[0];
          activateSubTab(containerSel, prefix, key);
        });
      });
    }
    bindTabs("#stockTabs", "stock-tab-");
    bindTabs("#reportTabs", "rep-tab-");
    bindTabs("#settingsTabs", "cfg-tab-");

    // Settings forms
    $("#companyForm").addEventListener("submit", (e) => {
      e.preventDefault();
      store.company = {
        name: $("#cfgCompanyName").value.trim() || "Gestra Demo",
        segment: $("#cfgSegment").value,
        cnpj: $("#cfgDoc").value.trim(),
        city: $("#cfgCity").value.trim(),
        email: $("#cfgEmail").value.trim(),
        monthlyGoal: Math.max(1000, Number($("#cfgGoal").value) || 120000),
      };
      addActivity("info", `Configurações da empresa <strong>${escapeHtml(store.company.name)}</strong> salvas.`);
      saveStore();
      renderAll();
      showToast("Configurações da empresa salvas!");
    });

    $("#profileForm").addEventListener("submit", (e) => {
      e.preventDefault();
      store.profile = {
        name: $("#profName").value.trim() || "Carlos Mendes",
        role: $("#profRole").value.trim() || "Diretor Comercial",
        email: $("#profEmail").value.trim(),
        phone: $("#profPhone").value.trim(),
        defaultView: $("#profDefaultView").value,
      };
      addActivity("info", `Perfil atualizado para <strong>${escapeHtml(store.profile.name)}</strong>.`);
      saveStore();
      renderAll();
      showToast("Perfil de usuário atualizado!");
    });

    $$("[data-seed-preset]").forEach((b) => b.addEventListener("click", () => switchSegmentPreset(b.dataset.seedPreset)));

    $$("[data-set-sidebar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        store.prefs.sidebarTheme = btn.dataset.setSidebar;
        saveStore();
        applyBrandAndPrefs();
        renderSalesChart();
        renderDonut();
      });
    });
    $$("[data-set-accent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        store.prefs.accent = btn.dataset.setAccent;
        saveStore();
        applyBrandAndPrefs();
        renderSalesChart();
        renderDonut();
      });
    });
    $$("[data-toggle-widget]").forEach((cb) => {
      cb.addEventListener("change", () => {
        store.prefs.widgets[cb.dataset.toggleWidget] = cb.checked;
        saveStore();
        applyBrandAndPrefs();
      });
    });

    $("#exportJsonBtn").addEventListener("click", () => {
      downloadFile("gestra-erp-backup-demo.json", JSON.stringify(store, null, 2), "application/json");
      showToast("Backup JSON da demonstração baixado!");
    });

    const handleReset = () =>
      openConfirm(
        "Restaurar dados iniciais?",
        "Todas as alterações salvas neste navegador serão substituídas pelos dados fictícios padrão da demonstração.",
        () => {
          localStorage.removeItem(STORAGE_KEY);
          store = createSeed("distribuidora");
          saveStore();
          renderAll();
          showToast("Demonstração restaurada para os dados padrão!");
        },
        "Restaurar"
      );
    $("#resetDemoBtn").addEventListener("click", handleReset);
    $("#resetDemoBtn2").addEventListener("click", handleReset);
  }

  function activateSubTab(containerSel, prefix, key) {
    $$(`${containerSel} .tab-btn`).forEach((b) => b.classList.toggle("active", Object.values(b.dataset)[0] === key));
    const parent = $(containerSel).parentElement;
    $$(`.sub-panel[id^="${prefix}"]`, parent).forEach((p) => p.classList.toggle("active", p.id === `${prefix}${key}`));
  }

  // Init
  renderAll();
  navigate(ui.view);
  bindEvents();
})();
