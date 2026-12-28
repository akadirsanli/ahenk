/* ---------- Enstrümanlar ---------- */
const OLDC=['#ff6b4a','#ffc145','#9bd35a','#4fc3b0','#6fa8ff','#c58bff','#ff8fb8','#e8d9b5'],COL=['#e3402a','#1f4fd8','#0b8550','#cf2a7b','#ffbe0b','#00869e','#f2791c','#6d5a4e'];
const BP={a:.002,d:1,s:1,r:.2,cut:1,res:.05,env:0,fd:.3,tr:0,vib:0,w:0,uni:1,det:12,sub:0,nz:0,gl:0,mono:0,ld:0,lr:2};
const WV=['sawtooth','square','triangle','sine'],WN=['Testere','Kare','Üçgen','Sinüs'];
const CATS=['Piyano ve tuşlu','Klasik','Elektronik','Davul','Gerçek insan sesi'];
const INS={},KICK=/^(k(909|808|ac|hard|ph)|bkick2?)$/;
const S=(id,n,c,k,g,gm,p)=>INS[id]={id,n,c,k,g,gm,p:{...BP,...p}};
S('grand','Kuyruklu piyano',0,'s',.62,0,{r:.28,cut:.93});S('felt','Yumuşak piyano',0,'s',.66,0,{r:.4,cut:.85});S('bright','Parlak piyano',0,'s',0.8,1,{r:.22});
S('ep','Elektrikli piyano',0,'s',.5,4,{r:.25,cut:.9});S('dx','FM piyano',0,'s',.45,5,{r:.3});S('harpsi','Klavsen',0,'s',0.8,6,{r:.12});S('mbox','Müzik kutusu',0,'s',.45,10,{r:1.2});
S('organ','Kilise orgu',0,'l',.62,19,{a:.05,r:.35,cut:.92});
S('strings','Yaylı orkestra',1,'l',.85,48,{a:.22,r:.55,cut:.86});S('violin','Keman',1,'l',.62,40,{a:.09,r:.22,vib:.35,cut:.92});S('cello','Çello',1,'l',.8,42,{a:.11,r:.28,vib:.3,cut:.85});
S('pizz','Pizzicato',1,'s',0.85,45,{r:.3});S('harp','Arp',1,'s',.55,46,{r:1.1});S('guitar','Klasik gitar',1,'s',.55,24,{r:.25});S('baglama','Bağlama',1,'s',0.95,104,{r:.22});
S('egit','Elektro gitar, temiz',1,'s',.6,27,{r:.25});S('dist','Elektro gitar, distorsiyonlu',1,'s',.34,30,{r:.09,cut:.9});S('agit','Akustik gitar',1,'s',.62,25,{r:.3});S('kanun','Kanun',1,'s',1.05,107,{r:.5});S('ud','Ud',1,'s',1.15,105,{r:.2});S('ebas','Bas gitar',1,'s',.46,33,{r:.1});S('kbas','Kontrbas',1,'s',.42,32,{r:.14});
S('sax','Saksofon',1,'l',.75,66,{a:.045,r:.14,vib:.22});S('trp','Trompet',1,'l',0.8,56,{a:.03,r:.12,vib:.14});S('zurna','Zurna',1,'l',0.61,111,{a:.02,r:.08,vib:.2});S('agor','Akordeon',1,'l',.9,21,{a:.05,r:.12,vib:.1});S('hamm','Caz orgu',0,'l',.6,16,{a:.008,r:.08,vib:.16});
S('flute','Flüt',1,'l',.62,73,{a:.07,r:.16,vib:.2});S('ney','Ney',1,'l',.7,77,{a:.13,r:.25,vib:.28});S('clar','Klarnet',1,'l',.6,71,{a:.05,r:.13,vib:.08});S('oboe','Obua',1,'l',0.65,68,{a:.05,r:.14,vib:.18});
S('brass','Bakır nefesliler',1,'l',.7,61,{a:.07,r:.22,cut:.62,env:.32,fd:.7});S('choir','Koro',1,'l',.85,52,{a:.3,r:.7,vib:.08});S('timp','Timpani',1,'s',.8,47,{r:1});S('marimba','Marimba',1,'s',.6,12,{r:.6});
S('saw','Süper testere',2,'o',0.6,81,{a:.006,d:.5,s:.75,r:.28,w:0,uni:7,det:22,cut:.86,sub:.15});
S('lead','Kare lead',2,'o',0.75,80,{a:.004,d:.3,s:.7,r:.14,w:1,uni:2,det:7,cut:.76,vib:.15,gl:.05,mono:1});
S('acid','Asit bas',2,'o',0.5,87,{a:.002,d:.25,s:.45,r:.06,w:0,cut:.4,res:.72,env:.62,fd:.22,gl:.04,mono:1});
S('subb','Sub bas',2,'o',0.37,38,{a:.006,d:.4,s:.9,r:.09,w:3,cut:.62,nz:0,mono:1});
S('reese','Reese bas',2,'o',0.36,39,{a:.005,d:.3,s:.85,r:.09,w:0,uni:3,det:24,sub:.55,cut:.5,res:.12,env:.16,fd:.25});
S('pluck','Pluck',2,'o',0.82,90,{a:.002,d:.26,s:.0,r:.2,w:0,uni:3,det:13,cut:.46,res:.16,env:.66,fd:.16});
S('stab','House akoru',2,'o',0.42,62,{a:.003,d:.3,s:.12,r:.16,w:1,uni:3,det:16,cut:.55,res:.14,env:.5,fd:.18,sub:.2});
S('wob','Wobble bas',2,'o',.36,87,{a:.004,d:.4,s:.95,r:.08,w:0,uni:3,det:16,sub:.7,cut:.42,res:.42,ld:.7,lr:2,mono:1});
S('hoov','Hoover',2,'o',.26,81,{a:.01,d:.4,s:.85,r:.16,w:0,uni:7,det:44,sub:.5,cut:.72,res:.15,gl:.09,mono:1});
S('fmb','FM bas',2,'s',.6,38,{r:.09});S('vox','Vokal akor',2,'l',.8,54,{a:.02,r:.14});
S('chip','8 bit',2,'o',0.45,80,{a:.001,d:.18,s:.5,r:.04,w:1,cut:1});
S('padw','Sıcak pad',2,'l',.85,89,{a:.6,r:1.3,cut:.78});S('padg','Cam pad',2,'l',.6,92,{a:.35,r:1.5});S('bell','FM çan',2,'s',.42,14,{r:1.3});
S('cowb','Phonk cowbell',2,'s',.5,56,{r:.12,cut:.95});S('b808','Kirli 808 bas',2,'s',.42,38,{r:.12,gl:.05,mono:1});
S('csb','Film synth brass',2,'o',.46,62,{a:.22,d:1.4,s:.8,r:1.1,w:0,uni:3,det:9,cut:.5,res:.08,env:.3,fd:1.5,vib:.12});S('cyb','Siber bas',2,'o',.19,38,{a:.003,d:.3,s:.8,r:.07,w:1,uni:5,det:30,sub:.6,cut:.5,res:.3,env:.38,fd:.16,mono:1});
S('vah','Şarkı söyleyen insan',4,'v',1.4,52,{a:.012,r:.22});[['vgo','Go',49],['vyes','Yes',49],['vup','Up',49],['vdown','Down',49],['vno','No',49],['vstop','Stop',49]].forEach(([i,n,g])=>S(i,'İnsan: “'+n+'”',4,'d',1.25,g,{d:1}));
[['brs','Fırça trampet',1.1,38],['konga','Konga ince',.8,62],['kongal','Konga kalın',.85,64],['klave','Klave',.45,75],['kasik','Kaşık',.7,85],['davul','Davul',.75,35],['kph','Phonk kick',.6,36],['yag','Yağmur',.5,70],['viny','Plak cızırtısı',.5,70],['k909','Kick 909',0.7,36],['k808','Kick 808',0.6,35],['khard','Sert kick',.6,36],['kac','Akustik kick',1.2,36],['s909','Trampet 909',1.05,40],['sac','Akustik trampet',1.5,38],['clap','El çırpma',1.15,39],['rim','Rim',0.75,37],['hhc','Kapalı hi-hat',0.85,42],['hho','Açık hi-hat',0.75,46],['shk','Shaker',0.8,70],['tamb','Tef',0.8,54],['crash','Crash zil',0.55,49],['ride','Ride zil',0.6,51],['tom','Tom',.75,47],['cow','Cowbell',0.7,56],['dum','Darbuka düm',1,64],['tek','Darbuka tek',0.9,62],['rise','Yükselen gürültü',.4,55],['boom','Darbe',.8,57],['rcr','Ters zil',.6,55]].forEach(([i,n,g,gm])=>S(i,n,3,'d',g,gm,{d:1}));
INS.smp={id:'smp',n:'Ses dosyası',c:-1,k:'d',g:.8,gm:0,p:{...BP}};
const PT={a:['Atak',.001,2,2.4,v=>v<1?Math.round(v*1000)+' ms':v.toFixed(2)+' s'],d:['Düşüş',.02,3,2,v=>v.toFixed(2)+' s'],s:['Tutma',0,1,1,v=>Math.round(v*100)+'%'],r:['Bırakma',.02,4,2.2,v=>v.toFixed(2)+' s'],
 cut:['Filtre',0,1,1,v=>{const h=cutHz(v);return h>=1000?(h/1000).toFixed(1)+' kHz':Math.round(h)+' Hz'}],res:['Rezonans',0,1,1,v=>Math.round(v*100)+'%'],env:['Filtre zarfı',0,1,1,v=>Math.round(v*100)+'%'],fd:['Zarf süresi',.03,2,2,v=>v.toFixed(2)+' s'],
 tr:['Perde',-24,24,1,v=>(v>0?'+':'')+Math.round(v)+' yt',1],vib:['Vibrato',0,1,1,v=>Math.round(v*100)+'%'],uni:['Ses katı',1,9,1,v=>Math.round(v)+'×',1],det:['Yayılma',0,60,1,v=>Math.round(v)+' ct'],sub:['Alt oktav',0,1,1,v=>Math.round(v*100)+'%'],nz:['Gürültü',0,1,1,v=>Math.round(v*100)+'%'],gl:['Kayma',0,.4,1.6,v=>Math.round(v*1000)+' ms'],ld:['Wobble',0,1,1,v=>Math.round(v*100)+'%'],lr:['Wobble hızı',1,8,1,v=>Math.round(v)+' adım',1]};
const MT={vol:['Ses',0,1.25,1,v=>Math.round(v*100)+'%',0,.8],pan:['Pan',-1,1,1,v=>Math.abs(v)<.02?'Orta':(v<0?'Sol ':'Sağ ')+Math.round(Math.abs(v)*100),0,0],lo:['Bas',-15,15,1,v=>v.toFixed(1)+' dB',0,0],mid:['Orta',-15,15,1,v=>v.toFixed(1)+' dB',0,0],hi:['Tiz',-15,15,1,v=>v.toFixed(1)+' dB',0,0],drv:['Distorsiyon',0,1,1,v=>Math.round(v*100)+'%',0,0],rev:['Yankı',0,1,1,v=>Math.round(v*100)+'%',0,.1],del:['Delay',0,1,1,v=>Math.round(v*100)+'%',0,0],duck:['Sidechain',0,1,1,v=>Math.round(v*100)+'%',0,0]};
const cutHz=v=>40*2**(v*9);

/* ---------- Proje modeli. 1 vuruş = 96 tick, 1 adım = 24, 1 ölçü = 384 ---------- */
const BAR=384,STEP=24;
let P,SMP={},AB={};
const blank=()=>({v:1,name:'Yeni proje',bpm:120,sw:0,loop:1,key:0,sc:'off',mv:.85,rs:2.4,dt:3,df:.35,nid:1,sl:0,ch:[],pat:[],clips:[],tm:[],au:[],hu:0,br:0});
function addCh(p,ins,o={}){const I=INS[ins],id=p.nid++,c={id,ins,name:I.n,col:COL[p.ch.length%COL.length],vol:.8,pan:0,mute:0,solo:0,lo:0,mid:0,hi:0,drv:0,rev:I.c===3?.04:.16,del:0,duck:0,src:KICK.test(ins)?1:0,...o};c.p={...I.p,...(o.p||{})};p.ch.push(c);return c}
function addPat(p,name,bars){const x={id:p.nid++,name,bars,d:{}};p.pat.push(x);return x}
const num=(v,a,b,d)=>Number.isFinite(+v)&&v!==null?Math.min(b,Math.max(a,+v)):d;
function fix(q){ // dışarıdan gelen projeyi güvenli hale getirir
 if(!q||!Array.isArray(q.ch)||!Array.isArray(q.pat))throw Error('Bu dosya bir Ahenk projesi değil.');
 const b=blank(),p={...b,...(/^\w{3,30}$/.test(q.pid)?{pid:q.pid}:{}),name:String(q.name||b.name).slice(0,60),bpm:num(q.bpm,40,240,120),sw:num(q.sw,0,1,0),loop:q.loop?1:0,key:num(q.key,0,11,0)|0,sc:SCALES[q.sc]?q.sc:'off',mv:num(q.mv,0,1.25,.85),rs:num(q.rs,.4,7,2.4),dt:num(q.dt,1,8,3)|0,df:num(q.df,0,.85,.35)};
 let mx=0;const I=v=>{v=num(v,1,1e9,0)|0;mx=Math.max(mx,v);return v};
 p.ch=q.ch.slice(0,64).map((c,i)=>{const ins=INS[c.ins]?c.ins:'grand',r={id:I(c.id),ins,name:String(c.name||INS[ins].n).slice(0,40),col:/^#[0-9a-f]{6}$/i.test(c.col)?(OLDC.includes(c.col)?COL[OLDC.indexOf(c.col)]:c.col):COL[i%8],mute:c.mute?1:0,solo:c.solo?1:0,src:c.src?1:0,p:{}};
  for(const k in MT)r[k]=num(c[k],MT[k][1],MT[k][2],MT[k][6]);for(const k in BP)r.p[k]=num(c.p&&c.p[k],PT[k]?PT[k][1]:0,PT[k]?PT[k][2]:3,INS[ins].p[k]);if(c.sid!=null)r.sid=String(c.sid).replace(/\W/g,'');return r});
 p.pat=q.pat.slice(0,400).map(x=>{const r={id:I(x.id),name:String(x.name||'Desen').slice(0,40),bars:num(x.bars,1,512,1)|0,d:{}};for(const c of p.ch){const l=x.d&&x.d[c.id];if(Array.isArray(l))r.d[c.id]=l.slice(0,30000).map(n=>({t:num(n.t,0,1e6,0)|0,l:Math.max(1,num(n.l,1,1e6,24)|0),k:num(n.k,0,127,60)|0,v:num(n.v,.02,1,.8),...(n.o>0&&n.o<1?{o:num(n.o,.05,.99,1)}:{})}))}return r});
 if(!p.pat.length)addPat(p,'Desen 1',1).id=I(++mx);
 p.clips=(Array.isArray(q.clips)?q.clips:[]).slice(0,4000).map(c=>({p:I(c.p),tr:num(c.tr,0,TRK-1,0)|0,b:num(c.b,0,2000,0)|0,len:num(c.len,1,512,1)|0})).filter(c=>p.pat.some(x=>x.id===c.p));
 p.tm=(Array.isArray(q.tm)?q.tm:[]).slice(0,TRK).map(x=>x?1:0);p.hu=num(q.hu,0,1,0);p.sl=num(q.sl,0,.35,0);p.br=q.br?1:0;p.au=(Array.isArray(q.au)?q.au:[]).slice(0,200).map(c=>({b:num(c.b,0,2000,0)|0,len:num(c.len,1,512,1)|0}));p.nid=mx+1;
 const z=q.ez;if(z&&Object.hasOwn(GEN,z.g)&&Array.isArray(z.lay)&&Array.isArray(z.sec)&&Array.isArray(z.prog)&&SCALES[p.sc][1].length===7)p.ez={g:z.g,prog:[0,1,2,3].map(i=>num(z.prog[i],0,6,0)|0),fx:num(z.fx,0,1e9,0)|0,cz:num(z.cz,0,1e9,0)|0,sec:z.sec.slice(0,40).map(s=>({n:String(s.n||'Bölüm').slice(0,24),len:num(s.len,4,64,8)|0,...(Object.hasOwn(GEC,s.x)?{x:s.x}:{}),...([48,96,192,384].includes(s.g)?{g:s.g}:{}),...(s.m?{m:1}:{})})),
  ...(z.mo?{mo:{k:Object.hasOwn(ANK,z.mo.k)?z.mo.k:'',w:num(z.mo.w,0,8,1)|0,va:z.mo.va===0?0:1,len:z.mo.len==='tam'?'tam':'kisa',st:Object.hasOwn(BAS,z.mo.st)?z.mo.st:'uzak',en:Object.hasOwn(BIT,z.mo.en)?z.mo.en:''}}:{}),...(z.yol?{yol:1}:{}),...(z.sf?{sf:1,bk:(Array.isArray(z.bk)?z.bk:[]).filter(r=>RK.includes(r))}:{}),xp:Object.fromEntries(Object.entries(z.xp||{}).slice(0,20).filter(([k])=>/^[a-z]\w{0,7}$/.test(k)).map(([k,v])=>[k,num(v,0,1e9,0)|0])),lay:RK.map(r=>{const l=z.lay.find(x=>x&&x.r===r)||{};return{r,p:num(l.p,0,1e9,0)|0,i:num(l.i,0,1e6,0)|0,c:(Array.isArray(l.c)?l.c:[]).slice(0,9).map(x=>num(x,0,1e9,0)|0)}})};
 const K=fixTrk(q.trk);if(K.length)p.trk=K;
 if(p.ez){const l=p.ez.lay.find(x=>x.r==='vo');if(!l.c.length)mkVo(p,l)}
 return p}
const EB=()=>P.bpm*(1-(P.sl||0)),slS=()=>P.sl?12*Math.log2(1-P.sl):0; // slowed: kaset yavaşlatır gibi hem tempo hem perde düşer
const LITE=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent));
const swF=t=>{for(const a of P.au||[]){const s=a.b*BAR,e=s+a.len*BAR;if(t>=s&&t<e)return 260*2**(6.2*((t-s)/(e-s))**1.4)}return 20000};
// insan dokunuşu: her nota için sabit, küçük zaman ve güç kayması (kick yerinde kalır)
const hsh=(a,b)=>{let x=Math.imul(a+7|0,374761393)^Math.imul(b+3|0,668265263);x=Math.imul(x^x>>>13,1274126177);return((x^x>>>16)>>>0)/2147483648-1};
const huT=(c,n,t)=>P.hu&&!c.src?(hsh(t,c.id*131+n.k)+hsh(t,c.id*17+n.k+5))*.009*P.hu:0,huV=(c,n,t)=>clamp(n.v*(1+(P.hu?hsh(t,c.id*31+n.k+9)*.24*P.hu:0)),.03,1);
const brF=t=>P.br&&P.ez?1-.82*(.5+.5*Math.cos(2*Math.PI*t/(brBars()*BAR))):1;
const brS=g=>{const l=P.ez&&P.ez.lay.find(x=>x.r==='ak');return l?l.c.map(c=>g.st.get(c)).filter(Boolean):[]};
const ezM=()=>['ez','ses','dos','ana','haz'].includes(ED.view)&&!!P.ez&&ezOK(),loopL=()=>ezM()?1536:PA(ED.pat).bars*BAR;
const TRK=12;
const SCALES={off:['Kapalı',[]],maj:['Majör',[0,2,4,5,7,9,11]],min:['Minör',[0,2,3,5,7,8,10]],hmin:['Armonik minör',[0,2,3,5,7,8,11]],dor:['Dorian',[0,2,3,5,7,9,10]],phr:['Frigyen',[0,1,3,5,7,8,10]],mix:['Miksolidyen',[0,2,4,5,7,9,10]],hic:['Hicaz',[0,1,4,5,7,8,10]],pmaj:['Pentatonik majör',[0,2,4,7,9]],pmin:['Pentatonik minör',[0,3,5,7,10]],blu:['Blues',[0,3,5,6,7,10]]};
const CH=id=>P.ch.find(c=>c.id===id),PA=id=>P.pat.find(c=>c.id===id);
const songEnd=()=>trSon(P.clips.reduce((m,c)=>Math.max(m,(c.b+c.len)*BAR),0));

/* ---------- Örnek bankası ---------- */
const BUF=new Map(),PEND=new Map();let wks=[],wi=0,fallback=null;const jobs=[];
try{const u=URL.createObjectURL(new Blob(['const D=new('+DSP+');onmessage=e=>{const[k,id,z]=e.data,b=D.gen(id,z);postMessage([k,b],b.map(x=>x.buffer))}'],{type:'text/javascript'}));
 for(let i=0;i<Math.min(3,Math.max(1,(navigator.hardwareConcurrency||2)-1));i++){const w=new Worker(u);w.onmessage=e=>gotBuf(e.data[0],e.data[1]);w.onerror=()=>{if(!wks.length)return;wks=[];for(const k of PEND.keys())jobs.push(k);pump()};wks.push(w)}}catch(e){wks=[]}
// kayıtlı insan sesi: ADPCM çözülür, 32 kHz'e yumuşak ara değerle çıkarılır
const VXS=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767];
function voxBuf(k){const b=atob(VOXD[k]),n=b.length*2,x=new Float32Array(n);let p=0,i=0;for(let q=0;q<n;q++){const c=b.charCodeAt(q>>1)>>(q&1?4:0)&15,s=VXS[i];let d=s>>3;if(c&1)d+=s>>2;if(c&2)d+=s>>1;if(c&4)d+=s;p=Math.max(-32768,Math.min(32767,c&8?p-d:p+d));i=Math.max(0,Math.min(88,i+[-1,-1,-1,-1,2,4,6,8][c&7]));x[q]=p/32768}
 const a=new AudioBuffer({numberOfChannels:1,length:n*2,sampleRate:32000}),o=a.getChannelData(0),X=j=>x[j]||0;for(let q=0;q<n;q++){o[q*2]=x[q];o[q*2+1]=.5859*(X(q)+X(q+1))-.0977*(X(q-1)+X(q+2))+.0117*(X(q-2)+X(q+3))}return a}
const vz=k=>VOXR.reduce((b,m,i)=>Math.abs(m-k)<Math.abs(VOXR[b]-k)?i:b,0);
function gotBuf(k,b){if(!b)return;if(BUF.size>(LITE?80:240)){const u=new Set(P.pat.flatMap(p=>P.ch.flatMap(c=>(p.d[c.id]||[]).map(n=>zk(c,n.k)))));for(const x of BUF.keys())if(!u.has(x)){BUF.delete(x);if(BUF.size<(LITE?60:200))break}}const a=new AudioBuffer({numberOfChannels:b.length,length:b[0].length,sampleRate:44100});b.forEach((x,i)=>a.copyToChannel(x,i));BUF.set(k,a);const p=PEND.get(k);PEND.delete(k);if(p)p.res()}
function pump(){if(!jobs.length)return;fallback=fallback||new DSP();setTimeout(()=>{const k=jobs.shift();if(k&&!BUF.has(k)){const[i,z]=k.split(':');gotBuf(k,fallback.gen(i,+z))}pump()},0)}
function need(k){if(BUF.has(k))return Promise.resolve();{const q=k.split(':')[0];if(Object.hasOwn(PKV,q)){let p=PEND.get(k);if(p)return p.pr;p={};PEND.set(k,p);return p.pr=pkCoz(q).then(b=>{BUF.set(k,b)},()=>toast('Bir ses açılamadı.')).finally(()=>PEND.delete(k))}}if(k[0]==='v'&&VOXD[k.split(':')[0]]){BUF.set(k,voxBuf(k.split(':')[0]));return Promise.resolve()}let p=PEND.get(k);if(p)return p.pr;p={};p.pr=new Promise(r=>p.res=r);PEND.set(k,p);const[i,z]=k.split(':');if(wks.length)wks[wi++%wks.length].postMessage([k,i,+z]);else{jobs.push(k);if(jobs.length===1)pump()}return p.pr}
const zone=k=>Math.round((Math.min(104,Math.max(24,k))-24)/4)*4+24;
const oid=p=>p.uni>1.4?`~${p.w|0}_${Math.round(p.uni)}_${Math.round(p.det)}_${Math.round(p.sub*20)/20}_${Math.round(p.nz*20)/20}`:null;
const zk=(c,k)=>{const I=INS[c.ins];if(c.ins==='smp')return null;if(I.k==='v')return'vah'+vz(k+c.p.tr+slS())+':0';if(PKK[c.ins])return krYak(c.ins,k+c.p.tr+slS())[0]+':0';if(I.k==='o'){const o=oid(c.p);return o&&o+':'+zone(k+c.p.tr+slS())}return c.ins+':'+(I.k==='d'?0:zone(k+c.p.tr+slS()))};
const oroot=z=>{const f=440*2**((z-69)/12),d=44100/131072;return 69+12*Math.log2(2*Math.round(f/2/d)*d/440)};
function getBuf(c,k){if(c.ins==='smp')return AB[c.sid]&&[AB[c.sid],60];const I=INS[c.ins];if(I.k==='d'){const b=BUF.get(c.ins+':0');if(!b)need(c.ins+':0');return b&&[b,60]}
 if(I.k==='v'){const i=vz(k),q='vah'+i+':0';need(q);return[BUF.get(q),VOXR[i]]}
 if(PKK[c.ins]){const[q,r]=krYak(c.ins,k),b=BUF.get(q+':0');if(b)return[b,r];need(q+':0');for(const[q,r]of PKK[c.ins]){const b=BUF.get(q+':0');if(b)return[b,r]}return null}
 const id=I.k==='o'?oid(c.p):c.ins;if(!id)return null;const R=I.k==='o'?oroot:x=>x,z=zone(k);let b=BUF.get(id+':'+z);if(b)return[b,R(z)];need(id+':'+z);for(let i=4;i<(I.k==='o'?20:80);i+=4)for(const y of[z-i,z+i])if(b=BUF.get(id+':'+y))return[b,R(y)];return null}
function needed(){const s=new Set();for(const p of P.pat)for(const c of P.ch)for(const n of p.d[c.id]||[]){const k=zk(c,n.k);if(k)s.add(k)}return[...s].filter(k=>!BUF.has(k))}
function warm(c){const I=INS[c.ins];if(I.k==='d'){if(c.ins!=='smp')need(c.ins+':0');return}if(I.k==='v'){VOXR.forEach((_,i)=>need('vah'+i+':0'));return}if(PKK[c.ins]){PKK[c.ins].forEach(q=>need(q[0]+':0'));return}const id=I.k==='o'?oid(c.p):c.ins;if(!id||(LITE&&T.on))return;
 // telefonda yalnız çalınan sekme için ve dar aralıkta hazırlanır; işlemciyi boş yere yormaz
 if(LITE&&ED.view!=='piano')return;for(const o of LITE||I.k==='o'?[0,4,8,12]:[0,4,8,12,16,20,24,28])for(const z of[60+o,60-o])if(z>=24&&z<=104)need(id+':'+z)}
async function ready(){const l=needed();if(!l.length)return;let left=l.length;const upd=()=>left>3&&toast('Sesler hazırlanıyor: '+Math.round((1-left/l.length)*100)+'%',4000);upd();await Promise.all(l.map(k=>need(k).then(()=>{left--;upd()})));toastOff()}

/* ---------- Ses grafiği (canlı çalma ve WAV dışa aktarma aynı kodu kullanır) ---------- */
let AC=null,G=null;
const irs=new Map();
function ir(sec,sr=44100){sec=Math.round(sec*10)/10;const key=sec+'@'+sr;if(irs.has(key))return irs.get(key);const n=sec*sr|0,b=new AudioBuffer({numberOfChannels:2,length:n,sampleRate:sr});
 for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0,h=0;for(let i=700;i<n;i++){const t=i/n,k=.75*(1-t)**1.6+.06;l+=((Math.random()*2-1)-l)*k;h+=(l-h)*.02;d[i]=(l-h)*Math.exp(-6.2*t)*Math.min(1,(i-700)/900)}
  for(let e=0;e<7;e++)d[500+(Math.random()*2600|0)]+=(Math.random()<.5?-1:1)*.5*(1-e/9)}
 if(irs.size>6)irs.clear();irs.set(key,b);return b}
const softC=(()=>{const c=new Float32Array(4097);for(let i=0;i<4097;i++){const x=(i-2048)/1024,a=Math.abs(x);c[i]=Math.sign(x)*(a<.8?a:.8+.18*Math.tanh((a-.8)/.18))}return c})();
const drvC=d=>{if(d<.01)return null;const c=new Float32Array(2049),k=1+d*d*40,g=1/Math.tanh(k*.55+.3);for(let i=0;i<2049;i++){const x=(i-1024)/1024;c[i]=Math.tanh(x*k)*g*(.95-.5*d)}return c};
let SPKM=LITE;try{const v=localStorage.getItem('ahenk.spk');if(v!=null)SPKM=v==='1'}catch(e){}
function setSpk(v){SPKM=v;try{localStorage.setItem('ahenk.spk',v?'1':'0')}catch(e){}if(G)G.hp.frequency.setTargetAtTime(v?95:12,AC.currentTime,.05)}
function mkGraph(ctx,live){
 const g={ctx,live,st:new Map(),act:new Set()},N=v=>{const n=ctx.createGain();n.gain.value=v;return n};
 g.mix=N(1);g.mg=N(1);g.fl=ctx.createBiquadFilter();g.fl.type='lowpass';g.fl.frequency.value=20000;g.fl.Q.value=.9;const cp=ctx.createDynamicsCompressor();cp.threshold.value=-9;cp.knee.value=8;cp.ratio.value=6;cp.attack.value=.004;cp.release.value=.16;
 const pre=N(.5),ws=ctx.createWaveShaper();ws.curve=softC;g.hp=ctx.createBiquadFilter();g.hp.type='highpass';g.hp.Q.value=.6;g.hp.frequency.value=live&&SPKM?95:12;g.fd=N(1);g.mix.connect(g.hp).connect(g.fd).connect(g.fl).connect(g.mg).connect(cp).connect(pre).connect(ws);g.out=ws;ws.connect(ctx.destination);
 g.tb=N(1);g.fd2=N(1);g.fl2=ctx.createBiquadFilter();g.fl2.type='lowpass';g.fl2.frequency.value=20000;g.fl2.Q.value=.9;g.mg2=N(1);g.tb.connect(g.fd2).connect(g.fl2).connect(g.mg2).connect(ws); // hazır müzik parçaları sıkıştırıcıya girmez
 g.rev=N(1);g.cv=ctx.createConvolver();g.rev.connect(g.cv);const rg=N(.9);g.cv.connect(rg).connect(g.mix);
 g.del=N(1);const a=ctx.createDelay(3),b=ctx.createDelay(3),fb=N(.35),lp=ctx.createBiquadFilter();lp.frequency.value=4200;const pl=ctx.createStereoPanner(),pr=ctx.createStereoPanner();pl.pan.value=-.75;pr.pan.value=.75;
 g.del.connect(lp).connect(a).connect(b).connect(fb).connect(lp);a.connect(pl).connect(g.mix);b.connect(pr).connect(g.mix);g.dl=[a,b,fb];
 g.an=ctx.createAnalyser();g.an.fftSize=1024;ws.connect(g.an);g.pre=ctx.createGain();g.pre.connect(g.mix);
 g.nz=new AudioBuffer({numberOfChannels:1,length:44100,sampleRate:44100});const d=g.nz.getChannelData(0);for(let i=0;i<44100;i++)d[i]=Math.random()*2-1;
 syncG(g);return g}
const anOf=(g,s)=>{if(!s.an){s.an=g.ctx.createAnalyser();s.an.fftSize=512;s.pan.connect(s.an)}return s.an}; // yalnız mikser açılınca
const setP=(g,p,v)=>{if(Math.abs((p._v??1e9)-v)<1e-6)return;p._v=v;if(g.live){p.cancelScheduledValues(g.ctx.currentTime);p.setTargetAtTime(v,g.ctx.currentTime,.012)}else p.value=v};
function syncG(g){if(!g)return;const c=g.ctx,solo=P.ch.some(x=>x.solo);
 for(const[id,s]of g.st)if(!CH(id)){s.pan.disconnect();s.in.disconnect();g.st.delete(id)}
 for(const h of P.ch){let s=g.st.get(h.id);
  if(!s){const f=(t,q)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=q;return b};s={in:c.createGain(),ws:c.createWaveShaper(),lo:f('lowshelf',160),mid:f('peaking',1100),hi:f('highshelf',4800),du:c.createGain(),br:c.createGain(),vol:c.createGain(),pan:c.createStereoPanner(),rv:c.createGain(),dl:c.createGain(),last:null,op:null};s.mid.Q.value=.8;s.ws.oversample='2x';
   s.in;s.du.connect(s.br).connect(s.vol).connect(s.pan).connect(g.mix);s.pan.connect(s.rv).connect(g.rev);s.pan.connect(s.dl).connect(g.del);
   s.vol.gain.value=0;s.rv.gain.value=0;s.dl.gain.value=0;g.st.set(h.id,s)}
  if(s.dv!==h.drv){s.dv=h.drv;s.ws.curve=drvC(h.drv)}
  const dr=h.drv>=.01,eq=!!(h.lo||h.mid||h.hi),rk=dr*2+eq;if(s.rk!==rk){s.rk=rk;for(const n of[s.in,s.ws,s.lo,s.mid,s.hi])n.disconnect();let a=s.in;for(const n of[...(dr?[s.ws]:[]),...(eq?[s.lo,s.mid,s.hi]:[]),s.du]){a.connect(n);a=n}} // kullanılmayan efekt işlemci yemez
  setP(g,s.lo.gain,h.lo);setP(g,s.mid.gain,h.mid);setP(g,s.hi.gain,h.hi);setP(g,s.vol.gain,h.mute||(solo&&!h.solo)?0:h.vol**1.6);setP(g,s.pan.pan,h.pan);setP(g,s.rv.gain,Math.min(1.5,h.rev**1.4*1.3*(1+2.2*(P.sl||0))));setP(g,s.dl.gain,h.del**1.3)}
 setP(g,g.mg.gain,P.mv**1.6);setP(g,g.mg2.gain,(P.mv/.85)**1.6*.9);if(g===G)trEsle();const dt=Math.min(2.9,P.dt*15/EB());setP(g,g.dl[0].delayTime,dt);setP(g,g.dl[1].delayTime,dt);setP(g,g.dl[2].gain,P.df);
 const rs=Math.round(Math.min(g.live&&LITE?(T.lv?.8:1.4):9,P.rs*(1+(P.sl||0)))*10)/10;if(g.rs!==rs){g.rs=rs;clearTimeout(g.rt);if(g.live&&g.cv.buffer)g.rt=setTimeout(()=>g.cv.buffer=ir(rs,c.sampleRate),180);else g.cv.buffer=ir(rs,c.sampleRate)}}

/* Tek bir notayı çalar. dur=null ise canlı: dönen nesnenin off() ile bırakılır */
let KR=LITE; // telefonda süzgeç katsayısı her örnekte değil, her blokta hesaplanır
function voice(g,h,key,vel,t,dur){
 const c=g.ctx,s=g.st.get(h.id),I=INS[h.ins];if(!s)return null;const p=h.p,SL=slS(),k=key+p.tr+SL,now=c.currentTime;t=Math.max(t,now);
 let gb=getBuf(h,I.k==='d'?60:k);if(!gb&&I.k!=='o')return null;
 const env=c.createGain(),e=env.gain,lv=I.g*(.12+.88*vel**1.5),src=[],V={t,key,env,src};e.value=0;
 const cut=x=>{x=Math.max(x,c.currentTime);e.cancelScheduledValues(x);e.setTargetAtTime(0,x,.006);for(const q of src)try{q.stop(x+.05)}catch(_){}};V.kill=cut;
 if(h.src)for(const z of P.ch)if(z.duck>.01&&z.id!==h.id){const d=g.st.get(z.id)?.du.gain;if(!d)continue;d.setTargetAtTime(1-z.duck*.95,t,.005);d.setTargetAtTime(1,t+.06,.085)}
 let dst=env,lf=null;const base=cutHz(p.cut);
 if(p.ld>.01||p.cut<.995||p.env>.01||I.k==='o'||p.res>.1){const f=c.createBiquadFilter();if(KR)for(const q of[f.frequency,f.detune,f.Q,f.gain])try{q.automationRate='k-rate'}catch(_){}f.type='lowpass';f.Q.value=p.res*p.res*22+.3;const vb=I.k==='o'?1:.45+.55*vel,b=Math.min(20000,base*(I.k==='s'?vb*1.1:1));
  if(p.env>.01){f.frequency.setValueAtTime(Math.min(20000,b*2**(p.env*5.5*(.4+.6*vel))),t);f.frequency.setTargetAtTime(b,t+.002,p.fd/3)}else f.frequency.value=b;if(p.ld>.01){const o=c.createOscillator(),q=c.createGain();o.frequency.value=EB()/15/Math.max(1,Math.round(p.lr));q.gain.value=p.ld*3400;o.connect(q).connect(f.detune);o.start(t);lf=o}f.connect(env);dst=f}
 env.connect(s.in);
 if(I.k==='d'){
  if(h.ins==='hhc'||h.ins==='hho'){for(const o of P.ch)if(o.ins==='hho'){const q=g.st.get(o.id);if(q&&q.op&&q.op.t<t)q.op.kill(t)}}
  if(h.ins==='hho')s.op=V;
  const q=c.createBufferSource();q.buffer=gb[0];q.playbackRate.value=2**((k-60)/12);q.connect(dst);e.setValueAtTime(lv,t);if(p.d<.98)e.setTargetAtTime(0,t+p.d*.08,p.d*.22);q.start(t);src.push(q);if(p.d<.98)q.stop(t+p.d*1.6+.1)
  if(h.ins==='smp'){const nt=/_n$/.test(h.sid);if(nt&&dur!=null)e.setTargetAtTime(0,t+Math.max(.05,dur),Math.max(.02,p.r/3));else if(!nt){const sk=g.sk=g.sk||{},b=sBase(h.sid),o=sk[b];if(o&&o.t<t-.001)o.kill(t);sk[b]=V}} // aynı kaydın parçaları üst üste binmez
  if(h.ins==='smp'&&dur==null)V.off=()=>cut(c.currentTime);else V.off=()=>{};
 }else{
  let from=null;if(p.mono){const l=s.last;if(l&&l.t<=t){if(l.end==null||l.end>t-.02)from=l.key+p.tr+SL;l.kill(t)}s.last=V}
  const hz=m=>440*2**((m-69)/12);let lfo=null;
  if(p.vib>.01){lfo=c.createOscillator();lfo.frequency.value=5.3+(key%5)*.09;const lg=c.createGain();lg.gain.setValueAtTime(0,t);lg.gain.setTargetAtTime(p.vib*42,t+.14,.2);lfo.connect(lg);lfo.start(t);src.push(lfo);lfo=lg}
  if(I.k==='o'&&!gb){
   const n=oid(p)?1:Math.round(p.uni),f=hz(k),mk=(ty,fr,g0,dt,pan)=>{const o=c.createOscillator();o.type=ty;o.detune.value=dt;if(from!=null&&p.gl>.002){o.frequency.setValueAtTime(fr*hz(from)/f,t);o.frequency.exponentialRampToValueAtTime(fr,t+p.gl)}else o.frequency.value=fr;const a=c.createGain();a.gain.value=g0;o.connect(a);if(pan){const q=c.createStereoPanner();q.pan.value=pan;a.connect(q).connect(dst)}else a.connect(dst);if(lfo)lfo.connect(o.detune);o.start(n>1&&g.live?t+Math.random()*.002:t);src.push(o)};
   for(let i=0;i<n;i++){const x=n>1?i/(n-1)*2-1:0;mk(WV[p.w|0],f,1/Math.sqrt(n),x*p.det+(i%2)*1.7,n>1?x*.75*(i%2?1:-1)||0:0)}
   if(p.sub>.01)mk('sine',f/2,p.sub*1.1,0,0);
   if(p.nz>.01){const q=c.createBufferSource();q.buffer=g.nz;q.loop=true;const a=c.createGain();a.gain.value=p.nz*.5;q.connect(a).connect(dst);q.start(t,Math.random());src.push(q)}
  }else{const q=c.createBufferSource();q.buffer=gb[0];const R=2**((k-gb[1])/12),pr=q.playbackRate;if(from!=null&&p.gl>.002){pr.setValueAtTime(R*2**((from-k)/12),t);pr.exponentialRampToValueAtTime(R,t+p.gl)}else pr.value=R;if(lfo){if(q.detune)lfo.connect(q.detune);else{const y=c.createGain();y.gain.value=R*.00058;lfo.connect(y).connect(pr)}}q.connect(dst);if(I.k==='l'||I.k==='o'){q.loop=true;q.start(t,p.mono&&I.k==='o'?0:Math.random()*Math.min(2.5,gb[0].duration*.95))}else q.start(t);src.unshift(q)}
  e.setTargetAtTime(lv,t,Math.max(.0008,p.a/3));
  const hold=dur==null?1e9:dur;if(p.s<.99&&hold>p.a)e.setTargetAtTime(lv*p.s,t+p.a,p.d/3);
  const off=x=>{x=Math.max(x,c.currentTime,t+.004);e.cancelScheduledValues(x);e.setTargetAtTime(0,x,p.r/3.2);V.end=x;for(const q of src)try{q.stop(x+p.r*2.4+.06)}catch(_){}};
  if(dur!=null)off(t+dur);V.off=()=>off(c.currentTime);
 }
 if(lf){if(I.k==='d')lf.stop(t+4);else{src.push(lf);if(dur!=null)lf.stop(t+dur+p.r*2.4+.06)}}const m=src[0];g.act.add(V);m.onended=()=>{g.act.delete(V);try{env.disconnect()}catch(_){}};
 if(g.live&&g.act.size>T.max){let o=null;for(const v of g.act)if(v.end<now){o=v;break}o=o||g.act.values().next().value;o.kill(now);g.act.delete(o)}
 return V}

/* ---------- Zamanlayıcı ---------- */
function emit(a,b,song,pid,fn){ // [a,b) aralığındaki notalar
 const run=(p,s,e)=>{const L=p.bars*BAR;for(const c of P.ch){const l=p.d[c.id];if(!l)continue;for(const n of l){if(n.t>=L)continue;let i=Math.max(0,Math.ceil((a-s-n.t)/L));for(let t=s+n.t+i*L;t<e&&t<b;t+=L)if(!(n.o<1)||(hsh(t*7+n.k,c.id)+1)/2<n.o)fn(c,n,t,Math.min(n.l,e-t))}}};
 if(song){const gp=gapsL(),w=gp.length?wIds(P.ez):[],f0=fn,ez=P.ez?P.ez.lay.map(l=>l.p):[];for(const c of P.clips){const s=c.b*BAR,e=s+c.len*BAR;if(P.tm[c.tr]||e<=a||s>=b)continue;const p=PA(c.p);
  fn=!gp.length||w.includes(c.p)?f0:(h,n,t,l)=>{for(const[g0,g1]of gp){if(t>=g0-1&&t<g1-1)return;if(t<g0&&g0-t<1536)return f0(h,n,t,Math.min(l,g0-t),g0)}f0(h,n,t,l)}; // sessizlikte yalnız söz duyulur
  if(ez.includes(c.p))fn=cesit(fn);
  if(p)run(p,s,e)}}
 else if(ezM())for(const l of P.ez.lay)run(PA(l.p),0,Infinity);else{const p=PA(pid);if(p)run(p,0,Infinity)}}
const swing=t=>{const m=((t%48)+48)%48;return m>=24?P.sw*15*(1-(m-24)/24):0};
const T={lv:0,bad:0,w0:null,w1:0,la:LITE?.4:.16,max:LITE?44:110,skip:0,on:false,rec:false,song:true,tick:0,time:0,q:[],pos:0,vis:[]};
let tmr=null;
try{const w=new Worker(URL.createObjectURL(new Blob(['let i;onmessage=e=>{clearInterval(i);if(e.data)i=setInterval(()=>postMessage(0),25)}'],{type:'text/javascript'})));w.onmessage=()=>pumpT();w.onerror=()=>{tmr=null};tmr=w}catch(e){}
let itv=null;const timer=on=>{if(tmr)tmr.postMessage(on?1:0);clearInterval(itv);if(on)itv=setInterval(pumpT,tmr?120:25)};
function audio(){ // telefonda müzik yaparken geniş tampon (kopma olmaz), piyano çalarken kısa gecikme
 const w=LITE?(ED.view==='piano'||ED.view==='ses'?'balanced':'playback'):'interactive';if(AC&&LITE&&AC._w!==w&&!T.on&&!HELD.size){AC.close();AC=G=null}
 if(!AC){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}{const Y=window.AudioContext||window.webkitAudioContext;/* sesler 44,1 kHz; bağlam 48 kHz açılırsa tarayıcı her sesi kaba yöntemle çevirir */try{AC=new Y({latencyHint:w,sampleRate:44100})}catch(e){AC=new Y({latencyHint:w})}}AC._w=w;G=mkGraph(AC,true);if(T.lv>1)G.rev.disconnect(G.cv)}if(AC.state!=='running')AC.resume();return AC}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&AC&&T.on&&AC.state!=='running')AC.resume()});
const nowA=()=>AC.currentTime-Math.min(.4,AC.outputLatency||0);
function click(t,hi){const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=hi?1760:1175;g.gain.setValueAtTime(.32,t);g.gain.setTargetAtTime(0,t+.01,.014);o.connect(g).connect(G.pre);o.start(t);o.stop(t+.12)}
// ses saati gerçek saatin gerisinde kalıyorsa cihaz yetişemiyordur: yankı kısalır, sonra kapanır, eşzamanlı ses azalır
function lighter(){if(T.lv>=2)return;T.lv++;T.max=T.lv===1?28:18;if(T.lv===1)G.cv.buffer=ir(.8,AC.sampleRate);else{try{G.rev.disconnect(G.cv)}catch(_){}}}
function watch(){const a=AC.currentTime,w=performance.now()/1000;if(!T.w0||document.hidden||AC.state!=='running'||w-T.w1>.4){T.w0=[a,w];T.w1=w;T.bad=0;return}T.w1=w;const d=w-T.w0[1];if(d<1.5)return;if((a-T.w0[0])/d<.975){if(++T.bad>1){T.bad=0;lighter()}}else T.bad=0;T.w0=[a,w]}
function pumpT(){if(!T.on)return;watch();const now=AC.currentTime,sp=60/EB()/96;
 // geç kalındıysa notaları üst üste yığmak yerine o anı atlar ve tamponu büyütür
 if(T.time<now-.01){if(++T.skip>1){T.la=Math.min(.9,T.la+.12);if(LITE)T.max=Math.max(24,T.max-6)}while(T.time<now+.02){T.time+=12*sp;if(!tickEnd(T.tick+12))return}}
 const tw=T.song?tapeW():null;while(T.time<now+T.la){const a=T.tick,b=a+12,t0=T.time;
  if(a>=0)emit(a,b,T.song,ED.pat,(c,n,t,l,x)=>{const at=t0+(t-a+swing(t))*sp+huT(c,n,t);if(n.mute)return;const V=voice(G,c,n.k,huV(c,n,t),at,l*sp);if(V&&x!=null)V.kill(t0+(x-a)*sp);if(tw&&t+l>tw[0]&&t<tw[1])tapeV(V,at,t0+(tw[0]-a)*sp,t0+(tw[1]-a)*sp,now);T.vis.push([c.id,n.k,at,at+Math.max(.09,l*sp),n.v])});
  const f=T.song&&a>=0?swF(a):20000;if(f!==T.fl||f<20000){T.fl=f;for(const q of[G.fl,G.fl2])q.frequency.setTargetAtTime(f,t0,.02)}
  const fo=T.song&&a>=0?fadeF(a):1;if(fo!==T.fo){T.fo=fo;for(const q of[G.fd,G.fd2])q.gain.setTargetAtTime(fo,t0,.008)}
  if(a>=0&&P.br)for(const s of brS(G))s.br.gain.setTargetAtTime(brF(a),t0,.06);
  if((ED.met||a<0)&&a%96===0)click(t0,((a%BAR)+BAR)%BAR===0);
  T.q.push([t0,a]);T.time+=12*sp;if(!tickEnd(b))return}}
function tickEnd(b){T.tick=b;if(T.song){const e=songEnd();if(b>=e){if(P.loop&&e){T.tick=0;trCal(G,0,Infinity,T.time)}else{const w=(T.time-AC.currentTime)*1000;T.on=false;timer(0);setTimeout(()=>{if(!T.on){for(const q of[G.fd,G.fd2])q.gain.setTargetAtTime(1,AC.currentTime+.3,.05);T.pos=0;T.tick=0;ui()}},w);return false}}}else if(b>0&&b>=loopL())T.tick=0;return true}
function curPos(){if(!T.on)return T.pos;const now=nowA(),q=T.q;while(q.length>1&&q[1][0]<=now)q.shift();if(q.length&&q[0][0]<=now)T.pos=q[0][1]+Math.min(12,(now-q[0][0])*EB()*1.6);return T.pos}
async function play(from){if(DS.on)dosDur();if(MX.on)mDur();audio();if(T.wait)return;if(T.song&&!songEnd()){if(ED.view==='ana'){toast('Şarkında henüz çalan bir şey yok. Aşağıdaki kutulardan birini aç ya da bir katman yaz.',5000);return}T.song=false;toast('Şarkı düzeni boş olduğu için döngü çalınıyor.')}
 T.wait=true;ui();try{await ready();if(T.song)await trHaz()}finally{T.wait=false}if(from!=null)T.pos=from;const L=T.song?songEnd():loopL();let s=Math.floor(T.pos/12)*12;if(s>=L)s=0;
 if(T.rec)s-=BAR;T.tick=s;T.time=AC.currentTime+.06;T.q=[];T.vis=[];T.on=true;T.fl=0;T.fo=-1;T.w0=null;T.pos=s;if(T.song)trCal(G,s,Infinity,T.time);timer(1);pumpT();ui()}
function halt(){timer(0);T.on=false;if(G){trSus(G);for(const q of[G.fd,G.fd2]){q.gain.cancelScheduledValues(0);q.gain.setTargetAtTime(1,AC.currentTime,.02)}for(const q of[G.fl,G.fl2]){q.frequency.cancelScheduledValues(0);q.frequency.setTargetAtTime(20000,AC.currentTime,.02)}}if(G)for(const v of[...G.act])v.kill(AC.currentTime);if(G)for(const s of G.st.values()){s.last=null;s.du.gain.cancelScheduledValues(0);s.du.gain.setTargetAtTime(1,AC.currentTime,.01);s.br.gain.cancelScheduledValues(0);s.br.gain.setTargetAtTime(1,AC.currentTime,.05)}T.vis=[];T.q=[];if(T.pos<0)T.pos=0;ui()}
function stop(){const w=T.on;halt();T.rec=false;T.pos=0;ui()}

/* Canlı çalma + kayıt */
const HELD=new Map();
function noteOn(k,v=.8,h=CH(ED.ch)){if(!h||k<0||k>127)return;audio();noteOff(k,true);const V=voice(G,h,k,v,AC.currentTime,null),r={V,v,h,k,on:true};if(T.on&&T.rec&&!T.song&&curPos()>-20)r.t=Math.max(0,curPos()),r.at=AC.currentTime;HELD.set(k,r);dirty()}
function noteOff(k,force){const r=HELD.get(k);if(!r)return;if(r.on&&r.t!=null){const p=PA(ED.pat),L=p.bars*BAR,sn=ED.snap||1;let t=Math.round(r.t/sn)*sn%L,l=Math.max(sn>1?sn:12,Math.round((AC.currentTime-r.at)*EB()*1.6/12)*12);snap();(p.d[r.h.id]=p.d[r.h.id]||[]).push({t:Math.round(t),l:Math.min(l,L-t),k,v:r.v});chg()}
 r.on=false;r.t=null;if(ED.sus&&!force){dirty();return}if(r.V)force&&r.V.kill?r.V.kill(AC.currentTime):r.V.off();HELD.delete(k);dirty()}
function pedal(on){ED.sus=on;if(!on)for(const[k,r]of[...HELD])if(!r.on)noteOff(k);$('ped').setAttribute('aria-pressed',on)}
function audition(h,k,v=.8,d=.35){audio();voice(G,h,k,v,AC.currentTime,d)}

/* ---------- Dışa aktarma ---------- */
async function renderWav(song,loops,rg){await ready();if(song)await trHaz();const S=rg?rg[0]:0,L=(rg?rg[1]:song?songEnd():loopL()*loops)-S,tw=song?tapeW():null,sp=60/EB()/96,dur=L*sp+Math.min(6,P.rs+1);
 const c=new OfflineAudioContext(2,Math.ceil(dur*44100),44100),g=mkGraph(c,false),ev=[];emit(S,S+L,song,ED.pat,(h,n,t,l,x)=>{if(!n.mute)ev.push([Math.max(0,(t-S+swing(t))*sp+huT(h,n,t)),h,n,Math.min(l,S+L-t)*sp,huV(h,n,t),x==null?null:(x-S)*sp,tw&&t+l>tw[0]&&t<tw[1]])});ev.sort((a,b)=>a[0]-b[0]);if(P.br)for(const s of brS(g))for(let t=0;t<L;t+=24)s.br.gain.setTargetAtTime(brF(t+S),t*sp,.06);if(song)trCal(g,S,S+L,0);if(song&&P.au.length)for(let t=0;t<L;t+=24)for(const q of[g.fl,g.fl2])q.frequency.setTargetAtTime(swF(t+S),t*sp,.02);if(song&&P.ez&&P.ez.mo)for(let t=0;t<=L;t+=12)for(const q of[g.fd,g.fd2])q.gain.setTargetAtTime(fadeF(t+S),t*sp,.008);
 let i=0;const go=t=>{while(i<ev.length&&ev[i][0]<t){const[a,h,n,l,v,x,tp]=ev[i++],V=voice(g,h,n.k,v,a,l);if(V&&x!=null)V.kill(x);if(tp)tapeV(V,a,(tw[0]-S)*sp,(tw[1]-S)*sp,0)}};
 if(typeof c.suspend==='function'){const Q=1.5;go(Q);for(let t=Q;t<dur;t+=Q)c.suspend(t).then(()=>{go(t+Q);toast('Ses hazırlanıyor: '+Math.round(t/dur*100)+'%',5000);c.resume()})}else go(1e9);
 return c.startRendering()}
function wavBlob(b,bit=16){const n=b.length,L=b.getChannelData(0),R=b.getChannelData(1),y=bit/8,o=new DataView(new ArrayBuffer(44+n*2*y)),w=(p,s)=>[...s].forEach((c,i)=>o.setUint8(p+i,c.charCodeAt(0)));
 w(0,'RIFF');o.setUint32(4,36+n*2*y,true);w(8,'WAVEfmt ');o.setUint32(16,16,true);o.setUint16(20,1,true);o.setUint16(22,2,true);o.setUint32(24,44100,true);o.setUint32(28,88200*y,true);o.setUint16(32,2*y,true);o.setUint16(34,bit,true);w(36,'data');o.setUint32(40,n*2*y,true);
 if(bit===24)for(let i=0,p=44;i<n;i++)for(const X of[L,R]){const v=Math.round(Math.max(-1,Math.min(1,X[i]))*8388607);o.setInt16(p,v&65535,true);o.setInt8(p+2,v>>16);p+=3}
 else for(let i=0,p=44;i<n;i++,p+=4){o.setInt16(p,Math.max(-1,Math.min(1,L[i]))*32767,true);o.setInt16(p+2,Math.max(-1,Math.min(1,R[i]))*32767,true)}return new Blob([o.buffer],{type:'audio/wav'})}
function midiBlob(song){const u=(n,b)=>{const r=[];for(let i=b-1;i>=0;i--)r.push(n>>>i*8&255);return r},vl=n=>{const r=[n&127];while(n>>=7)r.unshift(n&127|128);return r},trk=d=>[77,84,114,107,...u(d.length+4,4),...d,0,255,47,0];
 const L=song?songEnd():loopL(),by=new Map();emit(0,L,song,ED.pat,(h,n,t,l)=>{if(!by.has(h.id))by.set(h.id,[]);const d=INS[h.ins].c===3,k=Math.max(0,Math.min(127,d?INS[h.ins].gm:n.k+h.p.tr)),v=Math.max(1,Math.round(n.v*127));by.get(h.id).push([t,1,k,v],[t+Math.max(1,Math.min(l,L-t)),0,k,0])});
 const q=Math.round(6e7/EB()),T0=[trk([0,255,81,3,...u(q,3),0,255,88,4,4,2,24,8])];let mc=0;
 for(const h of P.ch){const e=by.get(h.id);if(!e)continue;const d=INS[h.ins].c===3;let c=9;if(!d){c=mc++%15;if(c>=9)c++}e.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const nm=[...new TextEncoder().encode(h.name)].slice(0,120),o=[0,255,3,nm.length,...nm];if(!d)o.push(0,192|c,INS[h.ins].gm);let p=0;for(const[t,on,k,v]of e){o.push(...vl(t-p),(on?144:128)|c,k,v);p=t}T0.push(trk(o))}
 const all=[77,84,104,100,0,0,0,6,0,1,...u(T0.length,2),0,96];let n=all.length;for(const t of T0)n+=t.length;const out=new Uint8Array(n);out.set(all);let p=all.length;for(const t of T0){out.set(t,p);p+=t.length}return new Blob([out],{type:'audio/midi'})}
const GMI=g=>g<4?'grand':g<6?'ep':g<7?'harpsi':g<8?'dx':g<12?'mbox':g<16?'marimba':g<24?'organ':g<32?'guitar':g<39?'subb':g<40?'reese':g<42?'violin':g<44?'cello':g<45?'strings':g<46?'pizz':g<47?'harp':g<48?'timp':g<52?'strings':g<56?'choir':g<64?'brass':g<69?'oboe':g<72?'clar':g<80?'flute':g<81?'lead':g<88?'saw':g===90?'pluck':g<96?'padw':g===104?'baglama':'pluck';
const GMD=k=>({35:'k808',36:'kac',37:'rim',38:'sac',39:'clap',40:'s909',42:'hhc',44:'hhc',46:'hho',49:'crash',57:'crash',52:'crash',55:'crash',51:'ride',53:'ride',59:'ride',54:'tamb',56:'cow',69:'shk',70:'shk',60:'tek',61:'dum',62:'tek',63:'tek',64:'dum'})[k]||(k>=41&&k<=50?'tom':'rim');
function readMidi(buf,name){const d=new DataView(buf);let p=0;const s=n=>{let r='';while(n--)r+=String.fromCharCode(d.getUint8(p++));return r};if(s(4)!=='MThd')throw Error('Bu dosya bir MIDI dosyası değil.');
 const hl=d.getUint32(p);p+=4;const nt=d.getUint16(p+2),dv=d.getUint16(p+4);p+=hl;if(dv&0x8000)throw Error('SMPTE zamanlı MIDI desteklenmiyor.');const q=blank(),R=new Map();let bpm=0,end=0;q.name=name;
 for(let i=0;i<nt&&p<d.byteLength-8;i++){const id=s(4),len=d.getUint32(p);p+=4;const e=Math.min(d.byteLength,p+len);if(id!=='MTrk'){p=e;continue}let t=0,rs=0,tn='';const op={},pg={};
  const vl=()=>{let v=0,b;do{b=d.getUint8(p++);v=v<<7|b&127}while(b&128);return v};
  while(p<e){t+=vl();let b=d.getUint8(p);if(b&128){p++;if(b<240)rs=b}else b=rs;
   if(b===255){const ty=d.getUint8(p++),l=vl();if(ty===81&&!bpm)bpm=6e7/(d.getUint8(p)<<16|d.getUint8(p+1)<<8|d.getUint8(p+2));if(ty===3&&!tn)tn=new TextDecoder().decode(new Uint8Array(buf,p,l)).trim();p+=l;continue}
   if(b>=240){p+=vl();continue}const c=b&15,h=b>>4,x=d.getUint8(p++),y=h===12||h===13?0:d.getUint8(p++);
   if(h===12)pg[c]=x;else if(h===9&&y){(op[c+':'+x]=op[c+':'+x]||[]).push([t,y])}
   else if(h===8||h===9){const o=(op[c+':'+x]||[]).shift();if(!o)continue;const g=c===9?'d'+GMD(x):i+':'+c;if(!R.has(g))R.set(g,{ins:c===9?GMD(x):GMI(pg[c]||0),nm:c===9?'':tn,n:[]});const a=Math.round(o[0]*96/dv),z=Math.round(t*96/dv);R.get(g).n.push({t:a,l:Math.max(6,z-a),k:c===9?60:x,v:Math.max(.05,o[1]/127)});end=Math.max(end,z)}}
  p=e}
 if(!R.size)throw Error('Dosyada nota bulunamadı.');q.bpm=Math.max(40,Math.min(240,Math.round(bpm||120)));const pt=addPat(q,name.slice(0,30),Math.min(512,Math.max(1,Math.ceil(end/BAR))));
 for(const g of[...R.values()].slice(0,40)){const c=addCh(q,g.ins,g.nm?{name:g.nm.slice(0,40)}:{});pt.d[c.id]=g.n}q.clips=[{p:pt.id,tr:0,b:0,len:pt.bars}];return q}

/* ---------- Hazır parçalar ---------- */
const N=(t,l,k,v=.8)=>({t,l,k,v});
const X=(s,v=.85)=>[...s].flatMap((c,i)=>c==='.'?[]:[N(i*24,24,60,c==='x'?v:c==='X'?1:c==='o'?v*.55:v)]);
function demoKanon(){const p=blank();Object.assign(p,{name:'Kanon elektro',bpm:122,key:2,sc:'maj',rs:3});
 const pn=addCh(p,'grand',{rev:.28}),st=addCh(p,'strings',{vol:.72,rev:.4,duck:.35}),vn=addCh(p,'violin',{vol:.7,rev:.4,pan:.15}),bs=addCh(p,'reese',{vol:.78,rev:0,duck:.8}),pl=addCh(p,'pluck',{vol:.66,del:.35,rev:.2,pan:-.2,duck:.5}),pd=addCh(p,'saw',{vol:.58,rev:.25,duck:.85,p:{cut:.7}}),
  k=addCh(p,'k909',{vol:.88}),c=addCh(p,'clap',{vol:.72,rev:.15}),h=addCh(p,'hhc',{vol:.7,pan:.15}),o=addCh(p,'hho',{vol:.68}),cr=addCh(p,'crash',{vol:.7,rev:.2}),ri=addCh(p,'rise',{vol:.6,rev:.2}),sn=addCh(p,'s909',{vol:.6,rev:.15});
 const B=[50,45,47,42,43,38,43,45],C=[[62,66,69],[61,64,69],[62,66,71],[61,66,69],[59,62,67],[57,62,66],[59,62,67],[61,64,69]];
 const A=addPat(p,'Piyano',4);A.d[pn.id]=C.flatMap((x,i)=>{const t=i*192;return[N(t,190,B[i],.72),N(t,188,B[i]-12,.5),N(t,90,x[2],.66),N(t+48,60,x[0],.5),N(t+96,60,x[1],.56),N(t+144,60,x[2],.5)]});
 const Y=addPat(p,'Yaylılar',4);Y.d[st.id]=C.flatMap((x,i)=>x.map(n=>N(i*192,188,n,.6)).concat(N(i*192,188,B[i],.62)));Y.d[vn.id]=[78,76,74,73,71,69,71,73].map((n,i)=>N(i*192,186,n,.75));
 const M=addPat(p,'Keman ezgisi',4);M.d[vn.id]=[74,78,81,79,78,74,78,76,74,71,74,81,79,83,81,79].map((n,i)=>N(i*96,92,n,.78));
 const D0=addPat(p,'Hafif ritim',1);D0.d[k.id]=X('X...X...X...X...',.85);D0.d[h.id]=X('..x...x...x...x.',.6);
 const D=addPat(p,'Ana ritim',1);D.d[k.id]=X('X...X...X...X...');D.d[c.id]=X('....x.......x...');D.d[h.id]=X('xoxoxoxoxoxoxoxo',.62);D.d[o.id]=X('..x...x...x...x.',.7);
 const Bs=addPat(p,'Bas',4);Bs.d[bs.id]=B.flatMap((n,i)=>[48,96,144].map((t,j)=>N(i*192+t,j===1?40:44,n-(n>45?12:0),j===1?.6:.85)));
 const Pl=addPat(p,'Pluck arpej',4);Pl.d[pl.id]=C.flatMap((x,i)=>{const a=[...x,...x.map(n=>n+12)];return[0,1,2,3,4,3,2,1].map((j,s)=>N(i*192+s*24,22,a[j]+12,s%4===0?.85:.6))});
 const Sw=addPat(p,'Synth akor',4);Sw.d[pd.id]=C.flatMap((x,i)=>x.map(n=>N(i*192,184,n+12,.66)));
 const F=addPat(p,'Geçiş',2);F.d[sn.id]=[...Array(8)].map((_,i)=>N(i*48,24,60,.3+i*.03)).concat([...Array(16)].map((_,i)=>N(384+i*24,24,60,.5+i*.03)));F.d[ri.id]=[N(0,768,60,.9)];
 const Z=addPat(p,'Zil',1);Z.d[cr.id]=[N(0,24,60,.8)];
 const cl=(q,tr,b,len)=>p.clips.push({p:q.id,tr,b,len});
 cl(A,0,0,24);cl(A,0,32,8);cl(Y,1,4,20);cl(Y,1,24,12);cl(M,2,8,4);cl(M,2,12,12);cl(M,2,28,8);cl(D0,3,8,8);cl(D,3,16,8);cl(D,3,28,8);cl(Bs,4,8,16);cl(Bs,4,28,8);cl(Pl,5,12,12);cl(Pl,5,24,12);cl(Sw,6,16,8);cl(Sw,6,28,8);cl(F,7,14,2);cl(F,7,26,2);cl(Z,8,16,1);cl(Z,8,28,1);cl(Z,8,36,1);return p}
function demoPrelud(){const p=blank();Object.assign(p,{name:'Prelüd Do majör (Bach)',bpm:68,key:0,sc:'maj',rs:3.2,loop:0});const c=addCh(p,'grand',{rev:.34,p:{r:.5}});
 const B='60 64 67 72 76|60 62 69 74 77|59 62 67 74 77|60 64 67 72 76|60 64 69 76 81|60 62 66 69 74|59 62 67 74 79|59 60 64 67 72|57 60 64 67 72|50 57 62 66 72|55 59 62 67 71|55 58 64 67 73|53 57 62 69 74|53 56 62 65 71|52 55 60 67 72|52 53 57 60 65|50 53 57 60 65|43 50 55 59 65|48 52 55 60 64|48 55 58 60 64|41 53 57 60 64|42 48 57 60 63|44 53 59 60 62|43 53 55 59 62|43 52 55 60 64|43 50 55 60 65|43 50 55 59 65|43 51 57 60 66|43 52 55 60 67|43 50 55 60 65|43 50 55 59 65|36 48 55 58 64'.split('|').map(x=>x.split(' ').map(Number));
 const vel=i=>.52+.14*Math.sin(i/32*Math.PI*2.4-1)+(i>19&&i<29?.08:0);
 for(let s=0;s<4;s++){const q=addPat(p,`Ölçü ${s*8+1}-${s*8+8}`,8),l=q.d[c.id]=[];for(let b=0;b<8;b++){const i=s*8+b,x=B[i],v=vel(i);for(let h=0;h<2;h++){const t=b*BAR+h*192;l.push(N(t,190,x[0],v+.08),N(t+24,166,x[1],v-.04));[2,3,4,2,3,4].forEach((j,k)=>l.push(N(t+48+k*24,34,x[j],v-.08+(j===4?.07:0))))}}p.clips.push({p:q.id,tr:0,b:s*8,len:8})}
 const q=addPat(p,'Bitiş',4),l=q.d[c.id]=[];const run=(b,a,u,r)=>{l.push(N(b*BAR,380,a,.58),N(b*BAR+24,356,u,.48));r.forEach((k,i)=>l.push(N(b*BAR+48+i*24,34,k,.5-.006*i)))};run(0,36,48,[53,57,60,65,60,57,60,57,53,57,53,50,53,50]);run(1,36,47,[67,71,74,77,74,71,74,71,67,71,62,65,64,62]);[36,48,64,67,72].forEach((k,i)=>l.push(N(2*BAR+i*3,700,k,.5)));p.clips.push({p:q.id,tr:0,b:32,len:4});return p}
function demoGece(){const p=blank();Object.assign(p,{name:'Gece treni',bpm:112,key:9,sc:'min',rs:2.6,dt:3});
 const k=addCh(p,'k808',{vol:.9}),s=addCh(p,'s909',{vol:.75,rev:.3}),h=addCh(p,'hhc',{vol:.7}),o=addCh(p,'hho',{vol:.6}),t=addCh(p,'tom',{vol:.7,rev:.3}),ac=addCh(p,'acid',{vol:.72,duck:.5,drv:.2}),pd=addCh(p,'padw',{vol:.72,rev:.35,duck:.45}),ar=addCh(p,'pluck',{vol:.6,del:.4,pan:.25}),ld=addCh(p,'saw',{vol:.6,del:.3,rev:.25}),e=addCh(p,'ep',{vol:.72,rev:.25});
 const R=[45,41,48,43],C=[[57,60,64],[57,60,65],[55,60,64],[55,59,62]];
 const D=addPat(p,'Ritim',1);D.d[k.id]=X('X...X...X...X.x.');D.d[s.id]=X('....X.......X...');D.d[h.id]=X('xoxoxoxoxoxoxoxo',.6);D.d[o.id]=X('..............x.',.7);
 const D2=addPat(p,'Ritim geçiş',1);D2.d[k.id]=X('X...X...X.......');D2.d[s.id]=X('....X.......x.xX');D2.d[t.id]=[[8,67],[9,67],[10,62],[11,62],[12,57],[13,57],[14,52],[15,52]].map(([a,b])=>N(a*24,24,b,.8));
 const Bs=addPat(p,'Asit bas',4);Bs.d[ac.id]=R.flatMap((r,b)=>[0,0,12,0,0,12,0,10,0,0,12,0,7,0,12,10].map((d,i)=>N(b*BAR+i*24,i%4===2?30:20,r+(d===10&&b?7:d)-12*(r>46),i%4===0?.95:i%3===2?.85:.6)));
 const Pd=addPat(p,'Pad',4);Pd.d[pd.id]=C.flatMap((x,b)=>[...x,x[0]-12].map(n=>N(b*BAR,378,n,.7)));
 const Ar=addPat(p,'Arpej',4);Ar.d[ar.id]=C.flatMap((x,b)=>[...Array(16)].map((_,i)=>N(b*BAR+i*24,20,x[i%3]+12+(i%6>2?12:0),i%4?.6:.85)));
 const Ep=addPat(p,'Elektrikli piyano',4);Ep.d[e.id]=C.flatMap((x,b)=>[[0,130],[144,90],[288,80]].flatMap(([a,l],j)=>x.map(n=>N(b*BAR+a,l,n,j?.5:.65))));
 const Ld=addPat(p,'Ezgi',4);Ld.d[ld.id]=[[0,144,76],[144,48,74],[192,96,72],[288,96,69],[384,144,72],[528,48,74],[576,192,77],[768,144,79],[912,48,76],[960,96,74],[1056,96,72],[1152,144,71],[1296,48,74],[1344,144,79],[1488,48,74]].map(([a,l,n])=>N(a,l-6,n,.8));
 const cl=(q,tr,b,len)=>p.clips.push({p:q.id,tr,b,len});
 cl(Pd,0,0,32);cl(Ep,1,0,8);cl(Ep,1,20,12);cl(Bs,2,4,16);cl(Bs,2,24,8);cl(D,3,4,3);cl(D2,3,7,1);cl(D,3,8,7);cl(D2,3,15,1);cl(D,3,16,4);cl(D2,3,23,1);cl(D,3,24,7);cl(D2,3,31,1);cl(Ar,4,8,12);cl(Ar,4,20,12);cl(Ld,5,12,8);cl(Ld,5,24,8);return p}
function demoBos(kit){const p=blank();const L=kit==='klasik'?['grand','strings','violin','cello','flute','harp','timp']:kit==='ritim'?['k909','clap','hhc','hho','s909','subb','stab','saw']:['k909','clap','hhc','grand'];p.name=kit==='klasik'?'Yeni klasik parça':kit==='ritim'?'Yeni elektronik parça':'Yeni proje';L.forEach(i=>addCh(p,i));addPat(p,'Desen 1',kit==='klasik'?4:1);if(kit==='klasik')p.bpm=90;return p}
