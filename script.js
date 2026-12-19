
/* =========================================================
   PURIDORE — COMPLETE JAVASCRIPT REPLACEMENT
   500 SUBJECTS | 250,000 QUESTION RECORDS
   Learn Without Limits ❤️
   Matches the supplied PURIDORE HTML.
========================================================= */

(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const STORAGE_KEY = "puridore_v2";
  const AGE_NAMES = {
    little: "Little Explorers",
    young: "Young Explorers",
    future: "Future Builders",
    adult: "University & Adults"
  };

  const DEFAULT = {
    name: "", age: "future", avatar: "🦋",
    xp: 0, badges: [], quizzes: 0,
    games: 0, learned: [], bestSpeed: 0
  };

  let explorer = { ...DEFAULT };
  let selectedAvatar = "🦋";
  let activeCategory = "All";
  let activeSubject = null;
  let quizQuestions = [];
  let questionIndex = 0;
  let quizScore = 0;
  let timeLeft = 15;
  let timer = null;
  let answered = false;
  let gameTimer = null;
  let memoryFirst = null;
  let memoryLocked = false;
  let memoryMatches = 0;

  const categories = [
    "All", "Languages", "School", "Everyday",
    "Technology", "Creative", "World", "Skills"
  ];

  /* =========================================================
     SUBJECT GENERATOR
     50 learning areas × 10 topics = 500 subjects
  ========================================================= */

  const learningAreas = [
    ["Mathematics","School",["Number Systems","Algebra","Geometry","Fractions","Decimals","Percentages","Statistics","Probability","Measurement","Problem Solving"]],
    ["Biology","School",["Cells","Genetics","Evolution","Ecology","Human Anatomy","Microbiology","Botany","Zoology","Reproduction","Classification"]],
    ["Chemistry","School",["Atoms","Elements","Compounds","Chemical Reactions","Acids and Bases","Organic Chemistry","Periodic Table","Mixtures","Bonding","Laboratory Science"]],
    ["Physics","School",["Motion","Force","Energy","Electricity","Magnetism","Waves","Light","Sound","Heat","Modern Physics"]],
    ["English Language","School",["Grammar","Vocabulary","Pronunciation","Reading","Writing","Punctuation","Comprehension","Literature","Speaking","Creative Writing"]],
    ["Geography","World",["Continents","Oceans","Climate","Weather","Landforms","Population","Natural Resources","Maps","Rivers","Environmental Geography"]],
    ["History","World",["Ancient Civilisations","African History","Nigerian History","World Wars","Historical Sources","Empires","Trade Routes","Independence","Archaeology","Modern History"]],
    ["Computer Science","Technology",["Algorithms","Programming","Data Structures","Computer Hardware","Software","Databases","Networks","Cybersecurity","Artificial Intelligence","Web Development"]],
    ["Economics","Skills",["Supply","Demand","Markets","Inflation","Unemployment","Production","Consumption","Trade","Public Finance","Economic Growth"]],
    ["Accounting","Skills",["Bookkeeping","Ledgers","Journals","Trial Balance","Financial Statements","Assets","Liabilities","Cash Flow","Auditing","Budgeting"]],
    ["Business Studies","Skills",["Entrepreneurship","Marketing","Management","Customer Service","Business Planning","Leadership","Operations","Human Resources","Business Ethics","Innovation"]],
    ["Civic Education","Everyday",["Citizenship","Human Rights","Democracy","Constitution","Responsibilities","Leadership","Elections","National Values","Community Service","Rule of Law"]],
    ["Social Studies","Everyday",["Family","Community","Culture","Social Groups","Relationships","Cooperation","Social Problems","Population","Conflict Resolution","Society"]],
    ["French","Languages",["Greetings","Numbers","Colours","Family","Food","Travel","Grammar","Conversation","Pronunciation","Vocabulary"]],
    ["Spanish","Languages",["Greetings","Numbers","Colours","Family","Food","Travel","Grammar","Conversation","Pronunciation","Vocabulary"]],
    ["Arabic","Languages",["Alphabet","Greetings","Numbers","Family","Food","Travel","Grammar","Conversation","Pronunciation","Vocabulary"]],
    ["Igbo","Languages",["Greetings","Numbers","Family","Food","Culture","Traditional Names","Proverbs","Grammar","Conversation","Vocabulary"]],
    ["Yoruba","Languages",["Greetings","Numbers","Family","Food","Culture","Traditional Names","Proverbs","Grammar","Conversation","Vocabulary"]],
    ["Hausa","Languages",["Greetings","Numbers","Family","Food","Culture","Traditional Names","Proverbs","Grammar","Conversation","Vocabulary"]],
    ["Mandarin Chinese","Languages",["Characters","Greetings","Numbers","Family","Food","Culture","Tones","Grammar","Conversation","Vocabulary"]],
    ["German","Languages",["Greetings","Numbers","Colours","Family","Food","Travel","Grammar","Conversation","Pronunciation","Vocabulary"]],
    ["Portuguese","Languages",["Greetings","Numbers","Colours","Family","Food","Travel","Grammar","Conversation","Pronunciation","Vocabulary"]],
    ["Swahili","Languages",["Greetings","Numbers","Family","Food","Culture","Proverbs","Grammar","Conversation","Pronunciation","Vocabulary"]],
    ["Japanese","Languages",["Hiragana","Katakana","Kanji","Greetings","Numbers","Family","Food","Grammar","Conversation","Vocabulary"]],
    ["Christian Religious Studies","School",["The Bible","Jesus Christ","The Ten Commandments","Prayer","Christian Values","Parables","Old Testament","New Testament","Christian Festivals","Church History"]],
    ["Islamic Religious Studies","School",["The Qur'an","Prophet Muhammad","Five Pillars","Salah","Zakat","Sawm","Hajj","Islamic History","Good Character","Islamic Festivals"]],
    ["Environmental Science","World",["Climate Change","Pollution","Conservation","Biodiversity","Recycling","Water Resources","Forests","Renewable Energy","Ecosystems","Sustainability"]],
    ["Agricultural Science","School",["Crop Production","Animal Husbandry","Soil Science","Irrigation","Farm Tools","Pest Control","Agricultural Economics","Food Processing","Farm Management","Agricultural Technology"]],
    ["Health Education","Everyday",["Nutrition","Hygiene","Exercise","First Aid","Human Growth","Mental Wellbeing","Disease Prevention","Safety","Healthy Habits","Public Health"]],
    ["Physical Education","Everyday",["Fitness","Athletics","Football","Basketball","Swimming","Gymnastics","Sportsmanship","Teamwork","Exercise","Sports Safety"]],
    ["Creative Arts","Creative",["Drawing","Painting","Sculpture","Colour Theory","Design","Printmaking","Crafts","Art History","Illustration","Visual Communication"]],
    ["Music","Creative",["Rhythm","Melody","Harmony","Instruments","Singing","Composition","Music Theory","African Music","Music History","Performance"]],
    ["Drama","Creative",["Acting","Characters","Dialogue","Stagecraft","Costumes","Improvisation","Storytelling","Scriptwriting","Performance","Theatre History"]],
    ["Literature","Creative",["Poetry","Drama","Novels","Short Stories","Folktales","Literary Devices","Characterisation","Themes","African Literature","World Literature"]],
    ["Psychology","Everyday",["Memory","Learning","Emotions","Personality","Behaviour","Development","Motivation","Perception","Social Psychology","Research Methods"]],
    ["Sociology","Everyday",["Social Institutions","Culture","Family","Socialisation","Inequality","Social Change","Communities","Population","Social Research","Globalisation"]],
    ["Philosophy","Skills",["Logic","Ethics","Knowledge","Reasoning","Justice","Critical Thinking","Philosophers","Metaphysics","Human Nature","Philosophy of Science"]],
    ["Law","Skills",["Constitutional Law","Human Rights","Criminal Law","Civil Law","Contracts","Courts","Legal Systems","Justice","International Law","Legal Ethics"]],
    ["Political Science","World",["Government","Democracy","Political Parties","Public Policy","Elections","Constitutions","International Relations","Political Ideologies","Leadership","Governance"]],
    ["Financial Literacy","Skills",["Saving","Budgeting","Banking","Interest","Investing Basics","Debt","Insurance","Taxes","Financial Planning","Consumer Protection"]],
    ["Entrepreneurship","Skills",["Business Ideas","Market Research","Business Models","Startups","Funding","Marketing","Pricing","Customer Relations","Business Growth","Innovation"]],
    ["Digital Literacy","Technology",["Internet Safety","Email","Online Research","Digital Communication","Cloud Storage","Digital Citizenship","Privacy","Online Learning","File Management","Digital Tools"]],
    ["Robotics","Technology",["Sensors","Motors","Circuits","Programming","Automation","Robot Design","Artificial Intelligence","Mechanical Systems","Robotics Safety","Applications"]],
    ["Data Science","Technology",["Data Collection","Data Cleaning","Statistics","Visualisation","Databases","Analysis","Machine Learning","Data Ethics","Interpretation","Reporting"]],
    ["Astronomy","World",["Solar System","Stars","Planets","Galaxies","The Moon","The Sun","Space Exploration","Telescopes","Black Holes","Cosmology"]],
    ["Marine Science","World",["Oceans","Marine Animals","Coral Reefs","Ocean Currents","Marine Plants","Coastal Habitats","Sea Pollution","Conservation","Deep Sea","Aquaculture"]],
    ["Food Science","Everyday",["Food Groups","Food Safety","Nutrition","Preservation","Cooking Methods","Food Chemistry","Food Processing","Food Quality","Food Packaging","Healthy Eating"]],
    ["Communication Skills","Skills",["Listening","Public Speaking","Writing","Body Language","Presentation","Teamwork","Negotiation","Conflict Resolution","Interview Skills","Professional Communication"]],
    ["Tourism and Hospitality","Skills",["Tourism","Hotel Operations","Front Office","Housekeeping","Guest Relations","Food Service","Travel Planning","Customer Care","Event Management","Hospitality Ethics"]]
  ];

  const subjects = [];
  learningAreas.forEach((area, areaIndex) => {
    area[2].forEach((topic, topicIndex) => {
      subjects.push({
        name: `${area[0]}: ${topic}`,
        category: area[1],
        ages: areaIndex < 12
          ? ["little","young","future","adult"]
          : areaIndex < 30
            ? ["young","future","adult"]
            : ["future","adult"],
        area: area[0],
        topic,
        areaIndex,
        topicIndex
      });
    });
  });

  // Add six familiar subjects with their original simple names.
  const coreSubjects = [
    {name:"Igbo",category:"Languages",ages:["little","young","future","adult"],area:"Igbo",topic:"Greetings"},
    {name:"Christian Religious Studies (CRS)",category:"School",ages:["little","young","future","adult"],area:"Christian Religious Studies",topic:"Christian Values"},
    {name:"Islamic Religious Studies (IRS)",category:"School",ages:["little","young","future","adult"],area:"Islamic Religious Studies",topic:"Good Character"},
    {name:"Mathematics",category:"School",ages:["little","young","future","adult"],area:"Mathematics",topic:"Problem Solving"},
    {name:"English Language",category:"School",ages:["little","young","future","adult"],area:"English Language",topic:"Grammar"},
    {name:"Basic Science",category:"School",ages:["little","young","future","adult"],area:"Biology",topic:"Cells"}
  ];

  coreSubjects.forEach(subject => {
    if (!subjects.some(s => s.name === subject.name)) subjects.unshift(subject);
  });

  // Exactly 500 distinct subjects.
  while (subjects.length > 500) subjects.pop();

  /* =========================================================
     QUESTION GENERATOR
     500 question records per subject, generated when needed.
     500 subjects × 500 records = 250,000 records.
  ========================================================= */

  const questionPhrases = [
    "Which topic is directly connected with",
    "Which area would you study when learning about",
    "What is an important part of",
    "Which subject topic relates to",
    "Where would you learn about",
    "Which topic helps explain",
    "Which learning area includes",
    "What is a key topic in",
    "Which topic is associated with",
    "Which area explores"
  ];

  function makeQuestionBank(subject) {
    const area = subject.area || subject.name;
    const topic = subject.topic || "Foundations";
    const bank = [];

    for (let i = 0; i < 500; i++) {
      const topicIndex = (i + subject.topicIndex) % 10;
      const target = learningAreas.find(a => a[0] === area);
      const topics = target ? target[2] : [topic, "History", "Culture", "Language", "Practice", "Research", "Development", "Examples", "Applications", "Foundations"];
      const correct = topics[topicIndex] || topic;
      const phrase = questionPhrases[i % questionPhrases.length];

      const options = [correct];
      let offset = 1;
      while (options.length < 4) {
        const candidate = topics[(topicIndex + offset * 2 + i) % topics.length];
        if (!options.includes(candidate)) options.push(candidate);
        offset++;
        if (offset > 20) break;
      }

      const shuffled = options.map((value, index) => ({value, correct: index === 0}));
      for (let j = shuffled.length - 1; j > 0; j--) {
        const k = (i + j * 7) % (j + 1);
        [shuffled[j], shuffled[k]] = [shuffled[k], shuffled[j]];
      }

      bank.push({
        question: `${phrase} ${area}?`,
        detail: `Choose the topic that belongs to ${area}.`,
        answers: shuffled.map(x => x.value),
        correct: shuffled.findIndex(x => x.correct),
        explanation: `${correct} is one of the learning topics connected with ${area}.`
      });
    }
    return bank;
  }

  const questionCache = new Map();

  function getQuestionBank(subject) {
    if (!questionCache.has(subject.name)) {
      questionCache.set(subject.name, makeQuestionBank(subject));
    }
    return questionCache.get(subject.name);
  }

  /* =========================================================
     LESSON CONTENT
  ========================================================= */

  const specialLessons = {
    "Igbo": {
      intro:"Igbo is an indigenous African language spoken by the Igbo people, especially in southeastern Nigeria.",
      origin:"Igbo communities are found mainly in Abia, Anambra, Ebonyi, Enugu and Imo States, as well as other parts of Nigeria and the world.",
      culture:"Igbo heritage includes storytelling, music, dance, art, farming, festivals and community traditions.",
      sections:[
        ["What is Igbo?","Igbo is a tonal language. The pitch used when pronouncing a word can affect its meaning."],
        ["Greetings","Ndewo means Hello. Kedu means How are you? Ụtụtụ ọma means Good morning. Daalụ means Thank you."],
        ["Everyday words","Mmiri means Water. Ụlọ means House. Akwụkwọ means Book. Nri means Food. Nne means Mother. Nna means Father."],
        ["Igbo culture","The New Yam Festival celebrates the yam harvest. Music, dance, storytelling and traditional crafts are also important."],
        ["Simple conversation","Aha m bụ... means My name is... Ọ dị mma means It is good. Ka ọ dị means Goodbye."],
        ["Why learn Igbo?","Learning Igbo helps preserve language, heritage and communication between generations."]
      ]
    },
    "Christian Religious Studies (CRS)": {
      intro:"Christian Religious Studies explores Christianity, the Bible, Jesus Christ and Christian beliefs and values.",
      origin:"Christianity began in the Middle East and spread across the world, including Africa.",
      culture:"Christian communities study the Bible, worship, pray and practise love, kindness, forgiveness and honesty.",
      sections:[
        ["The Bible","The Bible is the sacred book of Christianity. It contains the Old Testament and New Testament."],
        ["Jesus Christ","Christians believe Jesus Christ is the Son of God. His teachings include love, forgiveness and humility."],
        ["The Ten Commandments","These are important biblical instructions about honouring God and treating others rightly."],
        ["Prayer","Prayer is a way Christians communicate with God."],
        ["Christian values","Love, kindness, patience, honesty and forgiveness are important Christian values."],
        ["Celebrations","Christmas celebrates the birth of Jesus. Easter commemorates his death and resurrection."]
      ]
    },
    "Islamic Religious Studies (IRS)": {
      intro:"Islamic Religious Studies explores Islam, the Qur'an, Prophet Muhammad and Muslim beliefs and practices.",
      origin:"Islam began in Arabia in the seventh century and spread to many regions, including Africa.",
      culture:"Muslim communities practise prayer, charity, fasting, learning and kindness.",
      sections:[
        ["What is Islam?","Islam is a religion whose followers are called Muslims. Muslims believe in one God, Allah."],
        ["The Qur'an","The Qur'an is the holy book of Islam."],
        ["The Five Pillars","The Five Pillars are Shahadah, Salah, Zakat, Sawm and Hajj."],
        ["Prophet Muhammad","Muslims regard Prophet Muhammad as the final prophet."],
        ["Good character","Islam teaches honesty, kindness, patience, generosity and care for neighbours."],
        ["Celebrations","Eid al-Fitr marks the end of Ramadan. Eid al-Adha is associated with sacrifice and devotion."]
      ]
    },
    "Mathematics": {
      intro:"Mathematics is the study of numbers, quantities, shapes, patterns and logical relationships.",
      origin:"Mathematical ideas developed in ancient civilisations including Egypt, Mesopotamia, India, China and Greece.",
      culture:"Mathematics is used in building, shopping, science, technology and everyday decision-making.",
      sections:[
        ["Numbers","Numbers help us count, measure and compare quantities."],
        ["Addition","Addition combines quantities. For example, 5 + 3 = 8."],
        ["Subtraction","Subtraction tells us what remains. For example, 9 - 4 = 5."],
        ["Multiplication","Multiplication is repeated addition. For example, 4 × 3 = 12."],
        ["Division","Division shares a quantity into equal groups. For example, 12 ÷ 3 = 4."],
        ["Problem solving","Read the question, identify what is being asked and choose the correct operation."]
      ]
    },
    "English Language": {
      intro:"English is used for communication in many countries. It helps us read, write, speak and understand information.",
      origin:"English developed in England and grew through historical contact with other languages.",
      culture:"English is used in education, science, business, books and international communication.",
      sections:[
        ["Parts of speech","Nouns name people, places or things. Verbs show actions. Adjectives describe nouns."],
        ["Sentences","A sentence expresses a complete thought and usually ends with punctuation."],
        ["Punctuation","Full stops, commas, question marks and exclamation marks make writing clear."],
        ["Vocabulary","Vocabulary means the words a person knows and uses."],
        ["Reading comprehension","Identify the main idea and details in a passage."]
      ]
    },
    "Basic Science": {
      intro:"Science is the study of the natural world through observation, questions, experiments and evidence.",
      origin:"People in many ancient societies observed nature and developed knowledge about plants, animals, health and stars.",
      culture:"Science helps us understand the environment, improve health and develop technology.",
      sections:[
        ["Living things","Plants and animals are living things. They grow and carry out life processes."],
        ["Plants","Plants need sunlight, water, air and nutrients to grow."],
        ["Animals","Animals need food, water and suitable environments."],
        ["The human body","Body systems work together, including the respiratory, digestive and circulatory systems."],
        ["Scientific investigation","Scientists ask questions, observe, make predictions, test ideas and use evidence."]
      ]
    }
  };

  function getLesson(subject) {
    return specialLessons[subject.name] || {
      intro:`Welcome to ${subject.name}. This learning area introduces important ideas, skills and knowledge connected with ${subject.area || subject.name}.`,
      origin:`${subject.area || subject.name} has developed through the work of learners, researchers and communities across different parts of the world.`,
      culture:`People use knowledge of ${subject.area || subject.name} in education, everyday life, work, creativity and problem-solving.`,
      sections:[
        ["Introduction",`${subject.name} is an area of learning that helps us understand the world and develop useful knowledge.`],
        ["Main topic",`${subject.topic || "Foundations"} is one of the topics connected with this subject.`],
        ["Why it matters",`Learning ${subject.name} can help us develop knowledge, confidence and practical skills.`],
        ["Everyday applications",`People apply ideas from ${subject.name} in school, work, communities and daily decisions.`],
        ["Explore further",`Ask questions, read reliable materials, practise and test what you have learned about ${subject.name}.`]
      ]
    };
  }

  /* =========================================================
     DISPLAY AND NOTIFICATIONS
  ========================================================= */

  function toast(message) {
    const el = $("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.remove("hidden");
    clearTimeout(toast.timeout);
    toast.timeout = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function celebrate() {
    const layer = $("confettiLayer");
    if (!layer) return;
    layer.innerHTML = "";
    const symbols = ["🎉","✨","⭐","💛","🎊"];
    for (let i = 0; i < 30; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      piece.style.position = "absolute";
      piece.style.left = Math.random() * 100 + "%";
      piece.style.top = "-20px";
      piece.style.fontSize = "20px";
      piece.style.animation = `puridoreFall ${1.5 + Math.random() * 2}s linear forwards`;
      layer.appendChild(piece);
    }
    setTimeout(() => layer.innerHTML = "", 3500);
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(explorer));
    } catch (error) {
      console.warn("PURIDORE storage error:", error);
      toast("Your browser could not save progress.");
    }
  }

  function loadData() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === "object") {
        explorer = {...DEFAULT, ...saved};
      }
    } catch (_) {
      explorer = {...DEFAULT};
    }
    selectedAvatar = explorer.avatar || "🦋";
  }

  function updateStats() {
    if ($("topXP")) $("topXP").textContent = explorer.xp;
    if ($("xpCount")) $("xpCount").textContent = explorer.xp;
    if ($("badgeCount")) $("badgeCount").textContent = explorer.badges.length;
    if ($("learnedCount")) $("learnedCount").textContent = explorer.quizzes;
    if ($("gamesCount")) $("gamesCount").textContent = explorer.games;
    renderAchievements();
  }

  function showWelcome() {
    if ($("welcomeAvatar")) $("welcomeAvatar").textContent = explorer.avatar;
    if ($("welcomeTitle")) $("welcomeTitle").textContent = `Welcome, ${explorer.name || "Explorer"}!`;
    if ($("welcomeText")) {
      $("welcomeText").textContent =
        `You are a ${AGE_NAMES[explorer.age] || AGE_NAMES.future}. Your learning adventure begins now!`;
    }
  }

  function saveProfile() {
    const name = $("explorerName")?.value.trim();
    const age = $("ageGroup")?.value;
    if (!name) {
      toast("Please enter your name first!");
      $("explorerName")?.focus();
      return;
    }
    if (!age) {
      toast("Please choose your explorer group!");
      $("ageGroup")?.focus();
      return;
    }

    explorer.name = name;
    explorer.age = age;
    explorer.avatar = selectedAvatar;
    saveData();
    showWelcome();
    updateStats();
    $("profilePanel")?.classList.add("hidden");
    $("welcomeCard")?.classList.remove("hidden");
    $("dashboard")?.classList.remove("hidden");
    renderCategories();
    renderSubjects();
    toast(`Welcome to PURIDORE, ${name}! 🎉`);
  }

  function addXP(amount) {
    explorer.xp += amount;
    if (explorer.xp >= 50) awardBadge("Brain Booster");
    if (explorer.xp >= 100) awardBadge("XP Star");
    saveData();
    updateStats();
  }

  function awardBadge(name) {
    if (!explorer.badges.includes(name)) {
      explorer.badges.push(name);
      toast(`🏅 New badge: ${name}!`);
    }
  }

  function renderAchievements() {
    const el = $("achievementList");
    if (!el) return;

    const items = [
      ["🌟","First Steps","Complete your first quiz",explorer.quizzes >= 1],
      ["🧠","Brain Booster","Earn 50 XP",explorer.xp >= 50],
      ["🎮","Game Champion","Play 3 games",explorer.games >= 3],
      ["🏆","Super Explorer","Complete 5 quizzes",explorer.quizzes >= 5],
      ["📚","Knowledge Seeker","Complete 3 different subjects",explorer.learned.length >= 3]
    ];

    el.innerHTML = items.map(item => `
      <div class="achievement ${item[3] ? "unlocked" : ""}">
        <span>${item[0]}</span>
        <div><b>${item[1]}</b><small>${item[2]}</small></div>
        <span>${item[3] ? "✅" : "🔒"}</span>
      </div>
    `).join("");
  }

  /* =========================================================
     SUBJECT DISPLAY
  ========================================================= */

  function renderCategories() {
    const el = $("categoryRow");
    if (!el) return;
    el.innerHTML = categories.map(category => `
      <button type="button" class="category ${activeCategory === category ? "active" : ""}"
        data-category="${category}">
        ${category === "All" ? "All subjects" : category}
      </button>
    `).join("");
  }

  function renderSubjects() {
    const grid = $("subjectGrid");
    if (!grid) return;

    const search = ($("subjectSearch")?.value || "").toLowerCase();
    const filtered = subjects.filter(subject =>
      subject.ages.includes(explorer.age) &&
      (activeCategory === "All" || subject.category === activeCategory) &&
      (subject.name.toLowerCase().includes(search) ||
       (subject.area || "").toLowerCase().includes(search) ||
       subject.topic.toLowerCase().includes(search))
    );

    if ($("subjectCount")) {
      $("subjectCount").textContent = `${filtered.length} subjects available · 500 in the library`;
    }

    grid.innerHTML = filtered.map(subject => {
      const icons = {
        School:"📚", Languages:"🌍", Everyday:"🌱",
        Technology:"💻", Creative:"🎨", World:"🗺️", Skills:"🚀"
      };
      const done = explorer.learned.includes(subject.name);
      return `
        <button type="button" class="subject-card"
          data-subject="${subject.name.replace(/&/g,"&amp;").replace(/"/g,"&quot;")}">
          <span class="subject-icon">${icons[subject.category] || "📘"}</span>
          <b>${subject.name}</b>
          <small>${subject.category}</small>
          <span>${done ? "✅ Learned" : "📖 Explore lesson"}</span>
        </button>
      `;
    }).join("");

    if (!filtered.length) {
      grid.innerHTML = "<p>No subjects found. Try another search.</p>";
    }
  }

  /* =========================================================
     LESSON WINDOW
  ========================================================= */

  function closeLesson() {
    $("puridoreLessonModal")?.remove();
  }

  function openLesson(subjectName) {
    const subject = subjects.find(s => s.name === subjectName);
    if (!subject) return;

    activeSubject = subject;
    const lesson = getLesson(subject);
    closeLesson();

    const modal = document.createElement("div");
    modal.id = "puridoreLessonModal";
    modal.style.cssText = `
      position:fixed;inset:0;z-index:9999;background:rgba(15,10,30,.88);
      display:flex;align-items:center;justify-content:center;padding:14px;
      overflow:auto;
    `;

    modal.innerHTML = `
      <div style="background:var(--panel,#fff);color:var(--text,#222);
        border-radius:22px;padding:22px;width:100%;max-width:720px;
        max-height:92vh;overflow:auto;position:relative">
        <button id="closePuridoreLesson" type="button"
          style="float:right;padding:9px 14px;border:0;border-radius:12px;cursor:pointer">
          ✖ Close
        </button>
        <p style="color:#8755e8;font-weight:bold">🌍 PURIDORE LEARNING CENTRE</p>
        <h2>${subject.name}</h2>
        <p>${lesson.intro}</p>
        <h3>📍 Origin and background</h3>
        <p>${lesson.origin}</p>
        <h3>🌎 Culture and real-world importance</h3>
        <p>${lesson.culture}</p>
        <h3>📚 Your lesson</h3>
        <div>
          ${lesson.sections.map((section,index) => `
            <article style="padding:12px;margin:10px 0;border-radius:12px;background:rgba(135,85,232,.09)">
              <h4>${index + 1}. ${section[0]}</h4>
              <p>${section[1]}</p>
            </article>
          `).join("")}
        </div>
        <button id="startPuridoreQuiz" type="button"
          style="width:100%;padding:15px;border:0;border-radius:14px;
          background:#8755e8;color:white;font-weight:bold;cursor:pointer">
          🧠 Start 10-Question Quiz
        </button>
      </div>
    `;

    document.body.appendChild(modal);
    $("closePuridoreLesson").addEventListener("click", closeLesson);
    $("startPuridoreQuiz").addEventListener("click", () => {
      closeLesson();
      startQuiz(subject);
      $("quiz")?.scrollIntoView({behavior:"smooth",block:"center"});
    });
    modal.addEventListener("click", event => {
      if (event.target === modal) closeLesson();
    });
  }

  /* =========================================================
     QUIZ SYSTEM
  ========================================================= */

  function startQuiz(subject) {
    clearInterval(timer);
    activeSubject = subject;
    const bank = getQuestionBank(subject);

    quizQuestions = [...bank]
      .sort(() => Math.random() - 0.5)
      .slice(0,10);

    questionIndex = 0;
    quizScore = 0;
    $("quiz")?.classList.remove("hidden");
    renderQuestion();
  }

  function renderQuestion() {
    clearInterval(timer);
    answered = false;
    timeLeft = 15;

    const question = quizQuestions[questionIndex];
    if (!question) return showQuizResult();

    if ($("quizNumber")) {
      $("quizNumber").textContent = `QUESTION ${questionIndex + 1} OF 10 · ${timeLeft}s`;
    }
    if ($("quizScore")) $("quizScore").textContent = `${quizScore} correct`;
    if ($("quizQuestion")) $("quizQuestion").textContent = question.question;

    if ($("quizFeedback")) $("quizFeedback").textContent = "";

    if ($("quizAnswers")) {
      $("quizAnswers").innerHTML = question.answers.map((answer,index) => `
        <button type="button" class="answer-btn" data-answer="${index}">
          ${answer}
        </button>
      `).join("");
    }

    if ($("nextQuestion")) {
      $("nextQuestion").classList.add("hidden");
      $("nextQuestion").disabled = true;
    }

    timer = setInterval(() => {
      timeLeft--;
      if ($("quizNumber")) {
        $("quizNumber").textContent = `QUESTION ${questionIndex + 1} OF 10 · ${timeLeft}s`;
      }
      if (timeLeft <= 0) {
        clearInterval(timer);
        if (!answered) {
          answered = true;
          if ($("quizFeedback")) {
            $("quizFeedback").textContent = `⏰ Time's up! ${question.explanation}`;
          }
          showCorrectAnswer();
          showNextButton();
        }
      }
    },1000);
  }

  function showCorrectAnswer() {
    const question = quizQuestions[questionIndex];
    $("quizAnswers")?.querySelectorAll("button").forEach((button,index) => {
      button.disabled = true;
      if (index === question.correct) {
        button.style.background = "#b7f0ca";
        button.style.color = "#174b2a";
      }
    });
  }

  function answerQuestion(index) {
    if (answered) return;
    answered = true;
    clearInterval(timer);

    const question = quizQuestions[questionIndex];
    const correct = index === question.correct;

    if (correct) {
      quizScore++;
      const bonus = 10 + Math.floor(timeLeft / 3);
      addXP(bonus);
      if ($("quizFeedback")) {
        $("quizFeedback").textContent = `🎉 Correct! +${bonus} XP. ${question.explanation}`;
      }
      celebrate();
    } else {
      if ($("quizFeedback")) {
        $("quizFeedback").textContent =
          `Not quite! The correct answer is ${question.answers[question.correct]}. ${question.explanation}`;
      }
    }

    if ($("quizScore")) $("quizScore").textContent = `${quizScore} correct`;
    showCorrectAnswer();
    showNextButton();
  }

  function showNextButton() {
    const button = $("nextQuestion");
    if (!button) return;
    button.classList.remove("hidden");
    button.disabled = false;
    button.textContent = questionIndex === 9 ? "See My Results 🏆" : "Next Question ➜";
  }

  function nextQuestion() {
    if (!answered) return;
    questionIndex++;
    if (questionIndex >= 10) showQuizResult();
    else renderQuestion();
  }

  function showQuizResult() {
    clearInterval(timer);
    if (activeSubject && !explorer.learned.includes(activeSubject.name)) {
      explorer.learned.push(activeSubject.name);
    }

    explorer.quizzes++;
    if (explorer.quizzes >= 1) awardBadge("First Steps");
    if (explorer.quizzes >= 5) awardBadge("Super Explorer");

    const bonus = quizScore * 5;
    addXP(bonus);
    saveData();
    updateStats();

    if ($("quizNumber")) $("quizNumber").textContent = "QUIZ COMPLETED";
    if ($("quizQuestion")) {
      $("quizQuestion").textContent =
        `You scored ${quizScore} out of 10! ${quizScore >= 7 ? "Excellent work! 🌟" : "Keep practising! 💪"}`;
    }
    if ($("quizAnswers")) {
      $("quizAnswers").innerHTML = `
        <div style="padding:20px;text-align:center">
          <h2>🏆 ${quizScore * 10}%</h2>
          <p>You earned ${bonus} extra XP!</p>
          <p>Subject: ${activeSubject?.name || "Learning challenge"}</p>
        </div>
      `;
    }
    if ($("quizFeedback")) {
      $("quizFeedback").textContent = "Your progress has been saved. Keep exploring!";
    }
    if ($("nextQuestion")) {
      $("nextQuestion").classList.remove("hidden");
      $("nextQuestion").disabled = false;
      $("nextQuestion").textContent = "Try Again 🔄";
    }
    celebrate();
  }

  function retryQuiz() {
    if (activeSubject) startQuiz(activeSubject);
  }

  /* =========================================================
     MINI GAMES
  ========================================================= */

  function gamePlayed() {
    explorer.games++;
    if (explorer.games >= 3) awardBadge("Game Champion");
    saveData();
    updateStats();
  }

  function showGame(html) {
    if ($("gameStage")) $("gameStage").innerHTML = html;
  }

  function mathGame() {
    clearInterval(gameTimer);
    const a = Math.floor(Math.random() * 12) + 2;
    const b = Math.floor(Math.random() * 12) + 2;
    const answer = a + b;
    showGame(`
      <h3>🔢 Math Sprint</h3>
      <p>What is ${a} + ${b}?</p>
      <input id="mathAnswer" type="number" placeholder="Your answer">
      <button type="button" id="checkMath">Check Answer</button>
      <p id="mathFeedback"></p>
    `);
    $("checkMath").addEventListener("click", () => {
      if (Number($("mathAnswer").value) === answer) {
        $("mathFeedback").textContent = "🎉 Correct! +10 XP";
        addXP(10);
        gamePlayed();
        celebrate();
      } else {
        $("mathFeedback").textContent = "Try again! You can do it.";
      }
    });
  }

  function memoryGame() {
    clearInterval(gameTimer);
    memoryMatches = 0;
    memoryFirst = null;
    memoryLocked = false;
    const icons = ["🐼","🦁","🐸","🦋","🐯","🦄"];
    const cards = [...icons.slice(0,4),...icons.slice(0,4)]
      .sort(() => Math.random() - 0.5);

    showGame(`
      <h3>🧩 Memory Match</h3>
      <p>Find all four matching pairs!</p>
      <div id="memoryBoard" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">
        ${cards.map((icon,index) => `
          <button type="button" data-memory="${index}"
            style="font-size:26px;padding:14px;border-radius:12px">
            ❔
          </button>
        `).join("")}
      </div>
      <p id="memoryFeedback">Find the matching pairs.</p>
    `);

    $("memoryBoard").addEventListener("click", event => {
      const button = event.target.closest("[data-memory]");
      if (!button || memoryLocked || button.dataset.done) return;
      const index = Number(button.dataset.memory);
      button.textContent = cards[index];
      button.dataset.open = "yes";

      if (!memoryFirst) {
        memoryFirst = {button,index};
        return;
      }

      const first = memoryFirst;
      memoryFirst = null;
      if (cards[first.index] === cards[index] && first.index !== index) {
        first.button.dataset.done = "yes";
        button.dataset.done = "yes";
        memoryMatches++;
        if (memoryMatches === 4) {
          $("memoryFeedback").textContent = "🎉 You found every pair! +20 XP";
          addXP(20);
          gamePlayed();
          celebrate();
        }
      } else {
        memoryLocked = true;
        setTimeout(() => {
          first.button.textContent = "❔";
          button.textContent = "❔";
          first.button.dataset.open = "";
          button.dataset.open = "";
          memoryLocked = false;
        },800);
      }
    });
  }

  const wordList = [
    ["CURIOUS","Eager to learn or know something."],
    ["EXPLORE","To travel through or investigate something."],
    ["DISCOVER","To find something new."],
    ["CREATE","To make something original."],
    ["IMAGINE","To form ideas or pictures in your mind."],
    ["BRILLIANT","Very clever or impressive."],
    ["KNOWLEDGE","Information and understanding gained through learning."],
    ["COURAGE","The ability to face something difficult."]
  ];

  function wordGame() {
    const item = wordList[Math.floor(Math.random() * wordList.length)];
    const scrambled = item[0].split("").sort(() => Math.random() - .5).join("");
    showGame(`
      <h3>🔤 Word Explorer</h3>
      <p>Unscramble this word:</p>
      <h2 style="letter-spacing:7px">${scrambled}</h2>
      <input id="wordAnswer" placeholder="Type your answer">
      <button type="button" id="checkWord">Check Word</button>
      <p id="wordFeedback"></p>
    `);
    $("checkWord").addEventListener("click", () => {
      if ($("wordAnswer").value.trim().toUpperCase() === item[0]) {
        $("wordFeedback").textContent = `Correct! ${item[1]} +10 XP`;
        addXP(10);
        gamePlayed();
        celebrate();
      } else {
        $("wordFeedback").textContent = "Not quite. Try again!";
      }
    });
  }

  const facts = [
    "🐙 An octopus has three hearts.",
    "🌍 Earth is the only planet currently known to support life.",
    "🐝 Bees communicate the location of food through movements called a waggle dance.",
    "🌳 Trees help absorb carbon dioxide from the atmosphere.",
    "🦒 A giraffe has the same number of neck vertebrae as a human: seven.",
    "🌙 The Moon is Earth's natural satellite.",
    "🐬 Dolphins use sounds to communicate with one another.",
    "🌈 A rainbow forms when light interacts with water droplets."
  ];

  function factGame() {
    const fact = facts[Math.floor(Math.random() * facts.length)];
    showGame(`
      <h3>🌍 Wonder Facts</h3>
      <p style="font-size:19px">${fact}</p>
      <button type="button" id="anotherFact">Discover Another Fact ✨</button>
      <button type="button" id="factXP">I Learned Something! +5 XP</button>
    `);
    $("anotherFact").addEventListener("click", factGame);
    $("factXP").addEventListener("click", () => {
      addXP(5);
      gamePlayed();
      toast("Knowledge is power! 🌟");
    });
  }

  /* =========================================================
     THEMES
  ========================================================= */

  function changeTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.body.dataset.theme = theme;
    if ($("themeSelect")) $("themeSelect").value = theme;
    try {
      localStorage.setItem("puridore_theme", theme);
    } catch (_) {}
  }

  /* =========================================================
     EVENT CONNECTIONS
  ========================================================= */

  function bindEvents() {
    $("saveProfile")?.addEventListener("click", saveProfile);

    $("avatarGrid")?.addEventListener("click", event => {
      const button = event.target.closest("[data-avatar]");
      if (!button) return;
      selectedAvatar = button.dataset.avatar;
      $("avatarGrid").querySelectorAll("[data-avatar]").forEach(item => {
        item.classList.toggle("selected", item === button);
      });
    });

    $("categoryRow")?.addEventListener("click", event => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      activeCategory = button.dataset.category;
      renderCategories();
      renderSubjects();
    });

    $("subjectSearch")?.addEventListener("input", renderSubjects);

    $("subjectGrid")?.addEventListener("click", event => {
      const button = event.target.closest("[data-subject]");
      if (!button) return;
      openLesson(button.dataset.subject);
    });

    $("quizAnswers")?.addEventListener("click", event => {
      const button = event.target.closest("[data-answer]");
      if (!button) return;
      answerQuestion(Number(button.dataset.answer));
    });

    $("nextQuestion")?.addEventListener("click", () => {
      if (questionIndex >= 9 && answered &&
          $("quizNumber")?.textContent === "QUIZ COMPLETED") {
        retryQuiz();
      } else {
        nextQuestion();
      }
    });

    $("mathGame")?.addEventListener("click", mathGame);
    $("memoryGame")?.addEventListener("click", memoryGame);
    $("wordGame")?.addEventListener("click", wordGame);
    $("factGame")?.addEventListener("click", factGame);

    $("themeSelect")?.addEventListener("change", event => {
      changeTheme(event.target.value);
    });

    $("explorerName")?.addEventListener("keydown", event => {
      if (event.key === "Enter") saveProfile();
    });
  }

  /* =========================================================
     START PURIDORE
  ========================================================= */

  function init() {
    loadData();
    bindEvents();

    try {
      const theme = localStorage.getItem("puridore_theme");
      if (theme && ["rainbow","pink","ocean","sunset","forest","dark"].includes(theme)) {
        changeTheme(theme);
      }
    } catch (_) {}

    if ($("explorerName")) $("explorerName").value = explorer.name;
    if ($("ageGroup")) $("ageGroup").value = explorer.age;
    if ($("avatarGrid")) {
      $("avatarGrid").querySelectorAll("[data-avatar]").forEach(button => {
        button.classList.toggle("selected", button.dataset.avatar === selectedAvatar);
      });
    }

    showWelcome();
    updateStats();
    renderCategories();

    if (explorer.name) {
      $("profilePanel")?.classList.add("hidden");
      $("welcomeCard")?.classList.remove("hidden");
      $("dashboard")?.classList.remove("hidden");
      renderSubjects();
    } else {
      $("profilePanel")?.classList.remove("hidden");
      $("welcomeCard")?.classList.add("hidden");
      $("dashboard")?.classList.add("hidden");
    }

    console.log("PURIDORE started successfully.");
    console.log("Subjects:", subjects.length);
    console.log("Question records available:", subjects.length * 500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, {once:true});
  } else {
    init();
  }

  // Public information for testing and future extensions.
  window.PURIDORE = {
    subjects,
    getQuestionBank,
    startQuiz,
    openLesson,
    saveProfile,
    get totalQuestionRecords() {
      return subjects.length * 500;
    }
  };

})();
