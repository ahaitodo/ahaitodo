/* ============================================================
   段落 DuanLuo.cn — 全站共享脚本
   包含：主题切换、复制、通用文本处理函数（各工具页共用）
   ============================================================ */

/* ---------- 主题切换（沿用原站 localStorage 键名 theme） ---------- */
function toggleTheme(){
  document.documentElement.classList.toggle('dark');
  var dark = document.documentElement.classList.contains('dark');
  var btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = dark ? '☀️' : '🌙';
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

(function initTheme(){
  if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.classList.add('dark');
    document.addEventListener('DOMContentLoaded', function(){
      var btn = document.getElementById('themeToggle');
      if (btn) btn.textContent = '☀️';
    });
  }
})();

/* ---------- 复制到剪贴板（带提示） ---------- */
function copyText(text, tipEl){
  function done(){
    if (!tipEl) return;
    tipEl.style.display = 'inline';
    setTimeout(function(){ tipEl.style.display = 'none'; }, 2000);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function(){ fallbackCopy(text, done); });
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, done){
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
  if (done) done();
}

/* ---------- 通用文本处理 ---------- */

/* HTML 转义 */
function escapeHtml(s){
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

var _AZ_END = /[A-Za-z0-9]$/;
var _AZ_START = /^[A-Za-z0-9]/;
var _CJK = /[\u4e00-\u9fa5\u3400-\u4dbf\u3000-\u303f\uff00-\uffef]/;

function _needSpace(prev, next){
  var a = _AZ_END.test(prev);
  var b = _AZ_START.test(next);
  if (a && b) return true;              // 英文/数字 与 英文/数字
  if (a && _CJK.test(next)) return true; // 英文 与 中文
  if (_CJK.test(prev) && b) return true; // 中文 与 英文
  return false;
}

/* 把被硬换行拆开的行合并成一个自然段（中文直接拼接，英文/中英混排补空格） */
function joinSmart(block){
  var lines = block.split('\n').map(function(l){ return l.trim(); }).filter(function(l){ return l; });
  var out = '';
  for (var i = 0; i < lines.length; i++) {
    if (!out) { out = lines[i]; continue; }
    var prev = out[out.length - 1];
    var next = lines[i][0];
    out += _needSpace(prev, next) ? ' ' + lines[i] : lines[i];
  }
  return out;
}

/* 把文本按句末标点切成句子（中英文标点都支持，标点跟在句尾） */
function splitSentences(text){
  var parts = text.match(/[^。！？!?；;…]+[。！？!?；;…]+[”"』」）)]*|[^。！？!?；;…]+$/g) || [text];
  var out = [];
  for (var i = 0; i < parts.length; i++) {
    var subs = parts[i].split(/(?<=[.!?])\s+/);   // 英文句号/问号/感叹号 + 空格
    for (var j = 0; j < subs.length; j++) {
      var s = subs[j].trim();
      if (s) out.push(s);
    }
  }
  return out;
}

/* 中文标点修正：仅当 ASCII 标点紧邻中文字符时才转全角（, ; : ! ?） */
function fixChinesePunct(s){
  var map = { ',': '，', ';': '；', ':': '：', '!': '！', '?': '？' };
  s = s.replace(/([\u4e00-\u9fa5])([,;:!?])/g, function(m, c, p){ return c + map[p]; });
  s = s.replace(/([,;:!?])([\u4e00-\u9fa5])/g, function(m, p, c){ return map[p] + c; });
  return s;
}
