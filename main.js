const br=document.getElementById('br');
br.onclick=()=>{const on=br.getAttribute('aria-pressed')!=='true';br.setAttribute('aria-pressed',on);document.body.classList.toggle('show-braille',on)};
const board=document.getElementById('board'),msg=document.getElementById('msg'),start=board.innerHTML;
const hints=['Hint 1 of 5, the idea: look at how little room the black king has.','Hint 2 of 5: its own rook and pawns are boxing it in.','Hint 3 of 5: you only need one piece, and it can jump.','Hint 4 of 5: the knight wants to reach the f file.','Hint 5 of 5: move the knight from g5 to f7.'];
let from=null,n=0,done=false;
const at=s=>board.querySelector(`[data-sq="${s}"]`);
const clear=()=>{board.querySelectorAll('[aria-pressed]').forEach(b=>b.removeAttribute('aria-pressed'));from=null};
board.onclick=e=>{const b=e.target.closest('button');if(!b||done)return;const s=b.dataset.sq;
 if(b.querySelector('svg.w')){const again=from===s;clear();if(!again){from=s;b.setAttribute('aria-pressed','true');msg.textContent=`Selected ${s}. Now pick a square.`}else msg.textContent='Selection cleared.';return}
 if(!from){msg.textContent='Select a white piece first.';return}
 if(!(LEGAL[from]||[]).includes(s)){msg.textContent=`That piece cannot move to ${s}. Try another square.`;return}
 if(from==='g5'&&s==='f7'){const a=at(from),name=b.getAttribute('aria-label');b.innerHTML=a.innerHTML;a.innerHTML='';b.setAttribute('aria-label',`${s}, white knight`);a.setAttribute('aria-label',`${from}, empty`);done=true;clear();msg.textContent='Checkmate. That is a smothered mate, and you found it. Now imagine what else we could figure out together.';return}
 msg.textContent=`${from} to ${s} is a legal move, but it is not mate. Try again.`;clear()};
document.getElementById('hint').onclick=()=>{msg.textContent=done?'Already solved. Press Reset to play again.':hints[Math.min(n++,4)]};
document.getElementById('reset').onclick=()=>{board.innerHTML=start;from=null;n=0;done=false;msg.textContent='White to move.'};
const roles=['founder','data science student','UI/UX designer','film photographer','chess player','basketball player'];
const role=document.getElementById('role'),pause=document.getElementById('pause');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 let i=0,len=roles[0].length,dir=-1,timer;
 const tick=()=>{len+=dir;role.textContent=roles[i].slice(0,len);let wait=dir>0?85:45;
  if(dir>0&&len===roles[i].length){dir=-1;wait=1600}else if(dir<0&&len===0){dir=1;i=(i+1)%roles.length;wait=300}
  timer=setTimeout(tick,wait)};
 timer=setTimeout(tick,1600);pause.hidden=false;
 pause.onclick=()=>{if(timer){clearTimeout(timer);timer=0;role.textContent=roles[i];len=roles[i].length;dir=-1;pause.textContent='Resume typing'}else{pause.textContent='Pause typing';tick()}};
}
