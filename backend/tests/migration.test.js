const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const app = require('../src/app');

test('legacy APIs are unavailable during migration', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  for (const path of [
    'auth/login', 'users/project-users', 'containers/', 'object/demo',
    'account/logs', 'projects/', 'activity/recent', 'check/health',
  ]) {
    const response = await fetch(base + '/api/' + path, {
      method: path === 'auth/login' ? 'POST' : 'GET',
    });
    assert.equal(response.status, 503, path);
    assert.equal((await response.json()).success, false);
  }
  assert.equal((await fetch(base + '/api/unknown')).status, 404);
});
