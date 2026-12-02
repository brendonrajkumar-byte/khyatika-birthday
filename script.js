const screens = [...document.querySelectorAll('.screen')];
function showScreen(id){
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
  window.scrollTo({top:0,behavior:'smooth'});
}
document.getElementById('openBtn').addEventListener('click',()=>showScreen('memories'));
document.getElementById('letterBtn').addEventListener('click',()=>showScreen('letter'));
document.getElementById('cakeBtn').addEventListener('click',()=>showScreen('finale'));
document.getElementById('replayBtn').addEventListener('click',()=>showScreen('welcome'));
document.getElementById('wishBtn').addEventListener('click',()=>{
  document.getElementById('finalMessage').textContent='A whole sky of good wishes, just for you, Khyatika! ♡';
  const symbols=['♡','✦','✧','🌸','✨'];
  for(let i=0;i<34;i++){
    const bit=document.createElement('span');
    bit.className='confetti';
    bit.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    bit.style.left=Math.random()*100+'vw';
    bit.style.animationDelay=Math.random()*.8+'s';
    document.body.appendChild(bit);
    setTimeout(()=>bit.remove(),3600);
  }
});