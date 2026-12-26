(()=>{
const KEY='AIzaSyCaMb5KuD2ZTQvS54AZdWwYXr0GTdQJAS4',DB='https://infinitrun-617dc-default-rtdb.firebaseio.com',OFF=14;
let tk,es,sala,eu,J={},ativo=false,correndo=false,fimDe=false,prox2,envio=0,atk=0,visto=0,rodada=0,ult=0,quando=0,rival,pistas,seed;
const el=(h,css)=>{const d=document.createElement('div');d.innerHTML=h;d.style.cssText=css;document.body.append(d);return d};
let modo='solo',emp=0,recebido=0,pcd2=0,xa=0,vr=0;
const INFO={solo:['🏁','SOLO','Corrida sem fim, polícia e recordes','#ff9a1f','#c2410c'],corrida:['⚡','CORRIDA ONLINE','Pistas lado a lado, quem vai mais longe','#22d3ee','#1d4ed8'],duelo:['💥','DUELO ONLINE','Mesma pista: empurre e derrube o rival','#f43f5e','#7e22ce']};
const css=document.createElement('style');css.textContent=`
.tl{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px;padding:24px;color:#fff;font-family:system-ui,sans-serif;text-align:center;background:radial-gradient(120% 70% at 50% 0,#1e3a8acc,#050816f5 70%);backdrop-filter:blur(6px);animation:surge .45s ease-out}
.tl h2{margin:0;font:italic 900 40px/1 system-ui;letter-spacing:1px;text-shadow:0 0 24px #38bdf8}.tl small{letter-spacing:8px;color:#fbbf24;font-weight:800}
.card{width:100%;max-width:360px;display:flex;align-items:center;gap:16px;text-align:left;padding:20px;border:1px solid #fff4;border-radius:22px;color:#fff;background:linear-gradient(120deg,var(--a),var(--b));box-shadow:0 10px 30px -8px var(--a),inset 0 1px #fff6;transform:skewX(-3deg);animation:entra .5s both;transition:transform .12s}
.card:active,.pill:active{transform:scale(.96)}.card i{font-size:38px;font-style:normal}.card b{display:block;font:italic 900 21px system-ui}.card span{font-size:13px;opacity:.85}
.pill{width:100%;max-width:300px;padding:15px;border-radius:40px;border:1px solid #fff5;background:#ffffff14;color:#fff;font:800 17px system-ui}.pill.pri{background:linear-gradient(90deg,#f59e0b,#ef4444);border:0;box-shadow:0 0 26px #f59e0b88}
#vcod{letter-spacing:10px;text-align:center}.cod{font:900 58px system-ui;letter-spacing:10px;color:#fbbf24;text-shadow:0 0 30px #f59e0b}
#menu .painel,#fim .painel,#menu>div:last-child{border-radius:26px!important;box-shadow:0 -8px 40px #0ea5e955,inset 0 1px #fff3;backdrop-filter:blur(10px)}
#btn,#denovo{background:linear-gradient(90deg,#f59e0b,#ef4444)!important;color:#fff!important;box-shadow:0 0 28px #f59e0b77;border-radius:40px!important}
#volta{position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);left:12px;z-index:12;padding:10px 16px;border-radius:30px;border:1px solid #fff5;background:#0009;color:#fff;font-weight:800}
#inv{position:fixed;right:5%;bottom:150px;width:92px;height:92px;border-radius:50%;border:3px solid #fff8;background:radial-gradient(#fb7185,#9f1239);color:#fff;font:900 14px system-ui;box-shadow:0 0 30px #f43f5e;z-index:12;display:none}
@keyframes surge{from{opacity:0;transform:scale(1.05)}}@keyframes entra{from{opacity:0;transform:translateX(-60px) skewX(-3deg)}}`;document.head.append(css);
const home=el('<small>INFINIT RUN</small><h2>CORRIDA<br>SEM FIM</h2>'+Object.entries(INFO).map(([k,v],n)=>`<button class="card" data-m="${k}" style="--a:${v[3]};--b:${v[4]};animation-delay:${n*.1}s"><i>${v[0]}</i><div><b>${v[1]}</b><span>${v[2]}</span></div></button>`).join(''),'');home.className='tl';
const tela=el('<small>SALA ONLINE</small><h2 id="vtit"></h2><div id="vmsg"></div><button class="pill pri" id="vcriar">CRIAR SALA</button><input class="pill" id="vcod" inputmode="numeric" maxlength="5" placeholder="CÓDIGO"><button class="pill" id="ventrar">ENTRAR</button><button class="pill" id="vsair">‹ VOLTAR</button>','display:none');tela.className='tl';
const volta=document.createElement('button');volta.id='volta';volta.textContent='‹ Modos';$('menu').append(volta);volta.onclick=()=>home.style.display='flex';
const placar=el('','position:fixed;top:17%;left:0;right:0;z-index:21;color:#fff;font:900 18px system-ui;text-align:center;text-shadow:0 2px 6px #000;pointer-events:none');
const inv=document.createElement('button');inv.id='inv';inv.textContent='💥 EMPURRAR';document.body.append(inv);
home.querySelectorAll('.card').forEach(c=>c.onclick=()=>{modo=c.dataset.m;home.style.display='none';$('btn').dataset.m=modo});
const correr=$('btn').onclick;$('btn').onclick=e=>{if(modo=='solo')return correr(e);if(!livreC(carroN))return aviso('Escolha um carro liberado');tela.style.display='flex';$('vtit').textContent=INFO[modo][1];msg(INFO[modo][2])};
const msg=t=>$('vmsg').textContent=t;
$('vsair').onclick=()=>{if(sala)location.reload();else tela.style.display='none'};
async function api(m,c,d){const r=await fetch(DB+'/salas/'+c+'.json?auth='+tk,{method:m,body:d&&JSON.stringify(d)});if(!r.ok)throw Error('banco '+r.status);return r.json()}
async function login(){const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"returnSecureToken":true}'});const j=await r.json();if(!j.idToken)throw Error(j.error?j.error.message:'login');tk=j.idToken}
function ouvir(){es=new EventSource(DB+'/salas/'+sala+'.json?auth='+tk);
 const f=(ev,junta)=>{const{path,data}=JSON.parse(ev.data),k=path.split('/').filter(Boolean);
  if(!k.length)J=junta?Object.assign(J,data):data||{};else{let o=J;for(const q of k.slice(0,-1))o=o[q]=o[q]||{};const u=k[k.length-1];o[u]=junta?Object.assign(o[u]||{},data):data}mudou()};
 es.addEventListener('put',e=>f(e));es.addEventListener('patch',e=>f(e,1))}
async function entrar(criar){try{msg('Conectando…');await login();
  if(criar){sala=String(10000+Math.random()*90000|0);eu=0;await api('PUT',sala,{modo,r:0,p0:{n:carroN}});$('vmsg').innerHTML='Passe o código ao rival<div class="cod">'+sala+'</div>Esperando…'}
  else{sala=$('vcod').value.trim();eu=1;if(!/^\d{5}$/.test(sala))return msg('Digite os 5 números');const s=await api('GET',sala);if(!s)return msg('Sala não encontrada');if(s.p1)return msg('Sala cheia');modo=s.modo;$('vtit').textContent=INFO[modo][1];await api('PATCH',sala,{p1:{n:carroN}});msg('Entrou! Preparando…')}
  $('vcriar').disabled=$('ventrar').disabled=true;ouvir()}catch(e){msg('Erro: '+e.message)}}
$('vcriar').onclick=()=>entrar(1);$('ventrar').onclick=()=>entrar(0);
const rv=()=>J['p'+(1-eu)];
let ocup=false;
function mudou(){
 if(!J.p0||!J.p1)return;
 if(eu==0){const q=(J.r||0)+1;if(!J.r||(J.p0.q==q&&J.p1.q==q)){J.r=q;J.seed=Math.random()*1e9|0;api('PATCH',sala,{r:q,seed:J.seed})}}
 if(J.r&&J.seed!==undefined&&J.r!==rodada){rodada=J.r;contagem()}
 if(fimDe)botoes();
 const r=rv();if(r&&r.t!==ult){ult=r.t;quando=performance.now()}}
function limpar(){correndo=false;fimDe=false;atk=visto=pcd2=0;on=false;if(rival){scene.remove(rival);rival=null}inv.style.display='none';placar.style.pointerEvents='none';placar.style.zIndex=21}
function contagem(){limpar();ativo=true;seed=J.seed;modo=J.modo;window.ONLINE=1;qualidade();tela.style.display=home.style.display=$('fim').style.display='none';let n=3;placar.textContent=INFO[modo][1]+' · '+n;const t=setInterval(()=>{if(--n)placar.textContent=INFO[modo][1]+' · '+n;else{clearInterval(t);comecar()}},800)}
function botoes(){const meu=J['p'+eu]||{},r=rv()||{},q=rodada+1;
 for(const m of['corrida','duelo'])$('vm-'+m).className='pill'+(J.modo==m?' pri':'');
 $('vrev').textContent=meu.q==q?'Esperando o rival…':r.q==q?'⚡ ACEITAR REVANCHE':'↻ REVANCHE'}
function acabar(res){fimDe=true;on=false;inv.style.display=$('e').style.display=$('d').style.display='none';placar.style.pointerEvents='auto';placar.style.zIndex=30;
 placar.innerHTML='<div style="font-size:30px;margin-bottom:12px">'+res+'</div><button class="pill" id="vm-corrida">⚡ Corrida</button><br><button class="pill" id="vm-duelo">💥 Duelo</button><br><button class="pill pri" id="vrev" style="margin:10px"></button><br><button class="pill" id="vsai">Sair da sala</button>';
 for(const m of['corrida','duelo'])$('vm-'+m).onclick=()=>{J.modo=m;botoes();api('PATCH',sala,{modo:m}).catch(()=>{})};
 $('vrev').onclick=()=>{J['p'+eu]=Object.assign(J['p'+eu]||{},{q:rodada+1});botoes();api('PATCH',sala+'/p'+eu,{q:rodada+1}).then(mudou).catch(()=>{})};
 $('vsai').onclick=()=>location.reload();botoes()}
function comecar(){iniciar();correndo=true;prox=proxSec=Infinity;prox2=90;vidas=reg=escudo=turbo=0;if(modo=='duelo'){vidas=2;carX=eu?4:-4;inv.style.display='block'}$('poder').style.display='none';
 const n=rv().n,v=V[n];rival=veiculo(v[7],v[8],v[9],(n>5&&n<14)||v[7]=='gt'?v[1]:null);if(modo=='corrida')rival.traverse(m=>{m.castShadow=false;if(m.material){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.45;m.material.depthWrite=false}});scene.add(rival);xa=carX;cam.updateProjectionMatrix();quando=performance.now()}
// gerador com semente: a mesma pista nos dois celulares
const sorte=k=>{const a=Math.sin(seed%100000+k*12.9898)*43758.5453;return a-Math.floor(a)};
function pista(){while(prox2<dist+220){const k=Math.round(prox2),l=[-4,0,4],a=sorte(k)*3|0,qt=modo=='corrida'&&sorte(k+1)<Math.min(.7,.2+prox2/4000)?2:1;
  for(let i=0;i<qt;i++){const x=l[(a+i)%3],m=['CementBarrier','gt'][sorte(k+2+i)*2|0],len=m=='CementBarrier'?3.3:4.6,giro=m=='CementBarrier'?0:Math.PI;
   add(veiculo(m,giro,len),prox2,x,'obst',1.6,2)}
  prox2+=vel(prox2)*Math.max(.55,1-prox2/9000)}}
window.VS=()=>{if(!correndo)return;let r=rv()||{};if(r.r!==rodada)r={};const agora=performance.now();
 pista();carX=clamp(carX,-6,6);$('fim').style.display='none';
 if(modo=='corrida'){
  const rs=r.m?r.d:(r.d||0)+(r.d?vel(r.d)*Math.min(.6,(agora-quando)/1000):0),rx=r.x||0,z=clamp(rs||dist,dist-7,dist+90);
  rival.position.set(px(z,rx),py(z),dist-z);
  if((r.a||0)>visto){visto=r.a;const s=dist+vel(dist)*1.7,x=[-4,0,4].sort(()=>Math.random()-.5).find(q=>temPassagem(s,q));if(on&&x!==undefined){cratera(s,x);aviso('💣 Ataque do rival!')}}
  if(on&&quases>=(atk+1)*3){atk++;aviso('⚔️ Ataque enviado!')}
 }else{
  // duelo: lado a lado; o contato empurra e a investida arremessa
  const antes=xa;xa+=((r.x??(eu?-4:4))-xa)*.25;rival.position.set(px(dist,xa),py(dist),0);rival.rotation.z=(antes-xa)*.25;rival.visible=!r.m;
  const d=carX-xa,lado=Math.sign(d)||(eu?1:-1);
  if(on&&!r.m&&Math.abs(d)<2.5){carX=clamp(xa+lado*2.5,-6,6);vx+=lado*2.5;tremor=Math.max(tremor,.15)}
  if((r.a||0)>visto){visto=r.a;if(on&&Math.abs(d)<6){vx+=lado*28;tremor=.6;fx('bate');aviso('💥 Você foi empurrado!')}}
  inv.disabled=agora<pcd2;inv.style.opacity=agora<pcd2?.4:1;
 }
 if(!ocup&&agora-envio>(modo=='duelo'?100:180)){envio=agora;ocup=true;api('PATCH',sala+'/p'+eu,{d:Math.round(dist),x:+carX.toFixed(1),m:on?0:1,a:atk,v:vidas,r:rodada,t:Date.now()}).catch(()=>{}).finally(()=>ocup=false)}
 if(!fimDe){const d=Math.round(dist),sumiu=!r.m&&agora-quando>8000;
  placar.textContent=modo=='duelo'?'VOCÊ '+(on?'❤️'.repeat(vidas+1):'💥')+'  ×  RIVAL '+(r.m?'💥':'❤️'.repeat((r.v??2)+1)):'Você '+d+' m  ×  Rival '+Math.round(r.d||0)+' m'+(r.m?' 💥':'')+(on?'':' — aguardando…');
  let res=null;if(sumiu)res='Rival desconectou';else if(modo=='duelo'){if(!on||r.m)res=!on&&r.m?'Empate':on?'🏆 VOCÊ VENCEU!':'Você perdeu'}else if(!on&&r.m)res=d>r.d?'🏆 VOCÊ VENCEU!':d<r.d?'Você perdeu':'Empate';else if(!on&&d<r.d)res='Você perdeu';else if(on&&r.m&&d>r.d)res='🏆 VOCÊ VENCEU!';
  if(res){api('PATCH',sala+'/p'+eu,{d,m:1,r:rodada,t:Date.now()}).catch(()=>{});acabar(res)}}};
inv.addEventListener('touchstart',e=>{e.preventDefault();const agora=performance.now();if(!on||agora<pcd2)return;pcd2=agora+3000;atk++;vx+=(Math.sign(xa-carX)||1)*22;fx('pulo')});
const pz0=pz;pz=v=>{if(!ativo)pz0(v)};
})();
