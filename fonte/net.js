/* ===== SINCRONIZAÇÃO =====
 1) Com banco de dados na Vercel: a sala vive no servidor (classe Remoto).
 2) Sem banco de dados, plano B: quem cria a sala roda o jogo; os outros mandam jogadas e recebem a própria visão da mesa.
 As mensagens passam por um retransmissor MQTT público e gratuito (nada fica guardado nele).
 A 1ª letra do código da sala diz qual retransmissor usar. Para trocar, edite RELAYS. */
const RELAYS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt','wss://test.mosquitto.org:8081/mqtt'];
{const r=new URLSearchParams(location.search).get('relay');if(r&&/^wss?:\/\/(localhost|127\.0\.0\.1)[:/]/.test(r))RELAYS.fill(r)}
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ',BASE='castelo-falido/v1/';
const relayOf=code=>RELAYS[ABC.indexOf(code[0])%RELAYS.length];
// tenta os retransmissores em ordem e fica com o primeiro que responder
const achaRelay=()=>new Promise(ok=>{const ms=[];let fim=false;const pronto=i=>{if(fim)return;fim=true;ms.forEach(m=>m.close());ok(i)};
 RELAYS.forEach((u,i)=>setTimeout(()=>{if(!fim)ms.push(new Mqtt(u,BASE+'teste/'+uid(8),()=>{},up=>up&&pronto(i)))},i*2000));setTimeout(()=>pronto(-1),16000)});
const uid=novoId;
const enc=new TextEncoder,decd=new TextDecoder;
class Mqtt{ // cliente MQTT 3.1.1 mínimo sobre WebSocket (QoS 0)
 constructor(url,topic,onMsg,onState){Object.assign(this,{url,topic,onMsg,onState,up:false,dead:false,wait:800});this.open()}
 open(){let ws;try{ws=new WebSocket(this.url,'mqtt')}catch(e){return this.retry()}this.ws=ws;ws.binaryType='arraybuffer';let buf=new Uint8Array(0);
  this.guard=setTimeout(()=>ws.close(),9000);
  ws.onopen=()=>this.send(0x10,[...this.str('MQTT'),4,2,0,30,...this.str('cf'+uid(16))]);
  ws.onmessage=e=>{const n=new Uint8Array(e.data),j=new Uint8Array(buf.length+n.length);j.set(buf);j.set(n,buf.length);buf=j;
   for(;;){if(buf.length<2)return;let l=0,m=1,i=1,b;do{if(i>=buf.length)return;b=buf[i++];l+=(b&127)*m;m*=128}while(b&128);if(buf.length<i+l)return;const t=buf[0]>>4,d=buf.slice(i,i+l);buf=buf.slice(i+l);
    if(t===2){if(d[1]!==0){ws.close();return}this.send(0x82,[0,1,...this.str(this.topic),0])}
    else if(t===9){clearTimeout(this.guard);this.up=true;this.wait=800;this.pt=setInterval(()=>this.send(0xC0,[]),20000);this.onState(true)}
    else if(t===3){const tl=d[0]*256+d[1];try{this.onMsg(JSON.parse(decd.decode(d.slice(2+tl))))}catch(x){if(!(x instanceof SyntaxError))console.error(x)}}}};
  ws.onclose=()=>{clearTimeout(this.guard);clearInterval(this.pt);if(this.dead)return;this.up=false;this.onState(false);this.retry()}}
 retry(){this.wait=Math.min(this.wait*1.7,8000);this.rt=setTimeout(()=>this.dead||this.open(),this.wait)}
 str(s){const b=enc.encode(s);return[b.length>>8,b.length&255,...b]}
 send(h,body){if(!this.ws||this.ws.readyState!==1)return;const o=[h];let l=body.length;do{let b=l%128;l=Math.floor(l/128);o.push(l?b|128:b)}while(l);const u=new Uint8Array(o.length+body.length);u.set(o);u.set(body,o.length);this.ws.send(u)}
 pub(topic,obj){if(!this.up)return;const t=this.str(topic),b=enc.encode(JSON.stringify(obj)),u=new Uint8Array(t.length+b.length);u.set(t);u.set(b,t.length);this.send(0x30,u)}
 close(){this.dead=true;clearTimeout(this.rt);clearInterval(this.pt);try{this.ws.close()}catch(e){}}
}
const store={get(k,s=localStorage){try{return JSON.parse(s.getItem(k))}catch(e){return null}},set(k,v,s){try{(s||localStorage).setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
// relógio que não adormece quando a aba fica em segundo plano
const clock=(fn,ms)=>{let w,t;try{w=new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),${ms})`])));w.onmessage=fn;w.onerror=()=>{if(!t)t=setInterval(fn,ms)}}catch(e){t=setInterval(fn,ms)}return()=>{w&&w.terminate();clearInterval(t)}};

class Host{ // a sala roda neste aparelho (treino ou site sem banco de dados)
 constructor({rec,online,onView,onErr,onNet}){Object.assign(this,{rec,me:rec.dono,online,onView,onErr,onNet,up:!online});
  if(online)this.net=new Mqtt(relayOf(rec.S.code),BASE+rec.S.code+'/h',m=>this.hear(m),up=>{this.up=up;onNet(up);if(up)this.push()});
  for(const p of rec.S.players)rec.last[p.id]=Date.now();this.stop=clock(()=>this.beat(),350)}
 sidOf(id){return Object.keys(this.rec.ids).find(s=>this.rec.ids[s]===id)}
 to(sid,m){this.net&&sid&&this.net.pub(BASE+this.rec.S.code+'/p/'+sid,m)}
 push(){const r=this.rec,now=Date.now();for(const s in r.ids)if(r.ids[s]!==this.me)this.to(s,{t:'v',id:r.ids[s],S:Sala.visao(r,r.ids[s],now)});this.onView(Sala.visao(r,this.me,now));if(this.online)store.set('cf_host',{rec:r,at:now})}
 act(id,a){const sx=a&&a.k==='tira'?this.sidOf(a.id):null;try{Sala.faz(this.rec,id,a,Date.now());if(sx)this.to(sx,{t:'x',m:'Você saiu da sala.'});this.push()}catch(e){if(!(e instanceof Regra))console.error(e);const m=e instanceof Regra?e.message:'Algo deu errado com essa jogada.';id===this.me?this.onErr(m):this.to(this.sidOf(id),{t:'e',m})}}
 do(a){this.act(this.me,a)}
 hear(m){const r=this.rec,now=Date.now();if(!m||typeof m.s!=='string'||!/^[a-z0-9]{16}$/.test(m.s))return;
  if(m.t==='j'){try{Sala.entra(r,m.s,m,now)}catch(e){return this.to(m.s,{t:'x',m:e.message})}return this.push()}
  const id=r.ids[m.s];if(!id)return this.to(m.s,{t:'x',m:'Você não está mais nesta sala.'});
  if(m.t==='q'){Sala.sai(r,m.s);return this.push()}
  const back=Sala.visto(r,id,now);if(m.t==='a')this.act(id,m.a);else if(back)this.push();else if(m.v!==r.v)this.to(m.s,{t:'v',id,S:Sala.visao(r,id,now)});else this.to(m.s,{t:'o'})}
 beat(){const now=Date.now();if(!this.up){for(const p of this.rec.S.players)this.rec.last[p.id]=now;return}if(Sala.bate(this.rec,now,this.me))this.push()}
 leave(){if(this.online)for(const s in this.rec.ids)this.to(s,{t:'x',m:'Quem criou a sala encerrou a partida.'});this.stop();store.del('cf_host');setTimeout(()=>this.net&&this.net.close(),400)}
}
/* Sala no servidor (Vercel): cada aparelho só pergunta "mudou algo?" e manda as próprias jogadas. */
const API='api/sala';
const temServidor=(()=>{let p;return()=>p||(p=(async()=>{if(!/^http/.test(location.protocol))return false;try{const c=new AbortController;setTimeout(()=>c.abort(),7000);const r=await fetch(API,{signal:c.signal,cache:'no-store'});return r.ok&&(await r.json()).ok===true}catch(e){return false}})().then(x=>{if(!x)p=null;return x}))})();
const chama=async m=>{const c=new AbortController,t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(m),signal:c.signal,cache:'no-store'});const j=await r.json();if(j.f)throw Error('servidor');return j}finally{clearTimeout(t)}};
class Remoto{
 constructor({code,sid,onView,onErr,onNet,onOut}){Object.assign(this,{code,sid,onView,onErr,onNet,onOut,v:-1,fim:false,falhas:0,vivo:Date.now(),fila:Promise.resolve(),mudou:Date.now()});
  this.acorda=()=>{if(!document.hidden){this.vivo=0;this.gira(0)}};document.addEventListener('visibilitychange',this.acorda);addEventListener('online',this.acorda);this.gira(300)}
 gira(ms){clearTimeout(this.t);if(this.fim)return;this.t=setTimeout(()=>this.pergunta(),ms)}
 ritmo(){if(this.falhas)return Math.min(1000*2**this.falhas,8000);const q=Date.now()-this.mudou;return this.fase==='over'?4000:this.fase==='lobby'?1800:q>120000?2500:q>30000?1600:1000}
 recebe(j){if(this.fim)return;this.falhas=0;this.onNet(true);if(j.x){this.leave(true);return this.onOut(j.x)}if(j.S&&j.S.v>=this.v){const novo=j.S.v>this.v;this.v=j.S.v;this.fase=j.S.phase;if(novo){this.mudou=Date.now();this.onView(j.S,j.id)}}if(j.e)this.onErr(j.e)}
 async pergunta(){if(this.fim||document.hidden||this.ocupado)return;this.ocupado=true;const n=Date.now(),vivo=n-this.vivo>14000;if(vivo)this.vivo=n;
  try{this.recebe(await chama({t:'p',s:this.sid,c:this.code,v:this.v,vivo:vivo||undefined}))}catch(e){if(vivo)this.vivo=0;if(++this.falhas>1)this.onNet(false)}this.ocupado=false;this.gira(this.ritmo())}
 do(a){this.fila=this.fila.then(async()=>{if(this.fim)return;try{this.recebe(await chama({t:'a',s:this.sid,c:this.code,a}));this.vivo=Date.now();this.gira(700)}catch(e){this.onErr('A jogada pode não ter chegado. Confira a mesa e tente de novo.');this.gira(200)}})}
 leave(quieto){this.fim=true;clearTimeout(this.t);document.removeEventListener('visibilitychange',this.acorda);removeEventListener('online',this.acorda);if(!quieto)chama({t:'q',s:this.sid,c:this.code}).catch(()=>{})}
}
class Guest{
 constructor({code,sid,name,ava,onView,onErr,onNet,onOut}){Object.assign(this,{code,sid,name,ava,onView,onErr,onNet,onOut,v:-1,in:false,heard:0,ok:null});const t0=Date.now();
  this.net=new Mqtt(relayOf(code),BASE+code+'/p/'+sid,m=>this.hear(m),up=>{if(up)this.join();else this.state(false)});
  this.stop=clock(()=>{const n=Date.now();if(!this.in&&n-t0>16000){this.leave();onOut('Não achei essa sala. Confira o código e se quem criou está com o jogo aberto.');return}
   if(this.net.up)this.in?this.pub({t:'p',v:this.v}):this.join();if(this.in&&n-this.heard>16000)this.state(false)},4000)}
 state(ok){if(ok!==this.ok){this.ok=ok;this.onNet(ok)}}
 pub(m){this.net.pub(BASE+this.code+'/h',{s:this.sid,...m})}
 join(){this.pub({t:'j',name:this.name,ava:this.ava})}
 hear(m){this.heard=Date.now();this.state(true);if(m.t==='v'){this.in=true;this.v=m.S.v;this.onView(m.S,m.id)}else if(m.t==='e')this.onErr(m.m);else if(m.t==='x'){this.leave(true);this.onOut(m.m)}}
 do(a){if(!this.net.up)return this.onErr('Sem conexão. Tentando voltar...');this.pub({t:'a',a})}
 leave(quiet){if(!quiet)this.pub({t:'q'});this.stop();setTimeout(()=>this.net.close(),300)}
}
