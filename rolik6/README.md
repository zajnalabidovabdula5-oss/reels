# Пчёлы — удивительные создания Всевышнего Аллаха

[Скачать фильм](out/bees.mp4) · 2 минуты 58 секунд · 720 × 1280 · без диктора и музыки

## Источники по времени

- **00:07–00:24, 00:52 и 02:47** · [Сура «Ан-Нахль», 68–69](https://quran.com/16/68-69). Для сверки использован [русский перевод Эльмира Кулиева](https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/rus-elmirkuliev/16.json). Аяты переданы по смыслу. В финале приведено последнее предложение перевода 69-го аята с типографской правкой тире.
- **00:24, 00:33, 01:03 и 02:24** · [Ибн Касир, арабский текст](https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/ar-tafsir-ibn-kathir/16/68.json). Внушение как вдохновение и руководство, плотное расположение ячеек, облегчённый путь и возвращение домой. Геометрическая иллюстрация на 00:43 относится к правильным шестиугольникам. В живых сотах бывают и другие формы.
- **01:13–02:02** · Карл фон Фриш, [«Расшифровка языка пчёл»](https://www.nobelprize.org/prizes/medicine/1973/frisch/lecture/), Нобелевская лекция 1973 года. Пример с поворотом на 45° показывает принцип передачи направления на вертикальных сотах. Точность и длительность пробега зависят от условий.
- **01:51** · F. Wario, B. Wild, R. Rojas, T. Landgraf, [Automatic detection and decoding of honey bee waggle dances](https://doi.org/10.1371/journal.pone.0188625), PLOS ONE, 2017. Проверены [описание выборки и таблица разметки](https://github.com/BioroboticsLab/WDD_paper/tree/master/GroundTruthData), [расчёт азимута и дистанции](https://github.com/BioroboticsLab/WDD_paper/tree/master/MappingModule/MatlabPlotter). В выборке 200 виляющих пробегов, для каждого усреднили восемь ручных измерений угла.
- **02:02** · О созревании мёда см. [National Honey Board, How Honey Is Made](https://honey.com/about-honey/how-honey-is-made). Обмахивание крыльями усиливает вентиляцию улья и ускоряет испарение воды.
- **02:12 и 02:37** · [Ас-Саади, арабский текст к аятам 68–69](https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/ar-tafseer-al-saddi/16/69.json). Цвет мёда, местность и источники корма, забота и милость Аллаха. Толкования изложены кратко своими словами.
- **02:24** · Сообщение Абу Саида аль-Худри о двух братьях. [Аль-Бухари 5684](https://sunnah.com/bukhari:5684) и [Муслим 2217a](https://sunnah.com/muslim:2217a). Сверено по [электронному собранию хадисов](https://github.com/fawazahmed0/hadith-api). Описан конкретный случай. При болезни обращайтесь к врачу. Детям до года мёд давать нельзя.

## Сборка

Установите Node.js и FFmpeg с libx264, выполните `npm ci`, затем `bash render.sh`. Текст и подписи находятся в story.txt. Рисунки создаются программно в film.cjs. Шрифт Caveat распространяется по OFL. В звуковой дорожке только тихий синтезированный шум воздуха.

## Черновая озвучка

[Видео с голосом](out/bees-guide.mp4) и [текст по сценам](guide.txt). Для повторной генерации запустите bash guide.sh с sherpa-onnx 1.12.40, NumPy и моделью Piper ru_RU-ruslan-medium в /tmp/vits-piper-ru_RU-ruslan-medium. Корпус [RUSLAN](https://ruslan-corpus.github.io/) — CC BY-NC-SA 4.0. Для коммерческой публикации замените голос.
