const log = (...a) => { try { require('fs').appendFileSync(__dirname + '/loaded.log', a.join(' ') + '\n'); } catch (e) {} };
const Module = require('module');
const { pathToFileURL } = require('url');
const url = pathToFileURL(__dirname + '/fake-pg.mjs').href;
log('preload active', process.pid, typeof Module.registerHooks);
Module.registerHooks({
  resolve(spec, ctx, next) {
    if (/^pg(-[0-9a-f]{16})?$/.test(spec)) { log('serving', spec); return { url, format: 'module', shortCircuit: true }; }
    return next(spec, ctx);
  },
});
