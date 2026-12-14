(() => {
  const heartArea = document.querySelector('.hearts');
  const symbols = ['♡','♥','✧'];
  function floatHeart(){
    if(!heartArea) return;
    const h=document.createElement('span');
    h.className='heart-float'; h.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    h.style.left=Math.random()*100+'%'; h.style.fontSize=(12+Math.random()*19)+'px';
    h.style.animationDuration=(8+Math.random()*7)+'s'; document.body.appendChild(h);
    setTimeout(()=>h.remove(),16000);
  }
  for(let i=0;i<10;i++) setTimeout(floatHeart,i*450);
  setInterval(floatHeart,900);

  const openLetter=document.getElementById('openLetter');
  if(openLetter) openLetter.addEventListener('click',()=>{
    const env=document.querySelector('.envelope');
    env.classList.add('open');
    setTimeout(()=>{
      document.getElementById('letterContent').hidden=false;
      document.getElementById('letterContent').scrollIntoView({behavior:'smooth',block:'start'});
      confetti(55);
      openLetter.disabled=true;
      openLetter.style.opacity='.55';
    },650);
  });

  const openGift=document.getElementById('openGift');
  if(openGift) openGift.addEventListener('click',()=>{
    document.getElementById('giftMessage').hidden=false;
    document.getElementById('gift').style.animation='none';
    openGift.textContent='🎉 انفتحت المفاجأة!';
    openGift.disabled=true;
    confetti(100);
  });

  function confetti(count){
    for(let i=0;i<count;i++){
      const c=document.createElement('i'); c.className='confetti';
      c.style.left=Math.random()*100+'%';
      c.style.background=['#ff8fbd','#d4a9ff','#ffe29a','#ffffff'][i%4];
      c.style.animationDelay=(Math.random()*.8)+'s';
      c.style.transform=`rotate(${Math.random()*180}deg)`;
      document.body.appendChild(c); setTimeout(()=>c.remove(),4000);
    }
  }
})();