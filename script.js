
/* =========================================================
   PURIDORE — COMPLETE JAVASCRIPT REPLACEMENT
   500 SUBJECTS | LESSONS | QUIZZES | GAMES | XP | BADGES
   Learn Without Limits ❤️
========================================================= */

(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const STORAGE_KEY = "puridore_v2";

  const DEFAULT = {
    name: "",
    age: "future",
    avatar: "👩🏽‍🚀",
    xp: 0,
    badges: [],
    quizzes: 0,
    games: 0,
    learned: [],
    bestSpeed: 0,
    theme: "rainbow"
  };

  const AGE_NAMES = {
    little: "Little Explorers",
    young: "Young Explorers",
    future: "Future Builders",
    adult: "University & Adults"
  };

  const CATEGORY_ICONS = {
    Languages: "🗣️",
    School: "📚",
    Everyday: "🌱",
    Technology: "💻",
    Creative: "🎨",
    World: "🌍",
    Skills: "💡"
  };

  const AREAS = [
    ["Mathematics","School","Number Systems|Algebra|Geometry|Fractions|Decimals|Percentages|Statistics|Probability|Measurement|Problem Solving","Mathematics"],
    ["Biology","School","Cells|Genetics|Evolution|Ecology|Human Anatomy|Microbiology|Botany|Zoology|Reproduction|Classification","Basic Science"],
    ["Chemistry","School","Atoms|Elements|Compounds|Chemical Reactions|Acids and Bases|Organic Chemistry|Periodic Table|Mixtures|Bonding|Laboratory Science"],
    ["Physics","School","Motion|Force|Energy|Electricity|Magnetism|Waves|Light|Sound|Heat|Modern Physics"],
    ["English Language","School","Grammar|Vocabulary|Pronunciation|Reading|Writing|Punctuation|Comprehension|Literature|Speaking|Creative Writing","English Language"],
    ["Geography","World","Continents|Oceans|Climate|Weather|Landforms|Population|Natural Resources|Maps|Rivers|Environmental Geography"],
    ["History","World","Ancient Civilisations|African History|Nigerian History|World Wars|Historical Sources|Empires|Trade Routes|Independence|Archaeology|Modern History"],
    ["Computer Science","Technology","Algorithms|Programming|Data Structures|Computer Hardware|Software|Databases|Networks|Cybersecurity|Artificial Intelligence|Web Development"],
    ["Economics","Skills","Supply|Demand|Markets|Inflation|Unemployment|Production|Consumption|Trade|Public Finance|Economic Growth"],
    ["Accounting","Skills","Bookkeeping|Ledgers|Journals|Trial Balance|Financial Statements|Assets|Liabilities|Cash Flow|Auditing|Budgeting"],
    ["Business Studies","Skills","Entrepreneurship|Marketing|Management|Customer Service|Business Planning|Leadership|Operations|Human Resources|Business Ethics|Innovation"],
    ["Civic Education","Everyday","Citizenship|Human Rights|Democracy|Constitution|Responsibilities|Leadership|Elections|National Values|Community Service|Rule of Law"],
    ["Social Studies","Everyday","Family|Community|Culture|Social Groups|Relationships|Cooperation|Social Problems|Population|Conflict Resolution|Society"],
    ["French","Languages","Greetings|Numbers|Colours|Family|Food|Travel|Grammar|Conversation|Pronunciation|Vocabulary"],
    ["Spanish","Languages","Greetings|Numbers|Colours|Family|Food|Travel|Grammar|Conversation|Pronunciation|Vocabulary"],
    ["Arabic","Languages","Alphabet|Greetings|Numbers|Family|Food|Travel|Grammar|Conversation|Pronunciation|Vocabulary"],
    ["Igbo","Languages","Greetings|Numbers|Family|Food|Culture|Traditional Names|Proverbs|Grammar|Conversation|Vocabulary","Igbo"],
    ["Yoruba","Languages","Greetings|Numbers|Family|Food|Culture|Traditional Names|Proverbs|Grammar|Conversation|Vocabulary"],
    ["Hausa","Languages","Greetings|Numbers|Family|Food|Culture|Traditional Names|Proverbs|Grammar|Conversation|Vocabulary"],
    ["Mandarin Chinese","Languages","Characters|Greetings|Numbers|Family|Food|Culture|Tones|Grammar|Conversation|Vocabulary"],
    ["German","Languages","Greetings|Numbers|Colours|Family|Food|Travel|Grammar|Conversation|Pronunciation|Vocabulary"],
    ["Portuguese","Languages","Greetings|Numbers|Colours|Family|Food|Travel|Grammar|Conversation|Pronunciation|Vocabulary"],
    ["Swahili","Languages","Greetings|Numbers|Family|Food|Culture|Proverbs|Grammar|Conversation|Pronunciation|Vocabulary"],
    ["Japanese","Languages","Hiragana|Katakana|Kanji|Greetings|Numbers|Family|Food|Grammar|Conversation|Vocabulary"],
    ["Christian Religious Studies","School","The Bible|Jesus Christ|The Ten Commandments|Prayer|Christian Values|Parables|Old Testament|New Testament|Christian Festivals|Church History","Christian Religious Studies (CRS)"],
    ["Islamic Religious Studies","School","The Qur'an|Prophet Muhammad|Five Pillars|Salah|Zakat|Sawm|Hajj|Islamic History|Good Character|Islamic Festivals","Islamic Religious Studies (IRS)"],
    ["Environmental Science","World","Climate Change|Pollution|Conservation|Biodiversity|Recycling|Water Resources|Forests|Renewable Energy|Ecosystems|Sustainability"],
    ["Agricultural Science","School","Crop Production|Animal Husbandry|Soil Science|Irrigation|Farm Tools|Pest Control|Agricultural Economics|Food Processing|Farm Management|Agricultural Technology"],
    ["Health Education","Everyday","Nutrition|Hygiene|Exercise|First Aid|Human Growth|Mental Wellbeing|Disease Prevention|Safety|Healthy Habits|Public Health"],
    ["Physical Education","Everyday","Fitness|Athletics|Football|Basketball|Swimming|Gymnastics|Sportsmanship|Teamwork|Exercise|Sports Safety"],
    ["Creative Arts","Creative","Drawing|Painting|Sculpture|Colour Theory|Design|Printmaking|Crafts|Art History|Illustration|Visual Communication"],
    ["Music","Creative","Rhythm|Melody|Harmony|Instruments|Singing|Composition|Music Theory|African Music|Music History|Performance"],
    ["Drama","Creative","Acting|Characters|Dialogue|Stagecraft|Costumes|Improvisation|Storytelling|Scriptwriting|Performance|Theatre History"],
    ["Literature","Creative","Poetry|Drama|Novels|Short Stories|Folktales|Literary Devices|Characterisation|Themes|African Literature|World Literature"],
    ["Psychology","Everyday","Memory|Learning|Emotions|Personality|Behaviour|Development|Motivation|Perception|Social Psychology|Research Methods"],
    ["Sociology","Everyday","Social Institutions|Culture|Family|Socialisation|Inequality|Social Change|Communities|Population|Social Research|Globalisation"],
    ["Philosophy","Skills","Logic|Ethics|Knowledge|Reasoning|Justice|Critical Thinking|Philosophers|Metaphysics|Human Nature|Philosophy of Science"],
    ["Law","Skills","Constitutional Law|Human Rights|Criminal Law|Civil Law|Contracts|Courts|Legal Systems|Justice|International Law|Legal Ethics"],
    ["Political Science","World","Government|Democracy|Political Parties|Public Policy|Elections|Constitutions|International Relations|Political Ideologies|Leadership|Governance"],
    ["Financial Literacy","Skills","Saving|Budgeting|Banking|Interest|Investing Basics|Debt|Insurance|Taxes|Financial Planning|Consumer Protection"],
    ["Entrepreneurship","Skills","Business Ideas|Market Research|Business Models|Startups|Funding|Marketing|Pricing|Customer Relations|Business Growth|Innovation"],
    ["Digital Literacy","Technology","Internet Safety|Email|Online Research|Digital Communication|Cloud Storage|Digital Citizenship|Privacy|Online Learning|File Management|Digital Tools"],
    ["Robotics","Technology","Sensors|Motors|Circuits|Programming|Automation|Robot Design|Artificial Intelligence|Mechanical Systems|Robotics Safety|Applications"],
    ["Data Science","Technology","Data Collection|Data Cleaning|Statistics|Visualisation|Databases|Analysis|Machine Learning|Data Ethics|Interpretation|Reporting"],
    ["Astronomy","World","Solar System|Stars|Planets|Galaxies|The Moon|The Sun|Space Exploration|Telescopes|Black Holes|Cosmology"],
    ["Marine Science","World","Oceans|Marine Animals|Coral Reefs|Ocean Currents|Marine Plants|Coastal Habitats|Sea Pollution|Conservation|Deep Sea|Aquaculture"],
    ["Food Science","Everyday","Food Groups|Food Safety|Nutrition|Preservation|Cooking Methods|Food Chemistry|Food Processing|Food Quality|Food Packaging|Healthy Eating"],
    ["Communication Skills","Skills","Listening|Public Speaking|Writing|Body Language|Presentation|Teamwork|Negotiation|Conflict Resolution|Interview Skills|Professional Communication"],
    ["Tourism and Hospitality","Skills","Tourism|Hotel Operations|Front Office|Housekeeping|Guest Relations|Food Service|Travel Planning|Customer Care|Event Management|Hospitality Ethics"],
    ["Home Economics","Everyday","Family Living|Home Management|Clothing|Textiles|Food Preparation|Meal Planning|Child Development|Consumer Education|Household Safety|Personal Hygiene"]
  ];

  /* ---------- SUBJECT LIBRARY: 50 × 10 = 500 ---------- */

  const subjects = [];

  AREAS.forEach((area, areaIndex) => {
    const topics = area[2].split("|");

    topics.forEach((topic, topicIndex) => {
      const displayName = topicIndex === 0 && area[3]
        ? area[3]
        : `${area[0]}: ${topic}`;

      subjects.push({
        id: `${areaIndex}-${topicIndex}`,
        name: displayName,
        area: area[0],
        topic,
        category: area[1],
        areaIndex,
        topicIndex,
        ages: areaIndex < 12
          ? ["little","young","future","adult"]
          : areaIndex < 30
            ? ["young","future","adult"]
            : ["future","adult"]
      });
    });
  });

  /* ---------- SPECIAL LESSONS ---------- */

  const specialLessons = {
    Igbo: {
      intro: "Igbo is an indigenous African language spoken by the Igbo people, especially in southeastern Nigeria.",
      origin: "Igbo communities are found mainly in Abia, Anambra, Ebonyi, Enugu and Imo States, as well as other parts of Nigeria and the world.",
      culture: "Igbo heritage includes storytelling, music, dance, art, farming, festivals and community traditions.",
      sections: [
        ["What is Igbo?", "Igbo is a tonal language. The pitch used when pronouncing a word can affect its meaning."],
        ["Greetings", "Ndewo means Hello. Kedu means How are you? Ụtụtụ ọma means Good morning. Daalụ means Thank you."],
        ["Everyday words", "Mmiri means Water. Ụlọ means House. Akwụkwọ means Book. Nri means Food. Nne means Mother. Nna means Father."],
        ["Igbo culture", "The New Yam Festival celebrates the yam harvest. Music, dance, storytelling and traditional crafts are also important."],
        ["Simple conversation", "Aha m bụ... means My name is... Ọ dị mma means It is good. Ka ọ dị means Goodbye."],
        ["Why learn Igbo?", "Learning Igbo helps preserve language, heritage and communication between generations."]
      ]
    },

    "Christian Religious Studies": {
      intro: "Christian Religious Studies explores Christianity, the Bible, Jesus Christ and Christian beliefs and values.",
      origin: "Christianity began in the Middle East and spread across the world, including Africa.",
      culture: "Christian communities study the Bible, worship, pray and practise love, kindness, forgiveness and honesty.",
      sections: [
        ["The Bible", "The Bible is the sacred book of Christianity. It contains the Old Testament and New Testament."],
        ["Jesus Christ", "Christians believe Jesus Christ is the Son of God. His teachings include love, forgiveness and humility."],
        ["The Ten Commandments", "These are important biblical instructions about honouring God and treating others rightly."],
        ["Prayer", "Prayer is a way Christians communicate with God."],
        ["Christian values", "Love, kindness, patience, honesty and forgiveness are important Christian values."],
        ["Celebrations", "Christmas celebrates the birth of Jesus. Easter commemorates his death and resurrection."]
      ]
    },

    "Islamic Religious Studies": {
      intro: "Islamic Religious Studies explores Islam, the Qur'an, Prophet Muhammad and Muslim beliefs and practices.",
      origin: "Islam began in Arabia in the seventh century and spread to many regions, including Africa.",
      culture: "Muslim communities practise prayer, charity, fasting, learning and kindness.",
      sections: [
        ["What is Islam?", "Islam is a religion whose followers are called Muslims. Muslims believe in one God, Allah."],
        ["The Qur'an", "The Qur'an is the holy book of Islam."],
        ["The Five Pillars", "The Five Pillars are Shahadah, Salah, Zakat, Sawm and Hajj."],
        ["Prophet Muhammad", "Muslims regard Prophet Muhammad as the final prophet."],
        ["Good character", "Islam teaches honesty, kindness, patience, generosity and care for neighbours."],
        ["Celebrations", "Eid al-Fitr marks the end of Ramadan. Eid al-Adha is associated with sacrifice and devotion."]
      ]
    },

    Mathematics: {
      intro: "Mathematics is the study of numbers, quantities, shapes, patterns and logical relationships.",
      origin: "Mathematical ideas developed in ancient civilisations including Egypt, Mesopotamia, India, China and Greece.",
      culture: "Mathematics is used in building, shopping, science, technology and everyday decision-making.",
      sections: [
        ["Numbers", "Numbers help us count, measure and compare quantities."],
        ["Addition", "Addition combines quantities. For example, 5 + 3 = 8."],
        ["Subtraction", "Subtraction tells us what remains. For example, 9 - 4 = 5."],
        ["Multiplication", "Multiplication is repeated addition. For example, 4 × 3 = 12."],
        ["Division", "Division shares a quantity into equal groups. For example, 12 ÷ 3 = 4."],
        ["Problem solving", "Read the question, identify what is being asked and choose the correct operation."]
      ]
    },

    "English Language": {
      intro: "English is used for communication in many countries. It helps us read, write, speak and understand information.",
      origin: "English developed in England and grew through historical contact with other languages.",
      culture: "English is used in education, science, business, books and international communication.",
      sections: [
        ["Parts of speech", "Nouns name people, places or things. Verbs show actions. Adjectives describe nouns."],
        ["Sentences", "A sentence expresses a complete thought and usually ends with punctuation."],
        ["Punctuation", "Full stops, commas, question marks and exclamation marks make writing clear."],
        ["Vocabulary", "Vocabulary means the words a person knows and uses."],
        ["Reading comprehension", "Identify the main idea and details in a passage."]
      ]
    },

    "Basic Science": {
      intro: "Science is the study of the natural world through observation, questions, experiments and evidence.",
      origin: "People in many ancient societies observed nature and developed knowledge about plants, animals, health and stars.",
      culture: "Science helps us understand the environment, improve health and develop technology.",
      sections: [
        ["Living things", "Plants and animals are living things. They grow and carry out life processes."],
        ["Plants", "Plants need sunlight, water, air and nutrients to grow."],
        ["Animals", "Animals need food, water and suitable environments."],
        ["The human body", "Body systems work together, including the respiratory, digestive and circulatory systems."],
        ["Scientific investigation", "Scientists ask questions, observe, make predictions, test ideas and use evidence."]
      ]
    }
  };

  /* ---------- PROFILE AND APP STATE ---------- */

  let explorer = loadProfile();
  let selectedAvatar = explorer.avatar || "👩🏽‍🚀";
  let activeCategory = "All";
  let activeSubject = null;
  let quizQuestions = [];
  let questionIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let quizCompleted = false;
  let toastTimer = null;
  let gameRound = 0;
  let memoryCards = [];
  let memoryFirst = null;
  let memoryLocked = false;
  let memoryMatches = 0;

  function loadProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === "object") {
        return {
          ...DEFAULT,
          ...saved,
          badges: Array.isArray(saved.badges) ? saved.badges : [],
          learned: Array.isArray(saved.learned) ? saved.learned : []
        };
      }
    } catch (error) {
      console.warn("Could not load saved profile:", error);
    }
    return { ...DEFAULT };
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(explorer));
    } catch (error) {
      showToast("Your browser could not save your progress.");
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  /* ---------- GENERAL HELPERS ---------- */

  function showToast(message) {
    const toast = $("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function celebrate() {
    const layer = $("confettiLayer");
    if (!layer) return;

    layer.innerHTML = "";
    const pieces = ["🎉", "⭐", "✨", "💜", "🌸", "🏆"];

    for (let i = 0; i < 35; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.textContent = pieces[Math.floor(Math.random() * pieces.length)];
      piece.style.left = Math.random() * 100 + "%";
      piece.style.animationDelay = Math.random() * 0.8 + "s";
      piece.style.fontSize = (12 + Math.random() * 15) + "px";
      layer.appendChild(piece);
    }

    setTimeout(() => {
      layer.innerHTML = "";
    }, 3500);
  }

  function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function addXP(amount) {
    explorer.xp += amount;
    saveData();
    updateDashboard();
    checkAchievements();
  }

  /* ---------- DASHBOARD ---------- */

  function updateDashboard() {
    if ($("topXP")) $("topXP").textContent = explorer.xp;
    if ($("xpCount")) $("xpCount").textContent = explorer.xp;
    if ($("badgeCount")) $("badgeCount").textContent = explorer.badges.length;
    if ($("learnedCount")) $("learnedCount").textContent = explorer.quizzes;
    if ($("gamesCount")) $("gamesCount").textContent = explorer.games;
  }

  function activateDashboard() {
    $("profilePanel")?.classList.add("hidden");
    $("welcomeCard")?.classList.remove("hidden");
    $("dashboard")?.classList.remove("hidden");

    if ($("welcomeAvatar")) $("welcomeAvatar").textContent = explorer.avatar;

    if ($("welcomeTitle")) {
      $("welcomeTitle").textContent = `Welcome, ${explorer.name}!`;
    }

    if ($("welcomeText")) {
      $("welcomeText").textContent =
        `${AGE_NAMES[explorer.age] || "Explorer"} — your adventure starts here. Keep learning and dreaming big!`;
    }

    updateDashboard();
    renderSubjects();
    renderAchievements();
  }

  /* ---------- PROFILE ---------- */

  function saveProfile() {
    const name = $("explorerName")?.value.trim();
    const age = $("ageGroup")?.value;

    if (!name) {
      showToast("Please enter your name first. 😊");
      $("explorerName")?.focus();
      return;
    }

    if (!age || !AGE_NAMES[age]) {
      showToast("Please choose your explorer group.");
      $("ageGroup")?.focus();
      return;
    }

    explorer.name = name;
    explorer.age = age;
    explorer.avatar = selectedAvatar;

    saveData();
    activateDashboard();
    showToast(`Welcome to PURIDORE, ${name}! 🌟`);
    celebrate();
  }

  function selectAvatar(button) {
    document.querySelectorAll(".avatar").forEach(item => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");
    selectedAvatar = button.dataset.avatar || "🦋";
  }

  function restoreProfileForm() {
    if ($("explorerName")) $("explorerName").value = explorer.name;
    if ($("ageGroup")) $("ageGroup").value = explorer.age;

    document.querySelectorAll(".avatar").forEach(button => {
      const selected = button.dataset.avatar === explorer.avatar;
      button.classList.toggle("selected", selected);
    });

    selectedAvatar = explorer.avatar;
  }

  /* ---------- THEMES ---------- */

  function applyTheme(theme) {
    const validThemes = ["rainbow", "pink", "ocean", "sunset", "forest", "dark"];
    if (!validThemes.includes(theme)) theme = "rainbow";

    document.body.dataset.theme = theme;
    explorer.theme = theme;
    saveData();

    if ($("themeSelect")) $("themeSelect").value = theme;
  }

  /* ---------- SUBJECT LIBRARY ---------- */

  function getAvailableSubjects() {
    return subjects.filter(subject =>
      subject.ages.includes(explorer.age)
    );
  }

  function renderSubjects() {
    const grid = $("subjectGrid");
    if (!grid) return;

    const search = ($("subjectSearch")?.value || "").toLowerCase().trim();

    const filtered = getAvailableSubjects().filter(subject => {
      const matchesCategory =
        activeCategory === "All" || subject.category === activeCategory;

      const matchesSearch =
        subject.name.toLowerCase().includes(search) ||
        subject.area.toLowerCase().includes(search) ||
        subject.topic.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });

    if ($("subjectCount")) {
      $("subjectCount").textContent =
        `Showing ${filtered.length} of ${getAvailableSubjects().length} subjects`;
    }

    if (!filtered.length) {
      grid.innerHTML = "<p>No subjects found. Try another search. 🔍</p>";
      return;
    }

    grid.innerHTML = filtered.map(subject => {
      const learned = explorer.learned.includes(subject.id);

      return `
        <button class="subject-card" data-subject="${escapeHTML(subject.id)}">
          <span>${CATEGORY_ICONS[subject.category] || "📘"}</span>
          <b>${escapeHTML(subject.name)}</b>
          <small>${learned ? "✅ Explored" : escapeHTML(subject.category)}</small>
        </button>
      `;
    }).join("");
  }

  function renderCategories() {
    document.querySelectorAll(".category").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.category === activeCategory
      );
    });
  }

  /* ---------- LESSONS ---------- */

  function getLesson(subject) {
    const special = specialLessons[subject.name] ||
      specialLessons[subject.area];

    if (special) {
      return special;
    }

    const areaTopics = AREAS.find(area => area[0] === subject.area)?.[2]
      .split("|") || [];

    return {
      intro: `${subject.area} is a learning area that helps us understand ${subject.topic.toLowerCase()} and how it connects with the world around us.`,
      origin: `People study ${subject.area} in schools, universities and communities around the world. Knowledge in this area develops through observation, research, practice and learning.`,
      culture: `${subject.area} can help us understand people, solve problems, develop useful skills and make informed decisions.`,
      sections: [
        [
          `What is ${subject.topic}?`,
          `${subject.topic} is an important topic within ${subject.area}. It helps learners understand a particular part of this subject.`
        ],
        [
          "Why is it important?",
          `Learning about ${subject.topic} helps develop knowledge, curiosity and practical understanding.`
        ],
        [
          "Examples and applications",
          `You may encounter ${subject.topic.toLowerCase()} in everyday life, education, work and further study.`
        ],
        [
          "Explore further",
          `Other topics connected with ${subject.area} include ${areaTopics.filter(t => t !== subject.topic).slice(0, 4).join(", ")}.`
        ],
        [
          "Remember",
          `Take your time, ask questions and practise what you learn about ${subject.topic}.`
        ]
      ]
    };
  }

  function showLesson(subject) {
    activeSubject = subject;

    const lesson = getLesson(subject);
    const stage = $("gameStage");

    if (!stage) return;

    stage.innerHTML = `
      <div class="lesson-content" style="text-align:left">
        <span class="eyebrow">YOUR LEARNING ADVENTURE</span>
        <h2>${escapeHTML(subject.name)} 📚</h2>

        <h3>🌟 Introduction</h3>
        <p>${escapeHTML(lesson.intro)}</p>

        <h3>🌍 Background and origin</h3>
        <p>${escapeHTML(lesson.origin)}</p>

        <h3>🎭 Culture and real-life connections</h3>
        <p>${escapeHTML(lesson.culture)}</p>

        <h3>📖 Lesson sections</h3>
        ${lesson.sections.map((section, index) => `
          <div style="padding:12px;margin:10px 0;background:var(--surface);border:1px solid var(--border);border-radius:12px">
            <b>${index + 1}. ${escapeHTML(section[0])}</b>
            <p>${escapeHTML(section[1])}</p>
          </div>
        `).join("")}

        <button class="primary-btn" id="startSubjectQuiz">
          Test What I Learned 🧠
        </button>
      </div>
    `;

    $("startSubjectQuiz")?.addEventListener("click", () => {
      startQuiz(subject);
      $("quizQuestion")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    stage.scrollIntoView({ behavior: "smooth", block: "start" });
    showToast(`Opening ${subject.name}...`);
  }

  /* ---------- QUIZ SYSTEM ---------- */

  function makeQuiz(subject) {
    const area = AREAS.find(item => item[0] === subject.area);
    const topics = area ? area[2].split("|") : [subject.topic];

    const questions = [];

    const templates = [
      {
        question: `Which of these is a topic studied in ${subject.area}?`,
        correct: subject.topic,
        explanation: `${subject.topic} is one of the topics studied in ${subject.area}.`
      },
      {
        question: `What is the main learning area for ${subject.topic}?`,
        correct: subject.area,
        explanation: `${subject.topic} belongs to ${subject.area}.`
      },
      {
        question: `Which topic is most closely connected to ${subject.topic}?`,
        correct: subject.topic,
        explanation: `${subject.topic} is the topic being explored in this lesson.`
      },
      {
        question: `Which subject would help you learn more about ${subject.topic}?`,
        correct: subject.area,
        explanation: `${subject.area} includes the study of ${subject.topic}.`
      },
      {
        question: `What are you exploring in this PURIDORE lesson?`,
        correct: subject.topic,
        explanation: `This lesson introduces you to ${subject.topic}.`
      }
    ];

    for (let i = 0; i < 10; i++) {
      const template = templates[i % templates.length];
      let options;

      if (template.correct === subject.area) {
        const otherAreas = AREAS.map(item => item[0])
          .filter(name => name !== subject.area);

        options = shuffle([
          subject.area,
          ...shuffle(otherAreas).slice(0, 3)
        ]);
      } else {
        const otherTopics = topics.filter(topic => topic !== subject.topic);

        options = shuffle([
          subject.topic,
          ...shuffle(otherTopics).slice(0, 3)
        ]);
      }

      questions.push({
        question: template.question,
        answers: options,
        correct: options.indexOf(template.correct),
        explanation: template.explanation
      });
    }

    return shuffle(questions);
  }

  function startQuiz(subject) {
    activeSubject = subject || activeSubject || getAvailableSubjects()[0];

    if (!activeSubject) {
      showToast("No subjects are available for this explorer group.");
      return;
    }

    quizQuestions = makeQuiz(activeSubject);
    questionIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    quizCompleted = false;

    $("quizQuestion")?.scrollIntoView({ behavior: "smooth", block: "center" });
    showQuestion();
  }

  function showQuestion() {
    const question = quizQuestions[questionIndex];
    if (!question) return;

    quizAnswered = false;

    if ($("quizNumber")) {
      $("quizNumber").textContent =
        `QUESTION ${questionIndex + 1} OF ${quizQuestions.length}`;
    }

    if ($("quizScore")) {
      $("quizScore").textContent = `${quizScore} correct`;
    }

    if ($("quizQuestion")) {
      $("quizQuestion").textContent = question.question;
    }

    if ($("quizFeedback")) {
      $("quizFeedback").textContent = "";
    }

    if ($("nextQuestion")) {
      $("nextQuestion").textContent =
        questionIndex === quizQuestions.length - 1
          ? "Finish Quiz 🏆"
          : "Next Question ➜";
      $("nextQuestion").disabled = true;
      $("nextQuestion").style.opacity = ".55";
    }

    const answers = $("quizAnswers");
    if (!answers) return;

    answers.innerHTML = question.answers.map((answer, index) => `
      <button class="answer-btn" data-answer="${index}">
        ${escapeHTML(answer)}
      </button>
    `).join("");
  }

  function answerQuestion(index) {
    if (quizAnswered || quizCompleted) return;

    const question = quizQuestions[questionIndex];
    if (!question) return;

    quizAnswered = true;

    const correct = index === question.correct;

    document.querySelectorAll(".answer-btn").forEach((button, i) => {
      button.disabled = true;

      if (i === question.correct) {
        button.classList.add("correct");
      } else if (i === index) {
        button.classList.add("wrong");
      }
    });

    if (correct) {
      quizScore++;
      addXP(10);
      if ($("quizFeedback")) {
        $("quizFeedback").textContent = "🎉 Correct! Amazing work! +10 XP";
      }
    } else {
      if ($("quizFeedback")) {
        $("quizFeedback").textContent =
          `Not quite! ${question.explanation}`;
      }
    }

    if ($("quizScore")) {
      $("quizScore").textContent = `${quizScore} correct`;
    }

    if ($("nextQuestion")) {
      $("nextQuestion").disabled = false;
      $("nextQuestion").style.opacity = "1";
    }
  }

  function nextQuestion() {
    if (!quizAnswered || quizCompleted) return;

    if (questionIndex < quizQuestions.length - 1) {
      questionIndex++;
      showQuestion();
      return;
    }

    finishQuiz();
  }

  function finishQuiz() {
    quizCompleted = true;
    explorer.quizzes++;

    if (activeSubject && !explorer.learned.includes(activeSubject.id)) {
      explorer.learned.push(activeSubject.id);
    }

    const bonus = quizScore * 5;
    if (bonus) explorer.xp += bonus;

    saveData();
    updateDashboard();
    checkAchievements();
    renderSubjects();

    $("quizNumber").textContent = "QUIZ COMPLETED";
    $("quizScore").textContent = `${quizScore}/${quizQuestions.length} correct`;
    $("quizQuestion").textContent =
      `Wonderful effort, ${explorer.name}! You completed ${activeSubject.name}.`;

    $("quizAnswers").innerHTML = `
      <div style="grid-column:1/-1;padding:15px;background:white;border-radius:12px">
        <h3>🏆 Your result</h3>
        <p>You answered ${quizScore} out of ${quizQuestions.length} questions correctly.</p>
        <p>You earned ${quizScore * 10 + bonus} XP from this quiz!</p>
        <p>${quizScore >= 8 ? "Excellent work! You're a superstar! 🌟" : "Keep practising. Every attempt helps you grow! 💜"}</p>
        <button class="primary-btn" id="retryQuiz">Try Again 🔄</button>
      </div>
    `;

    $("quizFeedback").textContent = "You have completed your quiz!";
    $("nextQuestion").textContent = "Quiz Completed ✓";
    $("nextQuestion").disabled = true;

    showToast("Quiz completed! Your progress has been saved.");
    celebrate();
  }

  /* ---------- ACHIEVEMENTS ---------- */

  const ACHIEVEMENTS = [
    {
      id: "first",
      name: "First Steps",
      description: "Complete your first quiz",
      icon: "🌱",
      test: () => explorer.quizzes >= 1
    },
    {
      id: "xp50",
      name: "Brain Booster",
      description: "Earn 50 XP",
      icon: "🧠",
      test: () => explorer.xp >= 50
    },
    {
      id: "games3",
      name: "Game Champion",
      description: "Play 3 games",
      icon: "🎮",
      test: () => explorer.games >= 3
    },
    {
      id: "quizzes5",
      name: "Super Explorer",
      description: "Complete 5 quizzes",
      icon: "🚀",
      test: () => explorer.quizzes >= 5
    },
    {
      id: "xp100",
      name: "Rising Star",
      description: "Earn 100 XP",
      icon: "⭐",
      test: () => explorer.xp >= 100
    },
    {
      id: "xp500",
      name: "Knowledge Hero",
      description: "Earn 500 XP",
      icon: "🏆",
      test: () => explorer.xp >= 500
    },
    {
      id: "learn10",
      name: "Curious Mind",
      description: "Explore 10 different subjects",
      icon: "📚",
      test: () => explorer.learned.length >= 10
    },
    {
      id: "games10",
      name: "Playtime Pro",
      description: "Play 10 games",
      icon: "🎯",
      test: () => explorer.games >= 10
    }
  ];

  function checkAchievements() {
    let newBadge = false;

    ACHIEVEMENTS.forEach(item => {
      if (item.test() && !explorer.badges.includes(item.id)) {
        explorer.badges.push(item.id);
        newBadge = true;
        showToast(`${item.icon} Badge unlocked: ${item.name}!`);
      }
    });

    if (newBadge) {
      saveData();
      celebrate();
    }

    renderAchievements();
    updateDashboard();
  }

  function renderAchievements() {
    const list = $("achievementList");
    if (!list) return;

    list.innerHTML = ACHIEVEMENTS.map(item => {
      const unlocked = explorer.badges.includes(item.id);

      return `
        <div class="achievement ${unlocked ? "unlocked" : ""}">
          ${unlocked ? item.icon : "🔒"}
          ${escapeHTML(item.name)} — ${escapeHTML(item.description)}
          ${unlocked ? " ✓" : ""}
        </div>
      `;
    }).join("");
  }

  /* ---------- GAME HELPERS ---------- */

  function gamePlayed() {
    explorer.games++;
    saveData();
    updateDashboard();
    checkAchievements();
  }

  function showGameMessage(message) {
    const stage = $("gameStage");
    if (stage) stage.innerHTML = message;
  }

  /* ---------- MATH SPRINT ---------- */

  function startMathGame() {
    const a = Math.floor(Math.random() * 12) + 1;
    const b = Math.floor(Math.random() * 12) + 1;
    const operations = ["+", "-", "×"];
    const operation = operations[Math.floor(Math.random() * operations.length)];

    let answer;

    if (operation === "+") answer = a + b;
    if (operation === "-") answer = Math.max(a, b) - Math.min(a, b);
    if (operation === "×") answer = a * b;

    const first = operation === "-" ? Math.max(a, b) : a;
    const second = operation === "-" ? Math.min(a, b) : b;

    showGameMessage(`
      <h3>🔢 Math Sprint</h3>
      <p>What is ${first} ${operation} ${second}?</p>
      <input id="mathAnswer" type="number" placeholder="Your answer">
      <button id="checkMath">Check Answer</button>
      <p id="mathFeedback"></p>
    `);

    $("checkMath")?.addEventListener("click", () => {
      const input = $("mathAnswer");
      const feedback = $("mathFeedback");

      if (input.value.trim() === "") {
        feedback.textContent = "Enter your answer first.";
        return;
      }

      if (Number(input.value) === answer) {
        feedback.textContent = "🎉 Correct! +15 XP";
        addXP(15);
        gamePlayed();
        $("checkMath").disabled = true;
        celebrate();
      } else {
        feedback.textContent = `Not quite! The correct answer is ${answer}.`;
      }
    });
  }

  /* ---------- MEMORY MATCH ---------- */

  function startMemoryGame() {
    const symbols = ["🐼", "🦁", "🐸", "🦋"];
    memoryCards = shuffle([...symbols, ...symbols]);
    memoryFirst = null;
    memoryLocked = false;
    memoryMatches = 0;

    showGameMessage(`
      <h3>🧩 Memory Match</h3>
      <p>Find all four matching pairs!</p>
      <div id="memoryBoard" style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;max-width:360px;margin:15px auto">
        ${memoryCards.map((symbol, index) => `
          <button data-memory="${index}" data-symbol="${symbol}"
            style="font-size:27px;min-height:65px;background:var(--surface);color:var(--ink);border:2px solid var(--border)">
            ❔
          </button>
        `).join("")}
      </div>
      <p id="memoryFeedback">Find the matching animals!</p>
    `);

    $("memoryBoard")?.addEventListener("click", event => {
      const button = event.target.closest("[data-memory]");
      if (!button || memoryLocked || button.disabled) return;

      const index = Number(button.dataset.memory);
      button.textContent = memoryCards[index];
      button.disabled = true;

      if (memoryFirst === null) {
        memoryFirst = { index, button };
        return;
      }

      const first = memoryFirst;
      const second = { index, button };
      memoryFirst = null;

      if (memoryCards[first.index] === memoryCards[second.index]) {
        memoryMatches++;
        $("memoryFeedback").textContent = "🎉 Match found!";

        if (memoryMatches === 4) {
          $("memoryFeedback").textContent = "🏆 You found every pair! +20 XP";
          addXP(20);
          gamePlayed();
          celebrate();
        }
      } else {
        memoryLocked = true;
        $("memoryFeedback").textContent = "Try again!";

        setTimeout(() => {
          first.button.textContent = "❔";
          second.button.textContent = "❔";
          first.button.disabled = false;
          second.button.disabled = false;
          memoryLocked = false;
        }, 850);
      }
    });
  }

  /* ---------- WORD EXPLORER ---------- */

  const WORDS = [
    ["Curiosity", "A strong desire to learn or discover something."],
    ["Explore", "To investigate or learn about something new."],
    ["Resilient", "Able to recover and keep going after difficulties."],
    ["Creative", "Having the ability to make new ideas or things."],
    ["Generous", "Willing to give and share with others."],
    ["Observe", "To look at something carefully and notice details."],
    ["Discover", "To find something that was not known before."],
    ["Confident", "Believing in your ability to do something."],
    ["Knowledge", "Information and understanding gained through learning."],
    ["Innovate", "To introduce a new idea or a better way of doing something."]
  ];

  function startWordGame() {
    const word = WORDS[Math.floor(Math.random() * WORDS.length)];

    showGameMessage(`
      <h3>🔤 Word Explorer</h3>
      <h2 style="color:var(--primary)">${escapeHTML(word[0])}</h2>
      <p>What does this word mean?</p>
      <button id="revealWord">Reveal Meaning</button>
      <p id="wordMeaning"></p>
      <button id="nextWord">Discover Another Word</button>
    `);

    $("revealWord")?.addEventListener("click", () => {
      $("wordMeaning").textContent = word[1];
      addXP(5);
      gamePlayed();
      $("revealWord").disabled = true;
      showToast("New word discovered! +5 XP");
    });

    $("nextWord")?.addEventListener("click", startWordGame);
  }

  /* ---------- WONDER FACTS ---------- */

  const FACTS = [
    "An octopus has three hearts. 🐙",
    "The Sun is a star at the centre of our solar system. ☀️",
    "A group of flamingos is called a flamboyance. 🦩",
    "Honey can remain edible for a very long time when properly stored. 🍯",
    "Dolphins use sounds and whistles to communicate. 🐬",
    "The human brain contains billions of nerve cells. 🧠",
    "Some bamboo species can grow very quickly. 🎋",
    "Jupiter is the largest planet in our solar system. 🪐",
    "Butterflies taste using sensors on their feet. 🦋",
    "Water covers most of Earth's surface. 🌊",
    "A day on Venus is longer than its year. 🪐",
    "The African elephant is the largest living land animal. 🐘",
    "Plants use sunlight to make food through photosynthesis. 🌱",
    "The Pacific Ocean is the largest ocean on Earth. 🌍",
    "Some turtles can live for many decades. 🐢"
  ];

  function startFactGame() {
    const fact = FACTS[Math.floor(Math.random() * FACTS.length)];

    showGameMessage(`
      <h3>🌍 Wonder Facts</h3>
      <p style="font-size:18px">${escapeHTML(fact)}</p>
      <p>Every new fact is another discovery!</p>
      <button id="anotherFact">Show Me Another Fact ✨</button>
      <button id="factLearned">I Learned Something! +5 XP</button>
    `);

    $("anotherFact")?.addEventListener("click", startFactGame);

    $("factLearned")?.addEventListener("click", () => {
      addXP(5);
      gamePlayed();
      showToast("Wonderful! You earned 5 XP.");
      $("factLearned").disabled = true;
    });
  }

  /* ---------- EVENT LISTENERS ---------- */

  function attachEvents() {
    $("saveProfile")?.addEventListener("click", saveProfile);

    $("avatarGrid")?.addEventListener("click", event => {
      const button = event.target.closest(".avatar");
      if (button) selectAvatar(button);
    });

    $("themeSelect")?.addEventListener("change", event => {
      applyTheme(event.target.value);
      showToast("Your theme has changed! 🎨");
    });

    $("subjectSearch")?.addEventListener("input", renderSubjects);

    $("categoryRow")?.addEventListener("click", event => {
      const button = event.target.closest(".category");
      if (!button) return;

      activeCategory = button.dataset.category || "All";
      renderCategories();
      renderSubjects();
    });

    $("subjectGrid")?.addEventListener("click", event => {
      const button = event.target.closest("[data-subject]");
      if (!button) return;

      const subject = subjects.find(item => item.id === button.dataset.subject);
      if (subject) showLesson(subject);
    });

    $("quizAnswers")?.addEventListener("click", event => {
      const button = event.target.closest("[data-answer]");
      if (!button) return;

      answerQuestion(Number(button.dataset.answer));
    });

    $("nextQuestion")?.addEventListener("click", nextQuestion);

    $("quizAnswers")?.addEventListener("click", event => {
      if (event.target.id === "retryQuiz") {
        startQuiz(activeSubject);
      }
    });

    $("mathGame")?.addEventListener("click", startMathGame);
    $("memoryGame")?.addEventListener("click", startMemoryGame);
    $("wordGame")?.addEventListener("click", startWordGame);
    $("factGame")?.addEventListener("click", startFactGame);
  }

  /* ---------- START APP ---------- */

  function init() {
    attachEvents();
    restoreProfileForm();
    applyTheme(explorer.theme || "rainbow");

    if (explorer.name && AGE_NAMES[explorer.age]) {
      activateDashboard();
    } else {
      $("profilePanel")?.classList.remove("hidden");
      $("welcomeCard")?.classList.add("hidden");
      $("dashboard")?.classList.add("hidden");
    }

    updateDashboard();
    renderAchievements();

    // Prepare the quiz area with a friendly starting message.
    if (!explorer.name) {
      if ($("quizQuestion")) {
        $("quizQuestion").textContent =
          "Save your explorer profile to begin your quiz adventure!";
      }
    } else {
      startQuiz(getAvailableSubjects()[0]);
    }

    console.log("PURIDORE is ready!");
    console.log("Total subjects:", subjects.length);
  }

  init();

})();
