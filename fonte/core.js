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
   if(S.phase==='lobby'){id=G.addPlayer(S,{id:novoId(6),name:nm,ava:Number(o.ava)&7}).id}
   else{const p=S.players.find(p=>!p.bot&&p.off&&p.name.toLowerCase()===nm.toLowerCase());if(!p)no('A partida já começou. Para voltar ao seu lugar, use o mesmo nome de antes.');for(const k in r.ids)if(r.ids[k]===p.id)delete r.ids[k];id=p.id}
   r.ids[s]=id;if(!r.dono)r.dono=id}
  Sala.visto(r,id,now);r.v++;return id},
 visto(r,id,now){r.last[id]=now;const p=G.P(r.S,id);if(p&&p.off){p.off=false;G.say(r.S,p.name+' voltou.');r.v++;return true}return false},
 sai(r,s){const id=r.ids[s],p=id&&G.P(r.S,id);if(!p)return;if(r.S.phase==='lobby'){delete r.ids[s];r.S.players=r.S.players.filter(q=>q!==p);G.say(r.S,p.name+' saiu da sala.')}else{p.off=true;r.last[id]=0;G.say(r.S,p.name+' saiu. O piloto automático assumiu.')}r.v++},
 faz(r,id,a,now){const S=r.S;if(!a||typeof a!=='object')no('Jogada inválida.');
  if(['start','bot','tira','auto'].includes(a.k)){if(Sala.dono(r)!==id)no('Só quem comanda a sala pode fazer isso.');
   if(a.k==='start'){if(!['lobby','over'].includes(S.phase))no('A partida já está rolando.');G.start(S);r.next={}}
   if(a.k==='bot'){const N=BOTS.filter(n=>!S.players.some(p=>p.name===n));G.addPlayer(S,{id:novoId(6),name:N[rnd(N.length)]||'Bot',ava:rnd(8),bot:true})}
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
