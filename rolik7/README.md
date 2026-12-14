# Верблюды. Размышление над аятом 88:17

[Фильм](out/camels.mp4) · [Текст с таймкодами](text.txt)

## Сверено по доступным текстам

- **00:00 и 02:40–02:58**. [Сура «Аль-Гашия», 17–20, перевод Эльмира Кулиева](https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/rus-elmirkuliev/88.json). Вопросительный знак добавлен при отдельном цитировании 17-го аята. В переводе вопрос продолжается в следующих аятах о небе, горах и земле.
- **00:10**. [Ибн Касир, арабский текст](https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/ar-tafsir-ibn-kathir/88/17.json). Сила, покорность погонщику, тяжёлая поклажа, польза шерсти и молока.
- **00:20**. [Ас-Саади, арабский текст](https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/ar-tafseer-al-saddi/88/17.json). Призыв размышлять над удивительным устройством верблюда и его пользой для людей. Обе сцены с толкованиями передают смысл своими словами.
- **02:29**. [Zhe Sang, Yufei Xiang, Ivet Bahar, Yi Shi. Llamanade](https://github.com/1814371804/Llamanade). В аннотации исследователи описывают свойства фрагментов антител верблюдовых и перспективы их медицинского применения.

## Научная литература для дальнейшей проверки

Полные тексты этих работ и справочников из среды рендера не открывались. Научные сцены представляют собой краткое изложение, без дословных цитат исследователей.

- **00:30–01:25**. Справочные материалы Мичиганского университета об [одногорбом](https://animaldiversity.org/accounts/Camelus_dromedarius/) и [двугорбом](https://animaldiversity.org/accounts/Camelus_bactrianus/) верблюдах. [San Diego Zoo, Camel](https://animals.sandiegozoo.org/animals/camel). В фильме сравниваются два домашних вида.
- **01:25**. K. Schmidt-Nielsen, R. C. Schroter, A. Shkolnik. [Desaturation of exhaled air in camels](https://pubmed.ncbi.nlm.nih.gov/?term=Desaturation+of+exhaled+air+in+camels), 1981. Возврат влаги зависит от температуры и обезвоживания.
- **01:36–02:08**. K. Schmidt-Nielsen и соавторы. [Body temperature of the camel and its relation to water economy](https://doi.org/10.1152/ajplegacy.1957.188.1.103), 1957. Перепад около 6 °C возможен при нехватке воды. Рисунок передаёт принцип и не воспроизводит ряд измерений. См. также монографию K. Schmidt-Nielsen, Desert Animals, 1964.
- **02:08**. K. Perk. [The Camel’s Erythrocyte](https://scholar.google.com/scholar?q=K+Perk+1963+camel+erythrocyte), 1963. Схема формы эритроцитов, без количественного масштаба.
- **02:18**. C. Hamers-Casterman и соавторы. [Naturally occurring antibodies devoid of light chains](https://doi.org/10.1038/363446a0), Nature 363, 446–448 (1993). Упрощённое сравнение двух типов антител.

## Сборка

В папке rolik7 выполните `npm ci`, затем `bash render.sh`. Нужны Node.js и FFmpeg с libx264. Иллюстрации созданы для ролика с помощью генеративной модели. Штриховка, проявление красочного слоя и научные схемы рисуются программно. Шрифт PT Serif распространяется по OFL. На звуковой дорожке только тихий синтезированный шум ветра.
