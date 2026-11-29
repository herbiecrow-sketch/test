// ═══════════════════════════════════════════════════════
//  CHANGE THESE
// ═══════════════════════════════════════════════════════

const TRIGGER    = '25+';
const IFRAME_URL = 'https://herbiecrow-sketch.github.io/test/';   

// ═══════════════════════════════════════════════════════
//  Everything below is setup — no need to edit
// ═══════════════════════════════════════════════════════

const frame = document.createElement('iframe');
frame.sandbox = 'allow-scripts allow-pointer-lock allow-same-origin';
frame.style   = 'position:fixed; inset:0; width:100vw; height:100vh;'
              + ' border:0; z-index:9999; display:none;';
document.body.appendChild(frame);

function openCalculator() {
  frame.src = IFRAME_URL;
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
