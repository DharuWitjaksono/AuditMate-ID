import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const servers = [];
let configuredServer;

async function reservePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      server.close((error) => {
        if (error) reject(error);
        else resolve(address.port);
      });
    });
  });
}

async function startServer(apiKey) {
  const port = await reservePort();
  const child = spawn(process.execPath, [path.join(root, 'index.js')], {
    cwd: root,
    env: {
      ...process.env,
      PORT: String(port),
      GEMINI_API_KEY: apiKey,
      GEMINI_MODEL: 'auditmate-test-model'
    },
    stdio: 'ignore'
  });
  const server = { child, baseUrl: `http://127.0.0.1:${port}` };
  servers.push(server);

  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (child.exitCode !== null) {
      throw new Error(`AuditMate server exited early with code ${child.exitCode}`);
    }
    try {
      const response = await fetch(`${server.baseUrl}/api/health`, {
        signal: AbortSignal.timeout(500)
      });
      if (response.ok) return server;
    } catch {
      // The child process may need another short interval to bind its port.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  child.kill('SIGTERM');
  throw new Error('AuditMate server did not become ready within 6 seconds.');
}

async function stopServer(server) {
  if (!server || server.child.exitCode !== null || server.child.signalCode !== null) return;
  const exited = new Promise((resolve) => server.child.once('exit', resolve));
  server.child.kill('SIGTERM');
  await Promise.race([
    exited,
    new Promise((resolve) => setTimeout(resolve, 2_000))
  ]);
  if (server.child.exitCode === null && server.child.signalCode === null) {
    server.child.kill('SIGKILL');
  }
}

async function postChat(server, body) {
  return fetch(`${server.baseUrl}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body)
  });
}

before(async () => {
  // Placeholder key is deliberately never used for a provider request.
  configuredServer = await startServer('test-only-placeholder');
});

after(async () => {
  await Promise.all(servers.map(stopServer));
});

test('health endpoint reports process and configured-key state', async () => {
  const response = await fetch(`${configuredServer.baseUrl}/api/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, 'ok');
  assert.equal(body.app, 'AuditMate ID');
  assert.equal(body.model, 'auditmate-test-model');
  assert.equal(body.apiKeyConfigured, true);
});

test('chat rejects a missing conversation', async () => {
  const response = await postChat(configuredServer, {});
  assert.equal(response.status, 400);
});

test('chat rejects an empty conversation', async () => {
  const response = await postChat(configuredServer, { conversation: [] });
  assert.equal(response.status, 400);
});

test('chat rejects invalid roles', async () => {
  const response = await postChat(configuredServer, {
    conversation: [{ role: 'system', text: 'not allowed' }]
  });
  assert.equal(response.status, 400);
});

test('chat requires the first message to be from user', async () => {
  const response = await postChat(configuredServer, {
    conversation: [
      { role: 'model', text: 'unexpected first message' },
      { role: 'user', text: 'question' }
    ]
  });
  assert.equal(response.status, 400);
});

test('chat requires alternating roles', async () => {
  const response = await postChat(configuredServer, {
    conversation: [
      { role: 'user', text: 'first' },
      { role: 'user', text: 'second' }
    ]
  });
  assert.equal(response.status, 400);
});

test('chat requires the final message to be from user', async () => {
  const response = await postChat(configuredServer, {
    conversation: [
      { role: 'user', text: 'question' },
      { role: 'model', text: 'answer' }
    ]
  });
  assert.equal(response.status, 400);
});

test('chat enforces the 30-message limit', async () => {
  const conversation = Array.from({ length: 31 }, (_, index) => ({
    role: index % 2 === 0 ? 'user' : 'model',
    text: 'message'
  }));
  const response = await postChat(configuredServer, { conversation });
  assert.equal(response.status, 400);
});

test('chat enforces the 8,000-character per-message limit', async () => {
  const response = await postChat(configuredServer, {
    conversation: [{ role: 'user', text: 'x'.repeat(8_001) }]
  });
  assert.equal(response.status, 400);
});

test('chat returns 503 before validation when the API key is absent', async () => {
  const server = await startServer('');
  const response = await postChat(server, { conversation: [] });
  assert.equal(response.status, 503);
});

test('malformed JSON is rejected with HTTP 400', async () => {
  const response = await fetch(`${configuredServer.baseUrl}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{"conversation":'
  });
  assert.equal(response.status, 400);
});
