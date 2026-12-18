const plot = document.querySelector('#spikes');
const buttons = document.querySelectorAll('.switch button');
let seed = 41;
function random() {
  seed = seed * 16807 % 2147483647;
  return seed / 2147483647;
}
const bins = Array.from({length: 120}, (_, i) => i);
const shuffled = [...bins];
for (let i = bins.length - 1; i > 0; i--) {
  const j = Math.floor(random() * (i + 1));
  [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
}
// A schematic raster, not an audio sample. Permute whole columns to preserve counts.
const columns = bins.map(i => {
  const peak = (x, w) => Math.exp(-(((i-x)/w)**2));
  const amplitude = 1 + 8*peak(19,6) + 22*peak(43,11) + 13*peak(74,7) + 5*peak(95,5);
  const height = amplitude*(.65+.35*random());
  const group = document.createElementNS(plot.namespaceURI, 'g');
  for (let y=-20; y<=20; y++) {
    if (Math.abs(y)>height || (y && random()<.12)) continue;
    const dot = document.createElementNS(plot.namespaceURI,'circle');
    dot.setAttribute('cy',83+y*4);
    dot.setAttribute('cx',2);
    dot.setAttribute('r',1.45);
    dot.setAttribute('fill', Math.abs(y)>height*.75 ? '#caf689' : '#74dec3');
    group.append(dot);
  }
  plot.append(group);
  return group;
});
function show(mode) {
  columns.forEach((column,i)=>column.setAttribute('transform','translate('+4*(mode ? shuffled[i] : i)+' 0)'));
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(mode===i)));
  document.querySelector('#score').textContent = mode ? '17.30%' : '76.33%';
}
buttons.forEach((button,i)=>button.addEventListener('click',()=>show(i)));
show(0);
document.querySelector('.switch').hidden = false;
