/* Resultados e estatísticas do campeonato, vindos dos amistosos de cada clube.
   Este arquivo é preenchido pelo Claude quando você pede "atualizar campeonato". Não precisa mexer à mão.
   Cada item identifica o jogo pelos nomes dos dois clubes (sem diferenciar maiúsculas/acentos) e pela fase.
   O painel tem prioridade: o que você já lançou lá não é substituído.
   Exemplo:
     {fase:"grupos", casa:"Falcões FC", fora:"Dragões", gc:2, gf:1, hora:"2026-12-01T20:03",
      stats:{casa:[{psn:"Craque1", g:2, a:1, m:1, pos:"F"}], fora:[{psn:"Goleiro2", pos:"G", def:6, gs:2}]}}
   Campos de stats: psn, g (gols), a (assistências), m (1 = melhor em campo), pos (F, M, D ou G), def (defesas) e gs (gols sofridos) para goleiros. */
const campeonatoDados = [
  {fase:"grupos", casa:"Morpheus FC", fora:"Toca e passa 26", gc:0, gf:5, hora:"2026-11-13T21:48",
   stats:{
    casa:[{psn:"ViboxBeats",g:0,a:0,m:0,pos:"M"},{psn:"Beica97",g:0,a:0,m:0,pos:"F"},{psn:"GabrielGoulartXx",g:0,a:0,m:0,pos:"F"},{psn:"LEOzin117",g:0,a:0,m:0,pos:"M"},{psn:"Maneel444",g:0,a:0,m:0,pos:"D"},{psn:"Habutrers",g:0,a:0,m:0,pos:"M"},{psn:"alice_farias09",g:0,a:0,m:0,pos:"M"}],
    fora:[{psn:"Daanzera-",g:0,a:0,m:0,pos:"M"},{psn:"Seledsdark",g:0,a:0,m:0,pos:"D"},{psn:"Meul-Maridao",g:0,a:0,m:0,pos:"M"},{psn:"DY198802",g:2,a:2,m:1,pos:"F"},{psn:"Facadaj",g:1,a:2,m:0,pos:"M"},{psn:"Marcinhu_0802",g:0,a:0,m:0,pos:"M"},{psn:"Indra019",g:0,a:0,m:0,pos:"D"},{psn:"Lucaobruxo1992",g:2,a:1,m:0,pos:"F"},{psn:"Castro_CRF_",g:0,a:0,m:0,pos:"G",def:2,gs:0}]}},
  {fase:"grupos", casa:"Morpheus FC", fora:"Nossa Jogatina", gc:8, gf:5, hora:"2026-11-16T21:56",
   stats:{
    casa:[{psn:"Beica97",g:2,a:5,m:1,pos:"F"},{psn:"Habutrers",g:5,a:1,m:0,pos:"F"},{psn:"MagraoJojelito84",g:1,a:1,m:0,pos:"M"},{psn:"Maneel444",g:0,a:0,m:0,pos:"D"},{psn:"Landao_da_massa",g:0,a:0,m:0,pos:"M"},{psn:"alice_farias09",g:0,a:0,m:0,pos:"M"}],
    fora:[{psn:"imbernardo7",g:4,a:0,m:0,pos:"F"},{psn:"TheCalistin",g:0,a:3,m:0,pos:"M"},{psn:"Rezendex__",g:0,a:1,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"Matrix FC", fora:"Nossa Jogatina", gc:6, gf:0, hora:"2026-11-16T23:11",
   stats:{
    casa:[{psn:"BILBAU97",g:0,a:1,m:0,pos:"M"},{psn:"rodrigobqueiroz",g:0,a:0,m:0,pos:"M"},{psn:"bombasportmix",g:0,a:0,m:0,pos:"D"},{psn:"Pedrim_el_mago",g:2,a:0,m:0,pos:"F"},{psn:"KALLEN_COUTINHO",g:4,a:1,m:1,pos:"F"},{psn:"The_White-DDD011",g:0,a:1,m:0,pos:"M"},{psn:"King_Arthur_atbs",g:0,a:1,m:0,pos:"M"},{psn:"dtb_mvp",g:0,a:0,m:0,pos:"D"},{psn:"z Alemao 16",g:0,a:1,m:0,pos:"M"},{psn:"pipovini",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"JhonMaxsuell",g:0,a:0,m:0,pos:"F"},{psn:"Rezendex__",g:0,a:0,m:0,pos:"M"},{psn:"imbernardo7",g:0,a:0,m:0,pos:"F"},{psn:"TheCalistin",g:0,a:0,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"Morpheus FC", fora:"TSIIX ESPORTS", gc:2, gf:3, hora:"2026-11-17T21:47",
   stats:{
    casa:[{psn:"Beica97",g:2,a:0,m:0,pos:"F"},{psn:"Habutrers",g:0,a:1,m:0,pos:"F"},{psn:"C9_phlipe7",g:0,a:1,m:0,pos:"D"},{psn:"alice_farias09",g:0,a:0,m:0,pos:"M"},{psn:"Landao_da_massa",g:0,a:0,m:0,pos:"M"},{psn:"Trclokko_01",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"Buenexgg",g:0,a:2,m:0,pos:"F"},{psn:"bruninho_lepol",g:1,a:1,m:0,pos:"F"},{psn:"Danevill",g:0,a:0,m:0,pos:"G",def:0,gs:2},{psn:"lczinn009",g:2,a:0,m:0,pos:"M"},{psn:"xXCLT_GUSTAXx",g:0,a:0,m:0,pos:"M"},{psn:"FaelSNTS",g:0,a:0,m:0,pos:"M"},{psn:"Yan_Rueda",g:0,a:0,m:1,pos:"M"},{psn:"LRS_Leleo",g:0,a:0,m:0,pos:"D"},{psn:"DinizTREM",g:0,a:0,m:0,pos:"M"},{psn:"heldinhooof3",g:0,a:0,m:0,pos:"D"},{psn:"Gut0_25",g:0,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"ASCENCION FC", fora:"DESPORTIVO EC", gc:3, gf:3, hora:"2026-11-18T21:44",
   stats:{
    casa:[{psn:"Rock_Callboaa",g:1,a:2,m:1,pos:"M"},{psn:"iTz_iRaFFaTx",g:0,a:0,m:0,pos:"M"},{psn:"BR_BRANQUINHO77",g:0,a:0,m:0,pos:"D"},{psn:"Legend130200",g:0,a:0,m:0,pos:"G",def:3,gs:3},{psn:"MagoSeven",g:1,a:0,m:0,pos:"F"},{psn:"AraujoRei11",g:1,a:0,m:0,pos:"F"},{psn:"Failli89",g:0,a:0,m:0,pos:"M"},{psn:"lupe22745",g:0,a:0,m:0,pos:"F"},{psn:"gb21_ffc",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"Ikaro_H",g:0,a:0,m:0,pos:"M"},{psn:"Zero_porcento0",g:0,a:0,m:0,pos:"M"},{psn:"Vinicius_P23",g:0,a:0,m:0,pos:"G",def:0,gs:3},{psn:"wPerciani7",g:2,a:0,m:0,pos:"F"},{psn:"yzGabrielyz",g:0,a:0,m:0,pos:"F"},{psn:"EOODON",g:0,a:0,m:0,pos:"D"},{psn:"djails0n_1994",g:0,a:0,m:0,pos:"D"},{psn:"zAlvess7",g:0,a:3,m:0,pos:"M"},{psn:"Leo3vieira",g:1,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"Club União", fora:"FerroVelho", gc:0, gf:2, hora:"2026-11-18T21:57",
   stats:{
    casa:[{psn:"yC3s4R_zZ",g:0,a:0,m:0,pos:"G",def:5,gs:2},{psn:"van-_-wilker",g:0,a:0,m:0,pos:"M"},{psn:"Jv_silvaNh",g:0,a:0,m:0,pos:"F"},{psn:"JandsonDias",g:0,a:0,m:0,pos:"M"},{psn:"Renildo_santos",g:0,a:0,m:0,pos:"M"},{psn:"Wallasmorais94",g:0,a:0,m:0,pos:"D"},{psn:"seven_five88",g:0,a:0,m:0,pos:"D"},{psn:"Ale_M0raiss",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"Maquiaveli_94",g:0,a:0,m:0,pos:"F"},{psn:"BARAKA-_-ITU-SP",g:0,a:0,m:0,pos:"M"},{psn:"pedrobarreto21",g:0,a:0,m:0,pos:"G",def:2,gs:0},{psn:"ELIAS-FILIPE55",g:0,a:1,m:0,pos:"F"},{psn:"LEOZAOJR07",g:0,a:0,m:0,pos:"D"},{psn:"Kauazinn_pai",g:1,a:0,m:0,pos:"M"},{psn:"vader6663143",g:0,a:0,m:0,pos:"M"},{psn:"Jean_PowerS2",g:1,a:0,m:1,pos:"M"},{psn:"Eafc27matador",g:0,a:0,m:0,pos:"M"},{psn:"fernandobob153M",g:0,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"FURIACG", fora:"DESPORTIVO EC", gc:5, gf:1, hora:"2026-11-18T22:06",
   stats:{
    casa:[{psn:"CRSNEVES",g:0,a:0,m:0,pos:"M"},{psn:"PEGUEISUATIA_OFF",g:1,a:1,m:0,pos:"M"},{psn:"Mito_L2_sola",g:3,a:0,m:1,pos:"F"},{psn:"lgbzitol",g:0,a:0,m:0,pos:"M"},{psn:"manjubiinha17",g:0,a:0,m:0,pos:"D"},{psn:"knsrj",g:1,a:1,m:0,pos:"M"},{psn:"InashzitoI",g:0,a:0,m:0,pos:"D"},{psn:"bielzzin7x3164",g:0,a:1,m:0,pos:"F"},{psn:"Marzinroth12",g:0,a:0,m:0,pos:"D"},{psn:"yKevinn10",g:0,a:0,m:0,pos:"M"},{psn:"ticozin7",g:0,a:0,m:0,pos:"G",def:2,gs:1}],
    fora:[{psn:"Ikaro_H",g:0,a:0,m:0,pos:"M"},{psn:"Zero_porcento0",g:0,a:0,m:0,pos:"M"},{psn:"Vinicius_P23",g:0,a:0,m:0,pos:"G",def:3,gs:5},{psn:"wPerciani7",g:0,a:0,m:0,pos:"F"},{psn:"djails0n_1994",g:0,a:0,m:0,pos:"D"},{psn:"zAlvess7",g:0,a:0,m:0,pos:"M"},{psn:"Leo3vieira",g:0,a:1,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"Matrix FC", fora:"Manja Chester", gc:1, gf:0, hora:"2026-11-18T23:17",
   stats:{
    casa:[{psn:"Dottizao",g:0,a:0,m:0,pos:"D"},{psn:"rodrigobqueiroz",g:0,a:0,m:0,pos:"M"},{psn:"Pedrim_el_mago",g:0,a:1,m:0,pos:"F"},{psn:"KALLEN_COUTINHO",g:1,a:0,m:0,pos:"F"},{psn:"King_Arthur_atbs",g:0,a:0,m:0,pos:"M"},{psn:"pipovini",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"Malkin-Nego",g:0,a:0,m:0,pos:"M"},{psn:"MATEUSBENATTI",g:0,a:0,m:0,pos:"M"},{psn:"PVENANCIO12",g:0,a:0,m:0,pos:"D"},{psn:"Samurai_no_deshi",g:0,a:0,m:0,pos:"M"},{psn:"Son9183",g:0,a:0,m:0,pos:"F"},{psn:"Lula_Garcia90",g:0,a:0,m:1,pos:"M"},{psn:"Marquinhos056",g:0,a:0,m:0,pos:"D"},{psn:"YuriFR16",g:0,a:0,m:0,pos:"D"},{psn:"Guizinn2355",g:0,a:0,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"FURIACG", fora:"FerroVelho", gc:2, gf:0, hora:"2026-11-19T22:13",
   stats:{
    casa:[{psn:"belinta_leo",g:0,a:0,m:0,pos:"M"},{psn:"PEGUEISUATIA_OFF",g:0,a:0,m:0,pos:"F"},{psn:"crispimz",g:1,a:0,m:0,pos:"M"},{psn:"Mito_L2_sola",g:1,a:1,m:0,pos:"F"},{psn:"Shazam_051",g:0,a:0,m:0,pos:"D"},{psn:"manjubiinha17",g:0,a:0,m:0,pos:"D"},{psn:"knsrj",g:0,a:0,m:0,pos:"M"},{psn:"InashzitoI",g:0,a:0,m:0,pos:"D"},{psn:"Marzinroth12",g:0,a:0,m:0,pos:"M"},{psn:"xandyborges2014",g:0,a:0,m:0,pos:"G",def:2,gs:0},{psn:"deivyd_dvd",g:0,a:0,m:0,pos:"M"}],
    fora:[{psn:"Felip_Sanches",g:0,a:0,m:0,pos:"F"},{psn:"BARAKA-_-ITU-SP",g:0,a:0,m:0,pos:"M"},{psn:"pedrobarreto21",g:0,a:0,m:0,pos:"G",def:6,gs:2},{psn:"ELIAS-FILIPE55",g:0,a:0,m:0,pos:"F"},{psn:"Kauazinn_pai",g:0,a:0,m:0,pos:"M"},{psn:"vader6663143",g:0,a:0,m:1,pos:"M"},{psn:"Jean_PowerS2",g:0,a:0,m:0,pos:"M"},{psn:"Eafc27matador",g:0,a:0,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"Morpheus FC", fora:"Club União", gc:0, gf:1, hora:"2026-11-23T21:53",
   stats:{
    casa:[{psn:"Beica97",g:0,a:0,m:0,pos:"F"},{psn:"Diegomengo0313",g:0,a:0,m:1,pos:"M"},{psn:"Maneel444",g:0,a:0,m:0,pos:"D"},{psn:"Habutrers",g:0,a:0,m:0,pos:"M"},{psn:"daniloqc84",g:0,a:0,m:0,pos:"F"},{psn:"alice_farias09",g:0,a:0,m:0,pos:"M"},{psn:"Landao_da_massa",g:0,a:0,m:0,pos:"M"}],
    fora:[{psn:"EVARISTO 420",g:1,a:0,m:0,pos:"F"},{psn:"FabioKadabra",g:0,a:0,m:0,pos:"M"},{psn:"van-_-wilker",g:0,a:0,m:0,pos:"M"},{psn:"JandsonDias",g:0,a:0,m:0,pos:"M"},{psn:"CarlsEd12",g:0,a:0,m:0,pos:"G",def:3,gs:0},{psn:"Jeffinho96_",g:0,a:0,m:0,pos:"D"},{psn:"Renildo_santos",g:0,a:1,m:0,pos:"M"},{psn:"Wallasmorais94",g:0,a:0,m:0,pos:"D"},{psn:"Dnzin2003",g:0,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"Matrix FC", fora:"Giuseppe Camole", gc:1, gf:3, hora:"2026-11-23T22:06",
   stats:{
    casa:[{psn:"BILBAU97",g:0,a:0,m:0,pos:"M"},{psn:"rodrigobqueiroz",g:0,a:0,m:0,pos:"M"},{psn:"ph_g97",g:0,a:1,m:0,pos:"F"},{psn:"bombasportmix",g:0,a:0,m:0,pos:"D"},{psn:"Pedrim_el_mago",g:0,a:0,m:0,pos:"M"},{psn:"KALLEN_COUTINHO",g:1,a:0,m:0,pos:"F"},{psn:"The_White-DDD011",g:0,a:0,m:0,pos:"D"},{psn:"King_Arthur_atbs",g:0,a:0,m:0,pos:"M"},{psn:"pipovini",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"PEDROJUNQUE",g:1,a:0,m:0,pos:"M"},{psn:"rafaelcds-",g:0,a:2,m:0,pos:"F"},{psn:"Vinirobis",g:2,a:0,m:0,pos:"F"},{psn:"bbtoken",g:0,a:1,m:0,pos:"D"},{psn:"Godoyy41",g:0,a:0,m:1,pos:"M"},{psn:"shamandoban",g:0,a:0,m:0,pos:"D"},{psn:"matheuschavao3",g:0,a:0,m:0,pos:"M"},{psn:"Cabo_Santos-",g:0,a:0,m:0,pos:"M"},{psn:"FabricioNeutroo",g:0,a:0,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"Club União", fora:"FURIACG", gc:0, gf:3, hora:"2026-11-24T21:55",
   stats:{
    casa:[{psn:"DaSilva019",g:0,a:0,m:0,pos:"F"},{psn:"EVARISTO 420",g:0,a:0,m:0,pos:"M"},{psn:"CABOCLO DOI",g:0,a:0,m:0,pos:"D"},{psn:"van-_-wilker",g:0,a:0,m:0,pos:"M"},{psn:"CarlsEd12",g:0,a:0,m:0,pos:"G",def:5,gs:3},{psn:"NielyMorales",g:0,a:0,m:0,pos:"M"},{psn:"Ishiyama27",g:0,a:0,m:0,pos:"M"},{psn:"Jeffinho96_",g:0,a:0,m:0,pos:"D"},{psn:"Renildo_santos",g:0,a:0,m:0,pos:"M"},{psn:"Wallasmorais94",g:0,a:0,m:0,pos:"D"},{psn:"Dnzin2003",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"Mito_L2_sola",g:0,a:1,m:0,pos:"F"},{psn:"lgbzitol",g:0,a:0,m:0,pos:"M"},{psn:"Shazam_051",g:0,a:0,m:0,pos:"D"},{psn:"manjubiinha17",g:0,a:0,m:0,pos:"D"},{psn:"knsrj",g:0,a:0,m:0,pos:"M"},{psn:"InashzitoI",g:0,a:0,m:0,pos:"D"},{psn:"bielzzin7x3164",g:2,a:0,m:0,pos:"F"},{psn:"Marzinroth12",g:0,a:0,m:0,pos:"M"},{psn:"yKevinn10",g:1,a:1,m:0,pos:"M"},{psn:"xandyborges2014",g:0,a:0,m:0,pos:"G",def:1,gs:0},{psn:"deivyd_dvd",g:0,a:0,m:1,pos:"M"}]}},
  {fase:"grupos", casa:"Morpheus FC", fora:"Manja Chester", gc:2, gf:1, hora:"2026-11-26T23:16",
   stats:{
    casa:[{psn:"Beica97",g:1,a:0,m:0,pos:"F"},{psn:"Diegomengo0313",g:0,a:0,m:0,pos:"M"},{psn:"Pettmant",g:0,a:0,m:0,pos:"G",def:5,gs:1},{psn:"Maneel444",g:0,a:0,m:0,pos:"D"},{psn:"Habutrers",g:0,a:1,m:0,pos:"F"},{psn:"alice_farias09",g:0,a:1,m:0,pos:"M"},{psn:"Landao_da_massa",g:0,a:0,m:0,pos:"M"},{psn:"Panka1791",g:1,a:0,m:0,pos:"M"},{psn:"igorferreiragc",g:0,a:0,m:0,pos:"M"},{psn:"Trclokko_01",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"MATEUSBENATTI",g:0,a:0,m:0,pos:"M"},{psn:"PVENANCIO12",g:0,a:0,m:0,pos:"D"},{psn:"Son9183",g:0,a:0,m:0,pos:"F"},{psn:"Lula_Garcia90",g:0,a:0,m:0,pos:"M"},{psn:"MatheuszinDJ",g:0,a:0,m:0,pos:"D"},{psn:"YuriFR16",g:0,a:0,m:0,pos:"D"},{psn:"seven_five88",g:1,a:0,m:0,pos:"D"},{psn:"Guizinn2355",g:0,a:1,m:1,pos:"F"}]}},
  {fase:"grupos", casa:"Club União", fora:"ASCENCION FC", gc:3, gf:2, hora:"2026-11-27T21:55",
   stats:{
    casa:[{psn:"EVARISTO 420",g:0,a:1,m:0,pos:"F"},{psn:"CABOCLO DOI",g:0,a:0,m:0,pos:"M"},{psn:"JosephDrogas",g:1,a:0,m:0,pos:"M"},{psn:"FabioKadabra",g:0,a:0,m:0,pos:"M"},{psn:"van-_-wilker",g:0,a:0,m:0,pos:"M"},{psn:"JandsonDias",g:1,a:1,m:1,pos:"M"},{psn:"CarlsEd12",g:0,a:0,m:0,pos:"G",def:0,gs:2},{psn:"NielyMorales",g:1,a:0,m:0,pos:"F"},{psn:"Dnzin2003",g:0,a:0,m:0,pos:"D"},{psn:"Moises_lacerdaaa",g:0,a:0,m:0,pos:"D"},{psn:"Ale_M0raiss",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"B_I_E_L_27",g:0,a:0,m:0,pos:"M"},{psn:"Rock_Callboaa",g:0,a:2,m:0,pos:"M"},{psn:"ghFelipegh",g:0,a:0,m:0,pos:"F"},{psn:"BR_BRANQUINHO77",g:0,a:0,m:0,pos:"D"},{psn:"MagoSeven",g:0,a:0,m:0,pos:"F"},{psn:"AraujoRei11",g:1,a:0,m:0,pos:"F"},{psn:"Failli89",g:0,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"Club União", fora:"Matrix FC", gc:1, gf:1, hora:"2026-11-27T22:32",
   stats:{
    casa:[{psn:"EVARISTO 420",g:1,a:0,m:0,pos:"F"},{psn:"JosephDrogas",g:0,a:1,m:0,pos:"M"},{psn:"CarlsEd12",g:0,a:0,m:0,pos:"G",def:0,gs:1}],
    fora:[{psn:"rodrigobqueiroz",g:0,a:1,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"Morpheus FC", fora:"FURIACG", gc:2, gf:5, hora:"2026-11-30T22:03",
   stats:{
    casa:[{psn:"ViboxBeats",g:0,a:0,m:0,pos:"M"},{psn:"Beica97",g:2,a:0,m:0,pos:"F"},{psn:"Pettmant",g:0,a:0,m:0,pos:"G",def:4,gs:5},{psn:"coelho_everton",g:0,a:0,m:0,pos:"M"},{psn:"Maneel444",g:0,a:0,m:0,pos:"D"},{psn:"Habutrers",g:0,a:2,m:0,pos:"F"},{psn:"alice_farias09",g:0,a:0,m:0,pos:"M"},{psn:"Landao_da_massa",g:0,a:0,m:0,pos:"M"},{psn:"igorferreiragc",g:0,a:0,m:0,pos:"M"},{psn:"Trclokko_01",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"JoaoAmoeba39",g:0,a:0,m:0,pos:"M"},{psn:"DuduSR04C",g:0,a:0,m:0,pos:"D"},{psn:"PEGUEISUATIA_OFF",g:1,a:0,m:0,pos:"M"},{psn:"Mito_L2_sola",g:2,a:0,m:0,pos:"F"},{psn:"lgbzitol",g:0,a:0,m:0,pos:"M"},{psn:"knsrj",g:0,a:0,m:0,pos:"D"},{psn:"Pvcrvg22",g:0,a:1,m:0,pos:"M"},{psn:"matheusdark545",g:2,a:1,m:1,pos:"F"},{psn:"yKevinn10",g:0,a:0,m:0,pos:"M"},{psn:"xandyborges2014",g:0,a:0,m:0,pos:"G",def:1,gs:2},{psn:"deivyd_dvd",g:0,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"FerroVelho", fora:"Matrix FC", gc:0, gf:5, hora:"2026-11-30T22:23",
   stats:{
    casa:[{psn:"Felip_Sanches",g:0,a:0,m:0,pos:"F"},{psn:"WLDaVasco",g:0,a:0,m:0,pos:"M"},{psn:"Parna-PB",g:0,a:0,m:0,pos:"F"},{psn:"joaoo2774",g:0,a:0,m:0,pos:"M"},{psn:"pedrobarreto21",g:0,a:0,m:0,pos:"G",def:9,gs:5},{psn:"LEOZAOJR07",g:0,a:0,m:0,pos:"D"},{psn:"CARLOS_ProFIFA",g:0,a:0,m:0,pos:"D"},{psn:"vader6663143",g:0,a:0,m:0,pos:"M"},{psn:"Jean_PowerS2",g:0,a:0,m:0,pos:"M"},{psn:"Menegonzz",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"LHAndrade10",g:0,a:1,m:0,pos:"M"},{psn:"rodrigobqueiroz",g:0,a:1,m:0,pos:"M"},{psn:"ph_g97",g:1,a:1,m:0,pos:"F"},{psn:"bombasportmix",g:0,a:0,m:0,pos:"D"},{psn:"Pedrim_el_mago",g:3,a:0,m:1,pos:"F"},{psn:"King_Arthur_atbs",g:0,a:1,m:0,pos:"M"},{psn:"dtb_mvp",g:0,a:0,m:0,pos:"D"},{psn:"smokefxz",g:0,a:0,m:0,pos:"M"},{psn:"pipovini",g:0,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"Manja Chester", fora:"Giuseppe Camole", gc:1, gf:1, hora:"2026-11-30T23:11",
   stats:{
    casa:[{psn:"PVENANCIO12",g:0,a:0,m:0,pos:"D"},{psn:"GAZINHO GAMER",g:0,a:0,m:0,pos:"M"},{psn:"x-baladegoma89br",g:0,a:0,m:0,pos:"M"},{psn:"Lula_Garcia90",g:0,a:0,m:0,pos:"D"},{psn:"m1245ates",g:0,a:0,m:0,pos:"G",def:0,gs:0},{psn:"Netimff",g:0,a:0,m:0,pos:"D"},{psn:"Marquinhos056",g:0,a:0,m:0,pos:"M"},{psn:"robson_quadroos",g:0,a:0,m:0,pos:"F"},{psn:"DavidMedeiros_04",g:0,a:0,m:0,pos:"M"},{psn:"Guizinn2355",g:0,a:0,m:0,pos:"M"},{psn:"Joao_silva004",g:1,a:0,m:0,pos:"F"}],
    fora:[{psn:"PEDROJUNQUE",g:0,a:0,m:0,pos:"F"},{psn:"rafaelcds-",g:0,a:0,m:0,pos:"F"},{psn:"NetoSport8708",g:0,a:0,m:0,pos:"G",def:0,gs:0},{psn:"bbtoken",g:0,a:0,m:0,pos:"D"},{psn:"Godoyy41",g:0,a:0,m:0,pos:"M"},{psn:"shamandoban",g:0,a:0,m:0,pos:"D"},{psn:"matheuschavao3",g:1,a:0,m:0,pos:"M"},{psn:"botelho_gabriel2",g:0,a:0,m:1,pos:"M"},{psn:"cunhaarthur",g:0,a:0,m:0,pos:"D"},{psn:"Cabo_Santos-",g:0,a:0,m:0,pos:"M"},{psn:"FabricioNeutroo",g:0,a:0,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"Morpheus FC", fora:"ASCENCION FC", gc:0, gf:2, hora:"2026-12-02T21:30",
   stats:{
    casa:[{psn:"ViboxBeats",g:0,a:0,m:0,pos:"M"},{psn:"Beica97",g:0,a:0,m:0,pos:"F"},{psn:"Maneel444",g:0,a:0,m:0,pos:"D"},{psn:"Habutrers",g:0,a:0,m:0,pos:"F"},{psn:"alice_farias09",g:0,a:0,m:0,pos:"M"},{psn:"Panka1791",g:0,a:0,m:0,pos:"M"}],
    fora:[{psn:"B_I_E_L_27",g:0,a:0,m:0,pos:"M"},{psn:"Rock_Callboaa",g:0,a:1,m:0,pos:"M"},{psn:"ghFelipegh",g:1,a:0,m:0,pos:"F"},{psn:"iTz_iRaFFaTx",g:0,a:0,m:0,pos:"F"},{psn:"BR_BRANQUINHO77",g:0,a:0,m:0,pos:"D"},{psn:"MagoSeven",g:1,a:0,m:0,pos:"F"},{psn:"Failli89",g:0,a:1,m:1,pos:"D"},{psn:"gb21_ffc",g:0,a:0,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"FURIACG", fora:"ASCENCION FC", gc:3, gf:0, hora:"2026-12-02T21:58",
   stats:{
    casa:[{psn:"DuduSR04C",g:0,a:0,m:0,pos:"D"},{psn:"PEGUEISUATIA_OFF",g:0,a:1,m:0,pos:"M"},{psn:"cauanpro20",g:0,a:0,m:0,pos:"M"},{psn:"Mito_L2_sola",g:2,a:1,m:1,pos:"F"},{psn:"KL_CRVG7",g:0,a:0,m:0,pos:"D"},{psn:"knsrj",g:0,a:0,m:0,pos:"M"},{psn:"jordida33",g:0,a:0,m:0,pos:"D"},{psn:"FoxDyballa",g:0,a:0,m:0,pos:"M"},{psn:"bielzzin7x3164",g:1,a:0,m:0,pos:"F"},{psn:"Marzinroth12",g:0,a:0,m:0,pos:"G",def:2,gs:0},{psn:"deivyd_dvd",g:0,a:1,m:0,pos:"M"}],
    fora:[{psn:"B_I_E_L_27",g:0,a:0,m:0,pos:"M"},{psn:"Rock_Callboaa",g:0,a:0,m:0,pos:"M"},{psn:"ghFelipegh",g:0,a:0,m:0,pos:"F"},{psn:"iTz_iRaFFaTx",g:0,a:0,m:0,pos:"F"},{psn:"BR_BRANQUINHO77",g:0,a:0,m:0,pos:"D"},{psn:"MagoSeven",g:0,a:0,m:0,pos:"F"},{psn:"Failli89",g:0,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"FURIACG", fora:"Matrix FC", gc:1, gf:2, hora:"2026-12-04T22:21",
   stats:{
    casa:[{psn:"JoaoAmoeba39",g:0,a:0,m:0,pos:"M"},{psn:"PEGUEISUATIA_OFF",g:0,a:0,m:0,pos:"M"},{psn:"manjubiinha17",g:0,a:0,m:0,pos:"D"},{psn:"knsrj",g:0,a:0,m:0,pos:"D"},{psn:"Pvcrvg22",g:0,a:1,m:0,pos:"M"},{psn:"bielzzin7x3164",g:1,a:0,m:0,pos:"F"},{psn:"Marzinroth12",g:0,a:0,m:0,pos:"D"},{psn:"matheusdark545",g:0,a:0,m:0,pos:"F"},{psn:"yKevinn10",g:0,a:0,m:0,pos:"M"},{psn:"xandyborges2014",g:0,a:0,m:0,pos:"G",def:4,gs:2},{psn:"deivyd_dvd",g:0,a:0,m:0,pos:"M"}],
    fora:[{psn:"jvictor1254",g:0,a:0,m:0,pos:"M"},{psn:"LHAndrade10",g:0,a:1,m:1,pos:"M"},{psn:"rodrigobqueiroz",g:0,a:0,m:0,pos:"M"},{psn:"Pedrim_el_mago",g:2,a:1,m:0,pos:"F"},{psn:"KALLEN_COUTINHO",g:0,a:0,m:0,pos:"F"},{psn:"The_White-DDD011",g:0,a:0,m:0,pos:"D"},{psn:"King_Arthur_atbs",g:0,a:0,m:0,pos:"M"},{psn:"dtb_mvp",g:0,a:0,m:0,pos:"D"},{psn:"pipovini",g:0,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"ASCENCION FC", fora:"Matrix FC", gc:0, gf:5, hora:"2026-12-07T22:11",
   stats:{
    casa:[{psn:"Rock_Callboaa",g:0,a:0,m:0,pos:"M"},{psn:"BR_BRANQUINHO77",g:0,a:0,m:0,pos:"D"},{psn:"RafaelFactum10",g:0,a:0,m:0,pos:"M"},{psn:"MagoSeven",g:0,a:0,m:0,pos:"F"},{psn:"AraujoRei11",g:0,a:0,m:0,pos:"F"},{psn:"Failli89",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"jvictor1254",g:0,a:0,m:0,pos:"M"},{psn:"Dottizao",g:0,a:0,m:0,pos:"D"},{psn:"rodrigobqueiroz",g:0,a:0,m:0,pos:"M"},{psn:"ph_g97",g:1,a:0,m:0,pos:"F"},{psn:"bombasportmix",g:0,a:0,m:0,pos:"D"},{psn:"Pedrim_el_mago",g:3,a:1,m:0,pos:"F"},{psn:"The_White-DDD011",g:0,a:1,m:1,pos:"M"},{psn:"King_Arthur_atbs",g:0,a:3,m:0,pos:"M"},{psn:"dtb_mvp",g:0,a:0,m:0,pos:"D"},{psn:"smokefxz",g:1,a:0,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"Giuseppe Camole", fora:"Club União", gc:1, gf:0, hora:"2026-12-10T22:08",
   stats:{
    casa:[{psn:"rafaelcds-",g:1,a:0,m:0,pos:"F"},{psn:"Vinirobis",g:0,a:0,m:0,pos:"F"},{psn:"NetoSport8708",g:0,a:0,m:0,pos:"G",def:1,gs:0},{psn:"jotaGIGA",g:0,a:0,m:0,pos:"M"},{psn:"bbtoken",g:0,a:0,m:0,pos:"D"},{psn:"Godoyy41",g:0,a:0,m:0,pos:"M"},{psn:"matheuschavao3",g:0,a:0,m:0,pos:"M"},{psn:"Cabo_Santos-",g:0,a:0,m:0,pos:"M"},{psn:"FabricioNeutroo",g:0,a:0,m:0,pos:"M"}],
    fora:[{psn:"DaSilva019",g:0,a:0,m:0,pos:"F"},{psn:"CABOCLO DOI",g:0,a:0,m:0,pos:"M"},{psn:"van-_-wilker",g:0,a:0,m:0,pos:"M"},{psn:"Enthsz",g:0,a:0,m:0,pos:"D"},{psn:"banzin_VH",g:0,a:0,m:0,pos:"M"},{psn:"CarlsEd12",g:0,a:0,m:0,pos:"G",def:3,gs:1},{psn:"NielyMorales",g:0,a:0,m:0,pos:"F"},{psn:"Renildo_santos",g:0,a:0,m:0,pos:"M"},{psn:"Wallasmorais94",g:0,a:0,m:0,pos:"D"},{psn:"Dnzin2003",g:0,a:0,m:0,pos:"D"},{psn:"Vitinhx77",g:0,a:0,m:1,pos:"M"}]}},
  {fase:"grupos", casa:"Giuseppe Camole", fora:"FURIACG", gc:3, gf:1, hora:"2026-12-10T23:35",
   stats:{
    casa:[{psn:"rafaelcds-",g:1,a:0,m:0,pos:"F"},{psn:"Vinirobis",g:0,a:0,m:0,pos:"F"},{psn:"NetoSport8708",g:0,a:0,m:0,pos:"G",def:2,gs:1},{psn:"jotaGIGA",g:0,a:0,m:0,pos:"M"},{psn:"bbtoken",g:0,a:2,m:0,pos:"D"},{psn:"Godoyy41",g:0,a:0,m:0,pos:"M"},{psn:"shamandoban",g:0,a:0,m:0,pos:"D"},{psn:"matheuschavao3",g:0,a:0,m:0,pos:"M"},{psn:"Cabo_Santos-",g:0,a:1,m:1,pos:"M"},{psn:"FabricioNeutroo",g:1,a:0,m:0,pos:"M"}],
    fora:[{psn:"JoaoAmoeba39",g:0,a:0,m:0,pos:"M"},{psn:"PEGUEISUATIA_OFF",g:0,a:0,m:0,pos:"M"},{psn:"Mito_L2_sola",g:0,a:0,m:0,pos:"F"},{psn:"lgbzitol",g:0,a:0,m:0,pos:"M"},{psn:"KL_CRVG7",g:0,a:0,m:0,pos:"D"},{psn:"knsrj",g:0,a:0,m:0,pos:"M"},{psn:"Pvcrvg22",g:0,a:0,m:0,pos:"M"},{psn:"bielzzin7x3164",g:0,a:0,m:0,pos:"F"},{psn:"Marzinroth12",g:0,a:0,m:0,pos:"D"},{psn:"ticozin7",g:0,a:0,m:0,pos:"D"},{psn:"xandyborges2014",g:0,a:0,m:0,pos:"G",def:2,gs:3}]}},
  {fase:"grupos", casa:"Morpheus FC", fora:"Matrix FC", gc:0, gf:5, hora:"2026-12-11T22:49",
   stats:{
    casa:[{psn:"Beica97",g:0,a:0,m:0,pos:"F"},{psn:"Diegomengo0313",g:0,a:0,m:0,pos:"M"},{psn:"Lula_Garcia90",g:0,a:0,m:0,pos:"M"},{psn:"Habutrers",g:0,a:0,m:0,pos:"F"},{psn:"alice_farias09",g:0,a:0,m:0,pos:"M"},{psn:"TheAGuitO",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"LHAndrade10",g:0,a:0,m:1,pos:"M"},{psn:"rodrigobqueiroz",g:0,a:0,m:0,pos:"M"},{psn:"bombasportmix",g:0,a:0,m:0,pos:"D"},{psn:"Pedrim_el_mago",g:2,a:1,m:0,pos:"F"},{psn:"The_White-DDD011",g:2,a:1,m:0,pos:"F"},{psn:"King_Arthur_atbs",g:1,a:1,m:0,pos:"M"},{psn:"dtb_mvp",g:0,a:0,m:0,pos:"D"},{psn:"z Alemao 16",g:0,a:0,m:0,pos:"M"},{psn:"pipovini",g:0,a:1,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"FURIACG", fora:"Club União", gc:0, gf:1, hora:"2026-12-14T21:33",
   stats:{
    casa:[{psn:"Weezsy_",g:0,a:0,m:0,pos:"M"},{psn:"DuduSR04C",g:0,a:0,m:0,pos:"D"},{psn:"PEGUEISUATIA_OFF",g:0,a:0,m:0,pos:"M"},{psn:"luiz_fenomeno10",g:0,a:0,m:0,pos:"D"},{psn:"yGajo",g:0,a:0,m:0,pos:"F"},{psn:"Mito_L2_sola",g:0,a:0,m:0,pos:"F"},{psn:"lgbzitol",g:0,a:0,m:0,pos:"M"},{psn:"PH_ama_labubu",g:0,a:0,m:0,pos:"M"},{psn:"KL_CRVG7",g:0,a:0,m:0,pos:"D"},{psn:"knsrj",g:0,a:0,m:0,pos:"M"},{psn:"Marzinroth12",g:0,a:0,m:0,pos:"G",def:6,gs:1}],
    fora:[{psn:"DaSilva019",g:1,a:0,m:0,pos:"F"},{psn:"EVARISTO 420",g:0,a:0,m:0,pos:"F"},{psn:"NegoDanielBR",g:0,a:0,m:0,pos:"D"},{psn:"FabioKadabra",g:0,a:0,m:0,pos:"M"},{psn:"van-_-wilker",g:0,a:0,m:0,pos:"M"},{psn:"Renildo_santos",g:0,a:0,m:0,pos:"M"},{psn:"Wallasmorais94",g:0,a:0,m:0,pos:"D"},{psn:"Dnzin2003",g:0,a:0,m:0,pos:"G",def:6,gs:0},{psn:"Moises_lacerdaaa",g:0,a:0,m:0,pos:"D"},{psn:"Vitinhx77",g:0,a:0,m:1,pos:"M"}]}},
  {fase:"grupos", casa:"Club União", fora:"Morpheus FC", gc:4, gf:1, hora:"2026-12-14T22:06",
   stats:{
    casa:[{psn:"DaSilva019",g:4,a:0,m:0,pos:"F"},{psn:"EVARISTO 420",g:0,a:2,m:0,pos:"F"},{psn:"NegoDanielBR",g:0,a:0,m:0,pos:"D"},{psn:"FabioKadabra",g:0,a:0,m:0,pos:"M"},{psn:"van-_-wilker",g:0,a:2,m:0,pos:"M"},{psn:"Renildo_santos",g:0,a:0,m:0,pos:"M"},{psn:"Wallasmorais94",g:0,a:0,m:0,pos:"D"},{psn:"Dnzin2003",g:0,a:0,m:0,pos:"G",def:3,gs:1},{psn:"Moises_lacerdaaa",g:0,a:0,m:0,pos:"D"},{psn:"Vitinhx77",g:0,a:0,m:1,pos:"M"}],
    fora:[{psn:"ViboxBeats",g:0,a:0,m:0,pos:"M"},{psn:"-GuuhM1T0",g:0,a:0,m:0,pos:"D"},{psn:"Gremista l7l",g:1,a:0,m:0,pos:"F"},{psn:"Habutrers",g:0,a:1,m:0,pos:"M"},{psn:"alice_farias09",g:0,a:0,m:0,pos:"M"},{psn:"TheAGuitO",g:0,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"ASCENCION FC", fora:"Giuseppe Camole", gc:0, gf:3, hora:"2026-12-14T22:15",
   stats:{
    casa:[{psn:"Mp_resende",g:0,a:0,m:0,pos:"D"},{psn:"B_I_E_L_27",g:0,a:0,m:0,pos:"M"},{psn:"Rock_Callboaa",g:0,a:0,m:0,pos:"M"},{psn:"ghFelipegh",g:0,a:0,m:0,pos:"M"},{psn:"LEOZAOJR07",g:0,a:0,m:0,pos:"D"},{psn:"MagoSeven",g:0,a:0,m:0,pos:"F"},{psn:"AraujoRei11",g:0,a:0,m:0,pos:"F"},{psn:"Failli89",g:0,a:0,m:0,pos:"M"},{psn:"tjbre_77",g:0,a:0,m:0,pos:"D"},{psn:"Guiduplin",g:0,a:0,m:0,pos:"M"}],
    fora:[{psn:"rafaelcds-",g:3,a:0,m:1,pos:"F"},{psn:"Vinirobis",g:0,a:1,m:0,pos:"F"},{psn:"NetoSport8708",g:0,a:0,m:0,pos:"G",def:0,gs:0},{psn:"jotaGIGA",g:0,a:0,m:0,pos:"M"},{psn:"bbtoken",g:0,a:0,m:0,pos:"D"},{psn:"Godoyy41",g:0,a:1,m:0,pos:"M"},{psn:"shamandoban",g:0,a:0,m:0,pos:"D"},{psn:"matheuschavao3",g:0,a:1,m:0,pos:"M"},{psn:"botelho_gabriel2",g:0,a:0,m:0,pos:"M"},{psn:"Cabo_Santos-",g:0,a:0,m:0,pos:"D"},{psn:"FabricioNeutroo",g:0,a:0,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"Matrix FC", fora:"FURIACG", gc:1, gf:0, hora:"2026-12-14T22:31",
   stats:{
    casa:[{psn:"LHAndrade10",g:0,a:0,m:0,pos:"M"},{psn:"rodrigobqueiroz",g:0,a:0,m:0,pos:"M"},{psn:"ph_g97",g:0,a:0,m:0,pos:"F"},{psn:"bombasportmix",g:0,a:0,m:0,pos:"D"},{psn:"Pedrim_el_mago",g:0,a:0,m:0,pos:"F"},{psn:"The_White-DDD011",g:0,a:0,m:0,pos:"M"},{psn:"King_Arthur_atbs",g:1,a:0,m:1,pos:"M"},{psn:"dtb_mvp",g:0,a:0,m:0,pos:"D"},{psn:"smokefxz",g:0,a:0,m:0,pos:"M"},{psn:"pipovini",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"DuduSR04C",g:0,a:0,m:0,pos:"D"},{psn:"PEGUEISUATIA_OFF",g:0,a:0,m:0,pos:"M"},{psn:"luiz_fenomeno10",g:0,a:0,m:0,pos:"D"},{psn:"Mito_L2_sola",g:0,a:0,m:0,pos:"F"},{psn:"lgbzitol",g:0,a:0,m:0,pos:"M"},{psn:"KL_CRVG7",g:0,a:0,m:0,pos:"D"},{psn:"knsrj",g:0,a:0,m:0,pos:"M"},{psn:"Allztz",g:0,a:0,m:0,pos:"M"},{psn:"Pvcrvg22",g:0,a:0,m:0,pos:"M"},{psn:"Marzinroth12",g:0,a:0,m:0,pos:"G",def:3,gs:1},{psn:"nash-macaco",g:0,a:0,m:0,pos:"F"}]}},
  {fase:"grupos", casa:"Giuseppe Camole", fora:"Morpheus FC", gc:3, gf:0, hora:"2026-12-14T22:39",
   stats:{
    casa:[{psn:"rafaelcds-",g:1,a:0,m:0,pos:"F"},{psn:"Vinirobis",g:0,a:1,m:0,pos:"F"},{psn:"NetoSport8708",g:0,a:0,m:0,pos:"G",def:3,gs:0},{psn:"jotaGIGA",g:0,a:0,m:0,pos:"M"},{psn:"bbtoken",g:0,a:0,m:0,pos:"D"},{psn:"Godoyy41",g:1,a:1,m:1,pos:"M"},{psn:"shamandoban",g:0,a:0,m:0,pos:"D"},{psn:"matheuschavao3",g:0,a:0,m:0,pos:"M"},{psn:"botelho_gabriel2",g:0,a:0,m:0,pos:"M"},{psn:"Cabo_Santos-",g:0,a:0,m:0,pos:"D"},{psn:"FabricioNeutroo",g:1,a:0,m:0,pos:"M"}],
    fora:[{psn:"ViboxBeats",g:0,a:0,m:0,pos:"M"},{psn:"-GuuhM1T0",g:0,a:0,m:0,pos:"D"},{psn:"Gremista l7l",g:0,a:0,m:0,pos:"F"},{psn:"Habutrers",g:0,a:0,m:0,pos:"M"},{psn:"alice_farias09",g:0,a:0,m:0,pos:"M"},{psn:"Landao_da_massa",g:0,a:0,m:0,pos:"M"},{psn:"TheAGuitO",g:0,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"Matrix FC", fora:"ASCENCION FC", gc:5, gf:0, hora:"2026-12-14T22:53",
   stats:{
    casa:[{psn:"LHAndrade10",g:0,a:1,m:0,pos:"M"},{psn:"rodrigobqueiroz",g:0,a:0,m:0,pos:"M"},{psn:"ph_g97",g:3,a:0,m:0,pos:"F"},{psn:"bombasportmix",g:0,a:0,m:0,pos:"D"},{psn:"Pedrim_el_mago",g:1,a:0,m:0,pos:"F"},{psn:"The_White-DDD011",g:0,a:2,m:1,pos:"M"},{psn:"King_Arthur_atbs",g:1,a:0,m:0,pos:"M"},{psn:"dtb_mvp",g:0,a:0,m:0,pos:"D"},{psn:"smokefxz",g:0,a:0,m:0,pos:"M"},{psn:"pipovini",g:0,a:0,m:0,pos:"D"}],
    fora:[{psn:"Mp_resende",g:0,a:0,m:0,pos:"D"},{psn:"B_I_E_L_27",g:0,a:0,m:0,pos:"M"},{psn:"Rock_Callboaa",g:0,a:0,m:0,pos:"M"},{psn:"ghFelipegh",g:0,a:0,m:0,pos:"M"},{psn:"pedrobarreto21",g:0,a:0,m:0,pos:"G",def:9,gs:5},{psn:"MagoSeven",g:0,a:0,m:0,pos:"F"},{psn:"AraujoRei11",g:0,a:0,m:0,pos:"F"},{psn:"Failli89",g:0,a:0,m:0,pos:"M"},{psn:"tjbre_77",g:0,a:0,m:0,pos:"D"},{psn:"Guiduplin",g:0,a:0,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"Giuseppe Camole", fora:"Matrix FC", gc:3, gf:0, hora:"2026-12-14T23:19",
   stats:{
    casa:[{psn:"rafaelcds-",g:1,a:1,m:0,pos:"F"},{psn:"Vinirobis",g:0,a:1,m:0,pos:"F"},{psn:"NetoSport8708",g:0,a:0,m:0,pos:"G",def:1,gs:0},{psn:"jotaGIGA",g:0,a:0,m:1,pos:"M"},{psn:"bbtoken",g:0,a:0,m:0,pos:"D"},{psn:"Godoyy41",g:0,a:0,m:0,pos:"M"},{psn:"shamandoban",g:0,a:0,m:0,pos:"D"},{psn:"matheuschavao3",g:0,a:0,m:0,pos:"M"},{psn:"botelho_gabriel2",g:0,a:0,m:0,pos:"M"},{psn:"Cabo_Santos-",g:0,a:0,m:0,pos:"D"},{psn:"FabricioNeutroo",g:2,a:0,m:0,pos:"M"}],
    fora:[{psn:"LHAndrade10",g:0,a:0,m:0,pos:"M"},{psn:"rodrigobqueiroz",g:0,a:0,m:0,pos:"M"},{psn:"ph_g97",g:0,a:0,m:0,pos:"F"},{psn:"bombasportmix",g:0,a:0,m:0,pos:"D"},{psn:"Pedrim_el_mago",g:0,a:0,m:0,pos:"F"},{psn:"The_White-DDD011",g:0,a:0,m:0,pos:"M"},{psn:"King_Arthur_atbs",g:0,a:0,m:0,pos:"M"},{psn:"dtb_mvp",g:0,a:0,m:0,pos:"D"},{psn:"smokefxz",g:0,a:0,m:0,pos:"M"},{psn:"pipovini",g:0,a:0,m:0,pos:"D"}]}},
  {fase:"grupos", casa:"FURIACG", fora:"Giuseppe Camole", gc:1, gf:2, hora:"2026-12-17T22:15",
   stats:{
    casa:[{psn:"ZamboniFBK",g:0,a:0,m:0,pos:"M"},{psn:"PEGUEISUATIA_OFF",g:0,a:0,m:0,pos:"M"},{psn:"luiz_fenomeno10",g:0,a:0,m:0,pos:"D"},{psn:"Mito_L2_sola",g:1,a:0,m:0,pos:"F"},{psn:"mcjoao_p9",g:0,a:0,m:0,pos:"F"},{psn:"PH_ama_labubu",g:0,a:0,m:0,pos:"M"},{psn:"MCY_GH",g:0,a:0,m:0,pos:"M"},{psn:"KL_CRVG7",g:0,a:0,m:0,pos:"D"},{psn:"knsrj",g:0,a:0,m:0,pos:"M"},{psn:"Marzinroth12",g:0,a:0,m:0,pos:"D"},{psn:"xandyborges2014",g:0,a:0,m:0,pos:"G",def:2,gs:2}],
    fora:[{psn:"rafaelcds-",g:1,a:0,m:0,pos:"F"},{psn:"jotaGIGA",g:0,a:0,m:0,pos:"M"},{psn:"ITZXX_ARTHUR157",g:0,a:0,m:0,pos:"M"},{psn:"bbtoken",g:0,a:0,m:0,pos:"D"},{psn:"Godoyy41",g:0,a:1,m:1,pos:"M"},{psn:"matheuschavao3",g:1,a:0,m:0,pos:"F"},{psn:"botelho_gabriel2",g:0,a:0,m:0,pos:"M"}]}},
  {fase:"grupos", casa:"Club União", fora:"Giuseppe Camole", gc:3, gf:0, hora:"2026-12-17T22:56",
   stats:{
    casa:[{psn:"EVARISTO 420",g:0,a:0,m:0,pos:"F"},{psn:"NegoDanielBR",g:0,a:0,m:0,pos:"D"},{psn:"FabioKadabra",g:0,a:0,m:0,pos:"M"},{psn:"van-_-wilker",g:0,a:0,m:0,pos:"M"},{psn:"Enthsz",g:0,a:0,m:0,pos:"D"},{psn:"JandsonDias",g:2,a:0,m:1,pos:"M"},{psn:"Renildo_santos",g:0,a:1,m:0,pos:"M"},{psn:"Dnzin2003",g:0,a:0,m:0,pos:"G",def:0,gs:0},{psn:"Moises_lacerdaaa",g:0,a:0,m:0,pos:"D"},{psn:"FLINTONT_BR222",g:0,a:0,m:0,pos:"F"},{psn:"Vitinhx77",g:0,a:0,m:0,pos:"M"}],
    fora:[{psn:"rafaelcds-",g:0,a:0,m:0,pos:"F"},{psn:"jotaGIGA",g:0,a:0,m:0,pos:"M"},{psn:"ITZXX_ARTHUR157",g:0,a:0,m:0,pos:"M"},{psn:"bbtoken",g:0,a:0,m:0,pos:"D"},{psn:"Godoyy41",g:0,a:0,m:0,pos:"M"},{psn:"matheuschavao3",g:0,a:0,m:0,pos:"F"},{psn:"botelho_gabriel2",g:0,a:0,m:0,pos:"M"}]}}
];

/* Clubes que desistiram do campeonato de pontos corridos (Brasileirão): aparece "(WO)" em verde ao lado do nome nos confrontos. Use o nome como está no painel. */
const campeonatoWO = ["Falsos Cubatão", "TSIIX ESPORTS", "DESPORTIVO EC", "FerroVelho", "Manja Chester", "União XI"];

/* Escudos originais dos clubes (arquivos em assets/escudos/, 320 x 320). Use o nome do time como está no painel.
   Time que não está nesta lista continua com o escudo de iniciais. */
const campeonatoEscudos = {
  "Morpheus FC": "morpheus-fc.jpg",
  "Club União": "club-uniao.jpg",
  "DESPORTIVO EC": "desportivo-ec.jpg",
  "FerroVelho": "ferrovelho.jpg",
  "FURIACG": "furiacg.jpg",
  "Giuseppe Camole": "giuseppe-camole.jpg",
  "Manja Chester": "manja-chester.jpg",
  "Matrix FC": "matrix-fc.jpg",
  "TSIIX ESPORTS": "tsiix-esports.jpg"
};

/* Fotos de fundo padrão do campeonato (arquivos em assets/bg/). Valem para qualquer campeonato; o que você preencher no painel (aba Campeonato > Fotos de fundo) tem prioridade. */
const campeonatoFotos = { hero: "camp-hero.jpg", grupos: "camp-grupos.jpg", matamata: "camp-matamata.jpg" };
