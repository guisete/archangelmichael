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
  choir: string;
  feedback: {
    message: string;
    reflection: string;
  };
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
    name: 'Primeiro Coro: Serafins',
    choir: 'Serafins',
    feedback: {
      message: "Você completou o primeiro estágio!",
      reflection: "Os Serafins ardem com o amor de Deus. Reflita sobre como esse amor se manifesta em sua própria vida.",
    },
    questions: [
      { text: "Como você percebe o amor de Deus em sua vida diária?", options: [{ text: "Constantemente, em tudo", score: 4 }, { text: "Frequentemente, em momentos de paz", score: 3 }, { text: "Às vezes, quando eu procuro por ele", score: 2 }, { text: "Raramente ou nunca", score: 1 }], category: "relationship" },
      { text: "Com que frequência você faz orações espontâneas e de coração?", options: [{ text: "Várias vezes ao dia", score: 4 }, { text: "Uma vez ao dia", score: 3 }, { text: "Algumas vezes por semana", score: 2 }, { text: "Quase nunca", score: 1 }], category: "prayer" },
      { text: "Quando você ora, qual é o seu foco principal?", options: [{ text: "Adoração e louvor", score: 4 }, { text: "Gratidão e ação de graças", score: 3 }, { text: "Pedir por minhas necessidades", score: 2 }, { text: "Tenho dificuldade para me concentrar", score: 1 }], category: "prayer" },
      { text: "Quão conectado você se sente ao conceito de 'amor divino'?", options: [{ text: "Profundamente conectado", score: 4 }, { text: "Um pouco conectado", score: 3 }, { text: "Estou explorando essa conexão", score: 2 }, { text: "Desconectado", score: 1 }], category: "relationship" },
      { text: "Como você responde a momentos de profunda beleza na natureza ou na arte?", options: [{ text: "Eu os vejo como um reflexo de Deus", score: 4 }, { text: "Sinto um sentimento de admiração", score: 3 }, { text: "Eu os aprecio", score: 2 }, { text: "Não os noto muito", score: 1 }], category: "growth" },
    ],
  },
  {
    name: 'Segundo Coro: Querubins',
    choir: 'Querubins',
    feedback: {
      message: "Segundo estágio completo. Muito bem!",
      reflection: "Os Querubins contemplam a sabedoria divina. Como você busca entender o plano de Deus?",
    },
    questions: [
        { text: "Com que frequência você lê a Bíblia ou outros textos espirituais?", options: [{ text: "Diariamente", score: 4 }, { text: "Semanalmente", score: 3 }, { text: "Mensalmente", score: 2 }, { text: "Raramente", score: 1 }], category: "growth" },
        { text: "Diante de uma decisão difícil, seu primeiro instinto é consultar a vontade de Deus?", options: [{ text: "Sempre", score: 4 }, { text: "Frequentemente", score: 3 }, { text: "Às vezes", score: 2 }, { text: "Raramente", score: 1 }], category: "relationship" },
        { text: "Como você aborda o aprendizado sobre sua fé?", options: [{ text: "Com estudo ativo e consistente", score: 4 }, { text: "Eu ouço homilias e sermões", score: 3 }, { text: "Casualmente, quando algo me interessa", score: 2 }, { text: "Não busco ativamente aprender", score: 1 }], category: "growth" },
        { text: "Você acha fácil ver a sabedoria de Deus em situações difíceis?", options: [{ text: "Sim, eu confio no plano Dele", score: 4 }, { text: "Eu tento, mas é difícil", score: 3 }, { text: "Apenas em retrospecto", score: 2 }, { text: "Não, acho muito difícil", score: 1 }], category: "combat" },
        { text: "Com que frequência você reserva um tempo para contemplação silenciosa ou meditação?", options: [{ text: "Diariamente", score: 4 }, { text: "Algumas vezes por semana", score: 3 }, { text: "Ocasionalmente", score: 2 }, { text: "Nunca", score: 1 }], category: "prayer" },
    ],
  },
  {
    name: 'Terceiro Coro: Tronos',
    choir: 'Tronos',
    feedback: {
      message: "Você está progredindo maravilhosamente!",
      reflection: "Os Tronos representam a justiça e a humildade divinas. Considere sua própria humildade diante de Deus.",
    },
    questions: [
        { text: "Como você reage quando seus planos são frustrados ou alterados inesperadamente?", options: [{ text: "Tento aceitar como a vontade de Deus", score: 4 }, { text: "Fico frustrado, mas tento me adaptar", score: 3 }, { text: "Fico irritado e reclamo", score: 2 }, { text: "Sinto raiva e ressentimento", score: 1 }], category: "combat" },
        { text: "Quando você tem sucesso, a quem você dá o crédito?", options: [{ text: "Agradeço a Deus por Sua graça", score: 4 }, { text: "A mim e a Deus", score: 3 }, { text: "Principalmente aos meus próprios esforços", score: 2 }, { text: "Não penso nisso", score: 1 }], category: "relationship" },
        { text: "Como você aborda o sacramento da Reconciliação (Confissão)?", options: [{ text: "Regularmente e com um coração sincero", score: 4 }, { text: "Ocasionalmente, quando sinto que preciso", score: 3 }, { text: "Apenas quando necessário", score: 2 }, { text: "Eu evito", score: 1 }], category: "devotion" },
        { text: "Você consegue admitir quando está errado e pedir perdão?", options: [{ text: "Sim, com facilidade e sinceridade", score: 4 }, { text: "Com alguma dificuldade", score: 3 }, { text: "Raramente, é muito difícil para mim", score: 2 }, { text: "Não, eu luto para fazer isso", score: 1 }], category: "growth" },
        { text: "Como você vê sua própria importância no grande esquema das coisas?", options: [{ text: "Como um humilde servo de Deus", score: 4 }, { text: "Como uma parte importante de um plano maior", score: 3 }, { text: "Eu me concentro no meu próprio mundo e objetivos", score: 2 }, { text: "Sinto que sou o centro do meu mundo", score: 1 }], category: "relationship" },
    ],
  },
  {
    name: 'Quarto Coro: Dominações',
    choir: 'Dominações',
    feedback: {
      message: "Você está quase na metade!",
      reflection: "As Dominações governam os coros inferiores de anjos. Este estágio é sobre seu autodomínio e liderança na fé.",
    },
    questions: [
        { text: "Quão disciplinado você é em suas práticas espirituais (oração, jejum, etc.)?", options: [{ text: "Muito disciplinado e consistente", score: 4 }, { text: "Razoavelmente disciplinado, mas eu falho", score: 3 }, { text: "Tenho boas intenções, mas falta consistência", score: 2 }, { text: "Não sou disciplinado", score: 1 }], category: "growth" },
        { text: "Como você lida com as tentações para pecar?", options: [{ text: "Recorro à oração e resisto ativamente", score: 4 }, { text: "Eu luto, mas geralmente as supero", score: 3 }, { text: "Muitas vezes cedo, mas me sinto culpado depois", score: 2 }, { text: "Não resisto ativamente", score: 1 }], category: "combat" },
        { text: "Você tenta ativamente guiar os outros na fé, por palavra ou exemplo?", options: [{ text: "Sim, vejo isso como minha responsabilidade", score: 4 }, { text: "Tento ser um bom exemplo", score: 3 }, { text: "Não me sinto confortável fazendo isso", score: 2 }, { text: "Não, eu me concentro na minha própria jornada", score: 1 }], category: "growth" },
        { text: "Como você descreveria seu autocontrole sobre seus pensamentos, palavras e ações?", options: [{ text: "Forte e cheio de graça", score: 4 }, { text: "Geralmente bom, mas com lapsos", score: 3 }, { text: "Uma luta constante", score: 2 }, { text: "Fraco, muitas vezes sou impulsivo", score: 1 }], category: "combat" },
        { text: "Você estabelece metas espirituais para si mesmo?", options: [{ text: "Sim, regularmente", score: 4 }, { text: "Às vezes", score: 3 }, { text: "Raramente", score: 2 }, { text: "Nunca", score: 1 }], category: "growth" },
    ],
  },
  {
    name: 'Quinto Coro: Virtudes',
    choir: 'Virtudes',
    feedback: {
      message: "Você passou da metade!",
      reflection: "As Virtudes são espíritos de movimento, controlando os elementos. Elas representam força e coragem na fé.",
    },
    questions: [
        { text: "Diante de um desafio significativo na vida, qual é a sua primeira reação?", options: [{ text: "Orar por força e confiar em Deus", score: 4 }, { text: "Preocupar-se, mas depois orar", score: 3 }, { text: "Sentir-se sobrecarregado e ansioso", score: 2 }, { text: "Desesperar ou sentir-se sem esperança", score: 1 }], category: "combat" },
        { text: "Quão corajoso você é ao defender sua fé em público?", options: [{ text: "Muito corajoso, eu falo quando necessário", score: 4 }, { text: "Hesito, mas a defenderei", score: 3 }, { text: "Prefiro ficar em silêncio", score: 2 }, { text: "Eu escondo minha fé", score: 1 }], category: "combat" },
        { text: "Você persevera na sua fé mesmo quando ela parece seca ou difícil?", options: [{ text: "Sim, meu compromisso é inabalável", score: 4 }, { text: "Eu tento o meu melhor para perseverar", score: 3 }, { text: "Às vezes, faço uma pausa nas práticas espirituais", score: 2 }, { text: "Eu desisto facilmente", score: 1 }], category: "relationship" },
        { text: "Você acredita em milagres e no poder de Deus para intervir no mundo?", options: [{ text: "De todo o coração", score: 4 }, { text: "Estou aberto à possibilidade", score: 3 }, { text: "Sou cético", score: 2 }, { text: "Não, eu não acredito", score: 1 }], category: "relationship" },
    ],
  },
  {
    name: 'Sexto Coro: Potestades',
    choir: 'Potestades',
    feedback: {
      message: "Excelente, continue!",
      reflection: "As Potestades são anjos guerreiros que lutam contra as forças do mal. Este estágio é sobre o seu combate espiritual.",
    },
    questions: [
        { text: "Você está ciente da realidade da batalha espiritual?", options: [{ text: "Sim, e eu participo ativamente dela através da oração", score: 4 }, { text: "Sim, estou ciente disso", score: 3 }, { text: "Não tenho certeza do que isso significa", score: 2 }, { text: "Não, eu não acredito nisso", score: 1 }], category: "combat" },
        { text: "Você usa sacramentais (água benta, terço, escapulário) para proteção espiritual?", options: [{ text: "Sim, regularmente e com fé", score: 4 }, { text: "Às vezes", score: 3 }, { text: "Raramente", score: 2 }, { text: "Nunca", score: 1 }], category: "devotion" },
        { text: "Como você lida com pensamentos negativos ou impuros?", options: [{ text: "Eu os rejeito imediatamente e oro a Deus", score: 4 }, { text: "Tento me distrair", score: 3 }, { text: "Eu luto com eles e às vezes me demoro neles", score: 2 }, { text: "Não tento controlá-los", score: 1 }], category: "combat" },
        { text: "Você reza a São Miguel Arcanjo por defesa?", options: [{ text: "Sim, diariamente", score: 4 }, { text: "Frequentemente", score: 3 }, { text: "Ocasionalmente", score: 2 }, { text: "Nunca", score: 1 }], category: "devotion" },
    ],
  },
  {
    name: 'Sétimo Coro: Principados',
    choir: 'Principados',
    feedback: {
      message: "Você está chegando ao fim. Mantenha o foco!",
      reflection: "Os Principados cuidam dos reinos e nações terrenos. Considere sua oração pelo mundo e seus líderes.",
    },
    questions: [
        { text: "Você reza por seu país, seus líderes e pelo mundo?", options: [{ text: "Sim, regularmente", score: 4 }, { text: "Às vezes", score: 3 }, { text: "Apenas durante grandes crises", score: 2 }, { text: "Não, eu não rezo", score: 1 }], category: "prayer" },
        { text: "Como você vê seu papel na Igreja e em sua comunidade local?", options: [{ text: "Como um participante e contribuidor ativo", score: 4 }, { text: "Como um frequentador", score: 3 }, { text: "Como um observador", score: 2 }, { text: "Como desconectado", score: 1 }], category: "growth" },
        { text: "Você sente um senso de responsabilidade pelo bem-estar espiritual de sua família?", options: [{ text: "Uma grande responsabilidade sobre a qual eu ajo", score: 4 }, { text: "Alguma responsabilidade, mas não sei o que fazer", score: 3 }, { text: "Sinto que é um assunto pessoal para cada um", score: 2 }, { text: "Não, não penso nisso", score: 1 }], category: "relationship" },
        { text: "Como você se envolve com devoções como o Terço ou o Terço da Divina Misericórdia?", options: [{ text: "Frequentemente e com devoção", score: 4 }, { text: "Ocasionalmente", score: 3 }, { text: "Estou ciente delas, mas não as pratico", score: 2 }, { text: "Não estou interessado", score: 1 }], category: "devotion" },
    ],
  },
  {
    name: 'Oitavo Coro: Arcanjos',
    choir: 'Arcanjos',
    feedback: {
      message: "Falta apenas mais um estágio!",
      reflection: "Os Arcanjos são mensageiros de assuntos de grande importância. Como você ouve a mensagem de Deus em sua vida?",
    },
    questions: [
        { text: "Você acredita que tem uma missão ou vocação específica de Deus?", options: [{ text: "Sim, and estou tentando vivê-la ativamente", score: 4 }, { text: "Acho que sim, mas ainda estou discernindo", score: 3 }, { text: "Não tenho certeza", score: 2 }, { text: "Não, eu não penso nesses termos", score: 1 }], category: "growth" },
        { text: "Como você compartilha sua fé com os outros?", options: [{ text: "Abertamente e com alegria, quando apropriado", score: 4 }, { text: "Através de minhas ações mais do que de minhas palavras", score: 3 }, { text: "Apenas se me perguntarem diretamente", score: 2 }, { text: "Eu guardo minha fé para mim", score: 1 }], category: "growth" },
        { text: "Quão aberto você é às inspirações inesperadas do Espírito Santo?", options: [{ text: "Muito aberto e tento responder", score: 4 }, { text: "Cautelosamente aberto", score: 3 }, { text: "Prefiro manter minha rotina", score: 2 }, { text: "Não estou ciente de tais inspirações", score: 1 }], category: "relationship" },
        { text: "Você tem devoção aos Arcanjos (Miguel, Gabriel, Rafael)?", options: [{ text: "Sim, rezo a eles com frequência", score: 4 }, { text: "Eu os conheço", score: 3 }, { text: "Não estou familiarizado com eles", score: 2 }, { text: "Não", score: 1 }], category: "devotion" },
    ],
  },
  {
    name: 'Nono Coro: Anjos',
    choir: 'Anjos',
    feedback: {
      message: "Você completou a jornada!",
      reflection: "Os Anjos são nossos guardiões e guias. Lembre-se de agradecer ao seu Anjo da Guarda por seu cuidado constante.",
    },
    questions: [
        { text: "Você acredita que tem um Anjo da Guarda?", options: [{ text: "Sim, e rezo a ele diariamente", score: 4 }, { text: "Sim, mas muitas vezes me esqueço de rezar a ele", score: 3 }, { text: "Não tenho certeza", score: 2 }, { text: "Não, eu não acredito", score: 1 }], category: "devotion" },
        { text: "Com que frequência você pede ajuda e orientação ao seu Anjo da Guarda?", options: [{ text: "Diariamente", score: 4 }, { text: "Em tempos de dificuldade", score: 3 }, { text: "Raramente", score: 2 }, { text: "Nunca", score: 1 }], category: "prayer" },
        { text: "Você tenta viver de uma maneira que deixaria seu Anjo da Guarda orgulhoso?", options: [{ text: "Sim, este é um objetivo consciente", score: 4 }, { text: "Tento ser uma boa pessoa", score: 3 }, { text: "Não penso nisso", score: 2 }, { text: "Não", score: 1 }], category: "growth" },
        { text: "Como você responde às pequenas oportunidades diárias de fazer o bem?", options: [{ text: "Eu as procuro ativamente e ajo", score: 4 }, { text: "Eu ajo nelas se as percebo", score: 3 }, { text: "Muitas vezes as perco", score: 2 }, { text: "Não presto atenção a elas", score: 1 }], category: "growth" },
    ],
  },
];

export const profileData: Profile[] = [
  {
    name: 'Coração em Despertar',
    description: "Você está no início de uma jornada espiritual consciente. Seu coração está aberto ao amor de Deus, mas você ainda está descobrindo o caminho. Este é um tempo de crescimento suave, curiosidade e construção de hábitos fundamentais de fé.",
    minScore: 40,
    maxScore: 80,
  },
  {
    name: 'Buscador Espiritual',
    description: "Você tem uma fé fundamental, mas está buscando ativamente um conhecimento mais profundo e uma prática mais consistente. Você está fazendo perguntas importantes e procurando maneiras de integrar sua fé mais plenamente em sua vida. Sua jornada é marcada por um desejo de entender.",
    minScore: 81,
    maxScore: 110,
  },
  {
    name: 'Peregrino da Fé',
    description: "Você tem uma vida espiritual estabelecida e uma rotina de oração consistente. Sua jornada é de perseverança e aprofundamento de seu relacionamento com Deus. Você entende a importância da devoção e está se esforçando para viver uma vida virtuosa, mesmo em meio a desafios.",
    minScore: 111,
    maxScore: 140,
  },
  {
    name: 'Guerreiro da Luz',
    description: "Sua fé é uma parte central de sua identidade. Você é disciplinado, corajoso e engajado no combate espiritual contra o mal. Você não apenas trabalha em sua própria santificação, mas também sente a responsabilidade de guiar e proteger os outros na fé.",
    minScore: 141,
    maxScore: 160,
  },
];
