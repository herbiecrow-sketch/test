// ═══════════════════════════════════════════════════════
//  CHANGE THESE
// ═══════════════════════════════════════════════════════

const TRIGGER    = '25+';
const IFRAME_URL = 'https://www.python.org';

// ═══════════════════════════════════════════════════════
//  Everything below is setup — no need to edit
// ═══════════════════════════════════════════════════════

const frame = document.createElement('iframe');
frame.sandbox = 'allow-scripts allow-pointer-lock';
frame.allow   = 'fullscreen *';
frame.style   = 'position:fixed; inset:0; width:100vw; height:100vh;'
              + ' border:0; z-index:9999; display:none;';
document.body.appendChild(frame);

const CALC_HTML = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { box-sizing: border-box; }
    body { font-family: system-ui, sans-serif; background:#111; color:#eee;
           display:grid; place-items:center; height:100vh; margin:0; }
    #display { font-size:2.4rem; padding:.5rem 1rem; text-align:right;
               min-width:14ch; background:#000; border:1px solid #444;
               border-radius:4px; margin-bottom:.75rem; }
    #keys { display:grid; grid-template-columns:repeat(4,1fr); gap:.4rem; }
    button { font-size:1.3rem; padding:.7rem 0; border:0; border-radius:4px;
             background:#2a2a2a; color:#eee; cursor:pointer; }
    button:hover { background:#3a3a3a; }
    #lockBtn { grid-column:span 4; background:#1a3a5a; }
    #hint { display:none; color:#888; font-size:.85rem; text-align:center; }
  </style>
</head>
<body>
  <div>
    <div id="display">0</div>
    <div id="keys"></div>
    <button id="lockBtn">Lock mouse</button>
    <p id="hint">Press Esc to unlock</p>
  </div>
  <script>
    const display = document.getElementById('display');
    const keys    = document.getElementById('keys');
    const lockBtn = document.getElementById('lockBtn');
    const hint    = document.getElementById('hint');
    let acc = 0, op = null, fresh = true;
    '7 8 9 ÷ 4 5 6 × 1 2 3 − 0 . = +'.split(' ').forEach(ch => {
      const b = document.createElement('button');
      b.textContent = ch;
      b.addEventListener('click', () => press(ch));
      keys.appendChild(b);
    });
    function press(ch) {
      if ((ch >= '0' && ch <= '9') || ch === '.') {
        display.textContent = fresh ? ch : display.textContent + ch;
        fresh = false;
      } else if (ch === '=') {
        const b = parseFloat(display.textContent);
        acc = op ? evalOp(acc, b, op) : b;
        op = null; fresh = true;
        display.textContent = String(acc);
      } else {
        const a = parseFloat(display.textContent);
        if (op) { acc = evalOp(acc, a, op); display.textContent = String(acc); }
        else { acc = a; }
        op = ch; fresh = true;
      }
    }
    function evalOp(a, b, o) {
      return o === '+' ? a + b : o === '−' ? a - b
           : o === '×' ? a * b : a / b;
    }
    lockBtn.addEventListener('click', () => {
      document.documentElement.requestPointerLock();
    });
    document.addEventListener('pointerlockchange', () => {
      const locked = document.documentElement.pointerLockElement !== null;
      lockBtn.style.display = locked ? 'none' : '';
      hint.style.display    = locked ? '' : 'none';
    });
  <\/script>
</body>
</html>`;

function openCalculator() {
  if (IFRAME_URL) {
    frame.src = IFRAME_URL;
  } else {
    frame.srcdoc = CALC_HTML;
  }
  frame.style.display = 'block';
}

const input = document.getElementById('userInput');
let triggered = false;

input.addEventListener('keydown', (e) => {
  if (triggered) return;
  if (e.key === 'Enter' && input.value === TRIGGER) {
    triggered = true;
    openCalculator();
  }
});   
