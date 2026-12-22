// Pura Perla – Clean Skin Ritual Advisor
// This file handles the welcome screen, questionnaire, recommendation and product results.

const appElement = document.getElementById("app");
let savedAnswers = {};
let currentQuestionIndex = 0;

function isAnswered(answer) {
  if (Array.isArray(answer)) {
    return answer.length > 0;
  }

  if (typeof answer === "string") {
    return answer.trim().length > 0;
  }

  return answer !== undefined && answer !== null;
}

function getFlags(savedAnswers) {
  const problems = Array.isArray(savedAnswers.problems)
    ? savedAnswers.problems
    : [];

  const flags = {};

  flags.oily = savedAnswers.skinType === "oily";
  flags.dry = savedAnswers.skinType === "dry";
  flags.tight =
    isAnswered(savedAnswers.afterWash) &&
    (savedAnswers.afterWash === "tight" ||
      savedAnswers.afterWash === "partly-tight");
  flags.sensitive =
    isAnswered(savedAnswers.sensitivity) &&
    (savedAnswers.sensitivity === "often" ||
      savedAnswers.sensitivity === "very");
  flags.pores = problems.includes("pores");
  flags.peeling = problems.includes("dry-peeling");
  flags.spots =
    problems.includes("pigment-spots") ||
    problems.includes("acne-marks");
  flags.blackheads =
    isAnswered(savedAnswers.blackheads) &&
    savedAnswers.blackheads !== "no";
  flags.acneRed = savedAnswers.acne === "red";
  flags.acneWhiteOrNone =
    savedAnswers.acne === "white" ||
    savedAnswers.acne === "none";
  flags.anyAcne =
    problems.includes("acne") ||
    (isAnswered(savedAnswers.acne) && savedAnswers.acne !== "none");
  flags.under14 = savedAnswers.age === "under-14";
  flags.over20 =
    isAnswered(savedAnswers.age) &&
    savedAnswers.age !== "under-14" &&
    savedAnswers.age !== "14-20";
  flags.shortRoutine = savedAnswers.routineTime === "2-3-min";
  flags.longRoutine = savedAnswers.routineTime === "10-min";

  return flags;
}

function getRoutine(answers) {
  if (answers.skinType === "normal") {
    return BASIC_ROUTINE;
  }

  const flags = getFlags(answers);

  for (let i = 0; i < ROUTINE_SETS.length; i++) {
    const routine = ROUTINE_SETS[i];
    const hasAllNeededFlags = routine.needs.every(function (flagName) {
      return flags[flagName] === true;
    });
    const hasForbiddenFlag = routine.mustNot.some(function (flagName) {
      return flags[flagName] === true;
    });

    if (hasAllNeededFlags && !hasForbiddenFlag) {
      return routine;
    }
  }

  return BASIC_ROUTINE;
}

function clearApp() {
  appElement.textContent = "";
}

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function showWelcome() {
  clearApp();

  const card = document.createElement("section");
  card.className = "welcome-card";

  const eyebrow = createTextElement(
    "p",
    "welcome-eyebrow",
    "Pura Perla Советник"
  );
  const title = createTextElement(
    "h1",
    "welcome-title",
    "Дознајте ја идеалната рутина за вашата кожа"
  );
  const text = createTextElement(
    "p",
    "welcome-text",
    "Одговорете на прашањата за типот на кожа, потребите и навиките за нега. На крај ќе добиете персонализирана препорака."
  );
  const startButton = createTextElement(
    "button",
    "btn-primary",
    "Започни го прашалникот"
  );
  startButton.type = "button";
  startButton.addEventListener("click", startQuestionnaire);

  const note = createTextElement(
    "p",
    "welcome-note",
    "Прашањата траат само неколку минути."
  );

  card.appendChild(eyebrow);
  card.appendChild(title);
  card.appendChild(text);
  card.appendChild(startButton);
  card.appendChild(note);
  appElement.appendChild(card);
}

function startQuestionnaire() {
  savedAnswers = {};
  currentQuestionIndex = 0;
  showQuestion();
}

function showQuestion() {
  clearApp();

  const question = QUESTIONS[currentQuestionIndex];
  const card = document.createElement("section");
  card.className = "question-card";

  const progressWrap = document.createElement("div");
  progressWrap.className = "progress-wrap";

  const progressText = createTextElement(
    "p",
    "progress-text",
    "Прашање " + (currentQuestionIndex + 1) + " од " + QUESTIONS.length
  );
  const progressTrack = document.createElement("div");
  progressTrack.className = "progress-track";
  const progressFill = document.createElement("div");
  progressFill.className = "progress-fill";
  progressFill.style.width =
    ((currentQuestionIndex + 1) / QUESTIONS.length * 100) + "%";

  progressTrack.appendChild(progressFill);
  progressWrap.appendChild(progressText);
  progressWrap.appendChild(progressTrack);

  const group = createTextElement(
    "p",
    "question-group",
    question.group
  );
  const text = createTextElement(
    "h1",
    "question-text",
    question.text
  );

  const optionsList = document.createElement("div");
  optionsList.className = "options-list";

  for (let i = 0; i < question.options.length; i++) {
    const option = question.options[i];
    const optionButton = createTextElement(
      "button",
      "option-btn",
      option.label
    );
    optionButton.type = "button";

    if (question.multiple) {
      const selectedValues = Array.isArray(savedAnswers[question.id])
        ? savedAnswers[question.id]
        : [];
      if (selectedValues.includes(option.value)) {
        optionButton.classList.add("selected");
      }
      optionButton.addEventListener(
        "click",
        function () {
          selectMultipleOption(question, option, optionButton);
        }
      );
    } else {
      if (savedAnswers[question.id] === option.value) {
        optionButton.classList.add("selected");
      }
      optionButton.addEventListener(
        "click",
        function () {
          selectSingleOption(question, option, optionButton);
        }
      );
    }

    optionsList.appendChild(optionButton);
  }

  const validationMessage = createTextElement(
    "p",
    "validation-msg",
    ""
  );

  const navigation = document.createElement("div");
  navigation.className = "nav-buttons";

  const backButton = createTextElement(
    "button",
    "btn-secondary",
    "Назад"
  );
  backButton.type = "button";
  backButton.addEventListener("click", goBack);

  const nextButton = createTextElement(
    "button",
    "btn-primary",
    currentQuestionIndex === QUESTIONS.length - 1
      ? "Прикажи резултат"
      : "Следно"
  );
  nextButton.type = "button";
  nextButton.addEventListener(
    "click",
    function () {
      goNext(validationMessage);
    }
  );

  navigation.appendChild(backButton);
  navigation.appendChild(nextButton);

  card.appendChild(progressWrap);
  card.appendChild(group);
  card.appendChild(text);
  card.appendChild(optionsList);
  card.appendChild(validationMessage);
  card.appendChild(navigation);
  appElement.appendChild(card);
}

function selectSingleOption(question, option, selectedButton) {
  savedAnswers[question.id] = option.value;

  const buttons = selectedButton.parentElement.querySelectorAll(".option-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("selected");
  }
  selectedButton.classList.add("selected");

  const validationMessage =
    appElement.querySelector(".validation-msg");
  if (validationMessage) {
    validationMessage.textContent = "";
  }
}

function selectMultipleOption(question, option, selectedButton) {
  if (!Array.isArray(savedAnswers[question.id])) {
    savedAnswers[question.id] = [];
  }

  const selectedValues = savedAnswers[question.id];
  if (selectedValues.includes(option.value)) {
    const newValues = selectedValues.filter(function (value) {
      return value !== option.value;
    });
    savedAnswers[question.id] = newValues;
    selectedButton.classList.remove("selected");
  } else {
    selectedValues.push(option.value);
    selectedButton.classList.add("selected");
  }

  const validationMessage =
    appElement.querySelector(".validation-msg");
  if (validationMessage) {
    validationMessage.textContent = "";
  }
}

function goBack() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex -= 1;
    showQuestion();
  } else {
    showWelcome();
  }
}

function goNext(validationMessage) {
  const question = QUESTIONS[currentQuestionIndex];
  const answer = savedAnswers[question.id];

  if (!isAnswered(answer)) {
    validationMessage.textContent =
      "Изберете одговор пред да продолжите.";
    return;
  }

  if (
    question.id === "skinType" &&
    savedAnswers.skinType === "normal"
  ) {
    showResult();
    return;
  }

  if (currentQuestionIndex < QUESTIONS.length - 1) {
    currentQuestionIndex += 1;
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  clearApp();

  const card = document.createElement("section");
  card.className = "result-preview-card";
  const routine = getRoutine(savedAnswers);

  const title = createTextElement(
    "h1",
    "result-preview-title",
    "Вашата персонализирана рутина"
  );
  const routineName = createTextElement(
    "h2",
    "routine-name",
    getRoutineName(routine)
  );
  const explanation = createTextElement(
    "p",
    "routine-explanation",
    getRoutineExplanation(routine)
  );
  const productsTitle = createTextElement(
    "h2",
    "products-heading",
    "Производи во рутината"
  );
  const productsGrid = document.createElement("div");
  productsGrid.className = "products-grid";

  for (let i = 0; i < routine.products.length; i++) {
    const productId = routine.products[i];
    const product = PRODUCTS.find(function (item) {
      return item.id === productId;
    });

    if (product) {
      productsGrid.appendChild(createProductCard(product, routine));
    }
  }

  const priceNote = createTextElement(
    "p",
    "price-note",
    "Ориентациона цена не е прикажана бидејќи не е потврдена како актуелна."
  );

  card.appendChild(title);
  card.appendChild(routineName);
  card.appendChild(explanation);
  card.appendChild(productsTitle);
  card.appendChild(productsGrid);
  card.appendChild(priceNote);

  if (routine.missing.length > 0) {
    const missingTitle = createTextElement(
      "h2",
      "missing-heading",
      "Производи што моментално недостасуваат"
    );
    const missingList = document.createElement("ul");
    missingList.className = "missing-products";

    for (let i = 0; i < routine.missing.length; i++) {
      const missingItem = document.createElement("li");
      missingItem.textContent =
        routine.missing[i]
          .replace("Lavender soap", "Сапун со лаванда")
          .replace(" (not on the shop yet)", "") +
        " — моментално не е достапен во продавницата.";
      missingList.appendChild(missingItem);
    }

    card.appendChild(missingTitle);
    card.appendChild(missingList);
  }

  const disclaimer = createTextElement(
    "p",
    "medical-disclaimer",
    "Овој советник дава општи предлози за нега, не медицински совет. За проблеми со кожата, консултирајте дерматолог."
  );

  const backButton = createTextElement(
    "button",
    "btn-secondary",
    "Назад на прашања"
  );
  backButton.type = "button";
  backButton.addEventListener("click", showPreviousQuestion);

  const restartButton = createTextElement(
    "button",
    "btn-primary",
    "Почни одново"
  );
  restartButton.type = "button";
  restartButton.addEventListener("click", startQuestionnaire);

  const actions = document.createElement("div");
  actions.className = "result-actions";
  actions.appendChild(backButton);
  actions.appendChild(restartButton);

  card.appendChild(disclaimer);
  card.appendChild(actions);
  appElement.appendChild(card);
}

function getRoutineName(routine) {
  if (routine.id === "basic") {
    return "Основна рутина";
  }

  if (routine.id === 1) {
    return "Рутина 1: Масна кожа и црвени акни, под 14 години";
  }
  if (routine.id === 2) {
    return "Рутина 2: Масна кожа и бели или отсуство на акни, под 14 години";
  }
  if (routine.id === 3) {
    return "Рутина 3: Масна кожа, дамки и кратка нега";
  }
  if (routine.id === 4) {
    return "Рутина 4: Масна кожа, дамки и подолга нега";
  }
  if (routine.id === 5) {
    return "Рутина 5: Сува и чувствителна кожа, кратка нега";
  }
  return "Рутина 6: Сува кожа, дамки и акни";
}

function getRoutineExplanation(routine) {
  if (routine.id === "basic") {
    return "Се препорачува за нормална кожа или кога одговорите не се совпаѓаат со некоја од шесте специјални рутини.";
  }

  if (routine.id === 1) {
    return "Избрана според одговорите за масна кожа, проширени пори, црнки, црвени акни и возраст под 14 години.";
  }
  if (routine.id === 2) {
    return "Избрана според одговорите за масна кожа, проширени пори, црнки, бели акни или отсуство на акни и возраст под 14 години.";
  }
  if (routine.id === 3) {
    return "Избрана според одговорите за масна кожа, проширени пори, црнки, црвени акни, дамки, возраст од 14 години и кратка рутина.";
  }
  if (routine.id === 4) {
    return "Избрана според одговорите за масна кожа, проширени пори, црнки, бели акни или отсуство на акни, дамки, возраст од 14 години и подолга рутина.";
  }
  if (routine.id === 5) {
    return "Избрана според одговорите за сува и чувствителна кожа, затегнатост, лупење, возраст над 20 години и кратка рутина.";
  }
  return "Избрана според одговорите за сува кожа, затегнатост, лупење, дамки, акни и возраст над 20 години.";
}

function getShortDescription(product) {
  const description = product.description;
  const sentenceEnd = description.indexOf(".");

  if (sentenceEnd >= 0 && sentenceEnd < 220) {
    return description.substring(0, sentenceEnd + 1);
  }

  if (description.length <= 220) {
    return description;
  }

  let endPosition = description.lastIndexOf(" ", 220);
  if (endPosition < 1) {
    endPosition = 220;
  }
  return description.substring(0, endPosition) + "...";
}

function createProductCard(product, routine) {
  const card = document.createElement("a");
  card.className = "product-card";
  card.href = product.url;
  card.target = "_blank";
  card.rel = "noopener noreferrer";

  const image = document.createElement("img");
  image.className = "product-image";
  image.src = product.image;
  image.alt = product.name;

  const details = document.createElement("div");
  details.className = "product-details";

  const name = createTextElement(
    "h3",
    "product-name",
    product.name
  );
  const category = createTextElement(
    "p",
    "product-category",
    "Колекција: " + product.collection
  );
  const description = createTextElement(
    "p",
    "product-description",
    getShortDescription(product)
  );
  const reason = createTextElement(
    "p",
    "product-reason",
    getProductReason(routine)
  );
  const stockStatus = createTextElement(
    "p",
    product.inStock ? "product-stock" : "product-stock out-of-stock",
    product.inStock
      ? "Статус во каталогот: на залиха"
      : "Статус во каталогот: нема на залиха"
  );

  details.appendChild(name);
  details.appendChild(category);
  details.appendChild(description);
  details.appendChild(reason);
  details.appendChild(stockStatus);
  card.appendChild(image);
  card.appendChild(details);

  return card;
}

function getProductReason(routine) {
  if (routine.id === "basic") {
    return "Дел од основната рутина. Таа се препорачува за нормална кожа или кога одговорите не се совпаѓаат со друга рутина.";
  }

  return "Дел од оригиналниот комплет бр. " +
    routine.id +
    ". " +
    getRoutineExplanation(routine);
}

function showPreviousQuestion() {
  if (savedAnswers.skinType === "normal") {
    currentQuestionIndex = 2;
  } else if (currentQuestionIndex > 0) {
    currentQuestionIndex -= 1;
  }
  showQuestion();
}

function runFlagTests() {
  const testCases = [
    {
      name: "Oily skin",
      answers: { skinType: "oily" },
      expected: { oily: true }
    },
    {
      name: "Dry skin",
      answers: { skinType: "dry" },
      expected: { dry: true }
    },
    {
      name: "Sensitive skin",
      answers: { sensitivity: "very" },
      expected: { sensitive: true }
    },
    {
      name: "Partly tight skin",
      answers: { afterWash: "partly-tight" },
      expected: { tight: true }
    },
    {
      name: "Blackheads",
      answers: { blackheads: "sometimes" },
      expected: { blackheads: true }
    },
    {
      name: "No blackheads",
      answers: { blackheads: "no" },
      expected: { blackheads: false }
    },
    {
      name: "Red acne",
      answers: { acne: "red" },
      expected: { acneRed: true, acneWhiteOrNone: false, anyAcne: true }
    },
    {
      name: "White acne",
      answers: { acne: "white" },
      expected: { acneRed: false, acneWhiteOrNone: true, anyAcne: true }
    },
    {
      name: "No acne",
      answers: { acne: "none" },
      expected: { acneRed: false, acneWhiteOrNone: true, anyAcne: false }
    },
    {
      name: "Acne in problems",
      answers: { problems: ["acne"] },
      expected: { anyAcne: true }
    },
    {
      name: "Under 14",
      answers: { age: "under-14" },
      expected: { under14: true, over20: false }
    },
    {
      name: "14 to 20",
      answers: { age: "14-20" },
      expected: { under14: false, over20: false }
    },
    {
      name: "Over 20",
      answers: { age: "40-49" },
      expected: { under14: false, over20: true }
    },
    {
      name: "Short routine",
      answers: { routineTime: "2-3-min" },
      expected: { shortRoutine: true, longRoutine: false }
    },
    {
      name: "Long routine",
      answers: { routineTime: "10-min" },
      expected: { shortRoutine: false, longRoutine: true }
    },
    {
      name: "Unanswered questions",
      answers: {},
      expected: {
        oily: false,
        dry: false,
        tight: false,
        sensitive: false,
        pores: false,
        peeling: false,
        spots: false,
        blackheads: false,
        acneRed: false,
        acneWhiteOrNone: false,
        anyAcne: false,
        under14: false,
        over20: false,
        shortRoutine: false,
        longRoutine: false
      }
    }
  ];

  const rows = [];

  for (let i = 0; i < testCases.length; i++) {
    const test = testCases[i];
    const actualFlags = getFlags(test.answers);
    let passed = true;
    const actualValues = {};

    const expectedNames = Object.keys(test.expected);
    for (let j = 0; j < expectedNames.length; j++) {
      const name = expectedNames[j];
      actualValues[name] = actualFlags[name];
      if (actualFlags[name] !== test.expected[name]) {
        passed = false;
      }
    }

    rows.push({
      test: test.name,
      expected: test.expected,
      actual: actualValues,
      passed: passed
    });
  }

  console.table(rows);

  let passedCount = 0;
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].passed) {
      passedCount += 1;
    }
  }

  console.log(
    passedCount + " of " + rows.length + " getFlags test cases passed"
  );
  return passedCount === rows.length;
}

showWelcome();
