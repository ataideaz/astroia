// Luna: telas, coruja, sons, raspadinha e planetas 3D. JavaScript puro, chamado por luna-client.tsx.
import {WORDS,CARDS,SIG,PAIRCARDS,PHASE} from './free-data.js';
export function startLuna(B){
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],m=$('#m'),FONT=(getComputedStyle($('#luna')).getPropertyValue('--f-title')||'Lilita One')+',system-ui';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// celular e tablet: menos peças e nada redesenhando à toa
const light=matchMedia('(pointer:coarse)').matches||innerWidth<700;
// As 10 caixas de 2027: nome, cor e desenho (o conteúdo vem do servidor)
const OF=['do amor','do dinheiro','da carreira','dos projetos','da família','da virada','do bem-estar','das viagens','dos estudos','da sorte'],
 // a pergunta da oferta, no assunto que a pessoa raspou
 ASK=['Quer saber os dias de falar o que sente?','Quer saber os dias e por onde ele entra?','Quer saber a hora certa de aparecer?','Quer saber quando começar e quando mostrar?','Quer saber os dias de reunir e de conversar?','Quer saber o que fechar e o que começar?','Quer saber por onde começar a se cuidar?','Quer saber os dias de planejar e de ir?','Quer saber quando a cabeça rende mais?','Quer saber os dias em que a vida sorri?'];
const CAD='M26 46h48v40H26zM36 46V30q14-24 28 0v16M50 62v10';
const BOX=[['Amor','#ff8fb8','M50 86Q8 56 14 32Q24 8 50 30Q76 8 86 32Q92 56 50 86z'],['Dinheiro','#7be495','M50 10a40 40 0 1 1-.1 0M62 34q-24-12-24 4t24 12t-24 16M50 24v52'],['Carreira','#ffd84d','M14 36h72v48H14zM36 36V22h28v14M14 56h72M50 50v12'],['Projetos','#ffab6b','M50 8q24 20 20 48H30Q26 28 50 8zM30 46L16 68l16-4M70 46l14 22-16-4M42 72l8 18 8-18M50 32h.1'],['Família','#cfa8ff','M12 48L50 14l38 34M22 42v44h56V42M50 76q-16-10-14-18q4-8 14 0q10-8 14 0q2 8-14 18z'],['Virada','#7fd8ff','M58 6L22 56h24L40 94L78 42H54z'],['Bem-estar','#8ff0dc','M50 84q-36 0-42-34q24 0 42 34q18-34 42-34q-6 34-42 34M50 84q-22-34 0-66q22 32 0 66'],['Viagens','#a3b8ff','M8 48L92 12L64 88L46 58zM46 58L92 12'],['Estudos','#ffa59e','M50 26q-18-12-40-8v58q22-4 40 8q18-12 40-8V18q-22-4-40 8zM50 26v58'],['Sorte','#cdf06a','M50 46q-26-4-22-22q8-16 22 4q14-20 22-4q4 18-22 22M50 46q-26 4-22 22q8 16 22-4q14 20 22 4q4-18-22-22M50 62q2 20 14 30']];
const MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
// ---- estado
const blank=()=>({step:0,picks:[],card:null,name:'',email:'',ok:false,d:'',mo:null,y:'',open:[],tab:0,mes:null,pn:'',pd:'',pm:'',py:'',mate:'',mute:false,token:'',key:'',/* nós dois */pz:0,pf:null,pw:[],pc:null,chg:false,po:[],pn12:null,wk:[],ans:{},did:{}}),KEY=B.pass?'astroia-luna-teste':'astroia-luna';
// o 2027 feito neste aparelho: abrir o link de outra pessoa não apaga o seu
const own=v=>{try{if(v)localStorage.setItem(KEY+'-own',v);return localStorage.getItem(KEY+'-own')||''}catch{return''}};
let S={...blank()},R=null,resume;
const save=()=>{S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const api=async(action,data={})=>{let r,j;try{r=await fetch('/api/luna',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,token:S.token||undefined,pass:B.pass||undefined,...data})});j=await r.json()}catch{throw Object.assign(new Error('A internet falhou. Tente de novo.'),{net:1})}
 if(!r.ok)throw Object.assign(new Error(j.error||'Não deu certo agora. Tente de novo.'),{used:j.used,back:j.back,gone:/não encontrado|inválido|é de um mapa/.test(j.error||'')});if(j.token)S.token=j.token;if(j.report)R=j.report;save();return j};

// ---- som
let ac;const tone=(f,t=.15,o={})=>{if(S.mute||!ac)return;const a=ac.currentTime+(o.at||0),os=ac.createOscillator(),g=ac.createGain();os.type=o.type||'triangle';os.frequency.setValueAtTime(f,a);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,a+t);g.gain.setValueAtTime(o.v||.18,a);g.gain.exponentialRampToValueAtTime(.001,a+t);os.connect(g).connect(ac.destination);os.start(a);os.stop(a+t)},
 hiss=(t,v,f)=>{if(S.mute||!ac)return;const b=ac.createBuffer(1,ac.sampleRate*t,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(ac.destination);s.start()},
 pop=n=>{tone(420+n*130,.2,{to:90,v:.3});hiss(.22,.5,900)},win=()=>{hiss(.5,.5,500);[523,659,784,1047].forEach((f,i)=>tone(f,.4,{at:i*.08}))},
 buzz=x=>{try{navigator.vibrate?.(x)}catch{}};
// No iPhone o som só é liberado no fim do toque (pointerup/click), e "playback" faz tocar com a chave no silencioso.
const sound=()=>{try{if(!ac){if(navigator.audioSession)navigator.audioSession.type='playback';ac=new(window.AudioContext||window.webkitAudioContext)}if(ac.state!='running'){ac.resume();const b=ac.createBufferSource();b.buffer=ac.createBuffer(1,1,22050);b.connect(ac.destination);b.start(0)}}catch{}};
['pointerdown','pointerup','touchend','click','keydown'].forEach(e=>addEventListener(e,sound,true));
const spk=()=>{$('#snd').innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path fill="#fff" d="M4 9v6h4l5 4V5L8 9z"/><path d="${S.mute?'M17 9l5 6M22 9l-5 6':'M16 9q3 3 0 6M19 6q6 6 0 12'}"/></svg>`;$('#snd').ariaLabel=S.mute?'Som desligado':'Som ligado'};
$('#snd').onclick=()=>{S.mute=!S.mute;spk();save()};

// ---- explosões
const fx=$('#fx'),c=fx.getContext('2d');let P=[],run=0,pt=0;
const size=()=>{fx.width=innerWidth;fx.height=innerHeight};size();addEventListener('resize',size);
const tick=n=>{const k=Math.min(6,Math.max(.2,(n-pt)/16.7));pt=n;c.clearRect(0,0,fx.width,fx.height);P=P.filter(p=>(p.l-=.021*k)>0);for(const p of P){p.x+=p.vx*k;p.y+=p.vy*k;p.vy+=.22*k;p.vx*=Math.pow(.985,k);p.a+=p.s*k;c.save();c.translate(p.x,p.y);c.rotate(p.a);c.globalAlpha=Math.min(1,p.l*2);c.fillStyle=p.c;c.beginPath();if(p.k)for(let i=0;i<10;i++)c.lineTo(Math.cos(i*.628)*p.r*(i%2?.45:1),Math.sin(i*.628)*p.r*(i%2?.45:1));else c.arc(0,0,p.r*.6,0,7);c.fill();c.restore()}
 if(P.length)requestAnimationFrame(tick);else run=0};
const COL=['#ffe14d','#4fe0c0','#ff8fb8','#fff6e6','#ff9a4d'],burst=(x,y,n=50,f=9,cs=COL)=>{if(still||document.hidden)return;if(light)n=Math.ceil(n*.4);const max=light?110:400;if(P.length+n>max)P.splice(0,P.length+n-max);for(let i=0;i<n;i++){const a=Math.random()*6.28,v=Math.random()*f+1;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-f*.25,a,s:Math.random()*.3-.15,r:4+Math.random()*9,l:.7+Math.random()*.5,k:Math.random()<.5,c:cs[i%cs.length]})}if(!run){run=1;pt=performance.now();requestAnimationFrame(tick)}},
 mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};

// ---- raspadinha
const scratch=(el,color,done,title,icon)=>{const cv=document.createElement('canvas'),x=cv.getContext('2d'),GX=14,GY=9,hit=new Set;let last=null,end=0,down=0,told=0,noise=0,W,H;el.append(cv);
 const paint=()=>{W=el.clientWidth;H=el.clientHeight;const k=Math.min(devicePixelRatio||1,2);cv.width=W*k;cv.height=H*k;x.setTransform(k,0,0,k,0,0);x.globalCompositeOperation='source-over';x.fillStyle=color;x.fillRect(0,0,W,H);const gr=x.createLinearGradient(0,0,W,H);['#ffffff99','#ffffff00','#3a0a3230','#ffffff88','#3a0a3222','#ffffff55','#3a0a3238'].forEach((s,i)=>gr.addColorStop(i/6,s));x.fillStyle=gr;x.fillRect(0,0,W,H);
  for(let i=0;i<W*H/420;i++){x.fillStyle=i%3?'#ffffff66':'#3a0a3233';x.beginPath();x.arc(Math.random()*W,Math.random()*H,Math.random()*2.6+.5,0,7);x.fill()}
  x.fillStyle='#3a0a32';x.textAlign='center';x.font='400 30px '+FONT;const how=matchMedia('(hover:hover)').matches?'Clique e raspe':'Raspe com o dedo';if(!title)x.fillText(how,W/2,H/2+10,W-30);else{const cy=H/2;x.save();x.translate(W/2-32,cy-92);x.scale(.64,.64);x.fillStyle='#fff6e6cc';x.beginPath();x.arc(50,50,66,0,7);x.fill();x.strokeStyle='#3a0a32';x.lineWidth=7;x.lineCap=x.lineJoin='round';x.stroke(new Path2D(icon));x.restore();x.fillText(title,W/2,cy+48,W-30);x.font='700 17px '+(getComputedStyle($('#luna')).getPropertyValue('--f-text')||'Figtree')+',system-ui';x.fillText(how,W/2,cy+78,W-30)}hit.clear()};
 paint();document.fonts?.ready.then(()=>{if(!hit.size&&!end)paint()});
 const ro=new ResizeObserver(()=>{if(!end&&Math.abs(el.clientWidth-W)>2)paint()});ro.observe(el);
 const tell=()=>{if(told)return;told=1;setTimeout(()=>{cv.remove();done()},0)};
 const fin=()=>{if(end)return;end=1;ro.disconnect();cv.style.opacity=0;fx.classList.remove('top');burst(...mid(el),110,13);win();owl.classList.remove('wow');act('hop');buzz([30,40,80]);if(down)setTimeout(tell,1500);else tell()};
 const rub=e=>{if(end)return;const r=cv.getBoundingClientRect(),p=[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height],q=last||p;x.globalCompositeOperation='destination-out';x.lineWidth=54;x.lineCap='round';x.beginPath();x.moveTo(...q);x.lineTo(p[0]+.1,p[1]);x.stroke();
  const st=Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/10)+1;for(let s=0;s<=st;s++){const a=q[0]+(p[0]-q[0])*s/st,b=q[1]+(p[1]-q[1])*s/st;for(let i=0;i<GX;i++)for(let j=0;j<GY;j++)if(Math.hypot((i+.5)*W/GX-a,(j+.5)*H/GY-b)<27)hit.add(i*GY+j)}
  last=p;if(e.timeStamp-noise>(light?90:45)){noise=e.timeStamp;burst(e.clientX,e.clientY,4,4,[color,'#fff']);hiss(.07,.25,2600);buzz(6)}if(hit.size>GX*GY*.62)fin()};
 cv.onpointerdown=e=>{try{cv.setPointerCapture(e.pointerId)}catch{}last=null;down=1;fx.classList.add('top');owl.classList.add('wow');rub(e);cv.onpointermove=rub};cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=()=>{down=0;cv.onpointermove=null;last=null;fx.classList.remove('top');owl.classList.remove('wow');if(end)tell()};
 return fin};

// ---- coruja
const owl=$('#owl'),H=$('#say1'),act=(k,t=700)=>{owl.classList.remove('hop','nope');void owl.offsetWidth;owl.classList.add(k);clearTimeout(act[k]);act[k]=setTimeout(()=>owl.classList.remove(k),t)},
 say=t=>{if(!t||H.textContent==t)return;H.textContent=t;H.classList.remove('new');void H.offsetWidth;H.classList.add('new')},
 hoot=()=>{tone(430,.16,{to:360,v:.2,type:'sine'});tone(400,.4,{to:290,v:.24,type:'sine',at:.2})};
owl.onclick=()=>{hoot();act('hop');burst(...mid(owl),30,8);buzz(20)};
let idle;const wake=()=>{clearTimeout(idle);idle=setTimeout(()=>{if(!document.hidden)act('hop');wake()},9000)};wake();
let px=0,py=0,wait=0,lastS=0;
const look=()=>{wait=0;const e=owl.getBoundingClientRect(),dx=px-e.left-e.width/2,dy=py-e.top-e.height*.4,k=Math.min(1,Math.hypot(dx,dy)/140),a=Math.atan2(dy,dx);
 $$('.pu').forEach(p=>p.style.transform=`translate(${Math.cos(a)*11*k}px,${Math.sin(a)*11*k}px)`);if(still||light&&S.step!=4&&S.step!=6)return;
 const nx=px/innerWidth-.5,ny=py/innerHeight-.5;if(!light)$('#st').style.transform=`translate(${-nx*26}px,${-ny*18}px)`;if(!light)$$('.hl').forEach((x,i)=>x.style.transform=`translate(${nx*(14+i*16)}px,0)`);
 if(!look.auto)$$('.pl').forEach(b=>{const r=b.getBoundingClientRect(),x=px-r.left-r.width/2,y=py-r.top-r.height/2,d=Math.hypot(x,y);b.style.translate=d<190?`${x*.09}px ${y*.09}px`:''});
 const cs=$('.cards');if(cs){cs.style.setProperty('--ry',nx*34+'deg');cs.style.setProperty('--rx',-ny*22+'deg')}
 const me=$('.me');if(me)me.style.transform=`perspective(900px) rotateY(${nx*16}deg) rotateX(${-ny*12}deg)`};
const seen=e=>{look.auto=0;look.t=performance.now();px=e.clientX;py=e.clientY;wake();if(!wait){wait=1;requestAnimationFrame(look)}
 if(e.type=='pointermove'&&e.pointerType=='mouse'&&!e.buttons&&e.timeStamp-lastS>70){lastS=e.timeStamp;burst(px,py,1,1.5)}};
addEventListener('pointermove',seen,{passive:true});addEventListener('pointerdown',seen,true);

// ---- planetas 3D (se faltar WebGL, ficam as bolas desenhadas em CSS)
let G=null;
const start3=()=>{const T=window.THREE;if(!T||G)return;let R;try{R=new T.WebGLRenderer({canvas:$('#gl'),alpha:true,antialias:!light})}catch{return}
 const sc=new T.Scene,cam=new T.OrthographicCamera(0,1,0,-1,-3000,3000);R.outputEncoding=T.sRGBEncoding;
 const fit=()=>{R.setPixelRatio(Math.min(devicePixelRatio||1,light?1.25:1.75));R.setSize(innerWidth,innerHeight,false);cam.right=innerWidth;cam.bottom=-innerHeight;cam.updateProjectionMatrix()};fit();addEventListener('resize',fit);
 sc.add(new T.HemisphereLight('#fff1e0','#5a1248',.62));const key=new T.DirectionalLight('#fff6e6',1.05),rim=new T.DirectionalLight('#ff5c9a',.75);key.position.set(-.6,.8,1);rim.position.set(1,-.5,-.25);sc.add(key,rim);
 const geo=light?new T.SphereGeometry(1,28,18):new T.SphereGeometry(1,48,32),rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
 // textura calculada na superfície da esfera, sem emenda
 const skin=(a,b,k,s)=>{const W=light?128:256,H=W/2,cv=document.createElement('canvas'),bm=document.createElement('canvas');cv.width=bm.width=W;cv.height=bm.height=H;const c=cv.getContext('2d'),d=bm.getContext('2d'),I=c.createImageData(W,H),J=d.createImageData(W,H),A=rgb(a),B=rgb(b);
  const pits=[...Array(16)].map((_,i)=>{const u=i*2.4+s,y=1-2*(i+.5)/16,q=Math.sqrt(1-y*y);return[q*Math.cos(u),y,q*Math.sin(u),.13+.15*((i*7%5)/5)]});
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const t=i/W*Math.PI*2,q=j/H*Math.PI,x=Math.sin(q)*Math.cos(t),y=Math.cos(q),z=Math.sin(q)*Math.sin(t);
   const n=(Math.sin(x*4+s+2*Math.sin(y*3+s))+Math.sin(y*5+z*4+2*Math.sin(x*3-s))+.6*Math.sin(z*9+x*7+s)+.4*Math.sin(y*15-x*11))/3;
   let m,e;if(k==0){m=.5+.5*Math.sin(y*13+n*2.2);e=m*.5}else if(k==1){m=.3+n*.3;e=.6;for(const p of pits){const D=Math.hypot(x-p[0],y-p[1],z-p[2])/p[3];if(D<1){m+=.42*(1-D*D*.5);e=.15+D*.3}else if(D<1.25){m-=.18;e=.95}}}else{m=.5+.62*Math.sin(n*6);e=m*.6}
   m=Math.max(0,Math.min(1,m));const o=(j*W+i)*4,w=k==2&&m<.12?70:0;for(let g=0;g<3;g++){I.data[o+g]=A[g]+(B[g]-A[g])*m*.85+w;J.data[o+g]=e*255}I.data[o+3]=J.data[o+3]=255}
  c.putImageData(I,0,0);d.putImageData(J,0,0);const m1=new T.CanvasTexture(cv);m1.encoding=T.sRGBEncoding;m1.anisotropy=4;return new T.MeshStandardMaterial({map:m1,bumpMap:new T.CanvasTexture(bm),bumpScale:.045,roughness:.42,metalness:.05})};
 const hoop=col=>{const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d');for(let q=86;q<127;q+=1.5){c.strokeStyle=q%9<2?'#ffffff33':col+(['ff','cc','ee'][Math.floor(q)%3]);c.lineWidth=1.8;c.beginPath();c.arc(128,128,q,0,7);c.stroke()}const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;const m=new T.Mesh(new T.PlaneGeometry(3.7,3.7),new T.MeshBasicMaterial({map:t,transparent:true,side:T.DoubleSide,alphaTest:.1}));m.rotation.set(-1.18,.22,0);return m};
 const make=(a,b,k,s,ring)=>{const g=new T.Group,m=new T.Mesh(geo,skin(a,b,k,s));g.add(m);g.rotation.z=-.22;if(ring)g.add(hoop(ring));g.visible=false;sc.add(g);return{g,m,s:0,sp:.35+s%3*.12,k:ring?.74:.94}};
 const Q=WORDS.map((w,i)=>make(w[1],w[2],i%3==1?0:i%3?2:1,i*1.7+1,i%4==1?'#fff0c9':0)),deco=[make('#ffd84d','#e0592b',0,3,'#ffc2d9'),make('#8ff0dc','#1f86c7',2,5)];
 let bits=[],t0=performance.now(),slow=0,shown='';const shard=new T.DodecahedronGeometry(1,0);
 const boom=i=>{const q=Q[i],o=q.g.position,R0=q.g.scale.x;if(still)return;for(let n=0;n<(light?9:22);n++){const a=Math.random()*6.28,u=Math.random()*2-1,w=Math.sqrt(1-u*u),m=new T.Mesh(shard,q.m.material.clone());m.material.transparent=true;const v=120+Math.random()*330;m.position.set(o.x+Math.cos(a)*w*R0*.6,o.y+u*R0*.6,300);m.userData={v:[Math.cos(a)*w*v,u*v+150],r:[Math.random()*9-4,Math.random()*9-4],l:1.1,z:R0*(.12+Math.random()*.22)};sc.add(m);bits.push(m)}q.s=0};
 const loop=n=>{if(!G)return;requestAnimationFrame(loop);
  if(light){if(n-t0<30)return;const planets=!!$('.pl')||bits.length>0,view=S.step+'x'+innerWidth+'x'+innerHeight;
   if(!planets&&view==shown){if(n-t0>90){t0=n;if(!still){px=innerWidth*(.5+.42*Math.sin(n/1300));py=innerHeight*(.5+.3*Math.cos(n/1700));look()}}return}
   shown=planets?'':view;
   if(planets&&!document.hidden&&n-t0<1000){slow=n-t0>70?slow+1:Math.max(0,slow-1);if(slow>25){G=null;bits=[];document.body.classList.remove('g3');$('#gl').hidden=true;return}}}
  const dt=Math.min(.05,(n-t0)/1000);t0=n;
  if(!still&&!light&&n-(look.t||0)>2600){look.auto=1;px=innerWidth*(.5+.42*Math.sin(n/1300));py=innerHeight*(.5+.3*Math.cos(n/1700));look()}
  key.position.set((px/innerWidth-.5)*1.7-.35,.75-(py/innerHeight-.5),1);
  const els={};$$('.pl').forEach(e=>els[e.dataset.i]=e);
  Q.forEach((q,i)=>{const e=els[i],on=e&&!e.classList.contains('off');q.g.visible=!!on;if(!on){q.s=0;return}const r=e.getBoundingClientRect(),hv=e.matches(':hover');q.s+=((hv?1.14:1)-q.s)*Math.min(1,dt*9);const z=e.offsetWidth/2*q.k*q.s;q.g.position.set(r.left+r.width/2,-(r.top+r.height/2),0);q.g.scale.set(z,z,z);if(!still)q.m.rotation.y+=dt*q.sp*(hv?5:1)});
  const big=innerWidth>899,sh=!$('.pl');[[big?.97:1.03,big?.76:.94,big?96:46],[big?.045:.05,big?.2:.86,big?44:22]].forEach((d,i)=>{const q=deco[i];q.g.visible=sh;q.g.position.set(innerWidth*d[0]-(px/innerWidth-.5)*20*(i+1),-innerHeight*d[1]+(still?0:Math.sin(n/1400+i*2)*8),-900);q.g.scale.setScalar(d[2]);if(!still)q.m.rotation.y+=dt*.25});
  bits=bits.filter(m=>{const u=m.userData;u.l-=dt;if(u.l<=0){sc.remove(m);m.material.dispose();return false}u.v[1]-=780*dt;m.position.x+=u.v[0]*dt;m.position.y+=u.v[1]*dt;m.rotation.x+=u.r[0]*dt;m.rotation.y+=u.r[1]*dt;m.scale.setScalar(u.z*(1.5-u.l*.35));m.material.opacity=Math.min(1,u.l*2.5);return true});
  R.render(sc,cam)};
 $('#gl').addEventListener('webglcontextlost',()=>{G=null;document.body.classList.remove('g3');$('#gl').hidden=true});
 G={boom};document.body.classList.add('g3');requestAnimationFrame(loop)};

// ---- telas
const ico=(d,w=6)=>`<svg viewBox="0 0 100 100" fill="none" stroke="#3a0a32" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`,
 go=n=>{S.step=n;save();draw();scrollTo(0,0)},
 nome=()=>S.name.trim();
const oops=t=>{$('.err').textContent=t;act('nope',500);tone(160,.25,{type:'square',v:.06})};
// e-mail com cara de digitado errado (hotimal.com): sugere o certo, sem impedir de seguir
const MAILS=['gmail.com','hotmail.com','outlook.com','yahoo.com.br','yahoo.com','icloud.com','live.com','hotmail.com.br','outlook.com.br','uol.com.br','bol.com.br','terra.com.br','ig.com.br','ymail.com','mail.com','msn.com','me.com','aol.com'];
const dist=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]};
const typo=e=>{const[u,d]=e.split('@');if(MAILS.includes(d))return'';if(d==='gmail.com.br')return u+'@gmail.com';const c=MAILS.slice(0,12).map(x=>[dist(d,x),x]).sort((a,b)=>a[0]-b[0])[0];return c[0]<=(c[1].length>8?2:1)?u+'@'+c[1]:''};
const MOOD=['oi','carta','curiosa','estrela','misterio','festa','estilo'];
const mood=(k,mate)=>{owl.className='owl m-'+k;const g=$('.guide'),q=$('#mate');g.classList.toggle('two',!!mate);q.hidden=!mate;if(mate)q.className='owl mate m-love '+(mate=='o'?'he':'she')};
// estourar 3 planetas: vale para você e para o par
const pops=(D,get,set,label,talk,next)=>{D.innerHTML=`<div class="sky9">${WORDS.map((w,i)=>`<button class="pl ${i%4==1?'ring':''} ${get().includes(i)?'off':''}" data-i="${i}" style="--c:${w[1]};--d:${w[2]};animation-delay:-${i*.7}s"><span>${w[0]}</span></button>`).join('')}</div><div class="slots"></div><button class="go" hidden>${label}</button>`;
 const up=()=>{const p=get();$('.slots',D).innerHTML=[0,1,2].map(i=>p[i]==null?`<button disabled aria-label="Vazio"></button>`:`<button class="f" data-i="${p[i]}" aria-label="Devolver ${WORDS[p[i]][0]}">${WORDS[p[i]][0]}</button>`).join('');$('.go',D).hidden=p.length<3;say(talk[p.length]);save()};up();
 $$('.pl',D).forEach(b=>b.onclick=()=>{const p=get(),i=+b.dataset.i;if(p.length>2||p.includes(i))return;const w=WORDS[i];burst(...mid(b),60,11,[w[1],w[2],'#fff']);G?.boom(i);pop(p.length);buzz(35);act('hop');b.classList.add('off');set([...p,i]);up();if(get().length==3)setTimeout(win,200)});
 $('.slots',D).onclick=e=>{const b=e.target.closest('.f');if(!b)return;set(get().filter(i=>i!=b.dataset.i));$(`.pl[data-i="${b.dataset.i}"]`,D).classList.remove('off');up()};
 $('.go',D).onclick=next};
// tirar 1 de 3 cartas viradas
const deal=(D,deck,get,set,note,label,next)=>{D.innerHTML=`<div class="cards">${[0,1,2].map(i=>`<button class="cd" aria-label="Carta ${i+1}">${[-4,-2,0,2,4].map(z=>`<i style="transform:translateZ(${z}px)"></i>`).join('')}<span class="bk"><svg viewBox="0 0 60 96" width="100%"><path d="M30 24l6 17 18 1-14 11 5 18-15-10-15 10 5-18L6 42l18-1z" fill="#ffd84d" stroke="#a8650a" stroke-width="2" stroke-linejoin="round"/><path d="M30 24v36L15 70l5-18L6 42l18-1zM30 60l15 10-15-20z" fill="#e09a1c"/></svg></span><span class="fr"></span></button>`).join('')}</div><p class="nt" style="text-align:center">A carta é sorteada na hora.</p><div class="err" role="alert"></div><button class="go" hidden>${label}</button>`;
 const show=(b,k)=>{const x=deck[k];$('.fr',b).innerHTML=ico(x[1],5)+x[0];b.classList.add('pick');$('.cards',D).classList.add('done');$('.nt',D).textContent=note;say('Olha o que saiu!');act('hop');$('.go',D).hidden=false};
 $$('.cd',D).forEach(b=>b.onclick=()=>{if(get()!=null)return;set(Math.floor(Math.random()*deck.length));save();b.classList.add('shk');tone(180,.5,{to:700});buzz(20);setTimeout(()=>{show(b,get());burst(...mid($('.cards',D)),90,12);win()},still?0:480)});
 if(get()!=null)show($('.cd',D),get());$('.go',D).onclick=next};
// ---- resultados vivos: entram ao rolar, cartões que viram, barras e perguntas que respondem
const OK='M20 54l22 22 40-50',NO='M24 24l52 52M76 24L24 76';const eye='IntersectionObserver'in window&&!still?new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go1');eye.unobserve(e.target)}}),{threshold:.08}):null;
const live=D=>{
 $$('.yn>p',D).forEach((p,k)=>{const t=p.querySelector('b').textContent,x=p.innerHTML.replace(/^<b>.*?<\/b><br>/,''),b=document.createElement('button');b.type='button';b.className='fp '+(k%2?'no':'');b.ariaPressed='false';b.innerHTML=`<span class="fa">${ico(k%2?NO:OK,11)}<b>${t}</b><small>Toque para virar</small></span><span class="fb"><b>${t}</b>${x}</span>`;b.onclick=()=>{const on=b.classList.toggle('on');b.ariaPressed=on;tone(on?520:380,.12);buzz(12);if(on)burst(...mid(b),16,6)};p.replaceWith(b)});
 // perguntas: cada caixa tem os seus botões, e a resposta dada não muda mais
 $$('.qa:empty',D).forEach(q=>{const o=JSON.parse(q.dataset.o||'[]'),id=q.dataset.q+(q.closest('[data-box]')?.dataset.box??''),paint=()=>{const a=o[S.ans[id]]?S.ans[id]:null;q.innerHTML=`<div class="qb">${o.map((x,i)=>`<button type="button" class="${a===i?'on':''}" aria-pressed="${a===i}" ${a==null?'':'disabled'}>${x[0]}</button>`).join('')}</div>${a==null?'':`<p class="rp" role="status">${o[a][1]}</p>`}`;if(a==null)$$('button',q).forEach((b,i)=>b.onclick=()=>{S.ans={...S.ans,[id]:i};save();burst(...mid(b),20,7);pop(i);buzz(15);act('hop');paint();$('.rp',q)?.classList.add('new')})};paint()});
 // o ano em barras: posição do mês e os dias da pessoa (só na versão paga)
 // gráfico do ano: cada mês abre a sua frase; o mais forte abre o texto maior (ou o cadeado, no grátis)
 $$('.yr:not([data-ok])',D).forEach(y=>{y.dataset.ok=1;const tip=y.nextElementSibling,B2=$$('button',y),v=B2.map(b=>+b.dataset.v),box=+y.closest('[data-box]').dataset.box,f=R.full?.boxes[box],r=f?f.read:R.boxRead,top=v.indexOf(100);
  const show=(i,tap)=>{$$('.sel',y).forEach(x=>x.classList.remove('sel'));B2[i].classList.add('sel');const best=i===top;tip.classList.toggle('big',best);
   if(best&&f)tip.innerHTML=r.peak+(f.dates[i].length?`<span><b>Seus dias:</b> ${f.dates[i].join(', ')}.</span>`:'');
   else if(best){tip.innerHTML=`<b class="pkt">${ico(CAD,8)} ${MES[i]} é o seu mês mais forte</b><span>Veja por que, quais são os dias e como usar.</span><button type="button" class="opn">Abrir ${MES[i].toLowerCase()}</button>`;$('.opn',tip).onclick=()=>{tone(220,.12);buy('m',i)}}
   else{const rank=v.filter((x,k)=>x>v[i]||x===v[i]&&k<i).length+1,d=f?f.dates[i]:[];tip.innerHTML=`<b>${MES[i]}:</b> ${r.notes[i]}${f?` É o seu ${rank}º mês.${d.length?` Seus dias: ${d.join(', ')}.`:''}`:''}`}
   if(tap){tone(300+v[i]*5,.14);buzz(8);if(best)burst(...mid(B2[i]),30,8)}};
  B2.forEach((b,i)=>b.onclick=()=>show(i,1));show(top)});
 // desafio de 7 dias de cada caixa: marca e desmarca, fica neste aparelho
 $$('.ds:not([data-ok])',D).forEach(w=>{w.dataset.ok=1;const id=w.closest('[data-box]').dataset.box,B=$$('button',w),n=w.previousElementSibling,paint=()=>{const a=S.did[id]||[];n.textContent=a.length>6?'Sete de sete! Escolha um para virar costume.':a.length?`${a.length} de 7. Toque no que você já fez.`:'Um por dia, na ordem que quiser. Toque no que você já fez.';B.forEach((b,i)=>{const on=a.includes(i);b.className=on?'on':'';b.ariaPressed=on})};
  B.forEach((b,i)=>b.onclick=()=>{const a=S.did[id]||[],on=a.includes(i);S.did={...S.did,[id]:on?a.filter(x=>x!==i):[...a,i]};save();paint();if(!on){burst(...mid(b),24,8);pop(i%4);buzz(20);if(a.length>5){burst(innerWidth/2,innerHeight/2,150,15);win();act('hop')}}});paint()});
 if(eye)$$('.read,.box,.offer',D).forEach(e=>{if(e.dataset.rv)return;e.dataset.rv=1;e.classList.add('rv');eye.observe(e)})};
// abre a oferta guardando de onde ela veio: t = tema fechado, m = mês forte, d = item fechado do tema grátis, b = botão
const buy=(k,i)=>{S.from=k==='t'?{k,i:+i}:{k,i:R.box};save();B.buy(['luna'],k==='t'?'t'+i:k,k==='m'?MES[i].toLowerCase():'')},
 // depois de pagar, volta para onde a pessoa tocou
 jump=()=>{const f=S.from;if(!f||!R.owned.luna||S.tab)return;S.from=null;save();const e=f.k==='b'?null:f.k==='t'?$(`.sc[data-i="${f.i}"]`):$(`[data-box="${f.i}"] ${f.k==='m'?'.yr':'.tip'}`);if(e)setTimeout(()=>e.scrollIntoView({behavior:still?'auto':'smooth',block:'center'}),900)};
const copy=async(b,t,back)=>{try{await navigator.clipboard.writeText(t)}catch{const e=document.createElement('textarea');e.value=t;document.body.append(e);e.select();try{document.execCommand('copy')}catch{}e.remove()}b.textContent='Copiado!';tone(700,.12);setTimeout(()=>{b.textContent=back},2500)};
// dia, mês e ano: na primeira vez e para reconhecer quem volta
const born=(label,busy,run)=>{m.innerHTML=`<form novalidate><div class="two"><label>Dia<input id="d" inputmode="numeric" maxlength="2" autocomplete="bday-day" placeholder="15"></label><label>Ano<input id="y" inputmode="numeric" maxlength="4" autocomplete="bday-year" placeholder="1988"></label></div><fieldset><legend>Mês</legend><div class="mo">${MES.map((x,i)=>`<button type="button" aria-pressed="${S.mo===i}" class="${S.mo===i?'on':''}">${x.slice(0,3)}</button>`).join('')}</div></fieldset><div class="err" role="alert"></div><button class="go">${label}</button></form>`;
 const d=$('#d'),y=$('#y');d.value=S.d;y.value=S.y;
 d.oninput=()=>{S.d=d.value=d.value.replace(/\D/g,'');save()};y.oninput=()=>{S.y=y.value=y.value.replace(/\D/g,'');save()};
 $$('.mo button').forEach((b,i)=>b.onclick=()=>{S.mo=i;$$('.mo button').forEach((q,j)=>{q.className=i==j?'on':'';q.ariaPressed=i==j});tone(600,.1);burst(...mid(b),14,5);save()});
 $('form').onsubmit=async e=>{e.preventDefault();const D=+S.d,Y=+S.y,t=new Date(Y,S.mo??0,D),n=new Date,er=S.mo==null?'Toque no mês em que você nasceu.':!D||Y<1910||t>n||t.getDate()!=D?'Confira o dia e o ano. Exemplo: 15 e 1988.':new Date(Y+18,S.mo,D)>n?'Por enquanto, só para maiores de 18 anos.':'';
  $('.err').textContent='';if(er)return oops(er);const b=$('form .go');if(b.disabled)return;document.activeElement?.blur();b.disabled=true;b.textContent=busy;owl.classList.add('wow');
  try{await run(`${Y}-${String(S.mo+1).padStart(2,'0')}-${String(D).padStart(2,'0')}`)}catch(x){b.disabled=false;b.textContent=label;return oops(x.message)}finally{owl.classList.remove('wow')}}};
// já fez a Luna e não pagou: confirma o nascimento e volta ao mesmo resultado
const known=()=>{mood('oi');say('Que bom te ver de novo!');S.d=S.y='';S.mo=null;
 born('Continuar de onde parei','Procurando...',async date=>{await api('back',{token:undefined,email:S.email,birthDate:date});own(S.token);B.opened(S.token);S={...S,name:R.name,email:R.email,picks:R.picks,card:R.card,open:R.box==null?[]:[R.box],step:7};save();R.box==null?go(7):again();win();buzz(30)});
 m.insertAdjacentHTML('afterbegin','<p class="note stp">Você já jogou com este e-mail. Confirme quando nasceu e eu abro o seu 2027.</p>');
 m.insertAdjacentHTML('beforeend','<button class="txt" id="oe">Usar outro e-mail</button>');$('#oe').onclick=()=>go(1);scrollTo(0,0)};
// volta de quem já raspou a caixa grátis: a compra vem primeiro
const again=()=>{const b=BOX[R.box];$('#dots').innerHTML='';mood('rainha');say('Oi de novo, '+nome()+'!');act('hop');
 m.innerHTML=`<div class="offer"><h2>${R.boxMonth} é o seu mês ${OF[R.box]}. ${ASK[R.box]}</h2><ul><li><b>${b[0]} por completo:</b> os seus dias, os 3 melhores meses, o plano semana por semana e o desafio de 7 dias</li><li>As outras <b>9 caixas</b>: ${BOX.filter((_,i)=>i!==R.box).map(x=>x[0].toLowerCase()).join(', ').replace(/, ([^,]*)$/,' e $1')}</li><li><b>Os 12 meses de 2027</b>, um por um, e o que fazer em cada um</li></ul><button class="go">Abrir tudo por ${brl(R.prices.luna)}</button><p class="note">Pagamento único, por Pix ou cartão. Se não gostar, devolvemos em até 7 dias.</p></div><button class="txt" id="rv">Rever o que eu já raspei</button>`;
 $('.offer .go').onclick=()=>buy('b');$('#rv').onclick=()=>go(7);B.seen();scrollTo(0,0)};
const V=[
()=>{say('Oi, eu sou a Luna! Bora ver o seu 2027?');m.innerHTML=`<form novalidate><label>Qual o seu nome?<input id="nm" maxlength="18" autocomplete="given-name" enterkeyhint="next"></label><div class="err" role="alert"></div><button class="go">Continuar</button></form>${B.hasOldMaps()?'<a class="txt lk" href="/mapa">Abrir meu mapa antigo</a>':''}`;
 const nm=$('#nm');nm.value=S.name;nm.oninput=()=>{S.name=nm.value;save()};
 $('form').onsubmit=e=>{e.preventDefault();if(!nome())return oops('Me conta como você se chama.');nm.blur();burst(innerWidth/2,innerHeight*.4,70,11);win();buzz(30);go(1)}},
()=>{say('Prazer, '+nome()+'! E o seu e-mail?');m.innerHTML=`<form novalidate><label>Seu e-mail<input id="em" type="email" inputmode="email" maxlength="180" autocomplete="email" autocapitalize="none" placeholder="voce@email.com"></label><label class="ck"><input id="ok" type="checkbox"><span>Quero receber novidades e ofertas do AstroIA por e-mail. É opcional.</span></label><div class="err" role="alert"></div><button class="go">Começar</button></form><p class="note">O e-mail identifica o seu 2027 e a sua compra. <a href="/privacidade" target="_blank">Privacidade</a></p>`;
 const em=$('#em'),ok=$('#ok');em.value=S.email||B.email();ok.checked=S.ok;em.oninput=()=>{S.email=em.value;save()};ok.onchange=()=>{S.ok=ok.checked;save()};
 $('form').onsubmit=async e=>{e.preventDefault();S.email=em.value.trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(S.email))return oops('Confira o seu e-mail.');save();const bt=$('form .go');if(bt.disabled)return;
  const fix=typo(S.email);$('#emfix')?.remove();if(fix&&em.dataset.sure!==S.email){em.dataset.sure=S.email;oops('O seu e-mail está certo?');bt.insertAdjacentHTML('beforebegin','<button type="button" class="txt" id="emfix"></button>');const x=$('#emfix');x.textContent='Trocar para '+fix;x.onclick=()=>{em.value=S.email=fix;save();x.remove();$('.err').textContent='';$('form').requestSubmit()};bt.textContent='Está certo, continuar';return}bt.disabled=true;try{await api('check',{email:S.email})}catch(x){if(x.back){B.setEmail(S.email);if(S.ok)api('lead',{email:S.email,consent:true}).catch(()=>{});em.blur();return known()}if(x.used){bt.disabled=false;return oops(x.message)}}B.setEmail(S.email);if(S.ok)api('lead',{email:S.email,consent:true}).catch(()=>{});em.blur();win();buzz(30);go(2)}},
()=>{say(nome()+', escondi uma coisa sobre você aqui');m.innerHTML=`<div class="sc first"><div class="in"><div class="big">Você tem 3 lados que quase ninguém vê</div></div></div><button class="txt">Revelar sem raspar</button>`;
 const f=scratch($('.sc'),'#ffcf33',()=>{const b=$('.txt');b.className='go';say('Eu vi! E você, sabe quais são?');b.textContent='Descobrir quais';b.onclick=()=>go(3)});$('.txt').onclick=f},
()=>pops(m,()=>S.picks,v=>{S.picks=v},'Estes são os meus',['Estoure 3 que são a sua cara','Boa! Faltam 2','Hmm, falta 1','Eu já desconfiava!'],()=>go(4)),
()=>{say('Agora escolha uma carta');deal(m,CARDS,()=>S.card,v=>{S.card=v},'Guarde esta carta. Eu conto o que ela diz no seu 2027.','Falta só o seu céu',()=>go(5))},
()=>{say('Quando você nasceu?');born('Ver minha carta','Lendo o céu...',async date=>{
  if(!S.key){S.key=[...crypto.getRandomValues(new Uint8Array(32))].map(b=>b.toString(16).padStart(2,'0')).join('');save()}await api('start',{token:undefined,key:S.key,name:nome(),email:S.email,consent:S.ok,birthDate:date,picks:S.picks,card:S.card,attribution:B.attribution()});own(S.token);B.started(S.token);
  go(6);burst(innerWidth/2,innerHeight*.4,150,15);win();buzz([30,40,80])})},
()=>{const g=SIG[R.sign],cu=R.cusp;
 say(nome()+', achei a sua carta!');act('hop');m.innerHTML=`<div class="me"><svg viewBox="0 0 100 60" role="img" aria-label="Estrelas de ${g[0]}">${g[3].split(' ').map(l=>{const p=g[2][l[0]],q=g[2][l[1]];return`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`}).join('')}${g[2].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i%3?2:3}" fill="#ffe14d"/>`).join('')}</svg><h2>${esc(nome())}, ${g[0]}</h2><div class="tags">${S.picks.map(i=>`<span>${WORDS[i][0]}</span>`).join('')}</div><p>Seu lado ${g[0]} ${g[1]}.</p>${cu?`<small>Você nasceu na virada entre ${SIG[cu[0]][0]} e ${SIG[cu[1]][0]}. A hora do nascimento confirma qual é.</small>`:''}</div><button class="go">Ver o que 2027 guarda</button>`;$('.go').onclick=()=>go(7)},
()=>{const paid=()=>R.owned.luna;
 m.innerHTML='<div id="tb"></div><div class="tri" id="bd"></div><div id="of" class="tri"></div><div id="lk" class="tri"></div><button class="txt" id="again" hidden></button>';
 const D=$('#bd'),talk=()=>say(!paid()?(R.box==null?'Seu 2027: escolha uma, é grátis':S.open.includes(R.box)?R.boxMonth+'! Anota esse mês, '+nome():'Raspa logo, quero ver!'):['Seu 2027 inteiro, '+nome()+'!','Toque num mês!','Agora é sobre você',!R.owned.duo?'E vocês dois, hein?':R.duo?.view&&!S.chg?(R.duo.name?nome()+' e '+R.duo.name+'!':'Olha vocês dois!'):['Quem é a outra pessoa?','Como vocês estão hoje?','','Agora, a carta de vocês'][S.pz]||''][S.tab]);
 // a leitura da caixa aberta: texto pessoal, o ano em barras e o que ainda está fechado
 // o que ainda está fechado no tema dela: números e começos de frase reais, vindos do servidor
 const hook=(i,x)=>{const h=R.hook;if(!h)return'';const n=h.days,L=[[n>1?`Os seus ${n} dias mais fortes ${OF[i]}`:`O seu dia mais forte ${OF[i]}`,h.here?`${h.here>1?h.here+' deles caem':n>1?'Um deles cai':'Ele cai'} em ${x}, dia <i class="bl">00</i>`:'O primeiro cai no dia <i class="bl">00/00</i>'],...h.more.map(([t,s])=>[t,esc(s)]),[`O seu plano para ${x}`,'Semana por semana, com os 3 melhores meses do ano'],['O desafio de 7 dias','Um passo pequeno por dia, para marcar']];
  return`<h3>O que ainda falta ${OF[i]}</h3><div class="shut">${L.map(([t,s])=>`<button type="button" data-l="d">${ico(CAD,8)}<span>${t}<small>${s}</small></span></button>`).join('')}</div>`};
 const tale=(i,f)=>{const r=f?f.read:R.boxRead,mo=f?f.month:R.boxMonth,k=MES.indexOf(mo),x=mo.toLowerCase();
  return`<div class="read tale wide ${f?'':'mine'}" data-box="${i}" style="--b:${BOX[i][1]}">${r.html}<h3>O seu ano ${['no amor','no dinheiro','na carreira','nos projetos','na família','nas viradas','no bem-estar','nas viagens','nos estudos','na sorte'][i]}</h3><div class="yr">${r.bars.map((v,j)=>`<button type="button" data-v="${v}" class="${j===k?'on':''}" aria-label="${MES[j]}${j===k?', o seu mês mais forte':''}"><u style="height:${Math.round(32+v*.68)}%;animation-delay:${j*.05}s">${j===k&&!f?ico(CAD,8):''}</u>${MES[j][0]}</button>`).join('')}</div><div class="tip" aria-live="polite"></div><small>Todo mês tem o seu valor. As barras mais altas são quando o céu de 2027 mais toca o céu do dia em que você nasceu. Toque nos meses para comparar.</small>${f?f.html:hook(i,x)}</div>`};
 const boxes=()=>{D.innerHTML='<div class="six">'+BOX.map((b,i)=>{const mine=R.box===i,f=R.full?.boxes[i],o=S.open.includes(i);if(f||mine)return`<div class="box wide ${f?'':'mine'}" style="--b:${b[1]}"><div class="sc" data-i="${i}"><div class="in"><i class="ry"></i>${ico(b[2])}<b>${b[0]} em 2027</b><div class="big mm">${f?f.month:R.boxMonth}</div><span>${f?f.text:R.boxText}</span></div></div>${o?'':`<button class="txt" data-r="${i}">Revelar sem raspar</button>`}</div>${o?tale(i,f):f?'':`<div class="wide mine" id="tl"></div>`}`;
   return R.box==null?`<button class="cover" data-c="${i}" style="background-color:${b[1]}">${ico(b[2])}<span>${b[0]}</span></button>`:`<button class="lock" data-l="t" data-k="${i}" style="background-color:${b[1]}">${ico(CAD)}<span>${b[0]}</span></button>`}).join('')+'</div>';
  $$('.sc').forEach(e=>{const i=+e.dataset.i;if(S.open.includes(i))return;const f=scratch(e,BOX[i][1],()=>{S.open.push(i);save();$(`[data-r="${i}"]`)?.remove();if(paid())e.closest('.box').insertAdjacentHTML('afterend',tale(i,R.full.boxes[i]));else{$('#tl').outerHTML=tale(i);offer();mood('sorriso')}locks();links();talk();live(m)},BOX[i][0]+' em 2027',BOX[i][2]);$(`[data-r="${i}"]`).onclick=f});
  let busy=0;$$('[data-c]').forEach(e=>e.onclick=async()=>{if(busy)return;busy=1;burst(...mid(e),50,10);pop(1);buzz(30);act('hop');try{await api('box',{box:+e.dataset.c});put();$('.box')?.scrollIntoView({behavior:still?'auto':'smooth',block:'center'})}catch(x){busy=0;say(x.message);act('nope',500)}});
  locks()};
 const locks=()=>$$('[data-l]').forEach(e=>e.onclick=()=>{tone(220,.12);buy(e.dataset.l,e.dataset.k)});
 const offer=()=>{const O=$('#of');O.innerHTML='';if(paid()||R.box==null||!S.open.includes(R.box))return;
  O.innerHTML=`<div class="offer"><h2>${R.boxMonth} é o seu mês ${OF[R.box]}. ${ASK[R.box]}</h2><ul><li><b>${BOX[R.box][0]} por completo:</b> os seus dias, os 3 melhores meses, o plano semana por semana e o desafio de 7 dias</li><li>As outras <b>9 caixas</b>, cada uma com um capítulo inteiro como esse</li><li><b>12 meses abertos:</b> os temas que mexem com você em cada um, e o que fazer</li><li><b>${R.moons} luas de 2027</b> e o que cada uma mexe em você</li><li>O que <b>${CARDS[R.card][0]}</b> diz, e o outro lado das suas 3 palavras</li></ul><button class="go">Abrir tudo por ${brl(R.prices.luna)}</button><p class="note">Pagamento único. Se não gostar, devolvemos em até 7 dias.</p></div>`;$('.go',O).onclick=()=>buy('b');B.seen()};
 const PC=['#ff8fb8','#ffd84d','#7fd8ff','#7be495','#ff9a4d','#cfa8ff'];
 const months=()=>{const M=R.full.months;D.innerHTML=`<div class="mg">${MES.map((x,i)=>`<button data-m="${i}" class="${S.mes===i?'on':''}" style="--c:${PC[i%6]}">${x.slice(0,3)}<small>${M[i].theme}</small></button>`).join('')}</div>${S.mes==null?'':`<div class="read" id="rd">${M[S.mes].html}</div>`}`;live(D);
  $$('[data-m]').forEach(e=>e.onclick=()=>{const q=mid(e);S.mes=+e.dataset.m;save();months();burst(...q,45,10);pop(S.mes%4);act('hop');$('#rd').scrollIntoView({behavior:still?'auto':'smooth',block:'nearest'})})};
 const self=()=>{D.innerHTML=R.full.self.map(h=>`<div class="read">${h}</div>`).join('')};
 // ---- nós dois: quem é, momento, 3 planetas, carta e o resultado do casal
 const HOT=['#ff8fb8','#ff5c8a','#fff'],DP=[['#ff8fb8',BOX[0][2]],['#7be495',PAIRCARDS[0][1]],['#ff9a4d',CARDS[1][1]],['#7fd8ff',BOX[5][2]],['#cfa8ff','M6 50q44-50 88 0q-44 50-88 0zM50 36a14 14 0 1 1-.1 0'],['#ffd84d','M26 10h48v80H26zM50 32l5 13h13l-10 9 4 14-12-8-12 8 4-14-10-9h13z']];
 const pair=()=>{if(!R.owned.duo){D.innerHTML=`<div class="offer"><h2>Você e quem você ama</h2><ul><li>Você <b>estoura 3 planetas</b> sobre a pessoa e tira a <b>carta de vocês</b></li><li><b>6 raspadinhas do casal:</b> o jeito de amar, o que une, a química, onde pega e mais</li><li>Os <b>12 meses a dois</b>, com os melhores para vocês</li><li><b>Datas para marcar</b>, sorteio de encontros e um desafio de 7 dias</li><li>Uma <b>mensagem pronta</b> para mandar</li></ul><button class="go">Abrir por ${brl(R.prices.duo)}</button><p class="note">Vale para todo tipo de casal. Pagamento único.</p></div>`;$('.go',D).onclick=()=>B.buy(['duo']);return}
  const q=R.duo;if(q?.view&&!S.chg)return couple(q);
  // compra antiga: a pessoa já está salva, faltam só as escolhas
  const half=q&&!q.view&&!S.chg;if(half&&!S.pz)S.pz=1;
  const who=esc(half?q.name:S.pn.trim())||'essa pessoa',to=n=>{S.pz=n;save();put();$('.guide').scrollIntoView({block:'start'})},step=()=>D.insertAdjacentHTML('afterbegin',`<p class="note stp">Passo ${S.pz+1} de 4</p>`),
   back=()=>{D.insertAdjacentHTML('beforeend',S.pz>(half?1:0)||S.chg?'<button class="txt" id="bk">Voltar</button>':'');const b=$('#bk');if(b)b.onclick=()=>{if(S.pz>(half?1:0))to(S.pz-1);else{S.chg=false;to(0)}}};
  if(S.pz==1){D.innerHTML=`<div class="ph">${PHASE.map((x,i)=>`<button type="button" class="cover" data-f="${i}" style="background-color:${['#ffd84d','#ff8fb8','#7be495','#7fd8ff'][i]}">${ico([CARDS[0][1],BOX[0][2],BOX[4][2],PAIRCARDS[3][1]][i])}<span>${x}</span></button>`).join('')}</div>`;$$('[data-f]',D).forEach(e=>e.onclick=()=>{S.pf=+e.dataset.f;burst(...mid(e),50,10,HOT);pop(S.pf);buzz(30);act('hop');to(2)});step();back();return}
  if(S.pz==2){const x=who=='essa pessoa'?'dessa pessoa':'de '+(half?q.name:S.pn.trim());pops(D,()=>S.pw,v=>{S.pw=v},'É isso mesmo',['Estoure 3 que são a cara '+x,'Hmm, conta mais! Faltam 2','Só mais 1','Sabia! Conheço esse tipo'],()=>to(3));step();back();return}
  if(S.pz==3){deal(D,PAIRCARDS,()=>S.pc,v=>{S.pc=v},'Esta é a carta de vocês. Já conto o que ela diz.','Ver nós dois',async()=>{const b=$('.go',D);if(b.disabled)return;b.disabled=true;const p=x=>String(x).padStart(2,'0');
    try{await api('duo',{picks:S.pw,card:S.pc,phase:S.pf,...(half?{}:{mate:S.mate||q?.mate,name:S.pn,birthDate:`${S.py}-${p(+S.pm+1)}-${p(+S.pd)}`})});Object.assign(S,{pn:'',pd:'',pm:'',py:'',mate:'',pz:0,pf:null,pw:[],pc:null,chg:false,po:[],pn12:null,wk:[]});save();put();scrollTo(0,0);burst(innerWidth/2,innerHeight/2,140,14,HOT);win();act('hop');buzz([30,40,80])}catch(x){b.disabled=false;oops(x.message)}});step();back();return}
  D.innerHTML=`<div class="read"><h2>${q?'Trocar a pessoa':'Quem faz par com você?'}</h2>${q?`<p>Você ainda pode trocar ${q.left} ${q.left>1?'vezes':'vez'}. O resultado de agora será substituído.</p>`:''}<div><p>Do lado da Luna vai um...</p><div class="mt"><button type="button" data-g="o">Corujo</button><button type="button" data-g="a">Coruja</button></div></div><label>Nome ou apelido<input id="pn" maxlength="18" autocomplete="off"></label><div class="three"><label>Dia<input id="pd" inputmode="numeric" maxlength="2" autocomplete="off"></label><label>Mês<select id="pm"><option value="">Mês</option>${MES.map((x,i)=>`<option value="${i}">${x.slice(0,3)}</option>`).join('')}</select></label><label>Ano<input id="py" inputmode="numeric" maxlength="4" autocomplete="off"></label></div><div class="err" role="alert"></div><button class="go">Continuar</button></div>`;
  ['pn','pd','pm','py'].forEach(k=>{const e=$('#'+k);e.value=S[k];e.oninput=()=>{S[k]=e.value;save()}});
  const mk=()=>$$('[data-g]').forEach(e=>{const on=e.dataset.g==(S.mate||q?.mate);e.className=on?'on':'';e.ariaPressed=on});mk();$$('[data-g]').forEach(e=>e.onclick=()=>{S.mate=e.dataset.g;save();mk();mood('love',S.mate);hoot();burst(...mid($('#mate')),40,9,HOT);act('hop')});
  $('.go',D).onclick=()=>{if(!(S.mate||q?.mate))return oops('Escolha corujo ou coruja.');const d=+S.pd,y=+S.py,t=new Date(y,+S.pm,d),n=new Date;if(S.pm===''||!d||!(y>=1910)||t>n||t.getDate()!=d)return oops('Confira o dia, o mês e o ano.');if(new Date(y+18,+S.pm,d)>n)return oops('Por enquanto, só para maiores de 18 anos.');win();to(1)};step();back()};
 const couple=q=>{const v=q.view,n=esc(q.name)||'essa pessoa',
   told=i=>`<div class="read tale" data-pt="${i}" style="--b:${DP[i][0]}">${v.parts[i].html}</div>`;
  D.innerHTML=`<div class="read top"><h2>${SIG[v.signs[0]][0]} e ${SIG[v.signs[1]][0]}: ${v.type.toLowerCase()}</h2><p>${v.phase}. Raspe as 6 caixas para conhecer vocês dois por dentro.</p></div>
<div class="read"><h2>O raio-x de vocês</h2><div class="xr">${v.xray.map((x,i)=>`<button type="button" data-x="${i}"><span>${x.name}</span><u><i style="width:${x.level*20}%;animation-delay:${i*.12}s"></i></u></button>`).join('')}</div><p class="tip" id="xt" aria-live="polite">Toque numa barra para entender.</p><small>Leitura simbólica pela combinação dos signos. Não é nota do amor de vocês.</small></div>
${v.parts.map((p,i)=>`<div class="box pt" style="--b:${DP[i][0]}"><div class="sc" data-p="${i}"><div class="in"><i class="ry"></i>${ico(DP[i][1])}<b>${p.title}</b><div class="big">${p.punch}</div></div></div>${S.po.includes(i)?'':`<button class="txt" data-pr="${i}">Revelar sem raspar</button>`}</div>${S.po.includes(i)?told(i):''}`).join('')}
<h2 class="hd">O 2027 de vocês</h2><div class="mg">${v.months.map((x,i)=>`<button data-n="${i}" class="${S.pn12===i?'on':''} ${x.level==2?'hot':''}" style="--c:${['#7fd8ff','#ffd84d','#ff8fb8'][x.level]}">${MES[i].slice(0,3)}<small>${x.tag}</small></button>`).join('')}</div><div id="pm12"></div>
<div class="read">${v.dates}</div>
<div class="read"><h2>Sorteie um encontro</h2><p>Combinado: o que sair, vocês fazem.</p><div class="roll" id="rl" aria-live="polite">?</div><button class="go" id="rb">Sortear</button></div>
<div class="read"><h2>Manda para ${n}</h2><p class="ask">“${v.send}”</p><div class="kb"><button id="sc1">Copiar</button><a href="https://wa.me/?text=${encodeURIComponent(v.send)}" target="_blank" rel="noopener noreferrer">Abrir no WhatsApp</a></div></div>
<div class="read"><h2>Desafio de 7 dias</h2><p id="wt"></p><div class="wk">${v.week.map((x,i)=>`<button type="button" data-w="${i}"><b>${i+1}</b><span>${x}</span></button>`).join('')}</div></div>
${q.left?`<button class="txt" id="chg">Trocar a pessoa (${q.left} ${q.left>1?'trocas':'troca'})</button>`:''}`;
  $$('[data-x]',D).forEach(e=>e.onclick=()=>{const x=v.xray[e.dataset.x];$$('[data-x]',D).forEach(b=>b.classList.toggle('sel',b==e));$('#xt').innerHTML=`<b>${x.name}:</b> ${x.text}`;tone(300+x.level*90,.14);buzz(8);burst(...mid(e),16,6,HOT)});
  $$('[data-p]',D).forEach(e=>{const i=+e.dataset.p;if(S.po.includes(i))return;const f=scratch(e,DP[i][0],()=>{S.po=[...S.po,i];save();$(`[data-pr="${i}"]`)?.remove();e.closest('.box').insertAdjacentHTML('afterend',told(i));live(D);say(S.po.length>5?'Agora eu conheço vocês!':['Awn!','Eu sabia!','Uhul, tem mais!','Anota essa!','Que casal!'][S.po.length-1])},v.parts[i].title,DP[i][1]);$(`[data-pr="${i}"]`).onclick=f});
  const mon=()=>{const i=S.pn12;$('#pm12').innerHTML=i==null?'':`<div class="read">${v.months[i].html}</div>`;$$('[data-n]',D).forEach(b=>b.classList.toggle('on',+b.dataset.n===i));live(D)};mon();
  $$('[data-n]',D).forEach(e=>e.onclick=()=>{S.pn12=+e.dataset.n;save();burst(...mid(e),40,10,HOT);pop(S.pn12%4);act('hop');mon();$('#pm12').scrollIntoView({behavior:still?'auto':'smooth',block:'nearest'})});
  let last=-1,spin=0;$('#rb').onclick=()=>{if(spin)return;const L=v.ideas,box=$('#rl');let k=still?1:14,i=last;box.classList.remove('hit');spin=1;const t=()=>{do i=Math.floor(Math.random()*L.length);while(i===last&&L.length>1);box.textContent=L[i];tone(320+k*20,.05,{v:.1});if(--k>0)setTimeout(t,50+(14-k)*13);else{spin=0;last=i;box.classList.add('hit');burst(...mid(box),70,11,HOT);win();buzz([20,30,60]);act('hop');$('#rb').textContent='Sortear outro'}};t()};
  $('#sc1').onclick=e=>copy(e.currentTarget,v.send,'Copiar');
  const wk=()=>{const c=S.wk.length;$('#wt').textContent=c>6?'Completaram! Agora escolham um para virar hábito.':c?`${c} de 7. Toque no que vocês já fizeram.`:'Um por dia, sem cobrança. Toque no que vocês já fizeram.';$$('[data-w]',D).forEach(b=>{const on=S.wk.includes(+b.dataset.w);b.className=on?'on':'';b.ariaPressed=on})};wk();
  $$('[data-w]',D).forEach(e=>e.onclick=()=>{const i=+e.dataset.w,on=S.wk.includes(i);S.wk=on?S.wk.filter(x=>x!==i):[...S.wk,i];save();wk();if(!on){burst(...mid(e),24,8,HOT);pop(S.wk.length%4);buzz(20);if(S.wk.length>6){burst(innerWidth/2,innerHeight/2,150,15);win();act('hop')}}});
  const c=$('#chg');if(c)c.onclick=()=>{S.chg=true;S.pz=0;S.pf=null;S.pw=[];S.pc=null;save();put();$('.guide').scrollIntoView({block:'start'})}};
 // link privado: é assim que a pessoa volta em outro aparelho
 const links=()=>{const L=$('#lk'),u=location.origin+'/#luna='+S.token;if(!paid()&&!S.open.includes(R.box)){L.innerHTML='';return}
  L.innerHTML=`<div class="keep"><h2>Para voltar quando quiser</h2><p>Neste aparelho eu lembro de você. Em outro, use o seu link. Ele é só seu: quem tiver o link vê o seu 2027.</p><div class="kb"><button id="cp">Copiar meu link</button><a href="https://wa.me/?text=${encodeURIComponent('Meu 2027 com a Luna: '+u)}" target="_blank" rel="noopener noreferrer">Guardar no WhatsApp</a></div></div>`;
  $('#cp').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(u)}catch{const t=document.createElement('textarea');t.value=u;document.body.append(t);t.select();try{document.execCommand('copy')}catch{}t.remove()}b.textContent='Link copiado!';tone(700,.12);setTimeout(()=>{b.textContent='Copiar meu link'},2500)}};
 const put=()=>{$('#tb').innerHTML=paid()?`<div class="tabs">${['As 10 caixas','Mês a mês','Seu jeito','Nós dois'].map((x,i)=>`<button data-t="${i}" class="${S.tab==i?'on':''}" aria-pressed="${S.tab==i}">${x}</button>`).join('')}</div>`:'';$$('[data-t]').forEach(e=>e.onclick=()=>{S.tab=+e.dataset.t;tone(600,.1);save();put()});
  (paid()?[boxes,months,self,pair][S.tab]:boxes)();$('#tb').hidden=S.tab==3&&R.owned.duo&&(!R.duo?.view||S.chg)&&S.pz>1;offer();links();talk();live(m);paid()?mood(['rainha','sabida','carinho','love'][S.tab],S.tab==3&&R.owned.duo?(S.mate||R.duo?.mate):''):mood(R.box==null?'uau':S.open.includes(R.box)?'sorriso':'curiosa')};
 put();const A=$('#again'),mine=own();A.hidden=mine===S.token;A.textContent=mine?'Voltar ao meu 2027':'Não é você? Faça o seu 2027';A.onclick=()=>{S={...blank(),mute:S.mute,token:mine};R=null;B.reset();save();mine?resume():go(0)}}
];
const draw=()=>{$('#dots').innerHTML=V.map((_,i)=>`<i class="${i<=S.step?'on':''}"></i>`).join('');$('#dots').ariaLabel=`Tela ${S.step+1} de 8`;mood(MOOD[S.step]||'uau');V[S.step]();B.screen(S.step)};
$('#st').innerHTML=[...Array(46)].map((_,i)=>`<circle cx="${(i*149)%900-250}" cy="${(i*83)%430}" r="${i%5?1.1:2.2}" opacity="${.35+i%4*.18}"/>`).join('');
const brl=c=>'R$\u00a0'+(c/100).toFixed(2).replace('.',',');
const three=()=>{const s=document.createElement('script');s.src='/luna/three.min.js';s.onload=()=>{try{start3()}catch(e){console.error(e);G=null;document.body.classList.remove('g3')}};document.head.append(s)};
// começa: link privado (#luna=...), depois o que este aparelho lembra, senão do zero
(async()=>{
 try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&Array.isArray(d.picks))S={...S,...d}}catch{}
 const link=/^#luna=([a-f0-9]{64})/.exec(location.hash)?.[1];
 // o link privado sai da barra de endereço antes de qualquer Pixel
 if(location.hash.startsWith('#luna='))history.replaceState(null,'',location.pathname+location.search);
 if(!own()&&S.token&&S.step>5)own(S.token);
 if(link&&link!==S.token)S={...blank(),mute:S.mute,token:link};
 spk();
 if(S.token){say('Já sei quem é, só um segundo...');
  const back=resume=async()=>{const link1=link||S.step<6,away=!link&&S.step==7&&Date.now()-(S.at||0)>6e5;try{await api('report',{refresh:true});S.name=R.name;S.email=R.email;S.picks=R.picks;S.card=R.card;B.opened(S.token);if(link1)S.step=7;save();if(away&&!R.owned.luna&&R.box!=null&&S.open.includes(R.box))again();else draw();jump()}
   catch(x){if(!x.gone){say(x.message);m.innerHTML='<button class="go">Tentar de novo</button>';$('.go').onclick=back;return}
    const o=own();if(o&&o!==S.token){S={...blank(),mute:S.mute,token:o};return back()}
    S={...blank(),name:S.name,email:S.email,mute:S.mute};save();draw();if(link)say('Não achei esse link. Vamos começar?')}};
  await back()}
 else{if(S.step>5)S.step=0;draw()}
 three()})();
return{
 token:()=>S.token,report:()=>R,
 /** Confere o pagamento; quando algo abre, comemora e mostra. */
 free:items=>api('free',{items}),
 check:async refresh=>{const had=R?{...R.owned}:{};await api('report',{refresh});if(!R.owned.luna===!had.luna&&!R.owned.duo===!had.duo)return false;
  if(R.owned.luna&&!had.luna){S.tab=0;S.open=S.open.filter(i=>i===R.box)}else if(R.owned.duo&&!had.duo)S.tab=3;
  S.step=7;save();draw();scrollTo(0,0);burst(innerWidth/2,innerHeight/2,150,15);win();act('hop');buzz([30,40,80]);jump();return true}};
}
