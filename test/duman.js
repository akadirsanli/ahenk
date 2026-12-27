// Hızlı kontrol: her tarz açılır, yardımcının bütün araçları çalışır, WAV üretilir. Önce: sh build.sh
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();let hata=0;p.on('pageerror',e=>{hata++;console.log('HATA',e.message)});
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(500);
const r=await p.evaluate(async()=>{const e=[];for(const g in GEN){load(ezNew(g));for(const k of RK)for(const t of TFOR[k]){TOOL[t][2](k);for(const l of P.ez.lay)for(const c of l.c)for(const n of PA(l.p).d[c]||[])if(n.t<0||n.t>=1536||n.l<=0||(l.r!=='dr'&&!isW(c)&&!inSc(n.k)))e.push([g,k,t,n.k,n.t].join(' '))}}
 const db=(w,a,b)=>{const x=w.getChannelData(0);let q=0;for(let i=a*44100|0;i<(b*44100|0);i++)q+=x[i]*x[i];return 10*Math.log10(q/((b-a)*44100)+1e-9)},fark=[];
 for(const k in ANK){load(ezNew('phonk'));moBuild({k,w:0,len:'kisa',en:'dongu'});await ready();const w=await renderWav(true,1),sp=60/EB()/96,t=secT()[1]*BAR*sp,g=ANK[k].g*sp,o=db(w,t-g-1,t-g),s=db(w,t-g*.5,t-.02),n=db(w,t,t+1.5);fark.push(k+' '+[o,s,n].map(Math.round));if(s>n-15)e.push(k+': an öncesi sessiz değil');if(n<o+2)e.push(k+': an öncesinden güçlü değil')}
 load(ezNew('phonk'));await ready();setMode(false);const w=await renderWav(false,1);let m=0;for(const v of w.getChannelData(0))m=Math.max(m,Math.abs(v));if(!(m>.2&&m<=1))e.push('WAV düzeyi '+m);const rms=x=>{let q=0;for(const v of x)q+=v*v;return Math.sqrt(q/x.length)},mp3=[];for(const k of['s','m']){const m=await mp3Blob(w,FMT[k][2],'Deneme'),d=await new OfflineAudioContext(2,1,44100).decodeAudioData(await m.arrayBuffer()),o=rms(d.getChannelData(0))/rms(w.getChannelData(0));mp3.push(k+' '+m.size+' bayt, düzey '+o.toFixed(2));if(o<.85||o>1.15||Math.abs(d.duration-w.duration)>.2)e.push('MP3 bozuk: '+k)}
 return{mp3,fark,tarz:Object.keys(GEN).length,hatalar:e.slice(0,10)}});
console.log(r);// Sesim: her efekt sağlam ses üretir, şarkıya koyulan ses duyulur, proje dosyasından geri gelir
const sm=await p.evaluate(async()=>{const e=[],tp=b=>{let m=0;for(const v of b.getChannelData(0)){if(!isFinite(v))return NaN;m=Math.max(m,Math.abs(v))}return m};load(ezNew('phonk'));setMain('ses');ornek();const id=SS.id;
 for(const k in PRE){SMP[id].f=fxC(PRE[k][1]);sesUyg();if(!(tp(AB[id])>.5)||!AB[id+'_1'])e.push(k)}SMP[id].f=fxC({});sesUyg();
 for(const y in YER){load(ezNew('phonk'));const r=YER[y][2](id);chg();for(const l of P.ez.lay)if(l.r!==r)LC(l).forEach(c=>c.mute=1);if(!(tp(await renderWav(false,1))>.05))e.push(y)}
 const o=JSON.parse(pack()),g=cleanS(o.S);if(!g[id]||fix(o.P).ch.filter(c=>c.ins==='smp').length!==P.ch.filter(c=>c.ins==='smp').length)e.push('paket');return e});console.log('sesim hataları',sm);if(sm.length)hata++;
await b.close();process.exit(hata||r.hatalar.length?1:0)})();
