import assert from 'node:assert/strict';

import { resetDemo, route } from './core.mjs';

resetDemo();

assert.equal((await route('GET', '/api/health')).status, 200);
assert.equal((await route('PUT', '/api/profile/intent', { intent: 'forever' })).status, 422);
assert.equal((await route('PUT', '/api/profile/intent', { intent: 'pair' })).status, 200);
assert.equal((await route('POST', '/api/interview/answer', { questionId: 'pace', answer: 'Сначала присматриваюсь' })).status, 200);
assert.equal((await route('POST', '/api/profile/summary/confirm')).status, 200);
assert.equal((await route('GET', '/api/recommendations/current')).status, 200);
assert.equal((await route('POST', '/api/matches/demo/interest')).status, 200);
assert.equal((await route('POST', '/api/matches/demo/share-consent', { fields: ['intent', 'pace', 'relocation_question'] })).status, 200);
assert.equal((await route('POST', '/api/date-proposals/demo')).status, 201);
assert.equal((await route('POST', '/api/date-proposals/demo/confirm')).status, 200);
assert.equal((await route('POST', '/api/date-proposals/demo/feedback', { rating: 5, safety: 'yes' })).status, 201);

const session = await route('GET', '/api/session/demo');
assert.equal(session.body.matchStatus, 'date_confirmed');
assert.equal(session.body.events.length, 8);

console.log('Love OS API contract: OK');
