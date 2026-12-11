
/* =====================================================
   PURIDORE — COMPLETE COMBINED JAVASCRIPT
   Original app + subject-specific quiz engine
===================================================== */

const $ = id => document.getElementById(id);

let explorer = {
  name: "",
  age: "",
  avatar: "👩🏽‍🚀",
  xp: 0,
  badges: [],
  quizzes: 0,
  games: 0
};

let activeCategory = "All";
let selectedAvatar = "👩🏽‍🚀";
let currentQuestion = 0;
let quizCorrect = 0;
let answered = false;
let currentBank = [];
let currentSubject = "General Knowledge";
let mathAnswer = null;
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;

// =====================================================
// SUBJECT LIBRARY
// =====================================================

const subjects = [
  ["English Language","Languages","📘"],
  ["Nigerian Pidgin","Languages","🗣️"],
  ["Hausa","Languages","🌍"],
  ["Yoruba","Languages","🌍"],
  ["Igbo","Languages","🌍"],
  ["Tiv","Languages","🌍"],
  ["Idoma","Languages","🌍"],
  ["Fulfulde","Languages","🌍"],
  ["Kanuri","Languages","🌍"],
  ["Swahili","Languages","🌍"],
  ["Arabic","Languages","🕌"],
  ["French","Languages","🇫🇷"],
  ["Spanish","Languages","🇪🇸"],
  ["Portuguese","Languages","🇵🇹"],
  ["German","Languages","🇩🇪"],
  ["Italian","Languages","🇮🇹"],
  ["Chinese (Mandarin)","Languages","🇨🇳"],
  ["Japanese","Languages","🇯🇵"],
  ["Korean","Languages","🇰🇷"],
  ["Hindi","Languages","🇮🇳"],
  ["Sign Language","Languages","🤟"],
  ["Internet Slang & Gen Z Language","Languages","💬"],
  ["Grammar & Vocabulary","Languages","✍️"],

  ["Mathematics","School","➗"],
  ["Further Mathematics","School","📐"],
  ["English Literature","School","📚"],
  ["Basic Science","School","🔬"],
  ["Biology","School","🧬"],
  ["Chemistry","School","⚗️"],
  ["Physics","School","⚛️"],
  ["Computer Science","School","💻"],
  ["Geography","School","🌎"],
  ["History","School","🏛️"],
  ["Civic Education","School","🤝"],
  ["Government","School","🏛️"],
  ["Economics","School","📈"],
  ["Business Studies","School","💼"],
  ["Accounting","School","🧾"],
  ["Agricultural Science","School","🌱"],
  ["Religious Studies","School","🕊️"],
  ["Social Studies","School","👥"],
  ["Physical Education","School","⚽"],
  ["Environmental Science","School","🌳"],
  ["Statistics","School","📊"],
  ["Philosophy","School","💭"],
  ["Psychology","School","🧠"],
  ["Sociology","School","👥"],
  ["Astronomy","School","🪐"],

  ["Personal Hygiene","Everyday","🧼"],
  ["Healthy Eating","Everyday","🥗"],
  ["First Aid Basics","Everyday","🩹"],
  ["Cooking & Nutrition","Everyday","🍳"],
  ["Money & Budgeting","Everyday","💰"],
  ["Time Management","Everyday","⏰"],
  ["Communication Skills","Everyday","💬"],
  ["Friendship & Relationships","Everyday","💞"],
  ["Road Safety","Everyday","🚦"],
  ["Home Safety","Everyday","🏠"],
  ["Weather & Climate","Everyday","🌦️"],
  ["Parenting & Family Life","Everyday","👨‍👩‍👧"],

  ["Artificial Intelligence","Technology","🤖"],
  ["Coding & Programming","Technology","👩‍💻"],
  ["Web Design","Technology","🌐"],
  ["App Development","Technology","📱"],
  ["Cybersecurity","Technology","🔐"],
  ["Internet Safety","Technology","🛡️"],
  ["Robotics","Technology","🦾"],
  ["Digital Literacy","Technology","🖥️"],
  ["Data Science","Technology","📊"],
  ["Graphic Design","Technology","🎨"],
  ["Digital Citizenship","Technology","🌐"],

  ["Drawing & Painting","Creative","🎨"],
  ["Music","Creative","🎵"],
  ["Dance","Creative","💃"],
  ["Creative Writing","Creative","✍️"],
  ["Photography","Creative","📷"],
  ["Fashion Design","Creative","👗"],
  ["Drama & Theatre","Creative","🎭"],
  ["Crafts & DIY","Creative","✂️"],
  ["Animation","Creative","🎬"],
  ["Storytelling","Creative","📖"],

  ["World Cultures","World","🌍"],
  ["Countries & Capitals","World","🗺️"],
  ["World Religions","World","🕊️"],
  ["Space Exploration","World","🚀"],
  ["Animals & Wildlife","World","🦁"],
  ["Ocean Life","World","🐬"],
  ["Inventions & Discoveries","World","💡"],
  ["World History","World","🏺"],
  ["International Organizations","World","🌐"],
  ["Maps & Navigation","World","🧭"],
  ["Climate Change","World","🌱"],

  ["Leadership","Skills","👑"],
  ["Entrepreneurship","Skills","🚀"],
  ["Public Speaking","Skills","🎤"],
  ["Critical Thinking","Skills","🧠"],
  ["Problem Solving","Skills","🧩"],
  ["Teamwork","Skills","🤝"],
  ["Emotional Intelligence","Skills","💗"],
  ["Goal Setting","Skills","🎯"],
  ["Career Exploration","Skills","🧑‍🚀"],
  ["Study Skills","Skills","📚"],
  ["Financial Literacy","Skills","🏦"],
  ["Environmental Care","Skills","♻️"]
];

// =====================================================
// SUBJECT-SPECIFIC QUESTION BANKS
// Each record: question, correct answer, wrong answers,
// explanation.
// =====================================================

const PURIDORE_BANKS = {
  "Mathematics": [
    ["What is 12 + 8?","20",["18","22","16"],"12 + 8 = 20."],
    ["What is 9 × 7?","63",["56","72","49"],"9 multiplied by 7 equals 63."],
    ["What is half of 100?","50",["25","40","60"],"Half of 100 is 50."],
    ["What is 144 ÷ 12?","12",["10","14","16"],"144 divided by 12 is 12."],
    ["What is 15% of 200?","30",["20","25","35"],"15% of 200 is 30."],
    ["What is 25 + 37?","62",["52","63","72"],"25 + 37 = 62."],
    ["What is 8 squared?","64",["16","48","72"],"8 × 8 = 64."],
    ["How many sides does a hexagon have?","6",["5","7","8"],"A hexagon has six sides."],
    ["What is 3/4 as a decimal?","0.75",["0.5","0.25","0.8"],"3 divided by 4 is 0.75."],
    ["What is the perimeter of a square with sides of 5 cm?","20 cm",["10 cm","15 cm","25 cm"],"4 × 5 = 20 cm."]
  ],

  "English Language": [
    ["Which word is a noun?","School",["Run","Beautiful","Quickly"],"A noun names a person, place, thing or idea."],
    ["What is the plural of child?","Children",["Childs","Childes","Childrens"],"The plural of child is children."],
    ["Which word is an adjective?","Happy",["Jump","Table","Slowly"],"An adjective describes a noun."],
    ["Choose the correct spelling.","Beautiful",["Beutiful","Beautifull","Butiful"],"Beautiful is the correct spelling."],
    ["What is the opposite of ancient?","Modern",["Old","Historic","Past"],"Modern means relating to the present."],
    ["Which is a pronoun?","She",["House","Blue","Dance"],"She is a pronoun."],
    ["What punctuation ends a question?","Question mark",["Full stop","Comma","Colon"],"A question ends with a question mark."],
    ["What is the past tense of go?","Went",["Goed","Going","Gone"],"Went is the simple past tense of go."],
    ["Which word is a verb?","Write",["Kind","Pencil","Lovely"],"A verb expresses an action or state."],
    ["What is a synonym for begin?","Start",["Finish","Stop","Close"],"Start means the same as begin."]
  ],

  "Basic Science": [
    ["Which organ pumps blood around the body?","Heart",["Lungs","Brain","Kidney"],"The heart pumps blood around the body."],
    ["Which planet do we live on?","Earth",["Mars","Venus","Jupiter"],"Earth is our home planet."],
    ["What gas do plants absorb during photosynthesis?","Carbon dioxide",["Oxygen","Nitrogen","Hydrogen"],"Plants use carbon dioxide during photosynthesis."],
    ["What is the boiling point of water at sea level?","100°C",["50°C","80°C","120°C"],"Water boils at approximately 100°C at sea level."],
    ["Which part of a plant absorbs water?","Roots",["Leaves","Flowers","Fruit"],"Roots absorb water and minerals from the soil."],
    ["What force pulls objects towards Earth?","Gravity",["Friction","Magnetism","Electricity"],"Gravity attracts objects towards Earth."],
    ["Which organs help humans breathe?","Lungs",["Stomach","Heart","Liver"],"The lungs exchange oxygen and carbon dioxide."],
    ["What is the main natural source of Earth's energy?","The Sun",["The Moon","Mars","Stars at night"],"The Sun provides most energy for Earth's systems."],
    ["Which state of matter has a fixed shape?","Solid",["Liquid","Gas","Vapour"],"Solids generally maintain their own shape."],
    ["What do bees collect from flowers?","Nectar",["Sand","Leaves","Dust"],"Bees collect nectar from flowers."]
  ],

  "CRS": [
    ["Who built the ark?","Noah",["Moses","David","Abraham"],"Noah built the ark following God's instructions."],
    ["Who was the mother of Jesus?","Mary",["Martha","Ruth","Esther"],"Mary was the mother of Jesus."],
    ["Where was Jesus born?","Bethlehem",["Jerusalem","Nazareth","Egypt"],"Jesus was born in Bethlehem."],
    ["Who led the Israelites out of Egypt?","Moses",["Joshua","David","Solomon"],"Moses led the Israelites out of Egypt."],
    ["Who defeated Goliath?","David",["Saul","Samuel","Joseph"],"David defeated Goliath with a sling and a stone."],
    ["What is the first book of the Bible?","Genesis",["Exodus","Matthew","Psalms"],"Genesis is the first book of the Bible."],
    ["Who betrayed Jesus?","Judas Iscariot",["Peter","John","Thomas"],"Judas Iscariot betrayed Jesus."],
    ["Who was swallowed by a great fish?","Jonah",["Elijah","Isaiah","Daniel"],"Jonah was swallowed by a great fish."],
    ["What did Jesus use to feed the five thousand?","Five loaves and two fish",["Two loaves","Seven fish","Ten baskets"],"Jesus used five loaves and two fish."],
    ["Who received the Ten Commandments?","Moses",["Noah","Adam","Paul"],"Moses received the Ten Commandments."]
  ],

  "Religious Studies": [
    ["Who built the ark in the Bible?","Noah",["Moses","David","Abraham"],"Noah built the ark."],
    ["What is the first book of the Bible?","Genesis",["Exodus","Psalms","Matthew"],"Genesis is the first book of the Bible."],
    ["Who was the mother of Jesus?","Mary",["Ruth","Esther","Martha"],"Mary was the mother of Jesus."],
    ["What is a place of Christian worship called?","Church",["Mosque","Temple only","Market"],"Christians commonly worship in a church."],
    ["Who led the Israelites out of Egypt?","Moses",["David","Solomon","Jonah"],"Moses led the Israelites out of Egypt."],
    ["What is prayer?","Communicating with God",["Playing a game","Cooking food","Reading a map"],"Prayer is a form of communication with God."],
    ["Who defeated Goliath?","David",["Saul","Samuel","Joseph"],"David defeated Goliath."],
    ["What is the last book of the Bible?","Revelation",["Genesis","Acts","Romans"],"Revelation is the final book of the Bible."],
    ["Who betrayed Jesus?","Judas Iscariot",["Peter","John","Luke"],"Judas Iscariot betrayed Jesus."],
    ["What is the holy book of Christianity?","The Bible",["The dictionary","An atlas","A newspaper"],"The Bible is the holy book of Christianity."]
  ],

  "Igbo": [
    ["What does 'Nne' mean in Igbo?","Mother",["Father","Child","Friend"],"Nne means mother."],
    ["What does 'Mmiri' mean?","Water",["Food","Fire","House"],"Mmiri means water."],
    ["What does 'Ụtụtụ' mean?","Morning",["Night","Evening","Afternoon"],"Ụtụtụ means morning."],
    ["What does 'Nna' mean?","Father",["Mother","Brother","Sister"],"Nna means father."],
    ["What does 'Ụlọ' mean?","House",["Market","School","River"],"Ụlọ means house."],
    ["What does 'Anyị' mean?","We",["You","They","He"],"Anyị means we."],
    ["What does 'Nnọọ' mean?","Welcome",["Goodbye","Sorry","Please"],"Nnọọ is a welcoming greeting."],
    ["What does 'anyị na-aga' mean?","We are going",["We are eating","We are sleeping","We are reading"],"Anyị na-aga means we are going."],
    ["What does 'Daalụ' mean?","Thank you",["Good morning","Goodbye","Come here"],"Daalụ means thank you."],
    ["What does 'anyị hụrụ gị n'anya' mean?","We love you",["We know you","We see you","We greet you"],"It means we love you."]
  ]
};

// Convert question records into quiz objects.
function convertBank(records) {
  return records.map(record => ({
    q: record[0],
    a: [record[1], ...record[2]],
    correct: 0,
    explanation: record[3]
  }));
}

const puridoreQuestionBanks = {};

Object.keys(PURIDORE_BANKS).forEach(name => {
  puridoreQuestionBanks[name] = convertBank(PURIDORE_BANKS[name]);
});

// Add more real questions to any subject using this function.
// Example:
// registerSubjectQuestions("Biology", [
//   ["What is the basic unit of life?","Cell",["Tissue","Organ","System"],"The cell is the basic unit of life."]
// ]);

function registerSubjectQuestions(subject, records) {
  if (!subject || !Array.isArray(records)) return false;

  puridoreQuestionBanks[subject] = convertBank(records);
  return true;
}

// Starter practice prompts for subjects awaiting their own
// researched question banks. These are not counted as authored
// subject-specific questions.
function makePracticeQuestion(subject, number) {
  return {
    q: `Practice ${number}: Which habit helps you learn ${subject}?`,
    a: [
      "Study, practise and understand the topic",
      "Avoid reading",
      "Ignore corrections",
      "Never ask questions"
    ],
    correct: 0,
    explanation:
      `Regular practice and understanding help learners improve in ${subject}.`
  };
}

function getSubjectBank(subject) {
  if (puridoreQuestionBanks[subject]) {
    return puridoreQuestionBanks[subject];
  }

  return Array.from({ length: 20 }, (_, index) =>
    makePracticeQuestion(subject, index + 1)
  );
}

// =====================================================
// WORDS AND WONDER FACTS
// =====================================================

const words = [
  ["Curiosity","A strong desire to learn or know something."],
  ["Innovation","A new idea, method, or invention."],
  ["Resilience","The ability to recover after difficulties."],
  ["Universe","All of space, time, matter, and energy."],
  ["Empathy","Understanding how another person may feel."],
  ["Creativity","Using imagination to make something new."]
];

const facts = [
  "🐙 An octopus has three hearts!",
  "🌍 Earth is the only planet currently known to support life.",
  "🐝 Bees communicate through movements called waggle dances.",
  "🦒 A giraffe has seven neck bones, the same number as humans.",
  "🌊 The Pacific Ocean is the largest ocean on Earth.",
  "🪐 Saturn has a spectacular system of rings.",
  "🦋 Butterflies taste using sensors on their feet."
];

// =====================================================
// SAVE AND LOAD
// =====================================================

function saveData() {
  try {
    localStorage.setItem(
      "puridoreExplorer",
      JSON.stringify(explorer)
    );
  } catch (error) {
    console.log("Progress could not be saved.");
  }
}

function loadData() {
  try {
    const saved = localStorage.getItem("puridoreExplorer");

    if (saved) {
      explorer = { ...explorer, ...JSON.parse(saved) };
      selectedAvatar = explorer.avatar;
      return true;
    }
  } catch (error) {
    console.log("No saved explorer profile found.");
  }

  return false;
}

// =====================================================
// CONFETTI
// =====================================================

function confetti(amount = 100) {
  const layer = $("confettiLayer");
  if (!layer) return;

  const colors = [
    "#ff5eaa", "#8e65f5", "#ffce45",
    "#43c9a4", "#49a9ff", "#ff875e"
  ];

  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("i");

    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 1.2 + "s";
    piece.style.animationDuration =
      (2 + Math.random() * 1.8) + "s";
    piece.style.transform =
      `rotate(${Math.random() * 360}deg)`;

    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

// =====================================================
// TOAST NOTIFICATIONS
// =====================================================

let toastTimer;

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// =====================================================
// ACHIEVEMENTS
// =====================================================

function updateAchievements() {
  const achievements = [
    ["First Steps", "Complete your first quiz", explorer.quizzes >= 1],
    ["Brain Booster", "Earn 50 XP", explorer.xp >= 50],
    ["Game Champion", "Play 3 games", explorer.games >= 3],
    ["Super Explorer", "Complete 5 quizzes", explorer.quizzes >= 5]
  ];

  let newBadges = [];

  achievements.forEach(([name, description, done]) => {
    if (done && !explorer.badges.includes(name)) {
      explorer.badges.push(name);
      newBadges.push(name);
    }
  });

  if (newBadges.length > 0) {
    saveData();
    confetti(45);

    newBadges.forEach(name => {
      showToast(`🏅 New badge unlocked: ${name}!`);
    });
  }

  const list = $("achievementList");

  if (list) {
    list.innerHTML = achievements.map(
      ([name, description, done]) => `
        <div class="achievement ${done ? "unlocked" : ""}">
          ${done ? "🏆" : "🔒"} ${name} — ${description}
          ${done ? "✓" : ""}
        </div>
      `
    ).join("");
  }
}

// =====================================================
// DASHBOARD STATS
// =====================================================

function updateStats() {
  if ($("topXP")) $("topXP").textContent = explorer.xp;
  if ($("xpCount")) $("xpCount").textContent = explorer.xp;
  if ($("badgeCount")) $("badgeCount").textContent = explorer.badges.length;
  if ($("learnedCount")) $("learnedCount").textContent = explorer.quizzes;
  if ($("gamesCount")) $("gamesCount").textContent = explorer.games;

  updateAchievements();

  if ($("badgeCount")) {
    $("badgeCount").textContent = explorer.badges.length;
  }
}

function addXP(points, message) {
  explorer.xp += points;
  saveData();
  updateStats();
  showToast(`⭐ +${points} XP! ${message || ""}`);
}

// =====================================================
// SUBJECT DISPLAY AND SEARCH
// =====================================================

function renderSubjects() {
  const search = $("subjectSearch")
    ? $("subjectSearch").value.toLowerCase().trim()
    : "";

  const filtered = subjects.filter(([name, category]) => {
    const matchesCategory =
      activeCategory === "All" || category === activeCategory;

    const matchesSearch =
      name.toLowerCase().includes(search) ||
      category.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  if ($("subjectCount")) {
    $("subjectCount").textContent =
      `Showing ${filtered.length} subjects to explore`;
  }

  if ($("subjectGrid")) {
    $("subjectGrid").innerHTML = filtered.length
      ? filtered.map(([name, category, emoji]) => `
          <button class="subject-card"
            data-subject="${name.replace(/"/g, "&quot;")}">
            <span>${emoji}</span>
            <b>${name}</b>
            <small>${category}</small>
          </button>
        `).join("")
      : `<p>No subjects found. Try another search! 🔍</p>`;
  }
}

// =====================================================
// PROFILE AND WELCOME
// =====================================================

function showWelcome() {
  const groups = {
    little: "our Little Explorer! 🌈",
    young: "a Young Explorer! 🌟",
    future: "a Future Builder! 🚀",
    adult: "a University & Adult Explorer! 🎓"
  };

  if ($("welcomeAvatar")) {
    $("welcomeAvatar").textContent = explorer.avatar;
  }

  if ($("welcomeTitle")) {
    $("welcomeTitle").textContent = `Welcome, ${explorer.name}!`;
  }

  if ($("welcomeText")) {
    $("welcomeText").textContent =
      `You are ${groups[explorer.age] || "an Explorer!"} Your learning adventure begins now!`;
  }

  if ($("welcomeCard")) $("welcomeCard").classList.remove("hidden");
  if ($("profilePanel")) $("profilePanel").classList.ad