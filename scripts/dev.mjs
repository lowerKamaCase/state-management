import { spawn, spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { connect } from 'node:net';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const backend = join(root, 'backend');
const frontend = join(root, 'frontend');
const npmCli = process.env.npm_execpath || join(dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
const children = [];
let stopping = false;

function runDocker(args) {
  return spawnSync('docker', args, { encoding: 'utf8', windowsHide: true });
}

function stopChildren() {
  for (const child of children) {
    if (child.exitCode !== null || !child.pid) {
      continue;
    }
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true });
    } else {
      child.kill('SIGTERM');
    }
  }
}

function stop(code) {
  if (stopping) {
    return;
  }
  stopping = true;
  stopChildren();
  process.exitCode = code;
}

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));

function delay(ms) {
  return new Promise((resolveDelay) => setTimeout(resolveDelay, ms));
}

function canConnect(host, port) {
  return new Promise((resolveConnection) => {
    const socket = connect({ host, port });
    socket.setTimeout(1000);
    socket.once('connect', () => {
      socket.destroy();
      resolveConnection(true);
    });
    socket.once('error', () => resolveConnection(false));
    socket.once('timeout', () => {
      socket.destroy();
      resolveConnection(false);
    });
  });
}

async function waitFor(check, timeoutMs, description) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await check()) {
      return;
    }
    await delay(2000);
  }
  throw new Error(`${description} did not become ready.`);
}

function databaseAddress() {
  const envFile = join(backend, '.env');
  if (!existsSync(envFile)) {
    throw new Error('backend/.env is missing. Create it from backend/.env.example.');
  }
  const match = readFileSync(envFile, 'utf8').match(/^DATABASE_URL=(.*)$/m);
  if (!match) {
    throw new Error('DATABASE_URL is missing from backend/.env.');
  }
  const url = new URL(match[1].trim().replace(/^['"]|['"]$/g, ''));
  return { host: url.hostname, port: Number(url.port || 5432) };
}

async function startDatabase({ host, port }) {
  if (host !== 'localhost' && host !== '127.0.0.1') {
    return;
  }
  if (await canConnect(host, port)) {
    console.log(`PostgreSQL is already available on ${host}:${port}.`);
    return;
  }
  if (process.platform === 'win32' && runDocker(['info']).status !== 0) {
    const desktop = 'C:\\Program Files\\Docker\\Docker\\Docker Desktop.exe';
    if (!existsSync(desktop)) {
      throw new Error('Docker Desktop is not installed.');
    }
    console.log('Starting Docker Desktop...');
    spawn(desktop, [], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
  }
  await waitFor(() => runDocker(['info']).status === 0, 90000, 'Docker');
  const container = 'tables-backend-pg';
  const inspect = runDocker(['inspect', '--format', '{{.State.Running}}', container]);
  if (inspect.status !== 0) {
    throw new Error(`Docker container ${container} is missing. Create the local PostgreSQL container first.`);
  }
  if (inspect.stdout.trim() !== 'true') {
    const result = runDocker(['start', container]);
    if (result.status !== 0) {
      throw new Error(`Could not start ${container}: ${result.stderr.trim()}`);
    }
  }
  await waitFor(() => canConnect(host, port), 30000, 'PostgreSQL');
  console.log(`PostgreSQL is ready on ${host}:${port}.`);
}

function startServer(label, cwd, script, args = []) {
  const child = spawn(process.execPath, [npmCli, 'run', script, ...args], { cwd, stdio: 'inherit' });
  children.push(child);
  child.once('error', (error) => {
    console.error(`${label} failed to start: ${error.message}`);
    stop(1);
  });
  child.once('exit', (code) => {
    if (!stopping) {
      console.error(`${label} stopped (exit code ${code ?? 'unknown'}).`);
      stop(code || 1);
    }
  });
}

try {
  if (!existsSync(npmCli)) {
    throw new Error('npm CLI was not found next to Node.js. Install npm with Node.js.');
  }
  for (const directory of [backend, frontend]) {
    if (!existsSync(join(directory, 'node_modules'))) {
      throw new Error(`Dependencies are missing in ${directory}. Run npm install there once.`);
    }
  }
  await startDatabase(databaseAddress());
  startServer('Backend', backend, 'start:dev');
  startServer('Frontend', frontend, 'dev', ['--', '--strictPort']);
  console.log('Backend: http://localhost:3000/api/docs');
  console.log('Frontend: http://localhost:5173');
  console.log('Press Ctrl+C to stop both servers.');
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  stop(1);
}
