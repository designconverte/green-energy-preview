/* ==========================================================================
   GREEN ENERGY · moldes de HTML (card, preço, selos, FAQ)
   --------------------------------------------------------------------------
   O MESMO molde serve aos dois lados:
   · o navegador: o app.js desenha a vitrine e o FAQ a partir do catalogo.js,
     como sempre (o dado novo aparece sem build);
   · o build: tools/gerar-seo.js grava esse HTML dentro do index.html, para
     quem lê a página SEM rodar JavaScript (ChatGPT, Claude, Perplexity, Bing
     no primeiro passe). Sem isto, a página crua não tinha nenhum modelo,
     preço ou pergunta do FAQ.

   Só funções puras: leem window.GREEN_* na hora da chamada e não tocam no
   DOM. Mudou um molde aqui → rodar `node tools/gerar-seo.js`.
   ========================================================================== */

window.GREEN_RENDER = (() => {
  'use strict';

  const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const real = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  const ICONE_WHATS = '<svg aria-hidden="true"><use href="#i-whats"></use></svg>';

  // Nome para análise: com fabricante quando a loja informa.
  const nomeCompleto = (m) => [m.fabricante, m.nome].filter(Boolean).join(' ');
  const categoriasDe = (m) => m.categorias || (m.categoria ? [m.categoria] : []);

  /* "Olá, gostaria de…" → "Olá, vim pelo instagram e gostaria de…".
     "Olá! Gostaria de…" → "Olá! Vim pelo instagram e gostaria de…".
     Texto que já diz "vim pelo" não ganha outra frase, então aplicar duas
     vezes não duplica. Se ele já vem escrito "vim pelo site" (o botão da
     campanha Black Green), o "site" vira a origem de verdade.
     Fora do padrão "Olá," / "Olá!", a frase vai na frente. */
  function comOrigem(texto, origem) {
    if (!origem) return texto;
    if (/\bvim pelo\b/i.test(texto)) {
      const semOrigem = window.GREEN_CONFIG?.origemAnuncio?.semOrigem || 'site';
      if (origem === semOrigem) return texto;
      return texto.replace(new RegExp(`\\b(vim pelo) ${semOrigem}\\b`, 'i'), `$1 ${origem}`);
    }
    const partes = texto.match(/^(Olá)([,!])\s+([\s\S]*)$/);
    if (!partes) return `Vim pelo ${origem}. ${texto}`;
    const [, ola, pontuacao, resto] = partes;
    const vim = pontuacao === '!' ? 'Vim' : 'vim';
    return `${ola}${pontuacao} ${vim} pelo ${origem} e ${resto.charAt(0).toLowerCase()}${resto.slice(1)}`;
  }

  /* Origem do anúncio (config.origemAnuncio): o utm_source do endereço
     manda; sem ele, vale o que a visita trouxe antes (a pessoa chega na home
     pelo anúncio e abre um modelo depois); sem nada, `semOrigem`. Fica no
     sessionStorage: some quando a aba fecha. Só o navegador chama (app.js e
     privacidade.html), antes de montar os links, e guarda o resultado em
     window.GREEN_ORIGEM. Chave desligada: null, e nada muda na mensagem. */
  const CHAVE_ORIGEM = 'green_origem_anuncio';

  function resolverOrigem() {
    const opcoes = window.GREEN_CONFIG.origemAnuncio;
    if (!opcoes || !opcoes.ativo) return null;
    const fontes = opcoes.fontes || {};
    const semOrigem = opcoes.semOrigem || 'site';
    const conhecidos = Object.values(fontes);

    const daUrl = new URLSearchParams(location.search).get('utm_source');
    if (daUrl !== null) {
      const chave = daUrl.trim().toLowerCase();
      const nome = Object.prototype.hasOwnProperty.call(fontes, chave) ? fontes[chave] : null;
      try {
        if (nome) sessionStorage.setItem(CHAVE_ORIGEM, nome);
        else sessionStorage.removeItem(CHAVE_ORIGEM);
      } catch (e) { /* sem storage: vale só para esta página */ }
      return nome || semOrigem;
    }

    let guardada = null;
    try { guardada = sessionStorage.getItem(CHAVE_ORIGEM); } catch (e) { /* idem */ }
    return guardada && conhecidos.includes(guardada) ? guardada : semOrigem;
  }

  /** Monta o link do WhatsApp com a mensagem já preenchida. */
  function linkWhats(chave, trocas = {}) {
    const cfg = window.GREEN_CONFIG;
    let texto = cfg.mensagens[chave] || cfg.mensagens.geral;
    for (const [k, v] of Object.entries(trocas)) {
      texto = texto.replaceAll(`{${k}}`, v);
    }
    const prefixo = cfg.prefixoMensagem;
    if (prefixo && !texto.toLowerCase().startsWith(prefixo.toLowerCase())) texto = `${prefixo}. ${texto}`;
    /* GREEN_ORIGEM só existe no navegador (app.js). No build ele não existe e
       a página gerada guarda a mensagem de sempre; o app.js acerta os links
       dela quando a página abre. */
    texto = comOrigem(texto, window.GREEN_ORIGEM);
    const numero = chave === 'assistencia' ? (cfg.assistencia?.e164 || cfg.whatsapp.e164) : cfg.whatsapp.e164;
    return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  }

  /* Ordem da vitrine: GREEN_ORDEM primeiro, o resto na ordem do catálogo. */
  function ordenados() {
    const todos = window.GREEN_MODELOS || [];
    const prioridade = window.GREEN_ORDEM || [];
    if (!prioridade.length) return todos;
    const posicao = new Map(prioridade.map((id, i) => [id, i]));
    return todos
      .map((m, i) => ({ m, i }))
      .sort((a, b) => {
        const pa = posicao.has(a.m.id) ? posicao.get(a.m.id) : Infinity;
        const pb = posicao.has(b.m.id) ? posicao.get(b.m.id) : Infinity;
        return pa - pb || a.i - b.i;
      })
      .map((x) => x.m);
  }

  function selos(m, classe = '') {
    const c = m.classificacao ? window.GREEN_CLASSIFICACOES[m.classificacao] : null;
    if (!c) return '';
    return `<ul class="selos ${classe}" aria-label="Classificação legal">${c.selos.map((s) => `
      <li class="selo selo--${s.tom}">${escapar(s.t)}</li>`).join('')}</ul>`;
  }

  /* No máximo três números, sempre nesta ordem, só os que a loja informa. */
  const ORDEM_NUMEROS = [
    ['velocidade', 'Velocidade'],
    ['potencia', 'Potência'],
    ['autonomia', 'Autonomia'],
  ];
  const numerico = (v) => v && typeof v === 'object' && v.valor != null && v.unidade;

  function numeros(m, classe = '') {
    const s = m.specs;
    const disponiveis = s ? ORDEM_NUMEROS.filter(([campo]) => numerico(s[campo])) : [];
    if (!disponiveis.length) return '';
    return `
        <dl class="specs ${classe}">
          ${disponiveis.map(([campo, rotulo]) => `
            <div class="spec">
              <dt>${rotulo}</dt>
              <dd><b>${escapar(s[campo].valor)}</b><span>${escapar(s[campo].unidade)}</span></dd>
            </div>`).join('')}
        </dl>`;
  }

  /* Sem preço (modelo novo antes de a loja informar): o bloco continua no
     lugar, para o card não ficar mais baixo que os vizinhos da fileira. */
  /* Parcelamento confirmado pela loja (29/10/2026) vem como objeto: o dado é
     o total no cartão e a parcela sai da conta, para não voltar a divergir
     do total (README, seção 1). O texto herdado do WP continua string.
     Decisão do cliente (29/10/2026): "sem juros" por extenso quando não há
     juros; com juros, a linha não fala neles.
     05/11/2026 (loja): o à vista é só no PIX ou dinheiro, então o rótulo diz
     onde ele vale e a parcela vem como alternativa ("ou 21x"), em tom mais
     discreto que o preço. Os cartões aceitos aparecem também no card
     ("tem que deixar na home"), numa linha própria: junto da parcela, o pior
     caso vazava o card a 320, 1024, 1280 e 1440 px. Sem o total a prazo, no
     card e no modal (pedido do dono, mesmo avisado do Decreto 5.903/2006;
     README, seção 1): o card e o modal mostram as mesmas linhas. */
  function parcelas(p) {
    if (!p) return '';
    if (typeof p === 'string') return `<span class="preco__parcelas">${escapar(p)}</span>`;
    const juros = p.juros ? '' : ' sem juros';
    const linha = `<span class="preco__parcelas">ou ${p.vezes}x de ${real.format(p.total / p.vezes)}${juros}</span>`;
    const cartoes = p.cartoes ? `<span class="preco__cartoes">no cartão ${escapar(p.cartoes)}</span>` : '';
    return linha + cartoes;
  }

  /* ── Black Green (catalogo.js, GREEN_BLACK) ──────────────────────────────
     A janela é conferida no relógio de quem visita (e, no build, no da
     máquina): passou do fim, o preço normal volta sem publicar nada.
     `?gbf-agora=AAAA-MM-DDTHH:MM` simula outra data (o mesmo parâmetro do
     hero da campanha). Sem horário de fuso no parâmetro, vale Brasília. */
  function agora() {
    const q = typeof location !== 'undefined' && /[?&]gbf-agora=([^&#]+)/.exec(location.search || '');
    if (q) {
      const v = decodeURIComponent(q[1]);
      const t = Date.parse(/[zZ]|[+-]\d\d:\d\d$/.test(v) ? v : `${v}-03:00`);
      if (!Number.isNaN(t)) return t;
    }
    return Date.now();
  }

  function emBlack() {
    const b = window.GREEN_BLACK;
    if (!b?.fim) return false;
    const t = agora();
    return t <= Date.parse(b.fim) && (!b.inicio || t >= Date.parse(b.inicio));
  }

  /** Preço Black do modelo, só dentro da janela e só se for desconto de verdade. */
  const precoBlack = (m) => (emBlack() && m.black && m.preco?.valor && m.black < m.preco.valor ? m.black : null);
  /** O parcelado que vale agora: na Black, o total da Black (`blackParcelas`), se for menor. */
  function parcelasVigentes(m) {
    const p = m.preco?.parcelas;
    if (!p || typeof p !== 'object' || !emBlack() || !m.blackParcelas || !(m.blackParcelas < p.total)) return p;
    return { ...p, total: m.blackParcelas };
  }
  /** O preço à vista que vale agora (tracking, JSON-LD). */
  const precoVigente = (m) => precoBlack(m) || m.preco?.valor || null;
  /** "30/11" do fim da Black, no fuso de Brasília. */
  const fimBlack = () => {
    const d = new Date(Date.parse(window.GREEN_BLACK.fim) - 3 * 3600e3);
    return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
  };
  const inteiro = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  const antes = (v, formato) => `<span class="preco__de"><span class="u-visually-hidden">Antes: </span><s>${formato.format(v)}</s></span>`;

  /* Faixa sobre a foto do card: a campanha, o à vista de antes riscado e o
     desconto em reais. O riscado mora AQUI e não na linha do preço: com a
     Termina (larga), "R$ 9.990,00 R$ 10.990,00" não cabe no card de 4
     colunas e alargava o card por dentro. */
  function faixaBlack(m) {
    const b = precoBlack(m);
    if (!b) return '';
    return `<p class="faixa-black"><span>${escapar(window.GREEN_BLACK.nome)}</span>`
      + `<span>${antes(m.preco.valor, inteiro)} <strong>${inteiro.format(m.preco.valor - b)} off</strong></span></p>`;
  }

  /* No card o bloco do preço tem as mesmas linhas de sempre (a fileira
     continua alinhada com quem não está em oferta). No modal (e na página
     do modelo), que é largo, entram o nome e o prazo e o riscado ao lado. */
  function preco(m, classe = '') {
    const b = precoBlack(m);
    if (b) {
      const aVista = window.GREEN_PAGAMENTO?.aVista;
      const largo = classe.includes('preco--modal');
      const faixa = largo ? `<span class="preco__black">${escapar(window.GREEN_BLACK.nome)} · até ${fimBlack()}</span>` : '';
      return `
        <p class="preco preco--black ${classe}">
          ${faixa}<span class="preco__rotulo">${aVista ? `À vista · ${escapar(aVista)}` : 'À vista'}</span>
          <span class="preco__valor">${real.format(b)}${largo ? ` ${antes(m.preco.valor, real)}` : ''}</span>
          ${parcelas(parcelasVigentes(m))}
        </p>`;
    }
    if (!m.preco?.valor) {
      return `
        <p class="preco ${classe}">
          <span class="preco__rotulo">Valor</span>
          <span class="preco__valor">Sob consulta</span>
          <span class="preco__parcelas">Condições pelo WhatsApp</span>
        </p>`;
    }
    const aVista = window.GREEN_PAGAMENTO?.aVista;
    return `
        <p class="preco ${classe}">
          <span class="preco__rotulo">${aVista ? `À vista · ${escapar(aVista)}` : 'Valor'}</span>
          <span class="preco__valor">${real.format(m.preco.valor)}</span>
          ${parcelas(parcelasVigentes(m))}
        </p>`;
  }

  /* Linha de cima do nome. No modal: "Aima · Scooter elétrica". No card só
     cabe uma informação sem quebrar linha (e desalinhar os nomes da fileira):
     a marca, ou o tipo quando a loja não informa a marca. */
  const eyebrow = (m) => [m.fabricante, m.descritivo].filter(Boolean).join(' · ');
  const eyebrowCurto = (m) => m.fabricante || m.descritivo || '';

  /* Card da vitrine. Nos botões, o texto oculto fica DENTRO do rótulo: solto,
     virava um item a mais do flex e ganhava o gap, descentralizando o botão.
     (Nada de <!-- --> no HTML gerado: regra do usuário, ver tools/html-limpo.js.) */
  function card(m) {
    const bloco = numeros(m) || `
        <p class="card__pendente"><strong>Ficha técnica sob consulta</strong>
          Velocidade, potência e autonomia confirmadas pelo WhatsApp.</p>`;
    const tags = (m.tags || []).join(' · ');
    return `
        <li data-anima>
          <article class="card" data-id="${escapar(m.id)}">
            <div class="card__midia">
              <button class="card__foto${m.recorte === false ? ' card__foto--chapada' : ''}" type="button" data-detalhes="${escapar(m.id)}"
                      aria-label="Ver detalhes do ${escapar(m.nome)}">
                <img src="${escapar(m.foto)}" alt="${escapar(m.alt)}" loading="lazy" decoding="async" width="640" height="536">
              </button>
              ${selos(m, 'card__selos')}
              ${faixaBlack(m)}
            </div>
            <div class="card__corpo">
              <div class="card__cabeca">
                <p class="card__eyebrow">${escapar(eyebrowCurto(m))}</p>
                <h3 class="card__nome">${escapar(m.nome)}</h3>
                ${tags ? `<p class="card__tags">${escapar(tags)}</p>` : ''}
              </div>
              ${bloco}
              ${preco(m, 'card__preco')}
              <div class="card__acoes">
                <a class="btn btn--primario btn--card" href="${linkWhats('modelo', { modelo: m.nome })}" target="_blank" rel="noopener">${ICONE_WHATS}<span>Comprar<span class="u-visually-hidden"> o ${escapar(m.nome)} pelo WhatsApp</span></span></a>
                <a class="btn btn--contorno btn--card" href="${urlModelo(m)}" data-detalhes="${escapar(m.id)}"><span>+ Detalhes<span class="u-visually-hidden"> do ${escapar(m.nome)}</span></span></a>
              </div>
            </div>
          </article>
        </li>`;
  }

  /* FAQ: a primeira pergunta já vem aberta. */
  function faq(lista) {
    return (lista || []).map((f, i) => `
      <div class="faq__item${i === 0 ? ' is-aberto' : ''}">
        <h3 class="faq__pergunta">
          <button class="faq__botao" type="button" aria-expanded="${i === 0}" aria-controls="faq-r${i}" id="faq-q${i}">
            <span>${escapar(f.q)}</span>
            <span class="faq__sinal" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="faq__resposta" id="faq-r${i}" role="region" aria-labelledby="faq-q${i}">
          <div><p>${escapar(f.a)}</p></div>
        </div>
      </div>
    `).join('');
  }

  /* ── Detalhe do modelo (modal da home E página do modelo) ─────────────── */

  const HEX_VALIDO = /^#[0-9a-fA-F]{6}$/;
  /* Caminho de imagem do próprio site, para entrar em `url()` dentro de um
     atributo style: qualquer outra coisa é descartada, não remendada. */
  const IMAGEM_LOCAL = /^assets\/img\/[a-z0-9/_-]+\.webp$/;

  const temFoto = (c) => Array.isArray(c?.galeria) && c.galeria.length > 0;

  /* Bolinha que não troca a foto parece quebrada (pedido do cliente,
     27/10/2026). Cor sem foto sai do seletor e vai por extenso para a
     ficha (ver ficha). O catálogo continua com todas: chegando a foto, a
     bolinha volta sozinha. */
  const paletaDe = (m) => (m.cores || []).filter(temFoto);

  /* A cor troca as fotos do VEÍCULO INTEIRO. As de detalhe ficam sempre. */
  function fotosDaCor(m, paleta, corAtiva) {
    const daCor = paleta[corAtiva]?.galeria;
    if (!daCor) return m.galeria || [];
    return [...daCor, ...(m.galeria || []).filter((f) => f.detalhe)];
  }

  /* Foto de estúdio: cabe inteira sobre a cor da própria borda, e a sobra do
     quadro some. Foto de ambiente: cabe inteira sobre uma cópia desfocada de
     si mesma, para não boiar numa faixa de cor chapada.
     URL ABSOLUTA (`base` = document.baseURI): `url()` dentro de variável CSS
     é resolvida a partir da folha que a usa (assets/css/), não da página.
     Relativa, dava 404. Sem `base` (build), a cópia desfocada fica para o
     navegador, que redesenha a galeria ao carregar. */
  function slide(f, k, total, base) {
    const fundo = HEX_VALIDO.test(f.fundo || '') ? f.fundo : '#F5F7F2';
    const ambiente = !f.estudio && IMAGEM_LOCAL.test(f.src);
    const estilo = ambiente && base
      ? `--fundo:${fundo};--foto:url('${new URL(f.src, base).href}')`
      : `--fundo:${fundo}`;
    return `
        <div class="modal__slide${ambiente ? ' is-ambiente' : ''}" role="group" aria-roledescription="slide"
             aria-label="${k + 1} de ${total}" style="${escapar(estilo)}">
          <img src="${escapar(f.src)}" alt="${escapar(f.alt)}" draggable="false" decoding="async"
               ${f.w ? `width="${Number(f.w)}" height="${Number(f.h)}"` : ''}${k > 0 ? ' loading="lazy"' : ''}>
        </div>`;
  }

  const slides = (fotos, base) => fotos.map((f, k) => slide(f, k, fotos.length, base)).join('');

  const miniaturas = (fotos, i) => fotos.map((f, k) => `
        <button class="modal__mini" type="button" data-foto="${k}" aria-current="${k === i}"
                aria-label="Ver foto ${k + 1} de ${fotos.length}">
          <img src="${escapar(f.mini || f.src)}" alt="" loading="lazy" decoding="async" width="180" height="127">
        </button>
      `).join('');

  /* "Preta, Laranja e Verde". */
  function nomesPorExtenso(nomes) {
    try {
      return new Intl.ListFormat('pt-BR', { type: 'conjunction' }).format(nomes);
    } catch (e) {
      return nomes.join(', ');
    }
  }

  function ficha(m, paleta) {
    const classe = m.classificacao ? window.GREEN_CLASSIFICACOES[m.classificacao] : null;
    const nomes = (m.cores || []).map((c) => c.nome);
    // Alguma cor ficou fora do seletor: a lista completa vai por extenso.
    const coresNoTexto = nomes.length > paleta.length ? nomesPorExtenso(nomes) : null;
    const specs = {
      ...(m.specs || {}),
      ...(classe ? { classificacao: classe.ficha } : {}),
      ...(coresNoTexto ? { cores: coresNoTexto } : {}),
    };
    /* Campo sem dado simplesmente não aparece: dez linhas de "não
       informado" comunicam ausência, não especificação. */
    return window.GREEN_FICHA_ORDEM
      .filter(([chave]) => specs[chave] != null)
      .map(([chave, rotulo]) => {
        const bruto = specs[chave];
        const valor = typeof bruto === 'object' ? `${bruto.valor} ${bruto.unidade}` : bruto;
        // Número com condição carrega a condição NA MESMA LINHA.
        const nota = typeof bruto === 'object' && bruto.nota
          ? `<small class="ficha__nota">${escapar(bruto.nota)}</small>`
          : '';
        return `<div><dt>${rotulo}</dt><dd>${escapar(valor)}${nota}</dd></div>`;
      }).join('');
  }

  const equipamentos = (m) => (m.equipamentos || []).map((item) => `<li>${escapar(item)}</li>`).join('');

  /**
   * Fundo da bolinha, em ordem de precedência: bicolor → imagem → hex.
   * SEGURANÇA: o valor entra numa declaração CSS dentro de um atributo
   * style, então hex passa pela regex e imagem só se for caminho do próprio
   * site (IMAGEM_LOCAL). O resto é descartado e cai no hex.
   */
  const parDeHex = (v) => Array.isArray(v) && v.length === 2 && v.every((h) => HEX_VALIDO.test(h));

  function fundoDoSwatch(c) {
    if (parDeHex(c.bicolor)) return `background:linear-gradient(135deg, ${c.bicolor[0]} 50%, ${c.bicolor[1]} 50%)`;
    if (c.imagem && IMAGEM_LOCAL.test(c.imagem)) return `background:url('${c.imagem}') center/cover no-repeat`;
    return `background:${HEX_VALIDO.test(c.hex || '') ? c.hex : 'transparent'}`;
  }

  const swatches = (paleta, corAtiva) => paleta.map((c, i) => `
        <button class="modal__swatch" type="button" data-cor="${i}"
                aria-pressed="${i === corAtiva}" aria-label="Cor ${escapar(c.nome)}"
                title="${escapar(c.nome)}">
          <i style="${fundoDoSwatch(c)}" aria-hidden="true"></i>
        </button>
      `).join('');

  /* Página do modelo: o MESMO endereço do WordPress (/modelos-de-motos/<slug>/),
     para cada modelo herdar o histórico que já tem no Google. `slug` no
     catálogo só quando o do WP era outro (Liberty → liberty-a500). Relativo:
     vale na raiz do domínio e na prévia (subpasta), e as páginas de modelo
     usam <base href="../../">. */
  const urlModelo = (m) => `modelos-de-motos/${m.slug || m.id}/`;

  return {
    escapar, real, ICONE_WHATS, nomeCompleto, categoriasDe, linkWhats, comOrigem, resolverOrigem,
    ordenados, selos, numeros, parcelas, preco, eyebrow, eyebrowCurto, card, faq,
    HEX_VALIDO, IMAGEM_LOCAL, paletaDe, fotosDaCor, slides, miniaturas, ficha,
    equipamentos, swatches, urlModelo,
    emBlack, precoBlack, precoVigente, parcelasVigentes, fimBlack,
  };
})();
