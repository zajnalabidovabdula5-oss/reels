from PIL import Image,ImageDraw,ImageFont
import json
lines=[
('لَا إِلٰهَ إِلَّا اللَّهُ','Ля иляха илля-Ллах','Нет божества, кроме Аллаха,'),
('وَحْدَهُ لَا شَرِيكَ لَهُ','Вахдаху ля шарика лях','Единого, у Которого нет|сотоварища.'),
('لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ','Ляху-ль-мульку ва ляху-ль-хамд','Ему принадлежит власть,|и Ему — хвала.'),
('وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ','Ва хува ‘аля кулли шай’ин кадир','И Он над всякой вещью властен.'),
('مِائَةَ مَرَّةٍ','Сто раз в день','Тому, кто произнесёт эти слова|сто раз за день,'),
('عَدْلَ عَشْرِ رِقَابٍ','Награда','запишется награда, как за|освобождение десяти рабов.'),
('مِائَةُ حَسَنَةٍ','Сто добрых дел','Ему запишут сто добрых дел|и сотрут сто дурных.'),
('حِرْزًا مِنَ الشَّيْطَانِ','До самого вечера','Эти слова будут для него|защитой от шайтана.'),
('إِلَّا رَجُلٌ عَمِلَ أَكْثَرَ مِنْهُ','Аль-Бухари, 3293  ·  Муслим, 2691','Лишь тот, кто сделает больше,|сможет превзойти его.')]
for i,(ar,tr,ru) in enumerate(lines):
 for h in range(len(ar.split())):
  im=Image.new('RGBA',(720,380));d=ImageDraw.Draw(im)
  def text(y,s,n,color,bold=False):
   f=ImageFont.truetype('Manrope.ttf',n);f.set_variation_by_axes([750 if bold else 500])
   assert d.textlength(s,font=f)<675,s
   d.text((360,y),s,font=f,anchor='mm',fill=color)
  text(36,'Зикр на каждый день' if i<4 else 'Из хадиса о зикре',21,'#e6c6a7',True)
  f=ImageFont.truetype('amiri-Amiri-Regular.ttf',62)
  words=ar.split();w=[d.textlength(x,font=f) for x in words];gap=15;x=360+(sum(w)+gap*(len(w)-1))/2
  for j,s in enumerate(words):
   d.text((x,137),s,font=f,anchor='rs',fill='#f8c46e' if j==h else '#fff8ee');x-=w[j]+gap
  text(196,tr,23,'#decaba')
  for j,s in enumerate(ru.split('|')):text(246+j*38,s,28,'#fff6ea',True)
  im.save(f'/tmp/z{i}-{h}.png')
json.dump([len(l[0].split()) for l in lines],open('/tmp/count.json','w'))
