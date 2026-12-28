# Ahenk Stüdyo

Tarayıcıda çalışan, tek dosyalık müzik stüdyosu. Kurulum gerekmez; telefonda da çalışır.

**Aç ve kullan: https://akadirsanli.github.io/ahenk/**

- **Ana ekran:** şarkının son hali. Katmanlar, kendi sesin ve eklediğin müzik dosyaları tek zaman çizgisinde durur; bölümler, ses düzeyleri ve mükemmel an buradan ayarlanır, şarkı buradan dinlenir ve indirilir.
- **Hazır başla:** duygunu ya da tarzını seç, bitmiş bir parça hemen çalsın; ana ekranda her yerini değiştir.
- **Sıfırdan yap:** bomboş bir proje açar. İçinde ses, nota ya da efekt yoktur; yalnız eklediğin sesler görünür.
- **Katmanlar:** davul, bas, akor, melodi, arpej ve vokalin notalarını çiz, kendi doğal ritmini bul. Davulda 16 türün bilinen vuruş kalıbı tek seçimle yazılır.
- **51 tür, 6 aile:** elektronik (phonk, cyberpunk, slowed, house…), pop ve rock, caz ve soul, Türkiye (türkü, Anadolu rock, arabesk, sanat müziği, oyun havası, halay), dünya (reggae, bossa nova, salsa, flamenko…), klasik ve film.
- **Dosyam:** var olan bir müzik ya da video dosyasını açarsın; dalga üstünde kesme, kopyalama, ters çevirme, hız ve perde, vokal/davul/diğer dengesi, slowed, nightcore, 8D gibi tek dokunuşluk efektler. Şarkının bölümlerini bulur ve ona özel edit kurar (slowed + reverb, phonk, kulüp, yeni altyapı, reels kesiti gibi); her bölümün sesi, hızı, perdesi ve efektleri ayrı ayrı değişir, ses ve filtre eğrisi elle çizilir. Tempo ve tonu kendisi bulur, temposu gezen kaydı sabitler, altına aynı tempoda ritim koyar. Dokunulmayan ses birebir korunur; 320 kb/sn MP3 ya da 24 bit WAV olarak, istenen ses düzeyinde indirir. Dosyalar tarayıcıdan çıkmaz.
- **Dosyam > Şarkıları birleştir**: birkaç şarkının sevilen yerleri çok katmanlı masada birleşir. Tempo ve ton kendiliğinden uyar; sekiz geçiş türü (“Ustaca” geçiş davulu, bası ve vokali ayrı ayrı devreder), geçişin yakın planı, vuruşları hizalama, parça başına vokal / davul / altyapı ayırma, kısa ses kaydı, kesitlere ad verme. Vokal ayırma yayındaki sayfada cihazda çalışan modelle yapılır (ilk seferde 25-75 MB iner, ekran kartı varsa onu kullanır), tek dosya olarak açılınca basit yönteme düşer.
- **Mükemmel an:** parçanın akılda kalan noktasını seçersin; gerilim, sessizlik ve patlama onun etrafında kurulur.
- **Sesim:** mikrofonla kaydedersin; 28 hazır efekt, altı sayfada ince ayar (perde, ses rengi, notaya oturtma, temizleme, ton, eşlik, vokoder, kesik, yankı) ve kaydettiğin efekt ayarları. Dalgada yalnız seçtiğin yeri değiştirir, söylediğin notaları sürükleyerek düzeltirsin. Ağızla yapılan ritim davula, mırıldanan ezgi notaya dönüşür; birden çok kayıt üst üste çalar.
- **Fare:** sağ tık her şeyin kendi seçeneklerini açar (telefonda uzun basış), orta tık görünüm çarkını; Ctrl ile sürükleyerek çoklu seçim, Ctrl+K ile komut arama.
- **Yardımcı:** yazdıklarını inceler, eksik olanı söyler, tek dokunuşla düzeltir.
- **Gerçek insan sesleri:** kadın ve erkek koroları, haykırışlar, 19 Türkçe söz, beatbox, söylenen “Aah” notaları ve açık lisanslı hazır ritimler. Hepsi kendi kaydın gibi değiştirilebilir.
- **Öğren:** uygulamanın içinde yaptıran 20 ders, her ekranın turu, aranabilir “nasıl yaparım” cevapları ve dinlenebilen sözlük. Dersler kendi şarkına dokunmaz.
- **Piyano, piano roll, mikser;** MP3, WAV ve MIDI olarak dışa aktarma.

Telefonda tarayıcının “Ana ekrana ekle” seçeneğiyle uygulama gibi açılır; bir kez açıldıktan sonra internetsiz de çalışır.

## Geliştirme

| Dosya | İçerik |
| --- | --- |
| `src/arayuz.html` | Sayfa iskeleti ve stiller |
| `src/insan.js` | İnsan sesi kayıtları (sıkıştırılmış) |
| `src/paket.js` | Hazır ses paketi: insan sesleri, beatbox, korolar, ritimler (MP3) |
| `src/hazirses.js` | Paketin çözülmesi, enstrüman olarak kullanılması, tutan ritim kalıpları |
| `src/sesler.js` | Enstrüman ve davul seslerinin üretimi |
| `src/motor.js` | Ses motoru, zamanlayıcı, WAV ve MIDI |
| `src/an.js` | Mükemmel an: başlangıç, geçiş, sessizlik ve bitişler |
| `src/lame.js` | MP3 kodlayıcı (lamejs, LGPL-3.0) |
| `src/sesisle.js` | Ses işleme: perde, ses rengi, süzgeçler, eşlik, vokoder, seçili yer işlemleri |
| `src/sesim.js` | Sesim: kayıt, pedler, sesi şarkıya koyma |
| `src/sesayar.js` | Sesim ekranı: hazır efektler, ince ayarlar, ezgi düzeltme, hazır sesler |
| `src/sifir.js` | Sıfırdan proje |
| `src/imlec.js` | Müziğe tepki veren imleç |
| `src/fare.js` | Sağ tık menüleri, görünüm çarkı, çoklu seçim, hızlı müzik |
| `src/tarz.js` | Pop, rock, caz, Türkiye, dünya, klasik ve film türleri |
| `src/dosya.js` | Dosyam: müzik dosyası açma, kurgu, efektler, vokal/davul ayırma, tempo bulma, altına ritim |
| `src/edit.js` | Dosyam: bölüm bulma, seçili yer efektleri, eğriler, vurgular, şarkıya özel editler |
| `src/dsp.js` | Ses işleme çekirdeği: hız ve perde değiştirme, örnekleme, yükseklik ölçümü (LUFS), sınırlayıcı |
| `src/dinle.js` | Tempo, ölçü başı ve tempo kaymasını bulma |
| `src/isci.js` | Arka plandaki iş parçacıkları |
| `src/ayir.js`, `ayir/` | Vokal, davul, altyapı ayırma; MDX-Net ve Spleeter modelleri, ONNX Runtime (MIT, `ayir/LISANS.md`) |
| `src/karisim.js` | Dosyam: şarkıları birleştirme masası |
| `src/ana.js` | Ana ekran, şarkıya konan müzik parçaları, Hazır başla ekranı |
| `src/ogren.js` | Dersler, ekran turları, “nasıl yaparım”, sözlük |
| `src/arsiv.js` | Projelerin kendiliğinden saklanması, çöp kutusu |
| `src/ekran.js` | Ekranlar, tarzlar, yardımcı |

```sh
sh build.sh                        # index.html üretir
npm i playwright && node test/duman.js   # hızlı kontrol
```

`src/` değişince `sh build.sh` çalıştırılıp oluşan `index.html` de gönderilir. GitHub Pages `main` dalını kendiliğinden yayınlar.

Ses kayıtlarının kaynağı ve lisansı: [KAYNAKLAR.md](KAYNAKLAR.md)
