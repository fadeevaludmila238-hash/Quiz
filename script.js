const TYPES = {
  strategist: 'strategist',
  creator: 'creator',
  systemizer: 'systemizer',
  visionary: 'visionary',
};

const QUESTIONS = [
  {
    text: 'У вас появилась новая бизнес-идея. Что вы делаете в первую очередь?',
    answers: [
      { text: 'Считаю unit-экономику и сценарии выхода на рынок', type: TYPES.strategist },
      { text: 'Делаю прототип или MVP, чтобы «потрогать» идею', type: TYPES.creator },
      { text: 'Описываю процессы, роли и чек-листы запуска', type: TYPES.systemizer },
      { text: 'Рисую картину будущего: куда это может вырасти через 5 лет', type: TYPES.visionary },
    ],
  },
  {
    text: 'Что для вас главный драйвер в предпринимательстве?',
    answers: [
      { text: 'Победа в конкуренции и измеримый рост', type: TYPES.strategist },
      { text: 'Создание продукта, которым горжусь', type: TYPES.creator },
      { text: 'Предсказуемость, порядок и масштабируемость', type: TYPES.systemizer },
      { text: 'Изменить отрасль или создать новую категорию', type: TYPES.visionary },
    ],
  },
  {
    text: 'В команде начался хаос: дедлайны горят, все в стрессе. Ваш ход?',
    answers: [
      { text: 'Пересобираю приоритеты и фокус на ключевых метриках', type: TYPES.strategist },
      { text: 'Сам подключаюсь к критичным задачам и разгребаю узкие места', type: TYPES.creator },
      { text: 'Ввожу ритуалы, статусы и прозрачные правила работы', type: TYPES.systemizer },
      { text: 'Напоминаю «зачем мы это делаем» и перезаряжаю смыслом', type: TYPES.visionary },
    ],
  },
  {
    text: 'Нужно принять важное решение при неполных данных. Как действуете?',
    answers: [
      { text: 'Сравниваю варианты по рискам и ROI, выбираю оптимальный', type: TYPES.strategist },
      { text: 'Тестирую гипотезу быстрым экспериментом', type: TYPES.creator },
      { text: 'Собираю минимум фактов по чек-листу и фиксирую критерии', type: TYPES.systemizer },
      { text: 'Опираюсь на интуицию и долгосрочное видение', type: TYPES.visionary },
    ],
  },
  {
    text: 'Кого вы скорее возьмёте в ключевую роль?',
    answers: [
      { text: 'Аналитика, который видит цифры и рынок', type: TYPES.strategist },
      { text: 'Универсала, который умеет делать руками', type: TYPES.creator },
      { text: 'Операционщика, который наведёт порядок', type: TYPES.systemizer },
      { text: 'Человека с горящими глазами и большими амбициями', type: TYPES.visionary },
    ],
  },
  {
    text: 'Как вы относитесь к риску?',
    answers: [
      { text: 'Рискую расчётливо — только с понятной отдачей', type: TYPES.strategist },
      { text: 'Готов рискнуть ради быстрого роста и обучения', type: TYPES.creator },
      { text: 'Минимизирую риски процессами и подстраховками', type: TYPES.systemizer },
      { text: 'Большие ставки — часть игры за большую цель', type: TYPES.visionary },
    ],
  },
  {
    text: 'Компания выросла. Что для вас приоритет №1?',
    answers: [
      { text: 'Удержать долю рынка и усилить конкурентные преимущества', type: TYPES.strategist },
      { text: 'Не потерять качество продукта и культуру «делаем сами»', type: TYPES.creator },
      { text: 'Построить систему, которая работает без моего микроменеджмента', type: TYPES.systemizer },
      { text: 'Не размыть миссию и масштабировать видение', type: TYPES.visionary },
    ],
  },
  {
    text: 'Как выглядит ваш идеальный рабочий ритм?',
    answers: [
      { text: 'Стратегические сессии, встречи с инвесторами, разбор метрик', type: TYPES.strategist },
      { text: 'Глубокая работа над продуктом, мало совещаний', type: TYPES.creator },
      { text: 'Чёткое расписание, процессы и контрольные точки', type: TYPES.systemizer },
      { text: 'Вдохновение, нетворкинг, мозговые штурмы о будущем', type: TYPES.visionary },
    ],
  },
];

const RESULTS = {
  strategist: {
    title: 'Стратег',
    icon: '♟️',
    description:
      'Вы мыслите категориями рынка, конкуренции и цифр. Ваш суперсила — видеть картину целиком и выбирать ходы, которые ведут к устойчивому росту, а не к случайным победам.',
    strengths: [
      'Умение оценивать риски и возможности до запуска',
      'Фокус на метриках и конкурентных преимуществах',
      'Спокойствие в условиях неопределённости',
    ],
    tips: [
      'Делегируйте операционку, чтобы не застрять в аналитике',
      'Добавьте в команду креатора для быстрых экспериментов',
      'Раз в квартал пересматривайте стратегию по фактам, а не по инерции',
    ],
  },
  creator: {
    title: 'Креатор',
    icon: '⚡',
    description:
      'Вы — двигатель продукта и действия. Вам важно создавать, пробовать и улучшать руками. Бизнес для вас начинается с ценности для клиента, а не с презентации для инвесторов.',
    strengths: [
      'Быстрый запуск и итерации «сделал — проверил»',
      'Глубокая эмпатия к пользователю и продукту',
      'Энергия, которая заражает команду',
    ],
    tips: [
      'Наймите системщика для процессов и масштабирования',
      'Фиксируйте ключевые метрики, чтобы не утонуть в творчестве',
      'Учитесь говорить «нет» лишним фичам ради фокуса',
    ],
  },
  systemizer: {
    title: 'Системщик',
    icon: '⚙️',
    description:
      'Вы строите бизнес как механизм: процессы, роли, стандарты. Ваша сила — превращать хаос в предсказуемую машину, которая растёт без постоянного пожара.',
    strengths: [
      'Операционная дисциплина и прозрачность',
      'Масштабирование через процессы, а не героизм',
      'Надёжность и выполнение обещаний',
    ],
    tips: [
      'Оставляйте место для экспериментов — иначе застынете',
      'Партнёртесь с визионером для долгосрочного «зачем»',
      'Не перегружайте команду бюрократией на ранней стадии',
    ],
  },
  visionary: {
    title: 'Визионер',
    icon: '🚀',
    description:
      'Вы видите будущее раньше других и умеете вдохновлять на него. Ваш бизнес — не только про прибыль, а про смысл, миссию и изменение правил игры.',
    strengths: [
      'Сильная харизма и умение продавать идею',
      'Долгосрочное мышление и смелые цели',
      'Способность собирать людей вокруг миссии',
    ],
    tips: [
      'Подключите стратега для приземления видения в план',
      'Разбивайте большую мечту на короткие спринты с результатом',
      'Слушайте обратную связь рынка — видение нужно проверять',
    ],
  },
};

const TYPE_LABELS = {
  strategist: 'Стратег',
  creator: 'Креатор',
  systemizer: 'Системщик',
  visionary: 'Визионер',
};

const LETTERS = ['A', 'B', 'C', 'D'];
const TOTAL = QUESTIONS.length;
const ADVANCE_DELAY = 450;

let currentIndex = 0;
let scores = { strategist: 0, creator: 0, systemizer: 0, visionary: 0 };
let isTransitioning = false;

const screens = {
  start: document.getElementById('screen-start'),
  quiz: document.getElementById('screen-quiz'),
  result: document.getElementById('screen-result'),
};

const els = {
  progressLabel: document.getElementById('progress-label'),
  progressPercent: document.getElementById('progress-percent'),
  progressFill: document.getElementById('progress-fill'),
  questionNumber: document.getElementById('question-number'),
  questionText: document.getElementById('question-text'),
  answers: document.getElementById('answers'),
  resultCard: document.querySelector('.result-card'),
  resultBadge: document.getElementById('result-badge'),
  resultIcon: document.getElementById('result-icon'),
  resultTitle: document.getElementById('result-title'),
  resultDesc: document.getElementById('result-desc'),
  resultStrengths: document.getElementById('result-strengths'),
  resultTips: document.getElementById('result-tips'),
  scoresBars: document.getElementById('scores-bars'),
};

function showScreen(name) {
  Object.values(screens).forEach((s) => {
    s.classList.remove('screen-active');
  });
  const target = screens[name];
  target.classList.add('screen-active');
  const card = target.querySelector('.glass, .quiz-header');
  if (card) {
    card.style.animation = 'none';
    card.offsetHeight;
    card.style.animation = '';
  }
}

function resetQuiz() {
  currentIndex = 0;
  isTransitioning = false;
  scores = { strategist: 0, creator: 0, systemizer: 0, visionary: 0 };
}

function updateProgress() {
  const done = currentIndex;
  const percent = Math.round((done / TOTAL) * 100);
  els.progressLabel.textContent = `Вопрос ${Math.min(done + 1, TOTAL)} из ${TOTAL}`;
  els.progressPercent.textContent = `${percent}%`;
  els.progressFill.style.width = `${percent}%`;
}

function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  els.questionNumber.textContent = String(currentIndex + 1).padStart(2, '0');
  els.questionText.textContent = q.text;
  els.answers.innerHTML = '';

  q.answers.forEach((answer, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'answer-btn';
    btn.innerHTML = `
      <span class="answer-letter">${LETTERS[i]}</span>
      <span class="answer-text">${answer.text}</span>
    `;
    btn.addEventListener('click', () => selectAnswer(btn, answer.type));
    els.answers.appendChild(btn);
  });

  updateProgress();
}

function selectAnswer(btn, type) {
  if (isTransitioning) return;
  isTransitioning = true;

  btn.classList.add('selected');
  scores[type] += 1;

  setTimeout(() => {
    currentIndex += 1;
    if (currentIndex < TOTAL) {
      isTransitioning = false;
      renderQuestion();
    } else {
      els.progressFill.style.width = '100%';
      els.progressPercent.textContent = '100%';
      setTimeout(showResult, 200);
    }
  }, ADVANCE_DELAY);
}

function getWinner() {
  let max = -1;
  let winner = TYPES.strategist;
  const order = [TYPES.strategist, TYPES.creator, TYPES.systemizer, TYPES.visionary];

  order.forEach((type) => {
    if (scores[type] > max) {
      max = scores[type];
      winner = type;
    }
  });
  return winner;
}

function renderList(ul, items) {
  ul.innerHTML = items.map((item) => `<li>${item}</li>`).join('');
}

function renderScores() {
  const maxScore = Math.max(...Object.values(scores), 1);
  els.scoresBars.innerHTML = '';

  Object.keys(TYPE_LABELS).forEach((type) => {
    const pct = Math.round((scores[type] / maxScore) * 100);
    const div = document.createElement('div');
    div.className = 'score-item';
    div.innerHTML = `
      <div class="score-label">
        <span>${TYPE_LABELS[type]}</span>
        <span>${scores[type]} / ${TOTAL}</span>
      </div>
      <div class="score-track">
        <div class="score-bar ${type}" data-width="${pct}"></div>
      </div>
    `;
    els.scoresBars.appendChild(div);
  });

  requestAnimationFrame(() => {
    els.scoresBars.querySelectorAll('.score-bar').forEach((bar) => {
      bar.style.width = `${bar.dataset.width}%`;
    });
  });
}

function showResult() {
  const winner = getWinner();
  const data = RESULTS[winner];

  els.resultCard.dataset.type = winner;
  els.resultIcon.textContent = data.icon;
  els.resultTitle.textContent = data.title;
  els.resultDesc.textContent = data.description;
  renderList(els.resultStrengths, data.strengths);
  renderList(els.resultTips, data.tips);
  renderScores();

  isTransitioning = false;
  showScreen('result');
}

function startQuiz() {
  resetQuiz();
  showScreen('quiz');
  renderQuestion();
}

document.getElementById('btn-start').addEventListener('click', startQuiz);
document.getElementById('btn-restart').addEventListener('click', () => {
  resetQuiz();
  showScreen('start');
});
