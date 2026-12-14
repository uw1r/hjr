(() => {
  const area = document.querySelector('.floaters');
  if (!area) return;
  const symbols = ['♡','✦','♥','✧'];
  function floatOne() {
    const el = document.createElement('span');
    el.className = 'floater';
    el.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left = Math.random()*100 + '%';
    el.style.fontSize = (12 + Math.random()*22) + 'px';
    el.style.animationDuration = (7 + Math.random()*7) + 's';
    area.appendChild(el);
    setTimeout(() => el.remove(), 15000);
  }
  for (let i=0;i<13;i++) setTimeout(floatOne, i*350);
  setInterval(floatOne, 650);
})();