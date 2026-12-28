// Vokal ayırma işçisi: Spleeter 2stems modeli, ONNX Runtime Web ile kullanıcının kendi cihazında çalışır.
// Gelen: {L,R,bas,son} (kare aralığı). Giden: {VL,VR,of} o aralığın vokali; altyapı = asıl - vokal.
importScripts('ort.wasm.min.js');ort.env.wasm.numThreads=1;ort.env.logLevel='error';
const N=4096,H=1024,F=1024,T=512,rv=new Uint16Array(N),C=new Float32Array(N/2),S=new Float32Array(N/2),W=new Float32Array(N);
for(let i=0;i<N;i++){let r=0;for(let b=0;b<12;b++)if(i>>b&1)r|=1<<11-b;rv[i]=r;W[i]=.5-.5*Math.cos(2*Math.PI*i/N)}for(let i=0;i<N/2;i++){C[i]=Math.cos(2*Math.PI*i/N);S[i]=Math.sin(2*Math.PI*i/N)}
function fft(re,im){for(let i=0;i<N;i++){const j=rv[i];if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}for(let h=1;h<N;h<<=1){const st=N/2/h;for(let i=0;i<N;i+=2*h)for(let k=0,q=0;k<h;k++,q+=st){const a=i+k,b=a+h,c=C[q],s=S[q],p=re[b]*c+im[b]*s,u=im[b]*c-re[b]*s;re[b]=re[a]-p;im[b]=im[a]-u;re[a]+=p;im[a]+=u}}}
let ses=null;const ac=async()=>ses=ses||await Promise.all(['vokal.onnx','altyapi.onnx'].map(async u=>{const r=await fetch(u);if(!r.ok)throw Error('Ayırma modeli indirilemedi');return ort.InferenceSession.create(new Uint8Array(await r.arrayBuffer()),{executionProviders:['wasm']})}));
onmessage=async e=>{const{L,R,bas,son,kay=0}=e.data;try{const M=await ac();postMessage({hazir:1});const of=(bas-3)*H+kay,uz=(son-bas+3)*H+N-H,VL=new Float32Array(uz),VR=new Float32Array(uz);
 for(let p=bas;p<son;p+=T){const n=Math.min(T,son-p),Re=new Float32Array(T*N),Im=new Float32Array(T*N),x=new Float32Array(2*T*F);
  for(let f=0;f<n;f++){const o=(p+f-3)*H,re=Re.subarray(f*N,f*N+N),im=Im.subarray(f*N,f*N+N);for(let i=0;i<N;i++){re[i]=(L[o+i]||0)*W[i];im[i]=(R[o+i]||0)*W[i]}fft(re,im);for(let k=0;k<F;k++){const m=(N-k)%N,a=(re[k]+re[m])/2,b=(im[k]-im[m])/2,c=(im[k]+im[m])/2,d=(re[m]-re[k])/2;x[f*F+k]=Math.hypot(a,b);x[(T+f)*F+k]=Math.hypot(c,d)}}
  const[v,a]=[(await M[0].run({x:new ort.Tensor('float32',x,[2,1,T,F])})).y.data,(await M[1].run({x:new ort.Tensor('float32',x,[2,1,T,F])})).y.data];
  for(let f=0;f<n;f++){const o=(p+f-bas)*H,re=Re.subarray(f*N,f*N+N),im=Im.subarray(f*N,f*N+N),g=[0,0];
   const mk=(c,k)=>{const i=(c*T+f)*F+k,q=v[i]*v[i],w=a[i]*a[i];return(q+5e-11)/(q+w+1e-10)};for(let c=0;c<2;c++){let s=0;for(let k=F-128;k<F;k++)s+=mk(c,k);g[c]=s/128}
   const oR=new Float32Array(N),oI=new Float32Array(N);for(let k=0;k<=N/2;k++){const m=(N-k)%N,ml=k<F?mk(0,k):g[0],mr=k<F?mk(1,k):g[1],lr=(re[k]+re[m])/2*ml,li=(im[k]-im[m])/2*ml,rr=(im[k]+im[m])/2*mr,ri=(re[m]-re[k])/2*mr;oR[k]=lr-ri;oI[k]=li+rr;if(k&&k<N/2){oR[m]=lr+ri;oI[m]=rr-li}}
   fft(oI,oR);for(let i=0;i<N;i++){const w=W[i]/N/1.5;VL[o+i]+=oR[i]*w;VR[o+i]+=oI[i]*w}}
  postMessage({ilk:n})}
 postMessage({VL,VR,of},[VL.buffer,VR.buffer])}catch(x){postMessage({no:String(x.message||x)})}};
