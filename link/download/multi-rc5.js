// Only fetch the published installer when the visitor selects this mode.
// Authoritative hashes are generated from the release file before publication.
(() => {
  'use strict';
  if (!window.isSecureContext || !window.crypto?.subtle || !window.fetch ||
      !window.ReadableStream || !window.AbortController || !URL.createObjectURL) return;
  const name = 'WhiteCity-Link-20.23-RC5-Dual-x64.exe';
  const size = 86138155, step = 2 * 1024 * 1024;
  const expected = '5178d755e97631789711455c9ef9644da070fdf7e33dd810fbe20b9200439af7';
  const hashes = [
    '3feb5233aab23828b010983fd1eb70fd8bff802800719711d1559cfd7ad337c9',
    '9664624c5d22b97fa6d6d057c3c4ab56ad31e9e8d13c2ce51c5626d14c9b6706',
    '0e9a9c32af3b5d7313477872e2379e7e1154ef3ae801486e100855c941d556b8',
    'b105cbf759d3e77baf6d887df1fdc889b0e19c8e82ad22051f177d19b95e91ba',
    '199c145cf709d05eef331937035237924e71ec75034d0d343d3f6b2d612da4f9',
    'e59d1424eef8aaa93fa9dad43430081e994ee8d22dfa423e2486083128ed1aff',
    'e3b6651854bf0801961ff8ef66963762878b66194df7a53fd5088526cf9958a9',
    'fd4550f8c9acc76692095796d54591f14424095ec589f22e4f67773bb3810552',
    'f7a2c57d3f1f39a7670a6d73eb2687ee8d6b677c52d5176a3c49a6e90c48dc09',
    'a696e154584ec03e2dc6e91ce88a31eed6cb14c8b76e87edc2be350b0bec1b8f',
    'f76b445a1f7c7998f8834d3b6e5f6683f36342de4bdd6d4cf42a11a573a2a831',
    '5ebe84ab92379053437d7d3664890e0c29f0a689e67380905983ddbdda7dab6e',
    'be79cc27204fc3a4a5a6472330b9d62d0eb194d5f4d245b237492b6c1ba5145c',
    'd52805015a1c9988ab22b2d8a87384ed994d8799d63e636ad90f69ecc6f29472',
    '9eb02ea85f088d6c6624e062c141217babf9be5ae8a64f566000578ba42433d6',
    '8057dd4ea7dd35167c0efe2db06fb8d726dc06bb4e25415abbbf4e608501ff1f',
    'de25e73b302356684d4a056ce08f0119739053328d4d4eb610abcfc5c4251380',
    'ca297495fff46357472d8aa80b1a53b4f2c1c9c8fcfa561b71854cdef76f37a8',
    '9157fc079cf78e6eccc02b0e716c1f3a5c93bebdd8b42e83cefb35a4a3264a35',
    '9e24422e96cf283450ee26743be1bd80927388abf700d4702a55785ab232b8b8',
    'd72b869bbbbc5f43a766075e6fd0e84f6990b744c315bde20d9a075792f011ec',
    '5b0d84c2ebd710c1e67f1c0a50fdcf7fa1536ab25a3462540a3e866e7d0c896a',
    '4ef8ef56104a5128ceffca7bfb6f63c6d479cb46f0f6218232fc5e3b8c52f751',
    '897d4d3a134eb0798525527a6367cfc35a541651e4b52c7e12e8bed7143cacf0',
    '8a984e09813adb4a2d9d42ae9229f72e003e2c954014efc5268ca515b0fe863b',
    '2be09716bb24fc58a76f8b3c940297d690c5c2ec1e642f888b9a203fe4856dd6',
    '5d91cb46adb3333b854380724efb65c997df57b53110104d26b9046fc4798050',
    '46a10a5430f37c3a246a731546462fe071410d83f15b219f6dc189528a0133d8',
    '54d7a2f8b6fb95289957860628cd2e0753e4fc4e2f906035a22837a93c2686be',
    'c35af53c45656786af37a0a91106475b52f2347ae6014efb77a8dbb305510dfd',
    '0764c31053997b1ba4a46e89620813b9552cd30542a6b20c244d355ff0547819',
    '026d5fa94be34a77813e16d3742b7359a5deb14bda3009608c6cf4239779eca3',
    '4c5f0b2963437a93a9b4510a0d458e53a4b4ba4ab92bb91f19e89ee815c8c307',
    '05e4c9bc86b4ccfddff42f9a50640be5d20451746e4c6c2a30abd8a7d9d914ef',
    '08b8bda22b4301a50d228e2a04ba8cb7b6c5d38d2cb9cdfd1d63a5b8a590124c',
    'b2c673836ce4d539b9e3fc98c1f0f450bb567a0c4024ee2f2b5a9d26e0f10605',
    'dcad251fb2bcc892ee78542d3d1f9d93c1584695164a07bdd3eb4a884f3a6707',
    '25d2bdaed5c9008a8d8a29ccbfa977fe9e8d9b4c379d221469d55a9d190d4234',
    '3234c0283c541a555cf86e0133f588983f7cb90cf76537de74782fafae3bd64d',
    'aa471620abce22224253177750d8ba5ef265e50affbccac18ebbc661429d32b5',
    '0929148d3fc6e7c682cdf3a0543d5b188fa0eca0fc679aedca66923c573fae58',
    '4059e7213b57a17304a2f016e0221cc79ba37feb71e062282622b1db857b44a6'
  ];
  const sites = ['https://download.tongganstudio.com/', 'https://tongganstudio.com/link/download/'];
  const el = id => document.getElementById(id);
  const start = el('multi'), save = el('save-package'), panel = el('transfer');
  const label = el('transfer-state'), meter = el('transfer-bar'), stats = el('transfer-stats');
  if (!start || el('hash').textContent.trim() !== expected ||
      hashes.length !== Math.ceil(size / step) || !sites.every(u => document.querySelector('a[href="'+u+name+'"]') ||
      (u === sites[1] && document.querySelector('a[href="'+name+'"]')))) return;

  const done = new Set();
  let data, ready = 0, active = null, blobUrl;
  async function sha(bytes) {
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    return Array.from(digest, x => x.toString(16).padStart(2,'0')).join('');
  }
  function speed(rate) {
    return rate >= 1024000 ? (rate / 1048576).toFixed(1)+' MiB/s' : Math.round(rate / 1024)+' KiB/s';
  }
  function render(job) {
    const now = performance.now();
    const count = ready + job.loading.reduce((a,b) => a+b,0);
    const pct = Math.min(100, 100*count/size);
    meter.value = pct;
    stats.textContent = pct.toFixed(1)+'% · '+(count/1048576).toFixed(1)+' / '+(size/1048576).toFixed(1)+' MiB';
    if (!job.stop && count < size && now - job.time >= 500) {
      let msg = '平均 '+speed(Math.max(0,count-job.base)*1000/(now-job.time));
      if (job.errors.some(n => n >= 2)) msg += ' · 单线重试中';
      stats.textContent += ' · '+msg;
    }
  }
  function halt(job,reason) {
    if (job.stop) return;
    job.stop = reason;
    start.disabled = true;
    for (const c of job.controllers) c.abort();
  }
  async function readPart(job,slot,source,index) {
    const from = index*step, end = Math.min(size,from+step), len = end-from;
    const ctl = new AbortController();
    job.controllers.add(ctl);
    let timeout;
    function guard() {
      clearTimeout(timeout);
      timeout = setTimeout(() => ctl.abort(), 15000);
    }
    try {
      guard();
      const response = await fetch(sites[source]+name,{
        headers:{Range:'bytes='+from+'-'+(end-1)}, credentials:'omit',
        redirect:'error', cache:'no-store', referrerPolicy:'no-referrer', signal:ctl.signal
      });
      const length = response.headers.get('Content-Length');
      if (response.status !== 206 || !response.body ||
          response.headers.get('Content-Range') !== 'bytes '+from+'-'+(end-1)+'/'+size ||
          (length !== null && Number(length) !== len)) throw Error('range');
      const reader = response.body.getReader();
      let pos = from;
      for (;;) {
        const {value,done:finished} = await reader.read();
        if (finished) break;
        if (job.stop || ctl.signal.aborted || pos+value.length > end) throw Error('length');
        data.set(value,pos);
        pos += value.length;
        job.loading[slot] = pos-from;
        if (value.length) guard();
      }
      clearTimeout(timeout);
      if (pos !== end || await sha(data.subarray(from,end)) !== hashes[index]) throw Error('digest');
      done.add(index);
      ready += len;
    } finally {
      clearTimeout(timeout);
      ctl.abort();
      job.controllers.delete(ctl);
      job.loading[slot] = 0;
    }
  }
  async function worker(job,slot) {
    let source = slot % 2;
    while (!job.stop && job.queue.length) {
      const index = job.queue.shift();
      for (let attempt=0; attempt<3 && !job.stop; attempt++) {
        if (job.errors[source] >= 2 && job.errors[1-source] < 2) source = 1-source;
        try {
          await readPart(job,slot,source,index);
          job.errors[source] = 0;
          break;
        } catch {
          if (job.stop) return;
          job.errors[source]++;
          source = 1-source;
          if (attempt === 2) halt(job,'interrupted');
        }
      }
    }
  }
  async function download() {
    if (active) { halt(active,'paused'); return; }
    const job = {queue:hashes.map((_,i)=>i).filter(i=>!done.has(i)),loading:[0,0,0,0],
                 controllers:new Set(),errors:[0,0],base:ready,time:performance.now()};
    active = job;
    panel.hidden = false;
    start.textContent = '暂停下载';
    label.textContent = '正在分段下载，请保持页面打开';
    render(job);
    const timer = setInterval(()=>render(job),400);
    try {
      if (!data) data = new Uint8Array(size);
      await Promise.all(job.loading.map((_,i)=>worker(job,i)));
      render(job);
      if (job.stop) {
        label.textContent = job.stop==='paused' ? '已暂停。本页保留校验通过的分段。' : '连接中断或分段异常。可继续重试，或改用普通下载。';
        start.textContent = '继续下载';
        return;
      }
      start.disabled = true;
      label.textContent = '正在核对完整安装包的 SHA-256';
      if (done.size !== hashes.length || ready !== size || await sha(data) !== expected) throw Error('checksum');
      blobUrl = URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));
      data = null;
      save.href = blobUrl;
      save.download = name;
      save.hidden = false;
      start.hidden = true;
      const seconds = (performance.now()-job.time)/1000;
      stats.textContent = (size/1048576).toFixed(2)+' MiB · 本次平均 '+speed((size-job.base)/Math.max(seconds,0.001));
      label.textContent = 'SHA-256 一致。请点击保存，安装包仍未签名。';
      save.focus({preventScroll:true});
    } catch {
      halt(job,'error');
      done.clear(); data = null; ready = 0;
      meter.value = 0;
      label.textContent = '无法完成下载或校验，未提供保存。请用普通下载并核对 SHA-256。';
      stats.textContent = '';
      start.textContent = '重新下载';
    } finally {
      clearInterval(timer);
      active = null;
      start.disabled = false;
    }
  }
  start.addEventListener('click',download);
  start.hidden = false;
  window.addEventListener('pagehide',ev => {
    if (!ev.persisted && blobUrl) URL.revokeObjectURL(blobUrl);
  });
})();
