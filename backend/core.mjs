const allowedIntents = new Set(['pair', 'friends', 'open']);
const allowedShareFields = new Set(['intent', 'pace', 'relocation_question']);

const summary = {
  title: 'Как со мной',
  text: 'Я тёплый, но не мгновенный. Люблю живые планы, честные границы и людей, рядом с которыми не нужно играть роль.',
  tags: ['пара', 'медленно → близко', 'водолей · игровой слой'],
  layers: [
    { id: 'self', title: 'Самоописание', note: 'темп, общение, ценности' },
    { id: 'signals', title: 'Сигналы', note: 'фото и возраст подтверждены' },
    { id: 'play', title: 'Игровой слой', note: 'астрология включена' },
  ],
};

const recommendation = {
  id: 'sasha-29',
  name: 'Саша',
  age: 29,
  distance: '1,8 км',
  intent: 'пара',
  bio: 'Люблю понятных людей, нелепые маленькие музеи и планы, которые начинаются с кофе, а заканчиваются новым районом.',
  tags: ['любит план + импульс', 'вечера'],
  why: 'Одинаковый темп сближения и формат первой встречи. Важно уточнить отношение к переезду.',
  signals: ['Фото подтверждено', 'Возраст подтвержден', '3 встречи подтверждены обеими сторонами'],
};

const protocol = {
  checks: [
    { status: 'ok', title: 'Намерение совпало', note: 'Оба ищете романтические отношения.' },
    { status: 'ok', title: 'Темп совпал', note: 'Без недели пустой переписки, но и без давления.' },
    { status: 'question', title: 'Один вопрос', note: 'Саша допускает переезд. Для вас тема пока открыта.' },
  ],
  fields: [
    { id: 'intent', label: 'намерение', shared: true },
    { id: 'pace', label: 'темп', shared: true },
    { id: 'relocation_question', label: 'вопрос о переезде', shared: true },
    { id: 'raw_answers', label: 'сырые ответы', shared: false },
  ],
};

const dateProposal = {
  id: 'date-01',
  time: '19:30',
  date: 'ПЯТНИЦА · 17 ИЮЛЯ',
  place: '«Художественный»',
  details: 'Арбатская · кофе и прогулка · 60–90 мин',
  safetySignal: 'Лена получит ссылку на 3 часа',
  confirmedBySasha: true,
};

const messages = [
  { id: 'hint-1', author: 'lyuba', text: 'Начните с темы, где уже есть живое совпадение: спонтанные планы после работы.' },
  { id: 'user-1', author: 'user', text: 'Привет! Я поддерживаю идею не переписываться неделю. Кофе и прогулка?' },
  { id: 'sasha-1', author: 'sasha', text: 'Очень. Я свободна завтра после семи. Передадим нашим менеджерам рутину с местом?' },
  { id: 'user-2', author: 'user', text: 'Давай. Центр, тихо, без пафоса.' },
];

const makeState = () => ({
  id: 'demo-user',
  intent: null,
  answers: [],
  summary: { ...summary, confirmed: false },
  recommendation,
  protocol,
  matchStatus: 'candidate',
  sharedFields: [],
  messages: structuredClone(messages),
  dateProposal: { ...dateProposal, confirmedByUser: false },
  feedback: null,
  events: [],
});

// ponytail: in-memory state is enough for the concept; move it to Postgres after real accounts exist.
let state = makeState();

const response = (status, body) => ({ status, body });
const fail = (status, code, message) => response(status, { error: { code, message } });
const snapshot = () => structuredClone(state);

const record = (type, details = {}) => {
  state.events.push({ id: state.events.length + 1, type, details, at: new Date().toISOString() });
};

export function resetDemo() {
  state = makeState();
  return snapshot();
}

export async function route(method, value, body = {}) {
  const url = new URL(value, 'http://localhost');
  const path = url.pathname.replace(/^\/api/, '') || '/';

  if (method === 'GET' && path === '/health') {
    return response(200, { ok: true, service: 'love-os-api', version: '0.2.0' });
  }

  if (method === 'GET' && path === '/session/demo') return response(200, snapshot());

  if (method === 'POST' && path === '/session/demo/reset') {
    return response(200, resetDemo());
  }

  if (method === 'PUT' && path === '/profile/intent') {
    if (!allowedIntents.has(body.intent)) return fail(422, 'invalid_intent', 'Выберите один из доступных режимов.');
    state.intent = body.intent;
    state.answers = [];
    state.summary.confirmed = false;
    state.matchStatus = 'candidate';
    state.sharedFields = [];
    record('intent.selected', { intent: body.intent });
    return response(200, snapshot());
  }

  if (method === 'POST' && path === '/interview/answer') {
    if (typeof body.questionId !== 'string' || !body.questionId.trim()) return fail(422, 'invalid_question', 'Не указан вопрос.');
    if (typeof body.answer !== 'string' || !body.answer.trim() || body.answer.length > 500) return fail(422, 'invalid_answer', 'Ответ должен содержать от 1 до 500 символов.');
    const answer = { questionId: body.questionId, answer: body.answer.trim() };
    const index = state.answers.findIndex((item) => item.questionId === answer.questionId);
    if (index >= 0) state.answers[index] = answer;
    else state.answers.push(answer);
    record('interview.answered', { questionId: answer.questionId });
    return response(200, { answers: structuredClone(state.answers), summary: structuredClone(state.summary) });
  }

  if (method === 'POST' && path === '/profile/summary/confirm') {
    if (!state.intent) return fail(409, 'intent_required', 'Сначала выберите намерение.');
    state.summary.confirmed = true;
    record('summary.confirmed');
    return response(200, structuredClone(state.summary));
  }

  if (method === 'GET' && path === '/recommendations/current') {
    if (!state.summary.confirmed) return fail(409, 'summary_required', 'Сначала подтвердите резюме.');
    return response(200, { recommendation: structuredClone(state.recommendation), matchStatus: state.matchStatus });
  }

  if (method === 'POST' && path === '/matches/demo/interest') {
    state.matchStatus = 'agent_review';
    record('match.interest', { matchId: 'demo' });
    return response(200, { matchStatus: state.matchStatus, protocol: structuredClone(state.protocol) });
  }

  if (method === 'POST' && path === '/matches/demo/share-consent') {
    if (state.matchStatus !== 'agent_review') return fail(409, 'interest_required', 'Сначала позовите Любу.');
    if (!Array.isArray(body.fields) || body.fields.some((field) => !allowedShareFields.has(field))) {
      return fail(422, 'invalid_share_fields', 'Можно передать только разрешённые поля протокола.');
    }
    state.sharedFields = [...new Set(body.fields)];
    state.matchStatus = 'chat_open';
    record('match.share_consent', { fields: state.sharedFields });
    return response(200, { matchStatus: state.matchStatus, sharedFields: structuredClone(state.sharedFields) });
  }

  if (method === 'POST' && path === '/matches/demo/messages') {
    if (state.matchStatus !== 'chat_open' && state.matchStatus !== 'date_proposed') return fail(409, 'chat_closed', 'Чат ещё не открыт.');
    if (typeof body.text !== 'string' || !body.text.trim() || body.text.length > 1000) return fail(422, 'invalid_message', 'Сообщение должно содержать от 1 до 1000 символов.');
    const message = { id: `user-${state.messages.length + 1}`, author: 'user', text: body.text.trim() };
    state.messages.push(message);
    record('message.sent', { messageId: message.id });
    return response(201, message);
  }

  if (method === 'POST' && path === '/date-proposals/demo') {
    if (state.matchStatus !== 'chat_open') return fail(409, 'chat_required', 'Сначала откройте человеческий чат.');
    state.matchStatus = 'date_proposed';
    record('date.proposed', { dateId: state.dateProposal.id });
    return response(201, structuredClone(state.dateProposal));
  }

  if (method === 'POST' && path === '/date-proposals/demo/confirm') {
    if (state.matchStatus !== 'date_proposed') return fail(409, 'proposal_required', 'Предложение встречи ещё не создано.');
    state.dateProposal.confirmedByUser = true;
    state.matchStatus = 'date_confirmed';
    record('date.confirmed', { dateId: state.dateProposal.id });
    return response(200, { matchStatus: state.matchStatus, dateProposal: structuredClone(state.dateProposal) });
  }

  if (method === 'POST' && path === '/date-proposals/demo/feedback') {
    if (state.matchStatus !== 'date_confirmed') return fail(409, 'date_required', 'Обратная связь доступна после подтверждённой встречи.');
    if (!Number.isInteger(body.rating) || body.rating < 1 || body.rating > 5) return fail(422, 'invalid_rating', 'Оценка должна быть от 1 до 5.');
    if (!['yes', 'unsure', 'help'].includes(body.safety)) return fail(422, 'invalid_safety', 'Выберите статус безопасности.');
    state.feedback = { rating: body.rating, safety: body.safety };
    record('date.feedback', { rating: body.rating, safety: body.safety });
    return response(201, structuredClone(state.feedback));
  }

  return fail(404, 'not_found', 'Маршрут не найден.');
}
