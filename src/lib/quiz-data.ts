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
      { text: "Como você percebe o amor de Deus em sua vida diária?", options: [{ text: "Constantemente, em tudo", score: 4 }, { text: "Frequentemente, em momentos de paz", score: 3 }, { text: "Às vezes, quando eu procuro por ele", score: 2 }, { text: "Raramente ou nunca", score: 1 }], category: "relationship" },
      { text: "Quando você ora, qual é o seu foco principal?", options: [{ text: "Adoração e louvor", score: 4 }, { text: "Gratidão e ação de graças", score: 3 }, { text: "Pedir por minhas necessidades", score: 2 }, { text: "Tenho dificuldade para me concentrar", score: 1 }], category: "prayer" },
      { text: "Com que frequência você lê a Bíblia ou outros textos espirituais?", options: [{ text: "Diariamente", score: 4 }, { text: "Semanalmente", score: 3 }, { text: "Mensalmente", score: 2 }, { text: "Raramente", score: 1 }], category: "growth" },
      { text: "Diante de uma decisão difícil, seu primeiro instinto é consultar a vontade de Deus?", options: [{ text: "Sempre", score: 4 }, { text: "Frequentemente", score: 3 }, { text: "Às vezes", score: 2 }, { text: "Raramente", score: 1 }], category: "relationship" },
      { text: "Como você reage quando seus planos são frustrados ou alterados inesperadamente?", options: [{ text: "Tento aceitar como a vontade de Deus", score: 4 }, { text: "Fico frustrado, mas tento me adaptar", score: 3 }, { text: "Fico irritado e reclamo", score: 2 }, { text: "Sinto raiva e ressentimento", score: 1 }], category: "combat" },
      { text: "Quão disciplinado você é em suas práticas espirituais (oração, jejum, etc.)?", options: [{ text: "Muito disciplinado e consistente", score: 4 }, { text: "Razoavelmente disciplinado, mas eu falho", score: 3 }, { text: "Tenho boas intenções, mas falta consistência", score: 2 }, { text: "Não sou disciplinado", score: 1 }], category: "growth" },
      { text: "Como você lida com as tentações para pecar?", options: [{ text: "Recorro à oração e resisto ativamente", score: 4 }, { text: "Eu luto, mas geralmente as supero", score: 3 }, { text: "Muitas vezes cedo, mas me sinto culpado depois", score: 2 }, { text: "Não resisto ativamente", score: 1 }], category: "combat" },
      { text: "Diante de um desafio significativo na vida, qual é a sua primeira reação?", options: [{ text: "Orar por força e confiar em Deus", score: 4 }, { text: "Preocupar-se, mas depois orar", score: 3 }, { text: "Sentir-se sobrecarregado e ansioso", score: 2 }, { text: "Desesperar ou sentir-se sem esperança", score: 1 }], category: "combat" },
      { text: "Quão corajoso você é ao defender sua fé em público?", options: [{ text: "Muito corajoso, eu falo quando necessário", score: 4 }, { text: "Hesito, mas a defenderei", score: 3 }, { text: "Prefiro ficar em silêncio", score: 2 }, { text: "Eu escondo minha fé", score: 1 }], category: "combat" },
      { text: "Você está ciente da realidade da batalha espiritual?", options: [{ text: "Sim, e eu participo ativamente dela através da oração", score: 4 }, { text: "Sim, estou ciente disso", score: 3 }, { text: "Não tenho certeza do que isso significa", score: 2 }, { text: "Não, eu não acredito nisso", score: 1 }], category: "combat" },
      { text: "Você usa sacramentais (água benta, terço, escapulário) para proteção espiritual?", options: [{ text: "Sim, regularmente e com fé", score: 4 }, { text: "Às vezes", score: 3 }, { text: "Raramente", score: 2 }, { text: "Nunca", score: 1 }], category: "devotion" },
      { text: "Você reza por seu país, seus líderes e pelo mundo?", options: [{ text: "Sim, regularmente", score: 4 }, { text: "Às vezes", score: 3 }, { text: "Apenas durante grandes crises", score: 2 }, { text: "Não, eu não rezo", score: 1 }], category: "prayer" },
      { text: "Você acredita que tem uma missão ou vocação específica de Deus?", options: [{ text: "Sim, and estou tentando vivê-la ativamente", score: 4 }, { text: "Acho que sim, mas ainda estou discernindo", score: 3 }, { text: "Não tenho certeza", score: 2 }, { text: "Não, eu não penso nesses termos", score: 1 }], category: "growth" },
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
