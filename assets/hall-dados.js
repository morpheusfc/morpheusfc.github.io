/* Hall da Fama: um item por campeonato. Fica aqui o que eu (Claude) preencho: líderes parciais a cada atualização do campeonato
   e os vencedores quando ele termina (ou quando você pedir "atualizar Hall da Fama"). Não precisa mexer à mão.

   Campos do campeonato:
     id, tipo ("copa" | "brasileirao"), nome, edicao, status ("andamento" | "encerrado"),
     campeonato : id do campeonato no banco (liga esta sala à escolha feita no painel)
     mostrar : a ESCOLHA do que entra no Hall é feita no painel (Campeonato > "Mostrar no Hall da Fama"). Este campo é só a reserva,
               usada sem conexão ou antes de rodar o supabase-campeonato-hall.sql: false = fica de fora. Sem o campo = aparece.
               Campeonato marcado no painel que ainda não está nesta lista aparece com os prêmios "A definir".
     ate   : data dos números parciais (ex.: "26/11"). Some quando o campeonato é encerrado.
     fundo   : imagem da sala de troféus daquele campeonato (arquivo em assets/hall/), com a taça em destaque.
               Vazio = aparece o fundo da página (assets/hall/fundo-pagina.jpg).
     trofeu  : imagem só da taça (PNG sem fundo, em assets/hall/). Vazio = vale a taça do fundo. Só aparece se não houver "fundo".
     link    : página do campeonato (campeonato.html?c=<id>)
     campeao : { nome, foto } = quadro da esquerda, acima dos premiados. foto = imagem do escudo do campeão (arquivo em assets/hall/,
               ou "escudos/nome.jpg" de assets/escudos/). Ideal 3:4 (ex.: 900x1200); a imagem aparece inteira. null = "Em disputa".
     video   : quadro da direita (16:9). Link do YouTube, ou arquivo .mp4 em assets/hall/ (ex.: 1920x1080). Vazio = "Vídeo em breve".
     capa    : imagem mostrada antes do play, quando o vídeo é arquivo (opcional, 16:9, em assets/hall/)
     premios : { artilheiro, garcom, mvp, goleiro }, cada um { psn, time, foto, parcial, stats }
       foto    : card/imagem do jogador (arquivo em assets/hall/ ou em assets/players/ com "players/nome.jpg"). Ideal 3:4 (ex.: 600x800).
       parcial : true = ainda é o líder atual, não o vencedor final (mostra "Líder atual")
       arte    : true = a foto é uma arte pronta (9:16): aparece inteira, com o nome abaixo
       empate  : [{ psn, time }] no lugar de psn/time quando há mais de um líder
       stats   : o card mostra só o número do prêmio: artilheiro {g} · garcom {a} · mvp {m} · goleiro {def, gs} (vira o IEG)
   Prêmio sem jogador ainda = "A definir". */
const hallDaFama = [
  { id: "copa-begin", tipo: "copa", nome: "Copa Begin", edicao: "1ª Edição", status: "andamento", ate: "26/11",
    campeonato: "3bb38a82-21b3-4439-aa3e-e9ef4ed0413c",
    mostrar: false,   /* a 1ª edição não terminou: fica fora do Hall (pedido de 30/11) */
    fundo: "", trofeu: "", link: "campeonato.html?c=3bb38a82-21b3-4439-aa3e-e9ef4ed0413c", campeao: null,
    premios: {
      artilheiro: { psn: "Habutrers", time: "Morpheus FC", foto: "players/Habutre.jpeg", parcial: true, stats: { g: 5, a: 1, j: 2 } },
      garcom: { psn: "Beica97", time: "Morpheus FC", foto: "players/will.jpg", parcial: true, stats: { a: 5, g: 2, j: 2 } },
      mvp: { parcial: true, stats: { m: 1 }, empate: [
        { psn: "Beica97", time: "Morpheus FC" }, { psn: "DY198802", time: "Toca e passa 26" }, { psn: "KALLEN_COUTINHO", time: "Matrix FC" }] },
      goleiro: { psn: "Castro_CRF_", time: "Toca e passa 26", parcial: true, stats: { def: 2, gs: 0, j: 1 } } } },
  { id: "brasileirao-fc27", tipo: "brasileirao", nome: "Brasileirão FC27", edicao: "", status: "andamento", ate: "26/11",
    campeonato: "87d28a13-90ab-4113-b43a-3ba8eb0235f6",
    mostrar: true,
    fundo: "", trofeu: "", link: "campeonato.html?c=87d28a13-90ab-4113-b43a-3ba8eb0235f6", campeao: null,
    premios: {
      artilheiro: { psn: "Mito_L2_sola", time: "FURIACG", parcial: true, stats: { g: 4, a: 2, j: 3 } },
      garcom: { psn: "zAlvess7", time: "DESPORTIVO EC", parcial: true, stats: { a: 3, g: 0, j: 2 } },
      mvp: { parcial: true, stats: { m: 1 }, empate: [
        { psn: "deivyd_dvd", time: "FURIACG" }, { psn: "Diegomengo0313", time: "Morpheus FC" }, { psn: "Godoyy41", time: "Giuseppe Camole" },
        { psn: "Jean_PowerS2", time: "FerroVelho" }, { psn: "Lula_Garcia90", time: "Manja Chester" }, { psn: "Mito_L2_sola", time: "FURIACG" },
        { psn: "Rock_Callboaa", time: "ASCENCION FC" }, { psn: "vader6663143", time: "FerroVelho" }, { psn: "Yan_Rueda", time: "TSIIX ESPORTS" }] },
      goleiro: { psn: "xandyborges2014", time: "FURIACG", parcial: true, stats: { def: 3, gs: 0, j: 2 } } } }
];
