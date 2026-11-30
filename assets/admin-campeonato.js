/* Aba "Campeonato" do painel (admin.html). O admin.js chama window.admCampeonato(ctx) e usa a função devolvida como a tela da aba.
   Tabelas no Supabase: campeonatos, campeonato_times, campeonato_jogos (ver supabase-campeonato.sql). */
window.admCampeonato = function (ctx) {
  const { sb, q, qa, esc, say, errText } = ctx;
  const FASES = { grupos: "Fase de grupos", quartas: "Quartas de final", semis: "Semifinais", final: "Final" };
  const NUMS = [8, 10, 12, 16, 20, 24], NUMS_P = [4, 6, 8, 10, 12, 14, 16, 18, 20];   /* mata-mata (grupos) x pontos corridos */
  const nums = p => p ? NUMS_P : NUMS;
  const FOTOS = [["hero", "Capa"], ["grupos", "Grupos"], ["jogos", "Jogos"], ["matamata", "Mata-mata"], ["stats", "Estatísticas"], ["premiacao", "Premiação"], ["regras", "Regulamento"], ["card", "Card do campeão"]];
  const PREMIOS = `🏆 | Campeão | Troféu virtual e card de campeão com o escudo do clube em destaque no site
🥈 | Vice-campeão | Medalha virtual e menção no Morpheus News
⚽ | Artilheiro | Quem fizer mais gols na competição
🎯 | Garçom | Líder de assistências
⭐ | Craque do campeonato | Mais vezes eleito melhor em campo
🧤 | Melhor goleiro | Maior Índice de Eficiência do Goleiro (IEG): defesas ÷ (defesas + gols sofridos) × 100
🛡️ | Defesa menos vazada | Clube que sofrer menos gols`;
  const REGRAS = `Formato | Fase de grupos (todos contra todos dentro do grupo), depois mata-mata em jogo único.
Os jogos | Todos os jogos são amistosos entre os clubes, nos horários definidos pela organização.
Plataformas | Aberto a todas as plataformas.
Pontuação | Vitória vale 3 pontos, empate 1 e derrota 0.
Desempate | Pontos, saldo de gols, gols marcados e número de vitórias.
Melhor goleiro | O prêmio de Melhor Goleiro será concedido ao atleta que apresentar o maior Índice de Eficiência do Goleiro (IEG) durante o campeonato. IEG = Defesas ÷ (Defesas + Gols Sofridos) × 100. O índice representa o percentual de defesas em relação ao total de defesas realizadas e gols sofridos.`;

  const REGRAS_P = REGRAS.replace(/^Formato \|.*$/m, "Formato | Pontos corridos em dois turnos (ida e volta): todos os clubes se enfrentam duas vezes, uma em cada mando, e o campeão é o líder da tabela ao final de todas as rodadas.");
  let selId = null, criando = false;
  const pad = n => String(n).padStart(2, "0");
  const paraCampo = iso => { if (!iso) return ""; const d = new Date(iso); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const doCampo = v => v ? new Date(v).toISOString() : null;
  const grupos = (n, p) => p ? 1 : n <= 10 ? 2 : 4;   /* pontos corridos = 1 tabela; 8 times = 2 grupos de 4; 10 = 2 de 5 (semifinais); 12 a 24 = 4 grupos (quartas) */
  const formato = (n, p) => { if (p) return `${n} times: pontos corridos em ida e volta, ${2 * (n - 1)} rodadas e ${n * (n - 1)} jogos; quem somar mais pontos é o campeão`; const g = grupos(n); return `${n} times: ${g} grupos de ${n / g}, ${g * 2} classificados (${g === 2 ? "semifinais" : "quartas de final"})`; };
  const letras = (n, p) => "ABCD".slice(0, grupos(n, p)).split("");
  const linhas = t => String(t || "").split("\n").map(s => s.trim()).filter(Boolean);
  const paraPremios = t => linhas(t).map(l => { const p = l.split("|").map(s => s.trim()); return [p[0] || "", p[1] || "", p.slice(2).join(" | ")]; }).filter(p => p[1]);
  const paraRegras = t => linhas(t).map(l => { const p = l.split("|").map(s => s.trim()); return [p[0] || "", p.slice(1).join(" | ")]; }).filter(p => p[0]);
  const deArr = (a, n) => (a || []).map(x => x.slice(0, n).join(" | ")).join("\n");
  const embaralha = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* jogos todos contra todos de um grupo (método do círculo): devolve [[a,b,rodada], ...].
     fixos = confrontos já combinados para a 1ª rodada, [[timeA, timeB], ...]: o círculo é montado para que eles caiam na rodada 1 (A joga em casa). */
  function todosContraTodos(ts, fixos) {
    const resto = ts.slice(); if (resto.length % 2) resto.push(null);
    const n = resto.length, l = new Array(n).fill(undefined);
    (fixos || []).forEach(([a, b], i) => {
      if (i >= n / 2 || !resto.includes(a) || !resto.includes(b) || a === b) return;
      l[i] = a; l[n - 1 - i] = b; resto.splice(resto.indexOf(a), 1); resto.splice(resto.indexOf(b), 1);
    });
    for (let i = 0; i < n; i++) if (l[i] === undefined) l[i] = resto.shift();
    const out = [];
    for (let r = 0; r < n - 1; r++) {
      for (let i = 0; i < n / 2; i++) { const a = l[i], b = l[n - 1 - i]; if (a && b) out.push([a, b, r + 1]); }
      l.splice(1, 0, l.pop());
    }
    return out;
  }
  /* mata-mata: vagas fixas a partir da classificação dos grupos */
  function chaveamento(g) {
    const sem = g === 2 ? [["1A", "2B"], ["1B", "2A"]] : [["V1", "V2"], ["V3", "V4"]];
    const qua = g === 2 ? [] : [["1A", "2B"], ["1C", "2D"], ["1B", "2A"], ["1D", "2C"]];
    return [...qua.map(p => ["quartas", p]), ...sem.map(p => ["semis", p]), ["final", ["V1", "V2"]]];
  }
  const vagaTxt = v => { const m = /^([12])([A-Z])$/.exec(v || ""); if (m) return `${m[1]}º do Grupo ${m[2]}`; const w = /^V(\d)$/.exec(v || ""); return w ? `Vencedor do jogo ${w[1]}` : (v || "?"); };

  async function tela() {
    const view = q("#view");
    view.innerHTML = `<div class="empty-state">Carregando…</div>`;
    const { data: camps, error } = await sb.from("campeonatos").select("*").order("created_at", { ascending: false });
    if (error) {
      view.innerHTML = `<div class="panel"><h3>Campeonato ainda não configurado</h3><p class="sec-sub" style="margin:0">As tabelas do campeonato ainda não existem no Supabase. Abra o arquivo <b>supabase-campeonato.sql</b>, copie tudo e rode em <b>SQL Editor &gt; New query &gt; Run</b>. Depois recarregue esta página.<br><small>${esc(errText(error))}</small></p></div>`;
      return;
    }
    if (!camps.length) criando = true;
    if (!criando && (!selId || !camps.find(c => c.id === selId))) selId = camps[0].id;
    const cur = criando ? null : camps.find(c => c.id === selId);
    const P = !!cur && cur.formato === "pontos";   /* pontos corridos */
    let times = [], jogos = [];
    if (cur) {
      const [t, j] = await Promise.all([
        sb.from("campeonato_times").select("*").eq("campeonato_id", cur.id).order("created_at", { ascending: true }),
        sb.from("campeonato_jogos").select("*").eq("campeonato_id", cur.id).order("ordem", { ascending: true })]);
      times = t.data || []; jogos = j.data || [];
    }
    const nomeDe = id => (times.find(t => t.id === id) || {}).nome;

    /* classificação dos grupos (para mostrar quem joga no mata-mata) */
    const tabelas = {};
    if (cur) letras(cur.num_times, P).forEach(g => {
      const r = Object.fromEntries(times.filter(t => P || t.grupo === g).map(t => [t.id, { id: t.id, j: 0, pts: 0, sg: 0, gp: 0, v: 0 }]));
      const gj = jogos.filter(x => x.fase === "grupos" && x.grupo === g);
      gj.filter(x => x.gols_casa !== null && x.gols_fora !== null && r[x.casa] && r[x.fora]).forEach(x => {
        const a = r[x.casa], b = r[x.fora];
        a.j++; b.j++; a.gp += x.gols_casa; b.gp += x.gols_fora; a.sg += x.gols_casa - x.gols_fora; b.sg += x.gols_fora - x.gols_casa;
        if (x.gols_casa > x.gols_fora) { a.pts += 3; a.v++; } else if (x.gols_casa < x.gols_fora) { b.pts += 3; b.v++; } else { a.pts++; b.pts++; }
      });
      tabelas[g] = { fechado: gj.length > 0 && gj.every(x => x.gols_casa !== null && x.gols_fora !== null),
        ordem: Object.values(r).sort((x, y) => y.pts - x.pts || y.sg - x.sg || y.gp - x.gp || y.v - x.v) };
    });
    const vencedorDe = (j) => { if (!j || j.gols_casa === null || j.gols_fora === null || j.gols_casa === j.gols_fora) return null; return j.gols_casa > j.gols_fora ? ladoNome(j, "casa") : ladoNome(j, "fora"); };
    function ladoNome(j, lado) {
      const id = j[lado], vaga = j[lado + "_vaga"];
      if (id) return nomeDe(id) || "?";
      const m = /^([12])([A-Z])$/.exec(vaga || "");
      if (m) { const t = tabelas[m[2]]; return t && t.fechado ? nomeDe(t.ordem[+m[1] - 1].id) : vagaTxt(vaga); }
      const w = /^V(\d)$/.exec(vaga || "");
      if (w) { const ant = j.fase === "semis" ? "quartas" : "semis"; return vencedorDe(jogos.filter(x => x.fase === ant)[+w[1] - 1]) || vagaTxt(vaga); }
      return vagaTxt(vaga);
    }

    const chips = camps.map(c => `<button class="fbtn${!criando && c.id === selId ? " on" : ""}" data-c="${esc(c.id)}">${esc(c.nome)}${c.edicao ? " · " + esc(c.edicao) : ""}${c.publico ? "" : " (oculto)"}</button>`).join("");
    const c = cur || { nome: "Copa Morpheus", edicao: "1ª Edição", slogan: "16 clubes. Um troféu. Só um campeão.", status: "inscricoes", num_times: 16, formato: "grupos", inicio: null, plataformas: "PlayStation, Xbox e PC", publico: false, fotos: {}, premios: null, regras: null };
    const cPts = c.formato === "pontos";
    const temHall = camps.some(x => "hall" in x);   /* a coluna só existe depois de rodar o supabase-campeonato-hall.sql */
    const optsNum = (p, sel) => nums(p).map(n => `<option value="${n}"${n === sel ? " selected" : ""}>${n} times</option>`).join("");
    const form = `
      <form class="panel" id="cform"><h3>${cur ? "Dados do campeonato" : "Novo campeonato"}</h3>
        <div class="row2"><label>Nome<input name="nome" required maxlength="60" value="${esc(c.nome)}"></label><label>Edição<input name="edicao" maxlength="40" value="${esc(c.edicao)}"></label></div>
        <label>Frase de chamada<input name="slogan" maxlength="120" value="${esc(c.slogan)}"></label>
        <label>Estilo do campeonato<select name="formato"${cur && jogos.length ? " disabled" : ""}><option value="grupos"${cPts ? "" : " selected"}>Mata-mata (fase de grupos + mata-mata)</option><option value="pontos"${cPts ? " selected" : ""}>Pontos corridos (ida e volta, estilo Brasileirão)</option></select></label>
        ${cur && jogos.length ? `<div class="adm-help">O estilo não pode ser trocado depois que os jogos foram gerados. Para mudar, apague os jogos antes.</div>` : ""}
        <div class="row2">
          <label>Quantidade de times<select name="num_times">${optsNum(cPts, c.num_times)}</select></label>
          <label>Situação<select name="status">${[["inscricoes", "Inscrições abertas"], ["andamento", "Em andamento"], ["encerrado", "Encerrado"]].map(([k, l]) => `<option value="${k}"${k === c.status ? " selected" : ""}>${l}</option>`).join("")}</select></label>
        </div>
        <div class="adm-help" id="fmt">${esc(formato(c.num_times, c.formato === "pontos"))}</div>
        <div class="row2"><label>Início (contagem regressiva)<input type="datetime-local" name="inicio" value="${esc(paraCampo(c.inicio))}"></label><label>Plataformas<input name="plataformas" maxlength="80" value="${esc(c.plataformas)}"></label></div>
        <label>Prêmios (uma linha por prêmio: ícone | título | descrição)<textarea name="premios" rows="6">${esc(cur ? deArr(c.premios, 3) : PREMIOS)}</textarea></label>
        <label>Regulamento (uma linha por regra: título | texto)<textarea name="regras" rows="6">${esc(cur ? deArr(c.regras, 2) : REGRAS)}</textarea></label>
        <details class="adm-det"><summary>Fotos de fundo de cada parte (opcional)</summary>
          <div class="adm-help">Nome do arquivo dentro de <code>assets/bg/</code> (1920 × 900 px, JPG, até 250 KB). Vazio = visual padrão. <b>Card do campeão</b>: imagem vertical de 1080 × 1350 px (4:5), PNG ou JPG, até 400 KB; aparece no lugar do card de exemplo na Premiação.</div>
          <div class="cmpa-fotos">${FOTOS.map(([k, l]) => `<label>${l}<input name="foto_${k}" value="${esc((c.fotos || {})[k] || "")}" placeholder="camp-${k}.jpg"></label>`).join("")}</div>
        </details>
        <label class="adm-check"><input type="checkbox" name="publico"${c.publico ? " checked" : ""}> Mostrar este campeonato no site</label>
        <label class="adm-check"><input type="checkbox" name="hall"${c.hall ? " checked" : ""}${temHall ? "" : " disabled"}> Mostrar no Hall da Fama</label>
        <div class="adm-help">${temHall ? "Só aparece no Hall se o campeonato também estiver visível no site." : "Para liberar essa opção, rode o arquivo <b>supabase-campeonato-hall.sql</b> no Supabase (SQL Editor) e recarregue esta página."}</div>
        <div class="adm-actions"><button class="btn btn-gold" type="submit">${cur ? "Salvar alterações" : "Criar campeonato"}</button>
          ${cur ? `<button class="btn btn-ghost" type="button" id="cdel">Excluir campeonato</button>` : (camps.length ? `<button class="btn btn-ghost" type="button" id="ccancel">Cancelar</button>` : "")}</div>
      </form>`;

    let corpo = "";
    if (cur) {
      const vagas = cur.num_times - times.length;
      const gs = letras(cur.num_times, P);
      const temGrupos = P ? times.length >= 2 : times.some(t => t.grupo);
      const jg = jogos.filter(x => x.fase === "grupos"), jm = jogos.filter(x => x.fase !== "grupos");
      const ordTimes = times.slice().sort((a, b) => (a.grupo || "Z").localeCompare(b.grupo || "Z") || a.nome.localeCompare(b.nome));
      corpo += `
      <div class="panel cmpa-sec"><h3>Times inscritos (${times.length} de ${cur.num_times})</h3>
        ${vagas > 0 ? `<form class="cmpa-add" id="tform">
          <label>Nome do clube<input name="nome" required maxlength="60"></label>
          <label>ID do clube<input name="club_id" inputmode="numeric" maxlength="20" placeholder="ex.: 37568"></label>
          <label>Plataforma<select name="plataforma">${["PlayStation", "Xbox", "PC"].map(p => `<option>${p}</option>`).join("")}</select></label>
          <button class="btn btn-gold btn-sm" type="submit">Inscrever</button></form>` : `<p class="adm-help" style="color:var(--win)">Todas as ${cur.num_times} vagas foram preenchidas.</p>`}
        ${times.length ? `<div class="cmpa-teams">${ordTimes.map(t => `<div class="adm-row" data-t="${esc(t.id)}">
          <div><b>${esc(t.nome)}</b><small>ID ${esc(t.club_id || "—")} · ${esc(t.plataforma)}</small></div>
          <div class="adm-btns">${P ? "" : `<select data-grp aria-label="Grupo">${["", ...gs].map(g => `<option value="${g}"${(t.grupo || "") === g ? " selected" : ""}>${g ? "Grupo " + g : "Sem grupo"}</option>`).join("")}</select>`}
            <button class="fbtn danger" data-tdel>Excluir</button></div></div>`).join("")}</div>` : `<p class="sec-sub" style="margin:10px 0 0">Nenhum time inscrito ainda.</p>`}
        <div class="adm-actions" style="margin-top:14px">${P ? "" : `<button class="btn btn-gold btn-sm" id="sorteio" type="button"${times.length < 2 ? " disabled" : ""}>🎲 Sortear grupos</button>`}
          <span class="adm-help">${esc(formato(cur.num_times, P))}.${P ? " Não há sorteio nem grupos: todos os times entram na mesma tabela." : " O sorteio distribui os times igualmente; você ainda pode mudar o grupo de cada um."}</span></div>
      </div>

      <div class="panel cmpa-sec"><h3>Jogos</h3>
        <div class="adm-actions">
          ${jg.length ? "" : `<button class="btn btn-gold btn-sm" id="gerarG" type="button"${temGrupos ? "" : " disabled"}>${P ? "Gerar jogos (todos contra todos, ida e volta)" : "Gerar jogos da fase de grupos"}</button>`}
          ${P || jm.length || !jg.length ? "" : `<button class="btn btn-gold btn-sm" id="gerarM" type="button">Gerar mata-mata</button>`}
          ${jogos.length ? `<button class="fbtn danger" id="apagarJ" type="button">Apagar todos os jogos</button>` : ""}
        </div>
        ${P && !jg.length && times.length > 3 ? `<div style="margin-top:12px"><b>Confrontos já combinados para a 1ª rodada</b> <small class="adm-help">(opcional: o time da esquerda joga em casa; os demais jogos são montados em volta destes)</small>
          <div id="fixosR1" style="display:grid;gap:8px;margin-top:8px"></div>
          <div class="adm-actions" style="margin-top:8px"><button class="fbtn" id="fixoAdd" type="button">＋ Adicionar confronto</button></div></div>` : ""}
        ${temGrupos || jogos.length ? "" : `<p class="adm-help" style="margin-top:10px">${P ? "Inscreva os times para gerar os jogos." : "Inscreva os times e sorteie os grupos para gerar os jogos."}</p>`}
        ${P && jg.length ? (() => { const rods = [...new Set(jg.map(x => x.rodada))].sort((a, b) => a - b), pz = cur.prazos || {};
          return `<details class="cmpa-prazos" style="margin:14px 0"><summary><b>Prazo de cada rodada</b> <small>(aparece abaixo dos confrontos no site)</small></summary>
            <div class="adm-actions" style="margin:10px 0"><label style="display:flex;gap:6px;align-items:center">1ª rodada termina em <input type="date" id="pzIni"></label>
              <label style="display:flex;gap:6px;align-items:center">a cada <input type="number" id="pzInt" min="1" max="30" value="7" style="width:64px"> dias</label>
              <button class="fbtn" id="pzAuto" type="button">Preencher todas</button></div>
            <div class="cmpa-pz" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px">${rods.map(r => `<label style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span>${r}ª rodada</span><input type="date" data-pz="${r}" value="${esc(pz[r] || "")}"></label>`).join("")}</div>
            <div class="adm-actions" style="margin-top:10px"><button class="btn btn-gold btn-sm" id="pzSalvar" type="button">Salvar prazos</button></div></details>`; })() : ""}
        ${["grupos", "quartas", "semis", "final"].map(f => { const l = jogos.filter(x => x.fase === f); if (!l.length) return "";
          return `<h4 class="cmpa-fase">${P && f === "grupos" ? "Rodadas" : FASES[f]}</h4>${l.map(x => `
          <div class="cmpa-jogo" data-j="${esc(x.id)}">
            <div class="cmpa-quem"><small>${x.fase === "grupos" ? (P ? `${x.rodada}ª rodada` : `Grupo ${esc(x.grupo)} · ${x.rodada}ª rodada`) : esc(FASES[x.fase])}</small>
              <b>${esc(ladoNome(x, "casa"))}</b><span>x</span><b>${esc(ladoNome(x, "fora"))}</b></div>
            <div class="cmpa-placar"><input type="number" min="0" max="99" data-gc value="${x.gols_casa ?? ""}" aria-label="Gols da casa"><span>x</span><input type="number" min="0" max="99" data-gf value="${x.gols_fora ?? ""}" aria-label="Gols do visitante"></div>
            <input type="datetime-local" data-dt value="${esc(paraCampo(x.data))}" aria-label="Data e horário">
            <div class="adm-btns"><button class="fbtn" data-stats type="button">Estatísticas</button><button class="btn btn-gold btn-sm" data-sj type="button">Salvar</button></div>
            <div class="cmpa-stats" hidden><textarea rows="7" spellcheck="false" placeholder='{"casa":[{"psn":"Jogador1","g":2,"a":1,"m":1,"pos":"F"}],"fora":[{"psn":"Goleiro2","pos":"G","def":6,"gs":1}]}'>${esc(x.stats ? JSON.stringify(x.stats, null, 1) : "")}</textarea>
              <div class="adm-help">Por jogador: <code>psn</code>, <code>g</code> gols, <code>a</code> assistências, <code>m</code> 1 se foi o melhor em campo, <code>pos</code> (F, M, D ou G) e, para goleiros, <code>def</code> defesas e <code>gs</code> gols sofridos. Cole aqui o que eu preparar a partir dos dados do jogo.</div></div>
          </div>`).join("")}`; }).join("")}
      </div>`;
    }

    view.innerHTML = `<div class="adm-bar" style="margin-bottom:16px">${chips}<button class="fbtn${criando ? " on" : ""}" id="cnew" type="button">＋ Novo campeonato</button></div>
      ${form}${corpo}<div id="msg" hidden></div>`;

    /* ---------- ações ---------- */
    qa("[data-c]").forEach(b => b.onclick = () => { selId = b.dataset.c; criando = false; tela(); });
    q("#cnew").onclick = () => { criando = true; tela(); };
    const cancel = q("#ccancel"); if (cancel) cancel.onclick = () => { criando = false; tela(); };
    const sel = q('#cform [name="num_times"]'), selF = q('#cform [name="formato"]');
    const ehPts = () => selF.value === "pontos";
    sel.onchange = () => { q("#fmt").textContent = formato(+sel.value, ehPts()); };
    selF.onchange = () => {
      /* troca as opções de quantidade de times e (num campeonato novo) o regulamento padrão do estilo escolhido */
      const antes = +sel.value, p = ehPts();
      sel.innerHTML = optsNum(p, nums(p).includes(antes) ? antes : (p ? 10 : 16));
      q("#fmt").textContent = formato(+sel.value, p);
      const rg = q('#cform [name="regras"]');
      if (!cur && [REGRAS, REGRAS_P].includes(rg.value.trim())) rg.value = p ? REGRAS_P : REGRAS;
    };

    q("#cform").onsubmit = async e => {
      e.preventDefault();
      const f = new FormData(e.target), fotos = {};
      FOTOS.forEach(([k]) => { const v = (f.get("foto_" + k) || "").trim(); if (v) fotos[k] = v; });
      const row = { nome: f.get("nome").trim(), edicao: f.get("edicao").trim(), slogan: f.get("slogan").trim(), num_times: +f.get("num_times"), status: f.get("status"),
        inicio: doCampo(f.get("inicio")), plataformas: f.get("plataformas").trim() || "PlayStation, Xbox e PC", premios: paraPremios(f.get("premios")), regras: paraRegras(f.get("regras")),
        fotos, publico: f.get("publico") === "on" };
      /* o campo "formato" só é enviado quando é pontos corridos, ou quando a coluna já existe: assim nada quebra antes de rodar o supabase-campeonato-pontos.sql */
      const estilo = f.get("formato") || (cur && cur.formato) || "grupos";
      if (estilo === "pontos" || (cur && "formato" in cur)) row.formato = estilo;
      if (temHall) row.hall = f.get("hall") === "on";
      if (cur && row.num_times < times.length) return say(`Já há ${times.length} times inscritos; a quantidade não pode ser menor.`, false);
      const r = cur ? await sb.from("campeonatos").update(row).eq("id", cur.id) : await sb.from("campeonatos").insert(row).select();
      if (r.error) return say(/formato|num_times|check/i.test(errText(r.error)) ? "O banco ainda não aceita esse estilo/quantidade de times. Rode o arquivo supabase-campeonato-pontos.sql no Supabase (SQL Editor) e tente de novo. (" + errText(r.error) + ")" : errText(r.error), false);
      if (!cur && r.data && r.data[0]) { selId = r.data[0].id; criando = false; }
      tela();
    };
    const del = q("#cdel");
    if (del) del.onclick = async () => {
      if (!confirm(`Excluir o campeonato "${cur.nome}", com todos os times e jogos? Isso não pode ser desfeito.`)) return;
      const { error: e } = await sb.from("campeonatos").delete().eq("id", cur.id);
      if (e) return say(errText(e), false);
      selId = null; tela();
    };
    if (!cur) return;

    const tform = q("#tform");
    if (tform) tform.onsubmit = async e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const { error: er } = await sb.from("campeonato_times").insert({ campeonato_id: cur.id, nome: f.get("nome").trim(), club_id: (f.get("club_id") || "").trim(), plataforma: f.get("plataforma"), ...(P ? { grupo: "A" } : {}) });
      if (er) return say(/duplicate|unique/i.test(errText(er)) ? "Já existe um time com esse nome." : errText(er), false);
      tela();
    };
    qa("[data-t] [data-grp]").forEach(s => s.onchange = async () => {
      const id = s.closest("[data-t]").dataset.t;
      const { error: er } = await sb.from("campeonato_times").update({ grupo: s.value || null }).eq("id", id);
      if (er) return say(errText(er), false);
      say("Grupo salvo.");
    });
    qa("[data-t] [data-tdel]").forEach(b => b.onclick = async () => {
      const id = b.closest("[data-t]").dataset.t, t = times.find(x => x.id === id);
      if (!confirm(`Excluir o time ${t.nome}? Os jogos dele ficam sem esse time.`)) return;
      const { error: er } = await sb.from("campeonato_times").delete().eq("id", id);
      if (er) return say(errText(er), false);
      tela();
    });
    const btnSorteio = q("#sorteio");
    if (btnSorteio) btnSorteio.onclick = async () => {
      if (jogos.some(x => x.fase === "grupos") && !confirm("Já existem jogos da fase de grupos. Sortear de novo troca os grupos e você terá que gerar os jogos outra vez. Continuar?")) return;
      if (times.length !== cur.num_times && !confirm(`Há ${times.length} de ${cur.num_times} times inscritos. Sortear assim mesmo?`)) return;
      const gs = letras(cur.num_times, P), ordem = embaralha(times);
      const rs = await Promise.all(ordem.map((t, i) => sb.from("campeonato_times").update({ grupo: gs[i % gs.length] }).eq("id", t.id)));
      const er = rs.find(r => r.error); if (er) return say(errText(er.error), false);
      if (jogos.some(x => x.fase === "grupos")) await sb.from("campeonato_jogos").delete().eq("campeonato_id", cur.id);
      tela();
    };
    const fixoAdd = q("#fixoAdd");
    if (fixoAdd) {
      const opts = `<option value="">— time —</option>${times.map(t => `<option value="${esc(t.id)}">${esc(t.nome)}</option>`).join("")}`;
      const novo = () => { const d = document.createElement("div"); d.className = "fixo-lin"; d.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap";
        d.innerHTML = `<select aria-label="Time da casa">${opts}</select><span>x</span><select aria-label="Time visitante">${opts}</select><button class="fbtn danger" type="button" aria-label="Remover confronto">✕</button>`;
        d.querySelector("button").onclick = () => d.remove(); q("#fixosR1").appendChild(d); };
      fixoAdd.onclick = novo; novo(); novo();
    }
    const gG = q("#gerarG");
    if (gG) gG.onclick = async () => {
      const rows = []; let ordem = 0;
      const fixos = []; const usadosF = new Set();
      if (P) for (const lin of qa("#fixosR1 .fixo-lin")) {
        const [sa, sb2] = lin.querySelectorAll("select"); if (!sa.value && !sb2.value) continue;
        if (!sa.value || !sb2.value || sa.value === sb2.value) return say("Confronto da 1ª rodada incompleto: escolha dois times diferentes (ou deixe os dois em branco).", false);
        if (usadosF.has(sa.value) || usadosF.has(sb2.value)) return say("Um mesmo time não pode jogar duas vezes na 1ª rodada.", false);
        usadosF.add(sa.value); usadosF.add(sb2.value);
        fixos.push([times.find(t => String(t.id) === sa.value), times.find(t => String(t.id) === sb2.value)]);
      }
      letras(cur.num_times, P).forEach(g => todosContraTodos(times.filter(t => P || t.grupo === g), P ? fixos : null).forEach(([a, b, r]) =>
        rows.push({ campeonato_id: cur.id, fase: "grupos", grupo: g, rodada: r, ordem: ordem++, casa: a.id, fora: b.id })));
      if (P && rows.length) {   /* pontos corridos: returno = mesmos confrontos com o mando invertido, depois do último jogo do 1º turno */
        const ida = rows.slice(), nr = Math.max(...ida.map(x => x.rodada));
        ida.forEach(x => rows.push({ campeonato_id: cur.id, fase: "grupos", grupo: x.grupo, rodada: x.rodada + nr, ordem: 0, casa: x.fora, fora: x.casa }));
      }
      if (!rows.length) return say(P ? "Inscreva pelo menos 2 times para gerar os jogos." : "Sorteie os grupos antes: cada grupo precisa de pelo menos 2 times.", false);
      if (P && times.length < cur.num_times && !confirm(`Há ${times.length} de ${cur.num_times} times inscritos. Gerar os jogos assim mesmo? (Se entrar mais um time depois, será preciso apagar e gerar de novo.)`)) return;
      rows.sort((x, y) => x.rodada - y.rodada || x.grupo.localeCompare(y.grupo)).forEach((r, i) => { r.ordem = i; });
      const { error: er } = await sb.from("campeonato_jogos").insert(rows);
      if (er) return say(errText(er), false);
      tela();
    };
    const pzAuto = q("#pzAuto");
    if (pzAuto) {
      pzAuto.onclick = () => {
        const ini = q("#pzIni").value, passo = Math.max(1, +q("#pzInt").value || 7);
        if (!ini) return say("Escolha a data em que a 1ª rodada termina.", false);
        const [y, m, d] = ini.split("-").map(Number);
        qa("[data-pz]").forEach((inp, i) => { const t = new Date(y, m - 1, d + i * passo); inp.value = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`; });
      };
      q("#pzSalvar").onclick = async () => {
        const prazos = {}; qa("[data-pz]").forEach(inp => { if (inp.value) prazos[inp.dataset.pz] = inp.value; });
        const { error: er } = await sb.from("campeonatos").update({ prazos }).eq("id", cur.id);
        if (er) return say(/prazos/i.test(errText(er)) ? "O banco ainda não tem a coluna de prazos. Rode o arquivo supabase-campeonato-prazos.sql no Supabase (SQL Editor) e tente de novo. (" + errText(er) + ")" : errText(er), false);
        say("Prazos salvos.", true);
        cur.prazos = prazos;
      };
    }
    const gM = q("#gerarM");
    if (gM) gM.onclick = async () => {
      const rows = chaveamento(grupos(cur.num_times, P)).map(([fase, [a, b]], i) => ({ campeonato_id: cur.id, fase, ordem: 1000 + i, casa_vaga: a, fora_vaga: b }));
      const { error: er } = await sb.from("campeonato_jogos").insert(rows);
      if (er) return say(errText(er), false);
      tela();
    };
    const apagar = q("#apagarJ");
    if (apagar) apagar.onclick = async () => {
      if (!confirm("Apagar TODOS os jogos deste campeonato (placares e estatísticas também)? Isso não pode ser desfeito.")) return;
      const { error: er } = await sb.from("campeonato_jogos").delete().eq("campeonato_id", cur.id);
      if (er) return say(errText(er), false);
      tela();
    };
    qa("[data-j]").forEach(box => {
      box.querySelector("[data-stats]").onclick = () => { const p = box.querySelector(".cmpa-stats"); p.hidden = !p.hidden; };
      box.querySelector("[data-sj]").onclick = async () => {
        const gc = box.querySelector("[data-gc]").value, gf = box.querySelector("[data-gf]").value;
        if ((gc === "") !== (gf === "")) return say("Preencha os gols dos dois lados (ou deixe os dois vazios).", false);
        let stats = null; const txt = box.querySelector(".cmpa-stats textarea").value.trim();
        if (txt) { try { stats = JSON.parse(txt); if (!stats || typeof stats !== "object" || (!Array.isArray(stats.casa) && !Array.isArray(stats.fora))) throw new Error(); }
          catch (e) { return say("As estatísticas não estão no formato certo (JSON com \"casa\" e \"fora\").", false); } }
        const upd = { gols_casa: gc === "" ? null : +gc, gols_fora: gf === "" ? null : +gf, data: doCampo(box.querySelector("[data-dt]").value), stats };
        const { error: er } = await sb.from("campeonato_jogos").update(upd).eq("id", box.dataset.j);
        if (er) return say(errText(er), false);
        await tela(); say("Jogo salvo.");
      };
    });
  }
  return tela;
};
