/* Fonte dos dados: Pro Clubs Tracker (clube 37568, FC 27). Reserva: ProClubsHead, comentado mais abaixo (config). Última atualização: 30/12/2026. */
const club = {w:206,d:55,l:173,gf:1065,ga:950,games:434,sr:1854};
/* psn: ID do jogador no PlayStation. Vazio = ainda não informado. p vazio = sem posição (nunca jogou).
   img: nome do arquivo da foto dentro de assets/players/ (ex.: img:"habutre.jpg"). Sem img = silhueta padrão. Ideal: retrato vertical, ~400x480.
   aka: nomes ANTIGOS do jogador (ex.: aka:["Kakashi"]). Quando alguém troca de nome no jogo, o nome novo vira o "n" e o antigo vai para cá:
        assim a atualização com o tracker junta tudo no mesmo card (foto, PSN, histórico) e a busca do Elenco acha pelos dois nomes. */
/* Jogadores entre comentários (linhas começando com barra e asterisco) saíram do time ou não jogam há dias: ficam fora do site. Para voltar, tire o comentário da linha. A atualização com o tracker não os traz de volta. */
const players = [
  /*{n:"Leo",p:"ST",o:81,j:235,g:50,a:36,m:5,psn:"LEOzin117",img:"leo.jpeg",aka:[]},*/
  {n:"Habutre",p:"ST",o:90,j:360,g:234,a:160,m:35,psn:"Habutrers",img:"Habutre.jpeg",aka:[]},
  {n:"Beiça",p:"ST",o:88,j:326,g:312,a:159,m:45,psn:"Beica97",img:"will.jpg",aka:["Bll4ck"]},
  {n:"Vibox Beats",p:"CM",o:86,j:278,g:42,a:37,m:40,psn:"ViboxBeats",img:"vibox.jpeg",aka:[]},
  /*{n:"dtb",p:"ST",o:82,j:76,g:42,a:23,m:6,psn:"dtb_mvp",img:"dtb_mvp.jpg",aka:[]},*/
  /*{n:"TIAO",p:"CB",o:85,j:135,g:13,a:10,m:4,psn:"Trclokko_01",img:"trclokko_01.jpg",aka:[]},*/
  /*{n:"LZ",p:"CB",o:85,j:68,g:4,a:2,m:6,psn:"LuizzCrazy",img:"luiz.jpeg",aka:[]},*/
  {n:"Saul",p:"CM",o:86,j:257,g:80,a:151,m:8,psn:"alice_farias09",img:"saul.jpeg",aka:[]},
  {n:"Pastor",p:"CB",o:86,j:189,g:34,a:26,m:16,psn:"Maneel444",img:"pastor.jpeg",aka:[]},
  /*{n:"Kakashi",p:"CM",o:84,j:50,g:10,a:28,m:5,psn:"italo121rds",aka:[]},*/
  {n:"G. Arrascaeta",p:"CB",o:85,j:64,g:20,a:57,m:11,psn:"King_Arthur_atbs",img:"Arthur.jpg",aka:[]},
  /*{n:"Gabriel",p:"ST",o:85,j:3,g:2,a:1,m:0,psn:"GabrielGoulartXx",aka:[]},*/
  /*{n:"Pedrim",p:"ST",o:82,j:14,g:11,a:9,m:3,psn:"Pedrim_el_mago",img:"Pedrim_el_mago.jpg",aka:[]},*/
  /*{n:"Floren",p:"CM",o:78,j:10,g:0,a:0,m:0,psn:"",aka:[]},*/
  /*{n:"E. Caveira",p:"ST",o:80,j:9,g:1,a:3,m:0,psn:"Folcs_prime",aka:[]},*/
  /*{n:"B. Reis",p:"CM",o:79,j:34,g:1,a:9,m:7,psn:"REIS2703",img:"REIS2703.jpg",aka:[]},*/
  /*{n:"C. Liduenha",p:"ST",o:82,j:8,g:4,a:3,m:1,psn:"",aka:[]},*/
  /*{n:"S. Kennedy sfd",p:"GK",o:89,j:55,g:13,a:15,m:5,psn:"JoaoPlay610",img:"joao_gk.jpeg",aka:[]},*/
  /*{n:"Z. Love",p:"ST",o:83,j:7,g:5,a:1,m:1,psn:"ph_g97",aka:[]},*/
  /*{n:"Ryan",p:"CB",o:84,j:7,g:2,a:0,m:0,psn:"ryanhenrybr2002",aka:[]},*/
  /*{n:"Messi",p:"CB",o:83,j:11,g:1,a:0,m:2,psn:"pipovini",img:"pipovini.jpg",aka:[]},*/
  /*{n:"F. Kadabra",p:"CM",o:76,j:7,g:1,a:1,m:1,psn:"FabioKadabra",aka:[]},*/
  /*{n:"N. Martins",p:"CB",o:84,j:12,g:0,a:0,m:1,psn:"Chima_Sem_Erva",img:"chima.jpeg",aka:[]},*/
  /*{n:"V. Conceição",p:"CB",o:80,j:4,g:1,a:0,m:0,psn:"easpbra1736",aka:[]},*/
  /*{n:"z. zAlemao16",p:"CB",o:83,j:3,g:0,a:1,m:0,psn:"z Alemao 16",aka:[]},*/
  /*{n:"Habib",p:"CB",o:75,j:2,g:0,a:0,m:0,psn:"I Didico I",aka:[]},*/
  /*{n:"lebers",p:"CM",o:72,j:2,g:0,a:0,m:0,psn:"calebe_075",aka:[]},*/
  /*{n:"Zack",p:"ST",o:78,j:4,g:1,a:0,m:0,psn:"smokefxz",img:"smokefxz.jpg",aka:["smokefxz"]},*/
  /*{n:"U. Tamano Cross",p:"CM",o:75,j:17,g:0,a:0,m:3,psn:"BugioBaiano",aka:[]},*/
  {n:"Top Road",p:"CM",o:84,j:13,g:2,a:7,m:0,psn:"ArcoffH",img:"ArcoffH.jpg",aka:[]},
  /*{n:"Bruxa",p:"ST",o:82,j:5,g:2,a:1,m:0,psn:"KALLEN_COUTINHO",aka:[]},*/
  /*{n:"Rukawa",p:"CM",o:78,j:2,g:0,a:0,m:0,psn:"oiRukawa",aka:[]},*/
  {n:"Landão",p:"CB",o:89,j:107,g:4,a:12,m:5,psn:"Landao_da_massa",img:"Landao.jpg",aka:[]},
  /*{n:"J H O W",p:"CB",o:80,j:5,g:1,a:0,m:0,psn:"X_Jhoow",aka:[]},*/
  /*{n:"t. Jefrey",p:"CM",o:78,j:3,g:0,a:1,m:0,psn:"Farelooso",aka:[]},*/
  /*{n:"Magrão",p:"CM",o:83,j:15,g:2,a:3,m:1,psn:"MagraoJojelito84",img:"magrao.jpg",aka:[]},*/
  {n:"H4ppyGui",p:"CM",o:81,j:16,g:2,a:1,m:6,psn:"H4ppyGui",img:"gui.jpg",aka:[]},
  {n:"Diegomengo0313",p:"CM",o:85,j:20,g:0,a:0,m:2,psn:"Diegomengo0313",img:"diego.jpg",aka:[]},
  {n:"daniloqc84",p:"CM",o:78,j:10,g:3,a:4,m:1,psn:"daniloqc84",img:"dan.jpg",aka:[]},
  /*{n:"TonBPC",p:"ST",o:80,j:5,g:0,a:0,m:0,psn:"TonBPC",aka:[]},*/
  {n:"PeuIvo27",p:"CM",o:81,j:3,g:0,a:0,m:1,psn:"PeuIvo27",img:"peu.jpg",aka:[]},
  {n:"MicheLs_32",p:"CB",o:86,j:2,g:0,a:0,m:0,psn:"MicheLs_32",img:"michel.jpg",aka:[]},
  {n:"igorferreiragc",p:"CB",o:84,j:23,g:8,a:5,m:1,psn:"igorferreiragc",img:"igor.jpg",aka:[]},
  {n:"Panka1791",p:"ST",o:82,j:73,g:27,a:26,m:5,psn:"Panka1791",img:"panka.jpg",aka:[]},
  {n:"Pettmant",p:"GK",o:91,j:14,g:1,a:0,m:0,psn:"Pettmant",img:"pett.jpg",aka:[]},
  /*{n:"Gremista l7l",p:"ST",o:85,j:17,g:15,a:8,m:4,psn:"Gremista l7l",aka:[]},*/
  /*{n:"coelho_everton",p:"ST",o:81,j:3,g:0,a:2,m:1,psn:"coelho_everton",aka:[]},*/
  /*{n:"-GuuhM1T0",p:"CB",o:82,j:18,g:5,a:8,m:1,psn:"-GuuhM1T0",aka:[]},*/
  /*{n:"NEGOOney444",p:"CB",o:88,j:28,g:2,a:0,m:4,psn:"NEGOOney444",aka:[]},*/
  /*{n:"tsvgamer",p:"CM",o:84,j:7,g:1,a:3,m:0,psn:"tsvgamer",aka:[]},*/
  /*{n:"KALLEN_COUTINHO",p:"ST",o:86,j:11,g:13,a:3,m:1,psn:"KALLEN_COUTINHO",aka:[]},*/
  /*{n:"LHAndrade10",p:"CM",o:81,j:6,g:0,a:0,m:1,psn:"LHAndrade10",aka:[]},*/
  /*{n:"TheAGuitO",p:"CB",o:74,j:12,g:0,a:0,m:2,psn:"TheAGuitO",aka:[]},*/
  /*{n:"z Alemao 16",p:"CB",o:85,j:6,g:2,a:1,m:1,psn:"z Alemao 16",aka:[]},*/
  /*{n:"Lula_Garcia90",p:"CM",o:82,j:7,g:2,a:0,m:0,psn:"Lula_Garcia90",aka:[]},*/
  /*{n:"Pairulito195",p:"CB",o:81,j:4,g:0,a:1,m:0,psn:"Pairulito195",aka:[]},*/
  /*{n:"Balbenadal",p:"CM",o:81,j:1,g:0,a:0,m:0,psn:"Balbenadal",aka:[]},*/
  /*{n:"xibanca777",p:"CM",o:79,j:3,g:1,a:0,m:1,psn:"xibanca777",aka:[]},*/
  /*{n:"WFBrigido",p:"CM",o:88,j:3,g:0,a:0,m:0,psn:"WFBrigido",aka:[]},*/
  /*{n:"Roger0156",p:"CB",o:84,j:6,g:1,a:0,m:1,psn:"Roger0156",aka:[]},*/
  /*{n:"samucarvalhom",p:"CM",o:86,j:16,g:3,a:7,m:0,psn:"samucarvalhom",aka:[]},*/
  /*{n:"Marlon_cooutinho",p:"ST",o:83,j:2,g:0,a:0,m:0,psn:"Marlon_cooutinho",aka:[]},*/
  /*{n:"R. Dotti",p:"CM",o:74,j:9,g:1,a:6,m:1,psn:"Dottizao",aka:[]},*/
  /*{n:"Qrooz",p:"CM",o:82,j:18,g:1,a:3,m:0,psn:"rodrigobqueiroz",aka:[]},*/
  /*{n:"RyanFelix055",p:"",o:0,j:0,g:0,a:0,m:0,psn:"RyanFelix055",aka:[]},*/
  /*{n:"ERL7ON",p:"",o:0,j:0,g:0,a:0,m:0,psn:"ERL7ON",aka:[]},*/
  /*{n:"TeTex-_-",p:"",o:0,j:0,g:0,a:0,m:0,psn:"TeTex-_-",aka:[]},*/
  /*{n:"Daviluisvc",p:"",o:0,j:0,g:0,a:0,m:0,psn:"Daviluisvc",aka:[]}*/
];

/* Configuração do clube. discord: cole aqui o convite (ex.: "https://discord.gg/xxxx"). Vazio = botões de Discord ficam escondidos. */
/* Fonte dos dados. Ativa: Pro Clubs Tracker (o mais completo: ID e hora exata do jogo, defesas). Se ele cair de novo, comente a linha ativa e descomente a do ProClubsHead (reserva). */
const config = { discord: "", fonte: "https://proclubstracker.com/club/37568?platform=common-gen5&div=5" };
/* const config = { discord: "", fonte: "https://proclubshead.com/27/club/gen5/37568/" };   <- ProClubsHead (reserva) */

/* Fotos de fundo opcionais (arquivos dentro de assets/bg/). Vazio = só as cenas desenhadas em código.
   Chaves: hero, jogos, elenco, cta, partidas, videos, amistosos, recrutamento. Ex.: config.photos.hero = "torcida.jpg" */
config.photos = { hero:"hero.jpg", jogos:"jogos.jpg", elenco:"elenco.jpg", cta:"", partidas:"jogos.jpg", videos:"videos.jpg", amistosos:"", recrutamento:"" };

/* Página de Amistosos.
   horarios: texto mostrado no topo da página (quando o clube costuma jogar). Edite à vontade.
   cooldownSegundos: tempo mínimo entre dois pedidos enviados do mesmo aparelho.
   imagem: foto do topo do bloco "Próximos amistosos" (arquivo dentro de assets/bg/, ex.: "amistosos.jpg").
           Tamanho ideal: 1200 x 600 px (formato 2:1), JPG ou WebP, até 300 KB. Vazio = arte padrão do clube. */
config.amistosos = {
  horarios: "Costumamos jogar à noite, a partir das 21h (horário de Brasília). Sugira o dia e o horário que ficarem melhores para o seu clube.",
  cooldownSegundos: 60,
  imagem: "amistoso.jpg"
};

/* Página de Recrutamento.
   posicoes: texto da linha "Posições procuradas: ..." (ex.: "todas" ou "goleiro e meio-campo").
   cooldownSegundos: tempo mínimo entre duas candidaturas enviadas do mesmo aparelho. */
config.recrutamento = {
  posicoes: "todas",
  cooldownSegundos: 60
};

/* PSNs que mudaram de nome. Formato: "PSN antiga": "PSN atual".
   As partidas já guardadas continuam com a PSN que o jogador tinha no dia do jogo; este mapa faz as tabelas de jogadores,
   gols, assistências e MVP mostrarem o nome ATUAL. Exemplo: config.apelidos = { "Habutrers": "HabutreNovo" }; */
config.apelidos = {};

/* Capas locais por matéria: use quando uma matéria do painel estiver sem capa. Formato: "id-da-materia": "arquivo.jpg" (arquivo em assets/news/).
   Se a matéria já tiver capa no painel, a do painel é a que vale. O id aparece no link da matéria (noticias.html#/id). */
config.capas = { "goleada-5x1": "beica-goleada.jpg", "abduzido-o-caso-luiz-93cm": "abduzido-luiz.jpg", "feriadao-de-folga-onde-estao-nossos-craques-yrpe": "feriadao-craques.jpg" };
