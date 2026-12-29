// Luna: telas, coruja, sons, raspadinha e planetas 3D. JavaScript puro, chamado por luna-client.tsx.
import {WORDS,CARDS,SIG} from './free-data.js';
export function startLuna(B){
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],m=$('#m'),FONT=(getComputedStyle($('#luna')).getPropertyValue('--f-title')||'Lilita One')+',system-ui';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// celular e tablet: menos peças e nada redesenhando à toa
const light=matchMedia('(pointer:coarse)').matches||innerWidth<700;
// As 6 caixas de 2027: nome, cor e desenho (o conteúdo vem do servidor)
const CAD='M26 46h48v40H26zM36 46V30q14-24 28 0v16M50 62v10';
const BOX=[['Amor','#ff8fb8','M50 86Q8 56 14 32Q24 8 50 30Q76 8 86 32Q92 56 50 86z'],['Dinheiro','#7be495','M50 10a40 40 0 1 1-.1 0M62 34q-24-12-24 4t24 12t-24 16M50 24v52'],['Carreira','#ffd84d','M14 36h72v48H14zM36 36V22h28v14M14 56h72M50 50v12'],['Projetos','#ffab6b','M50 8q24 20 20 48H30Q26 28 50 8zM30 46L16 68l16-4M70 46l14 22-16-4M42 72l8 18 8-18M50 32h.1'],['Família','#cfa8ff','M12 48L50 14l38 34M22 42v44h56V42M50 76q-16-10-14-18q4-8 14 0q10-8 14 0q2 8-14 18z'],['Virada','#7fd8ff','M58 6L22 56h24L40 94L78 42H54z']];
const MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
// ---- estado
const BLANK={step:0,picks:[],card:null,name:'',email:'',ok:false,d:'',mo:null,y:'',open:[],tab:0,mes:null,pn:'',pd:'',pm:'',py:'',mate:'',mute:false,token:'',key:''},KEY=B.pass?'astroia-luna-teste':'astroia-luna';
// o 2027 feito neste aparelho: abrir o link de outra pessoa não apaga o seu
const own=v=>{try{if(v)localStorage.setItem(KEY+'-own',v);return localStorage.getItem(KEY+'-own')||''}catch{return''}};
let S={...BLANK},R=null,resume;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const api=async(action,data={})=>{let r,j;try{r=await fetch('/api/luna',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,token:S.token||undefined,pass:B.pass||undefined,...data})});j=await r.json()}catch{throw Object.assign(new Error('A internet falhou. Tente de novo.'),{net:1})}
 if(!r.ok)throw Object.assign(new Error(j.error||'Não deu certo agora. Tente de novo.'),{used:j.used,gone:/não encontrado|inválido|é de um mapa/.test(j.error||'')});if(j.token)S.token=j.token;if(j.report)R=j.report;save();return j};

// ---- som
let ac;const tone=(f,t=.15,o={})=>{if(S.mute||!ac)return;const a=ac.currentTime+(o.at||0),os=ac.createOscillator(),g=ac.createGain();os.type=o.type||'triangle';os.frequency.setValueAtTime(f,a);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,a+t);g.gain.setValueAtTime(o.v||.18,a);g.gain.exponentialRampToValueAtTime(.001,a+t);os.connect(g).connect(ac.destination);os.start(a);os.stop(a+t)},
 hiss=(t,v,f)=>{if(S.mute||!ac)return;const b=ac.createBuffer(1,ac.sampleRate*t,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(ac.destination);s.start()},
 pop=n=>{tone(420+n*130,.2,{to:90,v:.3});hiss(.22,.5,900)},win=()=>{hiss(.5,.5,500);[523,659,784,1047].forEach((f,i)=>tone(f,.4,{at:i*.08}))},
 buzz=x=>{try{navigator.vibrate?.(x)}catch{}};
addEventListener('pointerdown',()=>{try{ac??=new AudioContext;ac.state=='suspended'&&ac.resume()}catch{}},true);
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
const scratch=(el,color,done)=>{const cv=document.createElement('canvas'),x=cv.getContext('2d'),GX=14,GY=9,hit=new Set;let last=null,end=0,down=0,told=0,noise=0,W,H;el.append(cv);
 const paint=()=>{W=el.clientWidth;H=el.clientHeight;const k=Math.min(devicePixelRatio||1,2);cv.width=W*k;cv.height=H*k;x.setTransform(k,0,0,k,0,0);x.globalCompositeOperation='source-over';x.fillStyle=color;x.fillRect(0,0,W,H);const gr=x.createLinearGradient(0,0,W,H);['#ffffff99','#ffffff00','#3a0a3230','#ffffff88','#3a0a3222','#ffffff55','#3a0a3238'].forEach((s,i)=>gr.addColorStop(i/6,s));x.fillStyle=gr;x.fillRect(0,0,W,H);
  for(let i=0;i<W*H/420;i++){x.fillStyle=i%3?'#ffffff66':'#3a0a3233';x.beginPath();x.arc(Math.random()*W,Math.random()*H,Math.random()*2.6+.5,0,7);x.fill()}
  x.fillStyle='#3a0a32';x.textAlign='center';x.font='400 30px '+FONT;x.fillText(matchMedia('(hover:hover)').matches?'Clique e raspe':'Raspe com o dedo',W/2,H/2+10,W-30);hit.clear()};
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
 say=t=>{if(H.textContent==t)return;H.textContent=t;H.classList.remove('new');void H.offsetWidth;H.classList.add('new')},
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
  if(light){if(n-t0<30)return;const planets=S.step==3||bits.length>0,view=S.step+'x'+innerWidth+'x'+innerHeight;
   if(!planets&&view==shown){if(n-t0>90){t0=n;if(!still){px=innerWidth*(.5+.42*Math.sin(n/1300));py=innerHeight*(.5+.3*Math.cos(n/1700));look()}}return}
   shown=planets?'':view;
   if(planets&&!document.hidden&&n-t0<1000){slow=n-t0>70?slow+1:Math.max(0,slow-1);if(slow>25){G=null;bits=[];document.body.classList.remove('g3');$('#gl').hidden=true;return}}}
  const dt=Math.min(.05,(n-t0)/1000);t0=n;
  if(!still&&!light&&n-(look.t||0)>2600){look.auto=1;px=innerWidth*(.5+.42*Math.sin(n/1300));py=innerHeight*(.5+.3*Math.cos(n/1700));look()}
  key.position.set((px/innerWidth-.5)*1.7-.35,.75-(py/innerHeight-.5),1);
  const els={};$$('.pl').forEach(e=>els[e.dataset.i]=e);
  Q.forEach((q,i)=>{const e=els[i],on=e&&!e.classList.contains('off');q.g.visible=!!on;if(!on){q.s=0;return}const r=e.getBoundingClientRect(),hv=e.matches(':hover');q.s+=((hv?1.14:1)-q.s)*Math.min(1,dt*9);const z=e.offsetWidth/2*q.k*q.s;q.g.position.set(r.left+r.width/2,-(r.top+r.height/2),0);q.g.scale.set(z,z,z);if(!still)q.m.rotation.y+=dt*q.sp*(hv?5:1)});
  const big=innerWidth>899,sh=S.step!=3;[[big?.97:1.03,big?.76:.94,big?96:46],[big?.045:.05,big?.2:.86,big?44:22]].forEach((d,i)=>{const q=deco[i];q.g.visible=sh;q.g.position.set(innerWidth*d[0]-(px/innerWidth-.5)*20*(i+1),-innerHeight*d[1]+(still?0:Math.sin(n/1400+i*2)*8),-900);q.g.scale.setScalar(d[2]);if(!still)q.m.rotation.y+=dt*.25});
  bits=bits.filter(m=>{const u=m.userData;u.l-=dt;if(u.l<=0){sc.remove(m);m.material.dispose();return false}u.v[1]-=780*dt;m.position.x+=u.v[0]*dt;m.position.y+=u.v[1]*dt;m.rotation.x+=u.r[0]*dt;m.rotation.y+=u.r[1]*dt;m.scale.setScalar(u.z*(1.5-u.l*.35));m.material.opacity=Math.min(1,u.l*2.5);return true});
  R.render(sc,cam)};
 $('#gl').addEventListener('webglcontextlost',()=>{G=null;document.body.classList.remove('g3');$('#gl').hidden=true});
 G={boom};document.body.classList.add('g3');requestAnimationFrame(loop)};

// ---- telas
const ico=(d,w=6)=>`<svg viewBox="0 0 100 100" fill="none" stroke="#3a0a32" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`,
 go=n=>{S.step=n;save();draw();scrollTo(0,0)},
 nome=()=>S.name.trim();
const oops=t=>{$('.err').textContent=t;act('nope',500);tone(160,.25,{type:'square',v:.06})};
const MOOD=['oi','carta','curiosa','estrela','misterio','festa','estilo'];
const mood=(k,mate)=>{owl.className='owl m-'+k;const g=$('.guide'),q=$('#mate');g.classList.toggle('two',!!mate);q.hidden=!mate;if(mate)q.className='owl mate m-love '+(mate=='o'?'he':'she')};
const V=[
()=>{say('Oi, eu sou a Luna! Qual é o seu nome?');m.innerHTML=`<form novalidate><label>Seu primeiro nome<input id="nm" maxlength="18" autocomplete="given-name" enterkeyhint="next"></label><div class="err" role="alert"></div><button class="go">Continuar</button></form>${B.hasOldMaps()?'<a class="txt lk" href="/mapa">Abrir meu mapa antigo</a>':''}`;
 const nm=$('#nm');nm.value=S.name;nm.oninput=()=>{S.name=nm.value;save()};
 $('form').onsubmit=e=>{e.preventDefault();if(!nome())return oops('Me conta como você se chama.');nm.blur();burst(innerWidth/2,innerHeight*.4,70,11);win();buzz(30);go(1)}},
()=>{say('Prazer, '+nome()+'! E o seu e-mail?');m.innerHTML=`<form novalidate><label>Seu e-mail<input id="em" type="email" inputmode="email" maxlength="180" autocomplete="email" autocapitalize="none" placeholder="voce@email.com"></label><label class="ck"><input id="ok" type="checkbox"><span>Quero receber novidades e ofertas do AstroIA por e-mail. É opcional.</span></label><div class="err" role="alert"></div><button class="go">Começar</button></form><p class="note">O e-mail identifica o seu 2027 e a sua compra. <a href="/privacidade" target="_blank">Privacidade</a></p>`;
 const em=$('#em'),ok=$('#ok');em.value=S.email||B.email();ok.checked=S.ok;em.oninput=()=>{S.email=em.value;save()};ok.onchange=()=>{S.ok=ok.checked;save()};
 $('form').onsubmit=async e=>{e.preventDefault();S.email=em.value.trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(S.email))return oops('Confira o seu e-mail.');save();const bt=$('form .go');if(bt.disabled)return;bt.disabled=true;try{await api('check',{email:S.email})}catch(x){if(x.used){bt.disabled=false;return oops(x.message)}}B.setEmail(S.email);if(S.ok)api('lead',{email:S.email,consent:true}).catch(()=>{});em.blur();win();buzz(30);go(2)}},
()=>{say(nome()+', escondi uma coisa sobre você aqui');m.innerHTML=`<div class="sc first"><div class="in"><div class="big">Você tem 3 lados que quase ninguém vê</div></div></div><button class="txt">Revelar sem raspar</button>`;
 const f=scratch($('.sc'),'#ffcf33',()=>{const b=$('.txt');b.className='go';say('Eu vi! E você, sabe quais são?');b.textContent='Descobrir quais';b.onclick=()=>go(3)});$('.txt').onclick=f},
()=>{m.innerHTML=`<div class="sky9">${WORDS.map((w,i)=>`<button class="pl ${i%4==1?'ring':''} ${S.picks.includes(i)?'off':''}" data-i="${i}" style="--c:${w[1]};--d:${w[2]};animation-delay:-${i*.7}s"><span>${w[0]}</span></button>`).join('')}</div><div class="slots"></div><button class="go" hidden>Estes são os meus</button>`;
 const up=()=>{$('.slots').innerHTML=[0,1,2].map(i=>S.picks[i]==null?`<button disabled aria-label="Vazio"></button>`:`<button class="f" data-i="${S.picks[i]}" aria-label="Devolver ${WORDS[S.picks[i]][0]}">${WORDS[S.picks[i]][0]}</button>`).join('');$('.go').hidden=S.picks.length<3;say(['Estoure 3 que são a sua cara','Boa! Faltam 2','Hmm, falta 1','Eu já desconfiava!'][S.picks.length]);save()};up();
 $$('.pl').forEach(b=>b.onclick=()=>{if(S.picks.length>2)return;const w=WORDS[b.dataset.i];burst(...mid(b),60,11,[w[1],w[2],'#fff']);G?.boom(+b.dataset.i);pop(S.picks.length);buzz(35);act('hop');b.classList.add('off');S.picks.push(+b.dataset.i);up();if(S.picks.length==3)setTimeout(win,200)});
 $('.slots').onclick=e=>{const b=e.target.closest('.f');if(!b)return;S.picks=S.picks.filter(i=>i!=b.dataset.i);$(`.pl[data-i="${b.dataset.i}"]`).classList.remove('off');up()};
 $('.go').onclick=()=>go(4)},
()=>{say('Agora escolha uma carta');m.innerHTML=`<div class="cards">${[0,1,2].map(i=>`<button class="cd" aria-label="Carta ${i+1}">${[-4,-2,0,2,4].map(z=>`<i style="transform:translateZ(${z}px)"></i>`).join('')}<span class="bk"><svg viewBox="0 0 60 96" width="100%"><path d="M30 24l6 17 18 1-14 11 5 18-15-10-15 10 5-18L6 42l18-1z" fill="#ffd84d" stroke="#a8650a" stroke-width="2" stroke-linejoin="round"/><path d="M30 24v36L15 70l5-18L6 42l18-1zM30 60l15 10-15-20z" fill="#e09a1c"/></svg></span><span class="fr"></span></button>`).join('')}</div><p id="say">A carta é sorteada na hora.</p><button class="go" hidden>Falta só o seu céu</button>`;
 const show=(b,k)=>{const x=CARDS[k];$('.fr',b).innerHTML=ico(x[1],5)+x[0];b.classList.add('pick');$('.cards').classList.add('done');$('#say').textContent='Guarde esta carta. Eu conto o que ela diz no seu 2027.';say('Olha o que saiu!');act('hop');$('.go').hidden=false};
 $$('.cd').forEach(b=>b.onclick=()=>{if(S.card!=null)return;S.card=Math.floor(Math.random()*CARDS.length);save();b.classList.add('shk');tone(180,.5,{to:700});buzz(20);setTimeout(()=>{show(b,S.card);burst(...mid($('.cards')),90,12);win()},still?0:480)});
 if(S.card!=null)show($('.cd'),S.card);$('.go').onclick=()=>go(5)},
()=>{say('Quando você nasceu?');m.innerHTML=`<form novalidate><div class="two"><label>Dia<input id="d" inputmode="numeric" maxlength="2" autocomplete="bday-day" placeholder="15"></label><label>Ano<input id="y" inputmode="numeric" maxlength="4" autocomplete="bday-year" placeholder="1988"></label></div><fieldset><legend>Mês</legend><div class="mo">${MES.map((x,i)=>`<button type="button" aria-pressed="${S.mo===i}" class="${S.mo===i?'on':''}">${x.slice(0,3)}</button>`).join('')}</div></fieldset><div class="err" role="alert"></div><button class="go">Ver minha carta</button></form>`;
 const d=$('#d'),y=$('#y');d.value=S.d;y.value=S.y;
 d.oninput=()=>{S.d=d.value=d.value.replace(/\D/g,'');save()};y.oninput=()=>{S.y=y.value=y.value.replace(/\D/g,'');save()};
 $$('.mo button').forEach((b,i)=>b.onclick=()=>{S.mo=i;$$('.mo button').forEach((q,j)=>{q.className=i==j?'on':'';q.ariaPressed=i==j});tone(600,.1);burst(...mid(b),14,5);save()});
 $('form').onsubmit=async e=>{e.preventDefault();const D=+S.d,Y=+S.y,t=new Date(Y,S.mo??0,D),n=new Date,er=S.mo==null?'Toque no mês em que você nasceu.':!D||Y<1910||t>n||t.getDate()!=D?'Confira o dia e o ano. Exemplo: 15 e 1988.':new Date(Y+18,S.mo,D)>n?'Por enquanto, só para maiores de 18 anos.':'';
  $('.err').textContent='';if(er)return oops(er);const b=$('form .go');if(b.disabled)return;document.activeElement?.blur();b.disabled=true;b.textContent='Lendo o céu...';owl.classList.add('wow');
  try{if(!S.key){S.key=[...crypto.getRandomValues(new Uint8Array(32))].map(b=>b.toString(16).padStart(2,'0')).join('');save()}await api('start',{token:undefined,key:S.key,name:nome(),email:S.email,consent:S.ok,birthDate:`${Y}-${String(S.mo+1).padStart(2,'0')}-${String(D).padStart(2,'0')}`,picks:S.picks,card:S.card,attribution:B.attribution()});own(S.token);B.started(S.token)}catch(x){b.disabled=false;b.textContent='Ver minha carta';return oops(x.message)}finally{owl.classList.remove('wow')}
  go(6);burst(innerWidth/2,innerHeight*.4,150,15);win();buzz([30,40,80])}},
()=>{const g=SIG[R.sign],cu=R.cusp;
 say(nome()+', achei a sua carta!');act('hop');m.innerHTML=`<div class="me"><svg viewBox="0 0 100 60" role="img" aria-label="Estrelas de ${g[0]}">${g[3].split(' ').map(l=>{const p=g[2][l[0]],q=g[2][l[1]];return`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`}).join('')}${g[2].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i%3?2:3}" fill="#ffe14d"/>`).join('')}</svg><h2>${esc(nome())}, ${g[0]}</h2><div class="tags">${S.picks.map(i=>`<span>${WORDS[i][0]}</span>`).join('')}</div><p>Seu lado ${g[0]} ${g[1]}.</p>${cu?`<small>Você nasceu na virada entre ${SIG[cu[0]][0]} e ${SIG[cu[1]][0]}. A hora do nascimento confirma qual é.</small>`:''}</div><button class="go">Ver o que 2027 guarda</button>`;$('.go').onclick=()=>go(7)},
()=>{const paid=()=>R.owned.luna;
 m.innerHTML='<div id="tb"></div><div class="tri" id="bd"></div><div id="of" class="tri"></div><div id="lk" class="tri"></div><button class="txt" id="again" hidden></button>';
 const D=$('#bd'),talk=()=>say(!paid()?(R.box==null?'Seu 2027: escolha uma, é grátis':S.open.includes(R.box)?R.boxMonth+'! Anota esse mês, '+nome():'Raspa logo, quero ver!'):['Seu 2027 inteiro, '+nome()+'!','Toque num mês!','Agora é sobre você',R.duo?.name?nome()+' e '+R.duo.name+'!':'E vocês dois, hein?'][S.tab]);
 // a leitura da caixa aberta: texto pessoal, o ano em barras e o que ainda está fechado
 const tale=(i,f)=>{const r=f?f.read:R.boxRead,mo=f?f.month:R.boxMonth,k=MES.indexOf(mo),x=mo.toLowerCase();
  return`<div class="read tale wide ${f?'':'mine'}" style="--b:${BOX[i][1]}">${r.html}<h3>O seu ano ${['no amor','no dinheiro','na carreira','nos projetos','na família','nas viradas'][i]}</h3><div class="yr" role="img" aria-label="${mo} é o mês mais forte do ano nessa área">${r.bars.map((v,j)=>`<i class="${j===k?'on':''}"><u style="height:${Math.max(8,v)}%"></u>${MES[j][0]}</i>`).join('')}</div><small>Quanto mais alta a barra, mais o Sol, Vênus e as luas de 2027 passam por essa área.</small>${f?f.html:`<h3>Ainda fechado em ${x}</h3><div class="shut">${['Os dias exatos em que começa e termina','O que fazer para aproveitar','O que evitar'].concat(i?'O que muda no amor e no dinheiro':'Os dias em que Vênus ajuda o amor').map(t=>`<button data-l="1">${ico(CAD,8)}<span>${t}</span></button>`).join('')}</div>`}</div>`};
 const boxes=()=>{D.innerHTML='<div class="six">'+BOX.map((b,i)=>{const mine=R.box===i,f=R.full?.boxes[i],o=S.open.includes(i);if(f||mine)return`<div class="box wide ${f?'':'mine'}" style="--b:${b[1]}"><div class="sc" data-i="${i}"><div class="in"><i class="ry"></i>${ico(b[2])}<b>${b[0]} em 2027</b><div class="big mm">${f?f.month:R.boxMonth}</div><span>${f?f.text:R.boxText}</span></div></div>${o?'':`<button class="txt" data-r="${i}">Revelar sem raspar</button>`}</div>${o?tale(i,f):f?'':`<div class="wide mine" id="tl"></div>`}`;
   return R.box==null?`<button class="cover" data-c="${i}" style="background-color:${b[1]}">${ico(b[2])}<span>${b[0]}</span></button>`:`<button class="lock" data-l="1" style="background-color:${b[1]}">${ico(CAD)}<span>${b[0]}</span></button>`}).join('')+'</div>';
  $$('.sc').forEach(e=>{const i=+e.dataset.i;if(S.open.includes(i))return;const f=scratch(e,BOX[i][1],()=>{S.open.push(i);save();if(paid())setTimeout(put,350);else{$(`[data-r="${i}"]`)?.remove();$('#tl').outerHTML=tale(i);locks();offer();links();talk();mood('sorriso')}});$(`[data-r="${i}"]`).onclick=f});
  let busy=0;$$('[data-c]').forEach(e=>e.onclick=async()=>{if(busy)return;busy=1;burst(...mid(e),50,10);pop(1);buzz(30);act('hop');try{await api('box',{box:+e.dataset.c});put();$('.box')?.scrollIntoView({behavior:still?'auto':'smooth',block:'center'})}catch(x){busy=0;say(x.message);act('nope',500)}});
  locks()};
 const locks=()=>$$('[data-l]').forEach(e=>e.onclick=()=>{tone(220,.12);B.buy(['luna'])});
 const offer=()=>{const O=$('#of');O.innerHTML='';if(paid()||R.box==null||!S.open.includes(R.box))return;
  O.innerHTML=`<div class="offer"><h2>${R.boxMonth} é só um pedacinho</h2><ul><li><b>${R.boxMonth} inteiro:</b> os dias certos, o que fazer e o que evitar</li><li>As outras <b>5 caixas</b>, cada uma com uma leitura como esta, os dias e o conselho</li><li><b>12 meses abertos:</b> amor, dinheiro e o que fazer em cada um</li><li><b>${R.moons} luas de 2027</b> e o que cada uma mexe em você</li><li>O que <b>${CARDS[R.card][0]}</b> diz, e o outro lado das suas 3 palavras</li></ul><button class="go">Abrir tudo por ${brl(R.prices.luna)}</button><p class="note">Pagamento único. Se não gostar, devolvemos em até 7 dias.</p></div>`;$('.go',O).onclick=()=>B.buy(['luna']);B.seen()};
 const PC=['#ff8fb8','#ffd84d','#7fd8ff','#7be495','#ff9a4d','#cfa8ff'];
 const months=()=>{const M=R.full.months;D.innerHTML=`<div class="mg">${MES.map((x,i)=>`<button data-m="${i}" class="${S.mes===i?'on':''}" style="--c:${PC[i%6]}">${x.slice(0,3)}<small>${M[i].theme}</small></button>`).join('')}</div>${S.mes==null?'':`<div class="read" id="rd">${M[S.mes].html}</div>`}`;
  $$('[data-m]').forEach(e=>e.onclick=()=>{const q=mid(e);S.mes=+e.dataset.m;save();months();burst(...q,45,10);pop(S.mes%4);act('hop');$('#rd').scrollIntoView({behavior:still?'auto':'smooth',block:'nearest'})})};
 const self=()=>{D.innerHTML=R.full.self.map(h=>`<div class="read">${h}</div>`).join('')};
 const pair=()=>{if(!R.owned.duo){D.innerHTML=`<div class="offer"><h2>Você e quem você ama</h2><ul><li>O que <b>une</b> vocês dois</li><li>Onde <b>pega</b>, e um combinado para resolver</li><li>O <b>melhor período de 2027</b> para os dois</li></ul><button class="go">Abrir por ${brl(R.prices.duo)}</button><p class="note">Vale para todo tipo de casal. Pagamento único.</p></div>`;$('.go',D).onclick=()=>B.buy(['duo']);return}
  const q=R.duo;D.innerHTML=(q?`<div class="read" id="pr">${q.html}</div>`:'')+(q&&!q.left?'':`<div class="read"><h2>${q?'Trocar a pessoa':'Quem é a outra pessoa?'}</h2>${q?`<p>Você ainda pode trocar ${q.left} ${q.left>1?'vezes':'vez'}.</p>`:''}<div><p>Do lado da Luna vai um...</p><div class="mt"><button type="button" data-g="o">Corujo</button><button type="button" data-g="a">Coruja</button></div></div><label>Nome (opcional)<input id="pn" maxlength="18" autocomplete="off"></label><div class="three"><label>Dia<input id="pd" inputmode="numeric" maxlength="2" autocomplete="off"></label><label>Mês<select id="pm"><option value="">Mês</option>${MES.map((x,i)=>`<option value="${i}">${x.slice(0,3)}</option>`).join('')}</select></label><label>Ano<input id="py" inputmode="numeric" maxlength="4" autocomplete="off"></label></div><div class="err" role="alert"></div><button class="go">Ver nós dois</button></div>`);
  if(q&&!q.left)return;['pn','pd','pm','py'].forEach(k=>{const e=$('#'+k);e.value=S[k];e.oninput=()=>{S[k]=e.value;save()}});
  const mk=()=>$$('[data-g]').forEach(e=>{const on=e.dataset.g==(S.mate||q?.mate);e.className=on?'on':'';e.ariaPressed=on});mk();$$('[data-g]').forEach(e=>e.onclick=()=>{S.mate=e.dataset.g;save();mk();mood('love',S.mate);hoot();burst(...mid($('#mate')),40,9,['#ff8fb8','#ff5c8a','#fff']);act('hop')});
  const b=$('.go',D);b.onclick=async()=>{if(!(S.mate||q?.mate))return oops('Escolha corujo ou coruja.');const p=x=>String(x).padStart(2,'0');if(S.pm===''||!+S.pd||!+S.py)return oops('Confira o dia, o mês e o ano.');b.disabled=true;try{await api('duo',{mate:S.mate||q?.mate,name:S.pn,birthDate:`${S.py}-${p(+S.pm+1)}-${p(+S.pd)}`});S.pn=S.pd=S.pm=S.py=S.mate='';save();put();burst(innerWidth/2,innerHeight/2,140,14);win();act('hop');$('#pr').scrollIntoView({behavior:still?'auto':'smooth',block:'nearest'})}catch(x){b.disabled=false;oops(x.message)}}};
 // link privado: é assim que a pessoa volta em outro aparelho
 const links=()=>{const L=$('#lk'),u=location.origin+'/#luna='+S.token;if(!paid()&&!S.open.includes(R.box)){L.innerHTML='';return}
  L.innerHTML=`<div class="keep"><h2>Para voltar quando quiser</h2><p>Neste aparelho eu lembro de você. Em outro, use o seu link. Ele é só seu: quem tiver o link vê o seu 2027.</p><div class="kb"><button id="cp">Copiar meu link</button><a href="https://wa.me/?text=${encodeURIComponent('Meu 2027 com a Luna: '+u)}" target="_blank" rel="noopener noreferrer">Guardar no WhatsApp</a></div></div>`;
  $('#cp').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(u)}catch{const t=document.createElement('textarea');t.value=u;document.body.append(t);t.select();try{document.execCommand('copy')}catch{}t.remove()}b.textContent='Link copiado!';tone(700,.12);setTimeout(()=>{b.textContent='Copiar meu link'},2500)}};
 const put=()=>{$('#tb').innerHTML=paid()?`<div class="tabs">${['As 6 caixas','Mês a mês','Seu jeito','Nós dois'].map((x,i)=>`<button data-t="${i}" class="${S.tab==i?'on':''}" aria-pressed="${S.tab==i}">${x}</button>`).join('')}</div>`:'';$$('[data-t]').forEach(e=>e.onclick=()=>{S.tab=+e.dataset.t;tone(600,.1);save();put()});
  (paid()?[boxes,months,self,pair][S.tab]:boxes)();offer();links();talk();paid()?mood(['rainha','sabida','carinho','love'][S.tab],S.tab==3&&R.owned.duo?(S.mate||R.duo?.mate):''):mood(R.box==null?'uau':S.open.includes(R.box)?'sorriso':'curiosa')};
 put();const A=$('#again'),mine=own();A.hidden=mine===S.token;A.textContent=mine?'Voltar ao meu 2027':'Não é você? Faça o seu 2027';A.onclick=()=>{S={...BLANK,mute:S.mute,token:mine};R=null;B.reset();save();mine?resume():go(0)}}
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
 if(link&&link!==S.token)S={...BLANK,mute:S.mute,token:link};
 spk();
 if(S.token){say('Já sei quem é, só um segundo...');
  const back=resume=async()=>{const link1=link||S.step<6;try{await api('report',{refresh:true});S.name=R.name;S.email=R.email;S.picks=R.picks;S.card=R.card;B.opened(S.token);if(link1)S.step=7;save();draw()}
   catch(x){if(!x.gone){say(x.message);m.innerHTML='<button class="go">Tentar de novo</button>';$('.go').onclick=back;return}
    const o=own();if(o&&o!==S.token){S={...BLANK,mute:S.mute,token:o};return back()}
    S={...BLANK,name:S.name,email:S.email,mute:S.mute};save();draw();if(link)say('Não achei esse link. Vamos começar? Qual é o seu nome?')}};
  await back()}
 else{if(S.step>5)S.step=0;draw()}
 three()})();
return{
 token:()=>S.token,report:()=>R,
 /** Confere o pagamento; quando algo abre, comemora e mostra. */
 free:items=>api('free',{items}),
 check:async refresh=>{const had=R?{...R.owned}:{};await api('report',{refresh});if(!R.owned.luna===!had.luna&&!R.owned.duo===!had.duo)return false;
  if(R.owned.luna&&!had.luna){S.tab=0;S.open=S.open.filter(i=>i===R.box)}else if(R.owned.duo&&!had.duo)S.tab=3;
  S.step=7;save();draw();scrollTo(0,0);burst(innerWidth/2,innerHeight/2,150,15);win();act('hop');buzz([30,40,80]);return true}};
}
