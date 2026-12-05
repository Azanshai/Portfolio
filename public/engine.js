
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.documentElement.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
if(fine)document.documentElement.classList.add('fine');

const D=JSON.parse(document.getElementById('portfolio-data').textContent);
const P=D.projects,STACK=D.stack,SVC=D.services;
const nm=document.getElementById('name');const full=nm.textContent;
nm.innerHTML=full.split('').map((ch,i)=>ch===' '?' ':`<span class="l${i===full.length-1?' c':''}" style="animation-delay:${.35+i*.06}s">${esc(ch)}</span>`).join('');
const S=x=>`<span class="s">"${esc(x)}"</span>`;
const codeHTML=[
 `<span class="c2">// the developer you're looking for</span>`,
 `<span class="k">const</span> <span class="v">developer</span> <span class="pn">=</span> {`,
 `  name<span class="pn">:</span> ${S(document.getElementById('name').textContent)},`,
 `  role<span class="pn">:</span> ${S(D.role)},`,
 `  timezone<span class="pn">:</span> ${S('PKT (UTC+5)')},`,
 `  education<span class="pn">:</span> { diploma<span class="pn">:</span> ${S(D.education.short)}, institute<span class="pn">:</span> ${S(D.education.institute)} },`,
 `  stack<span class="pn">:</span> {`,
 ...STACK.map(g=>`    ${g.t.toLowerCase()}<span class="pn">:</span> [${g.s.map(S).join(', ')}],`),
 `  },`,
 `  openTo<span class="pn">:</span> [${S('short-term')}, ${S('long-term')}],`,
 `  available<span class="pn">:</span> <span class="n">true</span>,`,
 `  <span class="f">ship</span>(idea) { <span class="k">return</span> <span class="f">deploy</span>(<span class="f">build</span>(idea)); },`,
 `};`,
 ``,
 `<span class="k">export default</span> developer;`];
const FILES={ts:codeHTML,
 json:['{',`  <span class="pn">"name"</span>: ${S(D.slug)},`,`  <span class="pn">"role"</span>: ${S('full-stack developer')},`,`  <span class="pn">"stack"</span>: {`,...STACK.map((g,gi)=>`    <span class="pn">"${esc(g.t.toLowerCase())}"</span>: [${g.s.map(S).join(', ')}]${gi<STACK.length-1?',':''}`),`  },`,`  <span class="pn">"education"</span>: ${S(D.education.short+' · '+D.education.institute)},`,`  <span class="pn">"available"</span>: <span class="n">true</span>,`,`  <span class="pn">"responseTime"</span>: ${S('< 24h')}`,'}'],
 md:[`<span class="md"># ${esc(document.getElementById('name').textContent)}</span>`,'',`Full-stack developer. I take products from idea to production.`,'',`<span class="md">## What I do</span>`,`<span class="pn">-</span> Web apps with React / Next.js + Node.js`,`<span class="pn">-</span> Admin panels, dashboards, role-based access`,`<span class="pn">-</span> AI chatbots grounded in your own data`,'',`<span class="md">## Education</span>`,`<span class="pn">-</span> ${esc(D.education.diploma)} (${esc(D.education.short)}), ${esc(D.education.institute)}`,'',`<span class="md">## Status</span>`,`<span class="pn">-</span> [x] Open to freelance work`,`<span class="pn">-</span> [x] Short-term and long-term projects`,'',`<span class="md">## Run locally</span>`,`<span class="c2">\`\`\`bash</span>`,`npx hire ${esc(document.getElementById('name').textContent.toLowerCase().replace(/\s+/g,'-'))}`,`<span class="c2">\`\`\`</span>`]};
const showFile=f=>{const L=FILES[f];document.getElementById('code').innerHTML=L.join('\n');document.getElementById('lnums').textContent=L.map((_,i)=>i+1).join('\n');document.querySelectorAll('.etabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.f===f))};
document.querySelectorAll('.etabs button').forEach(b=>b.addEventListener('click',()=>{showFile(b.dataset.f);blip(700,.04)}));
document.getElementById('code').innerHTML=codeHTML.join('\n');
document.getElementById('lnums').textContent=codeHTML.map((_,i)=>i+1).join('\n');
const GIT=D.process;
document.getElementById('git').innerHTML=GIT.map(g=>`<div class="commit rv" style="--cc:${g.c}"><i></i><span class="h">${g.h}</span><span class="m"><b>${g.t}:</b> ${esc(g.m)}${g.tag?`<span class="tag">tag: ${g.tag}</span>`:''}</span><span class="d">${esc(g.d)}</span></div>`).join('');
const hlc=src=>{const re=/(\/\/.*$)|(`[^`]*`|'[^']*'|"[^"]*")|\b(const|let|await|async|return|new|true|false|import|from|export|default)\b|\b(\d+)\b|([A-Za-z_$][\w$]*)(?=\()/gm;let o='',i=0,m;
 while((m=re.exec(src))){o+=esc(src.slice(i,m.index));const t=esc(m[0]);o+=m[1]?`<span class="c2">${t}</span>`:m[2]?`<span class="s">${t}</span>`:m[3]?`<span class="k">${t}</span>`:m[4]?`<span class="n">${t}</span>`:`<span class="f">${t}</span>`;i=m.index+m[0].length}return o+esc(src.slice(i))};
const SNIPS=Object.fromEntries(P.map(p=>[p.id,p.snippet]));
document.getElementById('projects').innerHTML=P.map(p=>`<section class="sec proj" id="p-${p.id}" style="--c:${p.c}"><div class="wrap"><div class="panel glass rv"><p class="crumb">~/projects/<b>${p.id}</b> · git:(main) ✓</p><span class="kicker" style="--kc:${p.c}">${esc(p.kind)}</span><h2>${esc(p.name)}</h2><p>${esc(p.text)}</p><ul>${p.pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="snip"><div class="sh"><b>${esc(SNIPS[p.id][0])}</b><span>illustrative</span></div><pre>${hlc(SNIPS[p.id][1])}</pre></div><div class="chips">${p.stack.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div><button class="btn main open" data-id="${p.id}" style="margin-top:22px;background:${p.c};border-color:${p.c};box-shadow:0 0 40px -8px ${p.c}">View case study</button></div></div></section>`).join('');
document.getElementById('svc').innerHTML=SVC.map(s=>`<div class="svc glass rv" style="--ic:${s.c}"><b></b><h3>${esc(s.t)}</h3><p>${esc(s.p)}</p><code>${esc(s.code)}</code></div>`).join('');
const words=STACK.flatMap(g=>g.s);document.getElementById('marq').innerHTML=[...words,...words].map(w=>`<span>${esc(w)}</span>`).join('');
document.getElementById('yr').textContent=new Date().getFullYear();

const roles=D.roles;
const typed=document.getElementById('typed');
if(!reduce){let ri=0,ci=roles[0].length,del=true;const tick=()=>{const w=roles[ri];if(del){ci--;if(ci<=0){del=false;ri=(ri+1)%roles.length}}else{ci++;if(ci>=roles[ri].length){del=true;typed.textContent=roles[ri];return setTimeout(tick,1800)}}typed.textContent=roles[ri].slice(0,Math.max(ci,0));setTimeout(tick,del?40:75)};setTimeout(tick,2600)}

let pulse=()=>{};const caseImgs={};let party=false,hold=false;
let AC=null,master=null,noiseG=null,soundOn=false;
const initAudio=()=>{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=0;master.connect(AC.destination);
 const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;lp.connect(master);
 [55,82.4,110,164.8].forEach((f,i)=>{const o=AC.createOscillator();o.type=i%2?'sawtooth':'triangle';o.frequency.value=f;o.detune.value=(i-1.5)*7;const g=AC.createGain();g.gain.value=i%2?.02:.06;o.connect(g);g.connect(lp);o.start()});
 const lfo=AC.createOscillator();lfo.frequency.value=.07;const lg=AC.createGain();lg.gain.value=400;lfo.connect(lg);lg.connect(lp.frequency);lfo.start();
 const buf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const ns=AC.createBufferSource();ns.buffer=buf;ns.loop=true;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=900;bp.Q.value=.7;noiseG=AC.createGain();noiseG.gain.value=0;ns.connect(bp);bp.connect(noiseG);noiseG.connect(master);ns.start()};
const blip=(f=880,v=.07)=>{if(!soundOn||!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.5,t+.08);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(g);g.connect(master);o.start(t);o.stop(t+.22)};
const setWarp=v=>{if(soundOn&&noiseG)noiseG.gain.setTargetAtTime(Math.min(.4,v*.32),AC.currentTime,.08)};
const sndBtn=document.getElementById('sndBtn');
const toggleSound=()=>{try{if(!AC)initAudio();soundOn=!soundOn;AC.resume();master.gain.setTargetAtTime(soundOn?.55:0,AC.currentTime,.4);sndBtn.setAttribute('aria-pressed',soundOn);if(soundOn)blip(990)}catch(e){}};
sndBtn.addEventListener('click',toggleSound);
document.addEventListener('pointerover',e=>{const t=e.target.closest('.btn,nav a,.tbtn,.svc,.hud');if(t&&!t.contains(e.relatedTarget))blip(620,.04)});

const ACH=[['liftoff','Lift-off','Scroll past the hero'],['explorer','Explorer','Visit every project'],['curious','Curious mind','Open a case study'],['boom','Big bang','Click or hold the cards'],['warp','Warp speed','Scroll really fast'],['hacker','Hacker','Open the terminal'],['root','Root access','Run sudo hire-me in the terminal'],['konami','Old school','↑ ↑ ↓ ↓ ← → ← → B A']];
const got=new Set();try{JSON.parse(localStorage.getItem('ach')||'[]').forEach(x=>got.add(x))}catch(e){}
const hud=document.getElementById('hud'),achP=document.getElementById('achPanel'),toasts=document.getElementById('toasts');
const renderAch=()=>{document.getElementById('hudN').textContent=got.size;document.getElementById('achList').innerHTML=ACH.map(([id,t,d])=>`<li class="${got.has(id)?'got':''}"><i></i><span>${esc(t)}<small>${esc(id==='konami'&&!got.has(id)?'A secret from 1986…':d)}</small></span></li>`).join('')};
const toast=(head,body)=>{const t=document.createElement('div');t.className='toast';t.innerHTML=`<small>${esc(head)}</small>${esc(body)}`;toasts.appendChild(t);setTimeout(()=>t.remove(),3800)};
const ach=id=>{if(got.has(id))return;got.add(id);try{localStorage.setItem('ach',JSON.stringify([...got]))}catch(e){}renderAch();const a=ACH.find(x=>x[0]===id);toast('Achievement unlocked',a[1]);hud.classList.remove('pop');void hud.offsetWidth;hud.classList.add('pop');blip(1320,.09);setTimeout(()=>blip(1760,.07),120);
 if(got.size===ACH.length)setTimeout(()=>{toast('All 8 secrets found','Okay, you should probably hire me.');pulse()},1200)};
renderAch();
hud.addEventListener('click',()=>{achP.hidden=!achP.hidden;hud.setAttribute('aria-expanded',!achP.hidden)});
addEventListener('scroll',()=>{if(scrollY>innerHeight*.6)ach('liftoff')},{passive:true});
const seen=new Set();const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){seen.add(e.target.id);if(seen.size===P.length)ach('explorer')}}),{threshold:.5});
const KON=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];let kb=[];
addEventListener('keydown',e=>{kb.push(e.key.length===1?e.key.toLowerCase():e.key);kb=kb.slice(-10);if(kb.join()===KON.join()){party=!party;ach('konami');toast(party?'Party mode':'Party over',party?'The universe is now in technicolor.':'Back to normal.');pulse();kb=[]}});
const GL='!<>-_/[]{}=+*^?#ABCDEFXYZ0123456789';
const scramble=el=>{if(reduce||!el||el.dataset.s)return;el.dataset.s=1;const txt=el.textContent;let f=0;const tot=34;
 const step=()=>{f++;el.textContent=txt.split('').map((ch,i)=>{if(ch===' ')return ' ';const rv=i/txt.length*tot*.7;return f>rv+5?ch:GL[Math.floor(Math.random()*GL.length)]}).join('');if(f<tot+6)requestAnimationFrame(step);else el.textContent=txt};step()};
const rvo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');scramble(e.target.querySelector('h2'));rvo.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>rvo.observe(el));

const links=[...document.querySelectorAll('#menu a')];
const navo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id.startsWith('p-')?'work':e.target.id;links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id))}}),{rootMargin:'-45% 0px -45% 0px'});
document.querySelectorAll('main section').forEach(s=>navo.observe(s));document.querySelectorAll('.proj').forEach(s=>so.observe(s));
document.querySelector('a[href="#work"]').addEventListener('click',e=>{e.preventDefault();document.getElementById('p-'+P[0].id).scrollIntoView({behavior:reduce?'auto':'smooth'})});
document.querySelectorAll('a.btn[href="#work"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.getElementById('p-'+P[0].id).scrollIntoView({behavior:reduce?'auto':'smooth'})}));

const form=document.getElementById('form'),sent=document.getElementById('sent');
form.addEventListener('submit',e=>{e.preventDefault();
 const n=document.getElementById('f-name').value.trim(),m=document.getElementById('f-email').value.trim(),t=document.getElementById('f-msg').value.trim();
 if(!n||!/^\S+@\S+\.\S+$/.test(m)||!t){sent.style.color='#ff9b85';sent.textContent='Please add your name, a valid email and a message.';return}
 sent.style.color='';sent.textContent='Thanks, '+n+'! This demo form doesn’t send yet; connect it to an email service to receive messages.';form.reset()});

const root=document.documentElement;let lastFocus=null;
const show=m=>{lastFocus=document.activeElement;m.hidden=false;root.style.overflow='hidden'};
const hide=m=>{m.hidden=true;if(document.getElementById('case').hidden&&document.getElementById('term').hidden)root.style.overflow='';lastFocus?.focus?.()};
const cs=document.getElementById('case');
const openCase=id=>{const p=P.find(x=>x.id===id);if(!p)return;document.getElementById('c-box').style.setProperty('--c',p.c);cs.querySelector('.mimg').style.setProperty('--c',p.c);
 const k=document.getElementById('c-kind');k.textContent=p.kind;k.style.setProperty('--kc',p.c);document.getElementById('c-title').textContent=p.name;document.getElementById('c-text').textContent=p.text;
 document.getElementById('c-pts').innerHTML=p.pts.map(x=>`<li>${esc(x)}</li>`).join('');document.getElementById('c-stack').innerHTML=p.stack.map(x=>`<span class="chip">${esc(x)}</span>`).join('');
 const img=document.getElementById('c-img');img.alt=p.name+' interface preview';if(caseImgs[id]){img.src=caseImgs[id];img.parentElement.hidden=false}else img.parentElement.hidden=true;
 show(cs);document.getElementById('c-close').focus();pulse();ach('curious');blip(520)};
document.querySelectorAll('.open').forEach(b=>b.addEventListener('click',()=>openCase(b.dataset.id)));
document.getElementById('c-close').addEventListener('click',()=>hide(cs));
cs.addEventListener('click',e=>{if(e.target===cs)hide(cs)});
document.getElementById('c-hire').addEventListener('click',()=>{hide(cs)});

const term=document.getElementById('term'),tout=document.getElementById('t-out'),tin=document.getElementById('t-in');let greeted=false;const hist=[];let hi=0;
const out=(t,c)=>{const d=document.createElement('div');if(c)d.className=c;d.textContent=t;tout.appendChild(d);tout.scrollTop=tout.scrollHeight};
const openTerm=()=>{show(term);ach('hacker');if(!greeted){greeted=true;out('Welcome to '+D.handle+' terminal v1.0','c');out("Type 'help' to see what I can do.\n")}setTimeout(()=>tin.focus(),50)};
const go=id=>{hide(term);setTimeout(()=>document.getElementById(id).scrollIntoView({behavior:reduce?'auto':'smooth'}),80)};
const CMDS={
 help:()=>out('Commands:\n  whoami        who is this?\n  projects      list my work\n  education     my diploma\n  experience    my work history\n  open <name>   open a case study (e.g. open sourcebot)\n  skills        my stack\n  contact       how to reach me\n  hire          jump to the contact form\n  sudo hire-me  you know you want to\n  achievements  secrets you found\n  sound · hint · date · clear · exit','k'),
 whoami:()=>out(D.name+', '+D.role.toLowerCase()+'.\n'+D.education.diploma+', '+D.education.institute+'.\nReact, Next.js, Node.js, MongoDB. Open to short-term and long-term projects.'),
 projects:()=>{P.forEach(p=>out('  '+p.name.padEnd(13)+p.kind,'c'));out("\nType 'open <name>' to see one.")},
 ls:()=>CMDS.projects(),
 skills:()=>STACK.forEach(g=>out(g.t.padEnd(10)+g.s.join(', '))),
 education:()=>{out(D.education.diploma+' ('+D.education.short+')\n'+D.education.institute+(D.education.years?' · '+D.education.years:''));go('education')},
 experience:()=>{(D.experience||[]).forEach(x=>out(x.role+' @ '+x.company+' ('+x.short+') · '+x.duration));go('experience')},
 contact:()=>{out('email   '+D.email);out('where   '+D.location);out("Type 'hire' to jump to the form.")},
 hire:()=>go('contact'),
 date:()=>out(new Date().toString()),
 achievements:()=>ACH.forEach(([id,t])=>out((got.has(id)?'[x] ':'[ ] ')+t,got.has(id)?'c':'')),
 hint:()=>out('Some secrets need keys. Old consoles knew the code. Fast scrolling helps too.','k'),
 sound:()=>{toggleSound();out('Sound '+(soundOn?'on':'off'))},
 clear:()=>{tout.textContent=''},
 exit:()=>hide(term)
};
const run=raw=>{const v=raw.trim();if(!v)return;out('❯ '+v,'u');hist.push(v);hi=hist.length;const [c,...a]=v.split(/\s+/);const cmd=c.toLowerCase();
 if(cmd==='open'){const q=a.join(' ').toLowerCase().replace(/\s/g,'');const p=P.find(x=>x.id===q||x.name.toLowerCase().replace(/\s/g,'')===q);if(p){hide(term);openCase(p.id)}else out('No project called "'+a.join(' ')+"\". Try 'projects'.",'e');return}
 if(cmd==='sudo'){if(/hire/.test(a.join(' '))){out('[sudo] password for client: ********');setTimeout(()=>out('Access granted. Deploying developer…','c'),500);setTimeout(()=>{pulse();ach('root');go('contact')},1400)}else out('Nice try. Only "sudo hire-me" works here.','e');return}
 if(CMDS[cmd])CMDS[cmd]();else out('command not found: '+c+". Type 'help'.",'e')};
document.getElementById('t-form').addEventListener('submit',e=>{e.preventDefault();run(tin.value);tin.value=''});
tin.addEventListener('keydown',e=>{if(e.key==='ArrowUp'&&hi>0){hi--;tin.value=hist[hi];e.preventDefault()}if(e.key==='ArrowDown'){hi=Math.min(hist.length,hi+1);tin.value=hist[hi]||'';e.preventDefault()}});
document.getElementById('termBtn').addEventListener('click',openTerm);
document.getElementById('t-close').addEventListener('click',()=>hide(term));
term.addEventListener('click',e=>{if(e.target===term)hide(term)});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!achP.hidden){achP.hidden=true;hud.setAttribute('aria-expanded','false')}if(!term.hidden)hide(term);else if(!cs.hidden)hide(cs);return}
 const typing=e.target.closest('input,textarea,select');if(!typing&&(e.key==='`'||e.key==='~')){e.preventDefault();term.hidden?openTerm():hide(term)}});

const cur=document.getElementById('cur'),ring=document.getElementById('ring');
const mouse={x:innerWidth/2,y:innerHeight/2,nx:0,ny:0,energy:0};let rx=mouse.x,ry=mouse.y;
addEventListener('pointermove',e=>{const dx=e.clientX-mouse.x,dy=e.clientY-mouse.y;mouse.energy=Math.min(1,mouse.energy+Math.hypot(dx,dy)/400);mouse.x=e.clientX;mouse.y=e.clientY;mouse.nx=e.clientX/innerWidth*2-1;mouse.ny=-(e.clientY/innerHeight*2-1);
 if(fine){cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;ring.classList.toggle('big',!!e.target.closest('a,button,input,textarea,select,.svc,.panel'))}});
if(fine&&!reduce){for(const b of document.querySelectorAll('.mag')){b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('pointerleave',()=>{b.style.transform=''})}}

const bar=document.getElementById('bar');
const loader=document.getElementById('loader'),boot=document.getElementById('boot');const bl=(t,c)=>{const sp=document.createElement('span');if(c)sp.className=c;sp.textContent=t;boot.append('\n',sp)};const tl=performance.now();
const done=()=>loader.classList.add('done');setTimeout(done,9000);
const LIBS=['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/shaders/CopyShader.js',
 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/shaders/LuminosityHighPassShader.js',
 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/EffectComposer.js',
 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/RenderPass.js',
 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/ShaderPass.js',
 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/UnrealBloomPass.js'];
const load=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});
(async()=>{
 const NAMES=['three.js r128','CopyShader','LuminosityHighPass','EffectComposer','RenderPass','ShaderPass','UnrealBloomPass'];
 for(let i=0;i<LIBS.length;i++){try{await load(LIBS[i]);bl(`  ✓ ${NAMES[i]}  (${i+1}/${LIBS.length})`,'ok')}catch(e){bl('  ✗ '+NAMES[i]);if(i===0){done();return}break}}
 bl('  compiling shaders…');
 try{await document.fonts.ready}catch(e){}
 try{start()}catch(e){console.warn('3D unavailable',e)}
 bl(`  ✓ ready in ${Math.round(performance.now()-tl)}ms`,'ok');setTimeout(done,450);
})();

function start(){
 const T=THREE,canvas=document.getElementById('gl');
 const mobile=innerWidth<800;
 const renderer=new T.WebGLRenderer({canvas,antialias:!mobile,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.5:2));
 renderer.setClearColor(0x07080c,1);
 const scene=new T.Scene();scene.fog=new T.FogExp2(0x07080c,.018);
 const cam=new T.PerspectiveCamera(50,1,.1,400);
 scene.add(new T.AmbientLight(0x8890a0,.6));
 const key=new T.PointLight(0xffb59a,2,60);key.position.set(6,6,8);scene.add(key);
 let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;

 const NOISE=`vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
 float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
 vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
 vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
 vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;
 const coreMat=(c1,c2,c3,amp)=>new T.ShaderMaterial({uniforms:{uT:{value:0},uE:{value:0},uA:{value:amp},c1:{value:new T.Color(c1)},c2:{value:new T.Color(c2)},c3:{value:new T.Color(c3)}},
  vertexShader:NOISE+`uniform float uT;uniform float uE;uniform float uA;varying vec3 vN;varying vec3 vV;varying float vD;
  void main(){float d=snoise(position*.55+uT*.22)*uA*(1.+uE*1.4)+snoise(position*1.6+uT*.5)*.09;vec3 p=position+normal*d;vD=d;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;varying vec3 vN;varying vec3 vV;varying float vD;
  void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.2);vec3 col=mix(c1,c2,smoothstep(-.35,.4,vD));col=col*(.2+.4*smoothstep(-.2,.5,vD))+c3*f*.65;gl_FragColor=vec4(col,1.);}`});

 const core=new T.Group();scene.add(core);
 // hero object: floating glass UI cards showing what gets built (code, dashboard, chatbot, booking)
 const cards=new T.Group();cards.scale.setScalar(1.12);cards.position.x=0;core.add(cards);
 const rrect=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
 const MONO='"JetBrains Mono", monospace',SANS='Inter, sans-serif';
 const UI=[],V3=(x,y,z)=>new T.Vector3(x,y,z);
 const card=(w,h,pos,col,title,draw)=>{const PX=220,cv=document.createElement('canvas');cv.width=Math.round(w*PX);cv.height=Math.round(h*PX);const x=cv.getContext('2d'),tex=new T.CanvasTexture(cv);
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false}));m.position.copy(pos);cards.add(m);
  const W=cv.width,H=cv.height,c={m,x,tex,W,H,col,base:pos.clone(),ph:UI.length*1.7,last:''};
  c.paint=(t)=>{const key=draw(null,W,H,t,c);if(key===c.last)return;c.last=key;x.clearRect(0,0,W,H);
   rrect(x,3,3,W-6,H-6,26);x.fillStyle='rgba(13,16,24,.82)';x.fill();const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,255,255,.08)');x.lineWidth=3;x.strokeStyle=g;x.stroke();
   x.fillStyle=col;x.beginPath();x.arc(30,32,7,0,7);x.fill();x.font='600 25px '+MONO;x.fillStyle='#c9c5be';x.textBaseline='middle';x.fillText(title,48,33);
   x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=2;x.beginPath();x.moveTo(18,60);x.lineTo(W-18,60);x.stroke();
   draw(x,W,H,t,c);tex.needsUpdate=true};
  UI.push(c);return c};
 // 1. code card: types out the project snippets
 const KWS=/(\b(?:const|let|await|return|new|import|from|export|async|function)\b|'[^']*'?|"[^"]*"?)/;
 const SNIPS=(P.length?P:[{snippet:['app.ts','const app = createApp();']}]).map(p=>p.snippet);
 let snI=0,snC=reduce?SNIPS[0][1].length:0,snT=0,snWait=0;
 const codeCard=card(3.5,2.05,V3(-.7,.6,.6),'#ff5a36','',(x,W,H,t,c)=>{const [file,code]=SNIPS[snI],txt=code.slice(0,snC),blink=Math.floor(t*2.2)%2;
  if(!x)return snI+'|'+snC+'|'+blink;
  x.font='500 24px '+MONO;x.fillStyle='#e6e1d8';x.fillText(file,W-x.measureText(file).width-24,33);
  const fs=Math.min(40,Math.floor((W-90)/(Math.max(...code.split('\n').map(l=>l.length))*.61)));x.font='600 '+fs+'px '+MONO;x.textBaseline='alphabetic';let cx=70,cy=90+fs;
  txt.split('\n').forEach((ln,li)=>{const y=90+fs+li*fs*1.55;x.fillStyle='#4b5263';x.fillText(String(li+1),26,y);let px=70;
   (ln.trim().startsWith('//')?[ln]:ln.split(KWS).filter(Boolean)).forEach(tk=>{x.fillStyle=ln.trim().startsWith('//')?'#6b7280':/^(const|let|await|return|new|import|from|export|async|function)$/.test(tk)?'#c792ea':/^['"]/.test(tk)?'#5fd3a5':'#e6e1d8';x.fillText(tk,px,y);px+=x.measureText(tk).width});cx=px;cy=y});
  if(blink){x.fillStyle='#ff5a36';x.fillRect(cx+4,cy-fs*.85,fs*.45,fs*1.05)}});
 // 2. dashboard card: live bar chart
 const chartCard=card(2.5,1.6,V3(1.6,1.75,-.7),'#79c2ff','dashboard',(x,W,H,t)=>{const f=Math.floor(t*12);if(!x)return f;
  x.font='800 46px Syne, '+SANS;x.fillStyle='#f2eee8';x.textBaseline='alphabetic';x.fillText('+24%',26,128);x.font='600 24px '+MONO;x.fillStyle='#5fd3a5';x.fillText('this week',30,162);
  const n=7,bw=(W-80)/n;for(let i=0;i<n;i++){const v=.35+.5*(.5+.5*Math.sin(f/12*1.3+i*.9))*(.6+i*.06),bh=v*(H-210);const bx=40+i*bw,by=H-30-bh;
   const g=x.createLinearGradient(0,by,0,H-30);g.addColorStop(0,'#79c2ff');g.addColorStop(1,'rgba(121,194,255,.15)');x.fillStyle=g;rrect(x,bx+6,by,bw-12,bh,8);x.fill()}});
 // 3. chatbot card: question, typing dots, grounded answer
 const chatCard=card(2.55,1.45,V3(1.75,-.9,.9),'#5fd3a5','ai-chatbot',(x,W,H,t)=>{const ph=(t%7)/7,stage=ph<.12?0:ph<.42?1:2,dot=Math.floor(t*4)%3;if(!x)return stage+'|'+dot;
  x.font='600 26px '+SANS;x.textBaseline='middle';
  const q='Do you film in Lahore?',qw=x.measureText(q).width+36;x.fillStyle='#2a3142';rrect(x,W-qw-22,78,qw,56,18);x.fill();x.fillStyle='#f2eee8';x.fillText(q,W-qw-4,106);
  if(stage===1){x.fillStyle='rgba(95,211,165,.18)';rrect(x,22,150,110,50,18);x.fill();for(let i=0;i<3;i++){x.fillStyle=i===dot?'#5fd3a5':'rgba(95,211,165,.4)';x.beginPath();x.arc(52+i*25,175,7,0,7);x.fill()}}
  if(stage===2){const a='Yes! 6 operators in Lahore.',aw=x.measureText(a).width+36;x.fillStyle='rgba(95,211,165,.18)';rrect(x,22,150,aw,50,18);x.fill();x.fillStyle='#d9fbe9';x.fillText(a,40,176);
   x.font='500 20px '+MONO;x.fillStyle='#8b93a3';x.fillText('source: /operators/lahore',26,240)}});
 // 4. booking card: confirmed with a pulsing check
 const bookCard=card(2.35,1.15,V3(-1.2,-1.8,1.1),'#ffc857','booking',(x,W,H,t)=>{const pz=Math.floor(t*10)%20;if(!x)return pz;
  const r=30+Math.sin(pz/20*6.283)*3;x.fillStyle='rgba(255,200,87,.18)';x.beginPath();x.arc(62,148,r+10,0,7);x.fill();x.fillStyle='#ffc857';x.beginPath();x.arc(62,148,28,0,7);x.fill();
  x.strokeStyle='#0d1018';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(49,148);x.lineTo(58,158);x.lineTo(76,138);x.stroke();
  x.textBaseline='alphabetic';x.font='700 34px '+SANS;x.fillStyle='#f2eee8';x.fillText('Booking confirmed',112,140);x.font='500 22px '+MONO;x.fillStyle='#a9a6a0';x.fillText('Drone crew · Sat 6:00 PM',112,176)});
 const tickCards=(dt,t)=>{snT+=dt;const code=SNIPS[snI][1];
  if(snC<code.length){if(snT>.05){snT=0;snC++}}else{snWait+=dt;if(snWait>2.4){snWait=0;snC=0;snI=(snI+1)%SNIPS.length}}
  UI.forEach(c=>c.paint(t))};
 UI.forEach(c=>c.paint(0));
 const LP0=new T.Color(0xffffff);let lpE=0;

 const GN=mobile?5000:11000,gg=new T.BufferGeometry(),gp=new Float32Array(GN*3),gc=new Float32Array(GN*3);
 const pal=[new T.Color(0xff5a36),new T.Color(0xffc857),new T.Color(0x79c2ff),new T.Color(0xffffff)];
 for(let i=0;i<GN;i++){let x,y,z;
  if(i<GN*.45){const r=4.5+rnd()**1.6*14,arm=(i%3)*2.094,a=arm+r*.38+(rnd()-.5)*.6;x=Math.cos(a)*r;z=Math.sin(a)*r;y=(rnd()-.5)*(1.6-r*.04);}
  else{const a=rnd()*6.283,r=10+rnd()*45;x=Math.cos(a)*r;y=Math.sin(a)*r*.7;z=20-rnd()*240;}
  gp.set([x,y,z],i*3);const c=pal[Math.floor(rnd()*4)].clone().lerp(new T.Color(0xffffff),rnd()*.5);gc.set([c.r,c.g,c.b],i*3)}
 gg.setAttribute('position',new T.BufferAttribute(gp,3));gg.setAttribute('color',new T.BufferAttribute(gc,3));
 const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
 const split=Math.floor(GN*.45);
 const g1=new T.BufferGeometry();g1.setAttribute('position',new T.BufferAttribute(gp.slice(0,split*3),3));g1.setAttribute('color',new T.BufferAttribute(gc.slice(0,split*3),3));
 const gmat=new T.ShaderMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uM:{value:new T.Vector3(99,99,99)},uS:{value:400},uT:{value:0},uMix:{value:reduce?0:1},uC:{value:new T.Vector3()},uK:{value:1}},
  vertexShader:`attribute vec3 aT;uniform vec3 uM;uniform float uS;uniform float uT;uniform float uMix;uniform vec3 uC;uniform float uK;varying vec3 vC;void main(){vec3 p=position;vec3 d=p-uM;float l=length(d);float f=max(0.,3.2-l)*(1.-uMix);p+=normalize(d+vec3(.0001))*f*1.2;p.y+=sin(uT*.9+position.x*.7)*.1;vec4 mv=modelViewMatrix*vec4(p,1.);float rn=fract(sin(dot(aT.xy,vec2(12.9898,78.233)))*43758.5453);vec3 tp=uC+aT*uK+vec3(sin(uT*2.+aT.y*3.)*.03,cos(uT*1.7+aT.x*2.)*.03,0.);vec4 mt=viewMatrix*vec4(tp,1.);float st=clamp(uMix*1.6-rn*.6,0.,1.);st=st*st*(3.-2.*st);mv=mix(mv,mt,st);gl_PointSize=uS*.1/-mv.z*(1.+f*.5+st*.5);vC=mix(color*(1.+f*.8),vec3(1.,.6,.4)*1.3+color*.5,st);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`varying vec3 vC;void main(){float r=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,r);gl_FragColor=vec4(vC*a,a);}`});
 const tc=document.createElement('canvas');tc.width=600;tc.height=300;const tcx=tc.getContext('2d');tcx.fillStyle='#fff';tcx.font='800 240px Syne, Inter, sans-serif';tcx.textAlign='center';tcx.textBaseline='middle';
 const ini=(document.getElementById('name').textContent.trim().split(/\s+/).map(w=>w[0]).join('').slice(0,3)||'DEV').toUpperCase();tcx.fillText(ini,300,165);
 const td=tcx.getImageData(0,0,600,300).data,tpts=[];for(let yy=0;yy<300;yy+=2)for(let xx=0;xx<600;xx+=2)if(td[(yy*600+xx)*4+3]>128)tpts.push([(xx-300)/44,-(yy-150)/44]);
 const at=new Float32Array(split*3);for(let i=0;i<split;i++){const q=tpts[Math.floor(rnd()*tpts.length)]||[0,0];at.set([q[0]+(rnd()-.5)*.06,q[1]+(rnd()-.5)*.06,(rnd()-.5)*.4+2.8],i*3)}
 g1.setAttribute('aT',new T.BufferAttribute(at,3));
 const galaxy=new T.Points(g1,gmat);galaxy.rotation.x=.35;core.add(galaxy);
 const g2=new T.BufferGeometry();g2.setAttribute('position',new T.BufferAttribute(gp.slice(split*3),3));g2.setAttribute('color',new T.BufferAttribute(gc.slice(split*3),3));
 const stars=new T.Points(g2,new T.PointsMaterial({size:.14,map:dot,vertexColors:true,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending}));scene.add(stars);
 const SN=GN-split,sp=new Float32Array(SN*6),sc=new Float32Array(SN*6),se=new Float32Array(SN*2);
 for(let i=0;i<SN;i++){const o=(split+i)*3;for(let e=0;e<2;e++){sp.set([gp[o],gp[o+1],gp[o+2]],(i*2+e)*3);sc.set([gc[o],gc[o+1],gc[o+2]],(i*2+e)*3);se[i*2+e]=e}}
 const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));sg.setAttribute('color',new T.BufferAttribute(sc,3));sg.setAttribute('aE',new T.BufferAttribute(se,1));
 const smat=new T.ShaderMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uV:{value:0}},
  vertexShader:`attribute float aE;uniform float uV;varying vec3 vC;varying float vA;void main(){vec3 p=position;p.z+=aE*uV*12.;vC=color;vA=(1.-aE*.9)*min(1.,uV*2.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  fragmentShader:`varying vec3 vC;varying float vA;void main(){gl_FragColor=vec4(vC*vA,vA);}`});
 const streaks=new T.LineSegments(sg,smat);streaks.frustumCulled=false;scene.add(streaks);
 const shock=new T.Mesh(new T.TorusGeometry(2.6,.05,8,160),new T.MeshBasicMaterial({color:0xffc857,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));shock.userData.t=1;core.add(shock);
 let boom=0;pulse=()=>{boom=2.6;shock.userData.t=0};

 const label=(text,color,w=512)=>{const c=document.createElement('canvas');c.width=w;c.height=128;const x=c.getContext('2d');x.font='700 64px Syne, Inter, sans-serif';const tw=x.measureText(text).width;
  x.fillStyle='rgba(10,12,18,.75)';x.strokeStyle=color;x.lineWidth=4;const bw=Math.min(w-8,tw+70);rr(x,(w-bw)/2,14,bw,100,50);x.fill();x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,66);
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(2.4,.6,1);return s};
 function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}

 const SYS=new T.Vector3(0,0,-45);const sys=new T.Group();sys.position.copy(SYS);scene.add(sys);
 const sun=new T.Mesh(new T.IcosahedronGeometry(1.1,mobile?16:28),coreMat(0x79c2ff,0x5fd3a5,0xffffff,.3));sys.add(sun);
 const rings=STACK.map((g,gi)=>{const grp=new T.Group();grp.rotation.set(.35+gi*.22,0,gi*.5-.6);const r=2.4+gi*1.05;
  grp.add(new T.Mesh(new T.TorusGeometry(r,.014,6,180),new T.MeshBasicMaterial({color:g.c,transparent:true,opacity:.7})));
  const spin=new T.Group();grp.add(spin);
  g.s.forEach((t,k)=>{const a=k/g.s.length*6.283+gi;const pl=new T.Mesh(new T.SphereGeometry(.1,16,16),new T.MeshBasicMaterial({color:g.c}));pl.position.set(Math.cos(a)*r,Math.sin(a)*r,0);spin.add(pl);
   const l=label(t,g.c);l.position.set(Math.cos(a)*r,Math.sin(a)*r+.48,0);spin.add(l)});
  sys.add(grp);return {grp,spin,speed:(.12-gi*.02)*(gi%2?-1:1)}});

 const drawUI=(p,i)=>{const c=document.createElement('canvas');c.width=1280;c.height=800;const x=c.getContext('2d');
  x.fillStyle='#0f1218';x.fillRect(0,0,1280,800);x.fillStyle='#181c24';x.fillRect(0,0,1280,64);
  ['#ff5f57','#febc2e','#28c840'].forEach((cl,k)=>{x.fillStyle=cl;x.beginPath();x.arc(36+k*30,32,9,0,7);x.fill()});
  x.fillStyle='#232834';rr(x,200,14,880,36,18);x.fill();x.fillStyle='#8a90a0';x.font='500 20px Inter, sans-serif';x.fillText(p.name.toLowerCase().replace(/\s/g,'')+'.app',230,39);
  x.fillStyle=p.c;x.font='800 44px Syne, sans-serif';x.fillText(p.name,60,140);x.fillStyle='#9aa0ad';x.font='500 22px Inter, sans-serif';x.fillText(p.kind,60,178);
  const card=(a,b,w,h,fill)=>{x.fillStyle=fill||'#1a1f29';rr(x,a,b,w,h,18);x.fill()};
  const line=(a,b,w,cl)=>{x.fillStyle=cl||'#2c3340';rr(x,a,b,w,14,7);x.fill()};
  if(i===0){card(60,215,700,420,'#1d1410');const gr=x.createLinearGradient(60,215,760,635);gr.addColorStop(0,'#ff5a36');gr.addColorStop(1,'#401a3a');x.fillStyle=gr;rr(x,60,215,700,420,18);x.fill();
   x.fillStyle='rgba(255,255,255,.92)';x.beginPath();x.moveTo(380,370);x.lineTo(380,480);x.lineTo(470,425);x.closePath();x.fill();
   x.fillStyle='#fff';x.font='700 30px Inter, sans-serif';x.fillText('Barat · DJI Air 3',90,600);
   for(let k=0;k<3;k++){card(800,215+k*145,420,125);x.fillStyle=['#ff5a36','#ffc857','#79c2ff'][k];rr(x,820,235+k*145,85,85,14);x.fill();line(925,245+k*145,240,'#3a4252');line(925,280+k*145,170);x.fillStyle='#25d366';rr(x,925,305+k*145,130,24,12);x.fill()}
   x.fillStyle='#25d366';rr(x,60,670,330,70,35);x.fill();x.fillStyle='#062b14';x.font='700 26px Inter, sans-serif';x.fillText('Chat on WhatsApp',100,714)}
  if(i===1){card(60,215,1160,80);x.fillStyle='#79c2ff';x.font='500 26px Inter, sans-serif';x.fillText('https://',90,264);line(200,247,520,'#3a4252');x.fillStyle='#79c2ff';rr(x,980,230,220,50,25);x.fill();x.fillStyle='#08121c';x.font='700 22px Inter, sans-serif';x.fillText('Scrape site',1030,262);
   ['Content','Gaps','Contacts'].forEach((t,k)=>{card(60,320+k*130,520,110);x.fillStyle='#fff';x.font='700 24px Inter, sans-serif';x.fillText(t,90,365+k*130);x.fillStyle='#2c3340';rr(x,90,385+k*130,450,16,8);x.fill();x.fillStyle=['#79c2ff','#ff5a36','#5fd3a5'][k];rr(x,90,385+k*130,[400,220,320][k],16,8);x.fill()});
   card(610,320,610,370);[[640,350,360,'#2c3340'],[800,440,390,'#79c2ff'],[640,530,420,'#2c3340'],[860,620,330,'#79c2ff']].forEach(([a,b,w,cl])=>{x.fillStyle=cl;rr(x,a,b,w,64,22);x.fill()})}
  if(i===2){[['Inside now','12'],['Today','48'],['This week','310']].forEach(([t,v],k)=>{card(60+k*390,215,360,130);x.fillStyle='#9aa0ad';x.font='500 22px Inter, sans-serif';x.fillText(t,90+k*390,258);x.fillStyle='#5fd3a5';x.font='800 52px Syne, sans-serif';x.fillText(v,90+k*390,318)});
   for(let k=0;k<5;k++){card(60,370+k*82,1160,68);x.fillStyle='#2c3340';x.beginPath();x.arc(105,404+k*82,20,0,7);x.fill();line(145,397+k*82,260,'#3a4252');line(470,397+k*82,200);line(730,397+k*82,140);const inn=k%3!==2;x.fillStyle=inn?'#5fd3a5':'#ff5a36';rr(x,1040,387+k*82,140,34,17);x.fill();x.fillStyle='#07140f';x.font='700 19px Inter, sans-serif';x.fillText(inn?'Checked in':'Checked out',1052,410+k*82)}}
  if(i===3){['General','Facilities','Contact'].forEach((t,k)=>{const on=k===1;x.fillStyle=k<=1?'#ffc857':'#2c3340';x.beginPath();x.arc(130+k*380,250,26,0,7);x.fill();x.fillStyle=k<=1?'#1a1406':'#9aa0ad';x.font='800 24px Inter, sans-serif';x.fillText(String(k+1),122+k*380,259);x.fillStyle=on?'#fff':'#9aa0ad';x.font='600 24px Inter, sans-serif';x.fillText(t,170+k*380,259);if(k<2){x.fillStyle=k<1?'#ffc857':'#2c3340';x.fillRect(320+k*380,248,140,4)}});
   card(60,310,1160,400);for(let k=0;k<4;k++){const a=100+(k%2)*560,b=350+Math.floor(k/2)*150;x.fillStyle='#9aa0ad';x.font='500 22px Inter, sans-serif';x.fillText(['Campus name','Total rooms','Labs','Hostel capacity'][k],a,b+10);x.strokeStyle='#3a4252';x.lineWidth=2;rr(x,a,b+28,500,64,14);x.stroke();line(a+24,b+53,[240,120,90,160][k],'#3a4252')}
   x.fillStyle='#ffc857';rr(x,960,630,220,56,28);x.fill();x.fillStyle='#1a1406';x.font='700 22px Inter, sans-serif';x.fillText('Next step',1015,665)}
  const t=new T.CanvasTexture(c);t.anisotropy=8;return t};

 const screens=P.map((p,i)=>{const g=new T.Group();const side=i%2?1:-1;g.position.set(side*1.6,(i%2?.4:-.3),-85-i*28);g.userData.base=g.position.clone();g.userData.ry=-side*.22;
  const glow=new T.Mesh(new T.PlaneGeometry(7.4,4.9),new T.MeshBasicMaterial({color:p.c,transparent:true,opacity:.22,blending:T.AdditiveBlending,depthWrite:false}));glow.position.z=-.2;g.add(glow);
  const frame=new T.Mesh(new T.BoxGeometry(6.8,4.4,.18),new T.MeshStandardMaterial({color:0x1b1f27,metalness:.7,roughness:.35}));g.add(frame);
  const scr=new T.Mesh(new T.PlaneGeometry(6.5,4.06),new T.MeshBasicMaterial({map:(()=>{const tx=drawUI(p,i);try{caseImgs[p.id]=tx.image.toDataURL('image/jpeg',.88)}catch(e){}return tx})(),color:0xb8b8b8}));scr.position.z=.1;scr.userData.p=p;g.add(scr);
  const edge=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(6.84,4.44,.2)),new T.LineBasicMaterial({color:p.c}));g.add(edge);
  const cube=new T.Mesh(new T.OctahedronGeometry(.45),new T.MeshStandardMaterial({color:p.c,emissive:p.c,emissiveIntensity:.6,metalness:.3,roughness:.3}));cube.position.set(3.7*-side,2.6,.6);g.add(cube);g.userData.cube=cube;
  scene.add(g);return g});

 const PORTAL=new T.Vector3(0,0,-230);const portal=new T.Group();portal.position.copy(PORTAL);scene.add(portal);
 [[6,.09,0xff5a36],[6.6,.03,0xffc857],[7.4,.02,0x79c2ff]].forEach(([r,t,c],k)=>{const m=new T.Mesh(new T.TorusGeometry(r,t,12,240),new T.MeshBasicMaterial({color:c}));m.userData.s=(k%2?-1:1)*(.2+k*.1);portal.add(m)});
 const vn=1400,vg=new T.BufferGeometry(),vp=new Float32Array(vn*3);for(let i=0;i<vn;i++){const a=rnd()*6.283,r=1+rnd()*5.6;vp.set([Math.cos(a)*r,Math.sin(a)*r,-rnd()*30],i*3)}
 vg.setAttribute('position',new T.BufferAttribute(vp,3));const vortex=new T.Points(vg,new T.PointsMaterial({size:.12,map:dot,color:0xffb08a,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));portal.add(vortex);

 const SNIP=['</>','{ }','=>','( )','[ ]','&&','npm run dev','git push','async','await','const','200 OK','useState()','db.find()','SELECT *','res.json()','import React','JWT','<div>','</div>','npm i','() => {}','.map()','git commit','?.','===','export default','POST /api','next build','console.log()'];
 const SC=['#ff5a36','#79c2ff','#5fd3a5','#ffc857','#c792ea','#89ddff'];
 const codeSprite=(t,col)=>{const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.font='700 52px "JetBrains Mono", monospace';x.textAlign='center';x.textBaseline='middle';x.shadowColor=col;x.shadowBlur=18;x.fillStyle=col;x.fillText(t,256,50);
  const m=new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:.6,depthWrite:false,blending:T.AdditiveBlending});const sp=new T.Sprite(m);const w=Math.min(512,x.measureText(t).width+60)/512;sp.scale.set(4*w*2.2,.75,1);return sp};
 const glyphs=[];for(let i=0;i<46;i++){const sp=codeSprite(SNIP[i%SNIP.length],SC[i%SC.length]);const a=rnd()*6.283,r=7+rnd()*9;const z=14-i/46*250+(rnd()-.5)*6;sp.position.set(Math.cos(a)*r,Math.sin(a)*r*.65,z);sp.userData={b:sp.position.clone(),ph:rnd()*6.28};const k=.6+rnd()*.7;sp.scale.multiplyScalar(k);scene.add(sp);glyphs.push(sp)}
 let composer=null,bloom=null,fx=null;
 if(T.EffectComposer&&T.UnrealBloomPass){try{composer=new T.EffectComposer(renderer);composer.addPass(new T.RenderPass(scene,cam));bloom=new T.UnrealBloomPass(new T.Vector2(256,256),.75,.5,.32);composer.addPass(bloom);
  if(T.ShaderPass){fx=new T.ShaderPass({uniforms:{tDiffuse:{value:null},uA:{value:0},uT:{value:0}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform sampler2D tDiffuse;uniform float uA;uniform float uT;varying vec2 vUv;void main(){vec2 d=vUv-.5;float a=.002+uA*.022;vec3 c=vec3(texture2D(tDiffuse,vUv+d*a).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-d*a).b);float g=fract(sin(dot(vUv*(uT+1.),vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.04;c*=smoothstep(1.05,.3,length(d)*1.15);gl_FragColor=vec4(c,1.);}`});composer.addPass(fx)}
  }catch(e){composer=null}}

 let stops=[],baseFov=50,coreS=1;const V=(x,y,z)=>new T.Vector3(x,y,z);
 const build=()=>{const W=innerWidth,H=innerHeight,wide=W>=800,off=wide?1:0,maxS=Math.max(1,document.documentElement.scrollHeight-H);
  renderer.setSize(W,H,false);canvas.style.height=H+'px';cam.aspect=W/H;baseFov=wide?50:62;cam.fov=baseFov;gmat.uniforms.uS.value=H*.5*renderer.getPixelRatio();cam.updateProjectionMatrix();
  if(composer){composer.setSize(W,H);bloom.resolution.set(W,H)}
  core.position.set(wide?4.4:0,wide?.1:2.9,0);coreS=wide?.88:.58;
  const yOf=id=>Math.min(maxS,document.getElementById(id).offsetTop);
  const s=[{y:0,pos:V(0,0,11),tgt:V(0,0,0)}];
  s.push({y:yOf('about'),tgt:V(SYS.x-5*off,SYS.y-(wide?0:2.6),SYS.z),pos:V(SYS.x-5*off+2.5,SYS.y+2.5,SYS.z+(wide?17:17))});
  {const ab=document.getElementById('about'),l=s[s.length-1];const ye=Math.min(maxS,ab.offsetTop+Math.max(0,ab.offsetHeight-H*1.05));if(ye>l.y+10)s.push({y:ye,tgt:l.tgt.clone(),pos:l.pos.clone()})}
  screens.forEach((g,i)=>{const b=g.userData.base;const t=V(b.x-3.4*off,b.y-(wide?0:1.6),b.z);s.push({y:yOf('p-'+P[i].id),tgt:t,pos:V(t.x+(wide?.6:0),t.y+.3,t.z+(wide?8.5:9.5))})});
  s.push({y:yOf('process'),tgt:V(wide?-6:0,26,-175),pos:V(wide?-2:0,16,-128)});
  s.push({y:yOf('services'),tgt:V(wide?-4:0,34,-215),pos:V(wide?-1:0,20,-168)});
  s.push({y:yOf('contact'),tgt:PORTAL.clone().add(V(wide?-4:0,wide?0:-3,0)),pos:PORTAL.clone().add(V(wide?-2:0,wide?0:-1,16))});
  stops=s};
 build();const ro=new ResizeObserver(build);ro.observe(document.body);addEventListener('resize',build);

 const sm=t=>t*t*(3-2*t);const cp=V(0,0,11),ct=V(0,0,0),tp=V(),tt=V();
 const sample=y=>{let i=0;while(i<stops.length-2&&y>=stops[i+1].y)i++;const a=stops[i],b=stops[i+1];const t=sm(Math.max(0,Math.min(1,(y-a.y)/Math.max(1,b.y-a.y))));tp.copy(a.pos).lerp(b.pos,t);tt.copy(a.tgt).lerp(b.tgt,t)};

 const ray=new T.Raycaster(),mv=new T.Vector2(),hits=screens.map(g=>g.children[2]);let hover=null;
 addEventListener('pointermove',e=>{if(e.target.closest('a,button,input,textarea,select,.panel,form,.svc,nav')){hover=null;return}mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mv,cam);const h=ray.intersectObjects(hits)[0];hover=h?h.object.userData.p:null;document.body.style.cursor=hover?'pointer':''});
 const plane=new T.Plane(new T.Vector3(0,0,1),0),hitP=new T.Vector3(),gm=new T.Vector2();
 addEventListener('pointermove',e=>{if(scrollY>innerHeight*1.2)return;gm.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(gm,cam);if(ray.ray.intersectPlane(plane,hitP)){galaxy.worldToLocal(hitP);gmat.uniforms.uM.value.copy(hitP)}});
 let holdTimer=0;
 canvas.style.touchAction='pan-y';
 addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input,textarea,select,form,.modal,nav,.panel,.svc,.hud,.achp'))return;gm.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(gm,cam);if(ray.intersectObject(cards,true).length){holdTimer=setTimeout(()=>{hold=true;blip(330,.08)},220)}});
 addEventListener('pointerup',()=>{clearTimeout(holdTimer);if(hold){hold=false;pulse();ach('boom');blip(220,.12)}});
 addEventListener('click',e=>{if(e.target.closest('a,button,input,textarea,select,form,.modal,nav,.hud,.achp'))return;if(hover){openCase(hover.id);return}
  gm.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(gm,cam);if(ray.intersectObject(cards,true).length){pulse();ach('boom');blip(260,.1)}});

 let last=performance.now(),time=0,intro=reduce?1:0,lastY=scrollY,vel=0;cp.set(0,3,34);ct.set(0,0,0);
 const t0=performance.now();const loop=now=>{requestAnimationFrame(loop);const el=(now-t0)/1000;const dt=Math.min(.05,(now-last)/1000);last=now;time+=reduce?dt*.15:dt;
  const y=scrollY,maxS=Math.max(1,document.documentElement.scrollHeight-innerHeight);bar.style.transform=`scaleX(${y/maxS})`;
  sample(y);intro=Math.min(1,intro+dt/2.6);const k=reduce?1:(intro<1?.025+intro*.05:.075);cp.lerp(tp,k);ct.lerp(tt,k);
  const gr=reduce?1:Math.min(1,Math.max(0,(el-3.1)/1.3)),iv=gr-1,bo=gr<1?1+2.2*iv**3+1.2*iv**2:1;if(gr>0&&gr<.05)pulse();core.scale.setScalar(coreS*Math.max(.001,bo));
  const vy=Math.abs(y-lastY)/Math.max(dt,.001);lastY=y;vel+=((reduce?0:Math.min(1.4,vy/2600))-vel)*.12;
  if(vel>1.05)ach('warp');setWarp(vel);
  const mt=hold||(!reduce&&el<3.3)?1:0;const um=gmat.uniforms.uMix;um.value+=(mt-um.value)*(mt>um.value?.07:.03);const wd=core.position.x>0;gmat.uniforms.uC.value.copy(core.position);if(wd)gmat.uniforms.uC.value.x+=1.3;gmat.uniforms.uK.value=coreS*(wd?.7:1);
  UI.forEach((c,i)=>{if(party)c.m.material.color.setHSL((time*.12+i*.25)%1,.9,.7);else c.m.material.color.lerp(LP0,.05)})
  smat.uniforms.uV.value=vel+(intro<1?(1-intro)*1.2:0);if(fx){fx.uniforms.uA.value=vel+(1-intro)*.8;fx.uniforms.uT.value=time%10}
  const nf=baseFov+vel*10;if(Math.abs(cam.fov-nf)>.01){cam.fov=nf;cam.updateProjectionMatrix()}
  boom*=.95;if(shock.userData.t<1){shock.userData.t=Math.min(1,shock.userData.t+dt*.8);const st=1+shock.userData.t*3.5;shock.scale.set(st,st,st);shock.material.opacity=1-shock.userData.t}
  cam.position.set(cp.x+mouse.nx*.6,cp.y+mouse.ny*.4,cp.z);cam.lookAt(ct);
  mouse.energy*=.94;
  lpE+=((mouse.energy+boom)-lpE)*.08;
  cards.rotation.y=-.32+Math.sin(time*.3)*.08+mouse.nx*.14;cards.rotation.x=mouse.ny*.08;
  UI.forEach((c,i)=>{const sp=1+Math.min(.35,lpE*.08);c.m.position.set(c.base.x*sp,c.base.y*sp+Math.sin(time*.9+c.ph)*.12,c.base.z+Math.sin(time*.6+c.ph)*.15+(i===0?0:lpE*.05))});
  tickCards(dt,time);
  galaxy.rotation.y=time*.05;gmat.uniforms.uT.value=time;
  sun.material.uniforms.uT.value=time*1.3;rings.forEach(r=>{r.spin.rotation.z+=dt*r.speed*(reduce?.1:1)});sys.rotation.y=Math.sin(time*.2)*.25;
  screens.forEach((g,i)=>{const b=g.userData.base,on=hover&&hover===P[i];g.position.y=b.y+Math.sin(time*.8+i)*.15;
   g.rotation.y+=((g.userData.ry+mouse.nx*.12+(on?.06:0))-g.rotation.y)*.06;g.rotation.x+=((-mouse.ny*.08)-g.rotation.x)*.06;
   const s=on?1.04:1;g.scale.lerp(V(s,s,s),.1);g.userData.cube.rotation.set(time,time*1.3,0)});
  glyphs.forEach(g=>{const b=g.userData.b;g.position.y=b.y+Math.sin(time*.6+g.userData.ph)*.35;g.position.x=b.x+Math.cos(time*.4+g.userData.ph)*.25;g.material.opacity=.35+.25*Math.sin(time+g.userData.ph)});
  portal.children.forEach(m=>{if(m.userData.s)m.rotation.z+=dt*m.userData.s});vortex.rotation.z-=dt*.4;
  if(composer)composer.render();else renderer.render(scene,cam)};
 requestAnimationFrame(loop);
}

const stLn=document.getElementById('stLn'),stClock=document.getElementById('stClock');
addEventListener('scroll',()=>{const mx=Math.max(1,document.documentElement.scrollHeight-innerHeight);stLn.textContent=`Ln ${Math.round(scrollY/22)+1}, ${Math.round(scrollY/mx*100)}%`},{passive:true});
const clk=()=>{try{stClock.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit'}).format(new Date())+' PKT'}catch(e){}};clk();setInterval(clk,30000);
const pal=document.getElementById('pal'),pin=document.getElementById('p-in'),plist=document.getElementById('p-list');let psel=0,pitems=[];
const jump=id=>()=>document.getElementById(id).scrollIntoView({behavior:reduce?'auto':'smooth'});
const PCMD=[
 {t:'Go to: About',k:'section',a:jump('about')},{t:'Go to: Education',k:'section',a:jump('education')},{t:'Go to: Experience',k:'section',a:jump('experience')},{t:'Go to: Projects',k:'section',a:jump('p-'+P[0].id)},{t:'Go to: Process',k:'section',a:jump('process')},{t:'Go to: Services',k:'section',a:jump('services')},{t:'Go to: Contact',k:'section',a:jump('contact')},
 ...P.map(p=>({t:'Open case study: '+p.name,k:'project',a:()=>openCase(p.id)})),
 {t:'Open terminal',k:'`',a:()=>openTerm()},{t:'Toggle sound',k:'audio',a:()=>toggleSound()},
 {t:'Copy email address',k:'clipboard',a:()=>{const em=document.querySelector('.mail').textContent;navigator.clipboard?.writeText(em).then(()=>toast('Copied',em)).catch(()=>toast('Email',em))}},
 {t:'Show secrets found',k:'secrets',a:()=>{achP.hidden=false;hud.setAttribute('aria-expanded','true')}},
 {t:'Back to top',k:'Home',a:jump('top')}];
const hl=(t,q)=>{if(!q)return esc(t);const i=t.toLowerCase().indexOf(q);return i<0?esc(t):esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+q.length))+'</mark>'+esc(t.slice(i+q.length))};
const fuzzy=(t,q)=>{t=t.toLowerCase();let j=0;for(const ch of t){if(ch===q[j])j++;if(j===q.length)return true}return !q.length};
const prender=()=>{const q=pin.value.trim().toLowerCase();pitems=PCMD.filter(c=>fuzzy(c.t,q));psel=Math.min(psel,Math.max(0,pitems.length-1));
 plist.innerHTML=pitems.length?pitems.map((c,i)=>`<li role="option" data-i="${i}" class="${i===psel?'sel':''}" aria-selected="${i===psel}">${hl(c.t,q)}<span>${esc(c.k)}</span></li>`).join(''):'<li class="none">No matching command</li>';
 plist.querySelector('.sel')?.scrollIntoView({block:'nearest'})};
const openPal=()=>{lastFocus=document.activeElement;pal.hidden=false;pin.value='';psel=0;prender();pin.focus();blip(760,.05)};
const closePal=()=>{pal.hidden=true};
const runP=i=>{const c=pitems[i];if(!c)return;closePal();setTimeout(c.a,60)};
pin.addEventListener('input',()=>{psel=0;prender()});
pin.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){psel=Math.min(pitems.length-1,psel+1);prender();e.preventDefault()}else if(e.key==='ArrowUp'){psel=Math.max(0,psel-1);prender();e.preventDefault()}else if(e.key==='Enter'){runP(psel);e.preventDefault()}else if(e.key==='Escape'){closePal();e.stopPropagation()}});
plist.addEventListener('click',e=>{const li=e.target.closest('li[data-i]');if(li)runP(+li.dataset.i)});
pal.addEventListener('click',e=>{if(e.target===pal)closePal()});
document.getElementById('palBtn').addEventListener('click',openPal);
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.hidden?openPal():closePal()}});
CMDS.palette=()=>{hide(term);openPal()};

const pcmd=document.getElementById('pcmd');{const w='whoami';if(reduce)pcmd.textContent=w;else{let i=0;const ty=()=>{pcmd.textContent=w.slice(0,++i);if(i<w.length)setTimeout(ty,90)};setTimeout(ty,500)}}
const gut=document.getElementById('gutter'),cl=document.getElementById('curline'),mm=document.getElementById('minimap'),mvp=document.getElementById('mmvp');
const MC={top:'#ff5a36',about:'#79c2ff',process:'#ffc857',services:'#79c2ff',contact:'#5fd3a5'};
const layoutDev=()=>{const H=document.documentElement.scrollHeight;gut.style.height=H+'px';gut.textContent=Array.from({length:Math.ceil(H/28)},(_,i)=>i+1).join('\n');
 mm.querySelectorAll('.blk').forEach(b=>b.remove());const mh=mm.clientHeight||1;
 document.querySelectorAll('main>section,.proj').forEach(sec=>{const b=document.createElement('div');b.className='blk';b.style.top=(sec.offsetTop/H*mh)+'px';b.style.height=Math.max(6,sec.offsetHeight/H*mh-4)+'px';b.style.setProperty('--mc',MC[sec.id]||getComputedStyle(sec).getPropertyValue('--c')||'#888');mm.appendChild(b)});syncMM()};
const syncMM=()=>{const H=document.documentElement.scrollHeight,mh=mm.clientHeight;mvp.style.top=(scrollY/H*mh)+'px';mvp.style.height=Math.max(10,innerHeight/H*mh)+'px'};
addEventListener('scroll',syncMM,{passive:true});addEventListener('resize',()=>setTimeout(layoutDev,100));addEventListener('load',layoutDev);setTimeout(layoutDev,1500);layoutDev();
let mmDrag=false;const mmGo=e=>{const r=mm.getBoundingClientRect(),H=document.documentElement.scrollHeight;scrollTo({top:(e.clientY-r.top)/r.height*H-innerHeight/2,behavior:mmDrag?'auto':(reduce?'auto':'smooth')})};
mm.addEventListener('pointerdown',e=>{mmDrag=false;mmGo(e);const mv=ev=>{mmDrag=true;mmGo(ev)};const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)});
addEventListener('pointermove',e=>{const y=e.clientY+scrollY;cl.style.top=(Math.floor((y-6)/28)*28+6)+'px'},{passive:true});
console.log('%c<'+D.brand+' />','font:800 28px monospace;color:#ff5a36;text-shadow:0 0 12px #ff5a36');
console.log('%cHey, fellow developer 👋  Reading the source? Good taste.\nType hire() here, or press ` on the page for the terminal.','font:14px monospace;color:#79c2ff');
window.hire=()=>{document.getElementById('contact').scrollIntoView({behavior:'smooth'});return "Let's talk. Scrolling you to the contact form…"};
Object.assign(CMDS,{
 'npm':a=>{out('> '+D.handle+'@1.0.0 build\n> next build\n');(f=>f())(()=>out('  ✓ Compiled successfully\n  ✓ Linting and checking validity of types\n  ✓ Generating static pages (5/5)\n\nRoute            Size\n○ /about         1.2 kB\n○ /work          4.8 kB\n○ /contact       0.9 kB\n\nBuild complete. Ready to ship your project next.','c'))},
 'git':()=>GIT.forEach(g=>out(`* ${g.h} ${g.t}: ${g.m}`,'k')),
 'cat':()=>FILES.ts.forEach(l=>{const d=document.createElement('div');d.innerHTML=l||' ';out(d.textContent)}),
 'vim':()=>out('You are now in vim. Just kidding. Type :q to... oh wait, that never works. Try "exit".','e'),
 'rm':()=>out('rm: permission denied. Nice try though.','e')});
CMDS.help=(o=>()=>{o();out('  npm run build · git log · cat about.ts · ls -la','k')})(CMDS.help);

let raf=0;const follow=()=>{rx+=(mouse.x-rx)*.18;ry+=(mouse.y-ry)*.18;ring.style.transform=`translate(${rx}px,${ry}px)`;raf=requestAnimationFrame(follow)};if(fine)follow();
}
