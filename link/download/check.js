'use strict';
const byId = id => document.getElementById(id);
const file = byId('file'), result = byId('result');
let request = 0;
file.onchange = async () => {
  const current = ++request;
  result.className = '';
  const selected = file.files[0];
  if (!selected) { result.textContent = ''; return; }
  const fail = '文件与 Alpha 17.1 不一致，请勿运行。';
  if (selected.size !== 23663696) { result.textContent = fail; return; }
  result.textContent = '正在本机校验…';
  try {
    const bytes = await crypto.subtle.digest('SHA-256', await selected.arrayBuffer());
    if (request !== current) return;
    const digest = Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2,'0')).join('');
    const match = digest === byId('hash').textContent;
    result.className = match ? 'ok' : '';
    result.textContent = match ? 'SHA-256 一致。此版本仍未签名。' : fail;
  } catch {
    if (request === current) result.textContent = '无法校验，请先停止安装，换用新版浏览器再试。';
  }
};
const steps = [...document.querySelectorAll('input[type=checkbox]')];
const fallback = document.querySelector('textarea');
function update() {
  byId('count').textContent = '已完成 ' + steps.filter(s=>s.checked).length + ' / ' + steps.length;
  byId('copied').textContent = '';
  fallback.hidden = true;
}
steps.forEach(s=>s.onchange=update);
update();
byId('report').onclick = async () => {
  const lines = steps.map(s => s.closest('label').querySelector('b').textContent + '　' + (s.checked ? '通过' : '未确认'));
  const report = ['WhiteCity Link 0.6.0-alpha.17.1', ...lines, 'Windows 版本及提示（请脱敏）'].join('\n');
  try {
    await navigator.clipboard.writeText(report);
    byId('copied').textContent = '已复制';
  } catch {
    fallback.value = report;
    fallback.hidden = false;
    fallback.select();
    byId('copied').textContent = '请手动复制';
  }
};
file.disabled = false;
byId('report').disabled = false;
