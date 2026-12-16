/* ==========================================================
   CONFIGURAÇÃO — é o ÚNICO arquivo que você precisa editar.
   ========================================================== */
window.CONFIG = {

  // Nome que aparece na tela inicial (o aniversariante ainda pode editar na hora)
  nome: "Plusinho",

  // Código de Riot Points (RP) que será revelado no baú
  codigoRP: "Peça a tropa",

  textos: {
    intro: "Pra pegar seu presentinho vai ter que relembrar 4 coisas seu safado",
    vitoriaTitulo: "Vamooooo",
    vitoria: "Pegai tua droga vai",
    mensagemFinal: "Agora é só tacar la no LoL. Feliz aniversário!, Maldito",
    botaoProxima: "Próxima Pergunta",
    botaoUltima: "Finalizar"
  },

  // Mensagens genéricas (usadas quando a pergunta não tem mensagem própria). Sorteadas.
  acertos: [
    "Boa! Memória de elefante, hein?",
    "Acertou! Já pode se achar o Challenger das lembranças.",
    "Isso aí! First blood!",
    "Certeira. Nem precisou de ping."
  ],
  erros: [
    "Errou! Foi lag ou você esqueceu mesmo?",
    "Resposta errada. Deu AFK no cérebro, tenta de novo!",
    "Nope! Isso foi pior que ficar sem mana no meio da luta.",
    "Quase... mentira, nem chegou perto. Tenta outra!"
  ],

  /* ----------------------------------------------------------
     AS 4 PERGUNTAS
       pergunta     -> o texto da pergunta
       alternativas -> sempre 4 opções
       correta      -> posição da resposta certa: 0 = 1ª, 1 = 2ª, 2 = 3ª, 3 = 4ª
       acerto/erro  -> (opcional) mensagem própria; se apagar, usa as genéricas acima
     ---------------------------------------------------------- */
  perguntas: [
    {
      pergunta: "Qual foi o primeiro jogo que todo mundo jogou junto?",
      alternativas: ["Valorant", "League of Legends", "Brawlhalla", "Terraria"],
      correta: 3,
      acerto: "Sempre Terraria, pena que roubava né",
      erro: "Não foi não ein"
    },
    {
      pergunta: "O que foi o Bhop Silencioso?",
      alternativas: ["Um Bhop no shift", "Plus Noclipando", "Plus Cavalando", "Não Aconteceu"],
      correta: 1,
      acerto: "Safado Maldito, atravessando o mapa no 00 é foda",
      erro: "Vem fz bhop em mim S2"
    },
    {
      pergunta: 'Quem jogava """"bem"""" no Bedwars?',
      alternativas: ["Death", "Sad", "Plus", "Ako"],
      correta: 2,
      acerto: "É né comprando programinha até eu",
      erro: "Sempre, ele mesmo"
    },
    {
      pergunta: "Quem ganhou no mini torneio de Braw?",
      alternativas: ["Death", "Sad", "Plus", "TK"],
      correta: 0,
      acerto: "É eu também não lembrava disso",
      erro: "Buxinha ein"
    }
  ]
};
