/* ---------- Hazır ses paketi: gerçek insan sesleri, beatbox, korolar, ritimler ---------- */
const PKO=Object.fromEntries(PKM.map(m=>[m.id,m])),PKC={hay:'Haykırış',trk:'Türkçe söz',eng:'İngilizce söz',dog:'Vokal ve koro',bbx:'Beatbox',don:'Hazır ritim'};
const KRAD={kkah:'Kadın korosu “aa”',kkoo:'Kadın korosu “uu”',ekah:'Erkek korosu “aa”',ekoh:'Erkek korosu “oo”, kalın'};
CATS.push('Haykırış ve söz','Beatbox');
for(const m of PKM)if(m.k!=='don')S(m.id,m.ad,m.k==='bbx'?6:5,'d',{bbx:1,trk:1.2,eng:1.2}[m.k]||.95,{bkick:36,bkick2:36,bsn:38,bsn2:38,bhh:42,bho:46,bclap:39,bcr:49,btom:47}[m.id]||49,{d:1});
for(const k in PKK)S(k,KRAD[k],4,'l',1.05,52,{a:.16,r:.6,vib:.04});
// MP3 çözücünün başa eklediği boşluk, kaydın bilinen başlangıcına göre atılır
async function pkCoz(k){const u=Uint8Array.from(atob(PKV[k]),c=>c.charCodeAt(0)).buffer,b=await new OfflineAudioContext(1,1,44100).decodeAudioData(u),x=b.getChannelData(0),m=PKO[k];let y;
 if(!m){const S=44100,X=.35*S|0,a=.09*S|0,n=Math.min(x.length-a-.08*S,2.45*S)-X|0;y=new Float32Array(n);for(let i=0;i<n;i++)y[i]=x[a+i];for(let i=0;i<X;i++){const t=i/X*Math.PI/2;y[i]=x[a+i]*Math.sin(t)+x[a+n+i]*Math.cos(t)}}
 else{let p=0,i=0;for(const v of x)p=Math.max(p,Math.abs(v));while(i<x.length&&Math.abs(x[i])<=.05*p)i++;const a=Math.max(0,i-Math.round(m.o*44100)),n=Math.round((m.k==='don'?m.bar*240/m.bpm:m.n)*44100);y=new Float32Array(n);y.set(x.subarray(a,Math.min(x.length,a+n)));for(let j=0;j<60&&m.k!=='don';j++)y[n-1-j]*=j/60}
 const o=new AudioBuffer({numberOfChannels:1,length:y.length,sampleRate:44100});o.getChannelData(0).set(y);return o}
const krYak=(id,k)=>PKK[id].reduce((a,b)=>Math.abs(b[1]-k)<Math.abs(a[1]-k)?b:a);
const pkBuf=async(id,k)=>{const q=(PKK[id]?krYak(id,k??60)[0]:id)+':0';await need(q);return BUF.get(q)};
// paketteki sesi kendi kaydın gibi işlenebilir hale getirir
async function pkAl(id){const m=PKO[id],b=await pkBuf(id),x=hizla(b.getChannelData(0),44100/VR);return sesEkle(enY(PKK[id]?Float32Array.from({length:VR*3},(_,i)=>x[i%x.length]*Math.min(1,i/1500,(VR*3-i)/4000)):x),m?m.ad:KRAD[id],{ec:.15})}
async function pkDin(id){audio();const b=await pkBuf(id);if(!b)return;sesSus();const q=AC.createBufferSource(),g=AC.createGain();q.buffer=b;const L=PKK[id]?2:b.duration;q.loop=!!PKK[id];g.gain.setValueAtTime(.8,AC.currentTime);if(PKK[id]){g.gain.setValueAtTime(0,AC.currentTime);g.gain.linearRampToValueAtTime(.8,AC.currentTime+.12);g.gain.setValueAtTime(.8,AC.currentTime+1.5);g.gain.linearRampToValueAtTime(0,AC.currentTime+2)}q.connect(g).connect(G.pre);q.start();q.stop(AC.currentTime+L+.02);SS.src=q;SS.sid='paket';SS.st=AC.currentTime;SS.sd=L;q.onended=()=>{g.disconnect();if(SS.src===q)SS.src=null}}
// ritim ana ekrana kendi izi olarak gelir; şarkı boşsa tempoyu o belirler
async function ritKoy(id){const m=PKO[id],b=await pkBuf(id),n=b.length,k=Math.max(1,Math.round(Math.min(32,Math.max(8,songEnd()/BAR))/m.bar)),x=new Float32Array(n*k),y=b.getChannelData(0);for(let i=0;i<k;i++)x.set(y,i*n);const s=await trSakla(mkN([x,x.slice()]));if(!songEnd()){P.bpm=Math.round(m.bpm);$('bpm').value=P.bpm}trKoy('ekle',{s,ad:m.ad,du:x.length/44100,bpm:m.bpm,bt:0})}
async function pkKoy(id){const m=PKO[id];if(m&&m.k==='don')return ritKoy(id);need1();if(PKK[id]){snap();const l=LY('ak'),c=CH(l.c[0]);if(!cnt('ak'))ezGen(P,'ak',bestIdea('ak'));Object.assign(c,{ins:id,name:INS[id].n,p:{...INS[id].p}});delete c.sid;c.rev=.4;warm(c);sesGir('ak');chg();await ready();setMode(false);if(!T.on)play(0);toast('Akorlarını artık koro söylüyor.');sesDraw();return}
 await pkAl(id);sesKoy(m.k==='bbx'||m.n<1.2?'soz':'nak')}
/* tutan ritimler: her türün herkesin bildiği vuruş kalıbı. Satırlar: kick, trampet ya da el çırpma, kapalı zil, açık zil, ek ses */
const RTM={
 phonk:['Phonk',140,'808','X.....X...X.....|....X.......X...|x.x.x.x.x.x.x.x.|..............x.|X..X..X.X..X..X.'],
 trap:['Trap',140,'808','X......X..X.....|........X.......|x.x.xxx.x.x.x.xx|......x.........|................'],
 drill:['Drill',142,'808','X..X......X..X..|......X.......X.|x..x..x.x..x..x.|................|................'],
 bap:['Boom bap',90,'funk','X......X..X.....|....X.......X...|x.x.x.x.x.x.x.x.|..............x.|................'],
 house:['House',124,'909','X...X...X...X...|....X.......X...|x.x.x.x.x.x.x.x.|..X...X...X...X.|................'],
 disko:['Disko',118,'funk','X...X...X...X...|....X.......X...|x.xxx.xxx.xxx.xx|..X...X...X...X.|................'],
 techno:['Techno',134,'909','X...X...X...X...|............X...|..x...x...x...x.|..x...x...x...x.|...x..x....x..x.'],
 dembow:['Reggaeton',94,'909','X...X...X...X...|...X..X....X..X.|x.x.x.x.x.x.x.x.|................|................'],
 afro:['Afrobeat',104,'latin','X..X....X..X....|....x..x....x...|x.xxx.xxx.xxx.xx|..x..x..x...x...|......x.......x.'],
 ama:['Amapiano',112,'909','X...X...X...X...|......x..x....x.|xxxxxxxxxxxxxxxx|..x...x...x...x.|...X..X....X..X.'],
 jersey:['Jersey club',136,'909','X...X...X..X..X.|....X.......X...|x.x.x.x.x.x.x.x.|................|................'],
 dnb:['Drum and bass',174,'ac','X.........X.....|....X.......X...|x.x.x.x.x.x.x.x.|................|................'],
 kirik:['Kırık ritim',165,'funk','X.X.......XX....|....X..x.x..X..x|x.x.x.x.x.x.x.x.|..........x.....|................'],
 synth:['Synthwave',100,'909','X...X...X...X...|....X.......X...|x.xxx.xxx.xxx.xx|................|................'],
 yarim:['Yarım tempo, slowed',72,'808','X.........X.....|........X.......|x...x...x...x...|......x.........|................'],
 rock:['Rock',120,'rock','X.....X.X.......|....X.......X...|x.x.x.x.x.x.x.x.|................|................']};
function ritYaz(id){const[ad,bpm,kt,s]=RTM[id],l=LY('dr'),pt=PA(l.p);snap();pt.d={};const K=KIT[kt][1];LC(l).forEach((c,j)=>{const i=K[j];if(i&&c.ins!==i){if(c.name===INS[c.ins].n)c.name=INS[i].n;c.ins=i;delete c.sid;c.p={...INS[i].p};c.src=KICK.test(i)?1:0;warm(c)}});s.split('|').forEach((r,j)=>{const c=l.c[j];if(c==null)return;const o=[];for(let b=0;b<4;b++)[...r].forEach((q,i)=>{if(q!=='.')o.push(N(b*BAR+i*24,24,60,q==='X'?.95:q==='o'?.35:.7))});if(o.length)pt.d[c]=o});if(P.ez.sf&&RK.every(r=>r==='dr'||!cnt(r))&&!trk().length){P.bpm=bpm;$('bpm').value=bpm}chg();ezEdit();ready().then(()=>{if(!T.on){setMode(false);play(0)}});toast(`${ad} ritmi yazıldı.${Math.abs(P.bpm-bpm)>4?` Bu ritim genelde ${bpm} BPM çalınır.`:''}`,4500)}
