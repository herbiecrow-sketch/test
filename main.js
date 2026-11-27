// ═══════════════════════════════════════════════════════
//  CHANGE THESE
// ═══════════════════════════════════════════════════════

const TRIGGER    = '25+';   // the problem that opens the iframe
const IFRAME_URL = 'python.org';      // leave '' for inline srcdoc, or set a URL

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
  <base href="./">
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
  <script src="calc.js"><\/script>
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

input.addEventListener('input', () => {
  if (triggered) return;
  if (input.value.endsWith(TRIGGER)) {
    triggered = true;
    openCalculator();
  }
});   
