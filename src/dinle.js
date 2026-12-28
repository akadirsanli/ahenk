/* ---------- Şarkıyı dinleme: tempo, vuruşların yeri, ölçü başı, tempo kayması, ton ve kayıt kalitesi ---------- */
// İşçide çalışır. Sonuç: {bpm, bt (ilk ölçü başı, sn), say (güven), hr: tempo kayıyorsa [[düz zaman, gerçek zaman], ...]}
function dinK(X){const{fftY,han}=X,N=1024,H=256,FR=44100/H;
 // bant bant başlangıç gücü: 0 davulun gümü, 1 bas, 2 orta, 3 trampet/hışırtı, 4 zil
 const BN=[[30,110],[110,260],[260,2000],[2000,6500],[6500,15000]];
 function zarf(L,R,il){const F=fftY(N),W=han(N),n=Math.max(0,Math.floor((L.length-N)/H)),Z=N/2,re=new Float64Array(N),im=new Float64Array(N),E=BN.map(()=>new Float32Array(n)),K=BN.map(([a,b])=>[Math.max(1,Math.round(a*N/44100)),Math.max(2,Math.round(b*N/44100))]),G=[new Float32Array(Z),new Float32Array(Z),new Float32Array(Z)];let g0=0;
  for(let f=0;f<n;f+=2){for(let i=0;i<N;i++){const a=f*H+i,b=a+H;re[i]=(L[a]+R[a])*W[i];im[i]=((L[b]||0)+(R[b]||0))*W[i]}F(re,im);
   for(let q=0;q<2&&f+q<n;q++){const cu=G[(g0+2)%3],p1=G[(g0+1)%3],p2=G[g0];for(let k=1;k<Z;k++){const m=N-k,x=q?(im[k]+im[m])/2:(re[k]+re[m])/2,y=q?(re[m]-re[k])/2:(im[k]-im[m])/2;cu[k]=Math.log1p(Math.sqrt(x*x+y*y)*6)}
    // iki kare önceyle karşılaştırma: pencere 6 ms'lik adımdan uzun, tek kare fark zayıf kalır
    for(let b=0;b<K.length;b++){let e=0;for(let k=K[b][0];k<K[b][1];k++){const d=cu[k]-Math.max(p2[k],p1[k]*.5);if(d>0)e+=d}E[b][f+q]=e/(K[b][1]-K[b][0])}g0=(g0+1)%3}if(il&&f%4000===0)il(f/n*.5)}
  // her bant kendi hareketli ortalamasının üstünde kalanıyla sayılır, sonra kendi gücüne bölünür
  const w=Math.round(FR*.5);for(const e of E){const o=new Float32Array(n);let s=0;for(let i=0;i<n+w;i++){if(i<n)s+=e[i];if(i>=2*w)s-=e[i-2*w];if(i>=w)o[i-w]=s/(2*w)}let q=0;for(let i=0;i<n;i++){e[i]=Math.max(0,e[i]-o[i]);q+=e[i]*e[i]}q=Math.sqrt(q/Math.max(1,n))||1;const t=q>4e-4?1/q:0;for(let i=0;i<n;i++)e[i]=Math.min(6,e[i]*t)}return{E,n}}
 const al=(e,x)=>{const i=x|0,u=x-i;return i<0||i+1>=e.length?0:e[i]*(1-u)+e[i+1]*u};
 function tempo(L,R,o={}){const{E,n}=zarf(L,R,o.il),AG=[1.3,.7,1,1.1,.7];if(n<FR*4)return null;const S=new Float32Array(n);for(let b=0;b<5;b++)for(let i=0;i<n;i++)S[i]+=E[b][i]*AG[b];let z=0;for(let i=0;i<n;i++)z+=S[i]*S[i];if(z/n<1e-3)return null;
  // yumuşatılmış bantlarla öz benzerlik (canlı çalımda vuruşlar birkaç ms oynar)
  const Y=E.map(e=>{const y=new Float32Array(n);for(let i=2;i<n-2;i++)y[i]=e[i]+.7*(e[i-1]+e[i+1])+.25*(e[i-2]+e[i+2]);return y}),mx=Math.min(n-1,Math.ceil(FR*17)),AC=new Float32Array(mx),ad=n>FR*100?2:1;{const e0=Y.map(y=>{let s=0;for(const v of y)s+=v;return s/n});for(let l=20;l<mx;l++){let s=0;for(let b=0;b<5;b++){const y=Y[b],m=e0[b];let q=0;for(let i=0;i<n-l;i+=ad)q+=(y[i]-m)*(y[i+l]-m);s+=q*AG[b]}AC[l]=s*ad/(n-l)}let v=0;for(let b=0;b<5;b++){let q=0;for(let i=0;i<n;i++)q+=(Y[b][i]-e0[b])**2;v+=q/n*AG[b]}for(let l=0;l<mx;l++)AC[l]/=v||1}
  const ac=l=>{if(l>=mx-2)return 0;const i=Math.round(l);return Math.max(AC[i]||0,AC[i-1]||0,AC[i+1]||0)};
  // aday tempolar: vuruş, iki vuruş, ölçü ve ölçü katları birlikte benzemeli; 3'e 2 yanılgısı ölçü katlarında ele verir
  const A=[];for(let b=54;b<=200;b+=.25){const l=FR*60/b,sk=ac(l)+.7*ac(2*l)+1.5*ac(4*l)+1.3*ac(8*l)+.7*ac(16*l)-.5*Math.max(0,ac(l*4/3))-.5*Math.max(0,ac(l*8/3));A.push([b,sk*Math.exp(-.5*(Math.log2(b/112)/.62)**2)])}
  const T=A.filter((a,i)=>a[1]>=(A[i-1]?.[1]??-9)&&a[1]>=(A[i+1]?.[1]??-9)).sort((a,b)=>b[1]-a[1]);if(!T.length)return null;
  const ad2=[];for(const[b,p]of T.slice(0,5))for(const k of[1,2,.5]){const x=b*k;if(x>=54&&x<=200&&!ad2.some(q=>Math.abs(q[0]/x-1)<.01))ad2.push([x,p])}
  // ince tempo: bütün şarkı boyunca aynı ızgara
  const ince=b=>{const f=(b,s)=>{const T=FR*60/b;let m=-1,mp=0;for(let p=0;p<T;p+=s){let q=0;for(let x=p;x<n-1;x+=T)q+=Y[0][x|0]*1.2+Y[1][x|0]*.6+Y[2][x|0]+Y[3][x|0]*1.1;if(q>m){m=q;mp=p}}return[m,mp]};let bb=b,mm=-1,pp=0;const T0=n/FR/60;for(const[w,s,h]of[[.35,.05,2],[.05,Math.max(.004,.01),1]]){const m0=bb;mm=-1;for(let x=m0-w;x<=m0+w+1e-9;x+=Math.min(s,s*4/Math.max(1,T0*1))){const v=f(x,h);if(v[0]>mm){mm=v[0];bb=x;pp=v[1]}}}return[bb,pp,mm]};
  return{E,Y,S,n,ac,T,ad2,ince}}
 // akor ve bas rengi: 46 ms adımlı 12 nota + alçak bant biçimi
 function renk(L,R){const M=4096,Q=2048,F=fftY(M),W=han(M),n=Math.max(0,Math.floor((L.length-M)/Q)),C=new Float32Array(n*12),B=new Float32Array(n*16),re=new Float64Array(M),im=new Float64Array(M),pc=new Int8Array(M/2).fill(-1);for(let k=1;k<M/2;k++){const f=k*44100/M;if(f>150&&f<2200)pc[k]=((Math.round(69+12*Math.log2(f/440))%12)+12)%12}
  for(let f=0;f<n;f+=2){for(let i=0;i<M;i++){const a=f*Q+i,b=a+Q;re[i]=(L[a]+R[a])*W[i];im[i]=((L[b]||0)+(R[b]||0))*W[i]}F(re,im);for(let q=0;q<2&&f+q<n;q++){const o=(f+q)*12,u=(f+q)*16;for(let k=3;k<260;k++){const m=M-k,x=q?(im[k]+im[m])/2:(re[k]+re[m])/2,y=q?(re[m]-re[k])/2:(im[k]-im[m])/2,a=Math.sqrt(x*x+y*y);if(pc[k]>=0)C[o+pc[k]]+=a;if(k<19)B[u+k-3]+=a}}}
  for(const[A,d]of[[C,12],[B,16]])for(let i=0;i<n;i++){let s=0;for(let k=0;k<d;k++)s+=A[i*d+k]**2;s=Math.sqrt(s)+.5;for(let k=0;k<d;k++)A[i*d+k]=Math.sqrt(A[i*d+k]/s)}return{C,B,n,FQ:44100/Q}}
 // ölçü kalıbı: 16'lık yuvalara katlanmış başlangıç güçleri ve akor değişimleri
 function kalip(t,yer,T,Z){const{Y,n}=t,P=[];for(let k=0;k<5;k++){const a=new Float64Array(16),c=new Float64Array(16);for(let j=0;;j++){const x=yer(j);if(x>=n-3)break;const i=Math.round(x);if(i<1)continue;a[j%16]+=Math.max(Y[k][i],Y[k][i-1],Y[k][i+1]);c[j%16]++}let m=0;for(let s=0;s<16;s++){a[s]/=Math.max(1,c[s]);m+=a[s]/16}for(let s=0;s<16;s++)a[s]=m>.05?a[s]/m:1;P.push(a)}
  for(const[A,d,g]of[[Z.C,12,8],[Z.B,16,4],[Z.C,12,16]]){const a=new Float64Array(16),c=new Float64Array(16),st=T/FR*Z.FQ,or=(x,y)=>{const v=new Float64Array(d),i=Math.max(0,Math.round(x)),e=Math.min(Z.n,Math.round(y));for(let f=i;f<e;f++)for(let k=0;k<d;k++)v[k]+=A[f*d+k];let s=0;for(const q of v)s+=q*q;s=Math.sqrt(s)||1;return v.map(q=>q/s)};for(let j=g;;j++){const x=yer(j)/FR*Z.FQ-1;if(x+g*st>Z.n)break;const u=or(x-g*st,x),v=or(x,x+g*st);let q=0;for(let k=0;k<d;k++)q+=u[k]*v[k];a[j%16]+=1-q;c[j%16]++}let m=0;for(let s=0;s<16;s++){a[s]/=Math.max(1,c[s]);m+=a[s]/16}for(let s=0;s<16;s++)a[s]=m>1e-4?a[s]/m:1;P.push(a)}
  return P}
 const KAL=[[76,-15,-17,1,13,-20,8,-13,34,-20,-6,-11,18,-22,-9,-17],[68,-20,-10,-6,12,-20,19,-21,35,-21,2,-18,23,-19,0,-24],[54,-30,-2,-12,26,-24,21,-24,30,-25,6,-15,30,-21,9,-22],[33,-30,9,-13,34,-30,22,-23,25,-27,14,-17,36,-28,17,-21],[22,-29,21,-18,26,-28,26,-24,27,-27,24,-22,28,-27,24,-22],[51,44,27,12,-1,-10,-18,-25,-28,-29,-26,-20,-11,-3,11,27],[64,53,17,-7,-18,-19,-16,-17,-17,-20,-16,-9,1,-9,-4,17],[50,44,28,13,1,-8,-17,-23,-28,-29,-27,-22,-12,-4,9,26]],KAG=[1,.5,.5,.8,.4,2,1.2,.5];
 // 16 olası başlangıçtan kalıba en çok benzeyeni: gümler 1'de, trampet 2 ve 4'te, akor ölçü başında değişir
 function olcuBas(P){let b=[-9,0],i2=-9;const S=[];for(let r=0;r<16;r++){let t=0;for(let k=0;k<8;k++){const a=P[k];let m=0;for(const v of a)m+=v/16;let e=0;for(const v of a)e+=(v-m)**2;e=Math.sqrt(e)+1;let q=0;for(let s=0;s<16;s++)q+=(a[(s+r)%16]-m)*KAL[k][s];t+=q/e/100*KAG[k]}S.push(t);if(t>b[0])b=[t,r]}for(let r=0;r<16;r++)if(r!==b[1])i2=Math.max(i2,S[r]);return[b[1],b[0],b[0]-i2]}
 // vuruşları tek tek izler; canlı çalınmış, temposu gezen kayıtlar için
 function izle(t,b){const{Y,n}=t,T0=FR*60/b,e=new Float32Array(n);let sd=0;for(let i=0;i<n;i++){e[i]=Y[0][i]*1.2+Y[1][i]*.6+Y[2][i]+Y[3][i]*1.1+Y[4][i]*.3;sd+=e[i]*e[i]}sd=Math.sqrt(sd/n)||1;const s=new Float32Array(n),pr=new Int32Array(n).fill(-1),a=Math.round(T0*.78),z=Math.round(T0*1.28),ce=new Float32Array(z+1);for(let d=a;d<=z;d++)ce[d]=60*Math.log2(d/T0)**2;
  for(let i=0;i<n;i++){let m=-1e9,p=-1;for(let d=a;d<=z&&d<=i;d++){const v=s[i-d]-ce[d];if(v>m){m=v;p=i-d}}s[i]=e[i]/sd+(p>=0?Math.max(0,m):0);pr[i]=m>0?p:-1}
  let i=n-1,m=-1;for(let k=Math.max(0,n-Math.round(T0*1.3));k<n;k++)if(s[k]>m){m=s[k];i=k}const V=[];while(i>=0){V.push(i);i=pr[i]}return V.reverse()}
 function dinle(L,R,il=()=>{}){const t=tempo(L,R,{il});if(!t)return null;const Z=renk(L,R);il(.6);
  // vuruş başlarını örnek hassasiyetinde bul (düzeltme için)
  const m=new Float32Array(L.length);for(let i=0;i<m.length;i++)m[i]=L[i]+R[i];const VU=X.vurus(m).map(v=>[v[0]/H-1.4,v[1]]);il(.7);
  const duzelt=(yer,adim,son)=>{let vi=0;const D=[];for(let j=0;j<son;j++){const x=yer(j*adim);while(vi<VU.length&&VU[vi][0]<x-7)vi++;let b=null;for(let k=vi;k<VU.length&&VU[k][0]<x+7;k++)if(!b||VU[k][1]>b[1])b=VU[k];D.push(b?[b[0]-x,b[1]]:null)}return D};
  let en=null;const ilk=t.T[0][1];for(const[b0,p0]of t.ad2){if(p0<ilk*.8)continue;const[b,p]=t.ince(b0),T=FR*60/b/4,P=kalip(t,j=>p+j*T,T,Z),[r,q,f]=olcuBas(P),pu=p0/ilk*2.2+q*.6-Math.abs(Math.log2(b/108))*.9;if(!en||pu>en.pu)en={b,p,r,q,f,pu,P}}
  il(.85);let{b,p,r,q,f}=en,T=FR*60/b;const N1=x=>Math.max(4,Math.floor((t.n-x)/T));
  // düz ızgara mı, gezen tempo mu
  const e=t.Y[0].map((v,i)=>v+t.Y[2][i]+t.Y[3][i]),top=A=>{let s=0;for(const x of A){const i=Math.round(x);s+=Math.max(e[i]||0,e[i-1]||0,e[i+1]||0)}return s/Math.max(1,A.length)};
  const duz=[...Array(N1(p))].map((_,k)=>p+k*T),V=izle(t,b),gez=V.length>8?top(V):0,sab=Math.max(top(duz),top(duz.map(x=>x+T/2)),top(duz.map(x=>x+T/4)),top(duz.map(x=>x-T/4)));let hr=null,bt;
  // izlenen vuruşların düz çizgiden sapması
  let sap=0;if(V.length>8){const k=V.length;let sx=0,sy=0,xx=0,xy=0;V.forEach((v,i)=>{sx+=i;sy+=v;xx+=i*i;xy+=i*v});const g=(k*xy-sx*sy)/(k*xx-sx*sx),c=(sy-g*sx)/k,D=V.map((v,i)=>Math.abs(v-c-g*i)).sort((a,b)=>a-b);sap=D[D.length*.9|0]/FR}
  const kay=V.length>16&&gez>sab*1.22&&sap>.03;
  if(!kay){const S=x=>p+x*T/4;let D=duzelt(j=>S(j),2,(t.n-p)/T*2|0).filter(Boolean);const y=D.map(d=>d[0]).sort((a,b)=>a-b);let k0=y.length>6?y[y.length>>1]:0;
   // eğim düzeltmesi: uzun şarkıda 0,01 BPM bile birikir
   if(D.length>24){const Q=duzelt(j=>S(j),2,(t.n-p)/T*2|0).map((d,j)=>d&&Math.abs(d[0]-k0)<3.5?[j,d[0]]:null).filter(Boolean);let sx=0,sy=0,xx=0,xy=0;for(const[x,v]of Q){sx+=x;sy+=v;xx+=x*x;xy+=x*v}const n=Q.length,de=n*xx-sx*sx;if(n>24&&de>0){const g=(n*xy-sx*sy)/de,T2=T+g*2,b2=FR*60/T2;if(Math.abs(b2/b-1)<.003){const c=(sy-g*sx)/n;T=T2;b=b2;k0=c}}}
   p+=k0;const yv=Math.round(b),yr=Math.round(b*2)/2,sn=t.n/FR;for(const y of[yv,yr])if(Math.abs(y/b-1)*sn/2<.012){const o=p+(t.n-p)/2;const k=Math.round((o-p)/T);p=p+k*T-k*FR*60/y;b=y;T=FR*60/b;break}
   b=Math.round(b*1000)/1000;T=FR*60/b;bt=(p+r*T/4)/FR;while(bt>=T*4/FR-.012)bt-=4*T/FR;while(bt<-.012)bt+=4*T/FR;bt=Math.max(0,bt)}
  else{ // yumuşatılmış vuruşlar, sonra kalıp vuruşlara göre yeniden aranır
   const D=duzelt(j=>V[j],1,V.length),G=V.map((v,i)=>v+(D[i]?D[i][0]*.8:0)),Y=G.map((_,i)=>{let sw=0,sx=0,sy=0,xx=0,xy=0;for(let d=-5;d<=5;d++){const j=i+d;if(j<0||j>=G.length)continue;const w=(1-Math.abs(d)/6)*(D[j]?1:.4);sw+=w;sx+=w*d;sy+=w*G[j];xx+=w*d*d;xy+=w*d*G[j]}const de=sw*xx-sx*sx;return de>1e-9?(sy*xx-sx*xy)/de:G[i]});
   const M=Y.length,yer=j=>{const x=j/4,i=Math.max(0,Math.min(M-2,Math.floor(x)));return Y[i]+(Y[i+1]-Y[i])*(x-i)};T=(Y[M-1]-Y[0])/(M-1);b=Math.round(FR*60/T*100)/100;T=FR*60/b;[r,q,f]=olcuBas(kalip(t,yer,T/4,Z));const B=60/b,son=L.length/44100,i0=(Y[1]-Y[0])/FR,i1=(Y[M-1]-Y[M-2])/FR,k0=Y[0]/FR/i0;hr=[[0,0]];const v0=k0*B;for(let i=0;i<M;i++){const y=Y[i]/FR;if(y>hr[hr.length-1][1]+.02)hr.push([v0+i*B,y])}const u=hr[hr.length-1];if(son>u[1]+.02)hr.push([u[0]+(son-u[1])/i1*B,son]);if(hr[1][0]<.02)hr.splice(1,1);bt=v0+r/4*B;while(bt>=4*B-.012)bt-=4*B;bt=Math.max(0,bt);hr=hr.map(([a,c])=>[Math.round(a*1e5)/1e5,Math.round(c*1e5)/1e5])}
  il(1);return{bpm:b,bt,hr,say:Math.max(0,Math.min(1,t.T[0][1]/3)),ol:f,sap,oran:gez/(sab||1)}}
 return{zarf,tempo,renk,kalip,dinle,izle,FR,al}}
