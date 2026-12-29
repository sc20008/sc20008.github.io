const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// reveal
if(!calm&&'IntersectionObserver'in window){document.documentElement.classList.add('js');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.05});
 $$('.reveal').forEach(e=>io.observe(e));
 const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,end=+el.dataset.count,dec=(el.dataset.count.split('.')[1]||'').length,t0=performance.now();
  const f=t=>{const k=Math.min(1,(t-t0)/1200);el.textContent=(el.dataset.pre||'')+(end*(1-(1-k)**3)).toFixed(dec)+(el.dataset.suf||'');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}));
 $$('[data-count]').forEach(e=>co.observe(e))}
// card spotlight
$$('.card').forEach(c=>c.onpointermove=e=>{const r=c.querySelector('.art').getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
// cursor ring
if(!calm&&matchMedia('(pointer:fine)').matches){const d=document.createElement('div');d.id='dot';d.hidden=true;document.body.append(d);let x=0,y=0,cx=0,cy=0;
 addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(d.hidden){cx=x;cy=y;d.hidden=false}d.classList.toggle('on',!!e.target.closest('a,button'))});
 (function f(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;d.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(f)})()}
// terminal
const term=$('#term'),out=$('#out'),cmd=$('#cmd');
const go={home:'/',work:'/work/',about:'/about/',contact:'/contact/',brightstart:'/work/brightstart/',nvda:'/work/nvda/',chessblitz:'/work/chessblitz/',transit:'/work/transit/',enerjee:'/work/enerjee/',phishing:'/work/phishing/'};
const say=t=>{out.textContent+=t+'\n';out.scrollTop=out.scrollHeight};
const open_=()=>{if(!term.open){term.showModal();cmd.focus()}};
$('#openterm').onclick=open_;
addEventListener('keydown',e=>{if(e.key==='/'&&!e.target.matches('input')){e.preventDefault();open_()}});
$('#closeterm').onclick=()=>term.close();
$('#termform').onsubmit=e=>{e.preventDefault();const v=cmd.value.trim().toLowerCase();cmd.value='';if(!v)return;say('$ '+v);
 if(v==='help')say('ls, open <name>, whoami, skills, sudo hire saanvi, clear');
 else if(v==='ls')say(Object.keys(go).join('  '));
 else if(v.startsWith('open ')&&Object.hasOwn(go,v.slice(5)))location.href=go[v.slice(5)];
 else if(v==='whoami')say('A curious recruiter, hopefully.');
 else if(v==='skills')say('python  sql  pytorch  hugging-face  scikit-learn  fastapi  nlp  ocr');
 else if(v==='sudo hire saanvi'){say('Permission granted. Opening contact page...');setTimeout(()=>location.href=go.contact,900)}
 else if(v==='clear')out.textContent='';
 else say('Command not found: '+v+'. Type help to see what works.')};
// typed line
const t=$('#typed');
if(t&&!calm){const L=['fine-tuning narration models for young readers','teaching a screen reader to read unlabeled icons','turning Stockfish evaluations into plain English','mapping job access by transit with R5','forecasting solar, wind, hydro and demand'];
 let i=0,n=L[0].length,d=-1,h=setTimeout(tick,1800);const b=$('#pause');b.hidden=false;
 function tick(){n+=d;t.textContent=L[i].slice(0,n);let w=d>0?45:20;if(d>0&&n>=L[i].length){d=-1;w=1800}else if(d<0&&n<=0){d=1;i=(i+1)%L.length;w=250}h=setTimeout(tick,w)}
 b.onclick=()=>{if(h){clearTimeout(h);h=0;t.textContent=L[i];n=L[i].length;d=-1;b.textContent='Resume typing'}else{b.textContent='Pause typing';tick()}}}
// BrightStart: read aloud
const story=$('#story');
if(story){const words=story.textContent.trim().split(/\s+/);story.innerHTML=words.map(w=>`<span>${w}</span>`).join(' ');const s=$$('#story span');let h;
 const stop=()=>{clearInterval(h);s.forEach(x=>x.className='');speechSynthesis?.cancel()};
 $('#play').onclick=()=>{stop();let i=0;const rate=+$('#pace').value;if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(words.join(' '));u.rate=rate;speechSynthesis.speak(u)}
  const lit=()=>{s.forEach((x,j)=>x.className=j===i?'on':'');if(i++>=s.length)stop()};lit();h=setInterval(lit,380/rate)};
 $('#stop').onclick=stop}
// NVDA demo
const mode=$('#mode');
if(mode){let on=false;mode.onclick=()=>{on=!on;mode.setAttribute('aria-pressed',on);$('#read').textContent=on?'Labels on. Select an icon again.':'Labels off. Select an icon.'};
 $$('.toolbar button').forEach(b=>b.onclick=()=>$('#read').textContent='Screen reader says: '+(on?`"${b.dataset.name}, button"`:'"button, unlabeled"'));
 const B='⠁⠃⠉⠙⠑⠋⠛⠓⠊⠚⠅⠇⠍⠝⠕⠏⠟⠗⠎⠞⠥⠧⠺⠭⠽⠵',inp=$('#brin');
 const conv=()=>$('#brout').textContent=[...inp.value.toLowerCase()].map(ch=>{const k=ch.charCodeAt(0)-97;return k>=0&&k<26?B[k]:ch===' '?' ':''}).join('')||'Type some letters.';
 inp.oninput=conv;conv()}
// transit
const q=$('#swap');
if(q){const set=v=>{$$('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));$('#jobs').textContent=v==='hi'?'36.2K':'2.3K';$('#bar').style.setProperty('--w',v==='hi'?'100%':'6.4%')};$$('[data-v]').forEach(b=>b.onclick=()=>set(b.dataset.v))}
// energy toy
const sun=$('#sun');
if(sun){const draw=()=>{const s=+sun.value,w=+$('#wind').value,hy=+$('#hydro').value;let sup='',dem='',short=0;
  for(let h=0;h<24;h++){const d=55+20*Math.exp(-((h-20)**2)/8)+12*Math.exp(-((h-10)**2)/10);const p=s*Math.max(0,Math.sin((h-6)/12*Math.PI))+w*(.7+.3*Math.cos(h/3))+hy;if(p<d)short++;const x=h*(600/23);sup+=`${x},${240-Math.min(p,160)*1.45} `;dem+=`${x},${240-d*1.45} `}
  $('#sup').setAttribute('points',sup);$('#dem').setAttribute('points',dem);$('#verdict').textContent=short?`Supply falls short of demand in ${short} of 24 hours. Add more of a source.`:'Supply covers demand in all 24 hours.'};
 ['sun','wind','hydro'].forEach(i=>$('#'+i).oninput=draw);draw()}
// phishing rules
const url=$('#url');
if(url){const check=()=>{const v=url.value.trim(),f=[];if(!v){$('#verdict').textContent='Type a web address to check it.';return}
  let host=v.replace(/^[a-z]+:\/\//i,'').split(/[\/?#]/)[0].split('@').pop().split(':')[0];
  if(/^\d+(\.\d+){3}$/.test(host))f.push('uses a raw IP address');if(v.includes('@'))f.push('has an @ symbol');if(v.length>=54)f.push('is unusually long');if(host.includes('-'))f.push('has a dash in the domain');if(!/^\d+(\.\d+){3}$/.test(host)&&host.split('.').filter(x=>x!=='www').length>3)f.push('stacks many subdomains');if(host.includes('https'))f.push('puts "https" inside the domain name');
  $('#verdict').textContent=f.length?`${f.length} warning sign${f.length>1?'s':''}: this address ${f.join(', ')}.`:'None of these six warning signs found. That does not prove it is safe.'};
 url.oninput=check;check()}
// chess
const board=$('#board');
if(board){const msg=$('#msg'),start=board.innerHTML,hints=['Hint 1 of 5, the idea: look at how little room the black king has.','Hint 2 of 5: its own rook and pawns box it in.','Hint 3 of 5: one piece is enough, and it can jump.','Hint 4 of 5: the knight wants the f file.','Hint 5 of 5: move the knight from g5 to f7.'];
 let from=null,n=0,done=false;const at=s=>board.querySelector(`[data-sq="${s}"]`),clr=()=>{$$('#board [aria-pressed]').forEach(b=>b.removeAttribute('aria-pressed'));from=null};
 board.onclick=e=>{const b=e.target.closest('button');if(!b||done)return;const s=b.dataset.sq;
  if(b.querySelector('svg.w')){const again=from===s;clr();if(!again){from=s;b.setAttribute('aria-pressed','true');msg.textContent=`Selected ${s}. Now pick a square.`}else msg.textContent='Selection cleared.';return}
  if(!from){msg.textContent='Select a white piece first.';return}
  if(!(LEGAL[from]||[]).includes(s)){msg.textContent=`That piece cannot move to ${s}. Try another square.`;return}
  if(from==='g5'&&s==='f7'){const a=at(from);b.innerHTML=a.innerHTML;a.innerHTML='';b.setAttribute('aria-label',s+', white knight');a.setAttribute('aria-label','g5, empty');done=true;clr();msg.textContent='Checkmate. That is a smothered mate.';return}
  msg.textContent=`${from} to ${s} is legal, but it is not mate. Try again.`;clr()};
 $('#hint').onclick=()=>msg.textContent=done?'Already solved. Press Reset to play again.':hints[Math.min(n++,4)];
 $('#reset').onclick=()=>{board.innerHTML=start;from=null;n=0;done=false;msg.textContent='White to move.'}}

// pictures made from my photo
const load=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=src});
const pixels=(img,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,w,h);return g.getImageData(0,0,w,h).data};
const lum=(d,i)=>(d[i]*.299+d[i+1]*.587+d[i+2]*.114)/255;
const face=$('#face');
if(face)load('/img/cut.png').then(img=>{
 const W=360,H=450,k=Math.min(2,devicePixelRatio||1),g=face.getContext('2d');face.width=W*k;face.height=H*k;g.setTransform(k,0,0,k,0,0);
 const step=3,cols=W/step,rows=Math.floor(H/step),d=pixels(img,cols,rows),P=[];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const i=(y*cols+x)*4;if(d[i+3]<128)continue;const l=Math.pow(lum(d,i),.9);
  P.push({hx:x*step+1.5,hy:y*step+1.5,x:calm?x*step+1.5:Math.random()*W,y:calm?y*step+1.5:Math.random()*H,u:0,v:0,s:.9+l*2,a:.22+l*.78})}
 let m={x:-999,y:-999},run=false;
 const draw=()=>{g.clearRect(0,0,W,H);for(const p of P){g.globalAlpha=p.a;g.fillStyle='#fff';g.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}g.globalAlpha=1};
 const step_=()=>{let moving=0;for(const p of P){const dx=p.x-m.x,dy=p.y-m.y,q=Math.hypot(dx,dy);if(q<60&&q>0){const f=(60-q)/60*3;p.u+=dx/q*f;p.v+=dy/q*f}
   p.u+=(p.hx-p.x)*.025;p.v+=(p.hy-p.y)*.025;p.u*=.84;p.v*=.84;p.x+=p.u;p.y+=p.v;moving+=Math.abs(p.u)+Math.abs(p.v)}
  draw();if(moving>2)requestAnimationFrame(step_);else run=false};
 const go_=()=>{if(!run&&!calm){run=true;requestAnimationFrame(step_)}};
 face.onpointermove=face.onpointerdown=e=>{const r=face.getBoundingClientRect();m={x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};go_()};
 face.onpointerleave=face.onpointerup=()=>{m={x:-999,y:-999};go_()};
 $('#scatter').onclick=()=>{for(const p of P){p.u+=(Math.random()-.5)*40;p.v+=(Math.random()-.5)*40}go_()};
 if(calm){draw();$('#scatter').hidden=true}else go_()});
// about: photo against machine view
const art_=$('#seen');
if(art_)load('/img/cut.png').then(img=>{
 const W=720,H=900,g=art_.getContext('2d');art_.width=W;art_.height=H;
 const paint=mode=>{g.fillStyle='#060606';g.fillRect(0,0,W,H);g.fillStyle='#fff';
  if(mode==='ascii'){const c=90,r=75,d=pixels(img,c,r),ramp='.:-=+*#%@';g.font='11px Mono,monospace';g.textBaseline='top';
   for(let y=0;y<r;y++)for(let x=0;x<c;x++){const i=(y*c+x)*4;if(d[i+3]>127)g.fillText(ramp[Math.min(8,lum(d,i)*11|0)],x*8,y*12)}}
  else{const c=120,r=152,d=pixels(img,c,r),bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
   for(let y=0;y<r;y++)for(let x=0;x<c;x++){const i=(y*c+x)*4;if(d[i+3]>127&&Math.min(1,.08+lum(d,i)*1.25)>(bayer[y%4*4+x%4]+.5)/16){g.beginPath();g.arc(x*6+(x>>1)*0+3,y*5.92+3,2.2,0,7);g.fill()}}}
  $('#seen-label').textContent=mode==='ascii'?'As text characters':'As braille-style dots'};
 $$('[data-mode]').forEach(b=>b.onclick=()=>{$$('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===b));paint(b.dataset.mode)});
 document.fonts.ready.then(()=>paint('ascii'))});
const sl=$('#slide');if(sl)sl.oninput=()=>$('.compare').style.setProperty('--cut',sl.value+'%');
// exploded view
const ex=$('#explode');if(ex){const set=()=>$('.stack').style.setProperty('--gap',ex.value);ex.oninput=set;set()}
// stretchy button
$$('.goo').forEach(a=>{if(calm)return;const blob=a.querySelector('i.drop');
 a.onpointermove=e=>{const r=a.getBoundingClientRect();blob.style.transform=`translate(${(e.clientX-r.left-r.width/2)*1.1}px,${(e.clientY-r.top-r.height/2)*2.2}px)`};
 a.onpointerleave=()=>blob.style.transform=''});
