/* Campeonato do Morpheus FC.
   PROTÓTIPO: tudo abaixo (times, jogos e jogadores) é DADO DE EXEMPLO só para você ver o visual.
   Quando for valendo, os times e os IDs entram pelo painel admin e os jogos/estatísticas vêm dos amistosos de cada clube.
   Campos principais:
     numTimes / porGrupo / classificam : formato (16 times, 4 por grupo, 2 passam = quartas; 8 times, 2 grupos, 2 passam = semis)
     status : "inscricoes" | "andamento" | "encerrado"
     jogos  : fase = "grupos" | "quartas" | "semis" | "final". casa/fora = id do time, ou vaga ("1A" = 1º do grupo A, "V1" = vencedor do jogo 1 da fase anterior).
              gc / gf = gols de casa / de fora (null = ainda não jogou). */
const campeonato = (() => {
  const qp = new URLSearchParams(location.search), pedido = qp.get("estado");   /* só na prévia: ?demo=1&estado=inscricoes|andamento|encerrado&n=8|10|16 ou ?formato=pontos&n=4..16 */
  const estado = pedido === "inscricoes" || pedido === "encerrado" ? pedido : "andamento";
  const PONTOSD = qp.get("formato") === "pontos";   /* ?formato=pontos: prévia do campeonato de pontos corridos (n = 4 a 16 clubes) */
  const N = PONTOSD ? Math.min(16, Math.max(4, +qp.get("n") || 10)) : [8, 10].includes(+qp.get("n")) ? +qp.get("n") : 16, G = PONTOSD ? 1 : N <= 10 ? 2 : N / 4, TG = N / G;   /* G grupos de TG times (8 = 2x4, 10 = 2x5, 16 = 4x4; pontos corridos = 1 grupo só) */
  const base = new Date(); base.setHours(20, 0, 0, 0); base.setDate(base.getDate() + (estado === "inscricoes" ? 10 : estado === "encerrado" ? -34 : PONTOSD ? -8 : -4));
  const nomes = ["Falcões FC","Dragões do Norte","Real Várzea","Lobos da Vila","Tubarões United","Fênix SC","Titãs FC","Atlético Tropeiro",
                 "Cobras de Aço","Gigantes da Serra","Pantera Negra FC","Furacão Azul","Guerreiros FC","Leões do Sul","Corsários FC","Viking Pro"];
  const nomes8 = ["Morpheus FC","CHORUMADORES","1N1M1GO5","Mo Paz Slk FC","Adrena FC","DVorcaro FC","Igrejinha FCE","Rio de Bosta"];
  const plat = ["PlayStation","Xbox","PC"];
  const todosTimes = (!PONTOSD && N === 8 ? nomes8 : nomes.slice(0, N)).map((nome, i) => ({ id: i + 1, nome, plataforma: plat[i % 3], clubId: String(100100 + i * 37), grupo: "ABCD"[Math.floor(i / TG)] }));
  const rnd = s => { const x = Math.sin(s * 9301.7) * 10000; return x - Math.floor(x); };
  const dia = (o, h) => { const d = new Date(base); d.setDate(d.getDate() + o); d.setHours(h, 0, 0, 0); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}T${String(h).padStart(2, "0")}:00`; };
  const jogos = []; let id = 1;
  /* rodadas de cada grupo: método do círculo (grupo de 5 tem folga em cada rodada) */
  const circulo = n => { const l = [...Array(n).keys()]; if (n % 2) l.push(null); const m = l.length, out = []; for (let r = 0; r < m - 1; r++) { const par = []; for (let i = 0; i < m / 2; i++) { const a = l[i], b = l[m - 1 - i]; if (a !== null && b !== null) par.push([a, b]); } out.push(par); l.splice(1, 0, l.pop()); } return out; };
  const rodadas = circulo(TG), extra = (rodadas.length - 3) * 2;   /* dias a mais antes do mata-mata */
  rodadas.forEach((par, r) => "ABCD".slice(0, G).split("").forEach((g, gi) => par.forEach(([a, b], k) => {
    const t = todosTimes.filter(x => x.grupo === g);
    const jogado = estado === "encerrado" || (estado === "andamento" && r < (PONTOSD ? Math.ceil(rodadas.length * .45) : rodadas.length - 1));
    jogos.push({ id: id++, fase: "grupos", grupo: g, rodada: r + 1, data: dia(r * 2 + (gi > 1 ? 1 : 0), 20 + k), casa: t[a].id, fora: t[b].id,
      gc: jogado ? Math.floor(rnd(id) * 5) : null, gf: jogado ? Math.floor(rnd(id + 50) * 4) : null });
  })));
  const mata = PONTOSD ? [] : N <= 10
    ? [["semis", ["1A", "2B"], dia(7 + extra, 20)], ["semis", ["1B", "2A"], dia(7 + extra, 21)], ["final", ["V1", "V2"], dia(14 + extra, 20)]]
    : [["quartas", ["1A", "2B"], dia(7, 20)], ["quartas", ["1C", "2D"], dia(7, 21)], ["quartas", ["1B", "2A"], dia(8, 20)], ["quartas", ["1D", "2C"], dia(8, 21)],
       ["semis", ["V1", "V2"], dia(14, 20)], ["semis", ["V3", "V4"], dia(14, 21)], ["final", ["V1", "V2"], dia(21, 20)]];
  /* no mata-mata não há empate: no estado "encerrado" todos os jogos têm vencedor */
  const placar = k => { const a = 1 + Math.floor(rnd(k * 7) * 3), b = Math.floor(rnd(k * 13) * 3); return a === b ? [a + 1, b] : rnd(k) > .5 ? [a, b] : [b, a]; };
  mata.forEach(([fase, [c, f], data]) => { const [gc, gf] = estado === "encerrado" ? placar(id) : [null, null]; jogos.push({ id: id++, fase, data, casa: c, fora: f, gc, gf }); });
  const times = estado === "inscricoes" ? todosTimes.slice(0, Math.round(N * .75)).map(t => ({ ...t, grupo: null })) : todosTimes;
  const jogadores = [];
  if (estado !== "inscricoes") times.forEach((t, i) => ["a", "b"].forEach((s, k) => jogadores.push({
    psn: ["Craque", "Maestro", "Matador", "Muralha", "Driblador", "Foguete", "Tanque", "Mago"][(i + k * 3) % 8] + String(10 + i * 3 + k), time: t.id,
    j: 2, g: Math.floor(rnd(i * 7 + k) * 5), a: Math.floor(rnd(i * 5 + k + 90) * 4), m: Math.floor(rnd(i * 3 + k + 40) * 2) })));
  if (estado !== "inscricoes") times.forEach((t, i) => jogadores.push({ psn: ["Paredao", "Gato", "Muralha", "Luvas", "Trave", "Pegador"][i % 6] + String(1 + i), time: t.id, pos: "G", j: 2, g: 0, a: 0, m: 0, def: 4 + Math.floor(rnd(i * 11 + 5) * 12), gs: Math.floor(rnd(i * 13 + 8) * 6) }));
  /* estatísticas de exemplo sem empates no topo (para os prêmios mostrarem um nome só) */
  const rank = (campo, topo, off) => jogadores.filter(p => p.pos !== "G").sort((a, b) => rnd(a.time * 7 + a.psn.length + off) - rnd(b.time * 7 + b.psn.length + off) || a.psn.localeCompare(b.psn))
    .forEach((p, r) => { p[campo] = Math.max(0, topo - r); });
  if (estado !== "inscricoes") {
    rank("g", estado === "encerrado" ? 12 : 5, 1); rank("a", estado === "encerrado" ? 9 : 4, 2); rank("m", estado === "encerrado" ? 5 : 2, 3);
    jogadores.filter(p => p.pos === "G").forEach((p, i) => { p.def = 18 + (i * 7) % 11 + (estado === "encerrado" ? 20 : 0); p.gs = 2 + (i * 5) % 6; });
    if (estado === "encerrado") jogadores.forEach(p => { p.j = 4 + Math.floor(rnd(p.psn.length + p.time) * 3); });
  }
  return {
    demo: true,
    nome: "Copa Nossa Jogatina", edicao: "1ª Edição", slogan: `${N} clubes. Um troféu. Só um campeão.`,
    status: estado, numTimes: N, porGrupo: TG, classificam: 2, formato: PONTOSD ? "pontos" : "grupos",
    inicio: dia(0, 20), prazos: Object.fromEntries(Array.from({ length: 40 }, (_, i) => [i + 1, dia(i * 2 + 1, 0).slice(0, 10)])),
    plataformas: "PlayStation, Xbox e PC",
    /* Fotos de fundo de cada parte (arquivos dentro de assets/bg/). Vazio = só o visual padrão. Tamanho ideal: 1920 x 900 px, JPG, até 250 KB. */
    fotos: { hero: "", grupos: "", jogos: "", matamata: "", stats: "", premiacao: "", regras: "" },
    times, jogos: estado === "inscricoes" ? jogos.filter(j => j.fase !== "grupos") : jogos, jogadores,
    premios: [
      ["🏆", "Campeão", "Troféu virtual e card de campeão com o escudo do clube em destaque no site"],
      ["🥈", "Vice-campeão", "Medalha virtual e menção no Morpheus News"],
      ["⚽", "Artilheiro", "Quem fizer mais gols na competição"],
      ["🎯", "Garçom", "Líder de assistências"],
      ["⭐", "Craque do campeonato", "Mais vezes eleito melhor em campo"],
      ["🧤", "Melhor goleiro", "Maior Índice de Eficiência do Goleiro (IEG): defesas ÷ (defesas + gols sofridos) × 100"],
      ["🛡️", "Defesa menos vazada", "Clube que sofrer menos gols"]
    ],
    regras: [
      ["Formato", PONTOSD ? "Pontos corridos em ida e volta: todos os clubes se enfrentam duas vezes e quem somar mais pontos é o campeão." : "Fase de grupos (todos contra todos dentro do grupo), depois " + (N <= 10 ? "" : "quartas de final, ") + "semifinais e final, em jogo único."],
      ["Os jogos", "Todos os jogos são amistosos entre os clubes, nos horários definidos pela organização."],
      ["Plataformas", "Aberto a todas as plataformas."],
      ["Pontuação", "Vitória vale 3 pontos, empate 1 e derrota 0."],
      ["Desempate", "Pontos, saldo de gols, gols marcados e número de vitórias."],
      ["Melhor goleiro", "O prêmio de Melhor Goleiro será concedido ao atleta que apresentar o maior Índice de Eficiência do Goleiro (IEG) durante o campeonato. IEG = Defesas ÷ (Defesas + Gols Sofridos) × 100. O índice representa o percentual de defesas em relação ao total de defesas realizadas e gols sofridos."]
    ]
  };
})();

/* Lê o campeonato publicado (campeonatos, campeonato_times e campeonato_jogos no Supabase) e converte para o formato usado na página. */
async function carregaCampeonato() {
  const cfg = window.SUPABASE || {};
  if (!cfg.url || !cfg.key) return null;
  const h = cfg.key.startsWith("eyJ") ? { apikey: cfg.key, Authorization: "Bearer " + cfg.key } : { apikey: cfg.key };
  const get = async p => { const r = await fetch(`${cfg.url}/rest/v1/${p}`, { headers: h }); if (!r.ok) throw new Error(p + ": " + r.status); return r.json(); };
  try {
    const cs = await get("campeonatos?select=*&publico=eq.true&order=created_at.desc&limit=50");
    if (!cs.length) return null;
    const pedido = new URLSearchParams(location.search).get("c");
    const c = cs.find(x => x.id === pedido) || cs[0];
    const [ts, js] = await Promise.all([
      get(`campeonato_times?select=*&campeonato_id=eq.${c.id}&order=created_at.asc`),
      get(`campeonato_jogos?select=*&campeonato_id=eq.${c.id}&order=ordem.asc`)]);
    const num = {}; ts.forEach((t, i) => { num[t.id] = i + 1; });
    const pts = c.formato === "pontos", g = pts ? 1 : (c.num_times <= 10 ? 2 : 4);
    return {
      demo: false, formato: pts ? "pontos" : "grupos", nome: c.nome, edicao: c.edicao, slogan: c.slogan, status: c.status, numTimes: c.num_times, porGrupo: c.num_times / g, classificam: 2,
      inicio: c.inicio, prazos: c.prazos || {}, plataformas: c.plataformas, fotos: c.fotos || {}, premios: c.premios || [], regras: c.regras || [],
      times: ts.map(t => ({ id: num[t.id], nome: t.nome, plataforma: t.plataforma, clubId: t.club_id, grupo: pts ? "A" : t.grupo })),
      jogos: js.map(j => ({ id: j.id, fase: j.fase, grupo: pts ? "A" : j.grupo, rodada: j.rodada, data: j.data,
        casa: j.casa ? num[j.casa] : j.casa_vaga, fora: j.fora ? num[j.fora] : j.fora_vaga, gc: j.gols_casa, gf: j.gols_fora, stats: j.stats })),
      jogadores: null
    };
  } catch (e) { console.warn("Campeonato indisponível:", e.message); return null; }
}

(async function () {
  if (document.body.dataset.page !== "campeonato") return;
  const root = document.getElementById("cp");
  const demoPedido = new URLSearchParams(location.search).has("demo") || new URLSearchParams(location.search).has("estado");
  const C = demoPedido ? campeonato : await carregaCampeonato();
  if (!C) {
    const fotoEmBreve = typeof campeonatoFotos !== "undefined" && campeonatoFotos.hero ? `<div class="cp-bg cp-bg-hero" style="background-image:url('${media("bg", campeonatoFotos.hero)}')" aria-hidden="true"></div>` : "";
    root.innerHTML = `<header class="cp-hero">${fotoEmBreve}<div class="wrap"><div class="cp-hero-grid"><div><span class="cp-badge open"><i></i>Em breve</span>
      <div class="eyebrow">Morpheus FC</div><h1>Campeonato</h1><p class="cp-slogan">Em breve, as inscrições e a tabela do próximo campeonato aparecem aqui.</p></div></div></div></header>`;
    return;
  }
  C.fotos = Object.assign({}, typeof campeonatoFotos !== "undefined" ? campeonatoFotos : {}, Object.fromEntries(Object.entries(C.fotos || {}).filter(([, v]) => v)));
  const PONTOS = C.formato === "pontos";   /* pontos corridos: uma tabela só, turno único, sem mata-mata */
  const byId = Object.fromEntries(C.times.map(t => [t.id, t]));
  /* Resultados do arquivo campeonato-dados.js (preenchido quando se pede "atualizar campeonato"): só completam o que o painel ainda não tem. */
  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  const dados = typeof campeonatoDados !== "undefined" && !C.demo ? campeonatoDados : [];
  const usados = new Set();
  const aplica = (j, nc, nf, soMando) => {
    const i = dados.findIndex((d, k) => !usados.has(k) && (d.fase || "grupos") === j.fase && ((norm(d.casa) === nc && norm(d.fora) === nf) || (!soMando && norm(d.casa) === nf && norm(d.fora) === nc)));
    if (i < 0) return;
    usados.add(i);
    const d = dados[i], inv = norm(d.casa) !== nc;
    if (j.gc === null && j.gf === null && d.gc != null && d.gf != null) { j.gc = inv ? d.gf : d.gc; j.gf = inv ? d.gc : d.gf; }
    if (!j.stats && d.stats) j.stats = inv ? { casa: d.stats.fora || [], fora: d.stats.casa || [] } : d.stats;
    if (!j.data && d.hora) j.data = d.hora;
  };
  /* primeiro casa pelo mando (ida e volta são jogos diferentes); só depois aceita mando invertido, e nunca um resultado que seja do jogo de volta */
  const doGrupo = C.jogos.filter(j => j.fase === "grupos" && byId[j.casa] && byId[j.fora]);
  const semMando = doGrupo.filter(j => { const antes = usados.size; aplica(j, norm(byId[j.casa].nome), norm(byId[j.fora].nome), true); return usados.size === antes; });
  semMando.filter(j => !doGrupo.some(v => v.casa === j.fora && v.fora === j.casa)).forEach(j => aplica(j, norm(byId[j.casa].nome), norm(byId[j.fora].nome)));
  const grupos = [...new Set(C.times.map(t => t.grupo).filter(Boolean))].sort();
  const FASES = { grupos: "Fase de grupos", quartas: "Quartas de final", semis: "Semifinais", final: "Final" };
  const pad = n => String(n).padStart(2, "0");
  const quando = iso => { if (!iso) return "A definir"; const d = new Date(iso); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} · ${pad(d.getHours())}h${d.getMinutes() ? pad(d.getMinutes()) : ""}`; };
  const jogou = j => j.gc !== null && j.gf !== null;
  const cor = n => { let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  const sigla = n => n.split(/\s+/).filter(w => w.length > 2 || /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase() || n.slice(0, 2).toUpperCase();
  /* escudo original quando o clube está em campeonatoEscudos (campeonato-dados.js); senão, iniciais coloridas */
  const chaveEscudo = n => norm(String(n || "").replace(/\p{Cf}/gu, ""));   /* nomes colados no painel às vezes trazem caracteres invisíveis */
  const ESCUDOS = Object.fromEntries(Object.entries(typeof campeonatoEscudos !== "undefined" ? campeonatoEscudos : {}).map(([n, f]) => [chaveEscudo(n), f]));
  const escudo = (t, cls = "") => { const f = ESCUDOS[chaveEscudo(t.nome)];
    return f ? `<span class="cp-shield img ${cls}"><img src="assets/escudos/${esc(f)}?v=${ASSET_V}" alt=""></span>`
      : `<span class="cp-shield ${cls}" style="--h:${cor(t.nome)}">${esc(sigla(t.nome))}</span>`; };

  /* classificação de cada grupo */
  function tabela(g) {
    const rows = Object.fromEntries(C.times.filter(t => t.grupo === g).map(t => [t.id, { t, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0 }]));
    C.jogos.filter(j => j.fase === "grupos" && j.grupo === g && jogou(j)).forEach(j => {
      const a = rows[j.casa], b = rows[j.fora]; if (!a || !b) return;
      a.j++; b.j++; a.gp += j.gc; a.gc += j.gf; b.gp += j.gf; b.gc += j.gc;
      if (j.gc > j.gf) { a.v++; b.d++; } else if (j.gc < j.gf) { b.v++; a.d++; } else { a.e++; b.e++; }
    });
    return Object.values(rows).map(r => ({ ...r, sg: r.gp - r.gc, pts: r.v * 3 + r.e }))
      .sort((x, y) => y.pts - x.pts || y.sg - x.sg || y.gp - x.gp || y.v - x.v || x.t.nome.localeCompare(y.t.nome));
  }
  const grupoFechado = g => { const l = C.jogos.filter(j => j.fase === "grupos" && j.grupo === g); return l.length > 0 && l.every(jogou); };
  const regT = t => t.grupo ? tabs[t.grupo].find(x => x.t.id === t.id) : { j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, pts: 0 };
  const tabs = Object.fromEntries(grupos.map(g => [g, tabela(g)]));
  const todos = Object.values(tabs).flat();

  /* vaga do mata-mata -> time (quando já definido) ou rótulo */
  const mataJogos = f => C.jogos.filter(j => j.fase === f);
  const vencedor = j => (j && jogou(j) && j.gc !== j.gf) ? slot(j.gc > j.gf ? j.casa : j.fora, j.fase) : null;
  function slot(x, fase) {
    if (typeof x === "number") return byId[x];
    const m = /^([12])([A-Z])$/.exec(x);
    if (m) { const g = m[2]; return grupoFechado(g) ? tabs[g][+m[1] - 1].t : { rotulo: `${m[1]}º do Grupo ${g}` }; }
    const v = /^V(\d)$/.exec(x);
    if (v) { const ant = fase === "semis" ? "quartas" : "semis"; const w = vencedor(mataJogos(ant)[+v[1] - 1]); return w || { rotulo: `Vencedor do jogo ${v[1]}` }; }
    return { rotulo: String(x) };
  }
  const nome = s => s.nome || s.rotulo;
  /* clubes que desistiram (campeonatoWO, em campeonato-dados.js): só nos pontos corridos, mostram "(WO)" em verde ao lado do nome nos confrontos */
  const WO = new Set((typeof campeonatoWO !== "undefined" ? campeonatoWO : []).map(chaveEscudo));
  const ehWO = s => PONTOS && !!s.nome && WO.has(chaveEscudo(s.nome));
  const lado = (s, cls = "", wo = false) => s.nome
    ? `<span class="cp-team ${cls}">${escudo(s)}<b>${esc(s.nome)}</b>${wo ? `<span class="cp-wo" title="Desistiu do campeonato (W.O.)">(WO)</span>` : ""}</span>`
    : `<span class="cp-team tbd ${cls}"><span class="cp-shield tbd">?</span><b>${esc(s.rotulo)}</b></span>`;

  /* mata-mata: na ordem das fases, para os vencedores já estarem definidos quando a fase seguinte for resolvida */
  ["quartas", "semis", "final"].forEach(f => mataJogos(f).forEach(j => { const a = slot(j.casa, f), b = slot(j.fora, f); if (a && a.nome && b && b.nome) aplica(j, norm(a.nome), norm(b.nome)); }));
  const campeao = (() => {
    if (PONTOS) return C.jogos.length && C.jogos.every(jogou) && tabs.A && tabs.A[0] ? tabs.A[0].t : null;   /* pontos corridos: líder quando todos os jogos acabam */
    const f = mataJogos("final")[0]; return f && jogou(f) && f.gc !== f.gf ? slot(f.gc > f.gf ? f.casa : f.fora, "final") : null; })();
  /* jogadores do campeonato: soma das estatísticas guardadas em cada jogo (campo stats), por clube */
  if (C.jogadores === null) {
    const acc = new Map();
    C.jogos.forEach(j => { if (!j.stats) return;
      [["casa", j.casa], ["fora", j.fora]].forEach(([lado, x]) => { const t = slot(x, j.fase); if (!t || !t.id) return;
        (j.stats[lado] || []).forEach(p => { if (!p || !p.psn) return; const k = t.id + "|" + String(p.psn).toLowerCase();
          const r = acc.get(k) || { psn: String(p.psn), time: t.id, j: 0, g: 0, a: 0, m: 0, pos: "", def: 0, gs: 0 };
          r.j++; r.g += +p.g || 0; r.a += +p.a || 0; r.m += +p.m || 0; r.def += +p.def || 0; r.gs += +p.gs || 0; if (p.pos === "G") r.pos = "G"; acc.set(k, r); }); }); });
    C.jogadores = [...acc.values()];
  }
  const fases = PONTOS ? [] : { 8: ["quartas", "semis", "final"], 4: ["semis", "final"], 2: ["final"] }[C.classificam * (C.numTimes / C.porGrupo)] || ["quartas", "semis", "final"];
  const disputados = C.jogos.filter(jogou), golsTotal = disputados.reduce((s, j) => s + j.gc + j.gf, 0);

  const TROFEU = `<svg class="cp-trophy" viewBox="0 0 120 140" role="img" aria-label="Troféu">
    <defs><linearGradient id="cpg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe7a6"/><stop offset=".5" stop-color="#e9b949"/><stop offset="1" stop-color="#a97a16"/></linearGradient></defs>
    <path d="M30 14h60v34c0 22-13 38-30 42-17-4-30-20-30-42z" fill="url(#cpg)"/>
    <path d="M30 22H12c0 22 8 36 24 40M90 22h18c0 22-8 36-24 40" fill="none" stroke="url(#cpg)" stroke-width="7" stroke-linecap="round"/>
    <rect x="54" y="88" width="12" height="24" fill="url(#cpg)"/><path d="M34 112h52l8 20H26z" fill="url(#cpg)"/>
    <path d="M60 30l5 10 11 1.5-8 7.5 2 11-10-5.500-10 5.500 2-11-8-7.500 11-1.500z" fill="#17120a" opacity=".28"/></svg>`;

  const bg = k => C.fotos && C.fotos[k] ? `<div class="cp-bg cp-bg-${k}" style="background-image:url('assets/bg/${esc(C.fotos[k])}?v=${ASSET_V}')" aria-hidden="true"></div>` : "";
  const STATUS = { inscricoes: ["Inscrições abertas", "open"], andamento: ["Em andamento", "live"], encerrado: ["Encerrado", "end"] }[C.status] || ["", ""];

  /* ---------- montagem ---------- */
  const secLista = (titulo, sub) => `<div class="eyebrow">${titulo}</div><h2 class="sec-title">${sub}</h2>`;
  const hero = `
  <header class="cp-hero">${bg("hero")}<div class="wrap">
    ${C.demo ? `<div class="cp-demo">Prévia com dados de exemplo: times, jogos e números abaixo são fictícios.</div>` : ""}
    <div class="cp-hero-grid">
      <div>
        <span class="cp-badge ${STATUS[1]}"><i></i>${STATUS[0]}</span>
        <div class="eyebrow">${esc(C.edicao)} · ${esc(C.plataformas)}</div>
        <h1>${esc(C.nome)}</h1>
        <p class="cp-slogan">${esc(C.slogan)}</p>
        ${PONTOS && !C.demo && C.numTimes ? (() => { const n = C.times.length, pc = Math.min(100, Math.round(n / C.numTimes * 100)), falta = Math.max(0, C.numTimes - n);
          return `<div class="cp-insc"><div class="cp-insc-top"><b>${n}<small>/${C.numTimes}</small> times inscritos</b><span>${falta ? `faltam ${falta} ${falta === 1 ? "vaga" : "vagas"}` : "vagas preenchidas"}</span></div>
          <div class="cp-insc-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${C.numTimes}" aria-valuenow="${n}"><i style="width:${pc}%"></i></div></div>`; })() : ""}
        <div class="cp-count" id="cpCount" aria-live="off"></div>
      </div>
      <div class="cp-hero-art">${campeao && !(C.fotos && C.fotos.hero) ? `<div class="cp-champ-mini">${TROFEU}<span>Campeão</span>${escudo(campeao, "lg")}<b>${esc(campeao.nome)}</b></div>` : (C.fotos && C.fotos.hero ? "" : TROFEU)}</div>
    </div>
    <div class="cp-numbers">
      <div><b>${C.numTimes}</b><span>clubes</span></div>
      <div><b>${disputados.length}<small>/${C.jogos.length}</small></b><span>jogos disputados</span></div>
      <div><b>${golsTotal}</b><span>gols marcados</span></div>
      <div><b>${disputados.length ? (golsTotal / disputados.length).toFixed(1).replace(".", ",") : "0"}</b><span>gols por jogo</span></div>
    </div>
  </div></header>
  <div class="cp-subnav"><div class="wrap">${[["grupos", PONTOS ? "Classificação" : "Grupos"], ["jogos", PONTOS ? "Rodadas" : "Jogos"], ["matamata", "Mata-mata"], ["stats", "Estatísticas"], ["premiacao", "Premiação"], ["regras", "Regulamento"]].filter(([id]) => !(PONTOS && id === "matamata"))
    .map(([id, l]) => `<a href="#${id}">${l}</a>`).join("")}</div></div>`;


  /* pontos corridos: faixas da tabela (campeão, zona de destaque e zona de rebaixamento, como no Brasileirão) */
  const nT = PONTOS && tabs.A ? tabs.A.length : 0, nTop = nT >= 8 ? 4 : nT >= 4 ? 2 : 0, nBot = nT >= 8 ? 2 : nT >= 5 ? 1 : 0;
  const zona = i => i === 0 ? "z-camp" : i < nTop ? "z-top" : (nBot && i >= nT - nBot) ? "z-bot" : "";
  const tabelaPontos = `
    <div class="panel cp-group cp-liga">
      <div class="cp-scroll"><table class="cp-table"><thead><tr><th>#</th><th>Clube</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th><th>Pts</th></tr></thead><tbody>
      ${(tabs.A || []).map((r, i) => `<tr class="${zona(i)}"><td>${i + 1}</td><td>${lado(r.t)}</td><td>${r.j}</td><td>${r.v}</td><td>${r.e}</td><td>${r.d}</td><td>${r.gp}</td><td>${r.gc}</td><td>${r.sg > 0 ? "+" : ""}${r.sg}</td><td><b>${r.pts}</b></td></tr>`).join("")}
      </tbody></table></div></div>
    <div class="cp-legend cp-legend3"><span class="z-camp"><i></i> Campeão (líder)</span>${nTop > 1 ? `<span class="z-top"><i></i> Zona de destaque (2º ao ${nTop}º)</span>` : ""}${nBot ? `<span class="z-bot"><i></i> Zona de rebaixamento (${nBot === 1 ? "último" : "últimos " + nBot})</span>` : ""}</div>`;
  const gruposHtml = PONTOS ? `
  <section class="cp-sec alt" id="grupos">${bg("grupos")}<div class="wrap">${secLista("Pontos corridos", "Classificação")}
    <p class="sec-sub">Ida e volta: todos os clubes se enfrentam duas vezes, uma em cada mando. Vitória vale 3 pontos, empate 1. Quem somar mais pontos é o campeão.</p>
    ${grupos.length ? tabelaPontos : `<div class="panel cp-wait"><b>Inscrições abertas</b><span>Quando as ${C.numTimes} vagas forem preenchidas, os jogos serão definidos: todos contra todos, em ida e volta (${2 * (C.numTimes - 1)} rodadas).</span>
      <div class="cp-vagas"><i style="width:${Math.round(C.times.length / C.numTimes * 100)}%"></i></div><span>${C.times.length} de ${C.numTimes} vagas preenchidas</span>
      ${C.times.length ? `<div class="cp-chips">${C.times.map(t => `<span class="cp-tchip">${escudo(t, "sm")}${esc(t.nome)}</span>`).join("")}</div>` : ""}</div>`}
  </div></section>` : `
  <section class="cp-sec alt" id="grupos">${bg("grupos")}<div class="wrap">${secLista("Fase de grupos", "Classificação")}
    <p class="sec-sub">Os ${C.classificam} primeiros de cada grupo avançam para o mata-mata.</p>
    ${grupos.length ? "" : `<div class="panel cp-wait"><b>Sorteio em breve</b><span>Quando as ${C.numTimes} vagas forem preenchidas, os clubes serão sorteados em ${C.numTimes / C.porGrupo} grupos de ${C.porGrupo}.</span>
      <div class="cp-vagas"><i style="width:${Math.round(C.times.length / C.numTimes * 100)}%"></i></div><span>${C.times.length} de ${C.numTimes} vagas preenchidas</span>
      ${C.times.length ? `<div class="cp-chips">${C.times.map(t => `<span class="cp-tchip">${escudo(t, "sm")}${esc(t.nome)}</span>`).join("")}</div>` : ""}</div>`}
    <div class="cp-groups">${grupos.map(g => `
      <div class="panel cp-group"><h3>Grupo ${g}</h3>
        <div class="cp-scroll"><table class="cp-table"><thead><tr><th>#</th><th>Clube</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th><th>Pts</th></tr></thead><tbody>
        ${tabs[g].map((r, i) => `<tr class="${i < C.classificam ? "q" : ""}"><td>${i + 1}</td><td>${lado(r.t)}</td><td>${r.j}</td><td>${r.v}</td><td>${r.e}</td><td>${r.d}</td><td>${r.gp}</td><td>${r.gc}</td><td>${r.sg > 0 ? "+" : ""}${r.sg}</td><td><b>${r.pts}</b></td></tr>`).join("")}
        </tbody></table></div></div>`).join("")}</div>
    <p class="cp-legend"><i></i> Classificado para o mata-mata</p>
  </div></section>`;

  const jogoRow = j => { const c = slot(j.casa, j.fase), f = slot(j.fora, j.fase), p = jogou(j);
    return `<div class="cp-match ${p ? "done" : ""}"><div class="cp-when"><b>${quando(j.data)}</b><span>${j.grupo ? (PONTOS ? `${j.rodada}ª rodada` : `Grupo ${j.grupo} · ${j.rodada}ª rodada`) : FASES[j.fase]}</span></div>
      <div class="cp-vs">${lado(c, "home", ehWO(c))}<span class="cp-score">${p ? `<em>${j.gc}</em><i>x</i><em>${j.gf}</em>` : "<i>vs</i>"}</span>${lado(f, "away", ehWO(f))}</div></div>`; };
  /* abre na fase em andamento: a primeira que ainda tem jogo por disputar (ou a final) */
  const rodadasLista = PONTOS ? [...new Set(C.jogos.map(j => j.rodada))].sort((a, b) => a - b) : [];
  const faseAtual = PONTOS ? (rodadasLista.find(r => C.jogos.some(j => j.rodada === r && !jogou(j))) || rodadasLista[rodadasLista.length - 1] || 1) : ["grupos", ...fases].find(f => C.jogos.some(j => j.fase === f && !jogou(j))) || "final";
  const jogosHtml = `
  <section class="cp-sec" id="jogos">${bg("jogos")}<div class="wrap">${secLista("Calendário", "Jogos e resultados")}
    <div class="toolbar" id="cpFiltro">${(PONTOS ? rodadasLista.map(r => [r, r + "ª rodada"]) : [["grupos", "Fase de grupos"], ["quartas", "Quartas"], ["semis", "Semifinais"], ["final", "Final"]].filter(([k]) => k === "grupos" || fases.includes(k)))
      .map(([k, l]) => `<button class="fbtn${k === faseAtual ? " on" : ""}" data-f="${k}">${l}</button>`).join("")}</div>
    <div class="panel cp-matches" id="cpJogos"></div>
    <div class="cp-prazo" id="cpPrazo" hidden></div>
  </div></section>`;

  const bracketCol = f => `<div class="cp-col"><h4>${FASES[f]}</h4><div class="cp-ties">${mataJogos(f).map(j => { const c = slot(j.casa, f), a = slot(j.fora, f), p = jogou(j);
    const win = p ? (j.gc > j.gf ? "c" : j.gc < j.gf ? "f" : "") : "";
    return `<div class="cp-tie"><div class="${win === "c" ? "w" : ""}">${lado(c)}<b>${p ? j.gc : ""}</b></div><div class="${win === "f" ? "w" : ""}">${lado(a)}<b>${p ? j.gf : ""}</b></div><small>${quando(j.data)}</small></div>`; }).join("")}</div></div>`;
  const bracket = `
  <section class="cp-sec alt" id="matamata">${bg("matamata")}<div class="wrap">${secLista("Mata-mata", "O caminho até o troféu")}
    <div class="cp-bracket cols${fases.length}">${fases.map(bracketCol).join("")}
      <div class="cp-col cp-final-trophy"><b>${campeao ? esc(campeao.nome) : "Campeão"}</b><span>${campeao ? "Campeão da " + esc(C.nome) : "A definir"}</span></div>
    </div>
  </div></section>`;

  const top = (key, label) => C.jogadores.filter(p => p[key] > 0).sort((a, b) => b[key] - a[key] || a.psn.localeCompare(b.psn)).slice(0, 8);
  const lista = (key, unidade) => { const l = top(key), max = l[0] ? l[0][key] : 1;
    return l.length ? l.map((p, i) => `<div class="cp-rank"><span class="pos">${i + 1}</span>${escudo(byId[p.time], "sm")}<div class="who"><b>${esc(p.psn)}</b><small>${esc(byId[p.time].nome)}</small></div><div class="bar"><i style="width:${p[key] / max * 100}%"></i></div><strong>${p[key]}<small>${p[key] === 1 ? unidade.replace(/vezes$/, "vez").replace(/gols$/, "gol") : unidade}</small></strong></div>`).join("") : `<p class="sec-sub">Ainda sem dados.</p>`; };
  /* Melhor goleiro: IEG = defesas ÷ (defesas + gols sofridos) × 100 */
  const iegDe = p => p.def + p.gs ? p.def / (p.def + p.gs) * 100 : null;
  const listaIEG = () => { const l = C.jogadores.filter(p => p.pos === "G" && iegDe(p) !== null).sort((a, b) => iegDe(b) - iegDe(a) || b.def - a.def).slice(0, 8);
    return l.length ? l.map((p, i) => `<div class="cp-rank"><span class="pos">${i + 1}</span>${escudo(byId[p.time], "sm")}<div class="who"><b>${esc(p.psn)}</b><small>${p.def} defesas · ${p.gs} sofridos</small></div><div class="bar"><i style="width:${iegDe(p)}%"></i></div><strong>${iegDe(p).toFixed(1).replace(".", ",")}<small>%</small></strong></div>`).join("") : `<p class="sec-sub">Ainda sem dados.</p>`; };
  const ataque = [...todos].filter(r => r.j).sort((a, b) => b.gp - a.gp)[0], defesa = [...todos].filter(r => r.j).sort((a, b) => a.gc - b.gc || b.j - a.j)[0];
  const stats = `
  <section class="cp-sec" id="stats">${bg("stats")}<div class="wrap">${secLista("Números", "Estatísticas")}
    <div class="cp-clubstats">
      ${ataque ? `<div class="panel"><span>Melhor ataque</span>${lado(ataque.t)}<b>${ataque.gp}<small>gols</small></b></div>` : ""}
      ${defesa ? `<div class="panel"><span>Melhor defesa</span>${lado(defesa.t)}<b>${defesa.gc}<small>sofridos</small></b></div>` : ""}
      ${todos.some(r => r.j) ? `<div class="panel"><span>Mais pontos</span>${lado([...todos].sort((a, b) => b.pts - a.pts || b.sg - a.sg)[0].t)}<b>${[...todos].sort((a, b) => b.pts - a.pts || b.sg - a.sg)[0].pts}<small>pts</small></b></div>` : ""}
    </div>
    <div class="cp-lists">
      <div class="panel"><h3>Artilharia</h3>${lista("g", " gols")}</div>
      <div class="panel"><h3>Assistências</h3>${lista("a", " assist.")}</div>
      <div class="panel"><h3>Melhor em campo</h3>${lista("m", " vezes")}</div>
      <div class="panel"><h3>Melhor goleiro</h3>${listaIEG()}<p class="cp-note">IEG = defesas ÷ (defesas + gols sofridos) × 100</p></div>
    </div>
  </div></section>`;

  /* ---- quem ganhou cada prêmio (enquanto o campeonato não termina, mostra o líder atual) ---- */
  const encerrado = C.status === "encerrado" || !!campeao;
  const finalJ = mataJogos("final")[0];
  const vice = (() => { if (PONTOS) return campeao && tabs.A[1] ? tabs.A[1].t : null; if (!campeao || !finalJ) return null; const a = slot(finalJ.casa, "final"), b = slot(finalJ.fora, "final"); return a && b && a.id === campeao.id ? b : a; })();
  const lideres = (lista, val) => { if (!lista.length) return []; const m = Math.max(...lista.map(val)); return lista.filter(p => val(p) === m); };
  const maisJog = (key, un) => { const l = lideres(C.jogadores.filter(p => p[key] > 0), p => p[key]); return l.length ? { tipo: "j", lista: l, nota: l[0][key] + un } : null; };
  function ganhadorDe(titulo) {
    const t = norm(titulo);
    if (/^vice/.test(t)) return vice ? { tipo: "t", lista: [vice], fim: true } : null;
    if (/^campe/.test(t)) return campeao ? { tipo: "t", lista: [campeao], fim: true } : null;
    if (/artilh/.test(t)) return maisJog("g", " gols");
    if (/garcom/.test(t)) return maisJog("a", " assistências");
    if (/craque|melhor em campo|mvp/.test(t)) return maisJog("m", " vezes melhor em campo");
    if (/goleiro/.test(t)) { const l = lideres(C.jogadores.filter(p => p.pos === "G" && iegDe(p) !== null), p => Math.round(iegDe(p) * 10)); return l.length ? { tipo: "j", lista: l, nota: iegDe(l[0]).toFixed(1).replace(".", ",") + "% de IEG" } : null; }
    if (/defesa|vazad/.test(t)) { const j = todos.filter(r => r.j); const m = j.length ? Math.min(...j.map(r => r.gc)) : null; const l = j.filter(r => r.gc === m).map(r => r.t); return l.length ? { tipo: "t", lista: l, nota: m + " gols sofridos" } : null; }
    return undefined;   /* prêmio sem regra automática: não mostra ganhador */
  }
  const ganhadorHtml = titulo => {
    const g = ganhadorDe(titulo);
    if (g === undefined) return "";
    if (g === null) return `<div class="cp-winner vazio"><em>Ganhador</em><span>A definir</span></div>`;
    const feito = encerrado || g.fim;
    const rot = feito ? (g.lista.length > 1 ? "Empate" : "Ganhador") : "";
    const item = x => g.tipo === "t"
      ? `<span class="cp-wl">${escudo(x, "sm")}<span><b>${esc(x.nome)}</b></span></span>`
      : `<span class="cp-wl">${escudo(byId[x.time], "sm")}<span><b>${esc(x.psn)}</b><small>${esc(byId[x.time].nome)}</small></span></span>`;
    return `<div class="cp-winner${feito ? " done" : ""}">${rot ? `<em>${rot}</em>` : ""}${g.lista.slice(0, 3).map(item).join("")}${g.lista.length > 3 ? `<small class="cp-more">e mais ${g.lista.length - 3} empatados</small>` : ""}${g.nota ? `<i>${esc(g.nota)}</i>` : ""}</div>`;
  };
  const exemplo = campeao || C.times[0];
  const premiacao = `
  <section class="cp-sec alt" id="premiacao">${bg("premiacao")}<div class="wrap">${secLista("Premiação", "Glória eterna no site")}
    <p class="sec-sub">O campeão ganha o troféu virtual e um card exclusivo, que fica guardado no Hall da Fama do Morpheus FC.</p>
    <div class="cp-prize-grid">
      ${C.fotos && C.fotos.card ? `<div class="cp-cardimg"><img src="${esc(media("bg", C.fotos.card))}" alt="Card do campeão"></div>` : `<div class="cp-champcard">
        <div class="cp-cc-top"><span>${esc(C.nome)} · ${esc(C.edicao)}</span><b>Campeão</b></div>
        ${TROFEU}${campeao ? escudo(exemplo, "xl") : ""}<h3>${campeao ? esc(campeao.nome) : "O seu clube aqui"}</h3>
        ${campeao ? `<p>Campeão da edição</p>` : ""}
        ${campeao ? `<div class="cp-cc-stats"><div><b>${regT(exemplo).v}</b><span>vitórias</span></div><div><b>${regT(exemplo).gp}</b><span>gols</span></div><div><b>1º</b><span>lugar</span></div></div>` : ""}
      </div>`}
      <div class="cp-prizes">${C.premios.map(([i, t, d]) => `<div class="cp-prize"><span>${i}</span><div><b>${esc(t)}</b><small>${esc(d)}</small>${ganhadorHtml(t)}</div></div>`).join("")}</div>
    </div>
  </div></section>`;

  const regras = `
  <section class="cp-sec" id="regras">${bg("regras")}<div class="wrap">${secLista("Regulamento", "Como funciona")}
    <div class="cp-rules">${C.regras.map(([t, d]) => `<details><summary>${esc(t)}</summary><p>${esc(d)}</p></details>`).join("")}</div>
  </div></section>`;

  root.innerHTML = hero + gruposHtml + jogosHtml + (PONTOS ? "" : bracket) + stats + premiacao + regras;

  /* filtro de jogos */
  const desenhaJogos = f => { document.getElementById("cpJogos").innerHTML = C.jogos.filter(j => PONTOS ? j.rodada === +f : j.fase === f).sort((a, b) => (a.data || "9").localeCompare(b.data || "9")).map(jogoRow).join("");
    /* pontos corridos: prazo para a rodada terminar (definido no painel, aba Campeonato > Jogos) */
    const pz = document.getElementById("cpPrazo"), iso = PONTOS && C.prazos && C.prazos[f];
    if (!pz) return;
    if (!iso) { pz.hidden = true; return; }
    const [ya, ma, da] = iso.split("-").map(Number), fim = new Date(ya, ma - 1, da, 23, 59, 59), hoje = new Date(), h0 = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    const dias = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"], dt = `${dias[fim.getDay()]}, ${pad(da)}/${pad(ma)}`;
    const dif = Math.round((new Date(ya, ma - 1, da) - h0) / 864e5), passou = dif < 0;
    pz.className = "cp-prazo" + (passou ? " fim" : "");
    pz.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>${passou ? `A ${f}ª rodada terminou na <b>${dt}</b>.` : dif === 0 ? `A ${f}ª rodada termina <b>hoje</b> (${dt}).` : `A ${f}ª rodada termina na <b>${dt}</b>${dif === 1 ? " (amanhã)" : ""}.`}</span>`;
    pz.hidden = false;
  };
  desenhaJogos(faseAtual);
  document.querySelectorAll("#cpFiltro .fbtn").forEach(b => b.onclick = () => { document.querySelectorAll("#cpFiltro .fbtn").forEach(x => x.classList.toggle("on", x === b)); desenhaJogos(b.dataset.f); });

  /* contagem regressiva */
  const cont = document.getElementById("cpCount"), alvo = C.inicio ? new Date(C.inicio).getTime() : NaN;
  const tick = () => {
    if (isNaN(alvo)) { cont.hidden = true; return false; }
    const ms = alvo - Date.now();
    if (ms <= 0) { cont.innerHTML = campeao ? `<div class="cp-champ-line">${escudo(campeao, "sm")}<span>Campeão</span><b>${esc(campeao.nome)}</b></div>` : `<div class="cp-live">A bola já está rolando</div>`; return false; }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    cont.innerHTML = [[d, "dias"], [h, "horas"], [m, "min"], [s, "seg"]].map(([v, l]) => `<div><b>${pad(v)}</b><span>${l}</span></div>`).join("");
    return true;
  };
  if (tick()) { const iv = setInterval(() => { if (!tick()) clearInterval(iv); }, 1000); }

  /* menu de seções: marca em amarelo a parte que está na tela (e a que você clicou) */
  const links = [...document.querySelectorAll(".cp-subnav a")];
  const marca = id => links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + id));
  links.forEach(a => a.addEventListener("click", () => marca(a.getAttribute("href").slice(1))));
  const espia = () => {
    const ids = links.map(a => a.getAttribute("href").slice(1)); let atual = "";
    ids.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 160) atual = id; });
    marca(atual);
    const on = document.querySelector(".cp-subnav a.on"); if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
  };
  addEventListener("scroll", () => { clearTimeout(espia.t); espia.t = setTimeout(espia, 60); }, { passive: true });
})();
