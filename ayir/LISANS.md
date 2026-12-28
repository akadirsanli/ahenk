# Bu klasördeki üçüncü taraf dosyalar

- `vokal.onnx`, `altyapi.onnx`: Spleeter 2stems modeli (Deezer, MIT lisansı, https://github.com/deezer/spleeter). ONNX biçimine sherpa-onnx projesi çevirdi (https://github.com/k2-fsa/sherpa-onnx).
- `vokal2.onnx` (UVR-MDX-NET-Voc_FT) ve `vokalk.onnx` (UVR_MDXNET_9482): **Ultimate Vocal Remover** (Anjok07 ve aufr33) MDX-Net vokal modelleri, MIT lisansı. Kaynak: https://github.com/Anjok07/ultimatevocalremovergui, dosyalar https://github.com/TRvlvr/model_repo. `vokal2.onnx` ağırlıkları yarım duyarlığa (fp16) indirildi.
- `davul2.onnx` (kuielab_b_drums): KUIELab-MDX-Net (Kim, Choi, Chung, Lee, Jung), MIT lisansı. https://github.com/kuielab/mdx-net
- `ort.wasm.min.js`, `ort.webgpu.min.js`, `ort-wasm-simd-threaded.*`: ONNX Runtime Web 1.31.1 (Microsoft, MIT lisansı, https://github.com/microsoft/onnxruntime).

## MIT License

Copyright (c) 2019-present, Deezer SA.
Copyright (c) Microsoft Corporation.
Copyright (c) 2022 Anjok07 and aufr33.
Copyright (c) 2021 KUIELab.

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
