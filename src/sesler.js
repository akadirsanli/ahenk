/* ---------- Ses üretimi: tüm tınılar burada hesaplanır (Worker içinde de aynı kaynak çalışır) ---------- */
function DSP(){
 const SR=44100,TAU=Math.PI*2,hz=m=>440*2**((m-69)/12);
 let sd=1;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/1073741823.5-1};
 const norm=(a,pk)=>{let m=1e-9;for(const x of a)for(let i=0;i<x.length;i++){const v=Math.abs(x[i]);if(v>m)m=v}for(const x of a)for(let i=0;i<x.length;i++)x[i]*=pk/m;return a};
 // Vurmalı / telli sesler: sönümlenen kısmi titreşimlerin toplamı
 function modal(m,o){
  const f0=hz(m),dur=Math.min(o.dur,Math.max(1.2,o.dur*2**((60-m)/30))),N=dur*SR|0,L=new Float32Array(N),R=new Float32Array(N);
  const B=(o.B||0)*2**((m-60)/14),pit=2**((m-60)/(o.dk||20)),cnt=o.rat?o.rat.length:(o.n||44);
  for(let n=1;n<=cnt;n++){
   const r=o.rat?o.rat[n-1][0]:n*Math.sqrt(1+B*n*n),f=f0*r;if(f>15500)continue;
   let a=o.rat?o.rat[n-1][1]:(o.pick?Math.abs(Math.sin(Math.PI*n*o.pick))*.92+.08:1)*n**-o.tilt*Math.exp(-f/o.br);
   if(o.odd&&n%2===0)a*=o.odd;if(a<2e-5)continue;
   const d=o.d0*pit+o.d1*(f/1000)**1.3*(o.rat?1+n*.1:1),e1=Math.exp(-d*(o.fast||3)/SR),e2=Math.exp(-d/SR);
   for(let s=0;s<2;s++){
    const w=TAU*f*(1+(s?1:-1)*(o.det||0)*(1+.3*Math.sin(n*7+s)))/SR,c=Math.cos(w),q=Math.sin(w),ph=o.ph?n*1.7+s*.6:s*.35;
    let x=Math.cos(ph),y=Math.sin(ph),g1=a*.72,g2=a*.28;const gl=s?.36:.8,gr=s?.8:.36;
    for(let i=0;i<N;i++){const e=g1+g2,v=y*e;L[i]+=v*gl;R[i]+=v*gr;const t=x*c-y*q;y=x*q+y*c;x=t;g1*=e1;g2*=e2;if((i&1023)===0&&e<a*2e-4)break}
   }}
  const at=(o.at||.002)*SR|0;for(let i=0;i<at;i++){const k=i/at;L[i]*=k;R[i]*=k}
  norm([L,R],.9);
  if(o.th){let l=0,l2=0;const k=o.thc||.08;for(let i=0;i<SR*.09&&i<N;i++){l+=(rnd()-l)*k;l2+=(l-l2)*k;const v=l2*o.th*Math.exp(-i/SR*48)*Math.min(1,i/40);L[i]+=v;R[i]+=v*.9}}
  const fo=SR*.12|0;for(let i=0;i<fo;i++){const k=i/fo;L[N-1-i]*=k;R[N-1-i]*=k}
  return[L,R];
 }
 function ifft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
  const C=new Float64Array(n/2),S=new Float64Array(n/2);for(let i=0;i<n/2;i++){C[i]=Math.cos(TAU*i/n);S[i]=Math.sin(TAU*i/n)}
  for(let l=2;l<=n;l<<=1){const h=l>>1,st=n/l;for(let i=0;i<n;i+=l)for(let k=0,j=i;k<h;k++,j++){const c=C[k*st],s=S[k*st],a=re[j+h]*c-im[j+h]*s,b=re[j+h]*s+im[j+h]*c;re[j+h]=re[j]-a;im[j+h]=im[j]-b;re[j]+=a;im[j]+=b}}}
 const fm=(f,l)=>l.reduce((s,[c,w,g])=>s+g*Math.exp(-(((f-c)/w)**2)),0);
 // Süregelen sesler: PADsynth, kusursuz döngülenen geniş bantlı spektrum
 function pad(m,o){
  const N=1<<17,A=new Float64Array(N/2),f0=hz(m),df=SR/N;
  const add=(f,a,bw)=>{const s=Math.max(.45,bw/2/df),c=f/df,lo=Math.max(1,Math.floor(c-4*s)),hi=Math.min(N/2-1,Math.ceil(c+4*s)),g=a/Math.sqrt(s);for(let k=lo;k<=hi;k++)A[k]+=g*Math.exp(-(((k-c)/s)**2)/2)};
  const bw=(2**(o.bw/1200)-1)*f0;
  if(o.st)for(const[r,a]of o.st){if(f0*r<17000)add(f0*r,a*Math.exp(-f0*r/9000),bw*r**.8)}
  else for(let n=1;n<=64&&n*f0<17000;n++){const a=o.h(n,n*f0);if(a>1e-5)add(n*f0,a,bw*n**(o.bs||1))}
  if(o.nz){const c=Math.min(9000,o.nc?o.nc:f0*3);for(let k=40;k<N/2;k++){const f=k*df;A[k]+=o.nz*.02*Math.exp(-((Math.log2(f/c)/1.1)**2))}}
  const re=new Float64Array(N),im=new Float64Array(N);
  for(let k=1;k<N/2;k++){if(!A[k])continue;const p=rnd()*Math.PI,q=o.mono?p+rnd()*.5:rnd()*Math.PI,a=A[k],lr=a*Math.cos(p),li=a*Math.sin(p),rr=a*Math.cos(q),ri=a*Math.sin(q);
   re[k]=lr-ri;im[k]=li+rr;re[N-k]=lr+ri;im[N-k]=-li+rr}
  ifft(re,im);const L=Float32Array.from(re),R=Float32Array.from(im);let e=0;for(let i=0;i<N;i++)e+=L[i]*L[i]+R[i]*R[i];
  const g=.16/Math.sqrt(e/N/2+1e-20);for(let i=0;i<N;i++){L[i]*=g;R[i]*=g}return[L,R];
 }
 function fmg(m,o){const f=hz(m),N=Math.min(o.dur,o.dur*2**((66-m)/28))*SR|0,L=new Float32Array(N),R=new Float32Array(N),k=2**((m-60)/24);
  for(let i=0;i<N;i++){const t=i/SR,w=TAU*f*t;const I=o.i*Math.exp(-t*o.id*k)/Math.sqrt(k),T=f*o.tr<14000?o.t*Math.exp(-t*o.td)*Math.sin(w*o.tr):0;
   const e=Math.exp(-t*o.d*k)*Math.min(1,t*600);L[i]=e*(Math.sin(w*.9995+I*Math.sin(w*o.r))+T);R[i]=e*(Math.sin(w*1.0005+I*Math.sin(w*o.r+.3))+T)}
  const fo=SR*.1|0;for(let i=0;i<fo;i++){L[N-1-i]*=i/fo;R[N-1-i]*=i/fo}return norm([L,R],.85)}
 const M={
  grand:{dur:7,B:3.2e-4,pick:.121,tilt:.75,br:2300,d0:.36,d1:.42,fast:3.4,det:1.6e-4,at:.0022,th:.5,n:46},
  felt:{dur:5.5,B:3e-4,pick:.121,tilt:1.1,br:900,d0:.5,d1:.9,fast:3,det:2.4e-4,at:.006,th:1.1,thc:.05,n:24},
  bright:{dur:6,B:3.6e-4,pick:.111,tilt:.5,br:3800,d0:.42,d1:.36,fast:4,det:4.5e-4,at:.0012,th:.4,n:56},
  harpsi:{dur:4,B:6e-5,pick:.09,tilt:.28,br:5200,d0:.7,d1:.28,fast:2,det:4e-4,at:.0006,th:.3,thc:.5,n:60},
  harp:{dur:5,B:3e-5,pick:.32,tilt:1.15,br:2600,d0:.65,d1:1.1,fast:2.4,det:1e-4,at:.002,th:.25,n:30},
  guitar:{dur:4,B:5e-5,pick:.2,tilt:.85,br:2300,d0:.8,d1:1.3,fast:3,det:1e-4,at:.0015,th:.7,thc:.12,n:34},
  baglama:{dur:3,B:9e-5,pick:.1,tilt:.42,br:3600,d0:1.1,d1:.7,fast:2.6,det:1.3e-3,at:.0007,th:.6,thc:.35,n:44},
  egit:{dur:4,B:6e-5,pick:.13,tilt:.8,br:2900,d0:.7,d1:.7,fast:2.4,det:6e-4,at:.001,th:.25,thc:.3,n:36},
  agit:{dur:4,B:8e-5,pick:.16,tilt:.6,br:3900,d0:.75,d1:.8,fast:2.8,det:3e-4,at:.001,th:.6,thc:.3,n:44},
  kanun:{dur:3.4,B:5e-5,pick:.07,tilt:.35,br:4600,d0:.9,d1:.45,fast:2.2,det:1.1e-3,at:.0006,th:.4,thc:.4,n:46},
  ud:{dur:2.6,B:5e-5,pick:.22,tilt:.95,br:1700,d0:1.3,d1:1.9,fast:2.6,det:7e-4,at:.0015,th:.9,thc:.14,n:30},
  ebas:{dur:4,B:5e-5,pick:.24,tilt:.95,br:1100,d0:.7,d1:2.2,fast:2.4,det:0,at:.003,th:.5,thc:.1,n:24},
  kbas:{dur:2.6,B:3e-5,pick:.3,tilt:1.15,br:750,d0:1.5,d1:3,fast:1.8,det:1e-4,at:.005,th:1.1,thc:.06,n:20},
  pizz:{dur:1.4,B:4e-5,pick:.18,tilt:1.1,br:1500,d0:4.2,d1:5,fast:2.4,det:4e-4,at:.003,th:.9,n:20},
  mbox:{dur:3.6,rat:[[1,1],[2.01,.12],[6.27,.42],[9.1,.1],[17.5,.05]],d0:.9,d1:.35,fast:2.5,det:2e-4,at:.0008,th:.15,thc:.6},
  marimba:{dur:1.8,rat:[[1,1],[3.93,.3],[9.6,.09]],d0:2.6,d1:3.4,fast:2,det:1e-4,at:.0015,th:.6},
  timp:{dur:3,rat:[[1,1],[1.5,.62],[1.98,.42],[2.44,.24],[2.9,.12],[.62,.3]],d0:1.6,d1:5,fast:2.6,det:3e-4,at:.003,th:2.2,dk:60}};
 const saw=n=>1/n,lp=(f,c,s)=>1/(1+(f/c)**(s||2));
 const D={
  strings:{bw:44,bs:.9,h:(n,f)=>saw(n)**.92*(.35+fm(f,[[320,200,.8],[620,260,.7],[1300,500,.6],[2900,900,.75]]))*lp(f,5200)},
  violin:{bw:7,bs:.9,mono:1,nz:.05,nc:4500,h:(n,f)=>saw(n)**.8*(.25+fm(f,[[290,70,.8],[480,120,.9],[1000,300,.5],[2700,700,1.1]]))*lp(f,6000)},
  cello:{bw:9,bs:.9,mono:1,nz:.04,nc:2500,h:(n,f)=>saw(n)**.85*(.3+fm(f,[[110,50,.9],[220,90,.8],[430,150,.6],[1500,600,.6]]))*lp(f,3400)},
  flute:{bw:9,bs:1,mono:1,nz:.32,h:n=>[0,1,.42,.2,.07,.035,.015][n]||0},
  ney:{bw:14,bs:1,mono:1,nz:1.05,h:n=>[0,.8,1,.55,.34,.14,.1,.05,.02][n]||0},
  clar:{bw:6,bs:1,mono:1,nz:.06,h:(n,f)=>(n%2?1:.09+n*.02)*saw(n)**.9*lp(f,2800)},
  oboe:{bw:7,bs:1,mono:1,nz:.05,h:(n,f)=>saw(n)**.45*(.12+fm(f,[[1150,380,1],[2900,600,.45]]))*lp(f,6000)},
  brass:{bw:16,bs:.9,h:(n,f)=>saw(n)**.6*(.4+fm(f,[[500,280,.6],[1200,500,.5]]))*lp(f,2600)},
  sax:{bw:15,bs:.9,mono:1,nz:.22,nc:2600,h:(n,f)=>saw(n)**.62*(.14+fm(f,[[560,220,1],[1250,360,.75],[2700,600,.4]]))*lp(f,4600)},
  trp:{bw:7,bs:.9,mono:1,nz:.05,nc:4000,h:(n,f)=>saw(n)**.4*(.2+fm(f,[[1250,520,1],[2600,800,.55]]))*lp(f,5200)},
  zurna:{bw:12,bs:.9,mono:1,nz:.06,nc:4000,h:(n,f)=>saw(n)**.22*(.12+fm(f,[[1150,420,1],[3100,800,.9]]))*lp(f,7500)},
  agor:{bw:17,bs:.8,h:(n,f)=>saw(n)**.55*(n%2?1:.72)*(.3+fm(f,[[700,420,.7],[2100,900,.45]]))*lp(f,4800)},
  hamm:{bw:13,bs:.5,st:[[.5,.7],[1,1],[1.5,.55],[2,.6],[3,.28],[4,.3],[6,.1],[8,.16]]},
  choir:{bw:42,bs:.8,nz:.1,nc:3000,h:(n,f)=>saw(n)**.75*(.05+fm(f,[[680,150,1],[1120,170,.6],[2650,260,.3],[3400,320,.2]]))},
  vox:{bw:20,bs:.8,nz:.06,nc:3000,h:(n,f)=>saw(n)**.7*(.05+fm(f,[[480,130,1],[860,150,.8],[2700,260,.28],[3300,300,.16]]))},
  organ:{bw:4,st:[[.5,.6],[1,1],[2,.75],[3,.35],[4,.5],[5,.12],[6,.22],[8,.32],[10,.06],[12,.1],[16,.1]]},
  padw:{bw:64,bs:.8,h:(n,f)=>saw(n)*lp(f,1900)},
  padg:{bw:26,bs:1.1,nz:.12,nc:6000,st:[[1,1],[2,.5],[3,.62],[5,.3],[7,.12],[8,.35],[12,.2],[16,.16]]}};
 const F={ep:{dur:4.2,i:1.5,id:2.4,r:1,t:.22,tr:14,td:22,d:.85},bell:{dur:5,i:2.6,id:.9,r:3.5,t:.18,tr:7.07,td:4,d:.8},fmb:{dur:2.6,i:3.4,id:7,r:1,t:.05,tr:3,td:12,d:1.5},dx:{dur:3,i:2.2,id:7,r:2,t:.1,tr:9,td:25,d:1.7}};
 // Çok katlı synth: ayrık testere/kare dalgalar tek, kusursuz döngülenen stereo örnekte. Telefonda onlarca üreteç yerine tek kaynak çalar.
 function unis(m,w,n,det,sub,nz){const N=1<<17,df=SR/N,f0=hz(m),c0=2*Math.round(f0/2/df),re=new Float64Array(N),im=new Float64Array(N);
  const add=(k,a,p,l,r)=>{a/=2;const lr=a*l*Math.cos(p),li=a*l*Math.sin(p),rr=a*r*Math.cos(p),ri=a*r*Math.sin(p);re[k]+=lr-ri;im[k]+=li+rr;re[N-k]+=lr+ri;im[N-k]+=-li+rr};
  for(let i=0;i<n;i++){const x=n>1?i/(n-1)*2-1:0,cv=c0+Math.round(f0*(2**((x*det+(i%2)*1.7)/1200)-1)/df),pn=n>1?x*.75*(i%2?1:-1):0,q=(pn+1)*Math.PI/4,l=Math.cos(q),r=Math.sin(q),ph=(rnd()+1)*Math.PI,g=1/Math.sqrt(n);
   for(let h=1;h*cv*df<16500&&h*cv<N/2;h++){let a=w===0?.76/h:w===1?(h%2?1.52/h:0):w===2?(h%2?1.14/(h*h):0):h===1?1.41:0;if(a)add(h*cv,a*g,h*ph,l,r)}}
  if(sub)add(c0/2,sub*1.55,-Math.PI/2,.7071,.7071);
  if(nz){const a=nz*.58*Math.sqrt(2/(N/2));for(let k=20;k<N/2;k++)add(k,a,rnd()*Math.PI,.7071,.7071)}
  ifft(re,im);return[Float32Array.from(re),Float32Array.from(im)]}
 // Phonk cowbell ve kirli 808: perdeli, vuruşlu
 const Q={
  dist:m=>{const f=hz(m),n=3.6,x=arr(n),y=arr(n);let a=rnd(),b=rnd(),c=rnd();for(let i=0;i<x.length;i++){const t=i/SR,g=(5.5*Math.exp(-t*.9)+1.6)*Math.min(1,t*700),v=.0012*Math.sin(t*31);a+=2*f*(1+v)/SR;b+=2*f*1.0032*(1-v)/SR;c+=2*f*.9971/SR;if(a>1)a-=2;if(b>1)b-=2;if(c>1)c-=2;const e=Math.min(1,(n-t)*6);x[i]=Math.tanh((a+b*.7)*g)*e;y[i]=Math.tanh((a+c*.7)*g)*e}for(const z of[x,y]){bq(z,'hp',95,.7);bq(z,'lp',4300,.9);bq(z,'lp',5200,.6)}return norm([x,y],.85)},
  cowb:m=>{const f=hz(m),x=arr(1.1),y=arr(1.1);for(let i=0;i<x.length;i++){const t=i/SR,e=(.55*Math.exp(-t*22)+.45*Math.exp(-t*4.5))*Math.min(1,t*900)*Math.min(1,(1.1-t)*20),a=(t*f)%1<.5?1:-1,b=(t*f*1.483)%1<.5?1:-1;x[i]=(a+.7*b)*e;y[i]=(a*.35+b*.15)*e}bq(x,'bp',Math.min(5200,f*3.1),.8);for(let i=0;i<x.length;i++)x[i]=Math.tanh((x[i]+y[i])*2.2);return norm([bq(x,'lp',7500,.7)],.85)},
  b808:m=>{const f=hz(m),n=2.4,x=arr(n);let p=0;for(let i=0;i<x.length;i++){const t=i/SR;p+=TAU*f*(1+1.6*Math.exp(-t*70))/SR;x[i]=Math.tanh(Math.sin(p)*(2.6*Math.exp(-t*1.1)+.5))*Math.exp(-t*1.25)*Math.min(1,t*500)*Math.min(1,(n-t)*12)}return norm([bq(x,'lp',3200,.6)],.9)}};
 // Davullar
 const arr=s=>new Float32Array(s*SR|0),exp=Math.exp;
 function bq(x,type,f,q){const w=TAU*f/SR,c=Math.cos(w),al=Math.sin(w)/2/q,a0=1+al;let b0,b1,b2;if(type==='hp'){b0=(1+c)/2;b1=-(1+c);b2=b0}else if(type==='lp'){b0=(1-c)/2;b1=1-c;b2=b0}else{b0=al;b1=0;b2=-al}let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const v=x[i],y=(b0*v+b1*x1+b2*x2+2*c*y1-(1-al)*y2)/a0;x2=x1;x1=v;y2=y1;y1=y;x[i]=y}return x}
 const noise=(s,e)=>{const x=arr(s);for(let i=0;i<x.length;i++)x[i]=rnd()*e(i/SR);return x};
 const tone=(s,f,e)=>{const x=arr(s);let p=0;for(let i=0;i<x.length;i++){const t=i/SR;p+=TAU*f(t)/SR;x[i]=Math.sin(p)*e(t)}return x};
 const mixd=(...l)=>{const n=Math.max(...l.map(a=>a[0].length)),o=new Float32Array(n);for(const[x,g]of l)for(let i=0;i<x.length;i++)o[i]+=x[i]*g;return o};
 const sat=(x,d)=>{for(let i=0;i<x.length;i++)x[i]=Math.tanh(x[i]*d);return x};
 const metal=(s,b,e)=>{const x=arr(s);for(let i=0;i<x.length;i++){const t=i/SR;let v=0;for(const r of[2,3,4.16,5.43,6.79,8.21])v+=((t*b*r)%1<.5?1:-1);x[i]=v/6*e(t)}return x};
 const K={
  k808:()=>sat(mixd([tone(1.3,t=>46+120*exp(-t*34),t=>exp(-t*2.9)),1],[bq(noise(.02,t=>exp(-t*300)),'lp',3000,.7),.5]),1.4),
  k909:()=>sat(mixd([tone(.55,t=>49+260*exp(-t*42),t=>exp(-t*7)*Math.min(1,(.55-t)*20)),1.3],[noise(.012,t=>exp(-t*420)),.4]),1.8),
  khard:()=>{const x=sat(tone(.42,t=>52+330*exp(-t*34),t=>exp(-t*3.2)*Math.min(1,(.42-t)*16)),6);return mixd([bq(x,'lp',5200,.7),1],[noise(.012,t=>exp(-t*380)),.4])},
  kac:()=>mixd([tone(.45,t=>58+70*exp(-t*30),t=>exp(-t*11)),1],[tone(.2,t=>118,t=>exp(-t*26)),.35],[bq(noise(.03,t=>exp(-t*160)),'bp',3200,.8),1.1]),
  s909:()=>mixd([tone(.25,t=>185+130*exp(-t*60),t=>exp(-t*20)),.7],[tone(.18,t=>330,t=>exp(-t*32)),.35],[bq(noise(.4,t=>exp(-t*13)),'hp',1400,.7),.7]),
  sac:()=>mixd([tone(.3,t=>205,t=>exp(-t*19)),.55],[tone(.2,t=>345,t=>exp(-t*28)),.35],[bq(noise(.35,t=>exp(-t*17)),'bp',3800,.45),1.6],[noise(.01,t=>exp(-t*300)),.4]),
  clap:()=>{const e=t=>{let v=0;for(const d of[0,.011,.022])if(t>=d)v=Math.max(v,exp(-(t-d)*190));return t>=.03?Math.max(v,.75*exp(-(t-.03)*17)):v};return bq(noise(.4,e),'bp',1250,.9)},
  rim:()=>mixd([tone(.07,t=>1720,t=>exp(-t*90)),.7],[tone(.07,t=>520,t=>exp(-t*70)),.8],[noise(.01,t=>exp(-t*500)),.4]),
  hhc:()=>bq(mixd([metal(.09,360,t=>exp(-t*62)),.7],[noise(.09,t=>exp(-t*68)),.6]),'hp',7000,.8),
  hho:()=>bq(mixd([metal(.55,360,t=>exp(-t*8.5)),.7],[noise(.55,t=>exp(-t*9)),.6]),'hp',6500,.8),
  crash:()=>bq(mixd([metal(2.6,291,t=>exp(-t*2.6)),.5],[noise(2.6,t=>exp(-t*2.1)*(1+2*exp(-t*30))/2),1]),'hp',3600,.6),
  ride:()=>bq(mixd([metal(1.6,417,t=>exp(-t*3)),.5],[tone(1.6,t=>3150,t=>exp(-t*5)),.5],[noise(.05,t=>exp(-t*80)),.8]),'hp',2600,.7),
  tom:()=>mixd([tone(.6,t=>104+62*exp(-t*16),t=>exp(-t*7)),1],[bq(noise(.04,t=>exp(-t*90)),'lp',2400,.7),.5]),
  cow:()=>{const x=arr(.4);for(let i=0;i<x.length;i++){const t=i/SR;x[i]=(((t*545)%1<.5?1:-1)+((t*815)%1<.5?1:-1))*(.65*exp(-t*40)+.35*exp(-t*9))}return bq(x,'bp',1900,.7)},
  brs:()=>mixd([bq(noise(.34,t=>Math.min(1,t*60)*exp(-t*13)),'bp',4200,.4),1],[tone(.12,t=>210,t=>exp(-t*34)),.35]),
  konga:()=>mixd([tone(.4,t=>330+50*exp(-t*50),t=>exp(-t*13)),1],[bq(noise(.02,t=>exp(-t*220)),'bp',1900,.7),.9]),
  kongal:()=>mixd([tone(.5,t=>205+34*exp(-t*40),t=>exp(-t*9)),1],[bq(noise(.02,t=>exp(-t*200)),'bp',1100,.7),.7]),
  klave:()=>tone(.13,t=>2480,t=>exp(-t*42)*Math.min(1,t*2500)),
  kasik:()=>mixd([tone(.06,t=>1850,t=>exp(-t*95)),.8],[tone(.05,t=>2900,t=>exp(-t*120)),.55],[noise(.006,t=>exp(-t*600)),.4]),
  davul:()=>mixd([tone(1.1,t=>62+52*exp(-t*20),t=>exp(-t*4.6)),1.2],[bq(noise(.05,t=>exp(-t*80)),'lp',1500,.7),.9],[tone(.4,t=>124,t=>exp(-t*12)),.35]),
  shk:()=>bq(noise(.14,t=>Math.min(1,t*38)*exp(-Math.max(0,t-.026)*42)),'hp',5200,.7),
  tamb:()=>bq(mixd([metal(.35,620,t=>exp(-t*15)),.6],[noise(.35,t=>exp(-t*19)),.7]),'hp',7600,1.4),
  dum:()=>mixd([tone(.55,t=>88+34*exp(-t*26),t=>exp(-t*7.5)),1],[tone(.25,t=>182,t=>exp(-t*18)),.3],[bq(noise(.02,t=>exp(-t*200)),'lp',1800,.7),.8]),
  tek:()=>mixd([tone(.22,t=>640,t=>exp(-t*32)),.6],[tone(.22,t=>1130,t=>exp(-t*36)),.5],[tone(.2,t=>1720,t=>exp(-t*44)),.35],[bq(noise(.05,t=>exp(-t*120)),'hp',2600,.7),.9]),
  rcr:()=>{const x=mixd([metal(2.6,291,t=>exp(-t*2.2)),.5],[noise(2.6,t=>exp(-t*1.7)),1]);bq(x,'hp',1800,.6);x.reverse();for(let i=0;i<x.length;i++)x[i]*=Math.min(1,i/SR/.5,(x.length-i)/SR/.004);return x},
  rise:()=>{const x=arr(4);let y1=0,y2=0;for(let i=0;i<x.length;i++){const t=i/x.length,f=300*2**(t*4.8),g=2*Math.sin(Math.PI*f/SR);const hp=rnd()-y1-.35*y2;y2+=g*hp;y1+=g*y2;x[i]=y2*t*t}return x},
  kph:()=>{const x=tone(.7,t=>47+190*exp(-t*38),t=>exp(-t*4.2)*Math.min(1,(.7-t)*14));for(let i=0;i<x.length;i++)x[i]=Math.tanh(x[i]*3.6)*exp(-i/SR*2);return mixd([bq(x,'lp',3800,.7),1],[noise(.012,t=>exp(-t*380)),.45])},
  yag:()=>{const n=7,x=noise(n,()=>.16);bq(x,'lp',5200,.6);bq(x,'hp',500,.6);for(let j=0;j<420;j++){const a=(rnd()+1)/2*(n-.1)*SR|0,f=1800+2600*(rnd()+1),g=.05+.16*((rnd()+1)/2)**3;for(let i=0;i<900&&a+i<x.length;i++)x[a+i]+=g*Math.sin(TAU*f*i/SR)*exp(-i/140)}for(let i=0;i<x.length;i++)x[i]*=Math.min(1,i/SR/1.2,(x.length-i)/SR/1.6);return x},
  viny:()=>{const n=6,x=noise(n,()=>.03);bq(x,'bp',900,.4);for(let j=0;j<150;j++){const a=(rnd()+1)/2*(n-.1)*SR|0,g=.08+.6*((rnd()+1)/2)**5;for(let i=0;i<70&&a+i<x.length;i++)x[a+i]+=g*rnd()*exp(-i/14)}for(let i=0;i<x.length;i++)x[i]*=Math.min(1,i/SR/.4,(x.length-i)/SR/.8);return x},
  boom:()=>mixd([tone(2.4,t=>34+70*exp(-t*7),t=>exp(-t*1.7)),1],[bq(noise(2.4,t=>exp(-t*3.4)),'lp',900,.7),.9])};
 this.gen=(id,z)=>{sd=(z*7919+id.length*104729+id.charCodeAt(0)*31)%2147483646+1;
  if(id[0]==='~')return unis(z,...id.slice(1).split('_').map(Number));if(Q[id])return Q[id](z);
  if(M[id])return modal(z,M[id]);if(D[id])return pad(z,D[id]);if(F[id])return fmg(z,F[id]);if(K[id])return norm([K[id]()],.92);return[new Float32Array(1)]};
}
