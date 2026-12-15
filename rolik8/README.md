# Голос в долине · Муравьи

[С пробным диктором](out/ants-voice.mp4) · [С тихим фоном](out/ants.mp4) · [Текст диктора](narration.txt)

Время перед каждой репликой означает начало речи, второе время — конец сцены с паузой. В обоих видео кадры идентичны.

## Коран и тафсиры

- 00:00–00:55 и 02:48–03:07. Сура «Ан-Намль», аяты 17–19. Сверены [арабский текст](https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/ara-quransimple/27.json) и [перевод смысла Эльмира Кулиева](https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/rus-elmirkuliev/27.json). В кадрах использованы фрагменты аятов. Арабский фрагмент мольбы короче русского. Прямая речь сокращена на границе смысловых частей.
- 00:29. [Ас-Саади](https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/ar-tafseer-al-saddi/27/18.json) обращает внимание на заботу муравьихи о других и на её слова о непреднамеренном вреде.
- 00:46. [Ибн Касир](https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/ar-tafsir-ibn-kathir/27/18.json) поясняет мольбу Сулеймана о благодарности и праведных делах.

## Научная литература

Примеры относятся к разным видам. В аяте не указан вид муравья или физический способ передачи сообщения. Схемы условны. Доступ к DOI в среде рендера был закрыт, полные тексты статей здесь не проверены.

- 00:55 и 02:38. B. Hölldobler, E. O. Wilson, The Ants (1990). Химическая коммуникация и организация муравьиной семьи.
- 01:20. S. Goss и др., [Self-organized shortcuts in the Argentine ant](https://doi.org/10.1007/BF00427670), 1989. Положительная обратная связь при выборе короткого маршрута.
- 01:39. N. R. Franks, T. Richardson, [Teaching in tandem-running ants](https://doi.org/10.1038/439153a), 2006. Обратная связь между ведущим и ведомым муравьями.
- 01:58. M. Wittlinger, R. Wehner, H. Wolf, [The ant odometer: stepping on stilts and stumps](https://doi.org/10.1126/science.1126912), 2006. Изменение длины шага и оценка пути.

## Сборка

Выполните npm ci, python3 voice.py и bash render.sh из этой папки. Нужны Node.js, FFmpeg с libx264, Noto Naskh Arabic, NumPy, sherpa-onnx 1.12.40 и распакованная модель vits-piper-ru_RU-ruslan-medium в /tmp. Время определяется по длительности звуковых фрагментов. Иллюстрации созданы генеративной моделью, схемы и движение рисуются программно. PT Serif распространяется по OFL. Пробный голос Piper Ruslan использует [корпус RUSLAN](https://ruslan-corpus.github.io/) с лицензией CC BY-NC-SA 4.0. Для коммерческой публикации используйте версию без диктора.
