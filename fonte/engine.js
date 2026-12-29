/* ===== MOTOR DE REGRAS (roda no aparelho do anfitrião) ===== */
const rnd=n=>Math.floor(Math.random()*n);
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const MAXP=8,META=10,MAO=5;
// visual do personagem: quantas opções há em cada item (pele, cabelo, cor, chapéu, roupa, olhos, boca, detalhe)
const AV=[10,9,10,10,10,6,6,6];
const avaOk=a=>typeof a==='string'&&/^x[0-9a-f]{8}$/.test(a)?a:(Number(a)||0)&7;
const avaSorte=()=>'x'+AV.map((n,i)=>i===7&&rnd(2)?0:rnd(n)).map(n=>n.toString(16)).join('');
class Regra extends Error{}
const no=m=>{throw new Regra(m)};
const G={
 novo(code){return{code,phase:'lobby',players:[],log:[],n:0,doors:[],trs:[],dd:[],td:[],turn:0,round:1,cb:null,win:null,sino:0}},
 say(S,x,k='',c=null){S.log.push({n:++S.n,x,k,c});if(S.log.length>50)S.log.shift()},
 P:(S,id)=>S.players.find(p=>p.id===id),
 cur:S=>S.players[S.turn],
 addPlayer(S,o){if(S.phase!=='lobby')no('A partida já começou.');if(S.players.length>=MAXP)no('A sala está cheia.');
  let n=(o.name||'Sem Nome').trim().slice(0,16)||'Sem Nome',b=n,i=2;while(S.players.some(p=>p.name===n))n=b.slice(0,13)+' '+i++;
  const p={id:o.id,name:n,ava:avaOk(o.ava),bot:!!o.bot,fame:1,hand:[],gear:[],ori:null,ofi:null,sol:0,bust:false,u:{}};S.players.push(p);G.say(S,n+' entrou na sala.');return p},
 start(S){if(S.players.length<2)no('Precisa de pelo menos 2 pessoas (ou bots).');
  const mk=(t)=>{const o=[];for(const k in D)if(D[k].deck===t)for(let i=0;i<(D[k].q||1);i++)o.push(k+'#'+i);
   if(S.players.length>5)for(const k in D)if(D[k].deck===t&&(!D[k].q||D[k].t==='mon'))o.push(k+'#x');return shuf(o)};
  S.doors=mk('P');S.trs=mk('E');S.dd=[];S.td=[];S.cb=null;S.win=null;S.round=1;S.sino=0;
  for(const p of S.players){Object.assign(p,{fame:1,hand:[],gear:[],ori:null,ofi:null,sol:0,bust:false,u:{}});G.deal(S,p,4)}
  S.turn=rnd(S.players.length);S.phase='prep';G.say(S,'O castelo faliu! '+G.cur(S).name+' abre a fila.','big')},
 deal(S,p,n){for(let i=0;i<n;i++){G.draw(S,p,'P');G.draw(S,p,'E')}},
 top(S,t){const[a,b]=t==='P'?['doors','dd']:['trs','td'];if(!S[a].length){S[a]=shuf(S[b]);S[b]=[]}return S[a].pop()||null},
 // alarme do castelo: cada porta sem monstro toca um sino. CHANCE = probabilidade de monstro com 0, 1 e 2 sinos.
 // Média de portas com monstro = 1 / (1 + (1-a) + (1-a)*(1-b)); com .25 e .37 dá 45%, com qualquer número de jogadores.
 CHANCE:[.25,.37,1],
 porta(S){const sn=S.sino||0,quer=Math.random()<G.CHANCE[sn],mon=c=>def(c).t==='mon';let c=G.top(S,'P');
  if(c&&mon(c)!==quer)for(const m of[S.doors,S.dd]){let i=m.length-1;while(i>=0&&mon(m[i])!==quer)i--;if(i>=0){[c,m[i]]=[m[i],c];break}}
  const veio=!!c&&mon(c);S.sino=veio?0:Math.min(2,sn+1);return{c,ch:veio&&sn>1}},
 draw(S,p,t){const c=G.top(S,t);if(c)p.hand.push(c);return c},
 toss(S,c){(def(c).deck==='P'?S.dd:S.td).push(c)},
 take(p,c){const i=p.hand.indexOf(c);if(i<0)no('Essa carta não está na sua mão.');p.hand.splice(i,1)},
 // --- força
 can:(p,d)=>!d.o||p.ori===d.o||p.ofi===d.o||(p.ori&&def(p.ori).id===d.o)||(p.ofi&&def(p.ofi).id===d.o),
 is:(p,k)=>!!((p.ori&&def(p.ori).id===k)||(p.ofi&&def(p.ofi).id===k)),
 gearB(p){let s=0;for(const c of p.gear){const d=def(c);if(G.can(p,d))s+=(d.b||0)+(d.g&&G.is(p,'gig')?1:0)}return s},
 power:p=>p.fame+G.gearB(p)-(p.sol?4:0),
 fleeB(p){let s=G.is(p,'acro')?1:0;for(const c of p.gear){const d=def(c);if(d.fl&&G.can(p,d))s+=d.fl}return s},
 team:S=>[S.cb.main,S.cb.helper].filter(Boolean).map(i=>G.P(S,i)),
 monP(S,m){const d=def(m.c);let s=d.lv;for(const x of m.mods)s+=def(x).b;if(d.vs&&G.team(S).some(p=>G.is(p,d.vs[0])))s+=d.vs[1];return Math.max(1,s)},
 monT:m=>Math.max(1,m.mods.reduce((a,x)=>a+def(x).xt,def(m.c).tr)),
 sum(S){const b=S.cb;return{us:G.team(S).reduce((a,p)=>a+G.power(p),b.pb),them:b.mons.reduce((a,m)=>a+G.monP(S,m),b.mb),tr:b.mons.reduce((a,m)=>a+G.monT(m),0),fm:b.mons.reduce((a,m)=>a+(def(m.c).fm||1),0)}},
 // --- fama
 fame(S,p,n,kill){const t=Math.max(1,Math.min(kill?META:Math.max(p.fame,META-1),p.fame+n));const df=t-p.fame;p.fame=t;if(t>=META){S.win=p.id;S.phase='over';S.cb=null;G.say(S,p.name+' chegou a 10 de Fama e arrematou o castelo!','win')}return df},
 // --- perdas
 loseGear(S,p,c){p.gear.splice(p.gear.indexOf(c),1);G.toss(S,c);return def(c).n},
 fx(S,p,list){const out=[];for(const f of list){
   if(['head','body','feet','hand'].includes(f)){const c=p.gear.filter(c=>def(c).s===f).sort((a,b)=>(def(a).b||0)-(def(b).b||0))[0];if(c)out.push(G.loseGear(S,p,c))}
   else if(f==='best'){const c=[...p.gear].sort((a,b)=>(def(b).b||0)-(def(a).b||0))[0];if(c)out.push(G.loseGear(S,p,c))}
   else if(f==='gear'){while(p.gear.length)out.push(G.loseGear(S,p,p.gear[0]))}
   else if(f==='card'){if(p.hand.length){G.toss(S,p.hand.splice(rnd(p.hand.length),1)[0]);out.push('1 carta')}}
   else if(f==='hand0'){if(p.hand.length)out.push('a mão inteira');p.hand.splice(0).forEach(c=>G.toss(S,c))}
   else if(f==='fame'){if(G.fame(S,p,-1))out.push('1 de Fama')}
   else if(f==='min'){const m=Math.min(...S.players.map(q=>q.fame));if(p.fame>m){out.push((p.fame-m)+' de Fama');p.fame=m}}
   else if(f==='ori'||f==='ofi'){if(p[f]){out.push(def(p[f]).n);G.toss(S,p[f]);p[f]=null}}
   else if(f==='sol'){p.sol=1;out.push('o fôlego (-4 na próxima briga)')}
   else if(f==='bust'){const all=shuf([...p.gear,...p.hand]);p.gear=[];p.hand=[];const i=S.players.indexOf(p);
     for(let k=1;k<S.players.length&&all.length;k++){const q=S.players[(i+k)%S.players.length];q.hand.push(all.pop())}
     all.forEach(c=>G.toss(S,c));p.bust=true;out.push('tudo. FALÊNCIA! Cada rival levou uma lembrancinha')}}
  return out},
 azar(S,p,c){const d=def(c);G.toss(S,c);const f=p.hand.find(x=>def(x).k==='figa');
  if(f){G.take(p,f);G.toss(S,f);return G.say(S,`${d.n} em ${p.name}, mas a Figa de Plástico quebrou no lugar.`,'big',c)}
  if(G.is(p,'fant')){const r=1+rnd(6);if(r>3)return G.say(S,`${d.n} atravessou ${p.name} (dado: ${r}).`,'big',c)}
  const o=G.fx(S,p,d.fx);G.say(S,`${d.n}! ${p.name} ${o.length?'perdeu '+o.join(' e ')+'.':'não tinha nada a perder.'}`,'big',c)},
 // --- briga
 fight(S,p,c){S.phase='combat';S.cb={mons:[{c,mods:[]}],main:p.id,helper:null,deal:0,offer:null,nope:[],pb:0,mb:0,used:[],pao:[],ready:null,fl:null};G.say(S,`${def(c).n} (nível ${def(c).lv}) encara ${p.name}!`,'big',c)},
 touch(S){if(S.cb)S.cb.ready=null},
 others:S=>S.players.filter(p=>p.id!==S.cb.main&&p.id!==S.cb.helper),
 clean(S){const b=S.cb;if(!b)return;b.mons.forEach(m=>{G.toss(S,m.c);m.mods.forEach(x=>G.toss(S,x))});b.used.forEach(u=>G.toss(S,u.c));G.team(S).forEach(p=>p.sol=0);S.cb=null},
 winFight(S){const b=S.cb,s=G.sum(S),p=G.P(S,b.main),h=b.helper&&G.P(S,b.helper);
  const nome=b.mons.map(m=>def(m.c).n).join(' e ');const hs=h?Math.min(b.deal,s.tr):0;G.clean(S);
  for(let i=0;i<s.tr-hs;i++)G.draw(S,p,'E');if(h){const x=hs+(G.is(h,'pomb')?1:0);for(let i=0;i<x;i++)G.draw(S,h,'E')}
  G.say(S,`${p.name}${h?' e '+h.name:''} venceu: ${nome}. +${s.fm} de Fama, ${s.tr} espólio${s.tr>1?'s':''}${h?` (${hs} para ${h.name})`:''}.`.replace(' venceu',h?' venceram':' venceu'),'big');
  S.phase='fim';G.fame(S,p,s.fm,true)},
 fleeStart(S){const b=S.cb;b.offer=null;b.ready=null;const q=[];for(const p of G.team(S))b.mons.forEach((m,i)=>q.push({p:p.id,m:i}));b.fl={q,st:'roll',roll:0};G.say(S,G.P(S,b.main).name+' resolveu correr!');G.fleeAuto(S)},
 fleeAuto(S){const f=S.cb&&S.cb.fl;if(!f)return;while(f.q.length){const{p,m}=f.q[0],pl=G.P(S,p),d=def(S.cb.mons[m].c);
   if(pl.bust){f.q.shift();continue}
   if(d.calm&&pl.fame<=d.calm){G.say(S,`${d.n} nem se deu ao trabalho de perseguir ${pl.name}.`);f.q.shift();continue}break}
  f.st='roll';f.roll=0;f.until=Date.now()+40000;if(!f.q.length){G.clean(S);S.phase='fim'}},
 fleeRoll(S){const f=S.cb.fl,{p,m}=f.q[0],pl=G.P(S,p),d=def(S.cb.mons[m].c),b=G.fleeB(pl)+(d.fl||0);
  let r=1+rnd(6),t='';if(r+b<5&&G.is(pl,'brejo')){t=`${r}, escorregou, `;r=1+rnd(6)}
  const ok=r+b>=5;f.roll=r;G.say(S,`${pl.name} rolou ${t}${r}${b?(b>0?' +':' ')+b:''}: ${ok?'escapou de':'não escapou de'} ${d.n}.`,'dado'+r);
  if(ok){f.q.shift();G.fleeAuto(S)}else{f.st='fail';f.until=Date.now()+40000}},
 fleeBad(S){const f=S.cb.fl,{p,m}=f.q.shift(),pl=G.P(S,p),d=def(S.cb.mons[m].c),o=G.fx(S,pl,d.fx);
  G.say(S,`${d.n} acabou com ${pl.name}. ${o.length?'Perdeu '+o.join(' e ')+'.':'Por sorte, não havia nada a perder.'}`,'big',S.cb.mons[m].c);G.fleeAuto(S)},
 next(S){S.turn=(S.turn+1)%S.players.length;if(!S.turn)S.round++;const p=G.cur(S);p.u={};if(p.bust){p.bust=false;G.deal(S,p,3);G.say(S,p.name+' voltou da falência com crédito novo.')}S.phase='prep';G.say(S,'Vez de '+p.name+'.','vez')},
 excess:p=>Math.max(0,p.hand.length-MAO),
 fighting:(S,p)=>!!S.cb&&(S.cb.main===p.id||S.cb.helper===p.id),
 value:(p,c)=>{const v=def(c).v||0;return G.is(p,'azul')?Math.round(v*1.5):v},
 // --- o que dá para fazer com uma carta (usado pela tela e pelos bots)
 opts(S,p,c){const d=def(c),o=[],my=G.cur(S)&&G.cur(S).id===p.id,b=S.cb,fl=b&&b.fl,A=(l,a)=>o.push({l,a:{k:'play',c,...a}});
  if(['lobby','over'].includes(S.phase))return o;const rest=S.players.filter(q=>q.id!==p.id);
  if(d.t==='item'&&!G.fighting(S,p)&&G.can(p,d))A('Equipar',{});
  if((d.t==='ori'||d.t==='ofi')&&!G.fighting(S,p))A(p[d.t]?'Trocar para esta':'Assumir',{});
  if(d.t==='uso'&&b&&!fl){A(`+${d.b} para ${G.team(S).map(q=>q.name).join(' e ')}`,{side:'us'});A(`+${d.b} para o monstro`,{side:'them'})}
  if(d.t==='mod'&&b&&!fl)b.mons.forEach((m,i)=>A(`Usar em ${def(m.c).n}`,{m:i}));
  if(d.t==='primo'&&b&&!fl&&b.mons.length<3)A('Chamar o primo',{});
  if(d.t==='azar'&&!fl)S.players.forEach(q=>q.id!==p.id&&A('Jogar em '+q.name,{to:q.id}));
  if(d.t==='fama'&&p.fame<META-1)A('Ganhar 1 de Fama',{});
  if(d.k==='bau')A('Abrir',{});
  if(d.k==='rouba')rest.forEach(q=>q.hand.length&&A('Roubar de '+q.name,{to:q.id}));
  if(d.k==='puxa'&&p.fame<META-1)rest.forEach(q=>q.fame>1&&A('Puxar o tapete de '+q.name,{to:q.id}));
  if(d.k==='recibo'&&b&&!fl&&b.main===p.id)b.mons.forEach((m,i)=>A('Quitar '+def(m.c).n,{m:i}));
  if(d.k==='escape'&&fl&&fl.q[0].p===p.id)A('Sair pelos fundos',{});
  if(d.k==='dado'&&fl&&fl.st==='fail'&&fl.q[0].p===p.id)A('Trocar o resultado',{});
  if(d.t==='mon'&&my&&S.phase==='busca')o.push({l:'Comprar briga com este',a:{k:'briga',c}});
  if(b&&!fl&&G.fighting(S,p)&&G.is(p,'pad')&&!b.pao.includes(p.id))o.push({l:'Pão dormido: descartar por +3',a:{k:'pao',c}});
  if(my&&!b&&G.is(p,'desp')&&!p.u.desp)o.push({l:'Segunda via: trocar esta carta',a:{k:'via',c}});
  return o},
 equip(S,p,c,troca){const d=def(c);G.take(p,c);const back=[];const out=x=>{p.gear.splice(p.gear.indexOf(x),1);back.push(x)};const inS=()=>p.gear.filter(x=>def(x).s===d.s);
  if(troca&&d.s!=='extra'&&d.s!=='hand')troca=null;if(d.s==='hand'){if(troca&&inS().includes(troca)&&inS().reduce((a,x)=>a+def(x).h,0)+d.h>2)out(troca);while(inS().reduce((a,x)=>a+def(x).h,0)+d.h>2)out(inS()[0])}else if(d.s==='extra'){if(troca&&inS().length>2&&inS().includes(troca))out(troca);while(inS().length>2)out(inS()[0])}else inS().forEach(out);
  const lim=G.is(p,'gig')?2:1;while(d.g&&p.gear.filter(x=>def(x).g).length>=lim)out(p.gear.find(x=>def(x).g));
  p.gear.push(c);p.hand.push(...back);G.say(S,`${p.name} equipou ${d.n}.`,'',c)},
 // --- ações
 act(S,id,a,now=Date.now()){const p=G.P(S,id);if(!p)no('Você não está nesta sala.');const my=G.cur(S)===p,b=S.cb;
  if(a.k==='msg'){const t=String(a.x||'').trim().slice(0,140);if(t)S.log.push({n:++S.n,x:t,k:'msg',w:p.name});if(S.log.length>50)S.log.shift();return}
  if(['lobby','over'].includes(S.phase))no('Agora não.');
  switch(a.k){
  case'play':{if(!p.hand.includes(a.c))no('Essa carta não está na sua mão.');const key=x=>[x.side,x.m,x.to].join();const ok=G.opts(S,p,a.c).find(o=>o.a.k==='play'&&key(o.a)===key(a));if(!ok)no('Essa carta não pode ser usada agora.');
   const d=def(a.c),q=a.to&&G.P(S,a.to);
   if(d.t==='item')return G.equip(S,p,a.c,a.troca);
   G.take(p,a.c);
   if(d.t==='ori'||d.t==='ofi'){if(p[d.t])G.toss(S,p[d.t]);p[d.t]=a.c;return G.say(S,`${p.name} agora é ${d.n}.`,'',a.c)}
   if(d.t==='uso'){b[a.side==='us'?'pb':'mb']+=d.b;b.used.push({c:a.c,side:a.side});G.touch(S);return G.say(S,`${p.name} usou ${d.n}: +${d.b} para ${a.side==='us'?'os heróis':'o monstro'}.`,'big',a.c)}
   if(d.t==='mod'){b.mons[a.m].mods.push(a.c);G.touch(S);return G.say(S,`${p.name}: ${def(b.mons[a.m].c).n} ${d.n[0].toLowerCase()+d.n.slice(1)} (${d.b>0?'+':''}${d.b}).`,'big',a.c)}
   if(d.t==='azar')return G.touch(S),G.say(S,`${p.name} jogou um Azar em ${q.name}...`),G.azar(S,q,a.c);
   if(d.t==='primo'){b.used.push({c:a.c,side:'them'});let c,g=0;while((c=G.top(S,'P'))&&def(c).t!=='mon'&&g++<300)S.dd.push(c);G.touch(S);if(!c||def(c).t!=='mon')return G.say(S,'O primo não pôde vir.');b.mons.push({c,mods:[]});return G.say(S,`${p.name} chamou o primo: ${def(c).n} (nível ${def(c).lv}) entrou na briga!`,'big',c)}
   if(d.k==='recibo'){const m=b.mons.splice(a.m,1)[0];const t=G.monT(m);G.toss(S,a.c);G.toss(S,m.c);m.mods.forEach(x=>G.toss(S,x));G.touch(S);G.say(S,`${p.name} quitou a dívida e ${def(m.c).n} foi embora.`,'big',a.c);
     if(!b.mons.length){G.clean(S);for(let i=0;i<t;i++)G.draw(S,p,'E');S.phase='fim'}return}
   G.toss(S,a.c);
   if(d.t==='fama'){G.fame(S,p,1);return G.say(S,`${d.n}: ${p.name} ganhou 1 de Fama.`,'big',a.c)}
   if(d.k==='bau'){G.draw(S,p,'E');G.draw(S,p,'E');return G.say(S,p.name+' abriu o Baú Dentro do Baú.','',a.c)}
   if(d.k==='rouba'){const c=q.hand.splice(rnd(q.hand.length),1)[0];p.hand.push(c);return G.say(S,`${p.name} teve Mão Leve com ${q.name}.`,'big',a.c)}
   if(d.k==='puxa'){G.fame(S,q,-1);G.fame(S,p,1);return G.say(S,`${p.name} puxou o tapete de ${q.name}.`,'big',a.c)}
   if(d.k==='escape'){b.fl.q=b.fl.q.filter(x=>x.p!==p.id);G.say(S,p.name+' saiu pela Porta dos Fundos.','big',a.c);return G.fleeAuto(S)}
   if(d.k==='dado'){b.fl.q.shift();G.say(S,`${p.name} usou um dado de procedência duvidosa e escapou.`,'big',a.c);return G.fleeAuto(S)}
   return}
  case'guarda':if(!my||b||!p.gear.includes(a.c))no('Tire itens só na sua vez, fora de briga.');p.gear.splice(p.gear.indexOf(a.c),1);p.hand.push(a.c);return G.say(S,`${p.name} guardou ${def(a.c).n} na mão.`);
  case'pao':if(!G.opts(S,p,a.c).some(o=>o.a.k==='pao'))no('Agora não.');G.take(p,a.c);G.toss(S,a.c);b.pao.push(p.id);b.pb+=3;G.touch(S);return G.say(S,p.name+' arremessou pão dormido: +3.','big');
  case'via':{if(!p.hand.includes(a.c)||!G.opts(S,p,a.c).some(o=>o.a.k==='via'))no('Agora não.');G.take(p,a.c);p.u.desp=1;const t=def(a.c).deck;G.draw(S,p,t);G.toss(S,a.c);return G.say(S,p.name+' tirou uma segunda via.')}
  case'vende':{if(!my||b)no('Venda só na sua vez, fora de briga.');const cs=[...new Set(a.cs||[])];if(!cs.length||cs.some(c=>!def(c)?.v||!(p.hand.includes(c)||p.gear.includes(c))))no('Só itens com valor podem ser vendidos.');
   const n=Math.floor(cs.reduce((s,c)=>s+G.value(p,c),0)/1000);if(n<1)no('A venda precisa somar 1000 moedas.');if(p.fame+n>META-1)no('A décima Fama só vem de uma briga vencida.');
   cs.forEach(c=>{const i=p.hand.indexOf(c);i>=0?p.hand.splice(i,1):p.gear.splice(p.gear.indexOf(c),1);G.toss(S,c)});G.fame(S,p,n);return G.say(S,`${p.name} vendeu ${cs.length} ite${cs.length>1?'ns':'m'} e ganhou ${n} de Fama.`,'big')}
  case'abre':{if(!my||S.phase!=='prep')no('Agora não.');const{c,ch}=G.porta(S);if(!c){S.phase='busca';return}const d=def(c);
   if(d.t==='mon'){if(ch)G.say(S,'O barulho acordou alguém...');return G.fight(S,p,c)}S.phase='busca';if(d.t==='azar'){G.say(S,p.name+' abriu a porta e...');return G.azar(S,p,c)}p.hand.push(c);return G.say(S,`${p.name} abriu a porta e achou ${d.n}.`,'big',c)}
  case'busca':if(!my||S.phase!=='busca')no('Agora não.');G.draw(S,p,'P');S.phase='fim';return G.say(S,p.name+' vasculhou o cômodo e guardou uma carta.');
  case'briga':if(!my||S.phase!=='busca'||!p.hand.includes(a.c)||def(a.c).t!=='mon')no('Agora não.');G.take(p,a.c);return G.fight(S,p,a.c);
  case'pede':{if(!b||b.main!==id||b.helper||b.fl||b.offer)no('Agora não.');const q=G.P(S,a.to);if(!q||q===p)no('Escolha alguém.');if(b.nope.includes(q.id))no(q.name+' já recusou nesta briga.');const n=Math.max(0,Math.min(G.sum(S).tr,a.n|0));b.ready=null;b.offer={to:q.id,n,until:now+30000};return G.say(S,`${p.name} pede ajuda a ${q.name} e oferece ${n} espólio${n===1?'':'s'}.`)}
  case'desfaz':if(!b||b.main!==id||!b.offer)no('Agora não.');b.offer=null;return;
  case'resp':{if(!b||!b.offer||b.offer.to!==id)no('Agora não.');const o=b.offer;b.offer=null;if(a.y){b.helper=id;b.deal=o.n;return G.say(S,`${p.name} entrou na briga!`,'big')}b.nope.push(id);return G.say(S,p.name+' recusou ajudar.')}
  case'ataca':{if(!b||b.main!==id||b.fl||b.offer||b.ready)no('Agora não.');const s=G.sum(S);if(s.us<=s.them)no('Sua força precisa passar a do monstro.');if(!G.others(S).length)return G.winFight(S);b.ready={until:now+12000,ok:[]};return G.say(S,p.name+' vai dar o golpe final. Alguém atrapalha?')}
  case'passa':if(!b||!b.ready||G.fighting(S,p))no('Agora não.');if(!b.ready.ok.includes(id))b.ready.ok.push(id);if(G.others(S).every(q=>b.ready.ok.includes(q.id)))G.winFight(S);return;
  case'foge':if(!b||b.main!==id||b.fl||b.ready)no('Agora não.');return G.fleeStart(S);
  case'rola':if(!b||!b.fl||b.fl.st!=='roll'||b.fl.q[0].p!==id)no('Agora não.');return G.fleeRoll(S);
  case'aceita':if(!b||!b.fl||b.fl.st!=='fail'||b.fl.q[0].p!==id)no('Agora não.');return G.fleeBad(S);
  case'passavez':{if(!my||S.phase!=='fim')no('Agora não.');const x=G.excess(p),g=[...new Set(a.g||[])];if(g.length!==x||g.some(c=>!p.hand.includes(c)))no(`Escolha exatamente ${x} carta${x>1?'s':''} para doar.`);
   if(x){const m=Math.min(...S.players.map(q=>q.fame)),t=p.fame===m?[]:S.players.filter(q=>q.fame===m);g.forEach((c,i)=>{G.take(p,c);t.length?t[i%t.length].hand.push(c):G.toss(S,c)});G.say(S,t.length?`${p.name} doou ${x} carta${x>1?'s':''} para ${t.map(q=>q.name).join(' e ')}.`:`${p.name} descartou ${x} carta${x>1?'s':''}.`)}
   return G.next(S)}
  }no('Ação desconhecida.')},
 // --- relógio
 tick(S,now=Date.now()){const b=S.cb;if(!b)return false;
  if(b.ready&&now>b.ready.until){G.winFight(S);return true}
  if(b.offer&&now>b.offer.until){const q=G.P(S,b.offer.to);b.nope.push(q.id);b.offer=null;G.say(S,q.name+' não respondeu ao pedido.');return true}
  if(b.fl&&now>b.fl.until){b.fl.st==='roll'?G.fleeRoll(S):G.fleeBad(S);return true}return false},
 // --- o que cada pessoa pode ver
 view(S,id){return{...S,doors:S.doors.length,trs:S.trs.length,dd:S.dd.length,td:S.td.length,players:S.players.map(p=>p.id===id?p:{...p,hand:p.hand.map(()=>0)})}},
 // --- piloto automático
 bot(S,p){const b=S.cb,my=G.cur(S)===p,w=c=>(def(c).b||0)*100+(def(c).v||0)+(def(c).t==='fama'?900:0)+(def(c).t==='mon'?20:0);
  if(b){const s=G.sum(S),need=s.them-s.us+1;
   if(b.fl){if(b.fl.q[0].p!==p.id)return null;const k=p.hand.find(c=>def(c).k==='escape')||(b.fl.st==='fail'&&p.hand.find(c=>def(c).k==='dado'));if(k)return{k:'play',c:k};return{k:b.fl.st==='roll'?'rola':'aceita'}}
   if(b.offer&&b.offer.to===p.id){const m=G.P(S,b.main);return{k:'resp',y:G.power(p)>=need&&m.fame+s.fm<META&&(b.offer.n>0||rnd(3)===0)}}
   if(b.main===p.id){if(b.offer||b.ready)return null;if(need<=0)return{k:'ataca'};
    const us=p.hand.filter(c=>def(c).t==='uso'),ps=us.reduce((a,c)=>a+def(c).b,0);const ma=p.hand.find(c=>def(c).id==='sono');
    if(ma&&need<=5+ps)return{k:'play',c:ma,m:0};if(ps>=need&&us.length)return{k:'play',c:us.sort((x,y)=>def(y).b-def(x).b)[0],side:'us'};
    if(!b.helper){const q=S.players.filter(q=>q!==p&&!b.nope.includes(q.id)&&G.power(q)>=need).sort((x,y)=>x.fame-y.fame)[0];if(q)return{k:'pede',to:q.id,n:Math.max(1,Math.floor(s.tr/2))}}
    const r=p.hand.find(c=>def(c).k==='recibo');if(r)return{k:'play',c:r,m:0};return{k:'foge'}}
   if(b.ready&&!G.fighting(S,p)&&!b.ready.ok.includes(p.id)){const m=G.P(S,b.main),mean=m.fame+s.fm>=META||(m.fame>5&&rnd(4)===0);
    if(mean){const x=p.hand.filter(c=>(def(c).t==='uso'||def(c).t==='mod')&&def(c).b>0).sort((x,y)=>def(y).b-def(x).b)[0];if(x)return def(x).t==='uso'?{k:'play',c:x,side:'them'}:{k:'play',c:x,m:0};const pr=p.hand.find(c=>def(c).t==='primo');if(pr&&b.mons.length<3)return{k:'play',c:pr}}
    return{k:'passa'}}
   return null}
  if(!my)return null;
  for(const c of p.hand){const d=def(c);
   if((d.t==='ori'||d.t==='ofi')&&!p[d.t])return{k:'play',c};
   if((d.t==='fama')&&p.fame<META-1)return{k:'play',c};if(d.k==='bau')return{k:'play',c};
   if(d.k==='rouba'){const q=S.players.filter(q=>q!==p&&q.hand.length).sort((x,y)=>y.fame-x.fame)[0];if(q)return{k:'play',c,to:q.id}}
   if(d.k==='puxa'&&p.fame<META-1){const q=S.players.filter(q=>q!==p&&q.fame>1).sort((x,y)=>y.fame-x.fame)[0];if(q)return{k:'play',c,to:q.id}}
   if(d.t==='azar'){const q=S.players.filter(q=>q!==p).sort((x,y)=>y.fame-x.fame)[0];if(q.fame>=p.fame&&q.fame>3)return{k:'play',c,to:q.id}}
   if(d.t==='item'&&G.can(p,d)){const g=p.gear.filter(x=>def(x).s===d.s),bg=d.g?p.gear.filter(x=>def(x).g):[];const val=x=>(def(x).b||0)*2+(def(x).fl||0);const free=d.s==='hand'?g.reduce((a,x)=>a+def(x).h,0)+d.h<=2:d.s==='extra'?g.length<3:!g.length;
     const lose=[...new Set([...(free?[]:g),...(bg.length>=(G.is(p,'gig')?2:1)?bg:[])])].reduce((a,x)=>a+val(x),0);if(val(c)>lose)return{k:'play',c}}}
  const sell=p.hand.filter(c=>def(c).v&&def(c).t==='item').sort((x,y)=>def(y).v-def(x).v);let t=0,cs=[];for(const c of sell){if(t>=1000)break;t+=G.value(p,c);cs.push(c)}if(t>=1000&&p.fame+Math.floor(t/1000)<META)return{k:'vende',cs};
  if(S.phase==='prep')return{k:'abre'};
  if(S.phase==='busca'){const m=p.hand.filter(c=>def(c).t==='mon'&&def(c).lv<G.power(p)).sort((x,y)=>def(y).lv-def(x).lv)[0];return m?{k:'briga',c:m}:{k:'busca'}}
  if(S.phase==='fim')return{k:'passavez',g:[...p.hand].sort((x,y)=>w(x)-w(y)).slice(0,G.excess(p))};return null}
};
