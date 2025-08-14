export type Option = {
  text: string;
  score: number;
};

export type Question = {
  text: string;
  options: Option[];
  category: 'prayer' | 'relationship' | 'combat' | 'devotion' | 'growth';
};

export type Stage = {
  name: string;
  questions: Question[];
};

export type Profile = {
  name: 'Guerreiro da Luz' | 'Peregrino da Fé' | 'Buscador Espiritual' | 'Coração em Despertar';
  description: string;
  minScore: number;
  maxScore: number;
};

export const quizData: Stage[] = [
  {
    name: 'Jornada Espiritual',
    questions: [
      { text: "Qual é o seu maior desejo espiritual neste momento?", options: [{ text: "Paz interior e clareza sobre minha missão", score: 3 }, { text: "Força para superar desafios e tentações", score: 4 }, { text: "Maior intimidade com Deus e crescimento na fé", score: 4 }, { text: "Libertação de medos, ansiedades e maus hábitos", score: 2 }], category: "growth" },
      { text: "Com que frequência você reza ou medita?", options: [{ text: "Diariamente, é uma prioridade", score: 4 }, { text: "Algumas vezes por semana", score: 3 }, { text: "Ocasionalmente, quando sinto necessidade", score: 2 }, { text: "Raramente ou nunca", score: 1 }], category: "prayer" },
      { text: "Você já participou de alguma Quaresma de forma comprometida?", options: [{ text: "Sim, todos os anos com jejum, oração e caridade", score: 4 }, { text: "Já participei algumas vezes, mas sem muita profundidade", score: 3 }, { text: "Tentei, mas não consegui ir até o fim", score: 2 }, { text: "Não, esta seria minha primeira vez", score: 1 }], category: "devotion" },
      { text: "Diante de uma decisão difícil, seu primeiro instinto é consultar a vontade de Deus?", options: [{ text: "Sempre", score: 4 }, { text: "Frequentemente", score: 3 }, { text: "Às vezes", score: 2 }, { text: "Raramente", score: 1 }], category: "relationship" },
      { text: "Qual promessa você gostaria de fazer a si mesmo(a) nestes 40 dias?", options: [{ text: "Ser mais disciplinado(a) na oração e leitura espiritual", score: 4 }, { text: "Praticar o perdão e a paciência com os outros", score: 3 }, { text: "Fazer um sacrifício concreto (jejum de algo que gosto muito)", score: 4 }, { text: "Apenas tentar estar mais consciente da presença de Deus", score: 2 }], category: "growth" },
      { text: "O que mais te impede de manter uma vida espiritual constante?", options: [{ text: "Falta de tempo e excesso de tarefas", score: 2 }, { text: "Preguiça e falta de disciplina", score: 1 }, { text: "Dúvidas e falta de fé", score: 3 }, { text: "Desânimo por não ver resultados imediatos", score: 3 }], category: "combat" },
      { text: "Como você lida com as tentações para pecar?", options: [{ text: "Recorro à oração e resisto ativamente", score: 4 }, { text: "Eu luto, mas geralmente as supero", score: 3 }, { text: "Muitas vezes cedo, mas me sinto culpado depois", score: 2 }, { text: "Não resisto ativamente", score: 1 }], category: "combat" },
      { text: "Você acredita que o Arcanjo Miguel pode ajudar em momentos de luta espiritual?", options: [{ text: "Sim, e peço sua ajuda com frequência", score: 4 }, { text: "Sim, acredito em seu poder e proteção", score: 3 }, { text: "Tenho dúvidas, mas estou aberto(a) a acreditar", score: 2 }, { text: "Não conheço muito sobre ele", score: 1 }], category: "combat" },
      { text: "Qual dessas virtudes você mais deseja cultivar na Quaresma?", options: [{ text: "Coragem para enfrentar meus medos", score: 4 }, { text: "Fé inabalável nas promessas de Deus", score: 4 }, { text: "Paz interior em meio às tempestades", score: 3 }, { text: "Perseverança para não desistir no meio do caminho", score: 3 }], category: "growth" },
      { text: "Você está ciente da realidade da batalha espiritual?", options: [{ text: "Sim, e eu participo ativamente dela através da oração", score: 4 }, { text: "Sim, estou ciente disso", score: 3 }, { text: "Não tenho certeza do que isso significa", score: 2 }, { text: "Não, eu não acredito nisso", score: 1 }], category: "combat" },
      { text: "Você usa sacramentais (água benta, terço, escapulário) para proteção espiritual?", options: [{ text: "Sim, regularmente e com fé", score: 4 }, { text: "Às vezes", score: 3 }, { text: "Raramente", score: 2 }, { text: "Nunca", score: 1 }], category: "devotion" },
      { text: "Qual graça você mais deseja alcançar ao final da Quaresma?", options: [{ text: "Um coração mais puro e alinhado com Deus", score: 4 }, { text: "A libertação de um vício ou mau hábito", score: 3 }, { text: "A cura de feridas emocionais ou espirituais", score: 3 }, { text: "Um milagre ou uma graça específica que pedi", score: 2 }], category: "prayer" },
      { text: "Você acredita que tem uma missão ou vocação específica de Deus?", options: [{ text: "Sim, e estou tentando vivê-la ativamente", score: 4 }, { text: "Acho que sim, mas ainda estou discernindo", score: 3 }, { text: "Não tenho certeza", score: 2 }, { text: "Não, eu não penso nesses termos", score: 1 }], category: "growth" },
      { text: "Você acredita que tem um Anjo da Guarda?", options: [{ text: "Sim, e rezo a ele diariamente", score: 4 }, { text: "Sim, mas muitas vezes me esqueço de rezar a ele", score: 3 }, { text: "Não tenho certeza", score: 2 }, { text: "Não, eu não acredito", score: 1 }], category: "devotion" },
      { text: "Como você responde às pequenas oportunidades diárias de fazer o bem?", options: [{ text: "Eu as procuro ativamente e ajo", score: 4 }, { text: "Eu ajo nelas se as percebo", score: 3 }, { text: "Muitas vezes as perco", score: 2 }, { text: "Não presto atenção a elas", score: 1 }], category: "growth" },
    ],
  },
];

export const profileData: Profile[] = [
  {
    name: 'Coração em Despertar',
    description: "Você está no início de uma jornada espiritual consciente. Seu coração está aberto ao amor de Deus, mas você ainda está descobrindo o caminho. Este é um tempo de crescimento suave, curiosidade e construção de hábitos fundamentais de fé.",
    minScore: 15,
    maxScore: 26,
  },
  {
    name: 'Buscador Espiritual',
    description: "Você tem uma fé fundamental, mas está buscando ativamente um conhecimento mais profundo e uma prática mais consistente. Você está fazendo perguntas importantes e procurando maneiras de integrar sua fé mais plenamente em sua vida. Sua jornada é marcada por um desejo de entender.",
    minScore: 27,
    maxScore: 38,
  },
  {
    name: 'Peregrino da Fé',
    description: "Você tem uma vida espiritual estabelecida e uma rotina de oração consistente. Sua jornada é de perseverança e aprofundamento de seu relacionamento com Deus. Você entende a importância da devoção e está se esforçando para viver uma vida virtuosa, mesmo em meio a desafios.",
    minScore: 39,
    maxScore: 50,
  },
  {
    name: 'Guerreiro da Luz',
    description: "Sua fé é uma parte central de sua identidade. Você é disciplinado, corajoso e engajado no combate espiritual contra o mal. Você não apenas trabalha em sua própria santificação, mas também sente a responsabilidade de guiar e proteger os outros na fé.",
    minScore: 51,
    maxScore: 60,
  },
];
