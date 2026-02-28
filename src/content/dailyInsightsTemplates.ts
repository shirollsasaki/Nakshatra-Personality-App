import type { TipCategory, VibeCategory } from "@/types/daily";

// Vibe templates by category - Hinglish Gen Z tone
export const vibeTemplates: Record<VibeCategory, string[]> = {
  high_energy: [
    "Main character energy ON hai aaj - slay karo duniya ko",
    "Universe tumhare saath hai - full send mode activated",
    "Boss babe/boy vibes - aaj kuch bada karo",
    "Unstoppable energy - obstacles? What obstacles?",
    "Peak performance day - grind time hai yaar",
    "Fire mode ON - aaj kuch jalana hai",
    "Savage energy loading - soft ban today",
    "Aaj toh full throttle - brake nahi lagana",
    "Go-getter mode - hustle hard ya ghar jao",
    "Beast mode unlocked - gym ya life, crush everything",
    "Power-up wala din - level up karo aaj",
    "Turbo boost activated - speed mein rahoge aaj",
  ],
  creative: [
    "Creative juices overflow ho rahe - banao kuch amazing",
    "Artist mode ON - aesthetics ki baarish hogi aaj",
    "Ideas aa rahi hain non-stop - capture karo sab",
    "Imagination wild hai aaj - let it fly",
    "Pinterest board to reality - create karo freely",
    "Brain mein fireworks - innovation ka din hai",
    "Muse ne visit kiya - make the most of it",
    "Vision board day - manifest through creation",
    "Content creator energy - capture everything aesthetic",
    "Design thinking mode - solutions dikhenge unique",
    "Creative chaos embracing day - messy but magical",
    "Artistic inspiration overload - express ho jao",
  ],
  introspective: [
    "Main character doing character development - reflect karo",
    "Journal time - feelings process karo thoda",
    "Inner wisdom louder hai aaj - listen carefully",
    "Healing mode active - self-care non-negotiable",
    "Deep thoughts wala day - existential lekin productive",
    "Soul searching Sunday vibes (even if it's not Sunday)",
    "Quiet contemplation - answers andar se aayenge",
    "Spiritual download happening - receive it",
    "Me-time energy - recharge karo properly",
    "Meditation hits different today - try it",
    "Inner peace unlocking - slow down and feel",
    "Self-reflection ka perfect din - mirror work karo",
  ],
  social: [
    "Social butterfly mode - flutter everywhere",
    "Connection ka din - reach out to your people",
    "Party energy hai - go make memories",
    "Networking gold mine - talk to everyone",
    "Friend magnet activated - new connections incoming",
    "Charisma maxed out - people want to be around you",
    "Squad goals day - plan something epic together",
    "Communication superpowers ON - express freely",
    "Vibe matching everyone - good energy attracts good energy",
    "Heart-to-heart conversations aligned - get deep with someone",
    "Community feels strong - give and receive support",
    "Extrovert energy borrowed - use it wisely introvert",
  ],
  challenging: [
    "Growth through struggle - this too shall pass yaar",
    "Plot twist wala din - adapt and overcome",
    "Universe testing you - prove yourself king/queen",
    "Tough love day - lessons incoming, pay attention",
    "Patience required - not everything happens instantly",
    "Storm before calm - hang in there babes",
    "Character building episode - future you will thank today you",
    "Resistance training for the soul - get stronger",
    "Mercury retrograde energy - double check everything",
    "Cosmic speed bump - slow down, recalibrate",
    "Karmic lesson day - learn it or repeat it",
    "Testing your limits - but you're built different",
  ],
};

export const vibeEmojis: Record<VibeCategory, string[]> = {
  high_energy: ["🔥", "⚡", "🚀", "💪", "✨", "🌟", "💥", "🎯"],
  creative: ["🎨", "✨", "🌈", "💫", "🦋", "🎭", "🪄", "💡"],
  introspective: ["🌙", "🧘", "💭", "🪷", "🌊", "☁️", "🔮", "🌸"],
  social: ["💝", "🎉", "🤝", "💬", "🌻", "🎊", "💕", "🥂"],
  challenging: ["⚔️", "🌧️", "💎", "🛡️", "🌪️", "⏳", "🔄", "🌱"],
};

// Affirmation templates - positive Hinglish vibes
export const affirmationTemplates: Record<string, string[]> = {
  confidence: [
    "Main woh hoon jo impossible ko possible banaata/banaati hoon",
    "Meri energy room mein enter karne se pehle aa jaati hai",
    "I am the plot twist everyone's waiting for",
    "Mera time aa raha hai, aur main ready hoon",
    "I attract success because I AM success",
    "Log mujhe copy karenge, kyunki original hoon main",
    "My confidence is not arrogance, it's earned",
    "Main apni own league mein compete karta/karti hoon",
    "Mirror mirror on the wall, I'm my own greatest of all",
    "Self-doubt ko maine block kar diya hai permanently",
  ],
  abundance: [
    "Paisa mujhe dhundhta hai, main paisa nahi",
    "Abundance is my birthright - claim kar raha/rahi hoon",
    "Money flows to me like memes to my timeline",
    "I am a magnet for opportunities and wealth",
    "Universe mere account mein deposit kar raha hai",
    "Scarcity mindset? Uninstalled. Abundance? Downloaded",
    "My bank balance is just catching up to my energy",
    "Lack ke liye mere life mein jagah nahi hai",
    "I receive blessings in unexpected ways daily",
    "Prosperity mera middle name hai basically",
  ],
  peace: [
    "Mere inner peace ko koi disturb nahi kar sakta",
    "I choose calm over chaos - always",
    "Meri serenity non-negotiable hai",
    "Peace of mind is my priority, drama is not",
    "I release what I cannot control with grace",
    "Stress is temporary, my zen is permanent",
    "Main apni energy protect karta/karti hoon like treasure",
    "Boundaries set hain, peace secured hai",
    "Overthinking ko eviction notice de diya hai",
    "I breathe in calm, breathe out chaos",
  ],
  growth: [
    "Every setback is just setup for comeback",
    "I'm not failing, I'm collecting data for success",
    "My growth rate is exponential - watch me",
    "Yesterday's version ko beat karna hai daily",
    "I embrace discomfort because that's where magic happens",
    "Learning mode: always ON",
    "Mistakes are just tuition fees for success university",
    "Main evolve kar raha/rahi hoon like a Pokemon",
    "My potential has no ceiling - only sky",
    "Progress over perfection - daily improvement hai goal",
  ],
  love: [
    "I am worthy of the love I dream about",
    "Mera heart pure gold hai - right person will recognize",
    "Love finds me because I radiate it first",
    "I deserve a love that feels like home",
    "My heart is open to giving and receiving love",
    "Toxic se door, healthy love ki taraf",
    "I attract relationships that elevate me",
    "Self-love complete hai, partner love bonus hai",
    "My love story will be worth telling",
    "I am magnetic to genuine connections",
  ],
};

export const affirmationCategories = [
  "confidence",
  "abundance",
  "peace",
  "growth",
  "love",
] as const;

// Tips by category - actionable Hinglish advice
export const tipTemplates: Record<TipCategory, string[]> = {
  career: [
    "LinkedIn update kar do - recruiter DM incoming",
    "Uss pending email ka reply aaj hi karo - procrastination band",
    "Upskill ka din hai - ek tutorial complete karo",
    "Network karo - ek industry connection ko message karo",
    "Portfolio/Resume ek notch better banao aaj",
    "Side hustle idea explore karo - diversify income",
    "Mentor se catch up karo - guidance zaruri hai",
    "That certification you've been postponing? Start today",
    "Clean up your workspace - clear space, clear mind",
    "Set career goals for next quarter - direction chahiye",
    "Learn to say no to tasks that don't serve your growth",
    "Document your wins - future you will thank you",
  ],
  relationships: [
    "Uss purane friend ko message karo - rekindling time",
    "Quality time do loved ones ko - phones down",
    "Boundaries set karo respectfully - self-preservation zaroori hai",
    "Apni feelings express karo - bottling up band",
    "Listen more than you speak today - ears open",
    "Forgive someone (or yourself) - baggage lighten karo",
    "Plan a surprise for someone you love - little things matter",
    "Have that difficult conversation you've been avoiding",
    "Send that appreciation text - let people know they matter",
    "Cut off that toxic energy - you know who I mean",
    "Family time schedule karo - they miss you",
    "Be vulnerable with someone you trust - connection deepens",
  ],
  health: [
    "Hydration check - 8 glasses minimum today",
    "10 minute walk lo - movement is medicine",
    "Sleep schedule fix karo - no screens before bed",
    "Healthy meal ek at least - gut health matters",
    "Stretch karo - body bhi attention maangti hai",
    "Mental health check - how are you REALLY feeling?",
    "Deep breathing exercise try karo - 5 minutes bas",
    "Screen time audit karo - digital detox needed maybe",
    "Posture check - sit straight yaar",
    "That doctor appointment you've been delaying? Book it",
    "Dance like no one's watching - cardio with vibes",
    "Nature mein thoda time spend karo - grounding zaroori",
  ],
  finance: [
    "Budget review karo - where's the money going?",
    "One unnecessary subscription cancel karo - save karo",
    "Emergency fund mein thoda add karo - future self thanks",
    "Investment research karo - compound interest is magic",
    "Impulse purchase se bachke - 24 hour rule follow karo",
    "Financial goals visualize karo - manifest abundance",
    "Track your spending today - awareness first step hai",
    "That money you owe someone? Clear it up",
    "Side income opportunity dhundho - multiple streams",
    "Negotiate that price/salary - you deserve better",
    "Learn one new thing about investing today",
    "Expense cutting mein ek small win achieve karo",
  ],
  personal: [
    "Uss hobby ko time do jo neglect ho rahi thi",
    "Journaling try karo - thoughts clear honge",
    "Comfort zone se bahar ek step lo - growth wahi hai",
    "Declutter one area of your life/space - satisfaction guaranteed",
    "Learn something completely new today - beginner mindset",
    "Digital declutter - unfollow/unfriend toxic content",
    "Set one small goal for tomorrow - momentum build karo",
    "Practice gratitude - 3 things you're thankful for",
    "Take yourself on a solo date - self-romance matters",
    "Read/listen to something inspiring - feed your mind",
    "Say no to one thing that drains you",
    "Celebrate a small win - you deserve recognition",
  ],
};

// Colors by ruling planet with cosmic reasoning
export const colorsByPlanet: Record<
  string,
  { colors: string[]; hexes: string[]; reasons: string[] }
> = {
  Sun: {
    colors: ["Gold", "Orange", "Royal Red", "Saffron", "Amber"],
    hexes: ["#FFD700", "#FF8C00", "#DC143C", "#FF9933", "#FFBF00"],
    reasons: [
      "Sun ki energy absorb karo - shine bright",
      "Solar power se charge ho jao - radiance attract karo",
      "Royal vibes channel karo - main character energy",
      "Warmth spread karo aaj - sun ki tarah",
      "Confidence boost through solar colors",
    ],
  },
  Moon: {
    colors: ["White", "Silver", "Pearl", "Cream", "Light Blue"],
    hexes: ["#FFFFFF", "#C0C0C0", "#F5F5F5", "#FFFDD0", "#ADD8E6"],
    reasons: [
      "Moon ki calming energy embrace karo",
      "Emotional balance ke liye lunar shades",
      "Intuition enhance hogi - trust the moon vibes",
      "Soft energy day - gentle colors work best",
      "Nurturing vibes attract karo",
    ],
  },
  Mars: {
    colors: ["Red", "Coral", "Scarlet", "Maroon", "Rust"],
    hexes: ["#FF0000", "#FF7F50", "#FF2400", "#800000", "#B7410E"],
    reasons: [
      "Mars ki warrior energy channel karo",
      "Passion ignite karo - red is your ally",
      "Courage boost through Mars colors",
      "Action-oriented day - wear your battle colors",
      "Drive and determination amplify hogi",
    ],
  },
  Mercury: {
    colors: ["Green", "Emerald", "Mint", "Teal", "Olive"],
    hexes: ["#00FF00", "#50C878", "#98FF98", "#008080", "#808000"],
    reasons: [
      "Communication boost - Mercury supports you",
      "Mental clarity enhance hogi - green helps focus",
      "Intellectual vibes on point today",
      "Quick thinking ke liye Mercury shades",
      "Business and trade favored - money colors",
    ],
  },
  Jupiter: {
    colors: ["Yellow", "Golden Yellow", "Mustard", "Turmeric", "Honey"],
    hexes: ["#FFFF00", "#FFD700", "#FFDB58", "#E3A857", "#EB9605"],
    reasons: [
      "Jupiter ki blessings attract karo - abundance colors",
      "Wisdom and prosperity wali energy",
      "Expansion vibes - Jupiter mein hai",
      "Lucky day hai - yellow amplifies it",
      "Guru energy embrace karo",
    ],
  },
  Venus: {
    colors: ["Pink", "Light Pink", "Rose", "Blush", "Mauve"],
    hexes: ["#FF69B4", "#FFB6C1", "#FF007F", "#DE5D83", "#E0B0FF"],
    reasons: [
      "Venus vibes strong - beauty and love flourish",
      "Romantic energy enhance hogi",
      "Aesthetic sense on point - trust it",
      "Harmony and pleasure ke liye Venus colors",
      "Creativity boost through Venusian shades",
    ],
  },
  Saturn: {
    colors: ["Black", "Navy Blue", "Dark Grey", "Indigo", "Deep Purple"],
    hexes: ["#000000", "#000080", "#A9A9A9", "#4B0082", "#301934"],
    reasons: [
      "Saturn ki discipline embrace karo",
      "Grounded energy chahiye - dark colors help",
      "Structure and focus ke liye Saturn shades",
      "Karmic lessons absorb karo - patience colors",
      "Long-term vision ke liye - Saturn supports",
    ],
  },
  Rahu: {
    colors: ["Smoke Grey", "Electric Blue", "Ultraviolet", "Graphite", "Steel"],
    hexes: ["#738276", "#7DF9FF", "#645394", "#383838", "#71797E"],
    reasons: [
      "Rahu ki mysterious energy harness karo",
      "Unconventional thinking ke liye - unique colors",
      "Out-of-box solutions incoming - embrace weird",
      "Transformation ke liye Rahu shades",
      "Illusion clear hogi - see through deception",
    ],
  },
  Ketu: {
    colors: ["Grey", "Beige", "Taupe", "Ash", "Earthy Brown"],
    hexes: ["#808080", "#F5F5DC", "#483C32", "#B2BEB5", "#A0522D"],
    reasons: [
      "Ketu ki spiritual energy channel karo",
      "Detachment practice karo - liberation colors",
      "Past life wisdom access karo - earthy tones help",
      "Moksha vibes strong - spiritual colors",
      "Let go of attachments - Ketu supports",
    ],
  },
};

// Lucky hour reasons
export const luckyHourReasons: string[] = [
  "Planet alignment peak pe hai - make moves",
  "Cosmic energy surge - decisions aaj lo",
  "Universal flow tumhare saath hai",
  "Stars literally aligned for you - seize it",
  "High vibration window - manifest freely",
  "Divine timing active - trust the process",
  "Opportunity portal open hai - jump in",
  "Maximum luck coefficient - bet on yourself",
  "Celestial support strong - go for it",
  "Auspicious hours according to your nakshatra lord",
];

// Elements and their associated vibes
export const elementVibes: Record<
  string,
  { vibeWeights: Record<VibeCategory, number>; description: string }
> = {
  Fire: {
    vibeWeights: {
      high_energy: 0.35,
      creative: 0.25,
      social: 0.2,
      introspective: 0.1,
      challenging: 0.1,
    },
    description: "Action-oriented, passionate energy",
  },
  Earth: {
    vibeWeights: {
      high_energy: 0.15,
      creative: 0.2,
      social: 0.15,
      introspective: 0.3,
      challenging: 0.2,
    },
    description: "Grounded, practical energy",
  },
  Air: {
    vibeWeights: {
      high_energy: 0.2,
      creative: 0.3,
      social: 0.3,
      introspective: 0.1,
      challenging: 0.1,
    },
    description: "Intellectual, communicative energy",
  },
  Water: {
    vibeWeights: {
      high_energy: 0.1,
      creative: 0.25,
      social: 0.15,
      introspective: 0.35,
      challenging: 0.15,
    },
    description: "Emotional, intuitive energy",
  },
};

// Guna influence on daily vibes
export const gunaInfluence: Record<
  string,
  { tipPreference: TipCategory[]; affirmationPreference: string[] }
> = {
  Sattva: {
    tipPreference: ["personal", "health", "relationships"],
    affirmationPreference: ["peace", "growth", "love"],
  },
  Rajas: {
    tipPreference: ["career", "finance", "personal"],
    affirmationPreference: ["confidence", "abundance", "growth"],
  },
  Tamas: {
    tipPreference: ["health", "personal", "relationships"],
    affirmationPreference: ["peace", "growth", "confidence"],
  },
};

export type { TipCategory, VibeCategory };
