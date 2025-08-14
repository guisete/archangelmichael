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
  name: 'Warrior of Light' | 'Pilgrim of Faith' | 'Spiritual Seeker' | 'Heart in Awakening';
  description: string;
  minScore: number;
  maxScore: number;
};

export const quizData: Stage[] = [
  {
    name: 'First Choir: Seraphim',
    choir: 'Seraphim',
    feedback: {
      message: "You've completed the first stage!",
      reflection: "The Seraphim burn with the love of God. Reflect on how this love manifests in your own life.",
    },
    questions: [
      { text: "How do you perceive God's love in your daily life?", options: [{ text: "Constantly, in everything", score: 4 }, { text: "Often, in moments of peace", score: 3 }, { text: "Sometimes, when I look for it", score: 2 }, { text: "Rarely or never", score: 1 }], category: "relationship" },
      { text: "How often do you engage in spontaneous, heartfelt prayer?", options: [{ text: "Several times a day", score: 4 }, { text: "Once a day", score: 3 }, { text: "A few times a week", score: 2 }, { text: "Almost never", score: 1 }], category: "prayer" },
      { text: "When you pray, what is your primary focus?", options: [{ text: "Adoration and praise", score: 4 }, { text: "Gratitude and thanksgiving", score: 3 }, { text: "Petitioning for my needs", score: 2 }, { text: "I struggle to focus", score: 1 }], category: "prayer" },
      { text: "How connected do you feel to the concept of 'divine love'?", options: [{ text: "Deeply connected", score: 4 }, { text: "Somewhat connected", score: 3 }, { text: "I'm exploring this connection", score: 2 }, { text: "Disconnected", score: 1 }], category: "relationship" },
      { text: "How do you respond to moments of profound beauty in nature or art?", options: [{ text: "I see them as a reflection of God", score: 4 }, { text: "I feel a sense of awe", score: 3 }, { text: "I appreciate them", score: 2 }, { text: "I don't notice them much", score: 1 }], category: "growth" },
    ],
  },
  {
    name: 'Second Choir: Cherubim',
    choir: 'Cherubim',
    feedback: {
      message: "Stage two complete. Well done!",
      reflection: "The Cherubim contemplate divine wisdom. How do you seek to understand God's plan?",
    },
    questions: [
        { text: "How often do you read the Bible or other spiritual texts?", options: [{ text: "Daily", score: 4 }, { text: "Weekly", score: 3 }, { text: "Monthly", score: 2 }, { text: "Rarely", score: 1 }], category: "growth" },
        { text: "When faced with a difficult decision, is your first instinct to consult God's will?", options: [{ text: "Always", score: 4 }, { text: "Often", score: 3 }, { text: "Sometimes", score: 2 }, { text: "Rarely", score: 1 }], category: "relationship" },
        { text: "How do you approach learning about your faith?", options: [{ text: "With active and consistent study", score: 4 }, { text: "I listen to homilies and sermons", score: 3 }, { text: "Casually, when something interests me", score: 2 }, { text: "I don't actively seek to learn", score: 1 }], category: "growth" },
        { text: "Do you find it easy to see God's wisdom in difficult situations?", options: [{ text: "Yes, I trust in His plan", score: 4 }, { text: "I try to, but it's hard", score: 3 }, { text: "Only in hindsight", score: 2 }, { text: "No, I find it very difficult", score: 1 }], category: "combat" },
        { text: "How often do you take time for silent contemplation or meditation?", options: [{ text: "Daily", score: 4 }, { text: "A few times a week", score: 3 }, { text: "Occasionally", score: 2 }, { text: "Never", score: 1 }], category: "prayer" },
    ],
  },
  {
    name: 'Third Choir: Thrones',
    choir: 'Thrones',
    feedback: {
      message: "You are progressing wonderfully!",
      reflection: "The Thrones represent divine justice and humility. Consider your own humility before God.",
    },
    questions: [
        { text: "How do you react when your plans are frustrated or changed unexpectedly?", options: [{ text: "I try to accept it as God's will", score: 4 }, { text: "I feel frustrated but try to adapt", score: 3 }, { text: "I get annoyed and complain", score: 2 }, { text: "I feel angry and resentful", score: 1 }], category: "combat" },
        { text: "When you succeed, who do you credit?", options: [{ text: "I thank God for His grace", score: 4 }, { text: "Myself and God", score: 3 }, { text: "Primarily my own efforts", score: 2 }, { text: "I don't think about it", score: 1 }], category: "relationship" },
        { text: "How do you approach the sacrament of Reconciliation (Confession)?", options: [{ text: "Regularly and with a sincere heart", score: 4 }, { text: "Occasionally, when I feel I need it", score: 3 }, { text: "Only when required", score: 2 }, { text: "I avoid it", score: 1 }], category: "devotion" },
        { text: "Can you admit when you are wrong and ask for forgiveness?", options: [{ text: "Yes, easily and sincerely", score: 4 }, { text: "With some difficulty", score: 3 }, { text: "Rarely, it's very hard for me", score: 2 }, { text: "No, I struggle to do so", score: 1 }], category: "growth" },
        { text: "How do you view your own importance in the grand scheme of things?", options: [{ text: "As a humble servant of God", score: 4 }, { text: "As an important part of a larger plan", score: 3 }, { text: "I focus on my own world and goals", score: 2 }, { text: "I feel I am the center of my world", score: 1 }], category: "relationship" },
    ],
  },
  {
    name: 'Fourth Choir: Dominions',
    choir: 'Dominions',
    feedback: {
      message: "You're nearly halfway there!",
      reflection: "The Dominions govern the lower choirs of angels. This stage is about your own self-mastery and leadership in faith.",
    },
    questions: [
        { text: "How disciplined are you in your spiritual practices (prayer, fasting, etc.)?", options: [{ text: "Very disciplined and consistent", score: 4 }, { text: "Fairly disciplined, but I slip up", score: 3 }, { text: "I have good intentions but lack consistency", score: 2 }, { text: "I am not disciplined", score: 1 }], category: "growth" },
        { text: "How do you handle temptations to sin?", options: [{ text: "I turn to prayer and actively resist", score: 4 }, { text: "I struggle but usually overcome them", score: 3 }, { text: "I often give in but feel guilty later", score: 2 }, { text: "I don't actively resist", score: 1 }], category: "combat" },
        { text: "Do you actively try to guide others in faith, by word or example?", options: [{ text: "Yes, I see it as my responsibility", score: 4 }, { text: "I try to be a good example", score: 3 }, { text: "I'm not comfortable doing so", score: 2 }, { text: "No, I focus on my own journey", score: 1 }], category: "growth" },
        { text: "How would you describe your self-control over your thoughts, words, and actions?", options: [{ text: "Strong and grace-filled", score: 4 }, { text: "Generally good, but with lapses", score: 3 }, { text: "A constant struggle", score: 2 }, { text: "Weak, I am often impulsive", score: 1 }], category: "combat" },
        { text: "Do you set spiritual goals for yourself?", options: [{ text: "Yes, regularly", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }], category: "growth" },
    ],
  },
  {
    name: 'Fifth Choir: Virtues',
    choir: 'Virtues',
    feedback: {
      message: "You've passed the halfway mark!",
      reflection: "The Virtues are spirits of motion, controlling the elements. They represent strength and courage in faith.",
    },
    questions: [
        { text: "When faced with a significant life challenge, what is your first reaction?", options: [{ text: "To pray for strength and trust in God", score: 4 }, { text: "To worry, but then to pray", score: 3 }, { text: "To feel overwhelmed and anxious", score: 2 }, { text: "To despair or feel hopeless", score: 1 }], category: "combat" },
        { text: "How courageous are you in defending your faith in public?", options: [{ text: "Very courageous, I speak up when needed", score: 4 }, { text: "I am hesitant but will defend it", score: 3 }, { text: "I prefer to stay silent", score: 2 }, { text: "I hide my faith", score: 1 }], category: "combat" },
        { text: "Do you persevere in your faith even when it feels dry or difficult?", options: [{ text: "Yes, my commitment is unwavering", score: 4 }, { text: "I try my best to persevere", score: 3 }, { text: "I sometimes take a break from spiritual practices", score: 2 }, { text: "I give up easily", score: 1 }], category: "relationship" },
        { text: "Do you believe in miracles and God's power to intervene in the world?", options: [{ text: "Wholeheartedly", score: 4 }, { text: "I'm open to the possibility", score: 3 }, { text: "I'm skeptical", score: 2 }, { text: "No, I don't", score: 1 }], category: "relationship" },
    ],
  },
  {
    name: 'Sixth Choir: Powers',
    choir: 'Powers',
    feedback: {
      message: "Excellent, keep going!",
      reflection: "The Powers are warrior angels who fight against evil forces. This stage is about your spiritual combat.",
    },
    questions: [
        { text: "Are you aware of the reality of spiritual warfare?", options: [{ text: "Yes, and I actively engage in it through prayer", score: 4 }, { text: "Yes, I am aware of it", score: 3 }, { text: "I'm not sure what it means", score: 2 }, { text: "No, I don't believe in it", score: 1 }], category: "combat" },
        { text: "Do you use sacramentals (holy water, rosary, scapular) for spiritual protection?", options: [{ text: "Yes, regularly and with faith", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }], category: "devotion" },
        { text: "How do you deal with negative or impure thoughts?", options: [{ text: "I immediately reject them and pray to God", score: 4 }, { text: "I try to distract myself", score: 3 }, { text: "I struggle with them and sometimes dwell on them", score: 2 }, { text: "I don't try to control them", score: 1 }], category: "combat" },
        { text: "Do you pray to St. Michael the Archangel for defense?", options: [{ text: "Yes, daily", score: 4 }, { text: "Often", score: 3 }, { text: "Occasionally", score: 2 }, { text: "Never", score: 1 }], category: "devotion" },
    ],
  },
  {
    name: 'Seventh Choir: Principalities',
    choir: 'Principalities',
    feedback: {
      message: "You are nearing the end. Stay focused!",
      reflection: "The Principalities care for earthly realms and nations. Consider your prayer for the world and its leaders.",
    },
    questions: [
        { text: "Do you pray for your country, its leaders, and the world?", options: [{ text: "Yes, regularly", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Only during major crises", score: 2 }, { text: "No, I don't", score: 1 }], category: "prayer" },
        { text: "How do you view your role in the Church and your local community?", options: [{ text: "As an active participant and contributor", score: 4 }, { text: "As an attendee", score: 3 }, { text: "As an observer", score: 2 }, { text: "As disconnected", score: 1 }], category: "growth" },
        { text: "Do you feel a sense of responsibility for the spiritual well-being of your family?", options: [{ text: "A great responsibility that I act on", score: 4 }, { text: "Some responsibility, but I'm not sure what to do", score: 3 }, { text: "I feel it's a personal matter for each", score: 2 }, { text: "No, I don't think about it", score: 1 }], category: "relationship" },
        { text: "How do you engage with devotions like the Rosary or Divine Mercy Chaplet?", options: [{ text: "Frequently and with devotion", score: 4 }, { text: "Occasionally", score: 3 }, { text: "I'm aware of them but don't practice", score: 2 }, { text: "I am not interested", score: 1 }], category: "devotion" },
    ],
  },
  {
    name: 'Eighth Choir: Archangels',
    choir: 'Archangels',
    feedback: {
      message: "Just one more stage to go!",
      reflection: "The Archangels are messengers of matters of great importance. How do you listen for God's message in your life?",
    },
    questions: [
        { text: "Do you believe you have a specific mission or vocation from God?", options: [{ text: "Yes, and I'm actively trying to live it", score: 4 }, { text: "I think so, but I'm still discerning", score: 3 }, { text: "I'm not sure", score: 2 }, { text: "No, I don't think in those terms", score: 1 }], category: "growth" },
        { text: "How do you share your faith with others?", options: [{ text: "Openly and joyfully when appropriate", score: 4 }, { text: "Through my actions more than my words", score: 3 }, { text: "Only if asked directly", score: 2 }, { text: "I keep my faith to myself", score: 1 }], category: "growth" },
        { text: "How open are you to unexpected promptings of the Holy Spirit?", options: [{ text: "Very open and I try to respond", score: 4 }, { text: "Cautiously open", score: 3 }, { text: "I prefer to stick to my routine", score: 2 }, { text: "I am not aware of such promptings", score: 1 }], category: "relationship" },
        { text: "Do you have a devotion to the Archangels (Michael, Gabriel, Raphael)?", options: [{ text: "Yes, I pray to them often", score: 4 }, { text: "I know of them", score: 3 }, { text: "I'm not familiar with them", score: 2 }, { text: "No", score: 1 }], category: "devotion" },
    ],
  },
  {
    name: 'Ninth Choir: Angels',
    choir: 'Angels',
    feedback: {
      message: "You have completed the journey!",
      reflection: "The Angels are our guardians and guides. Remember to thank your Guardian Angel for their constant care.",
    },
    questions: [
        { text: "Do you believe you have a Guardian Angel?", options: [{ text: "Yes, and I pray to them daily", score: 4 }, { text: "Yes, but I often forget to pray to them", score: 3 }, { text: "I'm not sure", score: 2 }, { text: "No, I don't", score: 1 }], category: "devotion" },
        { text: "How often do you ask for your Guardian Angel's help and guidance?", options: [{ text: "Daily", score: 4 }, { text: "In times of trouble", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }], category: "prayer" },
        { text: "Do you try to live in a way that would make your Guardian Angel proud?", options: [{ text: "Yes, this is a conscious goal", score: 4 }, { text: "I try to be a good person", score: 3 }, { text: "I don't think about it", score: 2 }, { text: "No", score: 1 }], category: "growth" },
        { text: "How do you respond to the small, everyday opportunities to do good?", options: [{ text: "I actively look for them and act", score: 4 }, { text: "I act on them if I notice them", score: 3 }, { text: "I often miss them", score: 2 }, { text: "I don't pay attention to them", score: 1 }], category: "growth" },
    ],
  },
];

export const profileData: Profile[] = [
  {
    name: 'Heart in Awakening',
    description: "You are at the beginning of a conscious spiritual journey. Your heart is open to God's love, but you are still discovering the path. This is a time of gentle growth, curiosity, and building foundational habits of faith.",
    minScore: 40,
    maxScore: 80,
  },
  {
    name: 'Spiritual Seeker',
    description: "You have a foundational faith but are actively seeking deeper knowledge and a more consistent practice. You are asking important questions and looking for ways to integrate your faith more fully into your life. Your journey is marked by a desire to understand.",
    minScore: 81,
    maxScore: 110,
  },
  {
    name: 'Pilgrim of Faith',
    description: "You have an established spiritual life and a consistent prayer routine. Your journey is one of perseverance and deepening your relationship with God. You understand the importance of devotion and are striving to live a virtuous life, even amidst challenges.",
    minScore: 111,
    maxScore: 140,
  },
  {
    name: 'Warrior of Light',
    description: "Your faith is a core part of your identity. You are disciplined, courageous, and engaged in spiritual combat against evil. You not only work on your own sanctification but also feel a responsibility to guide and protect others in the faith.",
    minScore: 141,
    maxScore: 160,
  },
];
