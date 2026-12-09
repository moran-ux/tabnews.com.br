import rows from './data.cjs';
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
export class Client {
  on() { return this; } once() { return this; } off() { return this; } removeListener() { return this; }
  async connect() { return this; }
  async query(q) { return run(q); }
  release() {} async end() {}
}
export class Pool extends Client {
  totalCount = 0; idleCount = 0; waitingCount = 0;
  async connect() { return new Client(); }
}
export const types = { setTypeParser() {}, getTypeParser() { return (x) => x; }, builtins: {} };
export const defaults = {};
export default { Pool, Client, types, defaults };
