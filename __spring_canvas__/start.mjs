import { spawn } from 'node:child_process';
import path from 'node:path';
const port = process.env.PORT || '3000';
const preload = path.resolve('__spring_canvas__/fake-pg.cjs');
const env = { ...process.env, NODE_OPTIONS: `${process.env.NODE_OPTIONS || ''} --require ${preload}`.trim() };
const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '--port', port, '--hostname', '127.0.0.1'], { stdio: 'inherit', env });
child.on('exit', (c) => process.exit(c ?? 0));
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => child.kill(s));
