// Host integration only: keep the prebuilt model/animation bundle intact.
// Intercept zoom inputs before OrbitControls while preserving single-pointer orbit.
const canvas = document.getElementById('threeCanvasFull');
const block = event => {
  event.preventDefault();
  event.stopImmediatePropagation();
};
canvas.addEventListener('wheel', block, { capture: true, passive: false });
canvas.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse' && event.button === 1) block(event);
}, { capture: true });

let orbitPointer = null;
canvas.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'touch') return;
  if (orbitPointer !== null) block(event);
  else orbitPointer = event.pointerId;
}, { capture: true });
for (const type of ['pointermove', 'pointerup', 'pointercancel']) {
  window.addEventListener(type, event => {
    if (event.pointerType !== 'touch') return;
    if (event.pointerId !== orbitPointer) block(event);
    else if (type !== 'pointermove') orbitPointer = null;
  }, { capture: true, passive: false });
}
for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
  canvas.addEventListener(type, block, { capture: true, passive: false });
}
window.addEventListener('blur', () => { orbitPointer = null; });
