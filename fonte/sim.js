const fs=require('fs'),vm=require('vm');
const ctx=vm.createContext({console,Math,Date,Set,Object,JSON});
vm.runInContext(fs.readFileSync('cards.js','utf8')+fs.readFileSync('engine.js','utf8')+`
let st={g:0,turns:[],stuck:0,err:{},fz:0,bust:0};const cnt=S=>S.doors.length+S.trs.length+S.dd.length+S.td.length+S.players.reduce((a,p)=>a+p.hand.length+p.gear.length+!!p.ori+!!p.ofi,0)+(S.cb?S.cb.mons.reduce((a,m)=>a+1+m.mods.length,0)+S.cb.used.length:0);
for(let g=0;g<1500;g++){const S=G.novo('T'),np=2+g%7;for(let i=0;i<np;i++)G.addPlayer(S,{id:'p'+i,name:'P'+i,bot:1});G.start(S);const tot=cnt(S);let n=0,idle=0;const fuzz=g%2;
 while(S.phase!=='over'&&n++<20000){let did=0;for(const p of shuf([...S.players])){
   if(fuzz&&rnd(12)===0&&p.hand.length){const o=G.opts(S,p,p.hand[rnd(p.hand.length)]);if(o.length){const a=o[rnd(o.length)].a;st.fz++;try{G.act(S,p.id,a)}catch(e){st.err['FZ '+a.k+' '+e.message]=(st.err['FZ '+a.k+' '+e.message]||0)+1}did=1;if(S.phase==='over')break}}
   const a=G.bot(S,p);if(a){try{G.act(S,p.id,a);did=1}catch(e){const k=a.k+' '+(a.c||'')+' '+e.message;st.err[k]=(st.err[k]||0)+1;if(!(e instanceof Regra))throw e}}if(S.phase==='over')break}
   if(cnt(S)!==tot)throw Error('carta sumiu '+tot+' '+cnt(S)+JSON.stringify(S.log.slice(-4)));
   for(const p of S.players)if(p.fame<1||p.fame>10)throw Error('fama');
   if(!did&&!G.tick(S,Date.now()+1e6)&&++idle>5){st.stuck++;break}}
 st.g++;st.turns.push(S.round);JSON.stringify(G.view(S,'p0'))}
st.turns.sort((a,b)=>a-b);console.log(st.g,'partidas; travadas',st.stuck,'; jogadas aleatorias',st.fz,'; rodadas mediana',st.turns[st.g>>1],'max',st.turns.at(-1));console.log(st.err);
const q=t=>Object.values(D).filter(d=>d.deck===t).reduce((a,d)=>a+(d.q||1),0);console.log('portas',q('P'),'espolios',q('E'),'tipos',Object.keys(D).length);`,ctx);
