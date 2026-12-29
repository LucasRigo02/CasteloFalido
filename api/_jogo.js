'use strict';
/* As mesmas cartas e regras do index.html, para o servidor. */
/* ===== CARTAS (jogo original) =====
 t: mon=monstro mod=tempero azar=azar primo ori=origem ofi=ofício | item uso fama espec */
const D={
// --- Monstros
meia:{t:'mon',q:2,n:'Meia Sem Par',lv:1,tr:1,fx:['feet'],bad:'Ela decide que você é o par. Perca o que estiver nos pés.'},
pombo:{t:'mon',q:2,n:'Pombo Notificador',lv:1,tr:1,fx:['card'],bad:'Você foi notificado. Perca 1 carta da mão, no sorteio.'},
balde:{t:'mon',n:'Balde com Ódio',lv:2,tr:1,fx:['head'],bad:'Encaixa na sua cabeça e não sai. Perca o que estiver na cabeça.'},
traca:{t:'mon',n:'Traça Gourmet',lv:2,tr:1,fx:['body'],bad:'Harmonizou sua roupa com vinho. Perca o que estiver no corpo.'},
cadeira:{t:'mon',n:'Cadeira Carente',lv:3,tr:1,fl:-1,fx:['fame'],bad:'Abraça e não larga, na frente de todos. Perca 1 de Fama.'},
estag:{t:'mon',n:'Estagiário Eterno',lv:3,tr:1,fx:['card','card'],bad:'Arquivou suas coisas. Ninguém sabe onde. Perca 2 cartas da mão.'},
sapo:{t:'mon',q:2,n:'Sapo Cartorário',lv:4,tr:2,vs:['desp',3],fx:['card','card'],bad:'Faltou autenticar. Perca 2 cartas da mão.'},
sopa:{t:'mon',n:'Sopa de Ontem',lv:4,tr:2,vs:['pad',3],fx:['fame'],bad:'Você provou por educação. Perca 1 de Fama.'},
cupim:{t:'mon',n:'Cupim Sindicalizado',lv:5,tr:2,fx:['hand'],bad:'Greve de fome ele não faz. Perca 1 item das mãos.'},
retrato:{t:'mon',n:'Retrato que Julga',lv:5,tr:2,vs:['azul',3],fx:['fame'],bad:'Ele viu o que você fez em 1987. Perca 1 de Fama.'},
goteira:{t:'mon',n:'Coral de Goteiras',lv:6,tr:2,vs:['brejo',-2],fx:['feet','fame'],bad:'Três noites sem dormir. Perca os calçados e 1 de Fama.'},
armad:{t:'mon',n:'Armadura Sem Ninguém',lv:7,tr:2,vs:['fant',-2],fx:['best'],bad:'Ela queria companhia para o seu melhor item. Perca-o.'},
gargula:{t:'mon',n:'Gárgula de Plantão',lv:8,tr:2,fl:1,fx:['fame','fame'],bad:'Multa por barulho após as dez. Perca 2 de Fama.'},
cobrador:{t:'mon',n:'Cobrador do Além',lv:9,tr:3,vs:['azul',4],fx:['best','fame'],bad:'Os juros correram enquanto você corria. Perca o melhor item e 1 de Fama.'},
tapete:{t:'mon',n:'Tapete Vira-Casaca',lv:9,tr:3,fl:-1,fx:['feet','fame'],bad:'Puxou a si mesmo. Perca os calçados e 1 de Fama.'},
cozin:{t:'mon',n:'Cozinheira Invisível',lv:10,tr:3,vs:['pad',4],fx:['hand0'],bad:'Usou sua mão inteira no refogado. Descarte todas as cartas da mão.'},
lustre:{t:'mon',n:'Lustre Dramático',lv:11,tr:3,vs:['acro',4],fx:['head','fame','fame'],bad:'Desabou em prantos, e em você. Perca o item da cabeça e 2 de Fama.'},
coelho:{t:'mon',n:'Coelho Contábil',lv:12,tr:3,fx:['min'],bad:'Fez a média por baixo. Sua Fama vira a menor da mesa.'},
morcego:{t:'mon',n:'Condomínio de Morcegos',lv:13,tr:3,calm:3,vs:['pomb',4],fx:['fame','fame'],bad:'Assembleia extraordinária em cima de você. Perca 2 de Fama.'},
piano:{t:'mon',n:'Piano Carnívoro',lv:14,tr:4,calm:3,fx:['hand','hand','fame'],bad:'Mordeu em dó maior. Perca tudo que está nas mãos e 1 de Fama.'},
fiador:{t:'mon',n:'Fantasma do Fiador',lv:15,tr:4,fm:2,calm:4,vs:['fant',4],fx:['gear'],bad:'Você assinou sem ler. Perca todos os itens equipados.'},
hidra:{t:'mon',n:'Hidra de Protocolo',lv:16,tr:4,fm:2,calm:4,vs:['desp',-3],fx:['fame','fame','fame'],bad:'Para cada guichê fechado abrem dois. Perca 3 de Fama.'},
umidade:{t:'mon',n:'Dona Umidade',lv:17,tr:4,fm:2,calm:4,vs:['brejo',-3],fx:['bust'],bad:'Ela sobe pelas paredes e por você. FALÊNCIA!'},
leilo:{t:'mon',n:'O Leiloeiro Final',lv:19,tr:5,fm:2,calm:5,fx:['bust'],bad:'Dou-lhe uma, dou-lhe duas... vendido! FALÊNCIA!'},
conde:{t:'mon',n:'Conde Calote em Pessoa',lv:20,tr:5,fm:2,calm:5,fl:-1,fx:['bust'],bad:'Ele repassa a dívida para você. FALÊNCIA!'},
chinelo:{t:'mon',n:'Chinelo Teleguiado',lv:1,tr:1,q:2,fx:['head'],bad:'Mirou na testa e acertou. Perca o que estiver na cabeça.'},
bolor:{t:'mon',n:'Bolor Poeta',lv:2,tr:1,q:2,vs:['brejo',-1],fx:['card'],bad:'Declamou até você largar algo. Perca 1 carta da mão.'},
ata:{t:'mon',n:'Ata Interminável',lv:3,tr:1,q:2,vs:['desp',-2],fx:['card','card'],bad:'Leu tudo desde 1850. Perca 2 cartas da mão.'},
espelho:{t:'mon',n:'Espelho Indiscreto',lv:4,tr:2,fx:['fame'],bad:'Contou para todo mundo o que viu. Perca 1 de Fama.'},
ganso:{t:'mon',n:'Ganso de Plantão',lv:5,tr:2,fl:-1,vs:['pomb',3],fx:['feet'],bad:'Bicou seu calcanhar pelo corredor inteiro. Perca os calçados.'},
relogio:{t:'mon',n:'Relógio com Hora Extra',lv:6,tr:2,fx:['hand'],bad:'Cobrou o tempo que você perdeu. Perca 1 item das mãos.'},
escada:{t:'mon',n:'Escada Indecisa',lv:7,tr:2,vs:['acro',-3],fx:['feet','fame'],bad:'Desceu quando você subia. Perca os calçados e 1 de Fama.'},
armario:{t:'mon',n:'Armário Comilão',lv:8,tr:2,fx:['body','card'],bad:'Guardou sua roupa, com gosto. Perca o que estiver no corpo e 1 carta da mão.'},
// --- Temperos de monstro
cafe:{t:'mod',n:'Tomou Café Demais',q:3,b:5,xt:1,tx:'Um monstro da briga ganha +5. Quem vencer leva 1 espólio a mais.'},
herdou:{t:'mod',n:'Herdou um Império',q:2,b:10,xt:2,tx:'Um monstro da briga ganha +10. Quem vencer leva 2 espólios a mais.'},
sono:{t:'mod',n:'Com Soninho',q:3,b:-5,xt:-1,tx:'Um monstro da briga perde 5. Dá 1 espólio a menos (mínimo 1).'},
primo:{t:'primo',n:'Trouxe o Primo',q:3,tx:'O próximo monstro do baralho de Portas entra na briga, ao lado do que já está lá.'},
// --- Azares
ag:{t:'azar',n:'Goteira Certeira',fx:['head'],tx:'Perca o que estiver na cabeça.'},
ac:{t:'azar',n:'Chão Encerado',fx:['feet'],tx:'Perca o que estiver nos pés.'},
al:{t:'azar',n:'Lavou, Encolheu',fx:['body'],tx:'Perca o que estiver no corpo.'},
am:{t:'azar',n:'Mão de Manteiga',fx:['hand'],tx:'Perca 1 item das mãos.'},
af:{t:'azar',n:'Fofoca na Corte',q:3,fx:['fame'],tx:'Perca 1 de Fama.'},
aa:{t:'azar',n:'Auditoria Surpresa',fx:['best'],tx:'Perca o item equipado de maior bônus.'},
av:{t:'azar',n:'Vento Encanado',q:2,fx:['card','card'],tx:'Perca 2 cartas da mão, no sorteio.'},
ai:{t:'azar',n:'Crise de Identidade',fx:['ori'],tx:'Perca sua Origem.'},
ad:{t:'azar',n:'Demissão por Bilhete',fx:['ofi'],tx:'Perca seu Ofício.'},
as:{t:'azar',n:'Soluço Persistente',q:2,fx:['sol'],tx:'Você tem -4 na sua próxima briga.'},
// --- Origens
brejo:{t:'ori',n:'Gente do Brejo',q:3,tx:'Escorregadio: ao falhar numa fuga, role o dado mais uma vez de graça.'},
gig:{t:'ori',n:'Cria de Gigante',q:3,tx:'Costas largas: pode usar 2 itens grandes, e cada um vale +1.'},
fant:{t:'ori',n:'Meio-Fantasma',q:3,tx:'Atravessável: quando um Azar te atinge, role o dado. Com 4 ou mais, ele passa direto.'},
azul:{t:'ori',n:'Sangue Azul Desbotado',q:3,tx:'Nome na praça: seus itens valem 50% a mais na venda.'},
// --- Ofícios
pad:{t:'ofi',n:'Padeiro de Combate',q:3,tx:'Pão dormido: uma vez por briga sua, descarte 1 carta e ganhe +3.'},
desp:{t:'ofi',n:'Despachante',q:3,tx:'Segunda via: uma vez por turno seu, troque 1 carta da mão por outra do mesmo baralho.'},
acro:{t:'ofi',n:'Acrobata Aposentado',q:3,tx:'Cambalhota: +1 em todas as fugas.'},
pomb:{t:'ofi',n:'Domador de Pombos',q:3,tx:'Revoada: quando ajuda alguém a vencer, compra 1 espólio extra do baralho.'},
// --- Itens  s: head body feet hand extra ; h: mãos ; g: grande ; o: só para
panela:{t:'item',n:'Panela de Pressão Social',s:'head',b:1,v:200},
abajur:{t:'item',n:'Abajur Heroico',s:'head',b:2,v:300},
peruca:{t:'item',n:'Peruca de Juiz',s:'head',b:3,v:400,o:'desp'},
coroa:{t:'item',n:'Coroa de Papelão',s:'head',b:3,v:400,o:'azul'},
chef:{t:'item',n:'Chapéu de Chef Blindado',s:'head',b:3,v:400,o:'pad'},
roupao:{t:'item',n:'Roupão da Vitória',s:'body',b:1,v:200},
cortina:{t:'item',n:'Cortina com Atitude',s:'body',b:2,v:400},
colete:{t:'item',n:'Colete de Tampinhas',s:'body',b:3,v:500},
barril:{t:'item',n:'Barril com Alças',s:'body',b:4,v:500,g:1,fl:-1},
colante:{t:'item',n:'Colante Rúnico',s:'body',b:3,v:500,o:'acro'},
pantufa:{t:'item',n:'Pantufas de Invasão',s:'feet',b:1,v:200},
tamanco:{t:'item',n:'Tamancos Sísmicos',s:'feet',b:2,v:400},
galocha:{t:'item',n:'Galochas de Fuga',s:'feet',b:0,fl:2,v:400},
patins:{t:'item',n:'Patins Enferrujados',s:'feet',b:1,fl:1,v:400},
colher:{t:'item',n:'Colher de Pau de Lei',s:'hand',h:1,b:1,v:200},
guarda:{t:'item',n:'Guarda-Chuva Pontudo',s:'hand',h:1,b:2,v:400},
tampa:{t:'item',n:'Tampa de Bueiro Real',s:'hand',h:1,b:2,v:300},
frig:{t:'item',n:'Frigideira Diplomática',s:'hand',h:1,b:3,v:500},
rolo:{t:'item',n:'Rolo de Massa Lendário',s:'hand',h:1,b:4,v:600,o:'pad'},
carimbo:{t:'item',n:'Carimbo da Destruição',s:'hand',h:1,b:4,v:600,o:'desp'},
estil:{t:'item',n:'Estilingue de Milho',s:'hand',h:1,b:4,v:600,o:'pomb'},
vassoura:{t:'item',n:'Vassoura de Duas Mãos',s:'hand',h:2,b:3,v:400},
corda:{t:'item',n:'Corda Bamba Portátil',s:'hand',h:2,b:5,v:600,o:'acro'},
candel:{t:'item',n:'Candelabro Pesado',s:'hand',h:2,b:4,v:600,g:1},
mastro:{t:'item',n:'Mastro de Bandeira Alheia',s:'hand',h:2,b:6,v:800,g:1,o:'gig'},
cracha:{t:'item',n:'Crachá de Visitante',s:'extra',b:1,v:200},
titulo:{t:'item',n:'Título de Nobreza Xerocado',s:'extra',b:2,v:300},
lencol:{t:'item',n:'Lençol de Família',s:'extra',b:3,v:400,o:'fant'},
girino:{t:'item',n:'Girino de Guarda',s:'extra',b:3,v:400,o:'brejo'},
ferrad:{t:'item',n:'Ferradura Usada',s:'extra',b:0,fl:1,v:300},
geladeira:{t:'item',n:'Geladeira de Mochila',s:'extra',b:3,v:500,g:1},
// --- Uso único
farinha:{t:'uso',n:'Bomba de Farinha',q:3,b:3,v:100},
reque:{t:'uso',n:'Café Requentado',q:3,b:2,v:100},
pimenta:{t:'uso',n:'Pimenta Jurídica',q:2,b:5,v:300},
grito:{t:'uso',n:'Grito Engarrafado',q:2,b:4,v:200},
confete:{t:'uso',n:'Confete Cortante',q:2,b:3,v:200},
gelatina:{t:'uso',n:'Gelatina Radioativa',q:2,b:5,v:300},
fundos:{t:'espec',k:'escape',n:'Porta dos Fundos',q:2,v:300,tx:'Na sua vez de fugir, escape de todos os monstros sem rolar o dado.'},
dado:{t:'espec',k:'dado',n:'Dado de Procedência Duvidosa',q:2,v:300,tx:'Quando sua fuga falhar, use para transformar o resultado em sucesso.'},
recibo:{t:'espec',k:'recibo',n:'Recibo de Quitação',q:2,v:500,tx:'Na sua briga, um monstro vai embora. Se era o último, você fica com os espólios, mas não ganha Fama.'},
figa:{t:'espec',k:'figa',n:'Figa de Plástico',q:3,v:200,tx:'Fica na mão. Quando um Azar te atingir, ela se quebra no lugar.'},
bau:{t:'espec',k:'bau',n:'Baú Dentro do Baú',q:2,tx:'Compre 2 espólios.'},
maoleve:{t:'espec',k:'rouba',n:'Mão Leve',q:2,tx:'Pegue 1 carta, no sorteio, da mão de outra pessoa.'},
puxada:{t:'espec',k:'puxa',n:'Puxada de Tapete',q:2,tx:'Outra pessoa perde 1 de Fama e você ganha 1. Não vale para chegar a 10.'},
bio:{t:'fama',n:'Biografia Autorizada'},
bardo:{t:'fama',n:'Suborno ao Bardo'},
medalha:{t:'fama',n:'Medalha de Participação'},
manteiga:{t:'fama',n:'Estátua de Manteiga'},
primeira:{t:'fama',n:'Capa do Jornal da Vila'}
};
const DOOR=new Set(['mon','mod','primo','azar','ori','ofi']);
for(const k in D){const d=D[k];d.id=k;d.deck=DOOR.has(d.t)?'P':'E';if(d.t==='fama')d.tx='Ganhe 1 de Fama. Não vale para chegar a 10.'}
const def=c=>D[String(c).split('#')[0]];
const SLOT={head:'Cabeça',body:'Corpo',feet:'Pés',hand:'Mãos',extra:'Extra'};
const KIND={mon:'Monstro',mod:'Tempero',primo:'Tempero',azar:'Azar',ori:'Origem',ofi:'Ofício',item:'Item',uso:'Uso único',espec:'Truque',fama:'Fama'};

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

/* ===== SALA (usada pelo servidor e pelo modo sem servidor) =====
 rec = {S:partida, ids:{segredo:id}, last:{id:hora}, next:{id:hora}, v:versão, at:hora, dono:id|null} */
const novoId=n=>{const a=globalThis.crypto.getRandomValues(new Uint8Array(n));return[...a].map(x=>(x%36).toString(36)).join('')};
const BOTS=['Dona Cotinha','Seu Nivaldo','Tia Bete','Zé Pilantra','Madame Xepa','Vô Tonico','Neide Trovão'];
const SOME=45000;
const Sala={
 nova(code,fixo){return{S:G.novo(code),ids:{},last:{},next:{},v:1,at:Date.now(),dono:null,fixo:!!fixo}},
 // quem manda na sala: quem criou; se sair, passa para a próxima pessoa conectada
 dono(r){if(r.fixo)return r.dono;const vivo=p=>p&&!p.bot&&!p.off;const d=G.P(r.S,r.dono);if(!vivo(d)){const n=r.S.players.find(vivo);if(n)r.dono=n.id}return r.dono},
 entra(r,s,o,now){const S=r.S;let id=r.ids[s];if(!id){const nm=String(o.name||'').trim().slice(0,16);
   if(S.phase==='lobby'){id=G.addPlayer(S,{id:novoId(6),name:nm,ava:o.ava}).id}
   else{const p=S.players.find(p=>!p.bot&&p.off&&p.name.toLowerCase()===nm.toLowerCase());if(!p)no('A partida já começou. Para voltar ao seu lugar, use o mesmo nome de antes.');for(const k in r.ids)if(r.ids[k]===p.id)delete r.ids[k];id=p.id}
   r.ids[s]=id;if(!r.dono)r.dono=id}
  Sala.visto(r,id,now);r.v++;return id},
 visto(r,id,now){r.last[id]=now;const p=G.P(r.S,id);if(p&&p.off){p.off=false;G.say(r.S,p.name+' voltou.');r.v++;return true}return false},
 sai(r,s){const id=r.ids[s],p=id&&G.P(r.S,id);if(!p)return;if(r.S.phase==='lobby'){delete r.ids[s];r.S.players=r.S.players.filter(q=>q!==p);G.say(r.S,p.name+' saiu da sala.')}else{p.off=true;r.last[id]=0;G.say(r.S,p.name+' saiu. O piloto automático assumiu.')}r.v++},
 faz(r,id,a,now){const S=r.S;if(!a||typeof a!=='object')no('Jogada inválida.');
  if(['start','bot','tira','auto'].includes(a.k)){if(Sala.dono(r)!==id)no('Só quem comanda a sala pode fazer isso.');
   if(a.k==='start'){if(!['lobby','over'].includes(S.phase))no('A partida já está rolando.');G.start(S);r.next={}}
   if(a.k==='bot'){const N=BOTS.filter(n=>!S.players.some(p=>p.name===n));G.addPlayer(S,{id:novoId(6),name:N[rnd(N.length)]||'Bot',ava:avaSorte(),bot:true})}
   if(a.k==='tira'){if(S.phase!=='lobby'||a.id===id)no('Agora não.');S.players=S.players.filter(p=>p.id!==a.id);for(const k in r.ids)if(r.ids[k]===a.id)delete r.ids[k]}
   if(a.k==='auto'){const p=G.P(S,a.id);if(!p||p.bot)no('Agora não.');p.auto=!p.auto;G.say(S,p.name+(p.auto?' está no piloto automático.':' voltou a jogar.'))}
  }else G.act(S,id,a,now);r.v++},
 // passa o tempo: prazos, quedas de conexão e bots. Devolve true se algo mudou
 bate(r,now,eu){const S=r.S,v0=r.v;
  if(!eu){const buraco=now-r.at;if(buraco>25000){for(const p of S.players)if(!p.off)r.last[p.id]=now;const b=S.cb;if(b)for(const x of[b.ready,b.offer,b.fl])if(x)x.until=Math.max(x.until,now+8000)}}
  if(S.phase==='over')return false;
  for(const p of S.players)if(!p.bot&&p.id!==eu&&!p.off&&now-(r.last[p.id]||0)>SOME){p.off=true;r.v++;if(S.phase!=='lobby')G.say(S,p.name+' perdeu a conexão. O piloto automático assumiu.')}
  if(S.phase==='lobby')return r.v!==v0;
  if(S.players.every(p=>p.bot||p.off))return r.v!==v0;
  if(G.tick(S,now))r.v++;
  if(S.phase!=='over')for(const p of S.players)if(p.bot||p.off||p.auto){const a=G.bot(S,p);if(!a){delete r.next[p.id];continue}if(!r.next[p.id]){r.next[p.id]=now+(S.cb?900:450)+rnd(700);r.sujo=true;continue}if(now<r.next[p.id])continue;delete r.next[p.id];try{G.act(S,p.id,a,now)}catch(e){console.error(e.message,a)}r.v++;break}
  return r.v!==v0},
 // próxima hora em que bate() tem algo a fazer
 proxima(r){const S=r.S,b=S.cb,t=Object.values(r.next);if(S.phase==='over')return 9e15;if(b)for(const x of[b.ready,b.offer,b.fl])if(x)t.push(x.until);for(const p of S.players)if(!p.bot&&!p.off)t.push((r.last[p.id]||0)+SOME);return Math.min(9e15,...t)},
 visao(r,id,now){const S=G.view(r.S,id),b=S.cb;S.v=r.v;S.host=Sala.dono(r);const L=x=>x&&{...x,left:Math.max(0,x.until-now)};if(b)S.cb={...b,ready:L(b.ready),offer:L(b.offer),fl:L(b.fl)};return S}
};

module.exports={D,G,Sala,Regra,novoId};
