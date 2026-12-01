/* ===== Hall da Fama =====
   Dados em assets/hall-dados.js (const hallDaFama). Prévia com dados fictícios: hall-da-fama.html?demo=1 */
(function () {
  if (document.body.dataset.page !== "hall") return;
  const root = document.getElementById("hf");
  const demo = new URLSearchParams(location.search).has("demo");

  const DEMO = [
    { id: "demo-copa", tipo: "copa", nome: "Copa Exemplo", edicao: "1ª Edição", status: "encerrado", fundo: "", trofeu: "", link: "",
      campeao: { nome: "Falcões FC" },
      premios: {
        artilheiro: { psn: "Matador27", time: "Falcões FC", stats: { g: 14, a: 5, j: 7 } },
        garcom: { psn: "Maestro10", time: "Dragões do Norte", stats: { a: 11, g: 4, j: 7 } },
        mvp: { psn: "CraqueBR", time: "Falcões FC", stats: { m: 5, g: 9, a: 6, j: 7 } },
        goleiro: { psn: "Paredao1", time: "Lobos da Vila", stats: { def: 48, gs: 9, j: 6 } } } },
    { id: "demo-br", tipo: "brasileirao", nome: "Brasileirão Exemplo", edicao: "2ª Edição", status: "andamento", fundo: "", trofeu: "", link: "",
      campeao: null,
      premios: {
        artilheiro: { psn: "Foguete33", time: "Tubarões United", parcial: true, stats: { g: 8, a: 2, j: 4 } },
        garcom: { psn: "Mago99", time: "Fênix SC", parcial: true, stats: { a: 6, g: 1, j: 4 } },
        mvp: null,
        goleiro: { psn: "Luvas7", time: "Real Várzea", parcial: true, stats: { def: 21, gs: 4, j: 4 } } } }
  ];
  const dados = typeof hallDaFama !== "undefined" ? hallDaFama : [];

  /* Quais campeonatos entram: a escolha é feita no painel (Campeonato > "Mostrar no Hall da Fama").
     Sem conexão, ou antes de rodar o supabase-campeonato-hall.sql, vale o "mostrar" de hall-dados.js. */
  async function escolhidos() {
    if (demo) return DEMO;
    const local = dados.filter(c => c.mostrar !== false);
    const S = window.SUPABASE || {};
    if (!S.url || !S.key) return local;
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 6000);
      const headers = S.key.startsWith("eyJ") ? { apikey: S.key, Authorization: "Bearer " + S.key } : { apikey: S.key };
      const r = await fetch(`${S.url}/rest/v1/campeonatos?select=*&publico=eq.true&order=created_at.asc`, { headers, signal: ctl.signal });
      clearTimeout(t);
      const banco = r.ok ? await r.json() : [];
      if (!banco.some(c => "hall" in c)) return local;
      const marcados = banco.filter(c => c.hall);
      /* primeiro os que já têm sala preenchida (na ordem do arquivo); os demais ganham uma sala "A definir" */
      const prontos = dados.filter(d => marcados.some(c => c.id === d.campeonato));
      const novos = marcados.filter(c => !dados.some(d => d.campeonato === c.id)).map(c => ({
        id: "camp-" + c.id, campeonato: c.id, tipo: c.formato === "pontos" ? "brasileirao" : "copa", nome: c.nome, edicao: c.edicao,
        status: c.status === "encerrado" ? "encerrado" : "andamento", link: "campeonato.html?c=" + encodeURIComponent(c.id), campeao: null, premios: {} }));
      return prontos.concat(novos);
    } catch (e) { return local; }
  }

  const plural = (n, um, varios) => n === 1 ? um : varios;

  /* "nome - clube" na mesma linha (se não couber, o traço fica com o nome e o clube desce inteiro) */
  const comClube = (nome, time) => `${esc(nome)}${time ? `<span class="hf-traco">&nbsp;-</span> <span class="hf-clube">${esc(time)}</span>` : ""}`;
  const num = v => (v === undefined || v === null || v === "") ? "–" : String(v);
  const imgSrc = f => /^https?:\/\//.test(f) ? f : /^(players|escudos)\//.test(f) ? `assets/${f}?v=${ASSET_V}` : media("hall", f);

  /* Índice de eficiência do goleiro: defesas ÷ (defesas + gols sofridos) × 100 */
  const ieg = s => s && (s.def || 0) + (s.gs || 0) ? (s.def / (s.def + s.gs) * 100).toFixed(1).replace(".", ",") : null;

  const CATS = [
    { k: "artilheiro", ico: "⚽", nome: "Artilheiro", big: s => [num(s.g), "gols"] },
    { k: "garcom", ico: "🎯", nome: "Garçom", big: s => [num(s.a), "assistências"] },
    { k: "mvp", ico: "⭐", nome: "MVP", big: s => [num(s.m), "vezes melhor em campo"] },
    { k: "goleiro", ico: "🧤", nome: "Melhor goleiro", big: s => [ieg(s) ? ieg(s) + "%" : "–", "de eficiência (IEG)"] }
  ];

  /* escudo desenhado, usado enquanto a imagem do campeão não chega */
  const BRASAO = `<svg viewBox="0 0 120 140" aria-hidden="true"><path d="M60 6l48 16v42c0 34-20 56-48 70C32 120 12 98 12 64V22z"/><text x="60" y="88" text-anchor="middle">?</text></svg>`;

  /* quadro do campeão (esquerda): imagem do escudo + nome do time */
  const campeaoHtml = (c, fim) => {
    const q = c.campeao || {};
    const arte = q.foto
      ? `<img src="${esc(imgSrc(q.foto))}" alt="${esc(q.nome ? "Escudo do " + q.nome : "Escudo do campeão")}" loading="lazy" onerror="this.remove()">${BRASAO}`
      : BRASAO;
    return `<figure class="hf-campeao${q.nome ? "" : " vazio"}"><div class="hf-ribbon"><i>🏆</i>Campeão</div>
      <div class="hf-escudo">${arte}</div>
      <figcaption>${q.nome ? `<b>${esc(q.nome)}</b>` : `<small>${fim ? "Campeão" : "Em disputa"}</small><b>${fim ? "A definir" : "Quem levanta a taça?"}</b>`}</figcaption></figure>`;
  };

  /* quadro do vídeo (direita, 16:9): link do YouTube ou arquivo em assets/hall/ */
  const youtubeId = v => (String(v).match(/(?:^youtube:|youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/) || [])[1];
  const videoHtml = c => {
    const v = c.video, titulo = esc("Vídeo da " + c.nome);
    if (!v) return `<div class="hf-video vazio"><div><i aria-hidden="true">▶</i><b>Vídeo em breve</b></div></div>`;
    const yt = youtubeId(v);
    if (yt) return `<div class="hf-video"><iframe src="https://www.youtube-nocookie.com/embed/${yt}?rel=0" title="${titulo}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
    /* sem capa, "#t=0.1" faz o celular mostrar o primeiro quadro em vez de um retângulo preto */
    return `<div class="hf-video"><video src="${esc(imgSrc(v))}${c.capa ? "" : "#t=0.1"}" ${c.capa ? `poster="${esc(imgSrc(c.capa))}"` : ""} controls playsinline preload="metadata" aria-label="${titulo}"></video></div>`;
  };

  const SILHUETA = `<svg viewBox="0 0 120 160" aria-hidden="true"><circle cx="60" cy="52" r="26"/><path d="M8 160c2-44 24-66 52-66s50 22 52 66z"/></svg>`;

  const fotoHtml = (p, cat) => p && p.foto
    ? `<img src="${esc(imgSrc(p.foto))}" alt="${esc(p.psn)}" loading="lazy" onerror="this.remove()">${`<div class="hf-sil">${SILHUETA}</div>`}`
    : `<div class="hf-sil">${SILHUETA}</div>`;

  /* mais de um líder: lista os nomes no lugar da foto */
  const empateHtml = (cat, p) => { const [bv, bl] = cat.big(p.stats || {});
    return `<article class="hf-card parcial empate"><div class="hf-ribbon"><i>${cat.ico}</i>${cat.nome}</div>
      <div class="hf-foto"><ul class="hf-empate">${p.empate.map(x => `<li><span>${comClube(x.psn, x.time)}</span></li>`).join("")}</ul>${p.parcial ? `<span class="hf-lider">Empate</span>` : ""}</div>
      <div class="hf-info"><h4>${comClube("Empate", `${p.empate.length} jogadores`)}</h4></div>
      <div class="hf-big"><b>${esc(bv)}</b><span>${esc(+bv === 1 ? bl.replace(/^vezes/, "vez") : bl)}</span></div></article>`;
  };

  const cardHtml = (cat, p) => {
    if (p && p.empate && p.empate.length) return empateHtml(cat, p);
    if (!p || !p.psn) return `<article class="hf-card vazio"><div class="hf-ribbon"><i>${cat.ico}</i>${cat.nome}</div>
      <div class="hf-foto">${`<div class="hf-sil">${SILHUETA}</div>`}</div>
      <div class="hf-info"><h4>A definir</h4><span class="hf-clube">Ainda sem vencedor</span></div></article>`;
    const s = p.stats || {}, [bv, bl] = cat.big(s);
    const selo = p.parcial ? `<span class="hf-lider">Líder atual</span>` : "";
    return `<article class="hf-card${p.parcial ? " parcial" : ""}${p.arte ? " arte" : ""}"><div class="hf-ribbon"><i>${cat.ico}</i>${cat.nome}</div>
      <div class="hf-foto">${fotoHtml(p, cat)}${p.arte ? "" : selo}</div>${p.arte ? selo : ""}
      <div class="hf-info"><h4>${comClube(p.psn, p.time)}</h4></div>
      <div class="hf-big"><b>${esc(bv)}</b><span>${esc(bl)}</span></div></article>`;
  };

  const salaHtml = (c, i) => {
    const fim = c.status === "encerrado";
    const fundo = c.fundo ? `<div class="hf-fundo" style="background-image:url('${esc(media("hall", c.fundo))}')" aria-hidden="true"></div>` : `<div class="hf-fundo padrao" aria-hidden="true"></div>`;
    /* espaço para a taça aparecer, só nas salas que têm imagem própria */
    const taca = c.fundo ? `<div class="hf-vao" aria-hidden="true"></div>` : c.trofeu ? `<img class="hf-taca img" src="${esc(media("hall", c.trofeu))}" alt="Taça da ${esc(c.nome)}">` : "";
    const tipo = c.tipo === "brasileirao" ? "Brasileirão" : "Copa";
    return `<section class="hf-sala" id="${esc(c.id)}">${fundo}
      <div class="wrap">
        <header class="hf-head"><div><span class="hf-tag ${c.tipo}">${tipo}</span><h2>${esc(c.nome)}</h2>${(t => t ? `<p>${esc(t)}</p>` : "")([c.edicao, !fim && c.ate ? `Parciais até ${c.ate}` : ""].filter(Boolean).join(" · "))}</div>
          <div class="hf-head-r"><span class="hf-status ${fim ? "fim" : "live"}"><i></i>${fim ? "Encerrado" : "Em andamento"}</span>${c.link ? `<a class="btn btn-ghost btn-sm" href="${esc(c.link)}">Ver campeonato</a>` : ""}</div></header>
        ${taca ? `<div class="hf-palco">${taca}</div>` : ""}
        <div class="hf-destaque">${campeaoHtml(c, fim)}${videoHtml(c)}</div>
        <div class="hf-cards">${CATS.map(cat => cardHtml(cat, (c.premios || {})[cat.k])).join("")}</div>
      </div></section>`;
  };

  const desenhar = lista => {
  const fechados = lista.filter(c => c.status === "encerrado").length;
  const hero = `<header class="hf-hero"><div class="wrap">
    <div class="eyebrow">Morpheus FC</div><h1>Hall da Fama</h1>
    <p>Aqui ficam os campeões e os melhores de cada campeonato: artilheiro, garçom, MVP e melhor goleiro.</p>
    ${demo ? `<div class="hf-demo">Prévia com dados fictícios. A página real mostra só os campeonatos do site.</div>` : ""}
    <div class="hf-nums"><div><b>${lista.length}</b><span>${plural(lista.length, "campeonato", "campeonatos")}</span></div><div><b>${fechados}</b><span>${plural(fechados, "encerrado", "encerrados")}</span></div><div><b>${fechados * 4}</b><span>prêmios entregues</span></div></div>
  </div></header>`;

  const subnav = lista.length > 1 ? `<div class="hf-subnav"><div class="wrap">${lista.map(c => `<a href="#${esc(c.id)}">${esc(c.nome)}</a>`).join("")}</div></div>` : "";
  root.innerHTML = hero + subnav + (lista.length ? lista.map(salaHtml).join("") : `<section class="hf-sala"><div class="hf-fundo padrao"></div><div class="wrap"><p class="sec-sub">Os campeonatos aparecem aqui assim que começarem.</p></div></section>`);

  /* destaca no menu de seções a sala que está na tela */
  const links = [...document.querySelectorAll(".hf-subnav a")];
  const espia = () => { let atual = ""; links.forEach(a => { const el = document.getElementById(a.getAttribute("href").slice(1)); if (el && el.getBoundingClientRect().top <= 180) atual = a.getAttribute("href"); }); links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === atual)); };
  if (links.length) { addEventListener("scroll", () => { clearTimeout(espia.t); espia.t = setTimeout(espia, 60); }, { passive: true }); espia(); }
  /* as salas entram depois da consulta: refaz o salto para a âncora do endereço (#sala) */
  const alvo = location.hash && document.getElementById(location.hash.slice(1));
  if (alvo) alvo.scrollIntoView();
  };
  escolhidos().then(desenhar);
})();
