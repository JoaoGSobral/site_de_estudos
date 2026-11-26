const videoApple = `${import.meta.env.BASE_URL}videos/apple.mp4`;
const videoBread = `${import.meta.env.BASE_URL}videos/bread.mp4`;
const videoMilk = `${import.meta.env.BASE_URL}videos/milk.mp4`;

export const licoes = [
  {
    id: "na-mesa",
    nivel: 1,
    titulo: "Na mesa",
    descricao: "Aprenda os nomes de alimentos e bebidas em inglês.",
    modo: "vocabulario",
    cartoes: [
      { id: "apple", titulo: "apple", traducao: "maçã", videoImagem: videoApple, audio: "" },
      { id: "bread", titulo: "bread", traducao: "pão", videoImagem: videoBread, audio: "" },
      { id: "milk", titulo: "milk", traducao: "leite", videoImagem: videoMilk, audio: "" },
    ],
    questoes: [
      {
        id: "identificar-apple",
        prompt: "Qual é a palavra em inglês para esta imagem?",
        alvo: "apple",
        revisao: "apple — maçã",
        opcoes: [
          { id: "apple", rotulo: "apple" },
          { id: "bread", rotulo: "bread" },
          { id: "milk", rotulo: "milk" },
        ],
        correta: "apple",
      },
      {
        id: "identificar-bread",
        prompt: "Qual é a palavra em inglês para esta imagem?",
        alvo: "bread",
        revisao: "bread — pão",
        opcoes: [
          { id: "apple", rotulo: "apple" },
          { id: "bread", rotulo: "bread" },
          { id: "milk", rotulo: "milk" },
        ],
        correta: "bread",
      },
      {
        id: "identificar-milk",
        prompt: "Qual é a palavra em inglês para esta imagem?",
        alvo: "milk",
        revisao: "milk — leite",
        opcoes: [
          { id: "apple", rotulo: "apple" },
          { id: "bread", rotulo: "bread" },
          { id: "milk", rotulo: "milk" },
        ],
        correta: "milk",
      },
    ],
  },
  {
    id: "fazendo-um-pedido",
    nivel: 2,
    titulo: "Fazendo um pedido",
    descricao: "Use frases curtas para pedir algo em inglês.",
    modo: "frases",
    idiomaOpcoes: "pt-BR",
    cartoes: [
      {
        id: "pedido-apple",
        titulo: "I’d like an apple, please.",
        traducao: "Eu gostaria de uma maçã, por favor.",
        videoImagem: videoApple,
        audio: "",
        sintese: true,
      },
      {
        id: "pedido-bread",
        titulo: "I’d like some bread, please.",
        traducao: "Eu gostaria de um pouco de pão, por favor.",
        videoImagem: videoBread,
        audio: "",
        sintese: true,
      },
      {
        id: "pedido-milk",
        titulo: "I’d like some milk, please.",
        traducao: "Eu gostaria de um pouco de leite, por favor.",
        videoImagem: videoMilk,
        audio: "",
        sintese: true,
      },
    ],
    questoes: [
      {
        id: "pedido-apple",
        frase: "I’d like an apple, please.",
        prompt: "Qual item a pessoa pediu?",
        revisao: "I’d like an apple, please. — uma maçã",
        opcoes: [
          { id: "apple", rotulo: "Maçã", videoImagem: videoApple, descricao: "maçã" },
          { id: "bread", rotulo: "Pão", videoImagem: videoBread, descricao: "pão" },
          { id: "milk", rotulo: "Leite", videoImagem: videoMilk, descricao: "leite" },
        ],
        correta: "apple",
      },
      {
        id: "pedido-bread",
        frase: "I’d like some bread, please.",
        prompt: "Qual item a pessoa pediu?",
        revisao: "I’d like some bread, please. — pão",
        opcoes: [
          { id: "apple", rotulo: "Maçã", videoImagem: videoApple, descricao: "maçã" },
          { id: "bread", rotulo: "Pão", videoImagem: videoBread, descricao: "pão" },
          { id: "milk", rotulo: "Leite", videoImagem: videoMilk, descricao: "leite" },
        ],
        correta: "bread",
      },
      {
        id: "pedido-milk",
        frase: "I’d like some milk, please.",
        prompt: "Qual item a pessoa pediu?",
        revisao: "I’d like some milk, please. — leite",
        opcoes: [
          { id: "apple", rotulo: "Maçã", videoImagem: videoApple, descricao: "maçã" },
          { id: "bread", rotulo: "Pão", videoImagem: videoBread, descricao: "pão" },
          { id: "milk", rotulo: "Leite", videoImagem: videoMilk, descricao: "leite" },
        ],
        correta: "milk",
      },
    ],
  },
  {
    id: "no-cafe",
    nivel: 3,
    titulo: "No café",
    descricao: "Acompanhe uma conversa entre cliente e atendente.",
    modo: "dialogo",
    video: "",
    legendas: "",
    dialogo: [
      { falante: "Atendente", fala: "Hello! What would you like to eat?", audio: "" },
      { falante: "Cliente", fala: "Some bread, please.", audio: "" },
      { falante: "Atendente", fala: "And what would you like to drink?", audio: "" },
      { falante: "Cliente", fala: "Some milk, please.", audio: "" },
    ],
    questoes: [
      {
        id: "comer",
        prompt: "O que o cliente pediu para comer?",
        revisao: "Some bread, please. — pão",
        opcoes: [
          { id: "apple", rotulo: "An apple", videoImagem: videoApple },
          { id: "bread", rotulo: "Some bread", videoImagem: videoBread },
          { id: "milk", rotulo: "Some milk", videoImagem: videoMilk },
        ],
        correta: "bread",
      },
      {
        id: "beber",
        prompt: "O que o cliente pediu para beber?",
        revisao: "Some milk, please. — leite",
        opcoes: [
          { id: "apple", rotulo: "An apple", videoImagem: videoApple },
          { id: "bread", rotulo: "Some bread", videoImagem: videoBread },
          { id: "milk", rotulo: "Some milk", videoImagem: videoMilk },
        ],
        correta: "milk",
      },
      {
        id: "educacao",
        prompt: "Qual expressão o cliente usou para fazer o pedido com educação?",
        revisao: "please — por favor",
        opcoes: [
          { id: "hello", rotulo: "Hello!" },
          { id: "and", rotulo: "And what would you like?" },
          { id: "please", rotulo: "Please." },
        ],
        correta: "please",
      },
    ],
  },
];

export const CHAVE_PROGRESSO = "ingles-do-dia-a-dia:progresso";
