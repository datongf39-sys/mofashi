/* 无头 Edge 视觉与行为检查：手机/桌面视口、主界面、学部地点弹窗、教室、控制台。
   用法：node tools/cdp_check.js
   输出：tools/_shots/*.png 与 tools/_shots/report.json
*/
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'tools', '_shots');
const PORT = 9444;
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const URL = 'file:///' + path.join(ROOT, 'index.html').replace(/\\/g, '/');

fs.mkdirSync(OUT, { recursive: true });

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function waitEndpoint() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const list = await fetch('http://127.0.0.1:' + PORT + '/json/list').then(r => r.json());
      const blank = list.find(t => t.type === 'page' && t.url === 'about:blank');
      if (blank && blank.webSocketDebuggerUrl) return blank;
    } catch (e) {}
    await sleep(250);
  }
  throw new Error('CDP endpoint not ready');
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    let id = 0;
    const pending = new Map();
    const events = [];
    ws.addEventListener('message', ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve: res, reject: rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(JSON.stringify(msg.error)));
        else res(msg.result);
      } else if (msg.method) {
        events.push(msg);
      }
    });
    ws.addEventListener('error', reject);
    ws.addEventListener('open', () => resolve({
      send(method, params = {}) {
        id += 1;
        ws.send(JSON.stringify({ id, method, params }));
        return new Promise((res, rej) => pending.set(id, { resolve: res, reject: rej }));
      },
      events,
      close() { ws.close(); }
    }));
  });
}

const MEASURE = `
  (function () {
    var modalBody = document.querySelector('.modal__body');
    var bar = document.getElementById('action-bar');
    var first = bar && bar.querySelector('.action');
    var rect = bar ? bar.getBoundingClientRect() : null;
    return JSON.stringify({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
      sh: document.documentElement.scrollHeight,
      ch: document.documentElement.clientHeight,
      loc: MGP.game.state.locationId,
      active: (document.querySelector('.screen.is-active') || {}).id || '',
      crestW: (document.querySelector('.crest-img') || {}).naturalWidth || 0,
      envW: (document.querySelector('.envelope-art__img') || {}).naturalWidth || 0,
      scene: (document.getElementById('scene-name') || {}).textContent,
      meta: (document.getElementById('scene-meta') || {}).textContent,
      path: (document.querySelector('.place__path b') || {}).textContent,
      actions: [].map.call(document.querySelectorAll('#action-bar .action__label b'), function (n) { return n.textContent; }),
      crowded: bar ? bar.classList.contains('is-crowded') : false,
      barBottom: rect ? Math.round(rect.bottom) : null,
      actionBottom: first ? Math.round(first.getBoundingClientRect().bottom) : null,
      tabs: document.querySelectorAll('.location__tab').length,
      chips: document.querySelectorAll('.location__faculty-chip').length,
      cards: document.querySelectorAll('.location__card').length,
      rooms: document.querySelectorAll('.location__room').length,
      facultyHead: (document.querySelector('.location__faculty-head h3') || {}).textContent,
      classroomHead: (document.querySelector('.classroom__head h4') || {}).textContent,
      modalOpen: !!document.querySelector('.modal.is-open'),
      modalScrollTop: modalBody ? Math.round(modalBody.scrollTop) : null,
      modalScrollHeight: modalBody ? modalBody.scrollHeight : null,
      toast: (document.querySelector('.toast.is-on .toast__text') || {}).textContent || ''
    });
  })()
`;

async function runViewport(cdp, name, width, height, setup, settle = 1400) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width, height, deviceScaleFactor: 1, mobile: width < 600
  });
  await cdp.send('Page.navigate', { url: URL });
  await sleep(800);
  await cdp.send('Runtime.evaluate', { expression: setup, awaitPromise: true });
  await sleep(settle);
  const metrics = await cdp.send('Runtime.evaluate', { expression: MEASURE, returnByValue: true });
  const shot = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(shot.data, 'base64'));
  console.log(name, metrics.result.value);
  return Object.assign({ name, width, height }, JSON.parse(metrics.result.value));
}

function boot(extra) {
  return `
    MGP.game.reset();
    MGP.game.patchPlayer({name:'林栀',raceId:'elf',gender:'f',age:'16',departmentId:'lucis',origin:'银叶港',appearance:'浅色长发'});
    MGP.game.markOpeningDone();
    MGP.game.setLocation('lucis-teaching');
    MGP.router.go('main',{opening:false});
    ${extra || ''}
    'ok';
  `;
}

(async () => {
  const profile = path.join(ROOT, 'tools', '_edge_profile_check');
  const proc = spawn(EDGE, [
    '--headless=new', '--disable-gpu', '--disable-extensions', '--no-first-run', '--no-default-browser-check',
    '--allow-file-access-from-files', '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + profile, '--window-size=1280,800', 'about:blank'
  ], { stdio: 'ignore' });

  try {
    const target = await waitEndpoint();
    const cdp = await connect(target.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await cdp.send('Log.enable');

    const report = [];

    report.push(await runViewport(cdp, 'mobile-title', 316, 870,
      "MGP.game.reset();MGP.router.go('title');", 900));

    report.push(await runViewport(cdp, 'mobile-envelope', 316, 870,
      "MGP.game.reset();MGP.router.go('title');setTimeout(function(){document.querySelector('#screen-title [data-action=start]').click();},350);", 1200));

    report.push(await runViewport(cdp, 'mobile-letter', 316, 870,
      "MGP.game.reset();MGP.router.go('letter');", 1200));

    report.push(await runViewport(cdp, 'tablet-main', 829, 870, boot()));

    report.push(await runViewport(cdp, 'desktop-main', 1280, 800, boot()));

    report.push(await runViewport(cdp, 'desktop-location', 1280, 800,
      boot("setTimeout(function(){MGP.locationPicker.openFaculty('lucis',{focusRooms:true});},320);")));

    report.push(await runViewport(cdp, 'mobile-faculty', 316, 870,
      boot("MGP.game.setLocation('plaza');MGP.router.go('main',{opening:false});setTimeout(function(){MGP.locationPicker.openFaculty('lucis');},320);")));

    report.push(await runViewport(cdp, 'mobile-abyssi', 316, 870,
      boot("MGP.game.setLocation('plaza');MGP.router.go('main',{opening:false});setTimeout(function(){MGP.locationPicker.openFaculty('abyssi');},320);")));

    report.push(await runViewport(cdp, 'mobile-public', 316, 870,
      boot("MGP.game.setLocation('plaza');MGP.router.go('main',{opening:false});setTimeout(function(){MGP.locationPicker.open({mode:'public'});},320);")));

    report.push(await runViewport(cdp, 'mobile-location', 316, 870,
      boot("setTimeout(function(){MGP.locationPicker.openFaculty('lucis',{focusRooms:true});},320);")));

    report.push(await runViewport(cdp, 'mobile-teaching-action', 316, 870,
      boot("setTimeout(function(){var b=document.querySelector('#action-bar .action[data-act=rooms]');if(b)b.click();},420);")));

    report.push(await runViewport(cdp, 'mobile-classroom', 316, 870,
      boot("MGP.game.setLocation('lucis-room-oratory');MGP.router.go('main',{opening:false});")));

    report.push(await runViewport(cdp, 'mobile-back-action', 316, 870,
      boot("MGP.game.setLocation('lucis-room-oratory');MGP.router.go('main',{opening:false});setTimeout(function(){var b=document.querySelector('#action-bar .action[data-act=back]');if(b)b.click();},420);")));

    report.push(await runViewport(cdp, 'mobile-library', 316, 870,
      boot("MGP.game.setLocation('lucis-library');MGP.router.go('main',{opening:false});")));

    report.push(await runViewport(cdp, 'desktop-special', 1280, 800,
      boot("MGP.game.setLocation('stellae-special-tower');MGP.router.go('main',{opening:false});")));

    report.push(await runViewport(cdp, 'mobile-dorm', 316, 870,
      boot("MGP.game.setLocation('abyssi-dorm');MGP.router.go('main',{opening:false});")));

    report.push(await runViewport(cdp, 'desktop-canteen', 1280, 800,
      boot("MGP.game.setLocation('fornacis-canteen');MGP.router.go('main',{opening:false});")));

    const logs = cdp.events.filter(e => e.method === 'Log.entryAdded').map(e => e.params.entry).filter(e => e.level === 'error');
    const consoleErrors = cdp.events.filter(e => e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error');
    const failed = cdp.events.filter(e => e.method === 'Network.loadingFailed');

    const errors = {
      console: consoleErrors.map(e => e.params.args.map(a => a.value || a.description).join(' ')),
      log: logs.map(e => e.text),
      network: failed.map(e => e.params.errorText)
    };
    fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify({ report, errors }, null, 2), 'utf8');
    console.log('errors', JSON.stringify(errors));
    cdp.close();
  } finally {
    proc.kill();
  }
})().catch(err => { console.error(err); process.exit(1); });
