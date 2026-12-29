/* ===== TELA ===== */
{
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sg=n=>n>0?'+'+n:n<0?'\u2212'+-n:'0',pl=(n,a,b)=>n+' '+(n===1?a:b||a+'s');
let H=[],V=null,ME=null,J=null,sheet=null,seen=-1,fila=[],mostrando=false,recv=0,conv=false,lidas=0,rede=true,entrando=false,ask={},novos=new Set,limpa;
let nome=store.get('cf_nome')||'',ava=avaOk(store.get('cf_ava')??avaSorte()),aba='pele',codIn=(location.hash.slice(1).match(/^[A-Za-z]{5}$/)||[''])[0].toUpperCase();
const b=(l,fn,c='',x='')=>`<button class="${c}" data-h="${H.push(fn)-1}" ${x}>${l}</button>`;
const B=(l,fn,c='',x='')=>b(l,fn,'b '+c,x);
document.addEventListener('click',e=>{const t=e.target.closest('[data-h]');if(t){H[+t.dataset.h]?.(e);return}if(e.target.classList.contains('veu'))abre(null)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(sheet)abre(null);else fechaConv()}});
document.addEventListener('input',e=>{if(e.target.id==='nome'){nome=e.target.value;store.set('cf_nome',nome.trim().slice(0,16))}});
let errT;const erro=m=>{const e=$('#erro');e.textContent=m;e.hidden=false;clearTimeout(errT);errT=setTimeout(()=>e.hidden=true,4200)};
const faz=a=>{J&&J.do(a)};
const eu=()=>V.players.find(p=>p.id===ME),P=id=>V.players.find(p=>p.id===id);
const abre=f=>{sheet=f;if(f)$('#aviso').hidden=true;render()};
// --- carta
const nomeDe=k=>D[k].n;
function info(d){const t=[];
 if(d.t==='mon'){if(d.vs)t.push(`${sg(d.vs[1])} contra ${nomeDe(d.vs[0])}.`);if(d.fl)t.push(`${sg(d.fl)} para fugir dele.`);if(d.calm)t.push(`Não persegue quem tem Fama ${d.calm} ou menos.`);t.push(`<b>Se te pegar:</b> ${d.bad}`)}
 else if(d.t==='item'){if(d.b)t.push(`<b>${sg(d.b)} de força</b>`);if(d.fl)t.push(`<b>${sg(d.fl)} para fugir</b>`);if(d.o)t.push('Só para '+nomeDe(d.o)+'.');if(d.g)t.push('Item grande: normalmente só dá para usar um.')}
 else if(d.t==='uso')t.push(`Some <b>+${d.b}</b> a qualquer lado de uma briga, sua ou dos outros. Depois, descarte.`);else t.push(d.tx);return t}
const pe=d=>d.t==='mon'?`${pl(d.tr,'espólio')} · ${d.fm||1} de Fama`:d.t==='item'?`${SLOT[d.s]}${d.h===2?' (as duas)':d.h?' (uma)':''}${d.g?' · grande':''} · ${d.v}`:d.v?`${KIND[d.t]} · ${d.v}`:KIND[d.t];
const curto=d=>d.t==='mon'?'Nível '+d.lv:d.t==='item'?[d.b?sg(d.b):'',d.fl?'fuga '+sg(d.fl):''].filter(Boolean).join(' '):d.b?sg(d.b):KIND[d.t];
const canto=d=>d.t==='mon'?d.lv:d.b?sg(d.b):'';
const mini=(c,fn,cl='')=>{const d=def(c),h=`<span class="t">${d.n}</span><span class="a" style="background:${BG[d.t]}">${svg(d.id)}</span><span class="f">${curto(d)}</span>`;return fn?b(h,fn,'card '+cl):`<div class="card ${cl}">${h}</div>`};
const grande=c=>{const d=def(c);return`<div class="card big">${canto(d)!==''?`<span class="bd">${canto(d)}</span>`:''}<span class="t">${d.n}</span><span class="a" style="background:${BG[d.t]}">${svg(d.id)}</span><div class="x">${info(d).map(x=>`<p>${x}</p>`).join('')}</div><span class="f">${pe(d)}</span></div>`};
const folha=(t,h)=>`<div class="veu"><div class="fo" role="dialog" aria-modal="true" aria-label="${esc(t)}"><div class="top"><h2>${esc(t)}</h2>${b('X',()=>abre(null),'fecha','aria-label="Fechar"')}</div>${h}</div></div>`;
const tempo=(left,tot)=>{const r=Math.max(0,left-(Date.now()-recv));return`<div class="tempo"><i style="--a:${r/tot};--dur:${r}ms;animation-duration:${r}ms"></i></div>`};
// --- menu
const CENA=()=>`<svg viewBox="0 -50 400 380" preserveAspectRatio="xMidYMax slice" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<circle cx="200" cy="150" r="118" fill="#fbd673"/><path d="M-200 262Q60 214 200 238T600 254V340H-200z" fill="#e4572e"/>
${P0('M92 270V148h-8v-18h12v9h10v-9h12v9h10v-9h12v18h-6v32h22V104h-8V84h13v10h12V84h12v10h12V84h12v10h12V84h13v20h-8v76h22v-32h-6v-18h12v9h10v-9h12v9h10v-9h12v18h-8v122z','#6a3570')}
${P0('M170 84l30-44 30 44z','#4b2453')}${L('M200 40V18')}${P0('M200 18l26 7-26 8z','#e4572e')}
${[[112,176],[272,176],[186,122]].map(([x,y],i)=>`<g transform="translate(${x} ${y})">${R(-2,0,30,34,i==2?'y':'k',14)}${eyes(13,18,6,5,i-1,1)}</g>`).join('')}
${P0('M172 270v-40q0-28 28-28t28 28v40z','#2b1533')}${eyes(200,240,8,6,0,0)}
<g transform="rotate(-5 200 188)">${R(118,170,164,28,'c',4)}${T(200,192,'FALIU! LEVE TUDO',22,'r')}</g>
<path d="M-200 276Q80 254 200 266T600 268V350H-200z" fill="#3b1c45" stroke="#2b1533" stroke-width="3"/>
${[['cobrador',28,206,.86],['pombo',286,72,.42],['sapo',290,232,.8],['coelho',84,240,.62],['piano',-66,226,.8],['hidra',384,222,.85]].map(([k,x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${ART[k]()}</g>`).join('')}</svg>`;
const P0=(d,c)=>`<path d="${d}" fill="${c}" stroke="#2b1533" stroke-width="3.4"/>`;
const pegaNome=()=>{nome=$('#nome').value.trim().slice(0,16);if(!nome){erro('Escreva seu nome primeiro.');$('#nome').focus();return false}store.set('cf_nome',nome);store.set('cf_ava',ava);return true};
function menu(){const h=store.get('cf_host'),velho=h&&h.rec&&Date.now()-h.at<864e5?h.rec:null,g=store.get('cf_sala'),v2=g&&Date.now()-g.at<864e5?g:null;
 return`<main class="menu"><div class="cena">${CENA()}<h1>Castelo<br><b>Falido</b></h1></div><section class="pnl"><div>
 <div class="q">${b(corpo({ava})+'<span>Personalizar</span>',()=>{nome=$('#nome').value;codIn=$('#cod').value;abre(editor)},'ava','aria-label="Personalizar personagem"')}<div><label for="nome">Seu nome</label><input class="in" id="nome" maxlength="16" autocomplete="off" placeholder="Como te chamam?" value="${esc(nome)}"></div></div>
 ${B(entrando?'Conectando...':'Criar sala',criar,'r',entrando?'disabled':'')}
 <div class="join"><input class="in cod" id="cod" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Código da sala" placeholder="Código" value="${esc(codIn)}">${B('Entrar na sala',()=>entrar($('#cod').value),'y',entrando?'disabled':'')}</div>
 <div class="two">${B('Treinar com bots',treinar,'m s')}${B('Como jogar',()=>abre(regras),'s')}</div>
 ${velho?b('Retomar a sala '+esc(velho.S.code)+', criada por você',()=>hospedar(velho,true),'lnk'):v2?b('Voltar para a sala '+esc(v2.code),()=>{if(pegaNome())entrar(v2.code,v2.sid)},'lnk'):''}
 </div></section></main>`}
// --- editor do personagem
const poeVisual=(k,v)=>{const o=olhar(ava);o[k]=v;ava=junta(o);store.set('cf_ava',ava);render()};
const NOMES={cabelo:['Sem cabelo','Curto','Cacheado','Black power','Comprido','Moicano','Coques','Tranças','Topete'],chapeu:['Sem chapéu','Gorro','Coroa','Palha','Touca','Cartola','Pontas','Boné','Nuvem','Bandana'],olhos:['Curiosos','Desconfiados','Com sono','Arregalados','Pontinhos','Sorrindo'],boca:['Sorriso','Emburrada','Dentões','Séria','Língua','Espanto'],extra:['Nenhum','Sardas','Barba','Blush','Tapa-olho','Bigode']};
const cores=(k,l,o)=>`<div class="cores">${l.map((c,i)=>b('',()=>poeVisual(k,i),'cor '+(o[k]===i?'on':''),`style="background:${c}" aria-pressed="${o[k]===i}" aria-label="${OPC[k]} ${i+1}"`)).join('')}</div>`;
const editor=()=>{const o=olhar(ava),abas=CHAVES.filter(k=>k!=='fio');
 const op=aba==='pele'?cores('pele',PELE,o):aba==='roupa'?cores('roupa',PANO,o):(aba==='cabelo'?`<h3>Cor do cabelo e da barba</h3>${cores('fio',FIO,o)}<h3>Corte</h3>`:'')+`<div class="opcs">${Array.from({length:AV[CHAVES.indexOf(aba)]},(_,i)=>{const q={...o,[aba]:i};if(aba==='cabelo')q.chapeu=0;return b(face(junta(q))+`<span>${NOMES[aba][i]}</span>`,()=>poeVisual(aba,i),'opc '+(o[aba]===i?'on':''),`aria-pressed="${o[aba]===i}"`)}).join('')}</div>`;
 return folha('Seu personagem',`<div class="edit"><div class="prev">${corpo({ava})}</div><div class="lado">${B('Sortear',()=>{ava=avaSorte();store.set('cf_ava',ava);render()},'m s')}${B('Pronto',()=>abre(null),'r s')}</div></div><div class="abas" role="tablist">${abas.map(k=>b(OPC[k],()=>{aba=k;render()},'aba '+(aba===k?'on':''),`role="tab" aria-selected="${aba===k}"`)).join('')}</div><div class="caixa">${op}</div>${aba==='cabelo'&&o.chapeu?'<p class="nota">O chapéu cobre parte do cabelo.</p>':aba==='pele'?'<p class="nota">Durante a partida, algumas Origens mudam a cor da pele.</p>':aba==='chapeu'?'<p class="nota">Ao equipar um item de cabeça, ele fica no lugar do chapéu.</p>':aba==='roupa'?'<p class="nota">Itens de corpo aparecem por cima da roupa.</p>':''}`)};
const ganchos={onErr:erro,onNet:up=>{rede=up;$('#rede').hidden=up;$('#rede').textContent=J instanceof Host?'Conectando à internet. Aguarde...':'Sem sinal da sala. Tentando reconectar...'}};
const chega=(S,id)=>{const novo=!V,tudo=x=>x?x.players.flatMap(p=>[p.ori,p.ofi,...p.gear].filter(Boolean)):[];if(V){const a=new Set(tudo(V)),n=tudo(S).filter(c=>!a.has(c));if(n.length){novos=new Set(n);clearTimeout(limpa);limpa=setTimeout(()=>novos=new Set,900)}}V=S;if(id)ME=id;recv=Date.now();entrando=false;if(novo||S.n<seen)seen=S.n;
 for(const l of S.log)if(l.n>seen){if(/^(big|win|dado)/.test(l.k)||(l.k==='vez'&&S.players[S.turn].id===ME&&S.phase==='prep'))fila.push(l)}seen=S.n;if(fila.length>5)fila=fila.slice(-5);if(S.phase==='over')fila=[];
 if(sheet&&sheet.vale&&!sheet.vale())sheet=null;render();mostra()};
let trava;const acorda=async()=>{try{trava=await navigator.wakeLock.request('screen')}catch(e){}};document.addEventListener('visibilitychange',()=>{if(J&&!document.hidden)acorda()});
function hospedar(rec,online){J&&J.leave();V=null;ME=rec.dono;J=new Host({rec,online,onView:S=>chega(S),...ganchos});ganchos.onNet(J.up);acorda();J.push()}
const recNova=code=>{const rec=Sala.nova(code,true),p=G.addPlayer(rec.S,{id:uid(6),name:nome,ava});rec.dono=p.id;return rec};
const liga=(c,sid)=>({code:c,sid,name:nome,ava,...ganchos,onView:(S,id)=>{if(!V)store.set('cf_sala',{code:c,sid,at:Date.now()});chega(S,id)},onOut:m=>{J=null;sair0();erro(m)}});
const falhou=m=>{entrando=false;render();erro(m)};
async function criar(){if(!pegaNome()||entrando)return;entrando=true;render();
 if(await temServidor()){const sid=uid(16);try{const j=await chama({t:'cria',s:sid,name:nome,ava});if(!j.code)return falhou(j.e||j.x||'Tente de novo.');V=null;store.set('cf_sid_'+j.code,sid,sessionStorage);J=new Remoto(liga(j.code,sid));acorda();J.recebe(j)}catch(e){falhou('O servidor não respondeu. Tente de novo.')}return}
 const i=await achaRelay();if(i<0)return falhou('Não consegui conectar. Confira a internet e tente de novo.');entrando=false;
 const N=RELAYS.length;hospedar(recNova(ABC[i+N*rnd(Math.floor(24/N))]+Array.from({length:4},()=>ABC[rnd(24)]).join('')),true)}
function treinar(){if(!pegaNome())return;hospedar(recNova('TREINO'),false);for(let i=0;i<3;i++)J.do({k:'bot'});J.do({k:'start'})}
async function entrar(c,sid){c=String(c).trim().toUpperCase();codIn=c;if(!pegaNome()||entrando)return;if(!/^[A-HJ-NP-Z]{5}$/.test(c))return erro('O código tem 5 letras.');entrando=true;render();sid=sid||store.get('cf_sid_'+c,sessionStorage)||uid(16);store.set('cf_sid_'+c,sid,sessionStorage);V=null;
 if(await temServidor()){try{const j=await chama({t:'j',s:sid,c,name:nome,ava});if(j.x||!j.S)return falhou(j.x||j.e||'Tente de novo.');J=new Remoto(liga(c,sid));acorda();J.recebe(j)}catch(e){falhou('O servidor não respondeu. Tente de novo.')}return}
 J=new Guest(liga(c,sid));acorda()}
const sair0=()=>{V=null;ME=null;sheet=null;entrando=false;fila=[];conv=false;$('#rede').hidden=true;render()};
const sair=()=>abre(()=>folha('Sair da partida?',`<p>${J instanceof Host?(J.online?'Você criou a sala: se sair, ela acaba para todo mundo.':'O treino será encerrado.'):`${V&&V.host===ME&&V.players.some(p=>!p.bot&&p.id!==ME)?'Outra pessoa passa a comandar a sala. ':''}${V&&V.phase==='lobby'?'Você sai da fila.':'O piloto automático joga no seu lugar. Dá para voltar pelo menu.'}`}</p><div class="ac">${B('Sair',()=>{J.leave();J=null;sair0()},'r')}${B('Ficar',()=>abre(null))}</div>`));
// --- sala de espera
function sala(){const h=V.host===ME;const link=/^http/.test(location.protocol)?location.href.split('#')[0]+'#'+V.code:'';
 const copia=async(t,ok)=>{try{await navigator.clipboard.writeText(t);erro(ok)}catch(e){erro('Não deu para copiar. Segure o dedo no código.')}};
 return`<main class="sala"><div><div class="tk"><div>Código da sala</div><div class="n">${esc(V.code)}</div><div class="row">${B('Copiar código',()=>copia(V.code,'Código copiado!'),'s')}${link?B('Copiar convite com link',()=>copia(`Bora jogar Castelo Falido! ${link}  (código ${V.code})`,'Convite copiado!'),'s'):''}</div></div>
 <h2>Na fila do leilão (${V.players.length} de ${MAXP})</h2><div class="gente">${V.players.map(p=>`<div>${corpo(p)}${esc(p.name)}${p.id===V.host?'<br><small>comanda a sala</small>':p.bot?'<br><small>bot</small>':''}${h&&p.id!==ME?b('Tirar',()=>faz({k:'tira',id:p.id})):''}</div>`).join('')}${V.players.length<3?'<div class="vazio">Esperando gente...</div>':''}</div>
 ${h?`<div class="row">${B('Começar partida',()=>faz({k:'start'}),'r',V.players.length<2?'disabled':'')}${V.players.length<MAXP?B('Adicionar bot',()=>faz({k:'bot'}),'m'):''}</div><p>Melhor com 3 a 6 pessoas.${J instanceof Host?' Deixe esta tela aberta: a partida roda no seu aparelho.':''}</p>`:'<p>Quem comanda a sala começa a partida.</p>'}
 <div class="row">${B('Como jogar',()=>abre(regras),'s')}${B('Sair',sair,'s')}</div></div></main>`}
// --- mesa
const PORTA=(ab)=>`<svg viewBox="0 0 120 150" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P0('M6 148V62Q6 4 60 4t54 58v86z','#a99db5')}${P0('M18 148V64q0-48 42-48t42 48v84z',ab?'#2b1533':'#e4572e')}${ab?eyes(60,84,13,10,0,2):L('M46 20v128M74 20v128',2.6)+R(18,52,30,9,'d')+R(18,112,30,9,'d')+C(88,92,6,'y')+`<g transform="rotate(-4 62 74)">${R(34,62,56,26,'c',3)}${T(62,81,'ENTRE',19,'r')}</g>`}</svg>`;
const SINO=on=>`<svg viewBox="0 0 40 40" class="${on?'on':''}" stroke-linejoin="round" aria-hidden="true">${P0('M6 30q5-4 5-13Q11 5 20 5t9 12q0 9 5 13z',on?'#f6bd3b':'#54305c')}${C(20,33,3.6,on?'r':'d',2.4)}</svg>`;
function palco(){const m=eu(),t=V.players[V.turn],my=t.id===ME,c=V.cb;
 if(!c){const ab=V.phase!=='prep';return`<h2>${my?({prep:'Sua vez!',busca:'Nada de monstro...',fim:'Fim do seu turno'})[V.phase]:'Vez de '+esc(t.name)}</h2><div class="mont"><div class="quem">${veste(t)}<div>${my?'Você':esc(t.name)}</div></div><div>${b(PORTA(ab),()=>faz({k:'abre'}),'porta',my&&V.phase==='prep'?'aria-label="Abrir a porta"':'disabled aria-label="Porta"')}<div class="sinos" role="img" aria-label="Alarme do castelo: ${V.sino||0} de 2 sinos">${[0,1].map(i=>SINO(i<(V.sino||0))).join('')}</div><div>${V.sino>1?'Monstro na certa!':V.sino?'Castelo acordando...':'Tudo quieto'}</div></div></div>`}
 const s=soma(),tm=[P(c.main),c.helper&&P(c.helper)].filter(Boolean);let ex='';
 if(c.fl){const f=c.fl.q[0],q=P(f.p),mo=def(c.mons[f.m].c);ex=`<h2>${f.p===ME?'Corre!':esc(q.name)+' está fugindo'}</h2><p>${c.fl.st==='roll'?`Precisa de 5 ou mais no dado para escapar de ${mo.n}. Bônus: ${sg(G.fleeB(q)+(mo.fl||0))}.`:`${mo.n} alcançou ${f.p===ME?'você':esc(q.name)}!`}</p>${tempo(c.fl.left,40000)}`}
 else if(c.ready)ex=`<p><b>Golpe final chegando.</b> ${G.fighting(V,m)?'Os outros ainda podem atrapalhar.':'Quer atrapalhar? Use uma carta agora.'}</p>${tempo(c.ready.left,12000)}`;
 else if(c.offer)ex=`<p>${esc(P(c.main).name)} oferece <b>${pl(c.offer.n,'espólio')}</b> para ${c.offer.to===ME?'você':esc(P(c.offer.to).name)} ajudar.</p>${tempo(c.offer.left,30000)}`;
 return`<div class="placar"><div class="us"><big>${s.us}</big>${tm.map(p=>esc(p.name)).join(' + ')}</div><div class="x">contra</div><div class="them"><big>${s.them}</big>${pl(c.mons.length,'monstro')}</div></div>
 <div class="mons">${tm.map(p=>`<div class="heroi">${veste(p)}</div>`).join('')}${c.mons.map(x=>mini(x.c,()=>abre(()=>folha(def(x.c).n,grande(x.c))))).join('')}</div>
 <div class="usos"><span>Prêmio: ${pl(s.tr,'espólio')} e ${s.fm} de Fama</span>${c.mons.flatMap(x=>x.mods.map(y=>`<span class="t">${def(y).n} ${sg(def(y).b)}</span>`)).join('')}${c.used.map(u=>`<span class="${u.side==='us'?'':'t'}">${def(u.c).n}${def(u.c).b?' +'+def(u.c).b:''}</span>`).join('')}${c.pao.map(()=>'<span>Pão dormido +3</span>').join('')}</div>${ex}`}
const soma=()=>G.sum(V);
function barra(){const m=eu(),t=V.players[V.turn],my=t.id===ME,c=V.cb,o=[];let tx='';
 if(m.auto)return`<p>O piloto automático está jogando por você.</p>`;
 if(c){const s=soma(),part=G.fighting(V,m);
  if(c.fl){if(c.fl.q[0].p===ME){if(c.fl.st==='roll')o.push(B('Rolar o dado',()=>faz({k:'rola'}),'y'));else o.push(B('Aceitar o destino',()=>faz({k:'aceita'}),'r'));tx=m.hand.some(x=>G.opts(V,m,x).length)?'Você tem uma carta que ajuda aqui.':''}}
  else if(c.main===ME){if(c.ready)tx='Segurando a pose...';else if(c.offer){tx='Aguardando resposta...';o.push(B('Desistir do pedido',()=>faz({k:'desfaz'})))}
   else{if(s.us>s.them)o.push(B('Dar o golpe final',()=>faz({k:'ataca'}),'r'));else tx=`Falta${s.them-s.us>0?'m':''} ${s.them-s.us+1} de força para vencer.`;if(!c.helper&&V.players.some(p=>p.id!==ME&&!c.nope.includes(p.id)))o.push(B('Pedir ajuda',()=>{ask={to:null,n:Math.max(1,Math.floor(s.tr/2))};abre(pedir)},'m'));o.push(B('Fugir',()=>faz({k:'foge'})))}}
  else if(c.offer&&c.offer.to===ME){o.push(B('Ajudar',()=>faz({k:'resp',y:true}),'m'),B('Recusar',()=>faz({k:'resp',y:false})))}
  else if(c.ready&&!part){if(c.ready.ok.includes(ME))tx='Você deixou passar.';else o.push(B('Deixar passar',()=>faz({k:'passa'})))}
  else tx=part?'Você está ajudando nesta briga.':'Toque numa carta para ajudar ou atrapalhar.'}
 else if(my){if(V.phase==='prep'){tx='Arrume seus itens e abra a porta.';o.push(B('Abrir a porta',()=>faz({k:'abre'}),'r'))}
  if(V.phase==='busca'){tx='Vasculhe o cômodo ou compre briga com um monstro da sua mão.';o.push(B('Vasculhar',()=>faz({k:'busca'}),'y'));if(m.hand.some(x=>def(x).t==='mon'))o.push(B('Comprar briga',()=>abre(brigar),'r'))}
  if(V.phase==='fim'){const x=G.excess(m);tx=x?`Você tem cartas demais: doe ${x} ao passar a vez.`:'';o.push(B('Passar a vez',()=>{if(!x)return faz({k:'passavez'});ask={g:[]};abre(doar)},'r'))}
  if(vendaveis().reduce((a,x)=>a+G.value(m,x),0)>=1000&&m.fame<META-1)o.push(B('Vender',()=>{ask={g:[]};abre(vender)}))}
 else tx='Você pode equipar itens e jogar Azares a qualquer hora.';
 return`<p>${tx}</p>${o.join('')}`}
const vendaveis=()=>{const m=eu();return[...m.gear,...m.hand].filter(c=>def(c).v)};
const vale=(f,v)=>{f.vale=v;return f};
const pedir=vale(()=>{const s=soma(),q=V.players.filter(p=>p.id!==ME&&!V.cb.nope.includes(p.id));return folha('Quem pode ajudar?',`<p>Falta${s.them-s.us+1>1?'m':''} ${Math.max(0,s.them-s.us+1)} de força. Prometa parte dos ${s.tr} espólios e escolha alguém:</p><div class="step">${b('\u2212',()=>{ask.n=Math.max(0,ask.n-1);render()},'','aria-label="Menos"')}${pl(ask.n,'espólio')}${b('+',()=>{ask.n=Math.min(s.tr,ask.n+1);render()},'','aria-label="Mais"')}</div><div class="ac">${q.map(p=>B(`${esc(p.name)} (força ${G.power(p)})`,()=>{sheet=null;faz({k:'pede',to:p.id,n:ask.n});render()},G.power(p)+s.us>s.them?'m':'')).join('')}</div>`)},()=>V.cb&&V.cb.main===ME&&!V.cb.helper&&!V.cb.fl);
const brigar=vale(()=>folha('Comprar briga',`<p>Sua força é ${G.power(eu())}. Qual monstro da sua mão você solta?</p><div class="grade g">${eu().hand.filter(c=>def(c).t==='mon').map(c=>mini(c,()=>{sheet=null;faz({k:'briga',c})})).join('')}</div>`),()=>V.phase==='busca');
const marca=c=>{ask.g=ask.g.includes(c)?ask.g.filter(x=>x!==c):[...ask.g,c];render()};
const doar=vale(()=>{const m=eu(),x=G.excess(m);ask.g=ask.g.filter(c=>m.hand.includes(c));return folha('Caridade forçada',`<p>O limite é ${MAO} cartas na mão. Escolha ${x} para quem tem a menor Fama (se for você, elas vão para o descarte).</p><div class="grade g">${m.hand.map(c=>mini(c,()=>marca(c),ask.g.includes(c)?'sel':'')).join('')}</div>${B(`Doar ${ask.g.length} de ${x} e passar a vez`,()=>{const g=ask.g;sheet=null;faz({k:'passavez',g})},'r',ask.g.length!==x?'disabled':'')}`)},()=>V.phase==='fim'&&V.players[V.turn].id===ME);
const vender=vale(()=>{const m=eu();ask.g=ask.g.filter(c=>vendaveis().includes(c));const t=ask.g.reduce((a,c)=>a+G.value(m,c),0),n=Math.floor(t/1000);return folha('Vender tralha',`<p>Cada 1000 moedas viram 1 de Fama. Não tem troco, e a décima Fama só vem de briga.</p><div class="grade g">${vendaveis().map(c=>`<div>${mini(c,()=>marca(c),ask.g.includes(c)?'sel':'')}<small>${G.value(m,c)} moedas${m.gear.includes(c)?' (em uso)':''}</small></div>`).join('')}</div>${B(`Vender por ${t} moedas (+${n} de Fama)`,()=>{const cs=ask.g;sheet=null;faz({k:'vende',cs})},'y',n<1?'disabled':'')}`)},()=>!V.cb&&V.players[V.turn].id===ME);
const verCarta=c=>abre(vale(()=>{const o=G.opts(V,eu(),c),d=def(c);let n='';if(!o.length)n=d.t==='item'&&!G.can(eu(),d)?`Você precisa ser ${nomeDe(d.o)} para usar, mas pode vender.`:d.t==='mon'?'Guarde para quando sua porta não tiver monstro: aí você pode comprar briga.':d.k==='figa'?'Ela age sozinha quando um Azar te atinge.':d.t==='uso'||d.t==='mod'||d.t==='primo'?'Só dá para usar durante uma briga.':'Não dá para usar agora.';
 return folha('Sua carta',grande(c)+`<div class="ac">${o.map((x,i)=>B(esc(x.l),()=>{sheet=null;faz(x.a);x.a.k==='play'&&deVestir(c)?verGente(ME):render()},i?'':'y')).join('')}${n?`<p style="text-align:center;margin:0">${n}</p>`:''}</div>`)},()=>eu()&&eu().hand.includes(c)));
const vazio={ori:'gig',ofi:'desp',head:'chef',body:'roupao',feet:'pantufa',hand:'colher',extra:'cracha'};
const VAGAS=[['ori','ori','Origem'],['head','head','Cabeça'],['ofi','ofi','Ofício'],['h1','hand','Mão'],['h2','hand','Mão'],['body','body','Corpo'],['feet','feet','Pés'],['e1','extra','Extra'],['e2','extra','Extra'],['e3','extra','Extra']];
const usando=p=>{const o={ori:p.ori,ofi:p.ofi},g=t=>p.gear.filter(c=>def(c).s===t);for(const t of['head','body','feet'])o[t]=g(t)[0];const h=g('hand');o.h1=h[0];o.h2=h[0]&&def(h[0]).h===2?h[0]:h[1];g('extra').forEach((c,i)=>o['e'+(i+1)]=c);return o};
const cabe=(p,t)=>p.hand.filter(c=>{const d=def(c);return d.t===t||(d.t==='item'&&d.s===t&&G.can(p,d))});
const deVestir=c=>['item','ori','ofi'].includes(def(c).t);
const vaga=(p,[k,t,n],fn)=>{const u=usando(p),c=u[k],d=c&&def(c),duas=k==='h2'&&c&&c===u.h1,ha=!c&&p.id===ME&&!G.fighting(V,p)&&cabe(p,t).length;
 const h=d?`<span class="l">${duas?'Outra mão':n}${d.t==='item'&&!duas?` <b>${curto(d)}</b>`:''}</span><span class="v" style="background:${BG[d.t]}">${svg(d.id)}</span><span class="n">${d.n}</span>`:`<span class="l">${n}</span><span class="v">${svg(vazio[t],'som')}</span><span class="n">${ha?'Equipar':'Vazio'}</span>`;
 return b(h,fn,`vg g-${k} ${c?'':'vz'} ${ha?'ha':''} ${c&&novos.has(c)?'novo':''} ${d&&d.t==='item'&&!G.can(p,d)?'nao':''}`,`aria-label="${n}: ${d?d.n:'vazio'}"`)};
const veste=p=>corpo(p,c=>G.can(p,def(c)));
const boneco=p=>`<div class="g-fig bon">${veste(p)}<strong>Força ${G.power(p)}</strong></div>`;
const strip=p=>{const u=usando(p);return VAGAS.map(([k,t])=>{const c=u[k],d=c&&def(c);return`<i class="${c?'':'vz'} ${c&&novos.has(c)?'novo':''} ${d&&d.t==='item'&&!G.can(p,d)?'nao':''}" style="${d?'background:'+BG[d.t]:''}">${svg(d?d.id:vazio[t],d?'':'som')}</i>`}).join('')};
// um espaço do corpo: o que está nele e o que cabe nele
const verVaga=(id,v)=>abre(()=>{const p=P(id),[k,t,n]=v,c=usando(p)[k],m=id===ME,volta=()=>verGente(id),br=G.fighting(V,p),l=m?cabe(p,t):[],my=V.players[V.turn].id===ME;
 return folha(n,`${c?grande(c):''}${c&&def(c).t==='item'&&!G.can(p,def(c))?`<p>Sem efeito: só vale para ${nomeDe(def(c).o)}.</p>`:''}${m?(br?'<p>No meio da briga não dá para trocar de roupa.</p>':l.length?`<h3>${c?'Trocar por':'Da sua mão, cabe aqui'}</h3><div class="grade g">${l.map(x=>mini(x,()=>{faz({k:'play',c:x,troca:c||undefined});volta()},'ok')).join('')}</div>`:`<p>${c?'Nada na sua mão serve para trocar.':'Nada na sua mão serve aqui.'}</p>`):c?'':'<p>Vazio.</p>'}<div class="ac">${m&&c&&def(c).t==='item'&&my&&!V.cb?B('Guardar na mão',()=>{faz({k:'guarda',c});volta()}):''}${B('Voltar',volta,'y')}</div>`)});
const verGente=id=>abre(()=>{const p=P(id),m=id===ME,l=m&&!G.fighting(V,p)?p.hand.filter(c=>deVestir(c)&&G.opts(V,p,c).length):[];return folha(m?'Meu equipamento':p.name,`<p class="res">Fama ${p.fame} · Fuga ${sg(G.fleeB(p))} · ${pl(p.hand.length,'carta')} na mão${p.sol?' · com soluço (\u22124)':''}</p><div class="vest">${VAGAS.map(v=>vaga(p,v,()=>verVaga(id,v))).join('')}${boneco(p)}</div>${l.length?`<h3>Na sua mão, pronto para usar</h3><div class="fila">${l.map(c=>mini(c,()=>verCarta(c),'ok')).join('')}</div>`:''}${V.host===ME&&!p.bot&&id!==ME?B(p.auto?'Desligar piloto automático':'Ligar piloto automático',()=>faz({k:'auto',id})):''}`)});
const regras=()=>folha('Como jogar',`<div class="regra"><p>O Conde Calote faliu e o castelo está sendo saqueado. Quem chegar primeiro a <b>10 de Fama</b> fica com tudo.</p>
<h3>Na sua vez</h3><p>1. Equipe itens, assuma uma Origem e um Ofício. 2. Abra a porta. Monstro é briga, Azar te atinge na hora e o resto vai para sua mão. 3. Se não veio monstro, vasculhe (mais uma carta) ou compre briga com um monstro da sua mão. 4. Passe a vez com no máximo 5 cartas.</p>
<h3>Alarme do castelo</h3><p>Cada porta sem monstro toca um sino. Com um sino, a chance de monstro aumenta; com dois, o próximo é garantido. Quando ele aparece, os sinos zeram.</p>
<h3>Briga</h3><p>Sua força é Fama + bônus dos itens. Ela precisa ser <b>maior</b> que a do monstro. Se faltar, use cartas ou peça ajuda a uma pessoa em troca de espólios. Vencer dá Fama e espólios.</p>
<h3>Atrapalhar</h3><p>Qualquer pessoa pode fortalecer o monstro, chamar o primo dele ou jogar um Azar. Antes do golpe final, todos têm 12 segundos para se meter.</p>
<h3>Fugir</h3><p>Role 5 ou 6 para cada monstro. Se falhar, acontece o que está escrito na carta. Na <b>Falência</b> você perde itens e cartas, mas mantém a Fama e recomeça no próximo turno.</p>
<h3>Equipamento</h3><p>Toque nos quadradinhos acima da sua mão para ver seu personagem, que veste tudo o que você equipa. São dez espaços: Origem (a sua raça), Ofício (a sua classe), um na cabeça, um no corpo, um nos pés, duas mãos e até três extras. Só um item grande. Toque num espaço para equipar, trocar ou guardar; ao trocar, o antigo volta para a mão. Na sua vez, 1000 moedas em vendas viram 1 de Fama.</p>
<h3>A décima Fama</h3><p>Só vale se vier de uma briga vencida.</p></div>`);
function jogo(){const m=eu(),ord=V.players.map((_,i)=>V.players[(V.players.indexOf(m)+1+i)%V.players.length]).slice(0,-1);
 return`<div class="jogo"><header id="tops">${ord.map(p=>b(`${face(p.ava)}<b>${esc(p.name)}</b><i><span class="fm">Fama ${p.fame}</span> · força ${G.power(p)} · ${p.hand.length} na mão</i>`,()=>verGente(p.id),`pl ${V.players[V.turn].id===p.id?'vez':''} ${p.off?'off':''}`)).join('')}${b('Papo',()=>{conv=true;render();$('#fala').focus()},'ico cv '+(V.log.some(l=>l.k==='msg'&&l.n>lidas)?'novo':''))}${b('Regras',()=>abre(regras),'ico')}${b('Sair',sair,'ico')}</header>
 <main id="stage">${palco()}</main><section id="eu"><div class="st"><div class="trilha" role="img" aria-label="Sua Fama: ${m.fame} de 10">${Array.from({length:10},(_,i)=>`<i class="${i<m.fame?'on':''}">${i+1}</i>`).join('')}</div>${b(`Força ${G.power(m)}`,()=>verGente(ME))}</div>${b(strip(m),()=>verGente(ME),'strip','aria-label="Meu equipamento"')}
 <div id="mao">${m.hand.map(c=>mini(c,()=>verCarta(c),G.opts(V,m,c).length?'ok':'')).join('')||'<p style="margin:auto">Mão vazia.</p>'}</div><div class="bar">${barra()}</div></section></div>`}
function fim(){const w=P(V.win),r=[...V.players].sort((a,b)=>b.fame-a.fame);return`<main class="fimj">${veste(w)}<h1>${w.id===ME?'O castelo é seu!':esc(w.name)+' levou o castelo!'}</h1><p>As dívidas vieram junto.</p><ol>${r.map(p=>`<li><span>${esc(p.name)}</span><span>Fama ${p.fame}</span></li>`).join('')}</ol><div class="row" style="justify-content:center">${V.host===ME?B('Jogar de novo',()=>faz({k:'start'}),'r'):'<p>Quem comanda a sala pode começar outra.</p>'}${B('Sair',sair)}</div></main>`}
function conversa(){const on=!!V&&V.phase!=='lobby',c=$('#conv');c.hidden=!on;app.classList.toggle('comconv',on);c.classList.toggle('on',conv);if(!on)return;const l=$('#lista'),perto=l.scrollHeight-l.scrollTop-l.clientHeight<60;l.innerHTML=V.log.map(x=>`<div class="${x.k==='msg'?'msg':x.k==='vez'?'vez':''}">${x.w?`<b>${esc(x.w)}:</b> `:''}${esc(x.x)}</div>`).join('');if(perto)l.scrollTop=1e6;if(conv||innerWidth>=1080)lidas=V.n}
const fechaConv=()=>{conv=false;render()};$('#fconv').onclick=fechaConv;$('#ff').onsubmit=e=>{e.preventDefault();const f=$('#fala');if(f.value.trim())faz({k:'msg',x:f.value});f.value=''};
let telaAnt='';
function render(){const foco=document.activeElement?.id,sel=foco==='nome'||foco==='cod'?document.activeElement.value:null;if(sel!==null)foco==='nome'?nome=sel:codIn=sel;
 const tela=!V||!eu()?'menu':V.phase==='lobby'?'sala':V.phase==='over'?'fim':'jogo';const pos=['#mao','#stage','#tops','.fo','.sala','.menu','.abas'].map(s=>[s,$(s)?.scrollLeft||0,$(s)?.scrollTop||0]);const tinha=!!$('.fo');
 if(tela!==telaAnt&&telaAnt==='jogo'&&tela!=='jogo'&&!sheet)sheet=null;H=[];conversa();app.innerHTML=(tela==='menu'?menu():tela==='sala'?sala():tela==='fim'?fim():jogo())+(sheet?sheet():'');
 if(tela===telaAnt)for(const[s,x,y]of pos){const e=$(s);if(e&&(s!=='.fo'||tinha)){e.scrollLeft=x;e.scrollTop=y}}if(tinha&&$('.fo'))$('.fo').style.animation='none';telaAnt=tela;if(sel!==null)$('#'+foco)?.focus()}
const DADO=n=>`<svg class="d" viewBox="0 0 100 100" aria-hidden="true">${R(8,8,84,84,'c',18,6)}${[[],[[50,50]],[[28,28],[72,72]],[[28,28],[50,50],[72,72]],[[28,28],[72,28],[28,72],[72,72]],[[28,28],[72,28],[50,50],[28,72],[72,72]],[[28,26],[72,26],[28,50],[72,50],[28,74],[72,74]]][n].map(([x,y])=>dot(x,y,8,'r')).join('')}</svg>`;
function mostra(){if(mostrando||!fila.length)return;mostrando=true;const l=fila.shift(),a=$('#aviso');a.classList.toggle('alto',!!sheet);a.innerHTML=(sheet?'':l.k.startsWith('dado')?DADO(+l.k[4]):l.c?mini(l.c):'')+`<p>${esc(l.k==='vez'?'É a sua vez!':l.x)}</p>`;a.hidden=false;setTimeout(()=>{a.hidden=true;mostrando=false;mostra()},fila.length>1?1300:l.k==='vez'?1000:2100)}
window.addEventListener('beforeunload',e=>{if(J instanceof Host&&J.online&&V&&V.phase!=='over')e.preventDefault()});
window.CF={get V(){return V},get J(){return J}};
render();
}
