// Hızlı kontrol: her tarz açılır, yardımcının bütün araçları çalışır, WAV üretilir. Önce: sh build.sh
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();let hata=0;p.on('pageerror',e=>{hata++;console.log('HATA',e.message)});
await p.goto('file://'+path.resolve(__dirname,'../site/index.html'));await p.waitForTimeout(500);
const r=await p.evaluate(async()=>{const e=[];for(const g in GEN){load(ezNew(g));for(const k of RK)for(const t of TFOR[k]){TOOL[t][2](k);for(const l of P.ez.lay)for(const c of l.c)for(const n of PA(l.p).d[c]||[])if(n.t<0||n.t>=1536||n.l<=0||(l.r!=='dr'&&!isW(c)&&!inSc(n.k)))e.push([g,k,t,n.k,n.t].join(' '))}}
 load(ezNew('phonk'));await ready();setMode(false);const w=await renderWav(false,1);let m=0;for(const v of w.getChannelData(0))m=Math.max(m,Math.abs(v));if(!(m>.2&&m<=1))e.push('WAV düzeyi '+m);return{tarz:Object.keys(GEN).length,hatalar:e.slice(0,10)}});
console.log(r);await b.close();process.exit(hata||r.hatalar.length?1:0)})();
