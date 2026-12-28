/* ---------- Ses işleme çekirdeği: uzatma, perde, yeniden örnekleme, yükseklik ölçümü ve sınırlayıcı ---------- */
// Hem ana sayfada hem iş parçacığında çalışır; dışarıya bağımlı değildir (kaynağı metin olarak işçiye gönderilir).
function dspK(){
 const FK={},HK={};
 // karmaşık FFT, 2'nin kuvvetleri
 function fftY(N){if(FK[N])return FK[N];let lg=0;while(1<<lg<N)lg++;const rv=new Uint32Array(N),C=new Float64Array(N),S=new Float64Array(N);for(let i=0;i<N;i++){let r=0;for(let b=0;b<lg;b++)if(i>>b&1)r|=1<<lg-1-b;rv[i]=r;C[i]=Math.cos(2*Math.PI*i/N);S[i]=Math.sin(2*Math.PI*i/N)}const tek=lg&1;
  return FK[N]=(re,im)=>{for(let i=0;i<N;i++){const j=rv[i];if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}let h=1;
   if(tek){for(let i=0;i<N;i+=2){const a=re[i],b=im[i],c=re[i+1],d=im[i+1];re[i]=a+c;im[i]=b+d;re[i+1]=a-c;im[i+1]=b-d}h=2}
   for(;h<N;h<<=2){const st=N/4/h,h2=2*h,h3=3*h,ad=4*h;for(let i=0;i<N;i+=ad)for(let k=0;k<h;k++){const a=i+k,b=a+h,c=a+h2,d=a+h3,q=k*st,c1=C[q],s1=S[q],c2=C[2*q],s2=S[2*q],c3=C[3*q],s3=S[3*q],br=re[b]*c2+im[b]*s2,bi=im[b]*c2-re[b]*s2,cr=re[c]*c1+im[c]*s1,ci=im[c]*c1-re[c]*s1,dr=re[d]*c3+im[d]*s3,di=im[d]*c3-re[d]*s3,x=re[a]+br,y=im[a]+bi,z=re[a]-br,w=im[a]-bi,e=cr+dr,f=ci+di,g=cr-dr,l=ci-di;re[a]=x+e;im[a]=y+f;re[c]=x-e;im[c]=y-f;re[b]=z+l;im[b]=w-g;re[d]=z-l;im[d]=w+g}}}}
 const han=N=>HK[N]=HK[N]||Float32Array.from({length:N},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/N));
 const med=(w,n)=>{for(let i=1;i<n;i++){const v=w[i];let j=i-1;while(j>=0&&w[j]>v){w[j+1]=w[j];j--}w[j+1]=v}return w[n>>1]};
 // vuruş başları: esnetirken bunlar tam yerine kilitlenir, davul çift duyulmaz. [örnek, güç]
 function vurus(m){const h=64,n=m.length/h|0,e=new Float32Array(n+1);for(let i=0;i<n;i++){let a=0;for(let j=i*h||1;j<i*h+h;j++){const d=m[j]-m[j-1];a+=d*d}e[i]=a}const K=new Float64Array(n+1);for(let i=0;i<n;i++)K[i+1]=K[i]+e[i];const or=(a,b)=>{a=Math.max(0,a);b=Math.min(n,b);return b>a?(K[b]-K[a])/(b-a):0},S=Float32Array.from({length:n},(_,i)=>or(i,i+10)),y=S.slice().sort()[n*.95|0]||0,o=[];if(!y)return o;const J=new Float32Array(n);for(let i=0;i<n;i++){const r=S[i]/(or(i-28,i)+y*.004);J[i]=S[i]>y*.12&&r>1.9?Math.min(r,25)*Math.sqrt(S[i]):0}
  for(let i=0;i<n;i++){if(!J[i])continue;let k=1;for(let d=-32;d<=32;d++)if(J[i+d]>J[i]||J[i+d]===J[i]&&d<0){k=0;break}if(!k)continue;let bi=i;const hf=or(i+2,i+10);for(let q=Math.max(1,i-6);q<Math.min(n,i+12);q++)if(e[q]>or(i-28,i-6)+hf*.12){bi=q;break}o.push([bi*h,J[i]])}return o}
 // zaman haritası: [[çıkış, giriş], ...] örnek cinsinden, artan. İki yönde de okunur.
 const har=(K,y)=>{let i=0;return t=>{while(i<K.length-2&&K[i+1][y]<=t)i++;while(i>0&&K[i][y]>t)i--;const a=K[i],b=K[i+1],z=1-y;return a[z]+(t-a[y])*(b[z]-a[z])/Math.max(1e-9,b[y]-a[y])}};
 // uzayan kısım: faz kilitli vokoder. Dönüş açısı iki kanalın ortak bilgisinden bulunur, sağ-sol görüntüsü bozulmaz.
 function fazV(ch,K,n,V,O,N,il,ops={}){const H=N/4,F=fftY(N),W=han(N),Z=N/2+1,L=ch[0].length,P=ch.length/2,io=har(K,0),D=()=>new Float64Array(N),ar=D(),ai=D(),br=D(),bi=D(),yr=D(),yi=D(),cr=D(),ci=D(),A=new Float64Array(Z),rr=new Float64Array(Z),ri=new Float64Array(Z),R=new Set(),lr=D(),li=D();
  for(const v of V)R.add(Math.round((v[0]+.02*N)/H))
  const al=(p,o,r,i)=>{const a=ch[2*p],b=ch[2*p+1];if(o>=0&&o+N<=L)for(let j=0;j<N;j++){const w=W[j];r[j]=a[o+j]*w;i[j]=b[o+j]*w}else for(let j=0;j<N;j++){const w=W[j];r[j]=(a[o+j]||0)*w;i[j]=(b[o+j]||0)*w}F(r,i)};
  const fN=Math.ceil(n/H)+3;let bas=1;const sk=1/N/1.5;
  for(let f=0;f<fN;f++){const ot=f*H,ta=Math.round(io(ot)),o=ta-N/2,dn=R.has(f);al(0,o,ar,ai);let T=0;for(let k=0;k<Z;k++){const m=k?N-k:0;T+=A[k]=ar[k]*ar[k]+ai[k]*ai[k]+ar[m]*ar[m]+ai[m]*ai[m]}
   if(bas||dn||T<1e-9){rr.fill(1);ri.fill(0);bas=T<1e-9?1:0}
   else{al(0,o-H,br,bi);
    // tepeler ve etki alanları
    let p0=-1,s0=0;const ko=(p,s,e)=>{let x=0,y=0;for(let k=Math.max(0,p-1);k<=Math.min(Z-1,p+1);k++){const m=k?N-k:0;
      // sol = (Z[k]+conj Z[-k])/2, sağ = (Z[k]-conj Z[-k])/2i; ortak çarpım iki kanalın toplamı = (Y[k]·conj B[k] + conj(Y[-k])·B[-k])/2
      x+=yr[k]*br[k]+yi[k]*bi[k]+yr[m]*br[m]+yi[m]*bi[m];y+=yi[k]*br[k]-yr[k]*bi[k]-(yi[m]*br[m]-yr[m]*bi[m])}
     let g=Math.sqrt(x*x+y*y);if(g<1e-12){x=1;y=0;g=1}x/=g;y/=g;for(let k=s;k<e;k++){rr[k]=x;ri[k]=y}};
    for(let k=1;k<Z-1;k++){const a=A[k];if(a>A[k-1]&&a>=A[k+1]&&(k<3||a>A[k-2])&&(k>Z-4||a>=A[k+2])){if(p0>=0){let mn=p0+1,v=1e30;for(let j=p0+1;j<=k;j++)if(A[j]<v){v=A[j];mn=j}ko(p0,s0,mn);s0=mn}p0=k}}
    if(p0<0){rr.fill(1);ri.fill(0)}else ko(p0,s0,Z)}
   // vokal inceltip kalınlaştırırken ses tınısı (formantlar) yerinde kalsın: zarf önceden ters yöne kaydırılır
   if(ops.fo){for(let k=0;k<N;k++){const q=k<Z?k:N-k;lr[k]=.5*Math.log(A[q]+1e-12);li[k]=0}F(lr,li);const Q=N*70/4096|0;for(let k=0;k<N;k++){const q=k<=N/2?k:N-k,w=(q<=Q?.5+.5*Math.cos(Math.PI*q/Q):0)/N;lr[k]*=w;li[k]=0}F(lr,li);for(let k=0;k<Z;k++){const x=Math.min(N/2,k*ops.fo),j=x|0,u=x-j,f=k*44100/N,w=f<120?0:f<300?(f-120)/180:1,g=Math.exp(Math.max(-1.6,Math.min(1.6,(lr[j]*(1-u)+lr[Math.min(N/2,j+1)]*u-lr[k])*w)));rr[k]*=g;ri[k]*=g}}
   for(let p=0;p<P;p++){let r=ar,i=ai;if(p){al(p,o,cr,ci);r=cr;i=ci}
    // iki kanalı birlikte döndürmek: Z[k]·e^{jθ}, Z[-k]·e^{-jθ}
    for(let k=0;k<Z;k++){const m=k?N-k:0,x=rr[k],y=ri[k];if(k===0||k===N/2){r[k]*=x;i[k]*=x;continue}let a=r[k],b=i[k];r[k]=a*x-b*y;i[k]=a*y+b*x;a=r[m];b=i[m];r[m]=a*x+b*y;i[m]=b*x-a*y}
    if(!p){yr.set(r);yi.set(i)}F(i,r);const a=O[2*p],b=O[2*p+1],q=ot-N/2;for(let j=Math.max(0,-q);j<N;j++){const t=q+j;if(t>=n)break;const w=W[j]*sk;a[t]+=r[j]*w;b[t]+=i[j]*w}}
   if(il&&f%100===0)il(f/fN)}}
 // perdeyi bozmadan uzatma. ch: kanal çiftleri; ilk çift yönetir, ötekiler (vokal, davul) örneği örneğine aynı işlemi görür
 // güçlü vuruşların çevresi hiç uzatılmaz: harita orada bire bir gider, vuruşun kendisi kaynaktan aynen kopyalanır
 function esnet(ch,K,il=()=>{},ops={}){const n=Math.round(K[K.length-1][0]),L=ch[0].length,O=ch.map(()=>new Float32Array(n)),m=new Float32Array(L);for(let i=0;i<L;i++)m[i]=ch[0][i]+ch[1][i];
  const or=Math.abs(Math.log2(n/Math.max(1,K[K.length-1][1]-K[0][1]))),on=350,ar=or>.25?2600:3600,son=ar-400,oi=har(K,1),V=[];for(const v of vurus(m)){const q=[oi(v[0]),v[0],v[1]],p=V[V.length-1];if(q[0]<on+64||q[0]>n-ar-64)continue;if(p&&q[0]-p[0]<(on+ar)*1.35){if(q[2]>p[2])V[V.length-1]=q}else V.push(q)}
  const U=[K[0]];for(const v of V){const a=[v[0]-on,v[1]-on],b=[v[0]+ar,v[1]+ar];for(const k of K)if(k[0]>U[U.length-1][0]+400&&k[0]<a[0]-400&&k[1]>U[U.length-1][1]+200&&k[1]<a[1]-200)U.push(k);if(a[1]>U[U.length-1][1]+8&&a[0]>U[U.length-1][0]+8&&b[1]<L)U.push(a,b)}for(const k of K)if(k[0]>U[U.length-1][0]+400&&k[1]>U[U.length-1][1])U.push(k);
  fazV(ch,U,n,V,O,ops.N||4096,il,ops);
  for(const v of V){const a=Math.round(v[0]-on*.8),d=Math.round(v[1]-v[0]);for(let t=a;t<v[0]+son;t++){if(t<0||t>=n)continue;const u=Math.min(1,(t-a)/220),w=Math.min(1,(v[0]+son-t)/1600),g=Math.min(u,w);for(let c=0;c<ch.length;c++)O[c][t]+=((ch[c][t+d]||0)-O[c][t])*g}}
  return O}
 /* yeniden örnekleme: çıkış[i] = x(i·r). Tarayıcının doğrusal ara değeri tizleri boğup hışırtı ekliyor; burada pencereli sinc var */
 const OT={};function ornek(x,r,n,bas=0){if(Math.abs(r-1)<1e-9&&bas===Math.round(bas))return Float32Array.from({length:n},(_,i)=>x[i+bas]||0);const fc=Math.min(1,1/r)*.965,Y=Math.ceil(14/Math.min(1,1/r)),FZ=512,im=fc.toFixed(6),T=OT[im]||(()=>{const t=new Float32Array((FZ+1)*2*Y),I0=z=>{let s=1,q=1;for(let k=1;k<25;k++){q*=(z/2/k)**2;s+=q}return s},b0=I0(8.5);for(let f=0;f<=FZ;f++){let s=0;for(let j=0;j<2*Y;j++){const d=j-Y+1-f/FZ,u=d/Y,v=Math.abs(u)>=1?0:(d?Math.sin(Math.PI*fc*d)/(Math.PI*d):fc)*I0(8.5*Math.sqrt(1-u*u))/b0;t[f*2*Y+j]=v;s+=v}for(let j=0;j<2*Y;j++)t[f*2*Y+j]/=s}if(Object.keys(OT).length>3)for(const k in OT)delete OT[k];return OT[im]=t})();
  const o=new Float32Array(n),M=2*Y,L=x.length;for(let i=0;i<n;i++){const p=bas+i*r,j=Math.floor(p),fz=(p-j)*FZ,f=fz|0,u=fz-f,a=f*M,b=j-Y+1;let s=0,q=0;if(b>=0&&b+M<=L)for(let k=0;k<M;k++){const v=x[b+k];s+=v*T[a+k];q+=v*T[a+M+k]}else for(let k=0;k<M;k++){const v=x[b+k]||0;s+=v*T[a+k];q+=v*T[a+M+k]}o[i]=s+(q-s)*u}return o}
 // hız haritası + perde tek geçişte. K: [[çıkış, giriş]...], r: perde çarpanı (çalma oranı)
 function don(ch,K,r=1,il,ops={}){const n=Math.round(K[K.length-1][0]),dz=K.length===2&&Math.abs((K[1][1]-K[0][1])/(K[1][0]-K[0][0])-r)<r*6e-4;
  if(dz)return ch.map(x=>ornek(x,(K[1][1]-K[0][1])/(K[1][0]-K[0][0]),n,K[0][1]));const Y=esnet(ch,K.map(([o,g])=>[o*r,g]),il,{fo:ops.fo?r:0});return Math.abs(r-1)<1e-6?Y:Y.map(x=>ornek(x,r,n))}
 /* kulağın duyduğu yükseklik (ITU BS.1770): k = kapılı genel düzey (LUFS), z = her 0,1 sn'nin gücü */
 function suzK(x){const y=new Float32Array(x.length);let a=0,b=0,c=0,d=0,e=0,f=0,g=0,h=0;for(let i=0;i<x.length;i++){const v=x[i],p=1.5308412300498355*v-2.6509799951536985*a+1.1690790799210682*b+1.6636551132560204*c-.7125954280732254*d;b=a;a=v;d=c;c=p;const q=p-2*e+f+1.9891696736297957*g-.9891990357870394*h;f=e;e=p;h=g;g=q;y[i]=q}return y}
 function yuk(L,R){const a=suzK(L),b=suzK(R),H=4410,n=a.length/H|0,z=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let j=i*H;j<i*H+H;j++)s+=a[j]*a[j]+b[j]*b[j];z[i]=s/H}return{z,k:kapi(z,0,n)}}
 const lk=v=>-.691+10*Math.log10(v+1e-12);
 function kapi(z,a,b){a=Math.max(0,a|0);b=Math.min(z.length,Math.ceil(b));const B=[];for(let i=a;i+4<=b;i++)B.push((z[i]+z[i+1]+z[i+2]+z[i+3])/4);if(!B.length)for(let i=a;i<b;i++)B.push(z[i]);const o=Q=>Q.reduce((x,y)=>x+y,0)/Math.max(1,Q.length),c=B.filter(v=>lk(v)>-70);if(!c.length)return-70;const e=lk(o(c))-10;return lk(o(c.filter(v=>lk(v)>e)))}
 /* sınırlayıcı: tepeyi 5 ms önceden görür, düzeyi yumuşak indirir; kırpma ve pompalama yok. Canlıda (AudioWorklet) ve dosyada aynı kod */
 function sinY(fs=44100,tavan=.89){const G=Math.round(fs*.005),c=new Float32Array(G+1),dl=new Float32Array(G),dr=new Float32Array(G),mn=new Float64Array(G+1).fill(1),ky=new Float64Array(G).fill(1);let p=0,kp=G,h=1,y=1,k1=1,pl=0,pr=0,ql=0,qr=0;const rh=Math.exp(-1/(fs*.06)),ry=Math.exp(-1/(fs*.5));let i=0;const Q=new Int32Array(G+2);let qa=0,qb=0,say=0,enaz=1;const D=new Float64Array(G+2);
  const f=(L,R,A,B)=>{for(let j=0;j<L.length;j++){const l=L[j],r=R[j];
    // örnekler arası tepe: ara noktayı da say
    let m=Math.max(Math.abs(l),Math.abs(r),Math.abs(.5625*(pl+l)-.0625*(ql+l)),Math.abs(.5625*(pr+r)-.0625*(qr+r)));ql=pl;pl=l;qr=pr;pr=r;const g=m>tavan?tavan/m:1;
    // son G örneğin en küçüğü (tekdüze kuyruk)
    while(qb>qa&&D[(qb-1)%(G+2)]>=g)qb--;D[qb%(G+2)]=g;Q[qb%(G+2)]=say;qb++;if(Q[qa%(G+2)]<=say-G)qa++;say++;const e=D[qa%(G+2)];
    // bırakma: kısa tepeden çabuk, uzun yükten yavaş döner
    h=e<h?e:1-(1-h)*rh;y=e<y?y+(e-y)*.0008:1-(1-y)*ry;const t=Math.min(h,e,Math.max(e,Math.min(1,y+.12)));kp+=t-ky[p];ky[p]=t;const k=kp/G;if(k<enaz)enaz=k;A[j]=dl[p]*k;B[j]=dr[p]*k;dl[p]=l;dr[p]=r;if(++p===G)p=0}};f.G=G;f.en=()=>{const e=enaz;enaz=1;return e};return f}
 function sinirla(L,R,tavan){const f=sinY(44100,tavan),n=L.length,G=f.G,a=new Float32Array(n+G),b=new Float32Array(n+G);a.set(L);b.set(R);f(a,b,a,b);L.set(a.subarray(G));R.set(b.subarray(G));return f.en()}
 return{fftY,han,med,vurus,har,esnet,ornek,don,yuk,kapi,lk,sinY,sinirla}}
