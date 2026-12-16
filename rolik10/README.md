# Айва

[Ролик без звука](out/quince.mp4) · [Реплики с таймкодами](narration.txt)

## Источники и оговорки

- Рассказ Тальхи. «Сунан Ибн Маджа», № 3369. Сверены [арабский текст](https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions/ara-ibnmajah.json) и [перевод с оценками](https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions/eng-ibnmajah.json). В ролике дан пересказ. Аль-Альбани оценил иснад как слабый, Шуайб аль-Арнаут — как очень слабый. Утверждение о насыщении в проверенном тексте отсутствует.
- Упоминание Абу Зарра в связи с айвой не найдено в проверенной [арабской версии «Сунан ан-Насаи»](https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions/ara-nasai.json). Это не исключает других сборников и вариантов передачи.
- Пищевая ценность сверена с [USDA Standard Reference 28, запись 09296, Quinces, raw](https://github.com/alyssaq/usda-sqlite). На 100 г съедобной части сырой айвы приходится 57 ккал, 83,8 г воды, 1,9 г пищевых волокон, 15 мг витамина С и 197 мг калия. Значения для варенья или запечённых плодов могут отличаться.
- По химическому составу см. B. M. Silva и соавторы, [Phenolic Profile of Quince Fruit (Cydonia oblonga Miller) (Pulp and Peel)](https://pubmed.ncbi.nlm.nih.gov/?term=Silva+phenolic+profile+quince+pulp+peel+2002), 2002. Это анализ состава плодов. Польза при конкретных заболеваниях требует отдельных клинических исследований. Полный текст публикации при сборке ролика не проверялся.
- О роли нутриентов см. справочные материалы NIH по [витамину C](https://ods.od.nih.gov/factsheets/VitaminC-Consumer/) и [калию](https://ods.od.nih.gov/factsheets/Potassium-Consumer/).
- Упоминание народного применения семян взято из предоставленного текста. Клиническая эффективность домашних настоев не установлена. Для глаз нельзя использовать нестерильные настои.

## Сборка

Выполните npm ci и bash render.sh из папки rolik10. Зависимости — Node.js, FFmpeg с libx264. Все иллюстрации рисуются программно. Шрифт Montserrat, лицензия OFL.
