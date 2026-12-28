# Ahenk Stüdyo

Tarayıcıda çalışan, tek dosyalık müzik stüdyosu. Kurulum gerekmez; telefonda da çalışır.

**Aç ve kullan: https://akadirsanli.github.io/ahenk/**

- **Ana ekran:** şarkının son hali. Katmanlar, kendi sesin ve eklediğin müzik dosyaları tek zaman çizgisinde durur; bölümler, ses düzeyleri ve mükemmel an buradan ayarlanır, şarkı buradan dinlenir ve indirilir.
- **Hazır başla:** duygunu ya da tarzını seç, bitmiş bir parça hemen çalsın; ana ekranda her yerini değiştir.
- **Katmanlar:** davul, bas, akor, melodi, arpej ve vokalin notalarını çiz, kendi doğal ritmini bul.
- **51 tür, 6 aile:** elektronik (phonk, cyberpunk, slowed, house…), pop ve rock, caz ve soul, Türkiye (türkü, Anadolu rock, arabesk, sanat müziği, oyun havası, halay), dünya (reggae, bossa nova, salsa, flamenko…), klasik ve film.
- **Dosyam:** var olan bir müzik ya da video dosyasını açarsın; dalga üstünde kesme, kopyalama, ters çevirme, hız ve perde, vokal/davul/diğer dengesi, slowed, nightcore, 8D gibi tek dokunuşluk efektler. Şarkının bölümlerini bulur ve ona özel edit kurar (slowed + reverb, phonk, kulüp, yeni altyapı, reels kesiti gibi); her bölümün sesi, hızı, perdesi ve efektleri ayrı ayrı değişir, ses ve filtre eğrisi elle çizilir. Tempo ve tonu kendisi bulur, altına aynı tempoda ritim koyar, MP3 ya da WAV olarak indirir. Dosyalar tarayıcıdan çıkmaz.
- **Dosyam > Şarkıları birleştir**: birkaç şarkının sevilen yerleri çok katmanlı masada birleşir. Tempo ve ton kendiliğinden uyar; altı geçiş türü, parça başına vokal / davul / altyapı ayırma, kısa ses kaydı, kesitlere ad verme. Vokal ayırma yayındaki sayfada cihazda çalışan modelle yapılır (ilk seferde yaklaşık 55 MB iner), tek dosya olarak açılınca basit yönteme düşer.
- **Mükemmel an:** parçanın akılda kalan noktasını seçersin; gerilim, sessizlik ve patlama onun etrafında kurulur.
- **Sesim:** mikrofonla kaydedersin; kalınlaştırma, notaya oturtma, robot, doğrama gibi işlemlerle sesini şarkıya çevirirsin. Ağızla yapılan ritim davula, mırıldanan ezgi notaya dönüşür; birden çok kayıt üst üste çalar.
- **Fare:** sağ tık her şeyin kendi seçeneklerini açar (telefonda uzun basış), orta tık görünüm çarkını; Ctrl ile sürükleyerek çoklu seçim, Ctrl+K ile komut arama.
- **Yardımcı:** yazdıklarını inceler, eksik olanı söyler, tek dokunuşla düzeltir.
- **Gerçek insan sesleri:** söylenen “Aah” notaları, konuşulan sözler ve mikrofonla kendi sesin.
- **Öğren:** uygulamanın içinde yaptıran 19 ders, her ekranın turu, aranabilir “nasıl yaparım” cevapları ve dinlenebilen sözlük. Dersler kendi şarkına dokunmaz.
- **Piyano, piano roll, mikser;** MP3, WAV ve MIDI olarak dışa aktarma.

Telefonda tarayıcının “Ana ekrana ekle” seçeneğiyle uygulama gibi açılır; bir kez açıldıktan sonra internetsiz de çalışır.

## Geliştirme

| Dosya | İçerik |
| --- | --- |
| `src/arayuz.html` | Sayfa iskeleti ve stiller |
| `src/insan.js` | İnsan sesi kayıtları (sıkıştırılmış) |
| `src/sesler.js` | Enstrüman ve davul seslerinin üretimi |
| `src/motor.js` | Ses motoru, zamanlayıcı, WAV ve MIDI |
| `src/an.js` | Mükemmel an: başlangıç, geçiş, sessizlik ve bitişler |
| `src/lame.js` | MP3 kodlayıcı (lamejs, LGPL-3.0) |
| `src/sesim.js` | Sesim: kayıt, efektler, pedler, sesi şarkıya koyma |
| `src/imlec.js` | Müziğe tepki veren imleç |
| `src/fare.js` | Sağ tık menüleri, görünüm çarkı, çoklu seçim, hızlı müzik |
| `src/tarz.js` | Pop, rock, caz, Türkiye, dünya, klasik ve film türleri |
| `src/dosya.js` | Dosyam: müzik dosyası açma, kurgu, efektler, vokal/davul ayırma, tempo bulma, altına ritim |
| `src/edit.js` | Dosyam: bölüm bulma, seçili yer efektleri, eğriler, vurgular, şarkıya özel editler |
| `src/ayir.js`, `ayir/` | Vokal, davul, altyapı ayırma; Spleeter modeli ve ONNX Runtime (MIT, `ayir/LISANS.md`) |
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
