# Ses kayıtlarının kaynakları

`src/insan.js` içindeki insan sesleri aşağıdaki veri kümelerinden alındı. İkisi de [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/) lisanslıdır. Kayıtlar kırpıldı, ses düzeyleri eşitlendi ve IMA ADPCM ile sıkıştırıldı.

- **Söylenen “Aah” notaları:** The NSynth Dataset, Google Inc. (`vocal_acoustic_000`). Engel ve diğerleri, “Neural Audio Synthesis of Musical Notes with WaveNet Autoencoders”, 2017. https://magenta.tensorflow.org/datasets/nsynth
- **Konuşulan sözler (go, yes, up, down, no, stop):** Speech Commands, Google. Warden, “Speech Commands: A Dataset for Limited-Vocabulary Speech Recognition”, 2018. https://arxiv.org/abs/1804.03209

Diğer bütün sesler uygulamanın içinde hesaplanarak üretilir.

# MP3 kodlayıcı

`src/lame.js`, [@breezystack/lamejs](https://www.npmjs.com/package/@breezystack/lamejs) 1.2.7 paketinin değiştirilmemiş `dist/lamejs.iife.js` dosyasıdır. LAME kodlayıcısının JavaScript sürümüdür, [LGPL-3.0](https://www.gnu.org/licenses/lgpl-3.0.html) lisanslıdır.
