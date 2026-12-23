// versão para o GitHub: guarda no próprio aparelho e baixa pelo navegador
(()=>{
const LINK='https://claude.ai/artifact/31Ffp2DxBb3GR3XnVUpLnC',K='radar-achados:';
const mem={};const ler=c=>{try{return JSON.parse(localStorage.getItem(K+c))||mem[c]||null}catch{return mem[c]||null}},gravar=(c,v)=>{mem[c]=v;try{localStorage.setItem(K+c,JSON.stringify(v))}catch{}};
if(!ler('produtos'))gravar('produtos',window.__MINERADOS||{});
const ouv={};const avisa=c=>(ouv[c]||[]).forEach(f=>f({docs:Object.values(ler(c)||{}).map(d=>({data:()=>d}))}));
const doc=(c,i)=>({get:async()=>{const d=(ler(c)||{})[i];return{exists:!!d,data:()=>d}},set:async v=>{const o=ler(c)||{};o[i]=v;gravar(c,o);avisa(c)},delete:async()=>{const o=ler(c)||{};delete o[i];gravar(c,o);avisa(c)}});
const db={doc:p=>doc(...p.split('/')),collection:c=>({doc:i=>doc(c,i),onSnapshot:f=>{(ouv[c]||=[]).push(f);setTimeout(()=>avisa(c))}})};
const downloads={save:async({filename,data})=>{const a=document.createElement('a'),u=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}};
window.claude={use:async n=>n==='db'?db:n==='downloads'?downloads:null};
const ia=e=>{e.preventDefault();e.stopImmediatePropagation();const v=document.getElementById('aviso');v.hidden=false;v.innerHTML='Essa parte usa a IA do Claude e só funciona na versão de lá. <a style="color:#fff;font-weight:700" target="_blank" rel="noopener" href="'+LINK+'">Abrir no Claude</a>';scrollTo({top:0,behavior:'smooth'})};
document.addEventListener('click',e=>{if(e.target.closest?.('#sug,#gerar,[data-perg]'))ia(e)},true);
async function minera(){
  const v=document.getElementById('aviso'),b=document.getElementById('minerar'),ja=ler('vistos')||{},P=(window.__POOL||[]).filter(p=>!ja[p.id]);v.hidden=false;
  if(!P.length){v.textContent='Você já viu todos os produtos minerados. Peça uma nova mineração na conversa com o Claude.';return}
  b.disabled=true;b.textContent='Minerando...';
  // um de cada ambiente por vez, começando pelos mais vendidos
  const G={};P.sort((a,b)=>b.vol-a.vol||b.nota-a.nota).forEach(p=>(G[p.cat]||=[]).push(p));const T=[];while(T.length<8&&T.length<P.length)for(const c in G){const p=G[c].shift();if(p&&T.length<8)T.push(p)}
  for(const {link,...p} of T){await db.collection('links').doc('n'+p.n).set({k:'n'+p.n,link});await db.collection('produtos').doc(p.id).set({...p,dia:new Date().toLocaleDateString('sv')});ja[p.id]=1}
  gravar('vistos',ja);setTimeout(()=>{b.disabled=false;b.textContent='Minerar agora';v.textContent=T.length+' produtos novos, já com o seu link: '+T.map(p=>p.nome).join(', ')+'. Restam '+(P.length-T.length)+' minerados na fila.';scrollTo({top:0,behavior:'smooth'})},700)}
document.addEventListener('click',e=>{if(e.target.closest?.('#minerar')){e.preventDefault();e.stopImmediatePropagation();minera()}},true);
document.addEventListener('submit',e=>{if(e.target.id==='fchat')ia(e)},true);
})();
