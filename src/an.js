/* ---------- Mükemmel an: beklet, sustur, ver. Başlangıç, geçiş ve bitişler ---------- */
// k: önceki bölümün katmanları, a: anın katmanları, x: geçiş sesi, g: sessizlik (96 = bir vuruş)
const ANK={pat:{n:'Patlama',d:'Trampet hızlanır, her şey susar, hepsi birden girer.',c:'#e3402a',ger:'ak ar vo',an:'dr bs ak me ar vo',x:'yuk',g:96,sw:1,ic:'<path d="M50 4 60 32 88 14 72 42 98 52 70 60 84 90 56 72 46 98 38 70 8 84 26 56 2 46 30 38 14 10 42 30Z"/>'},
 duy:{n:'Duygulu',d:'Davul çekilir, uzun bir nefes, sonra ezgi ve insan sesi.',c:'#1d4ed8',ger:'ak vo',an:'dr bs ak me vo',x:'ters',g:192,sw:0,ic:'<path d="M50 6C62 30 84 48 84 68A34 30 0 0 1 16 68C16 48 38 30 50 6Z"/>'},
 dans:{n:'Dans',d:'Ritim bir anlığına kesilir, tomlarla geri döner.',c:'#0b8550',ger:'dr ar me',an:'dr bs me ar vo',x:'dol',g:48,sw:0,ic:'<path d="M6 62 28 22 44 58 62 10 74 54 94 30 88 92 12 90Z"/>'},
 soz:{n:'Söz',d:'Bir ölçü boyunca yalnız insan sesi kalır, ardından parça girer.',c:'#cf2a7b',ger:'dr ak me',an:'dr bs ak me ar vo',x:'rulo',g:384,sw:0,ic:'<path d="M10 14 90 8 94 64 58 66 36 94 38 68 6 66Z"/>'}};
const BAS={ritim:['Ritimle','Yalnız davul başlar.','dr',0],uzak:['Uzaktan','Boğuk başlar, yavaşça yaklaşır.','dr ak ar',1],ses:['İnsan sesiyle','Akor ve ses, davul yok.','ak vo',0],kanca:['Doğrudan ezgiyle','İlk saniyede ana ezgiyi duyurur.','dr bs ak me',0]};
const BIT={sert:['Tek vuruş','Her şey bir vuruşla kesilir.'],son:['Yavaşça söner','Ses son bölüm boyunca kısılır.'],kaset:['Kaset durur','Son ölçüde perde düşer ve durur.'],dongu:['Başa bağlanır','Video başa sarınca parça kesintisiz sürer.']};
const GEC={yuk:'Yükselen ses',rulo:'Trampet rulosu',ters:'Ters zil',dol:'Tom dolgusu'};
const moD=(p=P)=>p.ez.mo||{k:'',w:GEN[p.ez.g].soz===0?0:1,len:'kisa',st:'uzak',en:'dongu'};
const secT=(p=P)=>{let b=0;return p.ez.sec.map(s=>{const x=b;b+=s.len;return x})};
// sessizlikler: [başlangıç, bitiş] vuruş zamanı
const gapsL=()=>{const z=P.ez;if(!z||!P.clips.length)return[];const B=secT(),o=[];z.sec.forEach((s,i)=>{if(s.g&&i<z.sec.length-1){const e=(B[i]+s.len)*BAR;o.push([e-s.g,e])}});return o};
const songB=()=>P.ez?P.ez.sec.reduce((a,s)=>a+s.len,0)*BAR:0;
// andan önceki bölüm yavaşça kısılır, an gelince ses tam açılır; aradaki fark patlamayı büyütür
const fadeF=t=>{const z=P.ez;if(!z||!z.mo)return 1;const B=secT();for(let i=1;i<z.sec.length;i++)if(z.sec[i].m&&t>=B[i-1]*BAR&&t<B[i]*BAR)return 1-.38*(t/BAR-B[i-1])/z.sec[i-1].len;if(z.mo.en!=='son')return 1;const e=songB(),a=e-z.sec[z.sec.length-1].len*BAR;return t<a?1:t>=e?0:Math.max(0,1-(t-a)/(e-a))**1.5};
const tapeW=()=>{const z=P.ez;if(!z||!z.mo||z.mo.en!=='kaset')return null;const e=songB();return[e-BAR,e]};
// kaset yavaşlaması: çalan bütün kaynakların perdesi birlikte düşer
function tapeV(V,at,a,b,now){if(!V||V.tp)return;V.tp=1;const s=Math.max(a,at,now),f=x=>-3600*Math.min(1,Math.max(0,(x-a)/(b-a)))**1.4;for(const q of V.src){const d=q.detune;if(!d||!q.start)continue;const o=d.value||0;d.setValueAtTime(o+f(s),s);for(let i=1;i<=8;i++)d.linearRampToValueAtTime(o+f(s+(b-s)*i/8),s+(b-s)*i/8)}V.kill(b)}
// tekrarlarda çeşitleme: 8 ölçüde bir kick yerine trampet dolgusu; anın ikinci yarısında ve ikinci anda ezgiye üst oktav
function cesit(f){const z=P.ez;if(!z||!z.mo||!z.mo.k||z.mo.va===0)return f;const B=secT(),R={};for(const l of z.lay)l.c.forEach((c,i)=>R[c]=[l.r,i]);const ilk=z.sec.findIndex(s=>s.m),D=LC(LY('dr'))[1];
 return(h,n,t,l,x)=>{const q=R[h.id];if(!q)return f(h,n,t,l,x);let i=B.length-1;while(i>0&&B[i]*BAR>t+1)i--;const s=z.sec[i],o=t-B[i]*BAR;
  if(q[0]==='dr'&&q[1]===0&&D&&s.len>=8&&o%3072>=2976&&!s.g){f(D,{...n,k:60,v:.6},t,24,x);if((t+48)%96<48)f(D,{...n,k:60,v:.75},t+12,12,x);return}
  f(h,n,t,l,x);
  if(q[0]==='me'&&s.m&&!h.p.mono&&(i>ilk||o>=1536&&s.len>4)&&n.k<92)f(h,{...n,k:n.k+12,v:n.v*.5},t,l,x)}}
/* geçiş desenleri */
function xCh(p,k,ins,o){const x=p.ez.xp=p.ez.xp||{};let c=p.ch.find(c=>c.id===x[k]);if(!c){c=addCh(p,ins,o);x[k]=c.id;if(typeof G!=='undefined'&&G&&p===P)syncG(G)}return c.id}
function xPat(p,k,name,bars){const x=p.ez.xp=p.ez.xp||{};let q=p.pat.find(q=>q.id===x[k]);if(!q){q=addPat(p,name,bars);x[k]=q.id}q.d={};return q}
function gecPat(p,k){const z=p.ez;if(k==='yuk'||!GEC[k])return z.fx;const q=xPat(p,k,GEC[k],4),bpm=p.bpm*(1-(p.sl||0));
 if(k==='rulo'){const c=xCh(p,'crulo','s909',{col:COL[6],vol:.55,rev:.25,name:'Trampet rulosu'}),l=[];for(let t=768;t<1536;t+=t<1152?48:t<1440?24:12)l.push(N(t,12,60+Math.floor((t-768)/192),.25+.6*(t-768)/768));q.d[c]=l}
 if(k==='ters'){const c=xCh(p,'cters','rcr',{col:COL[6],vol:.8,rev:.35});q.d[c]=[N(Math.max(0,Math.round((1536-2.6*bpm*1.6)/6)*6),1536,60,.9)]}
 if(k==='dol'){const c=xCh(p,'cdol','tom',{col:COL[6],vol:.8,rev:.2,name:'Tom dolgusu'});q.d[c]=[[1152,64],[1200,64],[1248,60],[1272,60],[1296,60],[1344,57],[1368,57],[1392,55],[1416,55],[1440,52],[1464,52],[1488,50],[1512,50]].map(([t,n],i)=>N(t,24,n,.55+i*.03))}
 return q.id}
function sozPat(p,g){const z=p.ez,w=moD(p).w,l=z.lay.find(l=>l.r==='vo');if(!w||!l||!l.c[w])return null;const q=xPat(p,'w'+g,'Sessizlikte söz',1);q.d[l.c[w]]=(g>=384?[0,96,192,240,288]:g===192?[240]:g===96?[288]:[336]).map((t,i,a)=>N(t,g>=384&&i<a.length-1?40:90,60,g>=384?.6+i*.1:.95));return q.id}
const xIds=z=>[z.fx,...Object.keys(GEC).map(k=>z.xp&&z.xp[k]).filter(Boolean)],wIds=z=>Object.entries(z.xp||{}).filter(([k])=>/^w\d/.test(k)).map(e=>e[1]);
/* kurulum */
const anSec=()=>{const i=P.ez.sec.findIndex(s=>s.m);return i};
const barS=()=>240/EB();
function moBuild(o){const z=P.ez,m=z.mo={...moD(),...o},K=ANK[m.k]||ANK.pat;if(!m.k)m.k='pat';
 for(const r of RK)if(!cnt(r)&&!(r==='dr'&&(z.g==='amb'||GEN[z.g].dr[0].search(/[^.|]/)<0)))ezGen(P,r,bestIdea(r));
 const sl=barS()>2.1,vs=barS()>2.8,ger={fx:1,x:GEN[z.g].aku&&K.x!=='ters'?'dol':K.x,g:K.g},B=BAS[m.st],bit=m.en==='sert'?'dr bs ak me':m.en==='son'?'dr bs ak me vo':m.en==='kaset'?'dr bs ak me':'dr bs';
 let L;if(m.len==='kisa')L=[{n:'Giriş',len:4,l:B[2],sw:B[3],...ger},{n:'O an',len:vs?4:8,l:K.an,m:1},...(m.en==='dongu'?[]:[{n:'Bitiş',len:4,l:bit}])];
 else L=[{n:'Giriş',len:sl?4:8,l:B[2],sw:B[3]},{n:'Bölüm',len:8,l:'dr bs ak'},{n:'Gerilim',len:4,l:K.ger,sw:K.sw,...ger},{n:'O an',len:8,l:K.an,m:1},{n:'Ara',len:sl?4:8,l:'ak vo'},{n:'Gerilim 2',len:4,l:K.ger+' me',sw:K.sw,...ger},{n:'O an 2',len:sl?8:16,l:K.an,m:1},{n:'Bitiş',len:sl?4:8,l:bit}];
 z.sec=L.map(s=>({n:s.n,len:s.len,...(s.x?{x:s.x}:{}),...(s.g?{g:s.g}:{}),...(s.m?{m:1}:{})}));P.loop=m.en==='dongu'?1:0;
 ezLay({...Object.fromEntries(RK.map(r=>[r,L.map(s=>s.l.split(' ').includes(r))])),fx:L.map(s=>!!s.fx),sw:L.map(s=>!!s.sw)})}
function moEnd(){const z=P.ez,i=z.sec.length-1;if(moD().en==='sert')P.clips.push({p:z.cz,tr:7,b:songB()/BAR,len:1})}
// parçanın gerilim eğrisi
function egri(){const z=P.ez,M=ezOn(),W={dr:.26,bs:.2,ak:.1,me:.16,ar:.1,vo:.1},o=[];let t=0;z.sec.forEach((s,i)=>{const e=.06+RK.reduce((a,r)=>a+(M[r][i]?W[r]:0),0),L=s.len*BAR,g=i<z.sec.length-1?s.g||0:0,a=M.sw[i]?e*.4:e,b=Math.min(1,e+(M.fx[i]?.16:0));let c=b;if(i===z.sec.length-1&&z.mo){if(z.mo.en==='son')c=.02}
  o.push({i,t,L,p:[[t,a],[t+L-g,c],...(g?[[t+L-g,.04],[t+L,.04]]:[])]});t+=L});return{T:t,o}}
function moDraw(){const E=document.getElementById('emo');if(!E||!P.ez||!ezOK())return;const m=moD(),z=P.ez,{T:tot,o}=egri(),X=t=>(t/tot*1000).toFixed(1),Y=v=>(150-v*122).toFixed(1),a=anSec(),C=['#8fd4ff','#ffb3d3','#8fdcab','#ffbe0b','#ff9d7d'],sg=(id,O,v)=>`<div class="seg" data-o="${id}">${Object.entries(O).map(([k,x])=>`<button data-v="${k}" aria-pressed="${k===v}" title="${x[1]||''}">${x[0]}</button>`).join('')}</div>`,vo=LC(LY('vo')).slice(1);
 E.innerHTML=`<div class="eh"><h2>Mükemmel an</h2><p>Akılda kalan o tek an. Türünü seç, parça onun etrafında kurulsun.</p></div>
 <div class="mk4">${Object.entries(ANK).map(([k,v])=>`<button data-k="${k}" aria-pressed="${k===m.k}" style="--c:${v.c}"><svg viewBox="0 0 100 100" aria-hidden="true">${v.ic}</svg><b>${v.n}</b><small>${v.d}</small></button>`).join('')}</div>
 <div class="mc" role="group" aria-label="Parçanın gerilimi"><svg viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true">${o.map(({i,t,L,p})=>`<polygon data-i="${i}" fill="${z.sec[i].m?(ANK[m.k]||ANK.pat).c:C[i%5]}" points="${X(t)},150 ${p.map(q=>X(q[0])+','+Y(q[1])).join(' ')} ${X(t+L)},150"/>`).join('')}</svg>${o.map(({i,t,L})=>`<button class="${z.sec[i].m?'m':''}" data-i="${i}" style="left:${t/tot*100}%;width:${L/tot*100}%" aria-label="${esc(z.sec[i].n)}: buradan çal"><span>${esc(z.sec[i].n)}</span></button>`).join('')}<i id="moh"></i></div>
 <div class="mr"><b>Uzunluk</b>${sg('len',{kisa:['Kısa video','Yaklaşık yarım dakika'],tam:['Tam şarkı','An iki kez gelir']},m.k?m.len:'')}<b>Başlangıç</b>${sg('st',BAS,m.k?m.st:'')}<b>Bitiş</b>${sg('en',BIT,m.k?m.en:'')}<b>Tekrarlar</b>${sg('va',{1:['Çeşitlensin','Uzun bölümlerde dolgu ve üst oktav eklenir'],0:['Aynı kalsın','Çizdiğin döngü hiç değişmez']},m.k?String(m.va===0?0:1):'')}<b>Andan önceki söz</b><div class="seg" data-o="w"><button data-v="0" aria-pressed="${!m.w}">Yok</button>${vo.map((c,i)=>`<button data-v="${i+1}" aria-pressed="${m.w===i+1}">${esc(c.name.replace('İnsan: ',''))}</button>`).join('')}</div></div>
 <div class="g mb"><button class="pri" id="moplay" ${a<0?'disabled':''}>Anı dinle</button><button id="mowav" ${a<0?'disabled':''}>Anı indir (${FMT[fmt][0].split(',')[0]})</button><button id="mohook">Ezgiyi akılda kalıcı yap</button><span>${a<0?'Henüz ana bir nokta yok.':'Toplam '+Math.round(tot/BAR*barS())+' saniye, an '+Math.round(o[a].t/BAR*barS())+'. saniyede geliyor.'}</span></div>`}
const anRange=()=>{const a=anSec(),B=secT(),z=P.ez;if(a<0)return null;return[B[Math.max(0,a-1)]*BAR,(B[a]+z.sec[a].len)*BAR]};
function moInit(){const E=document.getElementById('emo');E.onclick=async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const z=P.ez,sc=b.closest('[data-o]'),from=t=>{setMode(true);T.on?seek(t,true):play(t)},two=()=>{const r=anRange();return r?Math.max(r[0],(secT()[anSec()]-2)*BAR):0};
  if(b.dataset.k){snap();moBuild({k:b.dataset.k});chg();ezDraw();from(two());return}
  if(b.dataset.i){from(secT()[+b.dataset.i]*BAR);return}
  if(sc){const k=sc.dataset.o,v=b.dataset.v;snap();if(k==='va'){if(anSec()<0)moBuild({});z.mo.va=+v}else if(k==='w'){z.mo={...moD(),w:+v};if(anSec()<0)moBuild({});else ezLay(ezOn())}else moBuild({[k]:v});chg();ezDraw();from(k==='st'?0:k==='en'?(v==='dongu'?Math.max(0,songB()-2*BAR):Math.max(0,songB()-4*BAR)):two());return}
  if(b.id==='moplay')from(two());
  if(b.id==='mohook'){applyFix(()=>TOOL.hook[2]('me'),'me','x');return}
  if(b.id==='mowav'){if(busy)return;busy=true;try{if(T.on)halt();toast('Ses hazırlanıyor…',9e4);await sesVer(await renderWav(true,1,anRange()),fmt,' - o an')}catch(x){toast('Dosya hazırlanamadı: '+x.message,5000)}busy=false}}}
function moFrame(p){const h=document.getElementById('moh');if(!h)return;const e=songB();h.style.display=T.song&&(T.on||p>0)&&p<=e?'':'none';h.style.left=Math.max(0,p)/e*100+'%'}
