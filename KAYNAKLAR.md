# Ses kayıtlarının kaynakları

`src/insan.js` içindeki insan sesleri aşağıdaki veri kümelerinden alındı. İkisi de [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/) lisanslıdır. Kayıtlar kırpıldı, ses düzeyleri eşitlendi ve IMA ADPCM ile sıkıştırıldı.

- **Söylenen “Aah” notaları:** The NSynth Dataset, Google Inc. (`vocal_acoustic_000`). Engel ve diğerleri, “Neural Audio Synthesis of Musical Notes with WaveNet Autoencoders”, 2017. https://magenta.tensorflow.org/datasets/nsynth
- **Konuşulan sözler (go, yes, up, down, no, stop):** Speech Commands, Google. Warden, “Speech Commands: A Dataset for Limited-Vocabulary Speech Recognition”, 2018. https://arxiv.org/abs/1804.03209

# Hazır ses paketi

`src/paket.js` içindeki kayıtlar kırpıldı, ses düzeyleri eşitlendi, tek kanala indirildi ve MP3 olarak sıkıştırıldı. Tutan şarkılardan kesit yoktur; hepsi yeniden kullanıma açık lisanslıdır.

[Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/) lisanslı olanlar:

- **Kadın ve erkek koroları:** [epic-choir](https://github.com/thepok/epic-choir) (thepok). Kaynağı VocalSet: Wilkins, Seetharaman, Wahl, Pardo, “VocalSet: A Singing Voice Dataset”, 2018. https://doi.org/10.5281/zenodo.1442513. Döngüye alındı.
- **Beatbox, “uh-huh”, “oh yeah”, gülüş, “one two three”:** [beatbox-samples](https://github.com/jeroenjanssens/beatbox-samples), Jeroen Janssens.
- **Türkçe sözler:** Multilingual Spoken Words Corpus, MLCommons. Mazumder ve diğerleri, 2021. Kaynağı Mozilla Common Voice.
- **İngilizce sözler (wow, happy, one, two, three, four):** Speech Commands, Google. Warden, 2018. https://arxiv.org/abs/1804.03209

[CC0](https://creativecommons.org/publicdomain/zero/1.0/) (kamu malı) olanlar:

- **Haykırışlar ve kesik vokaller:** [strudel-samples](https://github.com/vladmihaiP/strudel-samples) derlemesi. Freesound kayıtları: metrostock99 (345083, 345086), Sadiquecat (802501), unfa (155864), schroedel (337727), jayfrosting (333418), dastudiospr (529817), wenter13 (161507).
- **Hazır ritimler, karanlık koro, plak sesi:** [Sonic Pi](https://github.com/sonic-pi-net/sonic-pi) örnekleri. Uwe Zahn (Arovane) bağışı ile Freesound kayıtları: mika55 (188551), Garzul (213524), godspine (212288), lezaarth (242591), hullum (415574, 415568), Exsomniel (207809).

Diğer bütün sesler uygulamanın içinde hesaplanarak üretilir.

# MP3 kodlayıcı

`src/lame.js`, [@breezystack/lamejs](https://www.npmjs.com/package/@breezystack/lamejs) 1.2.7 paketinin değiştirilmemiş `dist/lamejs.iife.js` dosyasıdır. LAME kodlayıcısının JavaScript sürümüdür, [LGPL-3.0](https://www.gnu.org/licenses/lgpl-3.0.html) lisanslıdır.

# Vokal ve davul ayırma

Modeller Ultimate Vocal Remover (UVR), KUIELab-MDX-Net ve Deezer Spleeter projelerinindir, hepsi MIT lisanslıdır. Ayrıntısı: [ayir/LISANS.md](ayir/LISANS.md)
