# Зикр на каждый день

Первые четыре фразы — зикр. Далее — пересказ хадиса, переданного Абу Хурайрой, с отдельными арабскими фразами. Источники — [аль-Бухари 3293](https://sunnah.com/bukhari:3293), [Муслим 2691a](https://sunnah.com/muslim:2691a).

Для рендера из этой папки выполните `npm ci`, затем `bash render.sh`. Нужны Node.js, Python с Pillow и RAQM, FFmpeg. Шрифты Amiri и Manrope под OFL. Готовая синтетическая озвучка в dry.wav и разметка в sync.json. Золотая подсветка приблизительная. Перед распространением желательно проверить произношение у носителя арабского языка.

Для повторного синтеза voice.py использует sherpa-onnx 1.12.40, NumPy и распакованные в /tmp модели vits-piper-ar_JO-kareem-medium и vits-piper-ru_RU-dmitri-medium из https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models. При повторном синтезе длительность может измениться.
