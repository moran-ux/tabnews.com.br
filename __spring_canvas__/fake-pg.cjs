const log=(...a)=>{try{require('fs').appendFileSync(__dirname+'/loaded.log',a.join(' ')+'\n')}catch(e){}};
const Module = require('module');
const rows = require('./data.cjs');
function run(q) {
  const text = typeof q === 'string' ? q : (q && q.text) || '';
  if (/SHOW max_connections/i.test(text)) return [{ rows: [{ max_connections: 100 }] }, { rows: [{ superuser_reserved_connections: 3 }] }];
  if (/numbackends/i.test(text)) return { rows: [{ opened_connections: 1 }], rowCount: 1 };
  if (/total_rows/.test(text) && /FROM\s+contents|ranked/i.test(text)) {
    const vals = (q && q.values) || [];
    const limit = Number(vals[0]) || 30, offset = Number(vals[1]) || 0;
    const r = rows.slice(offset, offset + limit);
    return { rows: r, rowCount: r.length };
  }
  return { rows: [], rowCount: 0 };
}
class Client {
  on() { return this; } once() { return this; } off() { return this; } removeListener() { return this; }
  async connect() { return this; }
  async query(q) { return run(q); }
  release() {} async end() {}
}
class Pool extends Client {
  totalCount = 0; idleCount = 0; waitingCount = 0;
  async connect() { return new Client(); }
}
const fake = { Pool, Client, types: { setTypeParser() {}, getTypeParser() { return (x) => x; }, builtins: {} }, defaults: {}, native: null };
fake.default = fake;
log('[fake-pg] preload active', process.pid);
const orig = Module._load;
Module._load = function (request, ...rest) {
  if (/^pg(-[0-9a-f]+)?$/.test(request)) { log('[fake-pg] serving', request); return fake; }
  return orig.call(this, request, ...rest);
};
