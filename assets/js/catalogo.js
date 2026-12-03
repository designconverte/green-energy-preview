/* ==========================================================================
   GREEN ENERGY · catálogo de modelos
   --------------------------------------------------------------------------
   OS 16 MODELOS DO SITE ATUAL, na ordem de lá, coletados em 19/10/2026 de
   greenscootereletrica.com.br: card da home (números, tags, preço), popup de
   detalhes (ficha, cores) e galeria de cada modelo. O bruto está em
   projeto/site_atual_green/dados/modelos-wp.json.

   28/10/2026, pedido do cliente: MECH-T, KN8, VED e Roma saíram da vitrine
   (`oculto: true`, dado e fotos guardados para voltar) e entraram cinco
   modelos que o WP não tinha, no fim da lista. A fonte de cada um está no
   próprio modelo; sem preço por enquanto, também a pedido do cliente.

   29/10/2026, tabela da loja (WhatsApp): preço à vista e total em 12x COM
   juros no cartão (Visa e Master) de Kuyan Lítio Pro, Liberty, Q5 Dimoon,
   Tank e Tiger X6, que passam a `parcelas: PARCELADO(total)`. O Tank vira
   ciclomotor (CNH e emplacamento), como a loja o vende.

   30/10/2026, segunda tabela da loja: os outros oito da vitrine (Mike, X11,
   S8, Mia Tri, X13 Pro, X13, GT2000 e V8 Pro), também em `PARCELADO(total)`.
   Onde a bateria da tabela difere da do WP, vale a da tabela, com a do WP no
   comentário do modelo. A Titan passa a se chamar "Tank (Titan)", nome pelo
   qual o pessoal a procura (cliente).

   06/11/2026, Gabriel: a V8 é a versão PRO, não a Ultra. O WP a chamava de
   "V8 Ultra" (e o site herdou); agora é "V8 Pro" em tudo, com a página em
   /modelos-de-motos/v8-pro/ e 301 do endereço antigo no .htaccess.

   17/11/2026, usuário: o Joy Tri sai da vitrine (a loja não trabalha com ele
   no momento) e entram TailG T1 e T6, Angie Tank G1 e Angie AG22, no fim da
   lista, sem preço. Ficha e fotos achadas na web (ver o bloco deles).

   18/11/2026, Gabriel: a Tank (Titan) da Voe sai da vitrine; a Tank G1 vira
   só "Tank" (o "G1" soava "geração 1"), com a página em
   /modelos-de-motos/tank-scooter/ (o /tank/ é o triciclo da Aima). A ficha
   dos quatro novos passa a ser a do catálogo da loja (Atomi, "CATÁLOGO
   ESPECIFICAÇÕES SCOOTERS NOVEMBRO 2026"), e eles ganham preço e Black.
   Mais tarde, a tabela nova da loja: o 12x da Black (`blackParcelas`) em
   todos, preços revistos (Liberty, X11, T1, T6), L10, L11 e S8 3000W fora
   da vitrine (sem estoque, chegando em breve) e fotos novas da V8 Pro (as
   do WP eram da V8) e da X13 preta no card.

   19/11/2026, Gabriel: o parcelamento passa de 12x para 21x no cartão
   (`PAGAMENTO.vezes`), com a planilha nova (total em 21x, normal e da
   Black). A KN8 volta à vitrine (uma unidade na loja), entra a GT73 Pro e
   a Tank da planilha é só a Angie (a Titan da Voe segue fora). Patinetes
   E20 e Alfa ficam fora do site (uma unidade de cada, decisão dele).

   REGRA HERDADA DO FRAMEWORK: nenhum número entra sem fonte. Aqui a fonte é a
   própria loja (o cadastro do WordPress). Onde o card e a ficha do mesmo
   modelo discordam, vale o CARD (é o que o cliente vê primeiro) e a
   divergência fica comentada no modelo e listada no README.

   AS FOTOS vêm de galerias.js (gerado: tamanho, cor de fundo e texto
   alternativo). Aqui elas são referenciadas pelo número da galeria do WP,
   que é o mesmo índice que os swatches de cor do site atual usam.

   CORES: a lista junta as amostras cadastradas no popup com as cores que a
   ficha escreve por extenso. Hex das amostras = medido na imagem da amostra;
   hex das que só existem no texto = aproximação do nome, marcada com `aprox`.
   No site, só a cor COM `galeria` vira bolinha no seletor; as demais saem
   por extenso na linha "Cores" da ficha. Para uma voltar a ser bolinha,
   basta dar foto a ela.
   ========================================================================== */

/* Ordem canônica da ficha, igual para todo modelo. Campo ausente não aparece. */
window.GREEN_FICHA_ORDEM = [
  ['classificacao', 'Classificação'],
  ['velocidade', 'Velocidade máxima'],
  ['potencia', 'Motor'],
  ['autonomia', 'Autonomia'],
  ['bateria', 'Bateria'],
  ['recarga', 'Tempo de recarga'],
  ['carregador', 'Carregador'],
  ['freios', 'Freios'],
  ['suspensao', 'Suspensão'],
  ['rodas', 'Rodas e pneus'],
  ['protecao', 'Proteção'],
  ['carga', 'Carga máxima'],
  ['dimensoes', 'Dimensões'],
  ['peso', 'Peso'],
  ['rampa', 'Rampa'],
  ['cores', 'Cores'], // preenchida pelo app.js quando alguma cor não tem foto
  ['garantia', 'Garantia'],
];

/* As cinco categorias do filtro do site atual, na ordem de lá. Um modelo
   pode estar em mais de uma (o Mike é autopropelido E triciclo), como no
   WordPress. A nota aparece sob o filtro quando a categoria é escolhida.
   Categoria sem modelo não vira botão. */
window.GREEN_CATEGORIAS = [
  {
    id: 'todos',
    nome: 'Todos',
    nota: 'Todos os modelos. A classificação de cada um, com ou sem CNH, está no card e nos detalhes.',
  },
  {
    id: 'autopropelido',
    nome: 'Autopropelidos',
    nota: 'Autopropelidos: até 1000 W, até 32 km/h, no máximo 70 cm de largura e 130 cm entre eixos. Sem CNH e sem emplacamento (Resolução CONTRAN nº 996).',
  },
  {
    id: 'ciclomotor',
    nome: 'Ciclomotores',
    /* "ou porte de carga": o Tank (29/10/2026) faz 32 km/h, mas tem 117 cm de
       largura. Saiu "e todos são homologados": o do Tank não está na fonte. */
    nota: 'Mais potência, velocidade ou porte de carga. Exigem CNH e emplacamento.',
  },
  {
    id: 'scooter',
    nome: 'Scooters',
    nota: 'Scooters elétricas. A classificação legal está nos detalhes do modelo.',
  },
  {
    id: 'triciclo',
    nome: 'Triciclos',
    // Era "os triciclos da Green são autopropelidos": o Tank (28/10/2026) não é.
    nota: 'Três rodas, mais estabilidade. A classificação de cada um, com ou sem CNH, está no card e nos detalhes.',
  },
  {
    id: 'patinete',
    nome: 'Patinetes',
    nota: 'Patinetes elétricos dobráveis. A classificação de cada um está no card e nos detalhes.',
  },
];

/* Etiqueta legal. Verde = liberdade, Ink com ponto âmbar = obrigação. Nunca o
   contrário. Substitui os ícones `cnh_0/1` e `emplacamento_0/1` do site atual. */
window.GREEN_CLASSIFICACOES = {
  autopropelido: {
    extenso: 'Autopropelido · CONTRAN 996/23',
    ficha: 'Autopropelido (CONTRAN 996/23) · sem CNH e sem emplacamento',
    selos: [{ t: 'Sem CNH', tom: 'livre' }, { t: 'Sem emplacamento', tom: 'livre' }],
  },
  ciclomotor: {
    extenso: 'Exige CNH e emplacamento',
    ficha: 'Exige CNH e emplacamento · modelo homologado',
    selos: [{ t: 'Requer CNH', tom: 'exige' }, { t: 'Emplacamento', tom: 'exige' }],
  },
  /* Ciclomotor cuja fonte não fala em homologação (Tank: o site da Aima não
     diz, e o cliente pediu, em 29/10/2026, para tirar o que lá não está). */
  ciclomotorSemHomologacao: {
    extenso: 'Exige CNH e emplacamento',
    ficha: 'Exige CNH e emplacamento',
    selos: [{ t: 'Requer CNH', tom: 'exige' }, { t: 'Emplacamento', tom: 'exige' }],
  },
  /* Modelo cuja ficha passa de algum limite do autopropelido (32 km/h, 70 cm
     de largura) sem que a loja tenha dito como ele é vendido. "Sem CNH" seria
     falso pela própria regra que o site cita; "Requer CNH" seria palpite.
     Até a loja confirmar (README), o selo manda perguntar. */
  consultar: {
    extenso: 'Classificação a confirmar com a loja',
    ficha: 'A confirmar com a loja antes da compra',
    selos: [{ t: 'Consulte CNH e emplacamento', tom: 'exige' }],
  },
};

/* ── Cores ──────────────────────────────────────────────────────────────── */

const COR = {
  preta: { nome: 'Preta', hex: '#141414' },
  pretaFosca: { nome: 'Preta fosca', hex: '#2A2A2A' },
  branca: { nome: 'Branca', hex: '#FFFFFF' },
  vermelha: { nome: 'Vermelha', hex: '#E5323A' },
  vermelhaEscura: { nome: 'Vermelha', hex: '#BD010A' },
  cinza: { nome: 'Cinza', hex: '#615E62' },
  bege: { nome: 'Bege', hex: '#D9D4C8' },
  azul: { nome: 'Azul', hex: '#1A42C4' },
  azulClaro: { nome: 'Azul-claro', hex: '#97D4E6' },
  prata: { nome: 'Prata', imagem: 'assets/img/cores/prata.webp', hex: '#B9B9BC' },
  // Só no texto da ficha: aproximação do nome.
  laranja: { nome: 'Laranja', hex: '#F28C28', aprox: true },
  verde: { nome: 'Verde', hex: '#3A9B48', aprox: true },
  rosa: { nome: 'Rosa', hex: '#F2A7BE', aprox: true },
  carbono: { nome: 'Carbono', hex: '#3B3D40', aprox: true },
  reinoUnido: { nome: 'Reino Unido', bicolor: ['#012169', '#C8102E'], aprox: true },
};

/* ── Fotos ──────────────────────────────────────────────────────────────── */

const G = window.GREEN_GALERIAS || {};

/** Fotos de um modelo pelo número da galeria do WP (1-based). Sem números, todas. */
function fotos(id, ...numeros) {
  const lista = G[id] || [];
  const escolhidas = numeros.length ? numeros.map((n) => lista[n - 1]).filter(Boolean) : lista;
  return escolhidas.map((f) => ({ ...f }));
}

/** Fotos de detalhe: ficam na galeria qualquer que seja a cor escolhida. */
const detalhes = (id, ...numeros) => fotos(id, ...numeros).map((f) => ({ ...f, detalhe: true }));

/* Foto de uma cor enviada em projeto/modelos_a_adicionar/<modelo>/<cor>.webp
   (o nome do arquivo é a chave: azul, branco, grafite…). */
const FC = window.GREEN_FOTOS_COR || {};
function fotoCor(id, cor) {
  const f = FC[id]?.[cor];
  return f ? [{ ...f }] : [];
}

/* O recorte do card como foto de galeria, para a cor que só existe nele. Sem
   miniatura própria: o modal usa o próprio recorte, que já está em cache. */
const doCard = (id, alt) => [{ src: `assets/img/models/${id}-card.webp`, alt, fundo: '#FFFFFF', estudio: true }];

/* Condições de pagamento da loja (Gabriel, 05/11/2026): o preço à vista vale
   só no PIX ou em dinheiro; no cartão a loja não passa 1x, só parcelado com
   juros. Um lugar só para o rótulo do preço, o parcelamento e o FAQ. */
const PAGAMENTO = { aVista: 'PIX ou dinheiro', vezes: 21, cartoes: 'Visa e Master' };
window.GREEN_PAGAMENTO = PAGAMENTO;

/* Black Green (tabela "BLACK MONTH GREEN" da loja, 12/11/2026), até 30/11
   (usuário). Cada modelo em oferta tem `black` = o preço À VISTA da Black e
   `blackParcelas` = o total parcelado da Black (desde 18/11/2026; até ali o
   parcelado não mudava na Black). Dentro da janela, o render.js mostra o à
   vista da Black com o de sempre riscado, uma faixa no card, e a parcela
   tirada do total da Black. Tiger X6 e Tank (Aima) não entram: na planilha
   de 19/11 os dois preços da Black são os de sempre. Fora
   dela, tudo volta sozinho, no relógio de quem visita, sem publicar nada.
   `?gbf-agora=2026-12-01T00:00` na URL testa outra data (vale também para o
   hero da campanha, tools/campanha.js).
   O "Valor antigo" da tabela é o TOTAL no cartão em 12x, não o à vista: o
   "de/por" daqui compara à vista com à vista (decisão do usuário, para não
   anunciar desconto que não existe; CDC art. 37). A "Pulse" da tabela de
   12/11 não está no site.
   Natal Green (Gabriel, 03/12/2026): a Black estendida com outro nome, os
   MESMOS preços (`black` e `blackParcelas`), até 28/12.
   A linha abaixo é do evento LIGADO e quem escreve é o tools/campanha.js
   (`rotulo` e `periodo` de campanhas/<evento>/campanha.json): não edite à
   mão, ligue o evento. */
window.GREEN_BLACK = { nome: 'Natal Green', fim: '2026-12-28T23:59:59-03:00' };

/* Parcelamento da tabela da loja: o total no cartão em PAGAMENTO.vezes (21x
   desde 19/11/2026; antes, 12x), com centavos, como na planilha. O render.js
   tira a parcela da conta (o total não aparece no site, pedido do dono, 05/11). */
const PARCELADO = (total) => ({ vezes: PAGAMENTO.vezes, total, juros: true, cartoes: PAGAMENTO.cartoes });

/* Ordem da vitrine = ordem do site atual. Mexer aqui é a forma certa de
   reordenar; quem não estiver na lista aparece depois, na ordem do catálogo. */
window.GREEN_ORDEM = [
  'v8-pro', 'x13-pro', 'kuyan-litio-pro', 'x13', 'q5-dimoon', 'mech-t',
  'gt2000', 'liberty', 'tiger-x6', 'kn8', 'mike', 'x11-3000w', 'ved',
  'mia-tri', 'roma', 's8-3000w',
  'tank', 'l10', 'l11', 'joy-tri', 'titan',
  't1', 't6', 'tank-scooter', 'ag22', 'gt73-pro',
];

const MODELOS = [
  {
    id: 'v8-pro',
    nome: 'V8 Pro',
    fabricante: null,
    descritivo: 'Bike elétrica',
    tags: ['Estilo', 'Clássica', 'Leveza'],
    categorias: ['autopropelido'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/v8pro-card.webp',
    alt: 'Bike elétrica V8 Pro preta de perfil, com bagageiro dianteiro e pneus fat',
    /* Preço: loja, 30/10/2026, como "V8 Pro 1000W Lítio 48V 15Ah" (era 7.990
       em 12x de 734,59 "s/ juros", do WP, onde se chamava "V8 Ultra").
       Ficha: catálogo do fabricante (Panda, "V8 PRO"), enviado pela loja em
       06/11/2026. Ela corrige a do WP: motor 1000 W (o WP dizia 750 W, com
       pico de 1000 W), autonomia de 45 a 50 km (o WP dizia 97 km, com pedal
       assistido) e cores cinza e preta (o WP dizia preta, laranja e verde).
       Cabe no autopropelido: 1000 W, 32 km/h, 66 cm de largura e 105 cm
       entre eixos. Saíram, até a loja confirmar (usuário, 06/11/2026), três
       itens do WP que o catálogo não traz: câmbio Shimano 7 marchas,
       iluminação full LED e IP54. A marca fica fora do nome (`fabricante:
       null`), escolha do usuário.
       Fotos: as que a loja mandou em 18/11/2026; as do WP eram da V8, não da
       V8 Pro (Gabriel). */
    preco: { valor: 8590, parcelas: PARCELADO(10076.25) }, // tabela da loja, 19/11/2026 (21x)
    black: 7990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 9372.43, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W' },
      autonomia: { valor: 50, unidade: 'km', nota: 'De 45 a 50 km, segundo o fabricante.' },
      bateria: 'Lítio ternário 48V 15Ah, removível',
      recarga: '6 a 7 horas',
      carregador: 'Bivolt 100–240V (48V 3A), tomada convencional',
      freios: 'A disco hidráulicos',
      suspensao: 'Hidráulica na dianteira, com molas na traseira',
      rodas: 'Fat tire 20" × 4.0"',
      carga: 'Até 120 kg',
      dimensoes: '1615 × 660 × 1165 mm · 1050 mm entre eixos',
      peso: '45 kg',
      garantia: '1 ano para motor e bateria',
    },
    equipamentos: [
      'Três modos: elétrico, pedal assistido e só pedal',
      'Banco duplo, preto ou marrom',
      'Cesta dianteira',
      'Quadro de aço',
    ],
    cores: [COR.cinza, COR.preta],
    galeria: fotos('v8-pro'),
  },
  {
    id: 'x13-pro',
    nome: 'X13 Pro',
    fabricante: null,
    descritivo: 'Scooter elétrica',
    tags: ['Estilo', 'Clássica', 'Leveza'],
    categorias: ['autopropelido'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/x13-pro-card.webp',
    alt: 'Scooter elétrica X13 Pro vermelha e preta com pneus largos',
    // Loja, 30/10/2026 (era 11.990, do WP; bateria do WP: 60V 24Ah).
    preco: { valor: 10590, parcelas: PARCELADO(12422.29) }, // tabela da loja, 19/11/2026 (21x)
    black: 9990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 11718.48, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W', nota: 'Pico de 2500 W.' },
      autonomia: { valor: 50, unidade: 'km' },
      bateria: 'Lítio 60V 20Ah, removível',
      carregador: 'Smart (5A) bivolt 110/220V, tomada convencional',
      garantia: '1 ano para motor e bateria',
    },
    equipamentos: ['Bluetooth', 'Conector de cabo USB', 'Marcha ré', 'Suporte de celular', 'Piloto automático'],
    cores: [{ ...COR.vermelha, hex: '#F94B52' }, COR.carbono, COR.branca],
    galeria: fotos('x13-pro'),
  },
  {
    id: 'kuyan-litio-pro',
    nome: 'Kuyan Lítio Pro',
    fabricante: 'Aima',
    descritivo: 'Scooter elétrica',
    tags: ['Estilo', 'Mobilidade', 'Urban'],
    categorias: ['autopropelido'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/kuyan-litio-pro-card.webp',
    alt: 'Scooter elétrica Aima Kuyan Lítio Pro branca com banco bege e cesta',
    preco: { valor: 8590, parcelas: PARCELADO(10076.25) }, // tabela da loja, 19/11/2026 (21x)
    black: 7990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 9372.43, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W', nota: 'Pico de 2000 W.' },
      autonomia: { valor: 70, unidade: 'km' },
      bateria: 'Lítio 48V 24Ah, removível',
      carregador: 'Smart (3A) bivolt 110/220V, tomada convencional',
      garantia: '2 anos para motor e 6 meses para bateria',
    },
    /* A ficha lista seis cores; as amostras cadastradas são bege e azul, e as
       fotos da galeria são da azul. */
    cores: [COR.bege, { nome: 'Azul', hex: '#7D9DD4' }, COR.cinza, COR.preta, COR.branca, COR.prata, COR.verde],
    galeria: fotos('kuyan-litio-pro'),
  },
  {
    id: 'x13',
    nome: 'X13',
    fabricante: null,
    descritivo: 'Scooter elétrica',
    tags: ['Estilo', 'Confiança', 'Clássica'],
    categorias: ['autopropelido'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/x13-card-loja.webp',
    alt: 'Scooter elétrica X13 preta com pneus largos, farol redondo e encosto',
    // Loja, 30/10/2026 (era 9.590, do WP; bateria do WP: 60V 24Ah).
    preco: { valor: 9990, parcelas: PARCELADO(11718.48) }, // tabela da loja, 19/11/2026 (21x)
    black: 8990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 10545.45, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W', nota: 'Pico de 2000 W.' },
      autonomia: { valor: 50, unidade: 'km' },
      bateria: 'Lítio 60V 20Ah, removível',
      carregador: 'Smart (5A) bivolt 110/220V, tomada convencional',
      garantia: '1 ano para motor e bateria',
    },
    /* Card preto a pedido do Gabriel (18/11/2026): foto de anúncio do Mercado
       Livre, mandada pela loja (modelos_a_adicionar/x13). A branca é a de
       estúdio do WP; a roda é detalhe. */
    cores: [
      { ...COR.preta, galeria: fotoCor('x13', 'preta') },
      { ...COR.branca, galeria: fotos('x13', 1) },
      COR.reinoUnido, COR.laranja,
    ],
    galeria: detalhes('x13', 2),
  },
  {
    id: 'q5-dimoon',
    nome: 'Q5 Dimoon',
    fabricante: 'Aima',
    descritivo: 'Scooter elétrica',
    tags: ['Estilo', 'Design', 'Clássica'],
    categorias: ['autopropelido'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/q5-dimoon-card.webp',
    alt: 'Scooter elétrica Aima Q5 Dimoon creme com banco vermelho e baú',
    preco: { valor: 11590, parcelas: PARCELADO(13595.31) }, // tabela da loja, 19/11/2026 (21x)
    black: 10590, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 12422.29, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W', nota: 'Pico de 2600 W.' },
      autonomia: { valor: 80, unidade: 'km' },
      bateria: 'LiFePO4 64V 30Ah (1.200 ciclos), removível',
      carregador: 'Smart (5A) bivolt 110/220V, tomada convencional',
      garantia: '2 anos para motor e 6 meses para bateria',
    },
    equipamentos: ['Conexão com app', 'Conector de cabo USB', 'Marcha ré', 'Sensor de pezinho', 'Controle de tração'],
    cores: [COR.bege, COR.preta, COR.cinza, COR.verde, COR.rosa, COR.azul],
    galeria: fotos('q5-dimoon'),
  },
  {
    id: 'mech-t',
    oculto: true, // fora da vitrine a pedido do cliente (28/10/2026)
    nome: 'MECH-T',
    fabricante: null,
    descritivo: 'Scooter elétrica',
    tags: ['Estilo', 'Potência', 'Leveza'],
    categorias: ['autopropelido'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/mech-t-card.webp',
    alt: 'Scooter elétrica MECH-T preta fosca com baú traseiro',
    preco: { valor: 10990, parcelas: '12x R$ 1.024,17 s/ juros' },
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W', nota: 'Pico de 2600 W.' },
      autonomia: { valor: 50, unidade: 'km' },
      bateria: 'Lítio 60V 24Ah, removível',
      carregador: 'Smart bivolt 110/220V, tomada convencional',
      garantia: '1 ano para motor e bateria',
    },
    equipamentos: ['Bluetooth', 'Conector de cabo USB', 'Marcha ré', 'Piloto automático'],
    cores: [COR.pretaFosca, COR.vermelha, COR.cinza, COR.branca],
    galeria: fotos('mech-t'),
  },
  {
    id: 'gt2000',
    nome: 'GT2000',
    fabricante: null,
    descritivo: 'Bike elétrica',
    tags: ['Estilo', 'Confiança', 'Autonomia'],
    categorias: ['autopropelido'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/gt2000-card.webp',
    alt: 'Bike elétrica GT2000 preta com pneus de trilha',
    preco: { valor: 11590, parcelas: PARCELADO(13595.31) }, // tabela da loja, 19/11/2026 (21x)
    black: 10590, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 12422.29, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W', nota: 'Pico de 2000 W.' },
      autonomia: { valor: 100, unidade: 'km', nota: 'Com pedal assistido.' },
      bateria: 'Lítio 48V 30Ah (2.200 ciclos), removível',
      carregador: 'Smart bivolt 110/220V, tomada convencional',
      freios: 'A disco hidráulicos',
      suspensao: 'Dianteira invertida com regulagem',
      rodas: 'Aro 24" com pneu de trilha',
      protecao: 'IP54 · resistente à poeira e água',
      garantia: '1 ano para motor e bateria',
    },
    equipamentos: ['Câmbio Shimano 7 marchas', '5 modos de condução', 'Modo torque para rampas', 'Iluminação full LED'],
    cores: [COR.preta, COR.laranja, COR.verde],
    galeria: fotos('gt2000'),
  },
  {
    id: 'liberty',
    // Endereço da página = o do WP (/modelos-de-motos/liberty-a500/): herda o histórico no Google.
    slug: 'liberty-a500',
    nome: 'Liberty',
    fabricante: 'Aima',
    descritivo: 'Scooter elétrica',
    tags: ['Estilo', 'Potência', 'Design'],
    categorias: ['autopropelido'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/liberty-card.webp',
    alt: 'Scooter elétrica Aima Liberty prata com baú traseiro',
    // Loja, 29/10/2026 (era 11.990 em 10x de 1.199, do WP).
    preco: { valor: 10990, parcelas: PARCELADO(12891.50) }, // tabela da loja, 19/11/2026 (21x)
    black: 9990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 11718.48, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    /* Autonomia: o card diz 50 km; a ficha, "de 50 a 70 km". Vale o card, e
       a faixa da ficha vai na nota. Bateria: o WP dizia "Lítio"; a tabela da
       loja (29/10/2026) diz LiFePO4. */
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W', nota: 'Motor AIMA Hub, pico de 2600 W.' },
      autonomia: { valor: 50, unidade: 'km', nota: 'De 50 a 70 km, segundo a ficha.' },
      bateria: 'LiFePO4 64V 30Ah',
      recarga: '7 a 8 horas',
      carregador: 'Bivolt 110–220V, tomada comum',
      freios: 'Disco dianteiro e traseiro',
      rodas: 'Alumínio',
      dimensoes: '1769 × 680 × 1150 mm · 1250 mm entre eixos',
    },
    equipamentos: ['Baú traseiro incluso', 'Farol em LED', 'Painel digital LED', 'Econômica e silenciosa', 'Baixo custo de manutenção'],
    // Fotos 10 a 14 da galeria do WP são as cinco cores; 1 a 9, detalhes.
    cores: [
      { ...COR.prata, galeria: fotos('liberty', 10) },
      { ...COR.vermelhaEscura, galeria: fotos('liberty', 11) },
      { ...COR.bege, galeria: fotos('liberty', 12) },
      { nome: 'Dourada', hex: '#BAAF8E', galeria: fotos('liberty', 13) },
      { ...COR.preta, galeria: fotos('liberty', 14) },
    ],
    galeria: detalhes('liberty', 1, 2, 3, 4, 5, 6, 7, 8, 9),
  },
  {
    id: 'tiger-x6',
    nome: 'Tiger X6',
    fabricante: 'Aima',
    descritivo: 'Scooter elétrica',
    tags: ['Estilo', 'Design', 'Economia'],
    categorias: ['ciclomotor', 'scooter'],
    classificacao: 'ciclomotor',
    foto: 'assets/img/models/tiger-x6-card.webp',
    alt: 'Scooter elétrica Aima Tiger X6 preta com farol em LED azul',
    // Loja, 29/10/2026 (era 23.900 em até 10x, do WP).
    preco: { valor: 20990, parcelas: PARCELADO(24621.70) }, // tabela da loja, 19/11/2026 (21x; sem preço de Black)
    specs: {
      velocidade: { valor: 80, unidade: 'km/h' },
      potencia: { valor: 3000, unidade: 'W', nota: 'Pico de 6000 W.' },
      autonomia: { valor: 103, unidade: 'km' },
      bateria: '2 baterias de lítio removíveis, 60V 29Ah',
      carregador: 'Smart (5A), tomada convencional',
      freios: 'A disco hidráulicos, dianteiro e traseiro, com CBS',
      suspensao: 'Hidráulica dianteira e traseira',
      rodas: 'Aro 12"',
      protecao: 'IPX7 · resistente à água',
      carga: 'Até 180 kg',
      garantia: '2 anos para motor e 1 ano para bateria',
    },
    equipamentos: [
      'Alto-falantes Bluetooth', 'Iluminação full LED', 'Painel LED',
      'Acionamento por chave ou controle', 'Alarme antifurto sonoro e com travamento',
      'Marcha ré', 'Descanso lateral com sensor', 'Cavalete central',
    ],
    // Fotos 1 a 4 da galeria do WP são as quatro cores; 5 a 22, detalhes.
    cores: [
      { ...COR.prata, galeria: fotos('tiger-x6', 1) },
      { ...COR.branca, galeria: fotos('tiger-x6', 2) },
      { ...COR.preta, galeria: fotos('tiger-x6', 3) },
      { ...COR.cinza, galeria: fotos('tiger-x6', 4) },
    ],
    galeria: detalhes('tiger-x6', 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22),
  },
  {
    id: 'kn8',
    /* Fora da vitrine de 28/10 a 19/11/2026; voltou a pedido do Gabriel
       (uma unidade na loja). */
    nome: 'KN8',
    fabricante: 'Kappak',
    descritivo: 'Scooter elétrica',
    tags: ['Leveza', 'Dia a dia', 'Economia'],
    categorias: ['autopropelido'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/kn8-card.webp',
    alt: 'Scooter elétrica Kappak KN8 branca e preta com baú',
    preco: { valor: 9990, parcelas: PARCELADO(11718.48) }, // tabela da loja, 19/11/2026 (21x); no WP, 11.490 em 10x sem juros
    black: 8990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 10545.45, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W' },
      autonomia: { valor: 60, unidade: 'km' },
      bateria: 'Lítio 60V 24Ah',
      freios: 'A disco, dianteiro e traseiro',
      suspensao: 'Reforçada',
      rodas: 'Aro 10"',
      carga: 'Até 150 kg',
    },
    equipamentos: ['Painel digital'],
    cores: [COR.branca, COR.azul],
    galeria: fotos('kn8'),
  },
  {
    id: 'mike',
    nome: 'Mike',
    fabricante: 'Aima',
    descritivo: 'Triciclo elétrico',
    tags: ['Estilo', 'Conforto', 'Design'],
    categorias: ['autopropelido', 'triciclo'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/mike-card.webp',
    recorte: false, // a foto do card do WP veio com fundo branco, sem alfa
    alt: 'Triciclo elétrico Aima Mike verde com banco marrom e cesta',
    // Loja, 30/10/2026 (era 13.990 em até 10x, do WP).
    preco: { valor: 11590, parcelas: PARCELADO(13595.31) }, // tabela da loja, 19/11/2026 (21x)
    black: 10590, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 12422.29, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    /* Autonomia: o card diz 50 km; a ficha, "de 30 a 50 km". Bateria: a da
       tabela da loja (30/10/2026); o WP dizia grafeno chumbo 72V 21,8Ah, fixa. */
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 650, unidade: 'W', nota: 'Pico de 1500 W.' },
      autonomia: { valor: 50, unidade: 'km', nota: 'De 30 a 50 km, segundo a ficha.' },
      bateria: 'Lítio 60V 24Ah',
      carregador: 'Smart bivolt, com desligamento automático',
      freios: 'A tambor',
      suspensao: 'Dianteira e traseira',
      carga: 'Até 140 kg (90 kg em subidas)',
    },
    equipamentos: [
      'Assentos para até 3 pessoas (bancos ocultos/retráteis)', 'Baú integrado com trava',
      'Painel digital LCD com borda infinita', '3 modos de velocidade e marcha ré',
      'Iluminação full LED com farol alto e baixo', 'Alarme, setas e buzina',
    ],
    // Fotos 5 a 8 da galeria do WP são as cores; 1 a 4, detalhes.
    cores: [
      { nome: 'Verde', hex: '#9DB788', galeria: fotos('mike', 6) },
      { nome: 'Bege', hex: '#BAAF8E', galeria: fotos('mike', 7) },
      { nome: 'Cinza', hex: '#A0A0A0', galeria: fotos('mike', 8) },
      { nome: 'Azul-claro', hex: '#B8CED6', galeria: fotos('mike', 5) },
    ],
    galeria: detalhes('mike', 1, 2, 3, 4),
  },
  {
    id: 'x11-3000w',
    nome: 'X11 3000W',
    fabricante: 'MotoChefe',
    descritivo: 'Scooter elétrica',
    tags: ['Potência', 'Agilidade', 'Urban'],
    categorias: ['ciclomotor'],
    classificacao: 'ciclomotor',
    foto: 'assets/img/models/x11-3000w-card.webp',
    alt: 'Scooter elétrica MotoChefe X11 3000W com a bandeira do Reino Unido',
    /* Loja, 30/10/2026, como "X11-12 3000W Lítio 60V 24Ah" (era 12.490 em até
       10x, do WP, que não informava a bateria). */
    preco: { valor: 11590, parcelas: PARCELADO(13595.31) }, // tabela da loja, 19/11/2026 (21x)
    black: 10590, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 12422.29, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    specs: {
      velocidade: { valor: 70, unidade: 'km/h' },
      potencia: { valor: 3000, unidade: 'W' },
      autonomia: { valor: 50, unidade: 'km', nota: 'Com a bateria extra.' },
      bateria: 'Lítio 60V 24Ah',
      recarga: '6 a 8 horas',
      carregador: 'Bivolt',
      freios: 'A disco',
      rodas: 'Liga leve aro 10"',
      protecao: 'IP65 · resistente à água',
      carga: 'Até 180 kg',
    },
    equipamentos: [
      'Alarme com bloqueio e trava', 'Painel digital', 'Liga/desliga com cartão NFC',
      'Compartimento para bateria extra', 'Encosto para passageiro',
      'Farol de LED com 3 níveis', 'Porta-objetos sob o assento',
    ],
    /* O popup do WP não tinha cores. Grafite, preta e vermelha vieram com foto
       em modelos_a_adicionar; Reino Unido é a do card e da foto 1 do WP. */
    cores: [
      { ...COR.reinoUnido, aprox: false, galeria: fotos('x11-3000w', 1) },
      { nome: 'Grafite', hex: '#4A4D52', galeria: fotoCor('x11-3000w', 'grafite') },
      { ...COR.preta, galeria: fotoCor('x11-3000w', 'preto') },
      { ...COR.vermelha, galeria: fotoCor('x11-3000w', 'vermelho') },
    ],
    galeria: detalhes('x11-3000w', 2, 3, 4, 5),
  },
  {
    id: 'ved',
    oculto: true, // fora da vitrine a pedido do cliente (28/10/2026)
    nome: 'VED',
    fabricante: 'MotoChefe',
    descritivo: 'Triciclo elétrico',
    tags: ['Conforto', 'Dia a dia', 'Economia'],
    categorias: ['autopropelido', 'triciclo'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/ved-card.webp',
    alt: 'Triciclo elétrico MotoChefe VED vermelho com baú e encosto',
    preco: { valor: 14900, parcelas: 'Em até 10x sem juros no cartão' },
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W' },
      autonomia: { valor: 45, unidade: 'km' },
      bateria: 'Lítio 48V 20Ah',
      carregador: 'Bivolt',
      freios: 'A disco hidráulico, traseiro',
      rodas: 'Roda de segurança antiderrapante',
      carga: 'Até 150 kg',
    },
    equipamentos: [
      'Controle remoto de acionamento', 'Farol de LED em 3 níveis', 'Piso antiderrapante',
      'Quadro em aço carbono', 'Alarme com bloqueio e trava', 'Buzina', 'Chave reserva',
    ],
    cores: [COR.vermelhaEscura, { nome: 'Cinza', hex: '#515151' }, COR.branca],
    galeria: fotos('ved'),
  },
  {
    id: 'mia-tri',
    nome: 'Mia Tri',
    fabricante: 'MotoChefe',
    descritivo: 'Triciclo elétrico',
    tags: ['Estilo', 'Clássica', 'Leveza'],
    categorias: ['autopropelido', 'triciclo'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/mia-tri-card.webp',
    alt: 'Triciclo elétrico MotoChefe Mia Tri azul-claro com baú',
    // Loja, 30/10/2026 (era 12.990 em até 10x, do WP).
    preco: { valor: 11990, parcelas: PARCELADO(14064.52) }, // tabela da loja, 19/11/2026 (21x)
    black: 10990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 12891.50, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    /* A ficha do WP traz "Tamanho do veículo: 1356562mm", medida truncada no
       cadastro. Fica fora até a loja confirmar (ver README). */
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 800, unidade: 'W' },
      autonomia: { valor: 40, unidade: 'km' },
      bateria: 'Lítio 60V 20Ah',
      freios: 'Disco dianteiro e tambor traseiro',
      suspensao: 'Hidráulica dianteira e traseira',
      rodas: 'Liga leve',
      carga: 'Até 180 kg',
      peso: '87,75 kg',
      rampa: 'Até 12°',
    },
    /* Azul-claro é a do card e do site atual (sem foto de galeria: usa o
       recorte). Azul, branca, preta e vermelha vieram com foto. A foto 1 do WP
       (a Mia Tri preta inteira) sai: a preta agora tem foto de estúdio. */
    cores: [
      { ...COR.azulClaro, galeria: doCard('mia-tri', 'Triciclo elétrico MotoChefe Mia Tri azul-claro com baú') },
      { nome: 'Azul', hex: '#1B3FB0', galeria: fotoCor('mia-tri', 'azul') },
      { ...COR.branca, galeria: fotoCor('mia-tri', 'branco') },
      { ...COR.preta, hex: '#1C1C1C', galeria: fotoCor('mia-tri', 'preto') },
      { ...COR.vermelha, hex: '#C8161D', galeria: fotoCor('mia-tri', 'vermelho') },
    ],
    galeria: detalhes('mia-tri', 2, 3, 4, 5, 6),
  },
  {
    id: 'roma',
    oculto: true, // fora da vitrine a pedido do cliente (28/10/2026)
    nome: 'Roma',
    fabricante: 'MotoChefe',
    descritivo: 'Scooter elétrica',
    tags: ['Conforto', 'Design', 'Clássica'],
    categorias: ['ciclomotor'],
    classificacao: 'ciclomotor',
    foto: 'assets/img/models/roma-card.webp',
    alt: 'Scooter elétrica MotoChefe Roma azul-claro com banco marrom',
    preco: { valor: 16490, parcelas: 'Em até 10x sem juros no cartão' },
    specs: {
      velocidade: { valor: 50, unidade: 'km/h', nota: 'Com a 2ª bateria, até 70 km/h.' },
      potencia: { valor: 3000, unidade: 'W' },
      autonomia: { valor: 50, unidade: 'km', nota: 'Com a 2ª bateria, até 100 km. Varia com o nível de velocidade.' },
      bateria: 'Até 2 baterias de lítio 72V 25Ah, com uso simultâneo',
      recarga: '4 a 6 horas',
      carregador: 'Bivolt',
      freios: 'A disco hidráulicos, traseiros',
      rodas: 'Ferro aro 12"',
    },
    equipamentos: [
      'Banco duplo', 'Trava na ignição', 'Modo parking', 'Descanso central',
      'Alarme com bloqueio e trava', 'Porta-objetos', 'Velocidade ajustável em 3 níveis', 'Marcha ré',
    ],
    // Azul-claro: foto 1 do WP (a do card). Bege e preta: modelos_a_adicionar.
    cores: [
      { ...COR.azulClaro, galeria: fotos('roma', 1) },
      { nome: 'Bege', hex: '#D0C6B3', galeria: fotoCor('roma', 'bege') },
      { ...COR.preta, hex: '#101010', galeria: fotoCor('roma', 'preto') },
    ],
    galeria: detalhes('roma', 2, 3),
  },
  {
    id: 's8-3000w',
    oculto: true, // sem estoque, chegando em breve (Gabriel, 18/11/2026)
    nome: 'S8 3000W',
    fabricante: 'MotoChefe',
    descritivo: 'Scooter elétrica',
    tags: ['Estilo', 'Potência', 'Autonomia'],
    categorias: ['ciclomotor'],
    classificacao: 'ciclomotor',
    foto: 'assets/img/models/s8-3000w-card.webp',
    alt: 'Scooter elétrica MotoChefe S8 3000W prata e preta com pneus largos',
    /* Loja, 30/10/2026, como "S8-12 3000W Lítio 60V 24Ah" (era 13.490 em até
       10x, do WP, que não informava a bateria). */
    preco: { valor: 12590, parcelas: PARCELADO(14768.33) }, // tabela da loja, 19/11/2026 (21x)
    black: 11590, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 13595.31, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    /* DIVERGÊNCIA (README): o card diz 50 km/h e 3000 W; a ficha lista duas
       versões, 2000 W/50 km/h/aro 10" e 3000 W/70 km/h/aro 12". O card
       mistura as duas. Fica o card, com as versões na nota. */
    specs: {
      velocidade: { valor: 50, unidade: 'km/h', nota: 'A ficha lista 2000 W a 50 km/h (aro 10") e 3000 W a 70 km/h (aro 12").' },
      potencia: { valor: 3000, unidade: 'W' },
      autonomia: { valor: 80, unidade: 'km', nota: 'Com a bateria extra.' },
      bateria: 'Lítio 60V 24Ah',
      recarga: '6 a 8 horas',
      carregador: 'Bivolt',
      freios: 'A disco',
      rodas: 'Liga leve aro 10" ou 12", conforme a versão',
      protecao: 'IP65 · resistente à água',
      carga: 'Até 180 kg',
    },
    equipamentos: [
      'Alarme com bloqueio e trava', 'Painel digital', 'Liga/desliga com cartão NFC',
      'Compartimento para bateria extra', 'Encosto para passageiro', 'Farol de LED com 3 níveis',
    ],
    /* Só as cores COM foto (modelos_a_adicionar), decisão do cliente em
       19/10/2026: as oito amostras do WP quebravam a linha de cores do modal.
       Saíram a vermelha e as três listradas, que não tinham fotografia. O
       "cinza" das amostras do WP é o grafite. */
    cores: [
      { ...COR.preta, hex: '#101010', galeria: [...fotoCor('s8-3000w', 'preto'), ...fotos('s8-3000w', 1)] },
      { nome: 'Grafite', hex: '#4A4D52', galeria: fotoCor('s8-3000w', 'grafite') },
      { nome: 'Azul', hex: '#1833C3', galeria: fotoCor('s8-3000w', 'azul') },
      { ...COR.branca, galeria: fotoCor('s8-3000w', 'branco') },
    ],
    galeria: detalhes('s8-3000w', 2, 3),
  },

  /* ── Fora do WP (28/10/2026) ─────────────────────────────────────────── */

  {
    id: 'tank',
    nome: 'Tank',
    fabricante: 'Aima',
    descritivo: 'Triciclo de carga elétrico',
    tags: ['Carga pesada', 'Trabalho', 'Robustez'],
    categorias: ['ciclomotor', 'triciclo'],
    /* 117 cm de largura: passa dos 70 cm do autopropelido. A loja o vende como
       ciclomotor (29/10/2026): exige CNH e emplacamento. Sem "homologado",
       que o site da Aima não diz. */
    classificacao: 'ciclomotorSemHomologacao',
    foto: 'assets/img/models/tank-card.webp',
    alt: 'Triciclo de carga elétrico Aima Tank cáqui, com caçamba e cabine aberta',
    preco: { valor: 20990, parcelas: PARCELADO(24621.70) }, // tabela da loja, 19/11/2026 (21x; sem preço de Black)
    /* Fonte: aimabrasil.com.br/modelos/aima-tank (fabricante), menos a
       bateria, que é a da tabela da loja (29/10/2026: chumbo 40V 65Ah). O
       fabricante só descreve a de 60V 45/52Ah, e a autonomia (60 ou 70 km) e
       a recarga (6 a 8 h) dele são dessa versão: saíram, a pedido do cliente,
       até a loja informar as da 40V. */
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W', nota: 'Pico de 2500 W.' },
      bateria: 'Chumbo 40V 65Ah',
      freios: 'De cubo, dianteiro e traseiro',
      suspensao: 'Traseira hidráulica',
      rodas: 'Pneus 3,50-12 e 3,75-12',
      carga: 'Até 400 kg',
      dimensoes: '3145 × 1170 × 1340 mm (C × L × A) · assento a 710 mm',
    },
    equipamentos: ['Caçamba de carga', 'Display LCD Bafang'],
    galeria: [
      ...doCard('tank', 'Triciclo de carga elétrico Aima Tank cáqui, com caçamba e cabine aberta'),
      ...fotos('tank'),
    ],
  },
  {
    id: 'l10',
    oculto: true, // sem estoque, chegando em breve (Gabriel, 18/11/2026)
    nome: 'L10',
    fabricante: 'Atomi',
    descritivo: 'Patinete elétrico',
    tags: ['Agilidade', 'Potência', 'Dobrável'],
    categorias: ['patinete'],
    /* 40 km/h de fábrica: passa dos 32 km/h do autopropelido. */
    classificacao: 'consultar',
    foto: 'assets/img/models/l10-card.webp',
    recorte: false, // foto do anúncio com fundo branco, sem alfa
    alt: 'Patinete elétrico Atomi L10 preto, de perfil, em estúdio',
    preco: { valor: 4990, parcelas: PARCELADO(5853.37) }, // tabela da loja, 19/11/2026 (21x)
    black: 4590, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 5384.16, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    /* Fonte: anúncio do Mercado Livre indicado pelo cliente (o modelo lá é
       "L10K"). O anúncio escreve "1,22 cm" e "1,28 cm": são metros. */
    specs: {
      velocidade: { valor: 40, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W' },
      autonomia: { valor: 50, unidade: 'km' },
      bateria: 'Lítio 48V 12,6Ah',
      recarga: '7,5 horas',
      freios: 'A tambor, dianteiro e traseiro, mais freio elétrico traseiro',
      rodas: 'Pneus CST tubeless de 10"',
      carga: 'Até 100 kg',
      dimensoes: '122 × 20 × 128 cm (C × L × A)',
      peso: '32 kg',
    },
    equipamentos: [
      'Dobrável', '3 modos de condução', 'Painel de LED',
      'Farol, lanterna e setas', 'Campainha',
    ],
    cores: [COR.preta],
    galeria: [...doCard('l10', 'Patinete elétrico Atomi L10 preto, de perfil, em estúdio'), ...fotos('l10')],
  },
  {
    id: 'l11',
    oculto: true, // sem estoque, chegando em breve (Gabriel, 18/11/2026)
    nome: 'L11',
    fabricante: 'Atomi',
    descritivo: 'Patinete elétrico',
    tags: ['Potência', 'Dois motores', 'Dobrável'],
    categorias: ['patinete'],
    /* 60 km/h de fábrica: passa dos 32 km/h do autopropelido. */
    classificacao: 'consultar',
    foto: 'assets/img/models/l11-card.webp',
    recorte: false, // foto do anúncio com fundo branco, sem alfa
    alt: 'Patinete elétrico Atomi L11 cinza-escuro com detalhes laranja, de perfil, em estúdio',
    preco: { valor: 6990, parcelas: PARCELADO(8199.41) }, // tabela da loja, 19/11/2026 (21x)
    black: 6590, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 7730.21, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    /* Fonte: anúncio do Mercado Livre indicado pelo cliente. A potência é a
       da tabela do anúncio; o texto diz "2 x 1000W (potência nominal 800W –
       1000W)", e isso vai na nota. Altura e comprimento em metros (o anúncio
       escreve "cm"). */
    specs: {
      velocidade: { valor: 60, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W', nota: 'Dois motores. O anúncio diz 2 × 1000 W, com potência nominal de 800 a 1000 W.' },
      autonomia: { valor: 60, unidade: 'km' },
      bateria: 'Lítio 48V 20Ah',
      recarga: '10 horas',
      carregador: '2 A',
      freios: 'A disco, dianteiro e traseiro',
      suspensao: 'Dianteira e traseira, ajustável',
      rodas: 'Pneus de 10"',
      protecao: 'IP54 · poeira e respingos',
      carga: 'Até 140 kg',
      dimensoes: '125 × 25 × 134 cm (C × L × A)',
      peso: '35 kg',
    },
    equipamentos: [
      'Dobrável, em alumínio', 'Tração traseira ou nas duas rodas', 'Modos Eco, Drive e Sport',
      'Tela LCD multifuncional', 'Luz de freio, setas e LEDs laterais', 'Buzina',
    ],
    cores: [{ nome: 'Cinza-escuro', hex: '#3B3D40' }],
    galeria: [
      ...doCard('l11', 'Patinete elétrico Atomi L11 cinza-escuro com detalhes laranja, de perfil, em estúdio'),
      ...fotos('l11'),
    ],
  },
  {
    id: 'joy-tri',
    oculto: true, // fora da vitrine a pedido do cliente (17/11/2026: a loja não trabalha com ele no momento)
    nome: 'Joy Tri',
    fabricante: 'MotoChefe',
    descritivo: 'Triciclo elétrico',
    tags: ['Estabilidade', 'Autonomia', 'Praticidade'],
    categorias: ['autopropelido', 'triciclo'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/joy-tri-card.webp',
    alt: 'Triciclo elétrico MotoChefe Joy Tri preto com cesta frontal e banco marrom',
    preco: null, // sem preço por enquanto (cliente, 28/10/2026)
    // Fonte: piracicaba.motochefe.com.br/#modelo/mc-joy-tri. Fotos do cliente.
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 600, unidade: 'W' },
      autonomia: { valor: 55, unidade: 'km' },
      bateria: 'Lítio 60V 20Ah',
      carga: 'Até 180 kg',
    },
    equipamentos: [
      'Painel digital', 'Bateria removível', 'Carregador bivolt',
      '3 níveis de velocidade', 'Porta-treco sob o banco',
    ],
    // Azul medido na foto; a ordem é a da fonte.
    cores: [
      { ...COR.preta, galeria: fotoCor('joy-tri', 'preto') },
      { nome: 'Azul', hex: '#2729AD', galeria: fotoCor('joy-tri', 'azul') },
      { ...COR.branca, galeria: fotoCor('joy-tri', 'branco') },
    ],
    galeria: detalhes('joy-tri'),
  },
  {
    id: 'titan',
    oculto: true, // fora da vitrine a pedido do Gabriel (18/11/2026)
    /* "Tank (Titan)" a pedido do cliente (30/10/2026): o modelo surgiu como
       Tank, antes do triciclo da Aima, e é por esse nome que o procuram. O id
       (e o link #modelo/titan) não muda. */
    nome: 'Tank (Titan)',
    fabricante: 'Voe',
    descritivo: 'Scooter elétrica',
    tags: ['Autonomia', 'Garupa', 'Baú'],
    categorias: ['autopropelido'],
    classificacao: 'autopropelido',
    foto: 'assets/img/models/titan-card.webp',
    alt: 'Scooter elétrica Voe Tank (Titan) branca com farol duplo e baú',
    preco: null, // sem preço por enquanto (cliente, 28/10/2026)
    // Fonte: urbanamotoseletricas.com.br/#modelo/voe-titan. Fotos do cliente.
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W' },
      autonomia: { valor: 70, unidade: 'km' },
      bateria: 'Lítio ferro fosfato 60V 30Ah, removível com alça',
      recarga: '5 horas',
      freios: 'Hidráulicos a disco, dianteiro e traseiro',
      suspensao: 'Amortecedores dianteiro e traseiro',
      rodas: 'Dianteira de liga leve, aro 12"',
      carga: 'Até 180 kg',
    },
    equipamentos: [
      'Baú de 27 litros', 'Banco com espaço para garupa', 'Marcha ré', 'Modo parking',
      '3 níveis de velocidade', 'Tecnologia NFC', 'Alarme antifurto',
      'Painel e setas em LED', 'Carregador bivolt', 'Buzina', 'Chaves reserva',
    ],
    // Cinza da fonte, amostrado na foto (a lataria é cinza-clara).
    cores: [
      { ...COR.branca, galeria: fotoCor('titan', 'branco') },
      { nome: 'Cinza', hex: '#9A9FA6', galeria: fotoCor('titan', 'cinza') },
      { ...COR.preta, galeria: fotoCor('titan', 'preto') },
    ],
    galeria: [],
  },

  /* ── Novos de 17/11/2026 (pedido do usuário) ──────────────────────────────
     Ficha: catálogo da loja (Atomi, "CATÁLOGO ESPECIFICAÇÕES SCOOTERS
     NOVEMBRO 2026", Gabriel, 18/11/2026). Ele substitui o que tinha vindo da
     web (catálogo da Angie e revendas) onde os dois divergem; o que ele não
     traz e a web confirmou continua (recarga, itens de série). Na tabela da
     loja, T1, T6 e Tank têm exatamente os mesmos números. Hex das cores =
     aproximado na foto. As fontes das fotos estão no ORIGEM.md da pasta
     modelos_a_adicionar/<modelo>/.
     Preço: tabela da loja de 18/11/2026 (à vista, 12x, e os dois da Black).
     No T1 e no T6 o à vista da tabela é R$ 1.000 menor do que o Gabriel
     tinha passado antes (11.990 e 13.990): vale a tabela. */

  {
    id: 't1',
    nome: 'T1',
    fabricante: 'TailG',
    descritivo: 'Scooter elétrica',
    tags: ['Autonomia', 'Garupa', 'Design'],
    categorias: ['autopropelido'],
    /* A própria moto traz a plaqueta "Autopropelidos · Motor até 1000w ·
       Velocidade até 32 km/h · Resolução CONTRAN nº 996" (foto da revenda), e
       todos os vendedores a chamam de autopropelido. Largura e entre-eixos:
       nenhuma fonte informa. */
    classificacao: 'autopropelido',
    foto: 'assets/img/models/t1-card.webp',
    alt: 'Scooter elétrica TailG T1 branca, com farol de LED e encosto para garupa',
    preco: { valor: 10990, parcelas: PARCELADO(12891.50) }, // tabela da loja, 19/11/2026 (21x)
    black: 9990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 11718.48, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    /* Ficha: catálogo da loja. O da Angie (angiemotors.app, "AG T1") dizia
       64V, 70 km e pneus 90/90-11 e 90/90-10: valem os da loja. Recarga:
       catálogo da Angie. Itens de série: catálogo da loja, fichas do Mercado
       Livre e fotos. */
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W' },
      autonomia: { valor: 60, unidade: 'km', nota: 'Até 60 km, segundo o catálogo da loja.' },
      bateria: 'Lítio 60V 30Ah',
      recarga: '6 a 7 horas',
      freios: 'Hidráulicos',
      suspensao: 'Hidráulica',
      rodas: 'Aro 10',
      carga: 'Até 180 kg',
      peso: '95 kg',
    },
    equipamentos: [
      'Painel digital colorido', 'Farol e lanterna em LED', 'Marcha ré', 'Modo parking',
      'Alarme', 'Bluetooth', 'Entrada USB', 'Encosto e bagageiro traseiro',
    ],
    cores: [
      { ...COR.branca, galeria: fotoCor('t1', 'branco') },
      { nome: 'Verde camaleão', bicolor: ['#2E7D5B', '#6B3FA0'], aprox: true, galeria: fotoCor('t1', 'verde-camaleao') },
      { ...COR.prata, galeria: fotoCor('t1', 'prata') },
      { nome: 'Cinza', hex: '#5F6266', aprox: true, galeria: fotoCor('t1', 'cinza') },
    ],
    galeria: detalhes('t1'),
  },
  {
    id: 't6',
    nome: 'T6',
    fabricante: 'TailG',
    descritivo: 'Scooter elétrica',
    tags: ['Autonomia', 'Estilo', 'Tecnologia'],
    categorias: ['autopropelido'],
    // 1000 W e 32 km/h (catálogo); vendida como autopropelido. Largura e entre-eixos: sem fonte.
    classificacao: 'autopropelido',
    foto: 'assets/img/models/t6-card.webp',
    alt: 'Scooter elétrica TailG T6 cinza-grafite com frisos vermelhos e para-brisa',
    preco: { valor: 12990, parcelas: PARCELADO(15237.54) }, // tabela da loja, 19/11/2026 (21x)
    black: 11990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 14064.52, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    /* Ficha: catálogo da loja. O da Angie (angiemotors.app, "AG T6") dizia
       64V, 70 km e pneus 90/90-12: valem os da loja. Recarga: catálogo da
       Angie; "removível", NFC e farol de LED: anúncio da Danezi Motos
       (Jundiaí); piloto automático: títulos dos vídeos do canal oficial da
       Angie. Os nomes das cores são os do catálogo da Angie: a foto que ele
       chama de "Preto" é cinza-grafite (só a Limited Edition é preta). */
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W' },
      autonomia: { valor: 60, unidade: 'km', nota: 'Até 60 km, segundo o catálogo da loja.' },
      bateria: 'Lítio 60V 30Ah, removível',
      recarga: '6 a 7 horas',
      freios: 'Hidráulicos',
      suspensao: 'Hidráulica',
      rodas: 'Aro 10',
      carga: 'Até 180 kg',
      peso: '95 kg',
    },
    equipamentos: [
      'Cartão NFC', 'Farol em LED', 'Piloto automático', 'Marcha ré', 'Alarme', 'Bluetooth',
      'Para-brisa', 'Encosto para garupa',
    ],
    cores: [
      { nome: 'Preto', hex: '#55585C', aprox: true, galeria: fotoCor('t6', 'preto') },
      { nome: 'Vermelho e cinza', bicolor: ['#C8CBCF', '#D32F2F'], aprox: true, galeria: fotoCor('t6', 'vermelho-cinza') },
      { nome: 'Verde e cinza', bicolor: ['#C8CBCF', '#7ED321'], aprox: true, galeria: fotoCor('t6', 'verde-cinza') },
      { nome: 'Cinza e dourado', bicolor: ['#6E7074', '#C9A46A'], aprox: true, galeria: fotoCor('t6', 'cinza-dourado') },
      { nome: 'Limited Edition', bicolor: ['#1E1E1E', '#C9A24A'], aprox: true, galeria: fotoCor('t6', 'limited-edition') },
    ],
    galeria: [],
  },
  {
    id: 'tank-scooter',
    /* Só "Tank" (Gabriel, 18/11/2026: "Tank G1" soava "geração 1"). Na
       tabela da loja, "TANK 1". É a Angie AG11 Tank de 1ª geração, a de dois
       faróis redondos; "Carbono" é a pintura. O id não é `tank`, que é o
       triciclo da Aima (no site, os dois se distinguem pela marca e pelo
       tipo, na linha acima do nome). */
    nome: 'Tank',
    fabricante: 'Angie',
    descritivo: 'Scooter elétrica',
    tags: ['Robustez', 'Garupa', 'Tecnologia'],
    categorias: ['autopropelido'],
    /* Todas as revendas: sem CNH e sem placa; a Mundo Encantado diz
       "certificado pelos OCPs" e 59 cm de largura, 120 cm entre eixos. A
       Moobi diz 75 cm de largura: por isso as dimensões ficaram de fora. */
    classificacao: 'autopropelido',
    foto: 'assets/img/models/tank-scooter-card.webp',
    alt: 'Scooter elétrica Angie Tank com carenagem em fibra de carbono e dois faróis redondos',
    preco: { valor: 12990, parcelas: PARCELADO(15237.54) }, // tabela da loja, 19/11/2026 (21x)
    black: 10990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 12891.50, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    /* Ficha: catálogo da loja (bateria 30Ah, 60 km, aro 10, peso, freios e
       suspensão hidráulicos), que resolve o que as revendas divergiam. Do
       resto, entrou o que duas revendas confirmam (Mundo Encantado, com texto
       igual ao da Off Import, Moobi e Scooters Ourinhos); a suspensão
       telescópica e dupla é da Moobi. */
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W' },
      autonomia: { valor: 60, unidade: 'km', nota: 'Até 60 km, segundo o catálogo da loja.' },
      bateria: 'Lítio 60V 30Ah, removível',
      recarga: '6 a 8 horas',
      carregador: 'Bivolt, incluso',
      freios: 'Hidráulicos a disco, dianteiro e traseiro',
      suspensao: 'Hidráulica, telescópica na dianteira e dupla na traseira',
      rodas: 'Aro 10',
      carga: 'Até 180 kg',
      peso: '95 kg',
    },
    equipamentos: [
      'Faróis duplos e iluminação full LED', 'Partida por chave, cartão NFC ou controle remoto',
      'Bluetooth, rádio FM e entrada USB', 'Painel digital', 'Marcha ré', 'Modo parking',
      'Alarme', 'Suporte de celular', 'Protetor de manoplas', 'Pedaleiras retráteis para garupa',
      'Bagageiros dianteiro e traseiro',
    ],
    /* Branco e Camuflada: anunciadas pela Moobi, mas as fotos de lá são
       montagens feitas com IA (não entram no site); ficam só no texto. */
    cores: [
      { ...COR.carbono, galeria: fotoCor('tank-scooter', 'carbono') },
      { nome: 'Cinza', hex: '#7A7D80', aprox: true, galeria: fotoCor('tank-scooter', 'cinza') },
      COR.branca,
      { nome: 'Camuflada', bicolor: ['#4B5320', '#8A7F5A'], aprox: true },
    ],
    galeria: detalhes('tank-scooter'),
  },
  {
    id: 'ag22',
    nome: 'AG22',
    fabricante: 'Angie',
    descritivo: 'Scooter elétrica',
    tags: ['Autonomia', 'Garupa', 'Conforto'],
    categorias: ['autopropelido'],
    /* 1000 W e 32 km/h (catálogo da loja). Largura e entre-eixos: sem fonte.
       Uma revenda (Extreme, OLX) escreve "32 km/h bloqueada e desbloqueado
       até 65 km/h": desbloqueada, deixa de ser autopropelido. Confirmar com a
       loja como ela é vendida. */
    classificacao: 'autopropelido',
    foto: 'assets/img/models/ag22-card.webp',
    alt: 'Scooter elétrica Angie AG22 cinza com detalhes verde-limão, para-brisa e encosto',
    preco: { valor: 10990, parcelas: PARCELADO(12891.50) }, // tabela da loja, 19/11/2026 (21x)
    black: 8990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 10545.45, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    /* Ficha: catálogo da loja, que bate com as revendas (Fortvel Motors, via
       Autobig, e Extreme, OLX) em motor, autonomia, bateria, aro e carga, e
       acrescenta freios, suspensão, peso, ré, alarme e Bluetooth.
       "Removível", NFC e farol de LED: Danezi Motos (Jundiaí). De fora:
       recarga (6 a 7 h ou 6 a 8 h) e dimensões. Sem foto de estúdio: o card
       é recorte de foto de loja. */
    specs: {
      velocidade: { valor: 32, unidade: 'km/h' },
      potencia: { valor: 1000, unidade: 'W' },
      autonomia: { valor: 60, unidade: 'km', nota: 'Até 60 km, segundo o catálogo da loja.' },
      bateria: 'Lítio 60V 30Ah, removível',
      freios: 'Hidráulicos',
      suspensao: 'Hidráulica',
      rodas: 'Pneus 3.50-10',
      carga: 'Até 150 kg',
      peso: '95 kg',
    },
    equipamentos: [
      'Cartão NFC', 'Farol em LED', 'Painel digital', 'Marcha ré', 'Alarme', 'Bluetooth',
      'Para-brisa', 'Banco com espaço para garupa e encosto',
    ],
    // Cores do folheto da Fortvel; só a cinza tem foto.
    cores: [
      { nome: 'Cinza', hex: '#8A9099', aprox: true, galeria: fotoCor('ag22', 'cinza') },
      COR.preta, COR.branca, COR.vermelha,
    ],
    galeria: detalhes('ag22'),
  },
  {
    /* 19/11/2026, Gabriel: chegou na loja. Fotos: as da loja e as do
       fabricante que ele mandou (origem no ORIGEM.md da pasta
       modelos_a_adicionar/gt73-pro/). Ficha: página oficial da Riding'times
       Brasil (br.ridingtimes.com, "GT73 vs. GT73 Pro" e "Specs & Details",
       lida em 19/11/2026). */
    id: 'gt73-pro',
    nome: 'GT73 Pro',
    fabricante: "Riding'times",
    descritivo: 'Moto elétrica off-road',
    tags: ['Potência', 'Off-road', 'Autonomia'],
    /* 3000 W de pico e 60 a 75 km/h: passa, e muito, do autopropelido. O
       fabricante diz que os pedais não a fazem bicicleta elétrica e que o
       uso em via pública depende da classificação (CNH ou ACC, registro,
       placa). Até a loja dizer como a vende, o selo manda consultar, e ela
       não entra em nenhum filtro além de "Todos". */
    categorias: [],
    classificacao: 'consultar',
    foto: 'assets/img/models/gt73-pro-card.webp',
    alt: "Moto elétrica off-road Riding'times GT73 Pro preta de perfil, com pneus de trilha e pedais",
    preco: { valor: 14990, parcelas: PARCELADO(17583.58) }, // tabela da loja, 19/11/2026 (21x)
    black: 13990, // Black Green à vista (tabela da loja, 19/11/2026)
    blackParcelas: 16410.56, // Black Green, total em 21x no cartão (tabela da loja, 19/11/2026)
    /* O destaque da página diz "80KM/H"; a tabela técnica, 60 a 75 km/h:
       vale a tabela. A potência é só a de pico (o fabricante não dá a
       nominal). Garantia: a da página é a da loja on-line do fabricante,
       não a da Green; fica de fora. */
    specs: {
      velocidade: { valor: 75, unidade: 'km/h', nota: 'De 60 a 75 km/h, conforme o piso e a carga, segundo o fabricante.' },
      potencia: { valor: 3000, unidade: 'W', nota: 'Potência de pico, motor no cubo traseiro.' },
      autonomia: { valor: 140, unidade: 'km', nota: 'Só no acelerador; com pedal assistido, até 270 km, segundo o fabricante. Varia com a velocidade e o peso.' },
      bateria: 'Duas de lítio 60V 18Ah, removíveis (2160 Wh no total)',
      recarga: '5 a 6 horas',
      carregador: 'Dois carregadores 67,2V 3A',
      freios: 'Hidráulicos a disco de 230 mm, dianteiro e traseiro, com freio regenerativo (EABS)',
      suspensao: 'Garfo invertido em alumínio na dianteira e amortecedor na traseira',
      rodas: 'Aro 19, pneus off-road 70/100-19, aros de alumínio',
      protecao: 'IPX4',
      carga: 'Até 150 kg',
      dimensoes: '1875 × 730 × 1166 mm · 1270 mm entre eixos',
      peso: '56 kg',
    },
    equipamentos: [
      'Três faróis de LED', 'Lanterna, luz de freio e setas em LED', 'Painel digital colorido',
      'Pedais com sensor de cadência', 'Acelerador de punho', 'Controlador FarDriver 60V 40A',
    ],
    cores: [COR.preta],
    galeria: detalhes('gt73-pro'),
  },
];

/* Só o que está à venda vai para a vitrine, o JSON-LD e os links #modelo/. */
window.GREEN_MODELOS = MODELOS.filter((m) => !m.oculto);

/* FAQ do site atual, as doze perguntas na ordem de lá. Revisão mínima de
   texto: "nos cartão" virou "no cartão", "R$ 0,90 uma carga" virou "por carga"
   e a sigla da resolução ganhou o número por extenso. */
window.GREEN_FAQ = [
  {
    q: 'Quais modelos não precisam de CNH e emplacamento?',
    a: 'Nossos modelos autopropelidos, bikes e patinetes se enquadram corretamente na legislação. Sendo assim, esses modelos não têm a obrigatoriedade de CNH e emplacamento. Autopropelidos: potência de até 1000 W, velocidade de até 32 km/h, no máximo 70 cm de largura e até 130 cm entre eixos, conforme a Resolução CONTRAN nº 996.',
  },
  {
    q: 'Vocês possuem modelos homologados?',
    a: 'Todos os modelos que necessitam de CNH e emplacamento são homologados e atendem às normativas vigentes em nossa legislação.',
  },
  {
    q: 'Vocês vendem as peças para a manutenção das scooters?',
    a: 'Quem é cliente GREEN ENERGY tem acesso a manutenção profissional e ao nosso estoque de peças.',
  },
  {
    q: 'É obrigatório o uso de capacete?',
    a: 'Não. A Resolução CONTRAN nº 996/23 não cita equipamentos de segurança, porém nós da Green Energy sempre aconselhamos!',
  },
  {
    q: 'Vocês têm assistência técnica?',
    a: 'Sim. Nossa loja conta com uma oficina toda equipada, além de estoque de peças para reposição imediata e mão de obra qualificada, feita por técnicos especializados.',
  },
  {
    q: 'Qual é o tempo de recarga completa?',
    a: 'Depende do modelo, mas geralmente entre 4h e 5h para uma carga completa.',
  },
  {
    q: 'Quanto gasto de luz para carregar minha scooter?',
    a: 'Você gasta em torno de R$ 0,90 por carga completa! Pode variar conforme o modelo.',
  },
  {
    q: 'Como faço a limpeza da minha scooter?',
    a: 'Nossas scooters contam com índice de proteção (IP65), que possibilita não só a lavagem a seco, como também a lavagem com água corrente para a melhor limpeza.',
  },
  {
    /* Reescrita com a loja (05/11/2026). A do WP dizia "Até 10x sem juros no
       cartão de crédito, dinheiro, PIX ou transferência bancária": a tabela é
       12x com juros, o à vista é só PIX ou dinheiro e o cartão não passa 1x. */
    q: 'Quais são as formas de pagamento?',
    a: `À vista, no PIX ou em dinheiro. No cartão de crédito (${PAGAMENTO.cartoes}), parcelado em ${PAGAMENTO.vezes}x: o valor da parcela está em cada modelo.`,
  },
  {
    q: 'Posso carregar minha moto em tomada 110V e 220V?',
    a: 'A maioria dos nossos modelos conta com carregador Smart bivolt 110V/220V. Consulte os modelos.',
  },
  {
    q: 'As baterias são de lítio?',
    a: 'Sim! A maioria dos nossos modelos conta com bateria de lítio. Elas são muito mais leves do que os outros tipos de bateria do mesmo tamanho, além de terem vantagens em relação às de chumbo: não viciam (pode carregar a qualquer momento), têm maior vida útil, maior eficiência de carga e descarga e menor tempo de carregamento. Além disso, a maioria das peças das baterias de lítio é reciclável, o que as torna ótimas opções para o meio ambiente.',
  },
  {
    q: 'Motivos para comprar uma scooter elétrica',
    a: 'Veículo autossustentável que te ajuda a otimizar o seu tempo, economizar dinheiro e ainda cuidar do meio ambiente.',
  },
];

/* Depoimentos reais, do Google, como estão no site atual. Texto do cliente
   sem retoque; só saiu o espaço antes da exclamação no do Glauco e o "x11"
   virou "X11", que é o nome do modelo. O avatar é o mesmo do site atual. */
window.GREEN_DEPOIMENTOS = [
  {
    nome: 'Glauco Rocha de Oliveira',
    avatar: 'assets/img/depoimentos/glauco-rocha-de-oliveira.webp',
    origem: 'google',
    estrelas: 5,
    texto: 'Adorei a motinha!!! A Jet tem um ótimo desempenho urbano! É linda para meus passeios, inclusive com a namorada na garupa!',
  },
  {
    nome: 'Madu Magalhães',
    avatar: 'assets/img/depoimentos/madu-magalhaes.webp',
    origem: 'google',
    estrelas: 5,
    texto: 'As motos são excelentes e de altíssima qualidade, o atendimento é incrível todos eles são super atenciosos e cuidadosos com os clientes!',
  },
  {
    nome: 'Natália Pereira',
    avatar: 'assets/img/depoimentos/natalia-pereira.webp',
    origem: 'google',
    estrelas: 5,
    texto: 'MELHOR PÓS VENDA QUE EXISTE!! Super satisfeita com minha moto!! Comprei para ir e voltar do trabalho, além da economia de tempo e dinheiro o atendimento da loja é excelente!! Recomendo!!!',
  },
  {
    nome: 'Diamond Service',
    avatar: 'assets/img/depoimentos/diamond-service.webp',
    origem: 'google',
    estrelas: 5,
    texto: 'Comprei uma moto elétrica com eles, chegou em perfeito estado como esperado. Eles fazem todo o check list antes e correspondeu todas as minhas expectativas. Super indico.',
  },
  {
    nome: 'Marcela Bastos',
    avatar: 'assets/img/depoimentos/marcela-bastos.webp',
    origem: 'google',
    estrelas: 5,
    texto: 'Comprei uma X11 há seis meses e a moto superou as expectativas!! Uso no dia a dia e estou muito feliz com a aquisição. Vale o investimento!!!',
  },
  {
    nome: 'Marcio Quintella',
    avatar: 'assets/img/depoimentos/marcio-quintella.webp',
    origem: 'google',
    estrelas: 5,
    texto: 'Ótimo atendimento, consegui a entrega no mesmo dia a pronta entrega, muito boa a scooter deles, indico dms a galera me atendeu muito bem!!',
  },
];
