/* Servidor das salas (função da Vercel). O estado fica no Redis (Upstash) e expira 24 h após a última jogada. */
const {Sala,G,Regra,novoId}=require('./_jogo.js');
const URL_=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL,TOKEN=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN;
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ',TTL='86400';
async function redis(...cmd){const r=await fetch(URL_,{method:'POST',headers:{Authorization:'Bearer '+TOKEN,'Content-Type':'application/json'},body:JSON.stringify(cmd)});const j=await r.json();if(j.error)throw Error('redis: '+j.error);return j.result}
// valor guardado: "versãoDeGravação|versãoDaMesa|próximaHora|json"
const LER=`local c=redis.call('GET',KEYS[1]) if not c then return '' end local g,v,t=string.match(c,'^(%d+)|(%d+)|(%d+)|') if v==ARGV[1] and tonumber(ARGV[2])<tonumber(t) then return '=' end return c`;
const GRAVAR=`local c=redis.call('GET',KEYS[1]) local g='0' if c then g=string.match(c,'^(%d+)') end if g~=ARGV[1] then return 0 end redis.call('SET',KEYS[1],ARGV[2],'EX',ARGV[3]) return 1`;
const chave=c=>'castelo:'+c;
const abre=t=>{const m=/^(\d+)\|\d+\|\d+\|/.exec(t);return{g:+m[1],r:JSON.parse(t.slice(m[0].length))}};
const grava=(code,g,r,now)=>{r.at=now;delete r.sujo;return redis('EVAL',GRAVAR,'1',chave(code),String(g),`${g+1}|${r.v}|${Sala.proxima(r)}|${JSON.stringify(r)}`,TTL)};
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');const out=(o,c=200)=>res.status(c).json(o);
 if(req.method!=='POST')return out({ok:!!(URL_&&TOKEN)});
 if(!URL_||!TOKEN)return out({x:'O banco de dados das salas ainda não foi ligado.'},503);
 try{const m=typeof req.body==='string'?JSON.parse(req.body):req.body||{};const s=m.s;
  if(typeof s!=='string'||!/^[a-z0-9]{16}$/.test(s))return out({x:'Pedido inválido.'},400);
  if(m.t==='cria'){for(let i=0;i<6;i++){const code=Array.from(globalThis.crypto.getRandomValues(new Uint8Array(5)),x=>ABC[x%24]).join(''),r=Sala.nova(code),now=Date.now(),id=Sala.entra(r,s,m,now);if(await grava(code,0,r,now))return out({code,id,S:Sala.visao(r,id,now)})}return out({e:'Tente de novo.'})}
  const code=String(m.c||'');if(!/^[A-HJ-NP-Z]{5}$/.test(code))return out({x:'Código inválido.'});
  for(let i=0;i<8;i++){const now=Date.now(),passivo=m.t==='p'&&!m.vivo;
   const t=await redis('EVAL',LER,'1',chave(code),passivo?String(m.v|0):'-',String(now));
   if(!t)return out({x:'Não achei essa sala. Confira o código.'});if(t==='=')return out({});
   const{g,r}=abre(t);let id=r.ids[s],erro=null,muda=Sala.bate(r,now)||!!r.sujo;
   try{if(m.t==='j'){id=Sala.entra(r,s,m,now);muda=true}
    else if(!id)return out({x:'Você não está mais nesta sala.'});
    else if(m.t==='q'){Sala.sai(r,s);muda=true}
    else if(m.t==='a'){Sala.visto(r,id,now);Sala.faz(r,id,m.a,now);muda=true}
    else if(m.vivo){Sala.visto(r,id,now);muda=true}
   }catch(e){if(!(e instanceof Regra))throw e;if(m.t==='j')return out({x:e.message});erro=e.message}
   if(muda&&!await grava(code,g,r,now)){await new Promise(k=>setTimeout(k,15+Math.random()*60));continue}
   if(m.t==='q')return out({});return out({id,S:Sala.visao(r,id,now),...(erro&&{e:erro})})}
  return out({e:'Muita gente jogando ao mesmo tempo. Tente de novo.'})
 }catch(e){console.error(e);return out({f:1},500)}};
