# Загадка паутины

[Пробная озвучка](out/spider-voice.mp4) · [Только тихий фон](out/spider.mp4) · [Текст диктора](narration.txt)

Время перед каждой репликой отмечает начало речи и конец сцены с паузой. Оба видео используют один монтаж.

## Смысл притчи

Для цитаты из аята 29:41 сверены [арабский текст](https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/ara-quransimple/29.json) и [перевод Эльмира Кулиева](https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/rus-elmirkuliev/29.json). В ролике приведён фрагмент. Аят целиком можно прочитать [здесь](https://quran.com/29/41).

Толкования переданы своими словами. [Ибн Касир](https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/ar-tafsir-ibn-kathir/29/41.json) разъясняет сравнение с теми, кто ищет опоры в ложных божествах. [Ас-Саади](https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/ar-tafseer-al-saddi/29/41.json) упоминает слабость жилища как защиты от жары и холода.

## Естественная история

Показана типичная ловчая сеть кругопряда с клейкой спиралью. У разных видов способы охоты различаются. Схемы условны, скорость плетения и распространения колебаний изменена для наглядности. Иллюстрации созданы генеративной моделью, анимация схем выполнена программно.

Литература для дальнейшего чтения, полные тексты при подготовке ролика не проверялись.

- Rainer F. Foelix. Biology of Spiders, 3rd ed., Oxford University Press, 2011.
- Beth Mortimer и соавторы. [Tuning the instrument: sonic properties in the spider's web](https://doi.org/10.1098/rsif.2016.0341), Journal of the Royal Society Interface, 2016.

## Сборка

Выполните npm ci, python3 voice.py и bash render.sh в папке rolik9. Требуются Node.js, FFmpeg с libx264, Noto Naskh Arabic, NumPy, sherpa-onnx 1.12.40 и модель vits-piper-ru_RU-ruslan-medium в /tmp. PT Serif распространяется по OFL. Пробный голос Piper Ruslan использует [корпус RUSLAN](https://ruslan-corpus.github.io/) с лицензией CC BY-NC-SA 4.0. Для коммерческой публикации используйте версию без диктора.
