// calc.js — runs inside the srcdoc iframe (only used when IFRAME_URL is '')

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
