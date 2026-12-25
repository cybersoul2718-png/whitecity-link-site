// Only fetch the published installer when the visitor selects this mode.
// Authoritative hashes are generated from the release file before publication.
(() => {
  'use strict';
  if (!window.isSecureContext || !window.crypto?.subtle || !window.fetch ||
      !window.ReadableStream || !window.AbortController || !URL.createObjectURL) return;
  const name = 'WhiteCity-Link-20.23-RC2-Dual-x64.exe';
  const size = 85882213, step = 2 * 1024 * 1024;
  const expected = 'a7417bae1322f1f1ef589e0ee32e5f6bf2ae9b7831b282e028f584352db61ce3';
  const hashes = [
    '384e1ec105b194c2eb3a08b1c57b8f35a9caa6ef83bf452062e51ae0475ed61a',
    '58831309cd54eed658d027526dcfe0ee68b435ab73015469509dbab15ccd307a',
    'bfed2f72e9981cf3ef8e3b2be195a6d00046ea11c7aadf43e53a30ec372c4874',
    'babc97b732c31537a6106ab401eaf4dc21e92de7a8b589e0d502600128ca3083',
    'c393d2dc1902181a77f437b52e0f9b551443b8350f37ecce24bf0947d2797f36',
    '2244127aa8b712cd0a089034a129dd7aed8bf667affcb31a0b80a474976fee4a',
    'a5ea72d576f2967149782f463f6d41a88727dd1c7288f790850ef1189aaa9106',
    '2f22060752f7686ea0ac689d81fc1d38b4097daec506ee16b4488b5f0b445e84',
    '978715990169065db1e786d18d8dd10457b1b58762d31aed6413a9880251b29a',
    '78c8f71845d643304a7b7ce799ccb792d1eea7c45a9cbe952be8297bb3577d13',
    'fea0cc5500ff42e76f653bcd187785c6d819ef2013ad7248bead53fe37bea205',
    '48d9dc209d26d964167258ad2172dd3b02cd045389533c19e985cff57b6e5229',
    '700fcec4e3bba6e9caf930b1f79915da6e44c347b1d6acda07dc3e52b5251072',
    'bb67a07dc86eefe35d76b943465a46773d837d8d0270b74a38bb04c9febe3755',
    '444677ba1794d7d1f857a0610d2beb8780179ef8aea6a0cdac3392120e8aa403',
    '8dc6074cc611d4dbf32ac8b35c3f0843705c6c60b756213ad89535a03c2a67cb',
    '08ac0b22be273f5f3b23f8bc31e798d91af75876c95d650a5019a001a9db7e36',
    'd933b2d49976b06b618c55752e723a1543319ffefa3341954cadc5cd97848fa6',
    'aa1b4b18c887b30471541fdcea310f872f5754e6a6f3f5d236d85362694f4b29',
    'a7a65b698658bf730fbda76e6b5256c39b5830dab70095b0ea36ab5341a40166',
    '9f696330591c63981ee453da6d5b990f5b22716f8cc2d292db3f7dc39547345e',
    '018221c3d97853c4e4d99094afb8e4cb6d811673407d3ff9b35953a18376495f',
    '35b7fb89be55ed83784d00759a51cdd10119c6e84495311d21866527e69407be',
    'd1a0700109e6cb79576c631a61b03310d7fa7d36e3416cf6d01f3e261a3d952b',
    '77678a5818e81ac750b785b1f92bd5e4e2e73bb5e74b1718b44baeee4163b4a4',
    '3b5f1f867db78272caded3422206d871cd64e431db82b36c2de4223d4dbcbd19',
    '0eeb7d804600159b05b236d2ee130a27dc02b93d0304e463988cabe390e597ae',
    '20207b580f40bc0c960490b64c632ffcea5394e34886dada292b4da968db1cc4',
    '63c05374dcdf906f680d479937879999156f3fdf44b30e2916e08c8c41b6d4bf',
    'f36ed9d10398fe54c0d6034c27c77c2a81c8a6b3c5b455f0ac9dba86994eedc0',
    '2d819e23b3abb4622072053d13dfdf77501600c90f98c6aeed33ca1a06e131b6',
    '3c4188dccec8e2a845d3e2ce36b25ddff8d04a1abdcfe816051acbf5812b633e',
    '25fca9757c2f186ca391e5aba6c7e571deb354c25ad168fabd9c618303cdb077',
    '8a9068d6085d92b2e4ce5baefb15c0ba4b5417900942d7d42f4f3791cc87632f',
    'eb595f9b97eef624b2176d9bcbad75ad5d18963f03fa6665174b84946058b775',
    '779d3a7c0c4ed7cadc3e52f759563f8a9fd82834699a1daaecec4a79eeb6a345',
    '9e0ebfaf22bd860fac36d942adad7296338a4509e56dd24d0a6f159f8d085b18',
    '23e2fa322b2ec827d62dbba87031dbc65b824f2d1de5802b1484839f1887cfd9',
    'f25e093484ee01889d72e953c5a58545f7ed89b8cda24656293b52fa2ce181d5',
    '7820a5cdc4d6e424990eca7960f443efb8898bcdb843a15886b5e4cf50103c2f',
    '08a1b1331aa4de52b412058cfac74a69aa5dad9ad480e59fd24eb1a77b1d6747'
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
