// Blog yazıları. Gövde metinleri Türkçe (mevcut sitedeki gibi); başlık ve özetler
// her dilin JSON dosyasındaki blog.posts[slug] altında çevrilir.
// Gövde biçimi: satır başı "## " = ara başlık, "### " = alt başlık, "- " = madde, "> " = alıntı, diğer satırlar = paragraf.
export const posts = [
  {
    slug: "tahakkuku-hukuka-aykiri-kamu-alacaginda-banka-haczi-danistay-13-daire-karari",
    date: "2026-12-24",
    category: "icra",
    lang: "tr",
    related: ["kamu-borclarinin-tecili-ve-taksitlendirilmesi-6183-m48", "kamu-alacaklarinda-gecikme-zammi-ve-tecil-faizi-12028-sayili-karar", "teminat-mektubunun-paraya-cevrilmesine-karsi-ihtiyati-tedbir"],
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Danıştay Onüçüncü Dairesi (Daire), 29 Eylül 2026 tarihli ve E.2026/4229, K.2026/2907 sayılı kararıyla Gaziantep Bölge İdare Mahkemesi 2. İdari Dava Dairesinin kesin nitelikteki bir kararını kanun yararına bozmuştur. Karar 24 Aralık 2026 tarihli ve 33470 sayılı Resmî Gazete'de yayımlanmıştır.

Uyuşmazlık, Akçakale Belediyesinin Türk Telekomünikasyon A.Ş. adına 2023 yılı için tahakkuk ettirdiği 1.257.743,70 TL tutarındaki geçiş hakkı ücretinden doğmuştur. Belediye bu alacak için 6183 sayılı Amme Alacaklarının Tahsil Usulü Hakkında Kanun (6183 sayılı Kanun) uyarınca ödeme emri düzenlemiş, şirketin banka hesabına haciz uygulamış ve bloke edilen tutarın kendi hesabına aktarılmasını bankadan istemiştir. Şirket bu işlemlerin her birini ayrı ayrı dava etmiş, ilk derecede davaların tamamı reddedilmiştir.

Daire, aktarma işleminin dayanağı olan tahakkukun hukuka aykırılığının yargı kararıyla ortaya konulduğunu, bu durumda aktarma işleminin de hukuka uygun sayılamayacağını belirtmiştir. Olay elektronik haberleşme sektörüne özgüdür; ortaya koyduğu sorun ise her kamu alacağı bakımından geçerlidir. Tahakkuk, ödeme emri, haciz ve tahsilat birbirine bağlı fakat ayrı ayrı dava edilen işlemlerdir ve dayanak işleme ilişkin yargılama sürerken tahsilat tamamlanabilmektedir.

Yazıda sırasıyla ücretin hukuki çerçevesi, işlem zinciri ve yargılama süreci, Danıştay Başsavcısı ile Dairenin gerekçeleri, kanun yararına bozmanın sonuçları ve kararda incelenmeyen teminat mektubu sorunu ele alınmaktadır.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık niteliği taşımaz. Değerlendirme, Resmî Gazete'de yayımlanan karar metnine ve 24 Aralık 2026 itibarıyla yürürlükteki mevzuata dayanmaktadır. Olaya ilişkin bilgiler karar metninde aktarıldığı kadarıyla esas alınmıştır.

## 2. Geçiş Hakkı Ücretinin Hukuki Çerçevesi

5809 sayılı Elektronik Haberleşme Kanunu, işletmecilerin şebeke ve altyapı kurmak, bakım ve onarım yapmak gibi amaçlarla kamu ve özel mülkiyet alanlarının altından, üstünden ve üzerinden geçmesi için tanınan hakları geçiş hakkı olarak tanımlamaktadır (m.3, m.22). İşletmeci ile geçiş hakkı sağlayıcısı, ilgili mevzuata ve Bilgi Teknolojileri ve İletişim Kurumu düzenlemelerine aykırı olmamak kaydıyla geçiş hakkına ilişkin anlaşmaları serbestçe yapabilir (m.25).

Ücretin sınırı ikincil mevzuatta çizilmiştir. 27 Aralık 2012 tarihli ve 28510 sayılı Resmî Gazete'de yayımlanan Sabit ve Mobil Haberleşme Altyapısı veya Şebekelerinde Kullanılan Her Türlü Kablo ve Benzeri Gerecin Taşınmazlardan Geçirilmesine İlişkin Yönetmelik (Yönetmelik) uyarınca, gerçek kişiler ile özel hukuk tüzel kişilerine ait mülkiyet alanları dışında kalan yerlerde istenecek ücret, Yönetmelik'in ekindeki tarifede gösterilen üst sınırları aşamaz (m.9/1). Üst sınırlar her mali yılın başında Üretici Fiyatları Endeksi (ÜFE) oranında artırılır (m.9/2). Öğretide, geçiş hakkı sağlayan kamu idarelerinin tarifeyle bağdaşmayan bedel taleplerine dikkat çekilmiştir (Bak, 2018).

Belediyenin ücret alma yetkisi bakımından Danıştay Başsavcısının düşüncesinde, belediyelerin meclislerince düzenlenecek tarifelere göre ücret almasına ilişkin 2464 sayılı Belediye Gelirleri Kanunu'nun 97 nci maddesine yer verilmiştir. Aynı düşüncede, belediyelerin tasarrufundaki yerlerden ücretsiz geçiş hakkı sağlanacağına ilişkin bir kural bulunmadığı, bu nedenle ticari geçişlerin ücretlendirilmesinde hukuka aykırılık görülmediği belirtilmiştir. Tartışma bu nedenle ücretin alınıp alınamayacağına değil, nasıl hesaplandığına ilişkindir.

Kararda aktarıldığına göre süreç bir Sayıştay bulgusuyla başlamıştır. Denetimlerde telekomünikasyon altyapı ve şebekelerinden alınması gereken geçiş hakkı bedellerinin takip ve tahsilinin yapılmadığı saptanmış, Akçakale Belediye Meclisi 10 Aralık 2021 tarihli ve 99 sayılı kararıyla bir geçiş hakkı ve ücret tarifesi kabul etmiştir. Bulgunun niteliği, benzer tahakkukların başka belediyelerde de gündeme gelebileceğini göstermektedir.

## 3. İşlem Zinciri ve Yargılama Süreci

Belediye alacağını dört aşamada takip etmiş, şirket her aşamayı ayrı bir iptal davasına konu etmiştir.

| İşlem | Tarih ve yargılama | Danıştay |
| --- | --- | --- |
| Tahakkuk | 26.01.2023 tarihli ve 41 sayılı tahakkuk icmali. Şanlıurfa 2. İdare Mahkemesi, 29.12.2023, E.2023/390, K.2023/2206: ret. İstinaf reddi: 27.03.2025. | Bozma, 17.03.2026 |
| Ödeme emri | 14.06.2023 tarihli ödeme emri. Şanlıurfa 1. İdare Mahkemesi, 24.06.2024, E.2023/900, K.2024/1274: ret. İstinaf reddi: 27.03.2025. | Bozma, 14.05.2026 |
| Haciz bildirisi | 18.12.2023 tarihli ve 7205 sayılı haciz bildirisi. Şanlıurfa 2. İdare Mahkemesi, 25.04.2024, E.2023/1903, K.2024/696: ret. İstinaf reddi. | Kararda belirtilmemiştir |
| Aktarma talebi | Bankaya yazılan E-53229621-000-9567 sayılı yazı. Şanlıurfa 3. İdare Mahkemesi, 24.09.2025, E.2025/185, K.2025/1356: ret. İstinafta kesin ret: 26.02.2026, E.2025/2277, K.2026/869. | Kanun yararına bozma, 29.09.2026 |

Bankadan aktarım iki kez istenmiştir. 22 Ocak 2024 tarihli ilk talebe karşı açılan dava da reddedilmiştir (Şanlıurfa 3. İdare Mahkemesi, E.2024/115). Belediye, bu dosyada yürütmenin durdurulması isteminin reddedilmesi üzerine aktarımı ikinci kez istemiş; kanun yararına bozmaya konu dava bu ikinci işleme karşı açılmıştır.

Tarihler birlikte okunduğunda sürecin kritik noktası görülmektedir. Bölge İdare Mahkemesi aktarma işlemine ilişkin istinaf başvurusunu 26 Şubat 2026'da kesin olarak reddetmiştir. Daire, zincirin ilk halkası olan tahakkuka ilişkin istinaf kararını bundan on dokuz gün sonra, 17 Mart 2026 tarihli ve E.2026/177, K.2026/945 sayılı kararıyla bozmuştur. Ödeme emrine ilişkin bozma kararı 14 Mayıs 2026 tarihli ve E.2026/1465, K.2026/1829 sayılıdır. Başka bir anlatımla, tahsilata ilişkin yargılama, dayanak işleme ilişkin yargılamadan önce kesinleşmiştir.

## 4. Derece Mahkemelerinin Gerekçesi

Şanlıurfa 3. İdare Mahkemesi davayı şu gerekçelerle reddetmiştir.

- 6183 sayılı Kanun uyarınca ödeme emrinin tebliğine rağmen alacak ödenmezse haciz uygulanır ve haczedilen tutar alacaklı idarenin hesabına aktarılır.
- Tahakkuka, ödeme emrine ve haciz bildirisine karşı açılan davalar reddedilmiştir. Haciz işlemi hakkında yürütmenin durdurulması veya iptal kararı bulunmadığı sürece hacze karşı dava açılmış olması tahsile engel değildir.
- Alacağın kesinleşmediği veya vadesinin dolmadığı yönündeki iddialar ödeme emri aşamasında incelenebilecek iddialardır.
- Teminat mektubu para veya para yerine geçen bir evrak niteliğinde değildir; belediyenin teminat mektubu karşılığında tahsilden vazgeçme zorunluluğu yoktur.

Şirket, Dairenin 2022 yılına ait 2.295.759,45 TL tutarındaki saha dolabı tahakkukuna ilişkin 17 Mart 2025 tarihli ve E.2025/210, K.2025/1230 sayılı bozma kararını da dosyaya sunmuştur. Mahkeme, başka bir alacak kalemine ilişkin bu kararın görülmekte olan uyuşmazlıkta sonuç doğurmayacağı kanaatine varmıştır.

Bölge İdare Mahkemesi kararı usul ve hukuka uygun bulmuş, istinaf başvurusunu 2577 sayılı İdari Yargılama Usulü Kanunu'nun (İYUK) 45 inci maddesinin üçüncü fıkrası uyarınca kesin olarak reddetmiştir.

Bu gerekçe, kararların verildiği tarihteki dosya durumu bakımından kendi içinde tutarlıdır: dayanak işlemlere karşı açılan davalar reddedilmiş, yürütmenin durdurulması kararı verilmemiştir. Sorun, zincirin ilk halkasına ilişkin yargılamanın henüz sona ermemiş olmasından kaynaklanmaktadır.

## 5. Danıştay'ın Değerlendirmesi

### 5.1. Başvuru yolu

İYUK m.51 uyarınca idare ve vergi mahkemeleri ile bölge idare mahkemelerinin kesin olarak verdiği kararlar ile istinaf veya temyiz incelemesinden geçmeden kesinleşen kararlardan, niteliği bakımından yürürlükteki hukuka aykırı bir sonucu ifade edenler, ilgili bakanlıkların göstereceği lüzum üzerine veya kendiliğinden Danıştay Başsavcısı tarafından kanun yararına temyiz edilebilir. Olayda Başsavcılık, hem şirketin hem belediyenin dilekçeleri üzerine konuyu incelemiştir.

### 5.2. Başsavcının gerekçesi: kesinleşmemiş alacak

Başsavcı sonuca alacağın kesinleşmemiş olmasından hareketle varmıştır. Düşünceye göre 6183 sayılı Kanun uyarınca ödeme emri düzenlenebilmesi için alacağın miktar ve borçlu yönünden netleşmesi, tahakkuk aşamasından geçerek kesinleşmesi ve vadesinde ödenmemiş olması gerekir; kesinleşme süreci tamamlanmamış alacak için cebren tahsil yoluna gidilemez. Tahakkuka ve ödeme emrine ilişkin davalar Dairenin bozma kararları nedeniyle derdest olduğundan, alacak tahsil edilebilir nitelik kazanmamıştır.

### 5.3. Dairenin gerekçesi: dayanağın hukuka aykırılığı

Daire farklı bir yol izlemiş ve tahakkuka ilişkin 17 Mart 2026 tarihli kendi bozma kararını esas almıştır. O karardaki hesap şöyledir.

- Belediye tarifesinde 2021 yılı için metre başına 1,79 TL belirlenmiştir. Bu bedel 2022 için %79,89, 2023 için %97,72 oranındaki ÜFE artışlarıyla 6,39 TL'ye ulaşmıştır.
- Yönetmelik'e göre 2023 yılı üst sınırı, 2014 yılı birim fiyatı olan 0,75 TL'nin her yıl ÜFE oranında artırılmasıyla 6,82 TL olarak hesaplanmaktadır. Belediyenin esas aldığı 6,39 TL bu sınırın altındadır ve birim bedelin tespitinde hukuka aykırılık yoktur.
- Buna karşılık belediye birim bedeli önce 3 ile, ardından saha tespit raporundaki 65.610 metrelik kablo uzunluğuyla çarpmıştır. Yönetmelik'te bu yönde bir düzenleme bulunmadığı gibi, idare de hesabın neye dayandığını açıklamamıştır.

Kararda yer alan verilerle yapılan basit bir hesap, çarpanın etkisini göstermektedir. 6,39 TL ile 65.610 metrenin çarpımı 419.247,90 TL'dir; üst sınır olan 6,82 TL uygulansa dahi tutar 447.460,20 TL'yi geçmemektedir. Tahakkuk ettirilen 1.257.743,70 TL'nin üçte ikisi, yani 838.495,80 TL, dayanağı gösterilmeyen çarpandan kaynaklanmaktadır. Daire doğru tutarı kendisi belirlememiş, tahakkukun bu hâliyle hukuka uygun olmadığını saptamakla yetinmiştir.

Kanun yararına bozma kararındaki sonuç bu saptamaya dayanmaktadır. Aktarma işlemi 26 Ocak 2023 tarihli tahakkuka dayanılarak tesis edilmiştir. Dayanağın hukuka aykırılığı yargı kararıyla ortaya konulduğundan, aktarma işleminde hukuka uygunluk, istinaf başvurusunun reddine ilişkin Bölge İdare Mahkemesi kararında ise hukuki isabet bulunmamaktadır.

### 5.4. İki gerekçe arasındaki fark

Başsavcı ile Daire aynı sonuca varmış, ancak farklı gerekçelere dayanmıştır. Fark, kararın nasıl okunacağını belirlemektedir.

Başsavcının gerekçesi daha geniştir: dayanak işleme ilişkin dava derdest olduğu sürece alacağın cebren tahsil edilemeyeceği sonucuna götürür. Bu sonuç İYUK m.27/1 ile birlikte okunduğunda tartışmaya açıktır; anılan hükme göre Danıştayda veya idare mahkemelerinde dava açılması, dava edilen işlemin yürütülmesini durdurmaz. Daire bu gerekçeyi benimsememiş, somut olayda tahakkukun hukuka aykırılığının yargı kararıyla saptanmış olmasına dayanmıştır.

Karar bu nedenle "dava sürerken haciz uygulanamaz" biçiminde okunmamalıdır. Kararın ortaya koyduğu, dayanak işlemin hukuka aykırılığı saptandığında ona bağlı tahsil işlemlerinin de ayakta kalamayacağıdır. Yaklaşım, Danıştay Vergi Dava Daireleri Kurulunun 7 Haziran 2023 tarihli ve E.2022/52, K.2023/655 sayılı kararındaki ilkeyle aynı doğrultudadır: idari işlemin sebep unsuru sonradan ortadan kalkarsa işlem dayanaktan yoksun kalır ve hukuka uygunluk denetimi işlemin tesis edildiği tarihteki durumla sınırlı tutulamaz.

Zamanlama da bu okumayı desteklemektedir. Bölge İdare Mahkemesi kararını verdiğinde tahakkuka ilişkin ret kararı henüz bozulmamıştı. Daire buna rağmen istinaf kararını isabetsiz bulmuştur. Zincirin son halkasına ilişkin kararın hukuka uygunluğu, ilk halkanın sonradan belli olan akıbetine göre değerlendirilmiştir.

## 6. Kanun Yararına Bozmanın Sonuçları

Kanun yararına bozma, kesinleşmiş kararın hukuki sonuçlarını ortadan kaldırmaz (İYUK m.51/2). Dairenin hüküm fıkrası da bozmanın "hükmün hukuki sonuçlarına etkili olmamak üzere" yapıldığını belirtmektedir. Aktarma işlemine karşı açılan davanın reddi kesin hüküm olarak varlığını sürdürmekte, şirket bu karara dayanarak haczedilen tutarın iadesini isteyememektedir. Kararın işlevi, Resmî Gazete'de yayımlanarak (m.51/3) aynı hukuki sorunun sonraki uyuşmazlıklarda doğru çözülmesini sağlamaktır.

Şirket bakımından sonucu belirleyecek olan, bozma üzerine yeniden Bölge İdare Mahkemesinin önüne gelen tahakkuk ve ödeme emri davalarıdır. Bu davalar iptalle sonuçlanırsa idare, kararın gereklerine göre en geç otuz gün içinde işlem tesis etmek zorundadır (İYUK m.28/1). İptal kararı işlemi tesis edildiği tarihten itibaren ortadan kaldırdığından, iptal edilen tahakkuka dayanılarak tahsil edilmiş tutarın iadesi de kararın gerekleri arasındadır.

Bu noktada Anayasa Mahkemesinin 10 Temmuz 2013 tarihli ve E.2012/107, K.2013/90 sayılı kararı hatırlanmalıdır. İYUK m.28/1'de yer alan ve haciz veya ihtiyati haciz uygulamalarıyla ilgili davalarda verilen kararların ancak kesinleştikten sonra uygulanmasını öngören cümle bu kararla iptal edilmiştir. Hacze ilişkin iptal ve yürütmenin durdurulması kararları da diğer kararlar gibi kesinleşme beklenmeksizin uygulanır.

Kesinleşen ret kararı bakımından akla gelebilecek yol yargılamanın yenilenmesidir. İYUK m.53/1 (c) bendi, karara esas alınan bir ilam hükmünün kesinleşen bir mahkeme kararıyla bozularak ortadan kalkmasını yenileme sebebi saymaktadır; süre, sebebin istemde bulunan yönünden gerçekleştiği tarihi izleyen günden başlamak üzere altmış gündür (m.53/3). Aktarma davasındaki ret kararı, tahakkuka ve ödeme emrine ilişkin ret kararlarına dayanmıştır. Bu kararların akıbetine göre anılan bendin koşullarının oluşup oluşmadığı ayrıca değerlendirilmesi gereken bir sorudur; Daire kararında bu konu ele alınmamıştır.

## 7. Kararda İncelenmeyen Soru: Teminat Mektubu

İlk derece mahkemesi, teminat mektubunun para veya para yerine geçen bir evrak niteliğinde olmadığını, bu nedenle belediyenin teminat mektubu karşılığında tahsilden vazgeçmek zorunda bulunmadığını belirtmiştir. Daire bu konuyu incelememiştir. İfade Danıştay'ın görüşü olarak aktarılamaz; konu açık kalmıştır.

Soru iki ayrı düzlemde ele alınmalıdır.

Birincisi mektubun niteliğidir. 6183 sayılı Kanun m.10, teminat olarak kabul edilecek değerleri saymaktadır. İlk sırada para, ikinci sırada bankalar tarafından verilen süresiz ve şartsız teminat mektupları ile sigorta şirketlerinin süresiz ve şartsız kefalet senetleri yer almaktadır (7417 sayılı Kanun'la değişik bent). Kanun'un kendi sisteminde teminat mektubu paradan hemen sonra gelen güvencedir. Mahkemenin mektubun niteliğine ilişkin ifadesi bu hükümle birlikte okunduğunda tartışmaya açıktır.

İkincisi idarenin yükümlülüğüdür. Kanun, teminatın hacze etkisini belirli hâllerle sınırlı olarak düzenlemiştir. Borçlu teminat gösterdiğinde ihtiyati haciz kaldırılır (m.16). Tecilde alacak kural olarak teminat karşılığında ertelenir (m.48). Kesin haczin teminat karşılığında kaldırılmasını idare bakımından zorunlu kılan genel bir hüküm ise Kanun'da yer almamaktadır. 2018'de eklenen m.74/A yalnızca Hazine ve Maliye Bakanlığına bağlı tahsil dairelerince haczedilen menkul ve gayrimenkul mallara ilişkindir ve ödeme koşuluna bağlıdır. Bu çerçevede mahkemenin vardığı sonuç, gerekçesindeki niteleme tartışmalı olsa da, Kanun'un sistemiyle bağdaştırılabilir.

Uygulama bakımından çıkan sonuç, teminat mektubunun asıl işlevini idare önünde değil mahkeme önünde göreceğidir. Yürütmenin durdurulması kararları teminat karşılığında verilir; durumun gereklerine göre teminat aranmayabilir (İYUK m.27/6). Bloke edilen tutarın aktarılmasının durdurulması istenirken teminat mektubu sunulmasının önerilmesi, kamu alacağının güvencesiz kalacağı yönündeki kaygıyı karşılar ve parayı hesapta tutmanın gerekçesini güçlendirir. Teminat mektubu [tecil ve taksitlendirme](blog:kamu-borclarinin-tecili-ve-taksitlendirilmesi-6183-m48) başvurusunda da kullanılabilir; ancak tecil ayrı koşullara bağlı ve idarenin takdirinde olan bir imkândır.

## 8. Uygulamaya Etkiler

Borçlu şirketler bakımından karardan şu sonuçlar çıkarılabilir.

- Her işlem ayrı dava konusudur. Tahakkuk, ödeme emri, haciz ve aktarma talebi ayrı ayrı dava edilmiş, davalar farklı mahkemelerde görülmüştür. Ödeme emrine karşı dava süresi tebliğden itibaren on beş gündür ve bu aşamada ileri sürülebilecek itirazlar sınırlıdır: böyle bir borcun bulunmadığı, borcun kısmen ödendiği veya zamanaşımına uğradığı (6183 sayılı Kanun m.58). Tahakkuka yönelik esaslı itirazların yeri tahakkuk davasıdır.
- Dava açılması tahsili durdurmaz. Vergi mahkemelerinde tarhiyata karşı açılan davalar tahsil işlemlerini kendiliğinden durdurur (İYUK m.27/4). İdare mahkemesinin görevine giren belediye ücretlerinde bu kural işlemez; yürütmenin durdurulması ayrıca istenmelidir (m.27/1, m.27/2). İstem reddedilirse, davanın reddine ilişkin karara karşı istinaf veya temyiz yoluna başvurulurken yeniden ileri sürülebilir (m.52/1).
- Tahakkuk hesabının her unsuru denetlenmelidir. Olayda birim fiyat üst sınırın altındadır ve birim bedelin tespitinde hukuka aykırılık görülmemiştir. Tahakkuk, dayanağı gösterilmeyen tek bir çarpan nedeniyle hukuka aykırı bulunmuştur. Birim fiyat, endeks, ölçüm ve çarpanların her birinin mevzuattaki karşılığı ayrı ayrı sorulmalıdır.
- Kanun yararına bozma kararı emsal olarak ileri sürülebilir, ancak kesinleşmiş hükmü değiştirmez. Koruma, karar kesinleşmeden önce sağlanmalıdır.
- Yürütmenin durdurulması kararı alındığında, kararın hesabın bulunduğu bankaya da gecikmeksizin ulaştırılması uygulamada önem taşır.

Alacaklı idareler bakımından da iki sonuç vardır.

- Birim bedelin üst sınırın altında kalması tahakkuku tek başına hukuka uygun kılmaz. Hesapta kullanılan her çarpanın dayanağı gösterilebilmelidir.
- Dayanak işleme ilişkin dava kanun yolunda iken tahsilatın tamamlanması, davanın idare aleyhine sonuçlanması hâlinde iade yükümlülüğü doğurur.

## 9. Sonuç

Daire, hukuka aykırı bir tahakkuka dayanan aktarma işleminin hukuka uygun sayılamayacağını saptamış, aksi yöndeki kesin istinaf kararını kanun yararına bozmuştur. Gerekçe alacağın kesinleşmemiş olmasına değil, dayanak işlemin hukuka aykırılığının yargı kararıyla ortaya konulmuş olmasına dayanmaktadır.

Kararın gösterdiği asıl güçlük zamanlamadır. Tahsilata ilişkin yargılama, tahakkuka ilişkin yargılamadan önce kesinleşmiş; tahakkukun hukuka aykırılığı saptandığında idarenin tahsilatı tamamlamasının önünde yargısal bir engel kalmamıştı. Kanun yararına bozma bu sonucu geri almamaktadır. Benzer durumdaki borçlu için belirleyici olan, tahakkuk davasının sonucu ve bu sonuç alınana kadar yürütmenin durdurulmasının sağlanıp sağlanamadığıdır. Teminat mektubunun bu süreçteki yeri ise Danıştay'ın önüne gelmeyi bekleyen bir sorudur.

## Kaynakça

- Danıştay Onüçüncü Dairesi, 29.09.2026 tarihli ve E.2026/4229, K.2026/2907 sayılı Karar, Resmî Gazete 24.12.2026, Sayı: 33470.
- Danıştay Onüçüncü Dairesi, 17.03.2026 tarihli ve E.2026/177, K.2026/945 sayılı Karar; 14.05.2026 tarihli ve E.2026/1465, K.2026/1829 sayılı Karar; 17.03.2025 tarihli ve E.2025/210, K.2025/1230 sayılı Karar (anılan Resmî Gazete'de yayımlanan kararda aktarıldığı biçimiyle).
- Danıştay Vergi Dava Daireleri Kurulu, 07.06.2023 tarihli ve E.2022/52, K.2023/655 sayılı Karar.
- Anayasa Mahkemesi, 10.07.2013 tarihli ve E.2012/107, K.2013/90 sayılı Karar, Resmî Gazete 22.11.2013, Sayı: 28829.
- 2577 sayılı İdari Yargılama Usulü Kanunu m.27, m.28, m.45, m.51, m.52 ve m.53.
- 6183 sayılı Amme Alacaklarının Tahsil Usulü Hakkında Kanun m.10, m.16, m.48, m.55, m.58, m.74/A ve m.79.
- 5809 sayılı Elektronik Haberleşme Kanunu m.3, m.22, m.23 ve m.25.
- 2464 sayılı Belediye Gelirleri Kanunu m.97.
- Sabit ve Mobil Haberleşme Altyapısı veya Şebekelerinde Kullanılan Her Türlü Kablo ve Benzeri Gerecin Taşınmazlardan Geçirilmesine İlişkin Yönetmelik, Resmî Gazete 27.12.2012, Sayı: 28510.
- Bak, B. (2018). "Özel Bir Zorunlu Mecra Geçirme İrtifakı Olarak Elektronik Haberleşme Hukukunda Geçiş Hakkı", Ankara Üniversitesi Hukuk Fakültesi Dergisi, 67(4), 657-695.`,
  },
  {
    slug: "anayasa-mahkemesinin-kripto-varlik-karari-spk-duzenleme-ve-erisim-engeli-yetkileri",
    date: "2026-12-18",
    category: "sermaye-piyasasi",
    lang: "tr",
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Anayasa Mahkemesi (Mahkeme), 26 Mart 2026 tarihli ve E.2024/150, K.2026/65 sayılı kararıyla, 6362 sayılı Sermaye Piyasası Kanunu'na (Kanun) 2024 yılında eklenen kripto varlık rejiminin bir bölümünü iptal etmiştir. Karar 17 Aralık 2026 tarihli ve 33463 sayılı Resmî Gazete'de yayımlanmıştır. İptal hükümleri dokuz ay sonra, 17 Eylül 2027 tarihinde yürürlüğe girecektir.

İptal iki kümede toplanmaktadır. Birincisi, Sermaye Piyasası Kurulu'na (Kurul) kripto varlık hizmet sağlayıcıların (KVHS) kuruluşu, sermayesi, belirli pay devirlerindeki oy hakları ve müşteri sözleşmeleri konusunda tanınan düzenleme yetkileridir. İkincisi, Kurulun yargı kararı olmaksızın internet içeriğinin çıkarılmasına ve erişimin engellenmesine karar verebilmesidir. Bu ikinci küme kripto varlıklarla sınırlı değildir; izinsiz sermaye piyasası faaliyetlerini, izinsiz kitle fonlamasını, yurt dışından sunulan kaldıraçlı işlemleri ve piyasa dolandırıcılığı incelemelerini de kapsar.

Mahkeme kripto varlık piyasasının izne ve denetime bağlanmasına dokunmamıştır. Anayasa'ya aykırı bulunan, Kurula bırakılan yetkinin çerçevesinin Kanun'da çizilmemiş olmasıdır. Karar bu nedenle bir serbestleşme getirmemekte, yasa koyucuya dokuz ay içinde yerine getirilmesi gereken bir ödev yüklemektedir. Yazı sırasıyla iptal edilen hükümleri ve gerekçelerini, karşıoyları, ayakta kalan hükümleri ve geçiş dönemini ele almaktadır.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık veya yatırım tavsiyesi niteliği taşımaz. Değerlendirme, Resmî Gazete'de yayımlanan karar metnine ve 18 Aralık 2026 itibarıyla yürürlükteki mevzuata dayanmaktadır.

## 2. Dava Konusu Düzenleme

26 Haziran 2024 tarihli ve 7518 sayılı Kanun, 2 Temmuz 2024 tarihli ve 32590 sayılı Resmî Gazete'de yayımlanmış ve kripto varlıkları ilk kez sermaye piyasası mevzuatının içine almıştır. Kanun'a eklenen 35/B ve 35/C maddeleri, KVHS'lerin kuruluşunu ve faaliyete başlamasını Kurul iznine bağlamış, ayrıntıların belirlenmesini büyük ölçüde Kurula bırakmıştır. m.99/A izinsiz kripto varlık hizmet sağlayıcılığına karşı tedbirleri; m.99/B, m.110/A ve m.110/B ise KVHS'lerin ve mensuplarının hukuki ve cezai sorumluluğunu düzenlemiştir.

Aynı Kanun erişim engeli usulünü de yeniden kurmuştur. İzinsiz sermaye piyasası faaliyetlerine ilişkin m.99 değiştirilmiş; piyasa bozucu eylemler, bilgi suistimali ve piyasa dolandırıcılığı incelemelerine ilişkin m.101'e yeni bir fıkra eklenmiştir. Böylece içeriğin çıkarılması ve erişimin engellenmesi kararını doğrudan Kurulun vermesi sağlanmıştır.

Kurul bu yetkilere dayanarak 13 Mart 2025 tarihli ve 32840 sayılı Resmî Gazete'de iki tebliğ yayımlamıştır: III-35/B.1 sayılı Kripto Varlık Hizmet Sağlayıcıların Kuruluş ve Faaliyet Esasları Hakkında Tebliğ ile III-35/B.2 sayılı Kripto Varlık Hizmet Sağlayıcıların Çalışma Usul ve Esasları ile Sermaye Yeterliliği Hakkında Tebliğ. Piyasanın bugünkü işleyişi fiilen bu iki metne dayanmaktadır.

İptal davasını 126 milletvekili açmıştır. Mahkeme taleplerin bir kısmını kabul etmiş, bir kısmını reddetmiş, yürürlüğün durdurulması taleplerinin ise tamamını reddetmiştir.

## 3. Düzenleme Yetkisine İlişkin İptaller

### 3.1. Kuruluş ve sermaye (m.35/B/1)

Kanun'un 35/B maddesinin birinci fıkrasının ikinci cümlesi; KVHS'lerin kuruluşuna, ortaklarına, yöneticilerine, personeline, sermayelerine ve sermaye yeterliliğine, yükümlülüklerine, bilgi sistemlerine, pay devirlerine, faaliyetlerine ve faaliyetlerinin durdurulmasına ilişkin esasların Kurulca belirleneceğini öngörmektedir. Mahkeme bu cümleden yalnızca "kuruluşlarına ve" ile "sermayelerine ve sermaye yeterliliğine" ibarelerini iptal etmiştir.

Gerekçe, Anayasa'nın 7 nci maddesindeki yasama yetkisinin devredilmezliği ilkesidir. Mahkemeye göre idareye düzenleme yetkisi verilebilir; ancak kanunun temel ilkeleri koymuş ve çerçeveyi çizmiş olması gerekir. Kuruluş ve sermaye bakımından Kanun ne bir ölçüt içermekte ne de başka bir kanuna atıf yapmaktadır. Bu durumda Kurulun belirlemesi, bir kanunun uygulanması olmaktan çıkar ve asli düzenleme niteliği kazanır.

Cümlenin geri kalanı oybirliğiyle Anayasa'ya uygun bulunmuştur. Ortaklar, yöneticiler, personel, bilgi sistemleri ve pay devirleri bakımından Kanun çerçeveyi kendisi çizmiş, Kurula teknik ve türev nitelikte bir alan bırakmıştır. Ayrım öğreticidir: aynı cümlede, aynı kalıpla verilen yetkilerin bir kısmı ayakta kalmış, bir kısmı düşmüştür. Belirleyici olan "Kurulca belirlenir" ifadesi değildir; Kanun'un o konuda başka ne söylediğidir. Nitekim KVHS'lerin anonim ortaklık biçiminde kurulması ve paylarının tamamının nama yazılı olması gibi kuruluş şartları Kanun'da değil, III-35/B.1 sayılı Tebliğ'in 5 inci maddesinde yer almaktadır.

Üye Hakyemez sonuca katılmış, ancak aykırılığı Anayasa'nın 7 nci maddesinde değil 13 üncü, 35 inci ve 48 inci maddelerinde görmüştür: ona göre sorun yetki devri değil, temel hak sınırlamasının esaslarının kanunda yer almamasıdır. Üye Çınar iptale karşı oy kullanmıştır. İki gerekçe arasındaki fark kuramsal görünse de sonuç doğurur. Yasama yetkisinin devredilmezliği gerekçesi, herhangi bir temel hakka dokunmasa dahi çerçevesiz her yetkilendirmeyi kapsar; temel hak gerekçesi ise denetimi bir hak sınırlamasının varlığına bağlar.

### 3.2. Devri zorunlu paylarda oy hakkı (m.35/B/3 (d))

Kanun, sermayenin veya oy haklarının doğrudan ya da dolaylı olarak yüzde on veya daha fazlasını temsil eden paylara ya da imtiyazlı paylara sahip ortakların, mali güce ilişkin olan dışındaki nitelikleri sonradan kaybetmesi hâlinde paylarını altı ay içinde devretmesini zorunlu kılmaktadır. Bendin ikinci cümlesi, bu süre içinde anılan paylara ait oy haklarının kimlerce ve nasıl kullanılacağının Kurulca belirleneceğini öngörüyordu.

Mahkeme, Kanun'da bu konuda hiçbir ölçüt bulunmadığını saptamıştır. Mülkiyet hakkına yönelik sınırlama kanunilik şartını karşılamadığından cümle Anayasa'nın 13 üncü ve 35 inci maddeleri yönünden iptal edilmiştir. Devir yükümlülüğünün kendisi yürürlüktedir.

### 3.3. Müşteri sözleşmeleri (m.35/C/1)

İptal edilen üçüncü yetki, KVHS ile müşterisi arasındaki sözleşmelere ilişkindir. m.35/C/1'in ikinci cümlesi; sözleşmelerin düzenlenmesi, kapsamı, değiştirilmesi, ücret ve masraflar, sona erme, fesih ve asgari içerik konularını Kurulun belirlemesine bırakıyordu. Mahkeme bunu sözleşme özgürlüğüne (Anayasa m.48) yönelik bir sınırlama olarak nitelemiş, Kanun'da objektif bir ölçüt bulunmadığı için Anayasa'nın 13 üncü maddesindeki kanunilik şartının karşılanmadığına hükmetmiştir. Aynı fıkranın, sağlayıcının müşterisine karşı sorumluluğunu kaldıran veya sınırlayan sözleşme şartlarını geçersiz sayan hükmü yürürlüktedir.

Karşıoy kullanan Güleç ve Çınar'a göre Kurulun tip sözleşme kuralları koyması zayıf tarafı koruyan bir araçtır; sözleşme özgürlüğünü daraltmaz, işler kılar. Çoğunluk ile azınlık yatırımcının korunması gerektiği noktasında ayrışmamaktadır. Ayrışma, korumanın esaslarını kimin koyacağı noktasındadır.

## 4. Erişim Engeli Yetkisine İlişkin İptaller

Kararın etki alanı en geniş bölümü budur. 7518 sayılı Kanun, sayılan hâllerde internet üzerinden yapılan yayınlar bakımından içeriğin çıkarılmasına ve/veya erişimin engellenmesine Kurulun kendisinin karar vermesini ve kararın uygulanmak üzere Erişim Sağlayıcıları Birliği'ne gönderilmesini öngörmüştür. Önceki düzende, örneğin m.99/4 bakımından, Kurul yalnızca başvuruda bulunuyor, erişimi Bilgi Teknolojileri ve İletişim Kurumu engelliyordu.

Mahkeme bu yetkiyi kuran dört hükmü iptal etmiştir:

| Hüküm | Konu | Aykırı bulunan Anayasa maddeleri |
| --- | --- | --- |
| m.99/3, birinci cümle | İzinsiz sermaye piyasası faaliyeti | 13, 36, 38, 48 |
| m.99/4, ilgili ibare | İzinsiz kitle fonlaması ve Türkiye'de yerleşik kişilere yönelik yurt dışında kaldıraçlı işlem | 13, 36, 38, 48 |
| m.99/A/3, birinci cümle | Kripto varlıklara ilişkin aykırı ilan ve reklam, izinsiz danışmanlık ve portföy yöneticiliği, izinsiz hizmet sağlayıcılığı | 13, 36, 38, 48 |
| m.101/3, birinci cümle | Piyasa bozucu eylem, bilgi suistimali ve piyasa dolandırıcılığı incelemeleri | 13, 48 |

Bu hükümlerin devamındaki cümleler, uygulanma imkânı kalmadığından 6216 sayılı Kanun'un 43 üncü maddesinin dördüncü fıkrası uyarınca iptal edilmiştir.

Gerekçe iki adımlıdır. Mahkeme önce tedbirin idari nitelikte olduğunu ve kendi başına bir suç isnadı sayılmayacağını kabul etmiştir. Buna karşın tedbir; bir ceza soruşturması, kovuşturması veya mahkûmiyet aranmaksızın yalnızca Kurulun tespitine dayanmakta ve geçici değil nihai sonuç doğurmaktadır. Suç oluşturan bir fiilin işlendiği kabulüne dayanan böyle bir tedbirin yargı kararı olmadan uygulanması masumiyet karinesiyle bağdaşmamaktadır.

İkinci adım ölçülülüktür. Hükümler sitenin tamamına erişimin engellenmesine imkân tanımakta, daha hafif araçlar arasında bir kademelendirme öngörmemekte ve muhataba karar öncesinde söz hakkı vermemektedir. m.99/4 bakımından tedbirin Kurulun yalnızca bilgi edinmesi üzerine uygulanabilmesi, m.101/3 bakımından ise yetkinin hangi hâllerde kullanılacağına ilişkin bir ölçütün Kanun'da yer almaması ayrıca vurgulanmıştır.

Beş üye (Fidan, Güleç, İnce, Akçil ve Çınar) bu iptallere katılmamıştır. Karşıoya göre Kurul içerik çıkarma ile erişim engeli arasında somut olaya göre seçim yapabilmekte, kararlar idari yargı denetimine tabi bulunmakta ve rejim 5651 sayılı Kanun'daki genel usulden ayrılmaktadır. Üye Bağcı m.99/3'ün iptaline farklı gerekçeyle katılmıştır.

Çoğunluk gerekçesi, yeni düzenlemede aranacak asgari güvenceleri de göstermektedir: yargısal denetimin tedbirden önceye veya hemen sonrasına alınması, kademeli tedbir ve muhataba savunma imkânı.

## 5. Anayasa'ya Uygun Bulunan Hükümler

Sorumluluk rejimi aynen korunmuştur. m.99/B/3 ve m.99/B/4'ün ikinci cümlelerinde, m.110/A/1'de ve m.110/B/1'in birinci cümlesinde geçen "mensupları" ibarelerine yönelik iptal talepleri oybirliğiyle reddedilmiştir. Bu hükümler sırasıyla KVHS'nin karşılayamadığı zararlardan mensupların kusurları oranında sorumluluğunu, KVHS'lerde zimmet suçunu ve zimmet sayılan işlemleri yapanların şahsen iflasına karar verilebilmesini düzenlemektedir.

Yöneticiler ve çalışanlar bakımından sonuç açıktır: iptal kararı kişisel sorumluluk riskini azaltmamıştır. Kurul izni alma zorunluluğu da yürürlüktedir.

## 6. İptal Hükümlerinin Yürürlüğü ve Geçiş Dönemi

Mahkeme, iptal hükümlerinin kararın Resmî Gazete'de yayımlanmasından dokuz ay sonra yürürlüğe girmesine oybirliğiyle karar vermiştir (Anayasa m.153/3; 6216 sayılı Kanun m.66/3). Gerekçe, derhâl yürürlüğün doğuracağı hukuki boşluğun kamu yararını ihlal edecek nitelikte görülmesidir. Buna göre:

- 17 Eylül 2027 tarihine kadar iptal edilen hükümler yürürlüktedir. Kurulun erişim engeli yetkisi sürmekte, III-35/B.1 ve III-35/B.2 sayılı Tebliğler uygulanmaktadır.
- İptal kararları geriye yürümez (Anayasa m.153/5). Verilmiş izinler ve tesis edilmiş işlemler karar nedeniyle kendiliğinden geçersiz hâle gelmez.
- Yürürlüğün durdurulması talepleri reddedildiğinden hükümlerin geçiş dönemindeki uygulanması bakımından bir askı hâli yoktur.

Asıl soru 17 Eylül 2027 sonrasına ilişkindir. Yasa koyucu bu tarihe kadar düzenleme yapmazsa iki sonuç doğar.

Birincisi, Tebliğlerin kuruluş, sermaye ve müşteri sözleşmelerine ilişkin hükümleri kanuni dayanağını yitirir ve idari yargıda tartışmaya açık hâle gelir.

İkincisi, erişim engeli bakımından iptal, m.99'un 7518 sayılı Kanun'dan önceki metnini kendiliğinden geri getirmez. Boşluk bu nedenle yalnızca kripto varlıkları değil, izinsiz sermaye piyasası faaliyetlerine karşı internet üzerinden uygulanan tedbirlerin tamamını etkiler. Dokuz aylık sürenin gerekçesi de buradadır.

## 7. Uygulamaya Etkiler ve İzlenmesi Gereken Hususlar

- KVHS'ler. Bugün için yükümlülüklerde değişiklik yoktur; izin, sermaye yeterliliği ve raporlama kuralları aynen uygulanır. Belirsizlik 2027'nin ikinci yarısına ilişkindir: kuruluş ve sermaye şartları kanunla yeniden belirlenirse Tebliğlerdeki eşiklerden farklılaşabilir. Sermaye ve ortaklık yapısı planlamasında bu ihtimalin hesaba katılması gerekir.
- Pay sahipleri. Niteliklerini sonradan kaybeden ortak bakımından altı aylık devir süresi işlemeye devam eder. Bu sürede oy haklarının kullanımına ilişkin Kurul belirlemeleri geçiş dönemi sonuna kadar geçerlidir.
- Müşteri sözleşmeleri. Mevcut sözleşmeler geçerliliğini korur. Kurulun asgari içerik ve ücret kuralları 17 Eylül 2027'ye kadar bağlayıcıdır. Sonrasında kanuni bir düzenleme gelmezse sözleşme içeriğinin denetimi genel hükümlere, özellikle genel işlem koşullarına ve tüketici mevzuatına kalır.
- Erişim engeli muhatapları. Geçiş döneminde Kurul kararlarına karşı başvurulacak yol idari yargıdır. Mahkemenin ölçülülük değerlendirmesi, somut işlemin hukuka uygunluğu tartışılırken ileri sürülebilecek bir ölçüt sunar.
- Yasama süreci. İzlenmesi gereken, Türkiye Büyük Millet Meclisi'ne sunulacak değişiklik teklifinin zamanlaması ve içeriğidir: kuruluş ve sermaye şartlarının kanun metnine ne ölçüde taşınacağı ve erişim engeline hangi yargısal güvencenin ekleneceği.

Kararın önemi kripto varlık piyasasını aşmaktadır. Düzenleyici kurumlara "esaslar Kurulca belirlenir" kalıbıyla yetki veren hükümler mevzuatta yaygındır. Mahkemenin m.35/B/1 içinde yaptığı ayrım, bu kalıbın tek başına aykırılık doğurmadığını, ancak kanunun konuya ilişkin hiçbir ölçüt içermediği durumda yetkinin ayakta kalamayacağını göstermektedir.

## 8. Sonuç

Mahkeme kripto varlık rejiminin omurgasını korumuştur: izin zorunluluğu, Kurulun denetim yetkisi ve mensupların sorumluluğu yürürlüktedir. İptal edilen, kuruluş ve sermaye şartlarının, devri zorunlu paylardaki oy haklarının ve müşteri sözleşmelerinin esaslarını kanuni ölçüt olmaksızın Kurula bırakan hükümler ile yargı kararı aranmayan erişim engeli yetkisidir.

Belirleyici tarih 17 Eylül 2027'dir. Bu tarihe kadar mevcut düzen değişmeden işleyecek, sonrası ise yasa koyucunun yapacağı düzenlemeye bağlı olacaktır.

## Kaynakça

- Anayasa Mahkemesi, 26.03.2026 tarihli ve E.2024/150, K.2026/65 sayılı Karar, Resmî Gazete 17.12.2026, Sayı: 33463.
- 6362 sayılı Sermaye Piyasası Kanunu m.35/B, m.35/C, m.99, m.99/A, m.99/B, m.101, m.110/A ve m.110/B.
- 7518 sayılı Sermaye Piyasası Kanununda Değişiklik Yapılmasına Dair Kanun, Resmî Gazete 02.07.2024, Sayı: 32590.
- Türkiye Cumhuriyeti Anayasası m.7, m.13, m.35, m.36, m.38, m.48 ve m.153.
- 6216 sayılı Anayasa Mahkemesinin Kuruluşu ve Yargılama Usulleri Hakkında Kanun m.43/4 ve m.66/3.
- Sermaye Piyasası Kurulu, III-35/B.1 sayılı Kripto Varlık Hizmet Sağlayıcıların Kuruluş ve Faaliyet Esasları Hakkında Tebliğ ve III-35/B.2 sayılı Kripto Varlık Hizmet Sağlayıcıların Çalışma Usul ve Esasları ile Sermaye Yeterliliği Hakkında Tebliğ, Resmî Gazete 13.03.2025, Sayı: 32840.
- 5651 sayılı İnternet Ortamında Yapılan Yayınların Düzenlenmesi ve Bu Yayınlar Yoluyla İşlenen Suçlarla Mücadele Edilmesi Hakkında Kanun.`,
  },
  {
    slug: "bankacilik-ve-finans-hukuku-2026-yillik-bulten",
    featured: true,
    date: "2026-12-10",
    category: "bankacilik",
    lang: "tr",
    download: { href: "/bulten/knz-legal-bankacilik-ve-finans-hukuku-2026.pdf", pages: 34, size: "4,8 MB" },
    related: ["fon-krizi-ve-7596-sayili-kanun", "golden-global-yatirim-bankasi-faaliyet-izninin-kaldirilmasi", "adil-katilim-bankasinin-tmsfye-devri-5411-m71"],
    body: `## 1. Bültenin kapsamı

Bülten, 2026 yılında bankacılık ve finans hukukunu doğrudan etkileyen on başlığı ele almakta ve her biri için 2027'de izlenmesi gereken tarihleri ortaya koymaktadır. Yılın bütün mevzuat değişiklikleri sıralanmamış; kredi kullanan, teminat veren, ihracat yapan ve sermaye piyasasında yatırımı bulunan şirketler ile bu alanda çalışan hukukçular bakımından sonuç doğuran gelişmeler seçilmiştir.

Her bölümde olayın özeti, uygulamadaki anlamı ve 2027'de izlenecek hususlar yer almakta; bunlara sayısal veriler, örnek sözleşme maddeleri ve müvekkil kontrol listeleri eşlik etmektedir. Bülten 34 sayfadır ve başında İngilizce bir yönetici özeti bulunmaktadır.

> Bülten genel bilgilendirme amacıyla hazırlanmıştır ve hukuki danışmanlık niteliği taşımaz. 10 Aralık 2026 tarihi itibarıyla yayımlanmış metinler esas alınmıştır; 2027'ye ilişkin beklentiler yayımlanmış takvim ve programlara dayanan senaryolardır.

## 2. On başlık

### Fon krizi ve 7596 sayılı Kanun

Sermaye Piyasası Kurulu 17 Eylül 2026'da yedi portföy yönetim şirketine ait 131 yatırım fonunun tasfiyesine karar vermiş, 7596 sayılı Kanun yalnızca bu fonlar için özel bir tasfiye ve geri kazanım rejimi kurmuştur. Ödemeler pay sayısına göre değil, endekslenen net yatırım tutarına göre hesaplanmaktadır. Kanun [ayrı bir yazıda](blog:fon-krizi-ve-7596-sayili-kanun) incelenmiştir.

### Sınırda karbon düzenlemesi

Avrupa Birliği'nin Sınırda Karbon Düzenleme Mekanizması 1 Ocak 2026'da uygulama dönemine geçmiştir. Sertifika satışı 1 Şubat 2027'de başlayacak, ilk yıllık beyan 30 Eylül 2027'ye kadar verilecektir. Hukuki yükümlülük ithalatçıda olmakla birlikte ekonomik yük sözleşme yoluyla ihracatçıya dönebilmektedir.

### Bankacılık düzenlemeleri

Kredi arzı 2026'da büyüme sınırları ve sermaye kurallarıyla yönlendirilmiştir. Kalkınma ve yatırım bankalarında tek borçluya kullandırılabilecek kredi ana sermayenin yüzde 30'uyla sınırlanmış, mevcut aşımların giderilmesi için 1 Nisan 2027'ye kadar süre tanınmıştır. [Kredi büyüme sınırlarına ilişkin değerlendirme](blog:tcmb-kredi-buyume-sinirlari-2026-49) bu sitede yayımlanmıştır.

### İcra hukuku ve yargı paketleri

7589 sayılı Kanun, İcra ve İflas Kanunu'nun 114. maddesini değiştirmiştir. İhale bedelini süresinde yatırmayan alıcıya teklif ettiği bedelin yüzde beşi oranında idari para cezası verilecek; tamamı mirasla edinilmiş taşınmazlarda ortaklığın giderilmesi satışının ilk artırması yalnızca malik mirasçılar arasında yapılacaktır.

### Teminat mektupları ve kredi sözleşmeleri

Yargıtay'ın 2026 tarihli iki kararı, kefilin sorumluluğunun kapsamını sözleşme metninin belirlediğini göstermiştir. Kefilin tazmin edilmemiş teminat mektubu bedelini depo etme yükümlülüğü ancak açık bir sözleşme hükmüyle doğmakta; genel kredi sözleşmesinin eki sayılan sözleşmelerden doğan borçlar ise kefalet limiti içinde kapsamda kalmaktadır. Konuya ilişkin rehberler: [kefaletin geçerlilik şartları](blog:kredi-sozlesmelerinde-kefaletin-gecerlilik-sartlari-ve-esin-rizasi) ve [teminat mektubunun iadesi](blog:banka-teminat-mektubunun-iadesi-ve-lehtarin-hukuki-imkanlari).

### Uluslararası kredi ve finansman anlaşmaları

Cumhurbaşkanı kararıyla onaylanan kredi ve hibe anlaşmaları, finanse ettikleri projelerde ihale usulünü, vergi yükünü, denetim yetkisini ve uyuşmazlık çözümünü değiştirmektedir. Bültende, Aralık 2026'da yayımlanan ve Orta Koridor üzerindeki ulaştırma projelerinin hazırlığına 15 milyon avro ayıran EPIC zeyilnamesi örnek olay olarak incelenmiştir.

### Yaptırımlar ve bankacılık

Amerika Birleşik Devletleri Hazine Bakanlığının 4 Eylül 2026 tarihli yaptırım kararından 61 gün sonra bir Türk yatırım bankasının faaliyet izni kaldırılmıştır. Süreç, yabancı bir yaptırım kararının iç hukukta Bankacılık Kanunu'nun kendi araçlarıyla sonuç doğurduğunu göstermektedir. [Golden Global Yatırım Bankası kararı](blog:golden-global-yatirim-bankasi-faaliyet-izninin-kaldirilmasi) ayrıca ele alınmıştır.

### Konkordato ve Cebrî İcra Kanunu Taslağı

İlanlardan derlenen verilere göre 2026'nın ilk on ayında geçici mühlet kararları yaklaşık yüzde 29 azalmış, ret ve iflas kararları artmıştır. Cebrî İcra Kanunu Taslağı mühlet sürelerini kısaltmakta, mühlet içinde teminat mektubunun tazminini mahkeme kararına bağlamakta ve yabancı para alacaklarını mühlet tarihindeki kurdan sabitlemektedir. Taslak yasalaşmamıştır.

### Kripto varlık ve ödeme hizmetleri

Kripto varlık hizmet sağlayıcılarının yetkilendirilmesi uygulama aşamasına geçmiş, işlem vergisi önerisi kanun teklifinden çıkarılmış, Merkez Bankası iki elektronik para kuruluşunun faaliyet iznini iptal etmiştir.

### Bankalara müdahale

2026 sonbaharında, on haftadan kısa bir sürede beş banka ile iki faktoring şirketinde ortaklık haklarının kullanımı ya da yönetim Tasarruf Mevduatı Sigorta Fonuna geçmiştir. Bültende üç ayrı hukuki araç ile bunların kredi borçlusu, hesap sahibi ve teminat mektubu muhatabı bakımından sonuçları karşılaştırılmıştır. Bkz. [Adil Katılım Bankası'nın devri](blog:adil-katilim-bankasinin-tmsfye-devri-5411-m71).

## 3. 2027 takvimi

Aşağıdaki tabloda bültende ele alınan başlıklarda 2027 için belirlenmiş ya da beklenen tarihler yer almaktadır. Yalnızca "kesin" olarak işaretlenen satırlar yürürlükteki mevzuata ya da yayımlanmış kararlara dayanmaktadır; diğer satırlar programlara ve açıklamalara dayanan beklentilerdir ve değişebilir.

| Tarih | Gelişme | Durum |
| --- | --- | --- |
| 1 Ocak | TFRS 18'e uygun yeni finansal tablo düzeni | Kesin |
| 18 Ocak | Adil Katılım Bankası devir kararına karşı dava süresinin sonu | Kesin |
| 1 Şubat | SKDM sertifikalarının satışının başlaması | Kesin |
| Mart ortası | Tasfiyedeki fonlarda altı aylık azami sürenin dolması | Uzatılabilir |
| Mart sonu | İki faktoring şirketinde pay devri için tanınan altı aylık sürenin dolması | Kesin |
| 1 Nisan | Kalkınma ve yatırım bankalarında kredi sınırı aşımlarının giderilmesi | Kesin |
| 30 Nisan | Türkiye ETS'de 2026 yılına ilişkin doğrulanmış raporlar | Kesin |
| 17 Ağustos | Adil Katılım Bankası'nda dokuz aylık çözüm süresinin dolması | Uzatılabilir |
| 30 Eylül | İlk yıllık SKDM beyanı ve sertifika teslimi | Kesin |
| Yıl içinde | Nihai Basel III standartlarının uygulanmaya başlaması | Beklenen |
| Yıl içinde | EPIC Katkı Anlaşması ve ilk Yönlendirme Komitesi toplantısı | Beklenen |
| Yıl içinde | Kripto varlık hizmet sağlayıcılarında yetkilendirmelerin tamamlanması | Beklenen |
| Yıl içinde | İcra ve iflas hukuku ile konkordatoya ilişkin reform | Belirsiz |

## 4. Bültenin tamamı

Dipnotları, kaynakçası, örnek sözleşme maddeleri ve kontrol listeleriyle birlikte bültenin tamamı aşağıdaki bağlantıdan PDF olarak indirilebilir.`
  },
  {
    slug: "teminat-mektubunun-paraya-cevrilmesine-karsi-ihtiyati-tedbir",
    guide: true,
    updated: "2026-12-06",
    answer: "İlk talepte ödeme kayıtlı teminat mektubunda ödemenin ihtiyati tedbirle durdurulması istisnadır. Mahkemeler, muhatabın tazmin talebinin açıkça hakkın kötüye kullanılması olduğunun ayrıca inceleme gerektirmeyen belgelerle gösterilmesini arar; asıl sözleşmeye ilişkin olağan bir uyuşmazlık yeterli görülmez. Bankaya gönderilen ihtarname ödemeyi durdurmaz; ödemeyi durduran, bankaya tebliğ edilmiş mahkeme kararıdır.",
    date: "2026-12-05",
    category: "bankacilik",
    lang: "tr",
    related: ["banka-teminat-mektubunun-iadesi-ve-lehtarin-hukuki-imkanlari", "golden-global-yatirim-bankasi-faaliyet-izninin-kaldirilmasi", "kredi-sozlesmelerinde-kefaletin-gecerlilik-sartlari-ve-esin-rizasi"],
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

İlk talepte ödeme kayıtlı bir banka teminat mektubunda muhatabın bankaya gönderdiği tek bir yazı, lehtarın gayrinakdî kredisini birkaç gün içinde nakdî borca çevirebilir. Banka ödemeyi yapar, tutarı lehtarın hesabına borç kaydeder ve asıl sözleşmedeki uyuşmazlık bu andan sonra lehtarın parasını geri almaya çalıştığı bir davaya dönüşür. Tazmin talebini haksız bulan lehtarın ödemeden önce başvurabileceği tek yargısal araç ihtiyati tedbirdir.

Mahkemeler bu tedbire mesafeli yaklaşır, çünkü mektubun ticari değeri muhatabın parayı tartışmaya girmeden alabilmesine dayanır. Bu çalışmada tedbirin hangi koşullarda verildiği, talebin hangi belgelerle desteklenmesi gerektiği, usul süreleri, tedbirin haksız çıkması hâlinde doğan sorumluluk ile kamu ihaleleri, konkordato ve tahkim bakımından geçerli özel kurallar incelenmektedir. [Mektubun iadesi ve hükümsüzlüğünün tespiti](blog:banka-teminat-mektubunun-iadesi-ve-lehtarin-hukuki-imkanlari) bu sitede ayrı bir yazıda ele alınmıştır.

> Bu yazı genel bilgilendirme amacıyla hazırlanmıştır ve hukuki danışmanlık niteliği taşımaz. Değerlendirme 5 Aralık 2026 itibarıyla yürürlükteki mevzuata ve erişilebilen yargı kararlarına dayanmaktadır. Anılan kararların bir bölümüne yayımlanmış özetleri ve öğretideki aktarımlar üzerinden ulaşılmıştır; bu kararlar metinde aktarıldıkları kaynakla birlikte gösterilmiştir. Tedbir talebinin sonucu mektubun metnine ve eldeki belgelere göre değişir.

## 2. Bağımsızlık İlkesi ve Tedbirin İstisna Niteliği

Bu yazıda lehtar, bankanın müşterisi ve asıl sözleşmenin borçlusu; muhatap ise asıl sözleşmenin alacaklısı ve mektubun hitap ettiği kişi anlamında kullanılmıştır. Yargıtay, 13.12.1967 tarihli ve E.1966/16, K.1967/7 sayılı İçtihadı Birleştirme Kararı ile 11.06.1969 tarihli ve E.1969/4, K.1969/6 sayılı İçtihadı Birleştirme Kararında teminat mektubunu garanti sözleşmesi olarak nitelendirmiştir. Bugünkü kanuni dayanak 6098 sayılı Türk Borçlar Kanunu'nun (TBK) 128. maddesidir. Bankanın borcu asıl sözleşmeden bağımsızdır ve banka, lehtar ile muhatap arasındaki ilişkiden doğan savunmaları muhataba karşı ileri süremez.

Bağımsızlığın pratik sonucu, ödemenin önce yapılması ve haklılık tartışmasının sonraya bırakılmasıdır. Ayıplı ifa, gecikmenin kimden kaynaklandığı veya feshin haklı olup olmadığı gibi asıl sözleşmeye ilişkin olağan uyuşmazlıklar ödemeyi durdurmaz. Bu, muhatabın parayı kesin olarak kazandığı anlamına gelmez. Yargıtay Hukuk Genel Kurulu, 22.03.2022 tarihli ve E.2019/(19)11-201, K.2022/354 sayılı kararında garanti sözleşmesinin soyut borç ikrarı niteliğinde olmadığını ve garanti kapsamındaki riskin gerçekleştiğini ispat yükünün muhatapta bulunduğunu belirtmiştir. Sistem, ödemeyi öne alır ve ispat tartışmasını tazminden sonraki davaya bırakır.

Tedbir bu düzenin istisnasıdır ve dayanağı 4721 sayılı Türk Medeni Kanunu'nun (TMK) 2. maddesinin ikinci fıkrasıdır: bir hakkın açıkça kötüye kullanılmasını hukuk düzeni korumaz. Reisoğlu'nun aktardığı 07.11.1983 tarihli ve E.1983/4883, K.1983/4828 sayılı kararında Yargıtay 11. Hukuk Dairesi, ödeme talebinin hakkın kötüye kullanılması niteliği taşıdığı hâllerde tedbire başvurulmasını bağımsızlık ilkesine aykırı görmemiştir (Reisoğlu, 2003, s.57; Göksu Safi Işık, 2020'den naklen). Dairenin 13.07.2006 tarihli ve E.2006/5589, K.2006/8345 sayılı kararı ile 25.10.2010 tarihli ve E.2009/3511, K.2010/10747 sayılı kararı ise, kötüye kullanmanın lehtar tarafından kesin, başka bir deyişle likit delillerle ispat edilmesi gerektiği yönünde gösterilmektedir (Göksu Safi Işık, 2020).

Öğretide tedbirin iki biçimde kurulabileceği kabul edilmektedir: muhatabın tazmin talebinde bulunmasını yasaklayan tedbir ve bankanın ödeme yapmasını yasaklayan tedbir (Tunç Yücel, 2013). Lehtarın banka ile muhatap arasındaki garanti ilişkisinin tarafı olmadığı gerekçesiyle bankaya yönelik tedbir isteyemeyeceği yönünde bir görüş de savunulmuştur. Uygulama lehtarın talepte bulunabileceği yönündedir (Göksu Safi Işık, 2020).

## 3. Tedbirin Şartları

### 3.1. Tedbir sebebi

6100 sayılı Hukuk Muhakemeleri Kanunu'nun (HMK) 389. maddesine göre ihtiyati tedbir, mevcut durumda meydana gelebilecek bir değişme nedeniyle hakkın elde edilmesinin önemli ölçüde zorlaşacağından veya gecikme sebebiyle ciddi bir zararın doğacağından endişe edilmesi hâlinde verilir. Mektubun paraya çevrilecek olması tek başına bu koşulu karşılamaz, çünkü ödenen tutarın sonradan dava yoluyla geri istenmesi mümkündür.

Talep eden taraf zararı somutlaştırmalıdır. İzmir Bölge Adliye Mahkemesi 14. Hukuk Dairesi'nin 06.08.2021 tarihli ve E.2021/1126, K.2021/952 sayılı kararına konu olayda ilk derece mahkemesi, muhatabın kamu kurumu olması nedeniyle paraya çevirmenin telafisi güç bir zarar doğurmayacağı sonucuna varmış ve daha önce verilmiş tedbiri kaldırmıştır. Daire bu kararı yerinde bulmuştur. Buna karşılık muhatabın yurt dışında yerleşik olması, mali durumunun ödenen tutarın geri alınmasını şüpheli kılması veya tazminin lehtarın kredi limitlerini ve devam eden işlerini doğrudan etkilemesi, belgelendirildiği ölçüde tedbir sebebi olarak ileri sürülebilir.

### 3.2. İspat ölçüsü

HMK m.390/3 uyarınca tedbir isteyen taraf, davanın esası yönünden haklılığını yaklaşık olarak ispat etmek zorundadır. Teminat mektuplarında yargı kararları bu genel ölçünün üzerinde bir eşik arar. Talebin kabulü için asıl sözleşmede lehtarın haklı görünmesi yeterli değildir. Muhatabın tazmin talebinin açıkça kötüye kullanma oluşturduğu, ayrıca bir inceleme gerektirmeyen belgelerle gösterilmelidir.

Bunun uygulamadaki karşılığı şudur: iddianın doğruluğu bilirkişi incelemesine, tanık dinlenmesine veya sözleşmenin yorumuna bağlıysa tedbir talebi büyük olasılıkla reddedilir. İstanbul Bölge Adliye Mahkemesi 17. Hukuk Dairesi'nin 09.07.2020 tarihli ve E.2020/1324, K.2020/1522 sayılı kararının karşı oyunda ölçüt, mektubun geçerli hiçbir sebep yokken paraya çevrilmek istenmesi olarak ifade edilmiştir.

### 3.3. Yeterli görülebilecek ve görülmeyecek olgular

Belgeyle ortaya konulabildiği için tedbire elverişli sayılabilecek durumlar şunlardır:

- Taraflar arasında düzenlenmiş ibraname, kesin hesap mutabakatı veya fesih protokolünde muhatabın alacağının kalmadığının saptanmış olması. Yargıtay 19. Hukuk Dairesi, 21.02.2013 tarihli ve E.2012/15577, K.2013/3347 sayılı kararında, fesih protokolünde alacak kalmadığı saptandığı hâlde mektupları elinde tutan muhatabın tutumunu haksız bulmuştur.
- Avans teminat mektubunda avansın hakedişlerden tamamen mahsup edildiğinin onaylı hakedişlerle gösterilmesi. Yargıtay 15. Hukuk Dairesi, 21.06.2012 tarihli ve E.2011/2901, K.2012/4661 sayılı kararında avans teminat mektubunun paraya çevrilebilmesi için avans nedeniyle borç bulunduğunun kanıtlanması gerektiğini belirtmiştir.
- Tazmin talebinin, mektubun güvence altına aldığı işten başka bir ilişkiye dayanması. Bu durum mektup metni ile muhatabın tazmin yazısının karşılaştırılmasıyla ortaya konulabilir.
- Kabul tutanakları, garanti süresinin dolduğunu gösteren belgeler veya riskin gerçekleşmediğini saptayan kesinleşmiş mahkeme ya da hakem kararı.

Ayıp iddiası, gecikmede kusurun kime ait olduğu, feshin haklılığı ve cezai şart veya zarar hesabı gibi konular ise yargılamayı gerektirir. Bu nitelikteki uyuşmazlıklarda tedbir beklenmemeli, hazırlık tazminden sonra açılacak davaya göre yapılmalıdır.

## 4. Talebin Yöneltilmesi ve Bankanın Konumu

Tedbir talebinde karşı taraf muhataptır. Banka çoğu durumda yargılamanın tarafı değildir. Tedbir bankayı, kararın kendisine tebliğ edilmesiyle bağlar. Uygulamada talep iki yönlü kurulur: muhatabın tazmin talebinde bulunmasının ve bankanın ödeme yapmasının önlenmesi birlikte istenir.

Lehtarın bankaya gönderdiği ihtar veya ödeme yapılmaması yönündeki talimat bankayı bağlamaz. Banka muhataba karşı kendi borcunu üstlenmiştir ve mahkeme kararı olmadan ödemeden kaçınması kendi sorumluluğunu doğurur. Yargıtay 11. Hukuk Dairesi'nin 17.10.2014 tarihli ve E.2013/11660, K.2014/15876 sayılı kararı, talebin haksızlığını bilen bankanın ödeme yapmaması gerektiği yönünde gösterilmektedir (Göksu Safi Işık, 2020). Bu ihtimal istisnaidir ve lehtarın buna güvenerek tedbir yolunu ihmal etmesi doğru olmaz.

Tedbir kararı tebliğ edildikten sonra ödeme yapan bankanın lehtara rücu edemeyeceği öğretide kabul edilmektedir (Çetin ve Dinç, 2013). Karara aykırı davranan kişi ayrıca HMK m.398 uyarınca, ihlalin öğrenilmesinden itibaren altı ay içinde yapılacak şikâyet üzerine altı aya kadar disiplin hapsi yaptırımıyla karşılaşır. Banka ise tedbirin uygulanması nedeniyle menfaati açıkça ihlal edilen üçüncü kişi sıfatıyla, kararı öğrenmesinden itibaren bir hafta içinde tedbirin şartlarına ve teminata itiraz edebilir (HMK m.394/3).

Tedbirin hukuki dayanağı konusunda bir ayrıma dikkat edilmelidir. Yargıtay 19. Hukuk Dairesi, 02.07.2020 tarihli ve E.2018/2472, K.2020/1304 sayılı kararında, muhatabın mektuba dayanarak lehtar aleyhine icra takibi yapmasının usulen mümkün olmadığını, muhatabın bankaya başvurması gerektiğini belirtmiştir. Bu nedenle mektubun paraya çevrilmesinin önlenmesi, 2004 sayılı İcra ve İflas Kanunu'nun (İİK) 72. maddesindeki takibin durdurulması tedbiri değildir. Talep HMK m.389 ve devamına dayandırılmalıdır.

## 5. Usul

### 5.1. Görevli ve yetkili mahkeme, zamanlama

Tedbir, dava açılmadan önce esas hakkında görevli ve yetkili mahkemeden, dava açıldıktan sonra yalnızca asıl davanın görüldüğü mahkemeden istenir (HMK m.390/1). Uyuşmazlık her iki tarafın ticari işletmesiyle ilgiliyse görevli mahkeme asliye ticaret mahkemesidir (6102 sayılı Türk Ticaret Kanunu m.4 ve m.5).

Zamanlama sonucu belirler. Tedbir kararı bankaya ulaşmadan ödeme yapılmışsa talep konusuz kalır. Hâkim, talep edenin haklarının derhâl korunmasında zorunluluk bulunan hâllerde karşı tarafı dinlemeden karar verebilir (HMK m.390/2). Muhatabın tazmin yoluna gideceğini gösteren bir ihtar, fesih bildirimi veya yazışma alındığında dilekçenin ve belgelerin aynı gün sunulabilecek durumda olması gerekir.

### 5.2. Teminat

Tedbir isteyen, haksız çıkması hâlinde karşı tarafın ve üçüncü kişilerin uğrayacağı zararlara karşılık teminat göstermek zorundadır. Talep resmî belgeye veya başkaca kesin bir delile dayanıyorsa mahkeme, gerekçesini belirterek teminat alınmamasına karar verebilir (HMK m.392/1). Tedbir muhatabın nakde erişimini geciktirdiğinden, mektup bedeliyle orantılı bir teminat istenmesi olağandır. Teminatın nakit veya banka teminat mektubu olarak hazır tutulması kararın uygulanmasını hızlandırır.

### 5.3. Uygulama ve dava açma süreleri

İki süre hak kaybına yol açar. Tedbir kararının uygulanması, verildiği tarihten itibaren bir hafta içinde talep edilmelidir. Aksi hâlde karar kendiliğinden kalkar (HMK m.393/1). Tedbir dava açılmadan önce alınmışsa, uygulanmasının talep edildiği tarihten itibaren iki hafta içinde esas hakkındaki dava açılmalı ve dava açıldığını gösteren belge dosyaya sunulmalıdır (HMK m.397/1).

Esas hakkındaki dava çoğu durumda mektup bedeli kadar borçlu olunmadığının tespiti veya mektubun iadesi ve hükümsüzlüğünün tespiti davasıdır. Ticari davalarda arabulucuya başvuru dava şartı olduğunda iki haftalık süre, arabuluculuk bürosuna başvurulan tarihten son tutanağın düzenlendiği tarihe kadar işlemez (6325 sayılı Kanun m.18/A, on altıncı fıkra). Başvurunun bu süre içinde yapılması ve tutanaktan sonra kalan sürenin izlenmesi gerekir.

### 5.4. İtiraz ve kanun yolu

Karşı taraf dinlenmeden verilen tedbir kararına, uygulama sırasında hazır bulunan taraf uygulamadan, hazır bulunmayan taraf tutanağın tebliğinden itibaren bir hafta içinde itiraz edebilir. Esas hakkında dava açılmışsa itirazı bu davaya bakan mahkeme inceler (HMK m.394/2). Tedbir talebinin reddine ve itiraz üzerine verilen karara karşı istinaf yolu açıktır. Bölge adliye mahkemesinin kararı kesindir (HMK m.391/3, m.394/5, m.362/1-f).

Muhatap, mahkemece kabul edilecek bir teminat göstererek tedbirin değiştirilmesini veya kaldırılmasını isteyebilir (HMK m.395). Durum ve koşulların değiştiği sabit olursa tedbir, talep üzerine teminat aranmaksızın değiştirilir veya kaldırılır (HMK m.396).

### 5.5. Mektubun vadesi

Vadeli mektuplarda tedbir ile vade arasındaki ilişki öğretide tedbirin türüne göre ele alınmaktadır. Reisoğlu'na göre muhatabın tazmin talebinde bulunması tedbirle engellenmiş ve vade bu sırada dolmuşsa, vadenin tedbirin sürdüğü süre kadar uzamış sayılması gerekir. Tedbir yalnızca bankanın ödeme yapmasını yasaklıyorsa muhatabın vade içinde bankaya yazılı tazmin talebinde bulunması beklenir. Bu durumda banka tedbir nedeniyle ödeme yapmasa da sorumluluğu, vade geçtikten sonra esas hakkındaki dava sonuçlanıncaya kadar sürer. Muhatap vade içinde talepte bulunmamışsa bankanın sorumluluğu vadeyle sona erer (Doğan, 2015; Göksu Safi Işık, 2020'den naklen).

Bu ayrımın iki pratik sonucu vardır. Muhatap, ödeme yasağı niteliğindeki tedbire rağmen tazmin talebini vade içinde bankaya ulaştırmalıdır. Lehtar bakımından ise vadenin dolması tedbirle korunan durumu kendiliğinden kesinleştirmez; bankanın riski ve komisyon yükü yargılama boyunca sürebilir. Tedbir isteyen lehtarın bu maliyeti karar aşamasında hesaba katması gerekir.

## 6. Haksız Tedbirden Doğan Sorumluluk

Lehine tedbir kararı verilen taraf, talepte bulunduğu anda haksız olduğu anlaşılırsa yahut tedbir kendiliğinden kalkar ya da itiraz üzerine kaldırılırsa, tedbir nedeniyle uğranılan zararı tazmin etmekle yükümlüdür. Bu sorumluluk kusura bağlı değildir. Dava, esas hakkındaki davanın karara bağlandığı mahkemede açılır ve hükmün kesinleşmesinden veya tedbirin kalkmasından itibaren bir yıl içinde zamanaşımına uğrar (HMK m.399). Hükmün kesinleşmesinden veya tedbirin kalkmasından itibaren bir ay içinde tazminat davası açılmazsa teminat iade edilir (HMK m.392/2).

Yargıtay 19. Hukuk Dairesi'nin yukarıda anılan 02.07.2020 tarihli kararı riskin boyutunu gösterir. Lehtar, 500.000 TL tutarındaki mektubun 199.438,64 TL'lik kısmının paraya çevrilmesine karşı menfi tespit davası açmış ve tedbir almıştır. Bölge adliye mahkemesi, bu tutarın 117.087,57 TL'lik bölümü bakımından lehtarın borçlu olduğunu saptamış ve lehtar aleyhine İİK m.72/4 uyarınca tazminata hükmetmiştir. Yargıtay ise ortada durdurulan bir icra takibi bulunmadığından bu hükmün uygulanamayacağı sonucuna varmıştır.

Karardan iki sonuç çıkar. İİK m.72/4'teki asgari yüzde yirmilik tazminat bu tedbirde kendiliğinden gündeme gelmez. Buna karşılık muhatap, parayı geç almaktan doğan zararını HMK m.399 çerçevesinde ispat ederek isteyebilir. Tedbir talebinin, belgeyle desteklenebilen tutarla sınırlı tutulması bu riski azaltır.

## 7. Kamu İhalelerinde Durum

4734 sayılı Kamu İhale Kanunu'nun 34. maddesinin son fıkrası uyarınca idarece alınan teminatlar her ne suretle olursa olsun haczedilemez ve üzerine ihtiyati tedbir konulamaz. Kamu İhale Kurumu'nun belirlediği standart geçici ve kesin teminat mektubu metinleri de bu kaydı taşır. Benzer bir kural 2886 sayılı Devlet İhale Kanunu'nun 26. maddesinde yer alır.

Hükmün yüklenicinin kendi tedbir talebini de kapsayıp kapsamadığı Anayasa Mahkemesi önüne gelmiştir. Sözleşmesi idarece feshedilen bir yüklenicinin teminatın gelir kaydedilmesinin önlenmesi için tedbir istediği davada Ankara 11. Asliye Hukuk Mahkemesi kuralın iptali için başvurmuştur. Anayasa Mahkemesi, 19.06.2008 tarihli ve E.2005/138, K.2008/124 sayılı kararıyla başvuruyu oybirliğiyle reddetmiştir. Gerekçeye göre kural, taahhüdün yerine getirilmesinde sorun çıkması hâlinde teminatın gelir kaydedilebilmesini güvence altına almayı amaçlar ve kişilerin yargı yoluna başvurmasına engel oluşturmaz.

Öğretide de idarelere hitaben verilen mektuplar bakımından tedbir kararı verilemeyeceği ileri sürülmektedir (Reisoğlu, 2003, s.318; Göksu Safi Işık, 2020'den naklen). Sonuç olarak kamu ihale mevzuatına tabi işlerde yüklenici bakımından tedbir yolu fiilen kapalıdır. Yukarıda anılan İzmir Bölge Adliye Mahkemesi kararında da kamu idaresine verilmiş mektup üzerindeki tedbir kaldırılmıştır. Yüklenicinin korunması, feshin ve gelir kaydının haksızlığına dayanan alacak ve tazminat davasına kalır. İhalelere katılmaktan yasaklama kararına karşı başvuru yolu ayrıdır ve idari yargının görev alanındadır.

## 8. Konkordato Sürecinde Durum

Konkordato talep eden borçlunun lehtarı olduğu mektupların mühlet içinde paraya çevrilmesinin önlenip önlenemeyeceği tartışmalıdır. İstanbul Bölge Adliye Mahkemesi 17. Hukuk Dairesi, 09.07.2020 tarihli kararında oy çokluğuyla, İİK m.287 kapsamındaki tedbirlerin muhafaza tedbiri olduğunu, banka ile muhatap arasındaki garanti ilişkisine bu yolla müdahale edilemeyeceğini ve mektubun paraya çevrilmesi hâlinde borç tutarının değişmeyip yalnızca alacaklının değişeceğini belirtmiştir. Kararda, tazmin koşullarına ilişkin uyuşmazlığın ayrı bir davanın konusu olduğu ve o davada HMK m.389 uyarınca tedbir istenebileceği de ifade edilmiştir.

Mahkeme kararları arasında bu konuda birlik bulunmamaktadır. Öğretide savunulan görüşe göre borçlunun konkordato sürecine girmiş olması tek başına tedbir sebebi değildir. Tedbir ancak mektubun dayandığı hukuki ilişkiden doğan haklı bir sebebin varlığı hâlinde ve genel hükümler çerçevesinde verilebilir (Aslan, 2025). Konkordato sürecindeki lehtar bakımından da belirleyici olan, üçüncü bölümde açıklanan kötüye kullanma ölçütüdür.

## 9. Tahkim Şartı ve Yabancı Unsur

Asıl sözleşmede tahkim şartı bulunması mahkemeden tedbir istenmesine engel değildir. 4686 sayılı Milletlerarası Tahkim Kanunu'nun 6. maddesi uyarınca taraflardan birinin tahkim yargılamasından önce veya yargılama sırasında mahkemeden tedbir istemesi tahkim anlaşmasına aykırılık oluşturmaz. Aynı madde hakem kurulunun üçüncü kişileri bağlayan tedbir kararı veremeyeceğini öngörür. Mektubu düzenleyen banka tahkim anlaşmasının tarafı olmadığından, bankayı bağlayacak ödeme yasağı için mahkemeye başvurmak gerekir.

Yargıtay 6. Hukuk Dairesi, 12.10.2022 tarihli ve E.2022/3529, K.2022/4699 sayılı kararında bu alandaki bir görüş ayrılığını gidermiştir. Avans teminat mektuplarının paraya çevrilmesinin önlenmesine ilişkin tedbire yapılan itirazı kimin inceleyeceği konusunda İstanbul Bölge Adliye Mahkemesi'nin iki dairesi farklı sonuçlara varmıştı. Daire, yabancı tahkim yargılaması başlamış olsa bile Türk mahkemesinin verdiği tedbire yapılan itirazın Türk mahkemesince inceleneceğine karar vermiştir.

Yurt dışındaki muhatap lehine yabancı bir bankanın mektup verdiği ve Türk bankasının kontrgaranti düzenlediği yapılarda Türk mahkemesinin tedbiri yalnızca Türk bankasının kontrgaranti kapsamındaki ödemesini etkiler. Yabancı bankanın kendi ülkesinde muhataba yapacağı ödeme bu karardan etkilenmez. Bu yapı, uygulanacak hukuk ve yabancı ülkedeki usul imkânlarıyla birlikte ayrıca değerlendirilmelidir.

## 10. Tedbir Alınamadığında

Tedbir talebinin reddi veya kararın bankaya zamanında ulaşmaması uyuşmazlığı sona erdirmez. Mektup paraya çevrildikten sonra lehtar, ödenen tutarın iadesini muhataba karşı açacağı davayla ister. Bu davada riskin gerçekleştiğini ve tazmin edilen tutar kadar alacağının bulunduğunu ispat yükü, Hukuk Genel Kurulu'nun 2022 tarihli kararında belirtildiği üzere muhataptadır.

Tedbir aşamasında sunulan belgeler bu davanın da temelini oluşturur. Tazmin tarihinden itibaren işleyecek faiz ile bankaya ödenen masraf ve komisyonlar ayrıca talep edilmelidir. Konusu para alacağı olan ticari davalarda dava açılmadan önce arabulucuya başvurulması zorunludur (6102 sayılı Kanun m.5/A).

## 11. Sözleşme ve Mektup Metninde Alınabilecek Önlemler

Tedbirin dar bir istisna olması, korumanın asıl olarak sözleşme ve mektup metninde kurulmasını gerektirir. Bu amaçla dört araçtan yararlanılabilir.

- Tazmin talebinin belgeye bağlanması. Mektup, muhatabın tazmin talebine ihlalin ne olduğunu açıklayan yazılı bir beyan veya belirli bir belge eklemesi koşuluyla düzenlenebilir. Milletlerarası Ticaret Odası'nın URDG 758 kurallarına tabi garantilerde, aksi kararlaştırılmadıkça muhatabın talebine lehtarın hangi yükümlülüğünü ihlal ettiğini belirten bir beyan eklemesi aranır (m.15).
- Kademeli azaltma. İş ilerledikçe veya avans mahsup edildikçe mektup tutarının azaltılması, haksız bir tazminin doğuracağı zararı sınırlar.
- Vade ve hükümsüzlük kaydı. TBK m.128/2'ye uygun biçimde, vade sonuna kadar yazılı tazmin talebi ulaşmazsa mektubun hükümsüz kalacağının yazılması riskin süresini belirli kılar.
- Asıl sözleşmede tazmin koşullarının yazılması. Muhatabın hangi hâllerde ve hangi bildirim süresinden sonra mektuba başvurabileceğinin sözleşmede belirlenmesi, kötüye kullanmanın belgeyle gösterilmesini kolaylaştırır.

## 12. Tazmin Tehdidi Karşısında Kontrol Listesi

- Mektup metni okunmalı; ilk talepte ödeme kaydı, vade, hükümsüzlük kaydı ve tazmin talebine eklenecek belge koşulu saptanmalıdır.
- Mektubun kamu ihale mevzuatı kapsamında verilip verilmediği belirlenmelidir. Kapsamdaysa tedbir yerine dava hazırlığına geçilmelidir.
- Riskin gerçekleşmediğini inceleme gerektirmeden gösteren belgeler toplanmalıdır: ibraname, kesin hesap, kabul tutanakları, onaylı hakedişler, mutabakat yazışmaları.
- Elde yalnızca yargılamayı gerektiren iddialar varsa tedbirin reddedilme olasılığı ve haksız tedbir sorumluluğu birlikte tartılmalıdır.
- Zarar somutlaştırılmalıdır: muhatabın yerleşim yeri ve mali durumu, tazminin kredi limitlerine ve devam eden işlere etkisi.
- Teminat, nakit veya mektup olarak önceden hazırlanmalıdır.
- Karar alındığında bir hafta içinde uygulanması istenmeli ve kararın bankanın ilgili şubesine ve genel müdürlüğüne aynı gün ulaşması sağlanmalıdır.
- İki haftalık dava açma süresi ile arabuluculuk başvurusu takvime bağlanmalıdır.
- Vadeli mektupta tedbirin türüne göre vadenin durumu ve yargılama süresince işleyecek komisyon hesaba katılmalıdır.

## 13. Sıkça Sorulan Sorular

### Teminat mektubunun paraya çevrilmesi mahkeme kararıyla durdurulabilir mi?

Durdurulabilir, ancak bu istisnai bir yoldur. Mahkemeler, muhatabın talebinin açıkça hakkın kötüye kullanılması olduğunun inceleme gerektirmeyen belgelerle gösterilmesini arar. Asıl sözleşmeye ilişkin olağan bir uyuşmazlık tedbir için yeterli görülmez.

### Bankaya ihtarname göndermek ödemeyi durdurur mu?

Durdurmaz. Banka muhataba karşı bağımsız bir borç üstlenmiştir ve lehtarın talimatıyla ödemeden kaçınamaz. Ödemeyi durduran, bankaya tebliğ edilmiş mahkeme kararıdır.

### Tedbir için teminat yatırmak gerekir mi?

Kural olarak gerekir. Mahkeme, talep resmî belgeye veya kesin bir delile dayanıyorsa gerekçesini belirterek teminat almayabilir. Uygulamada mektup bedeliyle orantılı bir teminat istenmesi beklenmelidir.

### Tedbir kararı alındıktan sonra ne yapılmalıdır?

Kararın uygulanması bir hafta içinde istenmeli, karar bankaya tebliğ ettirilmeli ve tedbir dava açılmadan alınmışsa iki hafta içinde esas hakkındaki dava açılmalıdır. Arabuluculuk dava şartı olan uyuşmazlıklarda bu süre arabuluculuk süreci boyunca işlemez.

### Kamu ihalesinde verilen kesin teminat mektubu için tedbir alınabilir mi?

4734 sayılı Kanun'un 34. maddesi idarece alınan teminatlar üzerine ihtiyati tedbir konulmasını yasaklar ve Anayasa Mahkemesi bu kuralı Anayasa'ya aykırı bulmamıştır. Yüklenicinin başvurabileceği yol, gelir kaydının haksızlığına dayanan davadır.

### Mektup paraya çevrildiyse para geri alınabilir mi?

Alınabilir. Lehtar, muhataba karşı açacağı davada ödenen tutarın iadesini ister. Bu davada riskin gerçekleştiğini ispat yükü muhataptadır.

## 14. Sonuç

Teminat mektubunun paraya çevrilmesine karşı ihtiyati tedbir, bağımsızlık ilkesinin dar bir istisnasıdır. Yargı kararları tedbiri, tazmin talebinin açıkça kötüye kullanma oluşturduğunun belgeyle gösterilebildiği durumlarla sınırlar. Yargılamayı gerektiren uyuşmazlıklarda ödeme yapılır ve tartışma sonraki davaya kalır. Kamu ihale mevzuatına tabi mektuplarda tedbir yolu kanunla kapatılmıştır. Tedbir alınabilen durumlarda da bir haftalık uygulama ve iki haftalık dava açma süreleri, teminat yükü ve haksız çıkma hâlindeki tazminat sorumluluğu birlikte yönetilmelidir. Lehtarın konumunu belirleyen, tazmin tehdidi ortaya çıktığında elinde bulunan belgeler ile mektup ve sözleşme metnine başlangıçta konulan kayıtlardır.

## Kaynakça

### Mevzuat

- 6100 sayılı Hukuk Muhakemeleri Kanunu m.362, m.389 ilâ m.399; 7251 sayılı Kanun m.42 ve m.43.
- 6098 sayılı Türk Borçlar Kanunu m.128; 4721 sayılı Türk Medeni Kanunu m.2.
- 6102 sayılı Türk Ticaret Kanunu m.4, m.5, m.5/A; 6325 sayılı Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu m.18/A.
- 2004 sayılı İcra ve İflas Kanunu m.72, m.287.
- 4734 sayılı Kamu İhale Kanunu m.34; 2886 sayılı Devlet İhale Kanunu m.26.
- 4686 sayılı Milletlerarası Tahkim Kanunu m.6.
- Milletlerarası Ticaret Odası, Talep Garantilerine İlişkin Yeknesak Kurallar (URDG 758), m.15.

### Yargı kararları

- Yargıtay İçtihadı Birleştirme Kararı, 13.12.1967, E.1966/16, K.1967/7.
- Yargıtay İçtihadı Birleştirme Kararı, 11.06.1969, E.1969/4, K.1969/6.
- Anayasa Mahkemesi, 19.06.2008, E.2005/138, K.2008/124, Resmî Gazete, 06.11.2008, sayı 27046.
- Yargıtay Hukuk Genel Kurulu, 22.03.2022, E.2019/(19)11-201, K.2022/354.
- Yargıtay 11. Hukuk Dairesi, 07.11.1983, E.1983/4883, K.1983/4828.
- Yargıtay 11. Hukuk Dairesi, 13.07.2006, E.2006/5589, K.2006/8345.
- Yargıtay 11. Hukuk Dairesi, 25.10.2010, E.2009/3511, K.2010/10747.
- Yargıtay 15. Hukuk Dairesi, 21.06.2012, E.2011/2901, K.2012/4661.
- Yargıtay 19. Hukuk Dairesi, 21.02.2013, E.2012/15577, K.2013/3347.
- Yargıtay 11. Hukuk Dairesi, 17.10.2014, E.2013/11660, K.2014/15876.
- Yargıtay 19. Hukuk Dairesi, 02.07.2020, E.2018/2472, K.2020/1304.
- Yargıtay 6. Hukuk Dairesi, 12.10.2022, E.2022/3529, K.2022/4699.
- İstanbul Bölge Adliye Mahkemesi 17. Hukuk Dairesi, 09.07.2020, E.2020/1324, K.2020/1522.
- İzmir Bölge Adliye Mahkemesi 14. Hukuk Dairesi, 06.08.2021, E.2021/1126, K.2021/952.

### Literatür

- Aslan, Tutku Ecem, "Konkordatoda Teminat Mektuplarının Durumu", Hacettepe Hukuk Fakültesi Dergisi, C.15, S.3, 2025, s.184-207.
- Çetin, Abdurrahman ve Dinç, Yusuf, "Türkiye'de Teminat Mektupları: Uygulamalar ve Hukuki Sorunlar", Finansal Araştırmalar ve Çalışmalar Dergisi, C.5, S.9, 2013.
- Doğan, Vahit, Teminat Mektupları, Ankara 2015.
- Göksu Safi Işık Avukatlık Ortaklığı, "Teminat Mektuplarına İlişkin İhtiyati Tedbir Kararı", 2020 Kış Sayısı.
- Reisoğlu, Seza, Banka Teminat Mektupları ve Kontrgarantiler, Ankara 2003.
- Reisoğlu, Seza, "Banka Teminat Mektupları", Türkiye Bankalar Birliği.
- Tunç Yücel, Müjgan, "Banka Teminat Mektuplarının İhtiyati Tedbire Konu Olması Üzerine Medeni Usul Hukuku Bakış Açısından Bir İnceleme", Bahçeşehir Üniversitesi Hukuk Fakültesi Dergisi, C.8, S.107-108, 2013.`,
  },
  {
    slug: "kredi-sozlesmelerinde-kefaletin-gecerlilik-sartlari-ve-esin-rizasi",
    guide: true,
    updated: "2026-12-09",
    answer: "Kredi sözleşmesine verilen kefalet, kefilin sorumlu olacağı azami miktarı, kefalet tarihini ve müteselsil kefalette bu sıfatı kendi el yazısıyla yazmasına bağlıdır. Evli kefilde ayrıca eşin yazılı rızası en geç kefaletin kurulduğu anda alınmış olmalıdır; sonradan verilen onay kefaleti kendiliğinden geçerli kılmaz. Şirket ortağı veya yöneticisinin şirketle ilgili kefaletinde eş rızası aranmaz, ancak el yazısı koşulları aynen geçerlidir. Bu koşullardan biri eksikse kefalet baştan itibaren hüküm doğurmaz.",
    date: "2026-12-04",
    category: "bankacilik",
    lang: "tr",
    related: ["kambiyo-senetlerine-ozgu-haciz-yolunda-odeme-emrine-itiraz-ve-sikayet", "banka-teminat-mektubunun-iadesi-ve-lehtarin-hukuki-imkanlari", "teminat-mektubunun-paraya-cevrilmesine-karsi-ihtiyati-tedbir"],
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Bir kredi sözleşmesine kefil sıfatıyla atılan imza, kanunun aradığı şekil ve rıza koşulları yerine gelmemişse kefili borç altına sokmaz. 6098 sayılı Türk Borçlar Kanunu (TBK) kefaleti 581 ilâ 603. maddelerinde düzenlemiş ve 818 sayılı Kanun dönemine kıyasla kefili koruyan sıkı geçerlilik şartları getirmiştir. Bu şartların başında kefilin belirli unsurları kendi el yazısıyla yazması (m.583) ve evli kefil bakımından eşin yazılı rızası (m.584) gelir.

Uyuşmazlıkların büyük bölümü, kredi borcunun muaccel hâle gelmesinden sonra kefile karşı başlatılan icra takibinde ortaya çıkar. Banka bakımından eksik alınmış bir kefalet, teminatın kâğıt üzerinde kalması demektir. Kefil bakımından ise aynı eksiklik, takibe karşı ileri sürülebilecek en güçlü savunmadır.

Bu yazı, sözleşmenin imzalandığı anda ve takip aşamasında denetlenmesi gereken noktaları sırasıyla ele almaktadır. 1 Temmuz 2012 tarihinden önce kurulan kefaletlerin geçerliliği, kuruldukları tarihte yürürlükte olan 818 sayılı Borçlar Kanunu'na göre değerlendirilir; aşağıdaki açıklamalar bu tarihten sonra verilen kefaletlere ilişkindir.

> Bu yazı genel bilgilendirme amacıyla hazırlanmıştır ve hukuki danışmanlık niteliği taşımaz. Kefaletin geçerliliği sözleşmenin tarihine, metnine ve tarafların sonraki işlemlerine göre değiştiğinden, her uyuşmazlık kendi belgeleri üzerinden değerlendirilmelidir. Metin, 4 Aralık 2026 tarihinde yürürlükte olan mevzuata göre yazılmıştır. Anılan kararların bir bölümüne, kararlardan yapılan yayımlanmış alıntılar üzerinden ulaşılmıştır.

## 2. Şekil Şartı: Yazılı Şekil ve Kefilin El Yazısı (TBK m.583)

Kefalet sözleşmesi, yazılı şekilde yapılmadıkça ve kefilin sorumlu olacağı azami miktar ile kefalet tarihi belirtilmedikçe geçerli olmaz. Kanun bununla yetinmemiş, üç unsurun bizzat kefilin el yazısıyla yazılmasını aramıştır:

- Kefilin sorumlu olacağı azami miktar.
- Kefalet tarihi.
- Müteselsil kefalet söz konusuysa, bu sıfatla veya aynı anlama gelen bir ifadeyle yükümlülük altına girildiği.

Matbu metne basılmış ya da banka personelince doldurulmuş bir "müteselsil kefil" kaydı bu koşulu karşılamaz. Yargıtay 12. Hukuk Dairesi, azami miktar ile kefalet tarihinin kefilin el yazısıyla yazılmadığı bir kefaleti m.583 uyarınca geçersiz saymıştır (16.03.2023, E.2023/740, K.2023/1758).

Aynı ilke yakın tarihte kanun yararına bozma yoluyla yinelenmiştir. Yargıtay 3. Hukuk Dairesi, kira sözleşmesine ilişkin bir kefalette azami miktar ile tarihin kefilin el yazısıyla yazılmamış olmasını geçersizlik sebebi saymıştır (30.09.2025, E.2025/3440, K.2025/4430; RG 30.12.2025, S. 33123). Kapatılan 19. Hukuk Dairesinin bazı kararlarında sözleşmenin başında yazılı limitin yeterli görüldüğü, miktarın sonradan eklendiğini ileri süren tarafın bunu ispatla yükümlü tutulduğu da görülmektedir (09.10.2017, E.2016/10999, K.2017/6682). Güncel uygulama ise el yazısı koşulunu sıkı biçimde aramaktadır.

Kredi uygulaması bakımından üç nokta ayrıca önem taşır:

- Yetki ve vaat. Kendi adına kefil olma konusunda özel yetki verilmesi ve kefil olma vaadi de aynı şekil koşullarına bağlıdır (m.583/2).
- Limit artışı. Kefilin sorumluluğunu artıran sonraki değişiklikler, kefalet için öngörülen şekle uyulmadıkça hüküm doğurmaz (m.583/3). Genel kredi sözleşmesinin limiti yükseltilirken kefilden yeni el yazılı beyan alınmamışsa kefil ilk limitle sorumlu kalır.
- Elektronik imza. 5070 sayılı Elektronik İmza Kanunu m.5/2 uyarınca, banka teminat mektupları ile Türkiye'de yerleşik sigorta şirketlerince düzenlenen kefalet senetleri dışındaki teminat sözleşmeleri güvenli elektronik imzayla kurulamaz. Gerçek kişinin bankaya verdiği kefalet bu nedenle ıslak imza ve el yazısı gerektirir.

## 3. Eşin Rızası (TBK m.584)

Evli bir kişi, mahkemece verilmiş bir ayrılık kararı bulunmadıkça veya yasal olarak ayrı yaşama hakkı doğmadıkça, ancak eşinin yazılı rızasıyla kefil olabilir. Rızanın sözleşmenin kurulmasından önce ya da en geç kurulması anında verilmiş olması şarttır (m.584/1). Hükmün amacı, aile malvarlığını tek eşin iradesiyle üstlenilen kefalet riskine karşı korumaktır.

### 3.1. Rızanın zamanı

Sonradan verilen onay, rıza alınmadan kurulmuş kefaleti kendiliğinden geçerli hâle getirmez. Eksikliği fark eden alacaklı bakımından güvenli yol, rızayı aldıktan sonra kefaleti şekle uygun biçimde yeniden kurmaktır.

### 3.2. Şekil ve kapsam

Rıza yazılı olmalıdır; kanun eş bakımından el yazısı ya da belirli bir içerik aramamıştır. Öğretide, rızanın belirli bir kefalete ilişkin olması gerektiği, genel ve götürü biçimde verilemeyeceği kabul edilmektedir (Özen, s. 438-443).

### 3.3. Sonraki değişiklikler

Kefilin sorumlu olacağı miktarı artırmayan, adi kefaleti müteselsil kefalete dönüştürmeyen ve kefil yararına olan güvenceleri önemli ölçüde azaltmayan değişiklikler için yeniden rıza gerekmez (m.584/2). Bu sonuçlardan birini doğuran değişiklikte, özellikle limit artışında, rıza yeniden alınmalıdır. Yargıtay 19. Hukuk Dairesi, birden fazla sözleşmenin bulunduğu bir uyuşmazlıkta eş rızasının son sözleşme bakımından ayrıca araştırılması gerektiğine hükmetmiştir (11.12.2019, E.2018/375, K.2019/5520).

### 3.4. İcra kefaleti

İcra dairesinde verilen kefalet de aynı kurallara tabidir. Yargıtay 12. Hukuk Dairesi, azami miktar, tarih, el yazısı ve eş rızası bulunmayan icra kefaletini geçersiz saymıştır (15.06.2017, E.2017/4099, K.2017/9461).

### 3.5. Anayasaya uygunluk

Anayasa Mahkemesi, m.584 ile m.603'te yer alan "ve eşin rızasına" ibaresinin iptali istemini reddetmiştir (26.12.2013, E.2013/57, K.2013/162; RG 12.12.2014, S. 29203).

## 4. Eşin Rızasının Aranmadığı Hâller (TBK m.584/3)

Ticari kredilerin büyük bölümünde eş rızası aranmaz; ancak bu sonuç kefilin sıfatına ve kefaletin konusuna bağlıdır. Maddenin ilk hâli ticari hayatı yavaşlattığı gerekçesiyle eleştirilmiş, 28.03.2013 tarihli ve 6455 sayılı Kanun'un 77. maddesiyle (RG 11.04.2013) eklenen üçüncü fıkra aşağıdaki istisnaları getirmiştir.

- Ticaret siciline kayıtlı ticari işletmenin sahibi. Kefalet işletmeyle ilgili olmalıdır.
- Ticaret şirketinin ortağı veya yöneticisi. Kefalet şirketle ilgili olmalıdır.
- Esnaf ve sanatkârlar siciline kayıtlı esnaf veya sanatkâr. Kefalet mesleki faaliyetle ilgili olmalıdır.
- 5570 sayılı Kanun kapsamındaki faiz destekli krediler. Kredinin bu Kanun kapsamında kullandırılması gerekir.
- Tarım kredi, tarım satış, esnaf ve sanatkârlar kredi ve kefalet kooperatifleri ile kamu kurum ve kuruluşlarınca kooperatif ortaklarına kullandırılan krediler. Kredinin kooperatif ortağına kullandırılması gerekir.

Uygulamada üç nokta belirleyicidir:

- Sıfat kefalet tarihinde aranır. Kefilin sözleşme tarihinde borçlu şirketin ortağı olması yeterlidir. Adana Bölge Adliye Mahkemesi 9. Hukuk Dairesi, sonradan ortaklıktan ayrıldığını savunan kefil bakımından eş rızası aranmayacağını ve kefaletin geçerli olduğunu kabul etmiştir (11.03.2026, E.2023/188, K.2026/532).
- Kefalet, kefilin kendi işletmesi veya şirketiyle ilgili olmalıdır. Yargıtay 11. Hukuk Dairesi, kefilin kendi şirketinin borcu için kefalet vermediği bir olayda istisnanın uygulanamayacağına ve eş rızası bulunmadığından kefaletin geçersiz olduğuna karar vermiştir (26.10.2022, E.2021/3353, K.2022/7428). Şirket kredisine kefil olan aile bireyi ya da üçüncü kişi bakımından da genel kural geçerlidir.
- İstisna yalnızca eş rızasını kaldırır. m.583'teki el yazısı ve azami miktar koşulları şirket ortağı ve yöneticisi bakımından da aynen aranır.

İstisna, yürürlüğe girmesinden önce kurulan kefaletleri kendiliğinden geçerli kılmaz; geçerlilik, kefaletin kurulduğu tarihteki hukuka göre belirlenir.

## 5. Başka Ad Altında Verilen Kişisel Güvenceler ve Aval (TBK m.603)

Belgenin başlığını değiştirmek kefalet hükümlerinden kaçınmayı sağlamaz. m.603 uyarınca kefaletin şekline, kefil olma ehliyetine ve eşin rızasına ilişkin hükümler, gerçek kişilerce kişisel güvence verilmesine ilişkin olarak başka ad altında yapılan diğer sözleşmelere de uygulanır.

### 5.1. Garanti ve borca katılma

Bir gerçek kişinin "garantör", "müşterek borçlu" veya benzeri bir sıfatla imzaladığı taahhüt, teminat amacı taşıdığı ölçüde aynı geçerlilik denetimine tabidir. Yargıtay 3. Hukuk Dairesi, asıl borçlunun babası tarafından imzalanan sözleşmeyi borca katılma olarak nitelendirmiş ve m.603 gereğince kefalet şekline uyulmadığından geçersiz saymıştır (01.07.2025, E.2024/2835, K.2025/3756). Nitelendirmede belgenin başlığı değil, taahhüdün asıl borca bağlı olup olmadığı esas alınır. Hukuk Genel Kurulu, 818 sayılı Kanun dönemine ilişkin bir uyuşmazlıkta bu ölçütle kefalet saydığı taahhüdü, sorumluluk miktarı gösterilmediği için geçersiz bulmuştur (23.05.2019, E.2017/1731, K.2019/608). m.603 yalnızca gerçek kişileri kapsar; tüzel kişilerin verdiği garantiler bu denetimin dışındadır.

### 5.2. Aval

Kambiyo senedi üzerindeki aval bakımından sonuç farklıdır. Yargıtay İçtihatları Birleştirme Büyük Genel Kurulu, m.584'teki eş rızası koşulunun m.603 yoluyla avalde uygulanmayacağına oy çokluğuyla karar vermiştir (20.04.2018, E.2017/4, K.2018/5; RG 16.10.2018, S. 30567). Krediyle birlikte alınan bonoya aval veren kişi, eş rızasının bulunmadığını ileri sürerek sorumluluktan kurtulamaz. Karar öğretide eleştirilmiş olmakla birlikte bağlayıcıdır.

Bu ayrım, bankaların kefaletin yanında avalli bono almasının hukuki sebebini de açıklar. Tüketici işlemlerinde ise 6502 sayılı Kanun'un senet ve şahsi teminatlara ilişkin özel hükümleri (m.4/5 ve m.4/6) ayrıca gözetilmelidir.

## 6. Kefilin Sorumluluğunun Sınırı ve Süresi

Geçerli bir kefalette dahi kefilin sorumluluğu miktar ve süre bakımından sınırlıdır; banka talebinin bu sınırlar içinde kalıp kalmadığı ayrıca denetlenmelidir.

### 6.1. Azami miktar

Kefil her durumda kefalet sözleşmesinde belirtilen azami miktara kadar sorumludur (m.589/1). Aksi kararlaştırılmamışsa bu sınırın içinde asıl borç ile borçlunun kusur veya temerrüdünün yasal sonuçları, kefile zamanında bildirilmiş olmak kaydıyla takip ve dava masrafları, işlemiş bir yıllık ve işlemekte olan yılın akdi faizleri yer alır (m.589/2). Asıl borcun hükümsüzlüğünden doğan zarardan veya ceza koşulundan kefili sorumlu tutan anlaşmalar kesin olarak hükümsüzdür (m.589/4).

### 6.2. Müteselsil kefalet

Müteselsil kefilde alacaklı, borçluyu takip etmeden ve taşınmaz rehnini paraya çevirmeden kefile başvurabilir. Bunun için borçlunun ifada gecikmesi ve ihtarın sonuçsuz kalması ya da açıkça ödeme güçsüzlüğü içinde olması gerekir (m.586/1). Alacak teslime bağlı taşınır rehni veya alacak rehniyle güvenceye alınmışsa kural olarak önce rehne başvurulur (m.586/2).

### 6.3. On yıllık süre

Gerçek kişinin verdiği her türlü kefalet, sözleşmenin kurulmasından itibaren on yılın geçmesiyle kendiliğinden ortadan kalkar (m.598/3). Süre, en erken kefaletin sona ermesinden bir yıl önce yapılacak ve kefalet şekline uygun yazılı bir açıklamayla, azami on yıllık yeni bir dönem için uzatılabilir (m.598/5). Uzun vadeli ve yenilenen kredi ilişkilerinde bu sürenin takibi banka bakımından ayrı bir yükümlülüktür.

### 6.4. Tüketici kredileri

6502 sayılı Kanun m.4/6 uyarınca tüketicinin edimlerine karşılık alınan şahsi teminatlar, hangi ad altında olursa olsun adi kefalet sayılır. Sözleşmede "müteselsil kefil" yazması bu sonucu değiştirmez; banka kural olarak önce asıl borçluya başvurmak zorundadır (TBK m.585).

### 6.5. Fer'îlik

Asıl borç herhangi bir sebeple sona erdiğinde kefil de borcundan kurtulur (m.598/1).

## 7. Geçersizliğin İleri Sürülmesi

Şekil ve rıza koşulları geçerlilik şartıdır; eksiklik hâlinde kefalet baştan itibaren hüküm doğurmaz. Eksikliğin mahkemece kendiliğinden gözetilip gözetilmeyeceği konusunda Yargıtay 11. Hukuk Dairesinin kararları aynı yönde değildir. Daire, 26.10.2022 tarihli kararında eş rızasının bulunmadığı savunmasını itiraz niteliğinde görmüş ve ilk kez temyizde ileri sürülmesine rağmen dikkate almıştır (E.2021/3353, K.2022/7428, oy çokluğuyla). 15.02.2024 tarihli kararında ise davalıların ileri sürmediği eş rızası eksikliğinin kendiliğinden gözetilemeyeceği sonucuna varmıştır (E.2022/7015, K.2024/1137).

Bu görüş ayrılığı ve icra hukukundaki süreler karşısında, kefilin savunmayı ilk aşamada ve açıkça ileri sürmesi gerekir.

- İlamsız takipte itiraz. Banka çoğunlukla genel haciz yoluyla takip başlatır. Kefil, ödeme emrinin tebliğinden itibaren yedi gün içinde icra dairesine itiraz etmelidir (İİK m.62). İtiraz takibi durdurur.
- İtirazın iptali veya kaldırılması. Banka bir yıl içinde itirazın iptali davası açabilir (İİK m.67) ya da koşulları varsa icra mahkemesinden itirazın kaldırılmasını isteyebilir (İİK m.68, 68/b). Kefaletin geçerliliği bu yargılamada incelenir.
- Menfi tespit ve istirdat. İtiraz süresi kaçırılmışsa kefil borçlu olmadığının tespitini dava yoluyla isteyebilir; ödeme yapılmışsa bir yıl içinde istirdat davası açılabilir (İİK m.72).
- Kambiyo takibi. Takip avalli bir bonoya dayanıyorsa kefalete özgü eş rızası savunması dinlenmez. Bu takipte [itiraz ve şikâyet süreleri](blog:kambiyo-senetlerine-ozgu-haciz-yolunda-odeme-emrine-itiraz-ve-sikayet) de farklıdır.

### 7.1. Dürüstlük kuralı sınırı

Geçersizlik savunması her durumda korunmaz. Yargıtay 11. Hukuk Dairesi, genel kredi sözleşmesinden yaklaşık üç yıl sonra eşlerinin sözleşmeye muvafakat ettiğini yazılı olarak beyan eden kefillerin, başlangıçtaki rıza eksikliğine dayanmasını hakkın kötüye kullanılması saymıştır (13.05.2024, E.2022/7587, K.2024/3858). Hukuk Genel Kurulu da, borçlu şirketin ortağı ve yöneticisi olan ve "müteselsil kefil" ibaresini kendi el yazısıyla yazan kefilin diğer unsurlardaki el yazısı eksikliğine dayanmasını dürüstlük kuralına aykırı bulan direnme kararını oy çokluğuyla yerinde görmüştür (27.09.2022, E.2020/(19)11-356, K.2022/1160).

Bu kararlar, sonradan verilen onayın kefaleti kendiliğinden geçerli kılmayacağı kuralını kaldırmamakta; kefilin borçlu şirketteki konumunun ve sonraki beyanlarının savunmayı etkisiz bırakabileceğini göstermektedir.

## 8. Uygulama İçin Kontrol Listesi

### 8.1. Alacaklı bakımından (sözleşme kurulurken)

- Azami miktar, kefalet tarihi ve müteselsil kefil ibaresinin kefilin kendi el yazısıyla yazıldığının imza anında teyidi.
- Kefilin medeni hâlinin güncel nüfus kaydıyla belirlenmesi; evliyse eşin yazılı rızasının kefaletten önce veya aynı anda alınması.
- m.584/3 istisnasına dayanılıyorsa, kefalet tarihindeki ortaklık veya yöneticilik sıfatını gösteren sicil kaydının dosyada bulundurulması.
- Her limit artışında yeni el yazılı beyan ve gerekiyorsa yeni eş rızası.
- On yıllık sürenin takibi; uzatma beyanının son yıl içinde ve kefalet şekline uygun alınması.
- Belgenin adı garanti veya borca katılma olsa da gerçek kişi bakımından aynı koşulların aranması.

### 8.2. Kefil bakımından (talep veya takip geldiğinde)

- Sözleşme aslının veya onaylı örneğinin incelenmesi; miktar, tarih ve müteselsil kefil ibaresindeki yazının kime ait olduğunun belirlenmesi.
- Kefalet tarihindeki medeni hâl ile eş rızasının tarihinin karşılaştırılması.
- Kefalet tarihinde borçlu şirkette ortaklık veya yöneticilik sıfatının bulunup bulunmadığının tespiti.
- Talep edilen tutarın azami miktarı aşıp aşmadığının, faiz ve masraf kalemlerinin m.589 sınırları içinde kalıp kalmadığının denetimi.
- Kefaletin kurulmasından itibaren on yılın dolup dolmadığının hesaplanması.
- Ödeme emri tebliğ edilmişse yedi günlük itiraz süresinin kaçırılmaması.
- Sonradan imzalanmış muvafakat, teyit veya borç ikrarı niteliğindeki belgelerin gözden geçirilmesi.

## Kaynakça

### Mevzuat

- 6098 sayılı Türk Borçlar Kanunu, Resmî Gazete, 4 Şubat 2011, S. 27836 (m.581 ilâ 603).
- 6101 sayılı Türk Borçlar Kanununun Yürürlüğü ve Uygulama Şekli Hakkında Kanun, Resmî Gazete, 4 Şubat 2011, S. 27836 (m.1).
- 6455 sayılı Gümrük Kanunu ile Bazı Kanun ve Kanun Hükmünde Kararnamelerde Değişiklik Yapılmasına Dair Kanun, Resmî Gazete, 11 Nisan 2013 (m.77).
- 6502 sayılı Tüketicinin Korunması Hakkında Kanun, Resmî Gazete, 28 Kasım 2013, S. 28835 (m.4).
- 5070 sayılı Elektronik İmza Kanunu, Resmî Gazete, 23 Ocak 2004, S. 25355 (m.5).
- 2004 sayılı İcra ve İflas Kanunu, Resmî Gazete, 19 Haziran 1932, S. 2128 (m.62, 67, 68, 68/b, 72).
- 4721 sayılı Türk Medeni Kanunu (m.2).

### Yargı kararları

- Anayasa Mahkemesi, 26.12.2013, E.2013/57, K.2013/162, Resmî Gazete, 12 Aralık 2014, S. 29203.
- Yargıtay İçtihatları Birleştirme Büyük Genel Kurulu, 20.04.2018, E.2017/4, K.2018/5, Resmî Gazete, 16 Ekim 2018, S. 30567.
- Yargıtay Hukuk Genel Kurulu, 27.09.2022, E.2020/(19)11-356, K.2022/1160.
- Yargıtay Hukuk Genel Kurulu, 23.05.2019, E.2017/1731, K.2019/608.
- Yargıtay 3. Hukuk Dairesi, 30.09.2025, E.2025/3440, K.2025/4430, Resmî Gazete, 30 Aralık 2025, S. 33123.
- Yargıtay 3. Hukuk Dairesi, 01.07.2025, E.2024/2835, K.2025/3756.
- Yargıtay 11. Hukuk Dairesi, 13.05.2024, E.2022/7587, K.2024/3858.
- Yargıtay 11. Hukuk Dairesi, 15.02.2024, E.2022/7015, K.2024/1137.
- Yargıtay 11. Hukuk Dairesi, 26.10.2022, E.2021/3353, K.2022/7428.
- Yargıtay 12. Hukuk Dairesi, 16.03.2023, E.2023/740, K.2023/1758.
- Yargıtay 12. Hukuk Dairesi, 15.06.2017, E.2017/4099, K.2017/9461.
- Yargıtay 19. Hukuk Dairesi, 09.10.2017, E.2016/10999, K.2017/6682.
- Yargıtay 19. Hukuk Dairesi, 11.12.2019, E.2018/375, K.2019/5520.
- Adana Bölge Adliye Mahkemesi 9. Hukuk Dairesi, 11.03.2026, E.2023/188, K.2026/532.

### Literatür

- Helvacı, Mehmet / Aksu Özkan, Raziye: "Yargıtay İçtihadı Birleştirme Genel Kurul Kararı Işığında Avalde Eşin Rızasının Gerekliliğinin Değerlendirilmesi", Marmara Üniversitesi Hukuk Fakültesi Hukuk Araştırmaları Dergisi, C. 25, S. 2.
- Özen, Burak: "Tüketici Kredilerinde Kefaletin Geçerlilik Koşulları", On İki Levha Yayıncılık, 2021, s. 438-443.
- Üçer, Mehmet / Ayli, Ali: "Avalde Eşin Rızası Sorunu ve Rızanın Aranmayacağına İlişkin İçtihadı Birleştirme Kararının Eleştirisi", Dicle Üniversitesi Hukuk Fakültesi Dergisi, 2019.
- Yalçınduran, Türker: "Kefalet Sözleşmesinde Eşin Rızasına ve Bu Rızanın Türk Borçlar Kanunu'nun 603. Maddesi Gereğince Gerçek Kişilerin Taraf Olduğu Kişisel Güvence Verilmesine İlişkin Diğer Sözleşmelerde de Bulunmasına Dair Türk Borçlar Kanunu'nda Yapılan Düzenlemenin Değerlendirilmesi", İstanbul Üniversitesi Hukuk Fakültesi Mecmuası, C. LXXIV, S. 1, 2016.`,
  },
  {
    slug: "kambiyo-senetlerine-ozgu-haciz-yolunda-odeme-emrine-itiraz-ve-sikayet",
    guide: true,
    updated: "2026-12-06",
    answer: "Çek, bono veya poliçeye dayanan icra takibinde itiraz süresi, ödeme emrinin tebliğinden itibaren beş gündür. İtiraz icra dairesine değil, icra mahkemesine dilekçeyle yapılır. İtiraz takibi kendiliğinden durdurmaz; yalnızca satışı engeller, haciz ve diğer işlemler devam eder. Takibin durması için icra mahkemesinin geçici durdurma kararı vermesi veya itirazı kabul etmesi gerekir.",
    date: "2026-11-30",
    category: "icra",
    lang: "tr",
    related: ["kredi-sozlesmelerinde-kefaletin-gecerlilik-sartlari-ve-esin-rizasi", "hgs-ihlalli-gecis-borclari-ve-icra-takipleri-6001-m30"],
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Kambiyo senetlerine özgü haciz yolu, 2004 sayılı İcra ve İflas Kanunu'nun (İİK) 167 ilâ 170/b maddelerinde düzenlenmiştir. Alacağı çek, poliçe veya bonoya dayanan alacaklı, alacak rehinle temin edilmiş olsa bile bu yola başvurabilir (m.167). Kanun koyucu, kambiyo senedinin tedavül kabiliyetini ve senede duyulan güveni korumak amacıyla bu takip yolunda borçlunun savunma imkânlarını süre, merci ve ispat bakımından daraltmıştır.

Uygulamada hak kayıpları çoğu kez genel haciz yolundaki kuralların bu takipte de geçerli sanılmasından doğar. Yedi günü bulunduğunu ve icra dairesine yapacağı itirazın takibi durduracağını düşünen borçlu, durumu fark ettiğinde beş günlük süre dolmuş ve takip kesinleşmiştir. Bu yazıda, ödeme emrinin tebliğinden sonra başvurulabilecek itiraz ve şikâyet yolları, bunların ispatı, tazminat riskleri ve sürenin kaçırılması hâlinde geriye kalan imkânlar ele alınmaktadır.

> Bu yazı genel bilgilendirme amacıyla hazırlanmıştır ve hukuki danışmanlık niteliği taşımaz. Süreler kısa ve hak düşürücü olduğundan, ödeme emri tebliğ alındığında somut dosyanın gecikmeksizin bir avukatla değerlendirilmesi gerekir. Metin, 30 Kasım 2026 tarihinde yürürlükte olan mevzuata göre yazılmıştır.

## 2. Takip Yolunun Ayırt Edici Özellikleri

Alacaklı, takip talebine senedin aslını ve borçlu sayısı kadar onaylı örneğini ekler (m.167). İcra müdürü senedin kambiyo senedi olduğunu ve vadesinin geldiğini görürse, senet örneğiyle birlikte borçluya ödeme emri gönderir (m.168). Genel haciz yolundan farklar şunlardır.

- Ödeme süresi. Genel haciz yolunda 7 gün, kambiyo takibinde 10 gündür.
- İtiraz süresi. Genel haciz yolunda 7 gün, kambiyo takibinde 5 gündür.
- İtirazın yapılacağı yer. Genel haciz yolunda icra dairesi, kambiyo takibinde icra mahkemesidir.
- İtirazın şekli. Genel haciz yolunda dilekçeyle veya sözlü olarak, kambiyo takibinde yalnızca dilekçeyle yapılır.
- İtirazın takibe etkisi. Genel haciz yolunda takip kendiliğinden durur. Kambiyo takibinde satış dışındaki işlemler durmaz; durdurma mahkeme kararına bağlıdır.

Genel haciz yoluna ilişkin 61. maddenin ikinci ilâ beşinci fıkraları ile 62 ilâ 72. maddeler, bu faslın hükümlerine aykırı olmadıkça kambiyo takibinde de uygulanır (m.170/b). Gecikmiş itiraz, itiraz sebepleriyle bağlılık, menfi tespit ve istirdat davaları bu atıf sayesinde kambiyo takibinde de gündeme gelir.

## 3. Ödeme Emri ve Süreler

Ödeme emri, borçlunun elindeki bütün imkânları ve bunların sürelerini tek belgede gösterir. İİK m.168 uyarınca ödeme emrinde şu ihtarlar yer alır:

- Borcun ve takip giderlerinin on gün içinde icra dairesinin banka hesabına ödenmesi (bent 2).
- Senet kambiyo senedi niteliğini taşımıyorsa beş gün içinde icra mahkemesine şikâyet edilmesi (bent 3).
- Senetteki imza borçluya ait değilse, bunun beş gün içinde ve açıkça icra mahkemesine dilekçeyle bildirilmesi; aksi hâlde imzanın bu takip yolunda borçludan sadır sayılacağı (bent 4).
- Borçlu olunmadığı, borcun ödendiği veya ertelendiği, alacağın zamanaşımına uğradığı yahut icra dairesinin yetkisiz olduğu iddialarının, sebepleriyle birlikte beş gün içinde icra mahkemesine dilekçeyle bildirilmesi (bent 5).
- İtiraz edilmez ve borç ödenmezse on gün içinde, itiraz reddedilirse üç gün içinde mal beyanında bulunulması; aksi hâlde hapisle tazyik (bent 6).

Beş günlük süre, imzaya itiraz, borca itiraz, yetki itirazı ve kambiyo hukukuna ilişkin şikâyet bakımından ortaktır. Bu başvuruların tamamı aynı dilekçede ileri sürülebilir.

### 3.1. Sürenin hesabı

Gün olarak belirlenen sürelerde tebliğ günü hesaba katılmaz; son gün resmî tatile rastlarsa süre tatili izleyen ilk iş gününde sona erer (İİK m.19). Örnek olarak ödeme emri 1 Aralık 2026 Salı günü tebliğ edilmişse, beş günlük süre 2 Aralık'ta işlemeye başlar. Beşinci gün 6 Aralık Pazar gününe rastladığından süre 7 Aralık 2026 Pazartesi günü mesai bitiminde dolar. Aynı tebligatta on günlük ödeme süresi 11 Aralık 2026 Cuma günü sona erer.

### 3.2. Elektronik tebligat

Elektronik tebligat adresine gönderilen ödeme emri, adrese ulaştığı tarihi izleyen beşinci günün sonunda tebliğ edilmiş sayılır (7201 sayılı Tebligat Kanunu m.7/a, dördüncü fıkra). İtiraz süresi tebligatın açıldığı gün değil, bu kanuni tarihten sonra işlemeye başlar. Örneğin 27 Kasım 2026 Cuma günü elektronik adrese ulaşan ödeme emri 2 Aralık 2026 Çarşamba günü sonunda tebliğ edilmiş sayılır ve itiraz süresi 7 Aralık 2026 Pazartesi günü dolar. Anayasa Mahkemesi, hükümdeki "tarihi izleyen beşinci günün sonunda" ibaresine yönelik iptal talebini 17.06.2025 tarihli ve E.2025/137, K.2025/129 sayılı kararıyla reddetmiştir.

Tebligatın okunmamış olması sürenin işlemesine engel değildir. Elektronik tebligat adresi bulunan şirketlerde kutunun düzenli izlenmemesi, sürenin fark edilmeden geçmesine yol açabilmektedir.

### 3.3. Usulsüz tebligat

Tebliğ usulüne aykırı yapılmış olsa bile muhatap tebliğe muttali olmuşsa tebligat geçerli sayılır ve muhatabın beyan ettiği tarih tebliğ tarihi kabul edilir (Tebligat Kanunu m.32). Ödeme emrinin usulsüz tebliğ edildiğini öğrenen borçlu, bu hususu icra mahkemesine şikâyet yoluyla bildirerek tebliğ tarihinin düzeltilmesini ister (İİK m.16). Şikâyet süresi öğrenme tarihinden itibaren yedi gündür; ancak itirazların da öğrenme tarihinden itibaren beş gün içinde ve aynı dilekçeyle sunulması, sürenin tartışma konusu olmasını önler.

## 4. İtirazın Mercii, Şekli ve Takibe Etkisi

### 4.1. Merci ve şekil

İtiraz, takibin yürütüldüğü icra dairesinin bağlı olduğu icra mahkemesine dilekçeyle yapılır (m.168, bent 4 ve 5; m.169; m.170). Genel haciz yolundan farklı olarak icra dairesine yapılan beyan veya sözlü itiraz bu takipte sonuç doğurmaz; öğretide de sözlü itirazın geçersiz olduğu ve takibin kesinleşmesine engel olmadığı belirtilmektedir (Helvacı, 2013).

Dilekçenin içeriği bakımından üç noktaya dikkat edilmelidir:

- Borca itiraz sebepleriyle birlikte bildirilir (m.168, bent 5). Borçlu sonraki aşamada itiraz sebeplerini değiştiremez ve genişletemez; bunun tek istisnası senet metninden anlaşılan hususlardır (m.63, m.170/b atfıyla).
- Borcun yalnızca bir kısmına itiraz eden borçlu, itiraz ettiği kısmı ve miktarı açıkça göstermek zorundadır; aksi hâlde itiraz edilmemiş sayılır (m.62, dördüncü fıkra).
- İmzanın borçluya ait olmadığı ayrıca ve açıkça ileri sürülmelidir. Yalnızca "borcum yoktur" denilmesi imza itirazı sayılmaz ve imza bu takip bakımından kabul edilmiş olur (m.168, bent 4).

### 4.2. Takibe etkisi

Borca itiraz da imzaya itiraz da satıştan başka icra takip işlemlerini durdurmaz (m.169; m.170). İtiraz süresinde yapılmış olsa bile, ödeme süresi dolduktan sonra alacaklı haciz isteyebilir; borçlunun banka hesaplarına, araçlarına ve taşınmazlarına haciz konulabilir.

Takibin durması iki ihtimalde mümkündür. Birincisi, icra mahkemesinin itiraz hakkındaki kararına kadar takibi geçici olarak durdurmasıdır:

- Borca itirazda mahkeme, dilekçeye eklenen belgelerden borcun ödendiği veya ertelendiği, senet metninden zamanaşımının gerçekleştiği, borçlunun borçlu olmadığı yahut icra dairesinin yetkisiz olduğu kanaatine varırsa geçici durdurma kararı verebilir (m.169/a).
- İmzaya itirazda mahkeme, dilekçe ve eklerinden itirazı ciddi görürse, alacaklıya tebligat yapılmasını beklemeden evrak üzerinden geçici durdurma kararı verebilir (m.170).

İkincisi, itirazın kabulüdür; itirazın kabulü kararıyla takip durur ve alacaklının genel mahkemede dava açma hakkı saklı kalır (m.169/a; m.170).

Geçici durdurma kararı dilekçeye eklenen belgeler üzerinden verildiğinden, ödeme belgesi, ibraname, protokol veya imza örnekleri gibi delillerin dilekçeyle birlikte sunulması ve geçici durdurma talebinin açıkça yazılması gerekir. Belge eklenmeden verilen dilekçe süreyi korur, ancak haczin devamına engel olmaz.

## 5. Borca İtiraz

### 5.1. Sebepler ve ispat

Borca itiraz, borçlunun borçlu olmadığı, borcun ödendiği (itfa), alacaklının süre verdiği (imhal) veya alacağın zamanaşımına uğradığı iddialarını kapsar (m.168, bent 5). İcra mahkemesi tarafları en geç otuz gün içinde duruşmaya çağırır ve itirazı, borcun bulunmadığının yahut itfa veya imhal edildiğinin resmî veya imzası ikrar edilmiş bir belgeyle ispatlanması hâlinde kabul eder (m.169/a).

İcra mahkemesi sınırlı yetkili bir mercidir; bu aşamada tanık dinlenmez, ticari defter ve hesap incelemesine dayalı geniş bir yargılama yapılmaz. Uygulamada kabul gören belgeler arasında alacaklı imzalı ibraname ve makbuzlar, banka dekontları (senede açıkça bağlanabildiği ölçüde), taraflar arasındaki protokoller ve mahkeme veya icra dairesi önündeki ikrarlar yer alır. Belgeye dayanmayan savunmaların yeri icra mahkemesi değil, genel mahkemede açılacak menfi tespit davasıdır.

Borçlunun sunduğu belgedeki imzayı alacaklı inkâr ederse, mahkeme imza incelemesi yapar (m.68/a usulü). İmzanın alacaklıya ait olduğu anlaşılırsa itiraz kabul edilir ve alacaklı, belgenin ilişkin olduğu değerin yüzde onu oranında para cezasına mahkûm edilir (m.169/a).

### 5.2. Zamanaşımı

Bonoda düzenleyene karşı ileri sürülecek talepler vadeden itibaren üç yılda zamanaşımına uğrar (6102 sayılı Türk Ticaret Kanunu, TTK, m.749; m.778 atfıyla). Çekte hamilin başvuru hakkı, ibraz süresinin bitiminden itibaren üç yıl geçmekle zamanaşımına uğrar (TTK m.814); altı aylık eski süre 2012 yılında 6273 sayılı Kanun'la üç yıla çıkarılmıştır.

Takipten önce gerçekleşen zamanaşımı beş günlük süre içinde borca itiraz olarak ileri sürülmelidir. Senetteki tarihe göre zamanaşımı itirazı yerinde görünüyorsa, alacaklı zamanaşımının kesildiğini veya durduğunu resmî veya imzası ikrar edilmiş bir belgeyle ispat edemediği takdirde itiraz kabul edilir (m.169/a). Takibin kesinleşmesinden sonra gerçekleşen zamanaşımı ise süreye bağlı olmaksızın icra mahkemesinde ileri sürülebilir (m.71, ikinci fıkra; m.33/a atfıyla).

### 5.3. Teminat senedi iddiası

Uygulamada sık karşılaşılan bir savunma, senedin bir sözleşmenin teminatı olarak verildiği ve teminat altına alınan riskin gerçekleşmediğidir. Yargıtay Hukuk Genel Kurulu'na göre teminat iddiası senet metninden anlaşılmıyorsa temel ilişkiye dayanan kişisel bir def'idir ve borca itiraz olarak ileri sürülür; senedin hangi ilişkinin teminatı olduğu, senedin üzerindeki veya arkasındaki yazılarla yahut ayrı bir yazılı belgeyle ispatlanmalıdır (HGK, 10.05.2023, E.2022/12-707, K.2023/423; HGK, 28.03.2018, E.2017/12-1140, K.2018/563). Ayrı bir belgeye dayanılıyorsa, belgenin takip konusu senede vade, düzenleme tarihi ve tutar belirtilerek açıkça atıf yapması aranır (HGK, 22.06.2021, E.2017/12-357, K.2021/824). Buna karşılık senet üzerindeki teminat kaydı ödeme vaadini koşula bağlıyorsa senet kambiyo senedi niteliğini yitirir ve takibin m.170/a uyarınca iptali gündeme gelir (bkz. 7).

Bu içtihat öğretide eleştirilmiştir. Teminat amacıyla düzenlenen kambiyo senetleri ile diğer hukuki sebeplerle düzenlenenler arasında ayrım yapılmasının yasal dayanağının bulunmadığı ileri sürülmektedir (Aydın, 2024); konunun soyutluk ilkesi bakımından değerlendirmesi için Karıksız (2022) çalışmasına bakılabilir. Mevcut içtihat karşısında, teminat senedi düzenlenirken senedin hangi sözleşmenin teminatı olduğunun senet üzerine yazılması veya senedi tutar, vade ve düzenleme tarihiyle tanımlayan imzalı bir protokol yapılması gerekir.

### 5.4. Kişisel def'ilerin sınırı

Senet ciro yoluyla el değiştirmişse, borçlunun lehtarla arasındaki ilişkiden doğan def'ileri yeni hamile karşı ileri sürmesi kural olarak mümkün değildir; bunun istisnası, hamilin senedi iktisap ederken bile bile borçlunun zararına hareket etmiş olmasıdır (TTK m.687). Bu nedenle malın teslim edilmediği veya hizmetin ayıplı olduğu yönündeki savunmalar, senedi devralan üçüncü kişiye karşı çoğu kez sonuç vermez.

## 6. İmzaya İtiraz

İmzaya itiraz, borçlunun senetteki imzanın kendisine ait olmadığını ileri sürmesidir. Beş gün içinde ve açıkça yapılmayan imza itirazı sonradan icra mahkemesinde ileri sürülemez; senetteki imza bu takip yolunda borçludan sadır sayılır (m.168, bent 4).

### 6.1. İnceleme ve ispat yükü

İcra mahkemesi imza incelemesini 68/a maddesinin dördüncü fıkrasındaki usule göre yapar (m.170). Bu usulde karşılaştırmaya esas belgeler toplanır, gerektiğinde borçluya yazı ve imza yazdırılır ve bilirkişi incelemesine başvurulur.

İspat yükü alacaklıdadır. Hukuk Genel Kurulu, takibe girişen ve imzanın borçluya ait olduğunu ileri süren tarafın alacaklı olduğunu, bu iddiayı ispat külfetinin de alacaklıya düştüğünü kabul etmektedir (HGK, 26.04.2006, E.2006/12-259, K.2006/231; aynı yönde HGK, 11.03.2015, E.2013/12-1677, K.2015/1012). Bunun pratik sonucu, imzanın kime ait olduğu konusunda kesin kanaat bildirmeyen bir bilirkişi raporunun alacaklı aleyhine sonuç doğurmasıdır.

Senette birden fazla imza bulunuyorsa, imzalardan birinin sahte olması diğer imza sahiplerinin sorumluluğunu ortadan kaldırmaz (imzaların bağımsızlığı ilkesi, TTK m.677; Helvacı, 2013).

### 6.2. Sonuçlar

Mahkeme imzanın borçluya ait olmadığına kanaat getirirse itirazı kabul eder ve takip durur. Senedi takibe koymada kötü niyeti veya ağır kusuru bulunan alacaklı, takip konusu alacağın yüzde yirmisinden aşağı olmamak üzere tazminata ve alacağın yüzde onu oranında para cezasına mahkûm edilir (m.170).

Mahkeme imzanın borçluya ait olduğuna karar verirse itiraz reddedilir. Takip geçici olarak durdurulmuşsa borçlu, alacağın yüzde yirmisinden aşağı olmamak üzere inkâr tazminatına ve yüzde onu oranında para cezasına mahkûm edilir (m.170). Borçlunun menfi tespit veya istirdat davası açması hâlinde bu tazminat ve para cezasının tahsili dava sonuna kadar ertelenir; davayı kazanan taraf bakımından önceki tazminat ve para cezası kalkar.

İmza itirazı ile menfi tespit davasının birlikte yürütülmesi mümkündür, ancak iki yolda da kaybedilmesi iki ayrı tazminat sonucunu doğurabilir. Anayasa Mahkemesi, imzaya itirazı reddedilen ve ayrıca açtığı menfi tespit davasını da kaybeden borçlunun hem m.170 hem m.72 uyarınca tazminata mahkûm edilmesini mülkiyet hakkı yönünden incelemiş ve başvuruyu oyçokluğuyla kabul edilemez bulmuştur (Bekir Çığlı başvurusu, B. No: 2019/25805, 03.04.2024). Takibin geçici olarak durdurulduğu bir dosyada haksız imza inkârının maliyeti, tazminat ve para cezası birlikte alacağın en az yüzde otuzudur.

## 7. Kambiyo Hukuku Bakımından Şikâyet

Borca ve imzaya itirazdan ayrı olarak borçlu, takip dayanağı senedin kambiyo senedi niteliğini taşımadığını veya alacaklının kambiyo hukuku uyarınca takip hakkının bulunmadığını beş gün içinde icra mahkemesine şikâyet yoluyla bildirebilir (m.168, bent 3; m.170/a). Şikâyette incelenen, alacaklının bu takip yolunu kullanıp kullanamayacağıdır; borcun esası bu aşamada ele alınmaz.

Şikâyete konu olabilecek başlıca hâller şunlardır:

- Senedin zorunlu unsurları eksiktir. Bonoda "bono" veya "emre yazılı senet" ibaresi, kayıtsız ve şartsız belirli bir bedeli ödeme vaadi, lehtarın adı, düzenleme tarihi ve düzenleyenin imzası bulunmalıdır (TTK m.776 ve 777); çekin unsurları TTK m.780 ve 781'de düzenlenmiştir. Düzenleme tarihi bulunmayan veya ödeme vaadi şarta bağlanmış bir senet kambiyo senedi sayılmaz.
- Çek süresinde ibraz edilmemiştir. Çekten doğan başvuru hakkı, çekin süresinde ibraz edilmiş ve ödenmediğinin usulünce belirlenmiş olmasına bağlıdır (TTK m.796 ve 808).
- Takibi yapan kişi yetkili hamil değildir. Ciro zinciri kopuksa veya takibi yapan kişi senet üzerinde hak sahibi görünmüyorsa, alacaklının takip hakkı bulunmaz.

İcra mahkemesi, süresinde yapılmış bir şikâyet veya itiraz dolayısıyla önüne gelen işlerde, senedin kambiyo senedi niteliği taşımadığını veya alacaklının takip hakkının bulunmadığını kendiliğinden dikkate alarak takibi iptal edebilir (m.170/a, ikinci fıkra). Bu yetkinin iki sınırı vardır: başvurunun süresinde yapılmış olması gerekir ve borçlu imza inkârını geri almış yahut borcu kısmen veya tamamen kabul etmişse hüküm uygulanmaz.

Takibin bu nedenle iptali alacağı sona erdirmez. Alacaklı genel haciz yoluyla takip yapabilir veya dava açabilir; ancak kambiyo takibinin sağladığı hız ve ispat üstünlüğünü kaybeder.

## 8. Yetki İtirazı

İcra dairesinin yetkisi bakımından Hukuk Muhakemeleri Kanunu'nun (HMK) yetkiye ilişkin hükümleri kıyasen uygulanır; ayrıca takibe esas sözleşmenin yapıldığı yer icra dairesi de yetkilidir (İİK m.50). Kambiyo takibinde bu, kural olarak borçlunun yerleşim yeri (HMK m.6), birden fazla borçlu varsa bunlardan birinin yerleşim yeri (HMK m.7) ve senette gösterilen ödeme yeri (HMK m.10) icra dairelerinin yetkili olması anlamına gelir.

Yetki itirazı da beş gün içinde, esasa ilişkin itirazlarla birlikte icra mahkemesine yapılır (m.168, bent 5; m.50). Dilekçede yetkili icra dairesinin gösterilmesi gerekir. İcra mahkemesi önce yetki sorununu inceler ve taraflar duruşmaya gelmese bile gereken kararı verir (m.50; m.169/a).

Yetki itirazının kabulü borcu ortadan kaldırmaz; takip yetkili icra dairesinde sürdürülür. Bu nedenle esasa ilişkin itiraz ve şikâyetlerin de aynı dilekçede ileri sürülmesi gerekir.

## 9. Tazminat ve Para Cezası

Kambiyo takibinde itiraz, her iki taraf için de mali risk taşır. Kanun'un öngördüğü yaptırımlar aşağıda özetlenmiştir.

- Borca itirazın esasa ilişkin nedenlerle kabulü. Kötü niyeti veya ağır kusuru bulunan alacaklı, alacağın yüzde yirmisinden aşağı olmamak üzere tazminata mahkûm edilir (m.169/a).
- Borca itirazın reddi. Takip geçici olarak durdurulmuşsa borçlu, alacaklının talebi üzerine alacağın yüzde yirmisinden aşağı olmamak üzere tazminata mahkûm edilir (m.169/a).
- İmzaya itirazın kabulü. Senedi takibe koymada kötü niyeti veya ağır kusuru bulunan alacaklı, alacağın yüzde yirmisinden aşağı olmamak üzere tazminata ve yüzde onu oranında para cezasına mahkûm edilir (m.170).
- İmzaya itirazın reddi. Takip geçici olarak durdurulmuşsa borçlu, alacağın yüzde yirmisinden aşağı olmamak üzere inkâr tazminatına ve yüzde onu oranında para cezasına mahkûm edilir (m.170).
- Borçlunun sunduğu belgedeki imzanın alacaklı tarafından haksız inkârı. İmzanın alacaklıya ait olduğu anlaşılırsa alacaklı, belge değerinin yüzde onu oranında para cezasına mahkûm edilir (m.169/a).
- Menfi tespit davasının borçlu lehine sonuçlanması. Takibin haksız ve kötü niyetli olduğu anlaşılırsa alacaklı, alacağın yüzde yirmisinden aşağı olmamak üzere tazminata mahkûm edilir (m.72).
- Menfi tespit davasının alacaklı lehine sonuçlanması. İhtiyati tedbir nedeniyle alacağını geç alan alacaklı lehine, alacağın yüzde yirmisinden aşağı olmamak üzere tazminata hükmedilir (m.72).

İtirazı reddedilen borçlu aleyhine tazminata hükmedilmesi, Kanun'un metnine göre takibin geçici olarak durdurulmuş olmasına bağlıdır. Geçici durdurma borçluyu haciz baskısından korur, ancak itirazın reddi hâlinde tazminat sorumluluğunu da doğurur. Alacaklı aleyhine tazminat için ise itirazın kabul edilmesi yeterli değildir; alacaklının kötü niyetli veya ağır kusurlu olduğunun da ortaya konulması gerekir.

Tarafların genel mahkemede dava açması hâlinde (borçlu bakımından menfi tespit veya istirdat, alacaklı bakımından alacak davası) icra mahkemesinin hükmettiği tazminatın tahsili dava sonuna kadar ertelenir ve davayı kazanan taraf bakımından önceki tazminat kalkar (m.169/a; m.170).

## 10. Sürenin Kaçırılması Hâlinde Kalan Yollar

Beş günlük süre geçtiğinde takip kesinleşir ve icra mahkemesindeki itiraz yolu kapanır. Borçlunun bu aşamadan sonra başvurabileceği yollar aşağıdadır.

### 10.1. Gecikmiş itiraz

Kusuru olmaksızın bir engel nedeniyle süresinde itiraz edemeyen borçlu, engelin kalktığı günden itibaren üç gün içinde ve en geç paraya çevirme işlemi bitinceye kadar itiraz edebilir. Başvuruda mazeret ve delilleri ile itiraz sebepleri birlikte bildirilir (m.65; m.170/b atfıyla). Tebligatın geç fark edilmesi veya iş yoğunluğu kusursuz engel sayılmaz.

### 10.2. Usulsüz tebligat şikâyeti

Ödeme emri usulüne aykırı tebliğ edilmişse, tebliğ tarihinin düzeltilmesi istenerek itiraz süresi yeniden kazanılabilir (bkz. 3.3).

### 10.3. Menfi tespit davası

Borçlu, takip sırasında genel mahkemede borçlu olmadığının tespitini isteyebilir (m.72). Takipten sonra açılan menfi tespit davasında takip ihtiyati tedbirle durdurulamaz; borçlu ancak gecikmeden doğan zararları karşılamak ve alacağın yüzde on beşinden aşağı olmamak üzere teminat göstererek, icra veznesine giren paranın alacaklıya ödenmemesini isteyebilir. Menfi tespit davası genel hükümlere göre görülür ve icra mahkemesindeki dar inceleme sınırı burada geçerli değildir; bununla birlikte senede karşı ileri sürülen iddiaların kural olarak yazılı delille ispatı gerekir (HMK m.201). Ticari dava niteliğindeki menfi tespit ve istirdat davalarında dava açılmadan önce arabulucuya başvurulması dava şartıdır (TTK m.5/A; 7445 sayılı Kanun'la değişik).

### 10.4. İstirdat davası

Borçlu olmadığı parayı cebri icra tehdidi altında ödemek zorunda kalan kişi, ödeme tarihinden itibaren bir yıl içinde paranın geri verilmesini dava edebilir (m.72). Dava, takibi yapan icra dairesinin bulunduğu yer veya davalının yerleşim yeri mahkemesinde açılır.

### 10.5. Kesinleşmeden sonra itfa, imhal ve zamanaşımı

Takip kesinleştikten sonra borcun ödendiğini veya alacaklının süre verdiğini noterden onaylı veya imzası ikrar edilmiş bir belgeyle ispat eden borçlu, takibin iptalini veya ertelenmesini her zaman icra mahkemesinden isteyebilir; kesinleşmeden sonraki zamanaşımı iddiası da süreye bağlı değildir (m.71).

## 11. Kanun Yolu

İcra mahkemesinin itiraz hakkındaki kararına karşı, kanuni parasal sınırın üzerindeki işlerde, tebliğden itibaren iki hafta içinde istinaf yoluna başvurulabilir (m.363). İtirazın reddi kararına karşı istinafa başvurulması hiçbir icra işlemini durdurmaz; borçlunun takibi durdurabilmesi için m.33'ün üçüncü fıkrası uyarınca teminat göstermesi gerekir (m.169/a).

## 12. Ödeme Emri Tebliğ Edildiğinde Kontrol Listesi

- Tebliğ tarihini ve tebliğ şeklini belirleyin; elektronik tebligatta adrese ulaşma tarihine beş gün ekleyin.
- Beş günlük sürenin son gününü takvime işleyin ve dilekçeyi son güne bırakmayın.
- Senedin örneğini inceleyin: zorunlu unsurlar tam mı, vade gelmiş mi, zamanaşımı dolmuş mu, çek süresinde ibraz edilmiş mi?
- İmzanın size veya şirket yetkilisine ait olup olmadığını ve imza tarihindeki temsil yetkisini kontrol edin.
- Ödeme, ibra, erteleme veya teminat ilişkisini gösteren yazılı belgeleri toplayın.
- Takibin açıldığı icra dairesinin yetkili olup olmadığını değerlendirin.
- İtiraz ve şikâyetlerin tamamını tek dilekçede, sebepleri ve belgeleriyle birlikte icra mahkemesine sunun; geçici durdurma talebini ayrıca belirtin.
- Mal beyanı yükümlülüğünü gözden kaçırmayın: itiraz edilmemiş ve borç ödenmemişse süre on gün, itirazın reddi hâlinde üç gündür.
- İtirazın belgeyle ispatı mümkün değilse menfi tespit davası ve teminat imkânını değerlendirin.

## 13. Sıkça Sorulan Sorular

### Kambiyo senedine dayalı ödeme emrine kaç gün içinde itiraz edilir?

Ödeme emrinin tebliğinden itibaren beş gün içinde. Süre tebliğ gününü izleyen günden başlar; son gün resmî tatile rastlarsa izleyen ilk iş gününde dolar. Elektronik tebligatta tebliğ, adrese ulaşma tarihini izleyen beşinci günün sonunda yapılmış sayılır.

### İtiraz nereye yapılır?

Takibin yürütüldüğü icra dairesinin bağlı olduğu icra mahkemesine, dilekçeyle. İcra dairesine yapılan itiraz bu takip yolunda sonuç doğurmaz.

### İtiraz edilince haciz durur mu?

Kendiliğinden durmaz. İtiraz yalnızca satışı engeller; haciz ve diğer işlemler devam eder. Takibin durması için icra mahkemesinin geçici durdurma kararı vermesi veya itirazı kabul etmesi gerekir.

### Senetteki imza bana ait değilse ne yapmalıyım?

Beş gün içinde icra mahkemesine verilecek dilekçede imzanın size ait olmadığını açıkça belirtmeniz gerekir. İmzanın size ait olduğunu ispat yükü alacaklıdadır; ancak imza size ait çıkarsa ve takip geçici olarak durdurulmuşsa, alacağın en az yüzde yirmisi oranında tazminat ve yüzde onu oranında para cezası söz konusu olur.

### Senedi teminat olarak vermiştim; bunu ileri sürebilir miyim?

Sürebilirsiniz, ancak icra mahkemesinde bu iddia yalnızca senet üzerindeki kayıtla veya senede açıkça atıf yapan yazılı bir belgeyle ispat edilebilir. Böyle bir belge yoksa iddianın yeri menfi tespit davasıdır.

### Beş günlük süreyi kaçırdım; yapabileceğim bir şey var mı?

Kusursuz bir engel varsa gecikmiş itiraz, tebligat usulsüzse şikâyet yolu açıktır. Bunların dışında menfi tespit davası açılabilir; borç ödenmişse ödeme tarihinden itibaren bir yıl içinde istirdat davası açılabilir.

## 14. Sonuç

Kambiyo senetlerine özgü haciz yolunda borçlunun savunma imkânları genel haciz yoluna göre dardır. İtiraz süresi beş gündür, itiraz icra mahkemesine dilekçeyle yapılır, ispat kural olarak belgeye dayanır ve itiraz satış dışındaki işlemleri durdurmaz.

Borçlunun, ödeme emrini tebliğ aldığı günden itibaren hangi yola başvuracağını belirlemesi ve dilekçesini belgeleriyle birlikte sunması gerekir. Alacaklının takipten önce senedi zorunlu unsurlar, ciro zinciri, ibraz ve zamanaşımı yönünden denetlemesi ise takibin iptali ve tazminat riskini azaltır.

## Kaynakça

### Mevzuat

- 2004 sayılı İcra ve İflas Kanunu, Resmî Gazete, 19 Haziran 1932, S. 2128 (m.16, 19, 33, 33/a, 50, 61 ilâ 72, 167 ilâ 170/b, 363).
- 6102 sayılı Türk Ticaret Kanunu, Resmî Gazete, 14 Şubat 2011, S. 27846 (m.5/A, 677, 687, 749, 776 ilâ 781, 796, 808, 814).
- 6100 sayılı Hukuk Muhakemeleri Kanunu, Resmî Gazete, 4 Şubat 2011, S. 27836 (m.6, 7, 10, 201).
- 7201 sayılı Tebligat Kanunu, Resmî Gazete, 19 Şubat 1959, S. 10139 (m.7/a, 32).
- 7445 sayılı İcra ve İflas Kanunu ile Bazı Kanunlarda Değişiklik Yapılmasına Dair Kanun, Resmî Gazete, 5 Nisan 2023, S. 32154.

### Yargı kararları

- Anayasa Mahkemesi, E.2025/137, K.2025/129, 17.06.2025 (Tebligat Kanunu m.7/a, dördüncü fıkra).
- Anayasa Mahkemesi, Bekir Çığlı başvurusu, B. No: 2019/25805, 03.04.2024, Resmî Gazete, 7 Haziran 2024, S. 32569.
- Yargıtay Hukuk Genel Kurulu, 10.05.2023, E.2022/12-707, K.2023/423.
- Yargıtay Hukuk Genel Kurulu, 22.06.2021, E.2017/12-357, K.2021/824.
- Yargıtay Hukuk Genel Kurulu, 28.03.2018, E.2017/12-1140, K.2018/563.
- Yargıtay Hukuk Genel Kurulu, 11.03.2015, E.2013/12-1677, K.2015/1012.
- Yargıtay Hukuk Genel Kurulu, 26.04.2006, E.2006/12-259, K.2006/231.

### Literatür

- Aydın, Alihan: "Kambiyo Senetleri Teminat Amacıyla Düzenlenemez mi? Yargıtay'ın (Özellikle 12. Hukuk Dairesi'nin) İçtihadının Eleştirisi", TBB Dergisi, S. 173, 2024, s. 261-299.
- Helvacı, Mehmet: "Kambiyo Senetlerine Özgü Takip Yolları", İstanbul Üniversitesi Hukuk Fakültesi Mecmuası, C. LXXI, S. 2, 2013, s. 165-192.
- Karıksız, Muhammet Can: "Teminat Amacıyla Düzenlenen Kambiyo Senetleri ve Soyutluk İlkesi", Erzincan Binali Yıldırım Üniversitesi Hukuk Fakültesi Dergisi, C. 26, S. 2, 2022, s. 675-722.`,
  },
  {
    slug: "kamu-borclarinin-tecili-ve-taksitlendirilmesi-6183-m48",
    guide: true,
    updated: "2026-12-06",
    answer: "Vadesinde ödeme, haciz veya satış kendisini çok zor duruma düşürecek olan borçlu, yazılı talep ve tecil faizi karşılığında kamu borcunu 72 aya kadar taksitlendirebilir. Aynı tahsil dairesine olan ve tecil edilen borçların toplamı 10 milyon TL'yi aşmıyorsa teminat aranmaz. Tecil bir hak değildir; idarenin takdirine bağlıdır ve taksitlerin şartlarına uygun ödenmemesi hâlinde geçerliliğini kaybeder.",
    date: "2026-11-28",
    category: "icra",
    lang: "tr",
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Vadesi geçmiş bir vergi borcu, işletme için yalnızca faiz yükü anlamına gelmez. Borç ödenmedikçe gecikme zammı işler, haciz ve satış gündeme gelir, kamu ihalelerine katılım ve hakediş ödemeleri engellenebilir. 6183 sayılı Amme Alacaklarının Tahsil Usulü Hakkında Kanun m.48'de düzenlenen tecil, bu sonuçları borç tamamen ödenmeden durdurabilen başlıca araçtır.

Tecil kurumu 2026 yılında üç değişiklik geçirmiştir. 7582 sayılı Kanun azami tecil süresini 36 aydan 72 aya çıkarmış, 11414 sayılı Cumhurbaşkanı Kararı teminatsız tecil sınırını 10 milyon TL'ye yükseltmiş, Seri: C Sıra No: 10 Tahsilat Genel Tebliği ise tecil faizini yıllık %29'a indirmiştir. Bu yazıda tecil, başvurudan tecilin sona ermesine kadar güncel hâliyle ele alınmaktadır.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık niteliği taşımaz. Değerlendirme 28 Kasım 2026 itibarıyla yürürlükteki mevzuata dayanmaktadır. Tutar, oran ve süreler idari kararlarla sık değiştiğinden, başvurudan önce güncel düzenlemeler ve tahsil dairesinin uygulaması teyit edilmelidir.

## 2. Hukuki Çerçeve

Tecil, vadesi gelmiş bir kamu borcunun ödeme zamanının idare tarafından ertelenmesi ve borcun taksitlere bağlanmasıdır. Dayanak düzenlemeler şunlardır.

- 6183 sayılı Kanun m.48. Kanun kapsamındaki kamu alacakları bakımından genel tecil hükmüdür.
- 6183 sayılı Kanun m.48/A. Yalnızca vergiye uyumlu mükellefler için öngörülen, koşulları ayrı olan özel tecil rejimidir.
- Seri: A Sıra No: 1 Tahsilat Genel Tebliği. Tecilin uygulama esaslarını, faiz hesabını ve tecil şartlarına uyulmamasının sonuçlarını düzenler.
- 2014/1 ve 2016/2 Seri No.lu Tahsilat İç Genelgeleri. Vergi dairelerinde çok zor durumun hangi ölçüyle tespit edileceğini ve hangi alacakların tecil edilmeyeceğini veya kısa süreyle tecil edileceğini belirler.

Tecil, borçlu bakımından bir hak değildir. Tebliğ, tecilin talep üzerine yapıldığını ve idare bakımından zorunlu bir işlem olmadığını belirtmektedir. İdare, alacağın tecil nedeniyle tehlikeye girmemesini, teminat altına alınmasını ve borçlunun faaliyetinin sürmesini birlikte gözetir.

## 3. Tecilin Koşulları

m.48 uyarınca tecil için dört koşul aranır.

- Çok zor durum. Borcun vadesinde ödenmesi, haczin uygulanması veya haczedilen malların paraya çevrilmesi borçluyu çok zor duruma düşürecek olmalıdır.
- Yazılı talep. Başvuru borçlunun kendisi, kanuni temsilcisi veya bu konuda özel olarak yetkilendirdiği vekili tarafından yapılır.
- Teminat. Kural olarak teminat gösterilir; teminatsız tecil sınırı 5. bölümde açıklanmıştır.
- Faiz. Tecil edilen alacağa tecil faizi uygulanır.

Bu koşulların yanında idare borçlunun geçmişine de bakar. Tebliğe göre borç ödememeyi alışkanlık hâline getiren veya gerçekçi olmayan bir ödeme planı öneren borçluların talepleri, çok zor durumda olsalar dahi kabul edilmez.

Her alacak tecil edilmez. 2014/1 Seri No.lu İç Genelge; geçici vergi, özel tüketim vergisi, banka ve sigorta muameleleri vergisi, özel iletişim vergisi ile harç, fon ve pay niteliğindeki bazı alacakları vergi dairelerindeki genel tecil uygulamasının dışında tutmuştur. Katma değer vergisi başlangıçta bu listede yer almaktaydı; 2016/2 Seri No.lu İç Genelgeyle tecil kapsamına alınmış, ancak süresi başvuru tarihinden itibaren altı ayla sınırlanmıştır. 2026 yazında uygulanan Seri: B Sıra No: 20 Tebliğ bu sınırları kendi kapsamı bakımından esnetmiş, katma değer vergisi ile banka ve sigorta muameleleri vergisi borçlarına on iki taksit imkânı tanımıştır.

## 4. Çok Zor Durumun Ölçülmesi ve Tecil Süresi

Kanun çok zor durumu tanımlamamıştır. Vergi dairelerinde ölçü likidite oranıdır.

- Bilanço esasına göre defter tutanlar. Dönen varlıklardan stoklar çıkarılır ve sonuç kısa vadeli yabancı kaynaklara bölünür.
- İşletme hesabı esasına göre defter tutanlar. Kasa, banka ve kısa vadeli alacakların toplamı kısa vadeli borçlara bölünür.

2014/1 Seri No.lu İç Genelgeye göre oran 1'in üzerindeyse borç tecil edilmez; oran düştükçe tanınabilecek azami süre uzar. Bu Genelgede süreler 18 ve 36 ay olarak belirlenmişti. Azami sürenin 72 aya çıkmasından sonra yayımlanan Seri: B Sıra No: 20 Tebliğ, kendi kapsamındaki başvurular için şu kademeleri öngörmüştür.

- Likidite oranı 0,50 veya üzerinde ise 36 taksit.
- Likidite oranı 0,30 ile 0,50 arasında ise 48 taksit.
- Likidite oranı 0,30 veya altında ise 72 taksit.

Söz konusu Tebliğ 31 Ağustos 2026'ya kadar yapılan başvuruları kapsamaktaydı. Bu tarihten sonraki genel başvurularda 72 ay yalnızca kanuni üst sınırdır; somut süre, tecile yetkili makamın borçlunun mali durumuna ilişkin değerlendirmesine göre belirlenir. Borçlunun dilekçesinde talep ettiği süreden daha uzun bir süre verilmez.

## 5. Teminat

Teminat, tecilin en çok yanlış bilinen koşuludur. Güncel kural şöyledir.

- Teminatsız tecil sınırı. Borçlunun aynı tahsil dairesine olan ve tecil edilen borçlarının toplamı 10 milyon TL'yi aşmıyorsa teminat aranmaz. Kanundaki tutar 7582 sayılı Kanunla 50.000 TL'den 1 milyon TL'ye çıkarılmış, 11414 sayılı Karar bu tutarı on katına yükseltmiştir.
- Teminat tutarı. Sınırın aşılması hâlinde, aşan kısmın yarısı kadar teminat gösterilir. 16 milyon TL'lik bir tecilde zorunlu teminat 3 milyon TL'dir.
- Sınır tahsil dairesi bazında uygulanır. Birden fazla vergi dairesine borcu bulunan borçlu bakımından her daire ayrı değerlendirilir.

Teminat olarak kabul edilen değerler m.10'da sayılmıştır. Para, bankalarca verilen süresiz teminat mektupları, Hazine tahvil ve bonoları ile idarece haczedilen menkul ve gayrimenkul mallar bunların başlıcalarıdır.

Uygulamada iki nokta önem taşır. Birincisi, tecilden önce haciz uygulanmışsa haczedilen mal, değeri kadar teminat yerine geçer; borçlunun ayrıca teminat mektubu getirmesi gerekmeyebilir. İkincisi, teminat ve hacizler ödemeyle birlikte çözülür. Hacizli malların değeri borcu karşılıyorsa yapılan ödemeler oranında haciz kaldırılır ve buna isabet eden teminat iade edilir.

Banka teminat mektubu verilmişse, tecil süresince komisyonun işlemeye devam edeceği ve borç azaldıkça mektubun kısmen veya tamamen iadesinin ayrıca talep edilmesi gerektiği gözden kaçırılmamalıdır.

## 6. Tecil Faizi ve Hesabı

Tecil faizi 27 Kasım 2026'dan itibaren yıllık %29'dur. Hesap basit faiz esasına göre ve her taksit için ayrı yapılır: taksit tutarı, yıllık oran ve başvuru tarihinden o taksitin ödeme tarihine kadar geçen gün sayısı çarpılır, sonuç 36.000'e bölünür. Faiz borcun tamamı üzerinden değil, her taksitin kendi tutarı üzerinden hesaplandığı için ilk taksitlerin faizi düşük, son taksitlerin faizi yüksektir.

Örnek olarak 1.200.000 TL'lik bir borcun on iki eşit taksite bağlandığı, başvurunun vade tarihinde yapıldığı ve ayların otuz gün olduğu varsayılsın. Birinci taksitin faizi yaklaşık 2.417 TL, on ikinci taksitin faizi 29.000 TL, toplam tecil faizi 188.500 TL olur. Aynı borç tecil edilmeyip aynı tarihlerde ödenseydi, aylık %3,2 üzerinden işleyecek gecikme zammı 249.600 TL'yi bulurdu.

Üç noktaya dikkat edilmelidir.

- Başvuru tarihine kadar gecikme zammı işler. Tecil faizi başvuru tarihinden itibaren hesaplanır; vadeden başvuruya kadar geçen süre için gecikme zammı borca eklenir. Başvuruyu geciktirmek bu nedenle pahalıdır.
- Erken ödeme mümkündür. Taksit vadesinden önce ödenirse faiz ödeme tarihine kadar hesaplanır.
- Oran değişiklikleri. Oran düşürüldüğünde, şartlarına uygun ödenen tecillerin kalan taksitlerine yeni oran yansıtılır. Oran yükseltildiğinde ise bu tecillerde önceki oran korunur; yeni oran yeni taleplere uygulanır.

## 7. Başvuru, Karar ve Ret Hâlinde Yollar

Başvuru, borçlu olunan tahsil dairesine yazılı olarak yapılır. Vergi dairelerinde Tecil ve Taksitlendirme Talep Formu kullanılır; formun eksik doldurulması ve uyarıya rağmen tamamlanmaması ret sebebidir. Tecil yetkisi borç tutarına göre kademelendirilmiştir; yetki sınırını aşan talepler üst makama gönderilir.

İdare talebi kabul edebilir, borçlunun önerdiğinden farklı bir plan bildirebilir veya talebi reddedebilir. Borçlu kendisine bildirilen şartları kabul etmezse tecil yapılmaz.

Ret hâlinde iki imkân vardır.

- Süreli ret. m.48 uyarınca talebi reddedilen borçlu, ret yazısında tanınan ve otuz günü geçemeyen süre içinde borcunu öderse, borç ödeme tarihine kadar faizle tecil edilmiş sayılır. Böylece bu süre için gecikme zammı yerine tecil faizi ödenir. İç Genelgeye göre vergi dairelerinde tanınan süre, makamına göre en fazla yedi veya on beş gündür.
- Yargı yolu. Ret işlemi idari yargıda iptal davasına konu edilebilir. Vergi borçlarında görevli mahkeme vergi mahkemesidir ve dava açma süresi tebliğden itibaren otuz gündür (2577 sayılı Kanun m.7). İdarenin takdir yetkisi geniş olmakla birlikte, bu yetkinin gerekçeli ve eşitlik ilkesine uygun kullanılıp kullanılmadığı yargı denetimine tabidir. Dava açılması tahsil işlemlerini kendiliğinden durdurmaz; yürütmenin durdurulması ayrıca talep edilmelidir.

## 8. Tecilin Sonuçları

- Cebri takip durur. Tecil süresince borç için haciz ve satış işlemi yapılmaz; mevcut hacizler 5. bölümde açıklanan esaslara göre ödeme yapıldıkça kaldırılır.
- Gecikme zammı işlemez. Tecil edilen borca tecil süresince yalnızca tecil faizi uygulanır.
- Borç, vadesi geçmiş borç sayılmaz. m.22/A uyarınca kamu kurumlarından yapılacak bazı ödemelerde ve işlemlerde vadesi geçmiş borcun bulunmadığının belgelenmesi istenir. Tecil edilen borç, tecil şartlarına uygun ödendiği sürece bu kapsamda dikkate alınmaz. Bununla birlikte Tebliğ, tecil edilen borcun yüzde onu ödenmedikçe borcun bulunmadığına ilişkin yazının verilmeyeceğini öngörmektedir. Hakediş bekleyen bir yüklenicinin ödeme planını bu kurala göre kurması gerekir.
- İhaleye katılım. Kamu İhale Genel Tebliği m.17.4.2 uyarınca vergi idaresince taksitlendirilmiş veya tecil edilmiş borçlar, vadesindeki ödemeler aksatılmadığı sürece kesinleşmiş vergi borcu sayılmaz. Tecil böylece 4734 sayılı Kanun m.10 uyarınca ihale dışı bırakılma riskini de ortadan kaldırır.

## 9. Tecilin Bozulması

Taksitlerin tecil şartlarına uygun ödenmemesi veya değerini yitiren teminatın tamamlanmaması hâlinde tecil geçerliliğini kaybeder ve borcun tamamı muaccel olur. Sonuçları ağırdır: ödenmeyen kısım için gecikme zammı uygulanır, cebri takip kaldığı yerden sürer ve borç yeniden vadesi geçmiş borç niteliği kazanır. Ödenmiş tecil faizi, gecikme zammı uygulanan alacaklarda gecikme zammından mahsup edilir.

İki tolerans mekanizması vardır.

- Tecilin geçerli sayılması. Genel rejimde borçlu, bozulan tecilin geçerli sayılmasını talep edebilir. Talep kabul edilirse faiz ilk başvuru tarihine göre hesaplanır ve yeni bir ödeme planı verilebilir; toplam süre ilk başvurudan itibaren tanınabilecek azami süreyi aşamaz.
- İki taksit kuralı. Seri: B Sıra No: 20 Tebliğ kapsamındaki tecillerde, bir takvim yılında en fazla iki taksitin süresinde ödenmemesi, aksayan taksit izleyen taksitin süresi içinde faiziyle ödenmek şartıyla ihlal sayılmaz.

Hangi rejimin uygulandığı ödeme planından anlaşılır. Bir taksitin aksaması hâlinde beklenmeden tahsil dairesine başvurulması, tecilin geçerli sayılması imkânının kaybedilmemesi bakımından önemlidir.

## 10. Vergiye Uyumlu Mükellefler: m.48/A

m.48/A, vergi yükümlülüklerini düzenli yerine getirmiş ancak yakın dönemde ödeme güçlüğüne düşmüş mükellefler için ayrı bir rejim öngörür. Başlıca özellikleri şunlardır.

- Kapsam. Vergi dairelerince takip edilen ve vadesi bir yılı geçmemiş vergi, resim, harç ve cezalar ile bunlara bağlı gecikme faizi ve gecikme zammı.
- Kişi koşulları. En az üç yıldır gelir veya kurumlar vergisi mükellefi olmak ve son üç yılın beyannamelerini süresinde vermiş olmak. Madde, geçmiş tarhiyat ve mahkûmiyetlere ilişkin ek koşullar da arar. Kefiller, ortaklar ve kanuni temsilciler sorumlu oldukları tutarlar için bu maddeden yararlanamaz.
- Çok zor durum. Nakit oranının 0,1 veya altında, likidite oranının 0,7 veya altında ve kaldıraç oranının 0,7 veya üzerinde olması birlikte aranır.
- Süre ve faiz. Çok zor durum derecesi yükseldikçe azami süre 60 aya kadar uzar ve tecil faizi genel oranın belirli bir yüzdesine iner.
- Gecikme zammı yerine Yİ-ÜFE. Başvuru tarihine kadar işlemiş gecikme zammı yerine Yİ-ÜFE aylık değişim oranlarına göre hesaplanan tutar alınır.
- Teminat. Kanuna göre 500.000 TL'ye kadar teminat aranmaz; aşan kısmın yüzde yirmi beşi kadar teminat gösterilir.
- İhlal. Tecil şartlarına uyulmaması nedeniyle bozulan tecil, talep hâlinde en fazla iki defa geçerli sayılabilir.

Genel rejimdeki teminatsız tecil sınırının 10 milyon TL'ye, azami sürenin 72 aya çıkmasıyla m.48/A'nın teminat ve süre bakımından sağladığı üstünlük büyük ölçüde azalmıştır. Maddenin bugünkü asıl faydası indirimli faiz ile Yİ-ÜFE uygulamasıdır.

## 11. Sosyal Güvenlik Kurumu Alacakları

5510 sayılı Kanun m.88 uyarınca prim borçlarının tecili de 6183 sayılı Kanun m.48'e göre yapılır; yetkili makam Kurumdur. Kurum, 2026/15 sayılı Genelgeyle azami süreyi 72 aya çıkarmış ve teminatsız tecil sınırını 10 milyon TL olarak uygulamaya başlamıştır. Genelgeye göre likidite oranı 0,51 ile 1,00 arasında olan borçlulara 36 aya, 0,50 ve altında olanlara 72 aya kadar tecil yapılabilmektedir. Vergi borcundan farklı olarak, prim borcunun başvuruya kadar geçen dönemine 5510 sayılı Kanun m.89'daki gecikme cezası ve gecikme zammı uygulanır.

## 12. Başvurudan Önce Kontrol Listesi

- Borcun dökümü. Tahsil dairesinden borç türünü, vadeyi ve işlemiş gecikme zammını gösteren güncel döküm alınmalıdır.
- Likidite oranı. Son bilanço üzerinden oran hesaplanmalı, talep edilecek süre buna göre belirlenmelidir.
- Teminat ihtiyacı. Daire bazında tecil edilecek tutar 10 milyon TL'yi aşıyorsa teminatın türü ve maliyeti önceden planlanmalıdır.
- Nakit akışı. İlk taksitler ve yüzde on eşiği, beklenen hakediş ve tahsilat tarihleriyle birlikte değerlendirilmelidir.
- Gerçekçi plan. Ödenemeyecek bir plan tecilin bozulmasına ve borcun yeniden gecikme zammına tabi olmasına yol açar.
- Güncel uygulama. Tecil edilebilecek alacak türleri ve tanınan süreler, başvuru tarihindeki tebliğ ve iç genelgelere göre teyit edilmelidir.

## 13. Sıkça Sorulan Sorular

### Tecil için teminat göstermek şart mıdır?

Her zaman değil. Borçlunun aynı tahsil dairesine olan ve tecil edilen borçlarının toplamı 10 milyon TL'yi aşmıyorsa teminat aranmaz. Sınır aşılırsa aşan kısmın yarısı kadar teminat gösterilir. Sınır her tahsil dairesi için ayrı uygulanır.

### Kamu borcu en fazla kaç aya bölünebilir?

Kanuni üst sınır 72 aydır. Somut süre, tecile yetkili makamın borçlunun mali durumuna ilişkin değerlendirmesine göre belirlenir ve borçlunun talep ettiğinden uzun süre verilmez. Vergi dairelerinde ölçü likidite oranıdır; bazı alacak türleri tecil kapsamı dışında tutulmuş veya daha kısa süreye bağlanmıştır.

### Tecil faizi nasıl hesaplanır?

Tecil faizi 27 Kasım 2026'dan itibaren yıllık %29'dur. Hesap basit faiz esasına göre ve her taksit için ayrı yapılır: taksit tutarı, yıllık oran ve başvuru tarihinden o taksitin ödeme tarihine kadar geçen gün sayısı çarpılır, sonuç 36.000'e bölünür. Vadeden başvuru tarihine kadar geçen süre için ise gecikme zammı işler.

### Taksit ödenmezse tecil bozulur mu?

Taksitlerin tecil şartlarına uygun ödenmemesi hâlinde tecil geçerliliğini kaybeder, borcun tamamı muaccel olur ve ödenmeyen kısma gecikme zammı uygulanır. Genel rejimde borçlu, bozulan tecilin geçerli sayılmasını talep edebilir. Seri: B Sıra No: 20 Tebliğ kapsamındaki tecillerde ise bir takvim yılında en fazla iki taksitin aksaması, aksayan taksit izleyen taksitin süresi içinde faiziyle ödenmek şartıyla ihlal sayılmaz.

### Tecil talebi reddedilirse ne yapılabilir?

İki imkân vardır. Borç, ret yazısında tanınan ve otuz günü geçemeyen süre içinde ödenirse ödeme tarihine kadar faizle tecil edilmiş sayılır. Ret işlemine karşı idari yargıda iptal davası da açılabilir; vergi borçlarında görevli mahkeme vergi mahkemesidir ve dava açma süresi tebliğden itibaren otuz gündür. Dava tahsil işlemlerini kendiliğinden durdurmaz.

### Tecil edilen borç kamu ihalesine katılmaya engel olur mu?

Olmaz. Kamu İhale Genel Tebliği m.17.4.2 uyarınca tecil edilmiş veya taksitlendirilmiş borçlar, vadesindeki ödemeler aksatılmadığı sürece kesinleşmiş vergi borcu sayılmaz. Vadesi geçmiş borcun bulunmadığına ilişkin yazı ise tecil edilen borcun yüzde onu ödenmedikçe verilmez.

## 14. Sonuç

Tecil, 2026 değişiklikleriyle önceki yıllara göre belirgin biçimde daha erişilebilir hâle gelmiştir. Süre iki katına çıkmış, teminat çoğu işletme bakımından fiilen kalkmış, tecil faizi ile gecikme zammı arasındaki fark açılmıştır. Buna karşılık kurumun niteliği değişmemiştir. Tecil hâlâ idarenin takdirine bağlıdır, çok zor durumun mali verilerle ortaya konulmasını gerektirir ve aksayan taksitler sağlanan avantajları geri alabilir.

Bu nedenle tecil başvurusu bir dilekçe işi olarak değil; borcun dökümü, likidite hesabı, nakit akışı ve varsa ihale ve hakediş takvimiyle birlikte kurulan bir ödeme planı olarak ele alınmalıdır.

## Kaynakça

- 6183 sayılı Amme Alacaklarının Tahsil Usulü Hakkında Kanun, m.10, m.22/A, m.48, m.48/A, m.51.
- 7582 sayılı Bazı Kanunlarda Değişiklik Yapılmasına Dair Kanun, Resmî Gazete, 4 Haziran 2026, S. 33270.
- 12 Haziran 2026 tarihli ve 11414 sayılı Cumhurbaşkanı Kararı, Resmî Gazete, 13 Haziran 2026, S. 33279.
- Tahsilat Genel Tebliği (Seri: A Sıra No: 1), Resmî Gazete, 30 Haziran 2007, S. 26568.
- Tahsilat Genel Tebliği (Seri: A Sıra No: 10), Resmî Gazete, 23 Mart 2018, S. 30369.
- Tahsilat Genel Tebliği (Seri: B Sıra No: 20), Resmî Gazete, 16 Haziran 2026, S. 33282.
- Tahsilat Genel Tebliği (Seri: C Sıra No: 10), Resmî Gazete, 27 Kasım 2026, S. 33443.
- 26 Kasım 2026 tarihli ve 12028 sayılı Cumhurbaşkanı Kararı, Resmî Gazete, 27 Kasım 2026, S. 33443.
- Gelir İdaresi Başkanlığı, 2014/1 Seri No.lu Tahsilat İç Genelgesi, 10 Mart 2014.
- Gelir İdaresi Başkanlığı, 2016/2 Seri No.lu Tahsilat İç Genelgesi, 20 Haziran 2016.
- Gelir İdaresi Başkanlığı, 6183 Sayılı Kanunun 48 inci Maddesi Kapsamında Tecil ve Taksitlendirme Rehberi.
- 4734 sayılı Kamu İhale Kanunu, m.10; Kamu İhale Genel Tebliği, m.17.4.
- 5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu, m.88, m.89; Sosyal Güvenlik Kurumu, 2026/15 sayılı Genelge, 19 Haziran 2026.
- 2577 sayılı İdari Yargılama Usulü Kanunu, m.7, m.27.`,
  },
  {
    slug: "kamu-alacaklarinda-gecikme-zammi-ve-tecil-faizi-12028-sayili-karar",
    date: "2026-11-27",
    category: "icra",
    lang: "tr",
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

27 Kasım 2026 tarihli ve 33443 sayılı Resmî Gazete'de kamu alacaklarının tahsiline ilişkin iki düzenleme birlikte yayımlanmıştır. 26 Kasım 2026 tarihli ve 12028 sayılı Cumhurbaşkanı Kararı ile gecikme zammı oranı aylık %3,7'den %3,2'ye indirilmiştir. Hazine ve Maliye Bakanlığının Seri: C Sıra No: 10 Tahsilat Genel Tebliği ile de tecil faizi oranı yıllık %39'dan %29'a çekilmiştir.

Basının bir bölümünde düzenleme, gecikme faizinin %39'dan %29'a düştüğü biçiminde aktarılmıştır. Bu ifade iki ayrı kurumu birbirine karıştırmaktadır. %39'dan %29'a inen oran, borcunu idarenin onayıyla taksitlendiren borçluya uygulanan tecil faizidir. Vadesinde ödenmeyen ve tecil edilmemiş borca işleyen gecikme zammı ise aylık %3,2'dir; bu oran basit hesapla yıllık %38,4'e karşılık gelmektedir.

İki oran arasındaki fark, düzenlemenin uygulamadaki asıl sonucunu belirlemektedir. Bu yazıda sırasıyla hukuki dayanak, düzenlemenin içeriği, zaman bakımından uygulama, bağlı oranlar ve borçlu şirketler bakımından sonuçlar ele alınmaktadır.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık niteliği taşımaz. Değerlendirme 27 Kasım 2026 itibarıyla yürürlükteki mevzuata ve aynı tarihli Resmî Gazete'de yayımlanan düzenlemelere dayanmaktadır. Somut bir borcun hesabında tahsil dairesinin düzenleyeceği ödeme tablosu esas alınmalıdır.

## 2. Hukuki Dayanak

6183 sayılı Amme Alacaklarının Tahsil Usulü Hakkında Kanun, vadesinde ödenmeyen kamu alacağı bakımından iki ayrı mali sonuç öngörmektedir.

- Gecikme zammı (m.51). Ödeme süresi içinde ödenmeyen kamu alacağına, vadenin bitiminden itibaren her ay için ayrı ayrı gecikme zammı uygulanır. Ay kesirlerine isabet eden kısım günlük hesaplanır. Oranı belirleme yetkisi Cumhurbaşkanına aittir.
- Tecil faizi (m.48). Borcun vadesinde ödenmesi veya haczin uygulanması borçluyu çok zor duruma düşürecekse, alacak yazılı başvuru üzerine ve kural olarak teminat karşılığında, 72 ayı geçmemek üzere faiz alınarak tecil edilebilir. Azami süre, 4 Haziran 2026'da yürürlüğe giren 7582 sayılı Kanunla 36 aydan 72 aya çıkarılmıştır. Tecil faizi oranını belirleme yetkisi Hazine ve Maliye Bakanlığındadır.

İki kurumun işlevi farklıdır. Gecikme zammı ödememenin yaptırımıdır; tecil faizi ise idarenin tanıdığı ödeme süresinin bedelidir. Tecil şartlarına uyulmaması hâlinde tecil geçerliliğini yitirir ve alacak gecikme zammıyla birlikte takip edilir.

## 3. Düzenlemenin İçeriği

27 Kasım 2026'dan itibaren uygulanacak oranlar şöyledir.

- Gecikme zammı. Aylık %3,7'den %3,2'ye indirilmiştir (6183 sayılı Kanun m.51; 12028 sayılı Karar).
- Tecil faizi. Yıllık %39'dan %29'a indirilmiştir (6183 sayılı Kanun m.48; Seri: C Sıra No: 10 Tebliğ).

Önceki oranlar 13 Kasım 2025'ten beri uygulanmaktaydı. O tarihte gecikme zammı 10556 sayılı Kararla %4,5'ten %3,7'ye, tecil faizi Seri: C Sıra No: 9 Tebliğle %48'den %39'a indirilmişti. Böylece yaklaşık bir yıl içinde gecikme zammında aylık 1,3 puan, tecil faizinde yıllık 19 puan indirim yapılmıştır.

12028 sayılı Karar tek hükümden ibarettir ve ayrı bir yürürlük maddesi içermemektedir; yeni oran yayım tarihinden itibaren uygulanmaktadır. Tebliğ üç maddedir ve yayımı tarihinde yürürlüğe girmiştir.

## 4. Zaman Bakımından Uygulama

Tecil faizi bakımından Tebliğ üç durumu ayırmaktadır.

- 27 Kasım 2026'dan itibaren yapılan başvurular. Tecil edilen alacağa yıllık %29 uygulanır.
- Daha önce yapılmış, henüz sonuçlanmamış başvurular. Başvuru tarihinden 27 Kasım 2026'ya kadar, bu tarih hariç, geçen süreye o dönemde geçerli oran; sonrasına %29 uygulanır.
- Devam eden teciller. Şartlarına uygun ödenen tecillerde, 27 Kasım 2026'dan sonra ödenecek taksitlere yeni oranın yansıtılması, Seri: A Sıra No: 1 Tahsilat Genel Tebliğinin tecile ilişkin bölümündeki esaslara göre yapılır. Ödenmiş taksitlerin faizi geriye dönük olarak yeniden hesaplanmaz.

Gecikme zammı bakımından Karar bir geçiş hükmü içermemektedir. 2025 değişikliğinde izlenen yöntem, gecikme süresinin dönemlere ayrılmasıdır. Tam ay olarak hesaplanan bir dönemin içinde oran değişmişse o ayın tamamına önceki oran uygulanır. Günlük hesaplanan ay kesirlerinde ise değişiklik tarihinden önceki günlere önceki oran, sonraki günlere yeni oran uygulanır.

Bu nedenle uzun süredir ödenmeyen bir borçta indirim, geçmişte işlemiş gecikme zammını değil, yalnızca bundan sonra işleyecek kısmı etkilemektedir.

## 5. Bağlı Oranlar

Gecikme zammı ve tecil faizi oranları, başka hükümlerdeki bazı faiz ve zamların da ölçüsüdür. Düzenlemelerin etkisi bu nedenle 6183 sayılı Kanunla sınırlı değildir.

- Gecikme faizi (213 sayılı Vergi Usul Kanunu m.112). İkmalen, re'sen veya idarece yapılan tarhiyatlarda, verginin normal vadesinden tahakkuk tarihine kadar geçen süre için gecikme zammı oranında gecikme faizi hesaplanır. Bu oran aylık %3,2 olmuştur.
- Pişmanlık zammı ve izah zammı (VUK m.371, m.370). Pişmanlıkla veya izaha davet üzerine beyan edilen vergiye, ödemenin geciktiği süre için gecikme zammı oranında zam uygulanır. Bu oran da aylık %3,2'dir.
- Yapılandırma kanunlarındaki geç ödeme zammı. 7256, 7326 ve 7440 sayılı Kanunların da aralarında bulunduğu yapılandırma düzenlemeleri, süresinde ödenmeyen taksitler için 6183 sayılı Kanun m.51'deki orana atıf yapmaktadır.
- İade faizi (VUK m.112/4). Fazla veya yersiz tahsil edilen ya da iadesi gereken vergilerde idarenin ödeyeceği faiz, tecil faizi oranında hesaplanır. Tecil faizindeki indirim, mükellefin idareden olan faiz alacağını da yıllık %29'a düşürmektedir.

Son nokta çoğu zaman gözden kaçmaktadır. Tecil faizi indirimi borçlu mükellefin lehine, iade alacaklısı mükellefin ise aleyhine sonuç doğurmaktadır.

## 6. Uygulamada Dikkat Edilecek Hususlar

- Tecil ile gecikme arasındaki fark açılmıştır. Basit yıllık hesapla gecikme zammı %38,4, tecil faizi %29'dur. Aradaki fark önceki oranlarda 5,4 puan iken 9,4 puana çıkmıştır. Vadesi geçmiş borcunu ödeyemeyen bir işletme için tecil, borcu gecikme zammına bırakmaya kıyasla belirgin biçimde daha düşük maliyetlidir.
- Rakamla. 1.000.000 TL'lik bir borçta bir aylık gecikme zammı 37.000 TL'den 32.000 TL'ye inmiştir. Aynı borç tecil edildiğinde bir yıllık faiz, anapara hiç azalmasa dahi 390.000 TL yerine 290.000 TL olur. Faiz her taksit için ödeme tarihine kadar geçen süre üzerinden hesaplandığından toplam yük bunun altında kalır.
- Tecil bir hak değil, idarenin takdirine bağlı bir imkândır. 6183 sayılı Kanun m.48 çok zor durum koşulunu ve kural olarak teminatı arar. Tahsil dairesi bazında tecil edilen borç toplamı 10 milyon TL'yi aşmıyorsa teminat aranmaz; aşan kısmın yarısı kadar teminat gösterilir (7582 sayılı Kanun ve 11414 sayılı Karar). Teminat olarak en sık başvurulan araçlardan biri banka teminat mektubudur (m.10).
- Kamu ihalelerine giren ve hakediş alan şirketler. 6183 sayılı Kanun m.22/A uyarınca belirli ödeme ve işlemlerde vadesi geçmiş borcun bulunmadığının belgelenmesi istenebilmektedir. Tecil edilmiş borç, tecil şartlarına uygun ödendiği sürece bu kapsamda vadesi geçmiş borç sayılmamaktadır. Tecilin ucuzlaması, yüklenici şirketler bakımından nakit yönetiminin ötesinde bir önem taşımaktadır.
- Devam eden tecili bulunanlar. Kalan taksitlerin faizi yeni orana göre düzeltilecektir. Tahsil dairesinden güncel ödeme tablosunun alınması yerinde olur.

## 7. İzlenmesi Gereken Hususlar

- Sosyal Güvenlik Kurumu alacakları. 5510 sayılı Kanun m.88 uyarınca Kurum alacaklarının tahsilinde 6183 sayılı Kanunun 51. maddesi uygulanmaz; prim borçlarındaki gecikme cezası ve gecikme zammı m.89'daki özel hükme tabidir. Tecil ise 6183 sayılı Kanun m.48 çerçevesinde yürütüldüğünden, tecil faizindeki indirim Kurum alacaklarının tecilinde de sonuç doğurur. 2025 değişikliğinde uygulama bu yönde olmuştur.
- Gelir İdaresi Başkanlığının uygulama açıklamaları. Devam eden tecillerde kalan taksitlerin yeniden hesaplanma biçimi uygulamada netleşecektir.
- Oranların kalıcılığı. Her iki oran idari işlemle belirlenmektedir ve her zaman yeniden değiştirilebilir. Seri: A Sıra No: 1 Tebliğdeki esaslara göre tecil faizi yükseltildiğinde, şartlarına uygun ödenen mevcut tecillerde önceki oran korunmakta, yeni oran yeni taleplere uygulanmaktadır. Gecikme zammı bakımından böyle bir koruma yoktur; ödenmeyen borca, işlediği dönemde geçerli olan oran uygulanır.

## 8. Sonuç

27 Kasım 2026 düzenlemeleri, kamu borcunun taşınma maliyetini iki ayrı kanaldan düşürmüştür. Gecikme zammındaki indirim sınırlı kalmış, tecil faizindeki indirim ise on puanı bulmuştur. Bu tercih, borcunu idareyle anlaşarak taksitlendiren borçlu ile borcunu ödemeyen borçlu arasındaki maliyet farkını genişletmektedir.

Borçlu şirketler bakımından sonuç açıktır: vadesi geçmiş kamu borcunun tecil edilmesi, hem faiz yükü hem de vadesi geçmiş borç kaydının ortadan kalkması bakımından öncekine göre daha elverişli hâle gelmiştir. Buna karşılık indirim geriye yürümemektedir ve oranların ileride yeniden değiştirilmesi mümkündür.

## Kaynakça

- 6183 sayılı Amme Alacaklarının Tahsil Usulü Hakkında Kanun, m.10, m.22/A, m.48, m.51.
- 213 sayılı Vergi Usul Kanunu, m.112, m.370, m.371.
- 5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu, m.88, m.89.
- 7582 sayılı Bazı Kanunlarda Değişiklik Yapılmasına Dair Kanun, Resmî Gazete, 4 Haziran 2026, S. 33270.
- 12 Haziran 2026 tarihli ve 11414 sayılı Cumhurbaşkanı Kararı, Resmî Gazete, 13 Haziran 2026, S. 33279.
- 26 Kasım 2026 tarihli ve 12028 sayılı Cumhurbaşkanı Kararı, Resmî Gazete, 27 Kasım 2026, S. 33443.
- Tahsilat Genel Tebliği (Seri: C Sıra No: 10), Resmî Gazete, 27 Kasım 2026, S. 33443.
- 12 Kasım 2025 tarihli ve 10556 sayılı Cumhurbaşkanı Kararı, Resmî Gazete, 13 Kasım 2025, S. 33076.
- Tahsilat Genel Tebliği (Seri: C Sıra No: 9), Resmî Gazete, 13 Kasım 2025, S. 33076.
- Tahsilat Genel Tebliği (Seri: A Sıra No: 1), Resmî Gazete, 30 Haziran 2007, S. 26568.
- Tahsilat Genel Tebliği (Seri: A Sıra No: 2), Resmî Gazete, 29 Haziran 2008, S. 26921.
- PwC Türkiye, Vergi Bülteni 2025/33, 13 Kasım 2025.
- EY Türkiye, Sosyal Güvenlik ve İş Mevzuatı Sirküleri No: 51, 17 Kasım 2025.
- Diken, "Kamu borçlarında gecikme faizi düşürüldü", 27 Kasım 2026.`,
  },
  {
    slug: "banka-teminat-mektubunun-iadesi-ve-lehtarin-hukuki-imkanlari",
    guide: true,
    updated: "2026-12-06",
    answer: "İş tamamlansa da teminat mektubunun banka kaydı kendiliğinden kapanmaz; mektup muhatapta kaldıkça lehtarın gayrinakdî kredi limiti dolu görünür ve komisyon işlemeye devam eder. Süresiz mektup zamanla da hükümsüz kalmaz. Lehtar önce muhataba belgeye dayalı yazılı ihtar gönderir; sonuç alınamazsa arabuluculuğun ardından mektubun iadesi ve hükümsüzlüğünün tespiti için dava açar.",
    date: "2026-11-26",
    category: "bankacilik",
    lang: "tr",
    related: ["teminat-mektubunun-paraya-cevrilmesine-karsi-ihtiyati-tedbir", "golden-global-yatirim-bankasi-faaliyet-izninin-kaldirilmasi", "kredi-sozlesmelerinde-kefaletin-gecerlilik-sartlari-ve-esin-rizasi"],
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Banka teminat mektubu, güvence altına aldığı sözleşme ifa edildiğinde kendiliğinden ortadan kalkmaz. Mektup muhatabın elinde kaldığı sürece banka riski kayıtlarında tutar, lehtarın gayrinakdî kredi limiti dolu görünür ve devre komisyonu işlemeye devam eder. Uygulamada sık rastlanan tablo şudur: iş teslim edilmiş, kabul yapılmış, kesin hesap kapanmıştır, fakat mektup aylarca, kimi zaman yıllarca iade edilmez.

Bu çalışmada mektubun hangi hâllerde hükümsüz kaldığı, muhatabın iade yükümlülüğünün ne zaman doğduğu ve iadeden kaçınılması hâlinde lehtarın başvurabileceği yollar incelenmektedir. Mektubun haksız yere [paraya çevrilmesi ve buna karşı ihtiyati tedbir](blog:teminat-mektubunun-paraya-cevrilmesine-karsi-ihtiyati-tedbir) ayrı bir yazıda incelenmiştir. Burada yalnızca iade davasıyla bağlantılı olduğu ölçüde değinilmiştir.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık niteliği taşımaz. Değerlendirme 26 Kasım 2026 itibarıyla yürürlükteki mevzuata ve erişilebilen yargı kararlarına dayanmaktadır. Anılan kararların bir bölümüne yayımlanmış özetleri üzerinden ulaşılmıştır.

## 2. Kavramlar ve Hukuki Nitelik

Teminat mektubu ilişkisinin üç tarafı vardır. Lehtar, bankanın müşterisi ve asıl sözleşmenin borçlusudur. Muhatap, asıl sözleşmenin alacaklısı ve mektubun hitap ettiği kişidir. Banka ise muhataba karşı garanti veren sıfatını taşır. Uluslararası metinlerde ve bazı yazılarda "lehtar" sözcüğü mektuptan yararlanan alacaklı için kullanılmaktadır. Bu çalışmada Yargıtay kararlarında ve Türk bankacılık uygulamasında yerleşmiş olan ilk kullanım esas alınmıştır.

Yargıtay, 13.12.1967 tarihli ve E.1966/16, K.1967/7 sayılı İçtihadı Birleştirme Kararı ile 11.06.1969 tarihli ve E.1969/4, K.1969/6 sayılı İçtihadı Birleştirme Kararında teminat mektubunu, üçüncü kişinin fiilini üstlenme niteliğinde bir garanti sözleşmesi olarak nitelendirmiştir. Bu nitelendirmenin bugünkü kanuni dayanağı 6098 sayılı Türk Borçlar Kanunu'nun (TBK) 128. maddesidir. Bankanın borcu asıl sözleşmeden bağımsızdır ve banka, lehtar ile muhatap arasındaki ilişkiden doğan savunmaları muhataba karşı ileri süremez.

Bağımsızlık ilkesi iade bakımından da sonuç doğurur. Öğretide, asıl borcun ifasıyla riskin gerçekleşme ihtimali ortadan kalktığından garanti taahhüdünün de sona erdiği kabul edilmektedir (Koç, 2020). Ne var ki banka asıl ilişkinin tarafı değildir ve bu sonucu kendiliğinden tespit edemez. Riskin kalktığını gösteren bir belge ya da karar eline ulaşmadıkça mektubu kayıtlarında tutmayı sürdürür. İade sorununu doğuran, maddi hukuktaki sona erme ile banka kaydının kapanması arasındaki bu aralıktır.

## 3. Banka Kaydının Kapanması

Bankanın riski kayıtlarından çıkarması ve komisyon tahakkukunu durdurması uygulamada beş yoldan biriyle gerçekleşir.

İlki mektup aslının bankaya iadesidir. Yargıtay 11. Hukuk Dairesi, 04.04.2019 tarihli ve E.2017/2572, K.2019/2649 sayılı kararında mektup aslının iade edilmiş olmasını kural olarak güvence altına alınan borcun sona erdiğine işaret saymıştır. İkincisi, aslın iade edilemediği veya kaybolduğu durumlarda muhatabın mektuptan doğan haklarından vazgeçtiğini bildiren yazılı ibrasıdır.

Üçüncü yol vadeli mektuplara özgüdür. TBK m.128/2 uyarınca belirli süreli üstlenmelerde, sürenin bitimine kadar yazılı talepte bulunulmaması hâlinde üstlenenin sorumluluğunun sona ereceği kararlaştırılabilir. Mektup bu kaydı taşıyorsa ve vade içinde yazılı tazmin talebi bankaya ulaşmamışsa bankanın sorumluluğu vade ile birlikte sona erer.

Dördüncü yol elektronik teminat mektuplarında iade işleminin elektronik ortamda yapılmasıdır. Merkezî yönetim kapsamındaki kamu idarelerine verilen mektuplar bakımından doğrulama, muhafaza, tazmin, iade ve vade güncelleme işlemleri, 02.03.2024 tarihli ve 32477 sayılı Resmî Gazete'de yayımlanan Muhasebat Genel Müdürlüğü Genel Tebliği (e-Teminat Mektubu İşlemleri) ile düzenlenmiştir. Kâğıt aslın dolaşmaması, mektubun muhatapta unutulması veya kaybolması riskini ortadan kaldırır.

Beşinci yol, muhatabın bu adımlardan hiçbirini atmadığı durumda mektubun hükümsüzlüğünü tespit eden kesinleşmiş mahkeme kararıdır. Bu yol aşağıda altıncı bölümde ele alınmıştır.

## 4. Vadeli ve Süresiz Mektup Ayrımı, Zamanaşımı

Süresiz mektubun bir süre sonra kendiliğinden hükümsüz kalacağı düşüncesi yaygın, fakat yanlıştır. Teminat mektubuna özgü bir zamanaşımı hükmü bulunmadığından TBK m.146'daki on yıllık genel süre uygulanır. Bu süre mektubun düzenlendiği tarihte değil, riskin gerçekleşip alacağın muaccel olduğu tarihte işlemeye başlar.

Konu 2021 yılında gümrük uygulamasında tartışılmıştır. Bazı bankalar düzenlenme tarihinden itibaren on yılı doldurmuş süresiz mektupların zamanaşımına uğradığını ileri sürmüş, Ticaret Bakanlığı Gümrükler Genel Müdürlüğü 05.11.2021 tarihli yazısında bu görüşü kabul etmemiştir. Yazıya göre zamanaşımı, riskin gerçekleşmesinden itibaren on yıl geçmesiyle dolar. Risk hiç gerçekleşmemişse süre işlemeye başlamaz. Süresiz mektupta beklemek bu nedenle lehtar için çözüm değildir.

Vadeli mektupta da vade tek başına yeterli güvence sağlamaz. Yargıtay Hukuk Genel Kurulu'nun 26.01.1974 tarihli ve 1585/76 sayılı kararından bu yana, riskin vade içinde gerçekleşmesi koşuluyla muhatabın on yıllık zamanaşımı süresi içinde tazmin talebinde bulunabileceği kabul edilmektedir (Koç, 2020). Yargıtay 11. Hukuk Dairesi, 24.01.2013 tarihli ve E.2012/798, K.2013/1542 sayılı kararında, vade içermekle birlikte vadeden sonra hükümsüz kalacağına dair kayıt taşımayan mektuplarda bankanın sorumluluğunun zamanaşımı süresince devam ettiği sonucuna varmıştır. Aynı kararda mektup asılları iade edilmediği için lehtarın hesabındaki blokenin kaldırılması istemi reddedilmiştir.

Belirleyici olan mektubun metnidir. Vade ile birlikte "bu tarihe kadar yazılı tazmin talebi ulaşmadığı takdirde hükümsüz olacaktır" kaydını taşıyan mektupta sorumluluk vadede sona erer. Kayıt yoksa vadeli mektup, iade bakımından süresiz mektuptan farklı bir konumda değildir.

## 5. Muhatabın İade Yükümlülüğü

Özel hukuk sözleşmelerinde iade borcunun kaynağı öncelikle sözleşmedir. İnşaat ve tedarik sözleşmelerinde iade çoğu zaman geçici kabul, kesin kabul, kesin hesabın onayı veya garanti süresinin dolması gibi bir aşamaya bağlanır. Sözleşmede hüküm bulunmadığında teminatın amacına bakılır. Güvence altına alınan borç ifa edilmiş ve muhatabın bu ilişkiden doğan bir alacağı kalmamışsa mektubu elde tutmanın hukuki sebebi de kalmaz. Mektubun bu aşamadan sonra alıkonulması 4721 sayılı Türk Medeni Kanunu'nun 2. maddesindeki dürüstlük kuralıyla bağdaşmaz.

Yargıtay 19. Hukuk Dairesi'nin 21.02.2013 tarihli ve E.2012/15577, K.2013/3347 sayılı kararı bu yaklaşımın örneğidir. Bayilik sözleşmesi feshedilmiş, taraflar düzenledikleri fesih protokolünde aralarında alacak kalmadığını saptamış, buna rağmen muhatap dört teminat mektubunu iade etmemiş ve iptalini sağlamamıştır. Daire bu tutumu haksız bulmuştur.

Kamu ihale sözleşmelerinde iade koşulları kanunla belirlenmiştir. 4735 sayılı Kamu İhale Sözleşmeleri Kanunu'nun 13. maddesi iki ön koşul arar: taahhüdün sözleşme ve ihale dokümanına uygun olarak yerine getirilmiş olması ve yüklenicinin bu işten dolayı idareye borcunun bulunmaması. Bu koşullar gerçekleştiğinde iade işin türüne göre yapılır.

- Yapım işleri. Geçici kabul tutanağının onaylanmasıyla teminatın yarısı, Sosyal Güvenlik Kurumu'ndan ilişiksiz belgesi getirilmesi ve kesin kabul tutanağının onaylanmasıyla kalanı iade edilir.
- Garanti süresi öngörülen diğer işler. İlişiksiz belgesinin getirilmesiyle teminatın yarısı, garanti süresinin dolmasıyla kalanı iade edilir.
- Garanti süresi öngörülmeyen diğer işler. İlişiksiz belgesinin getirilmesiyle teminatın tamamı iade edilir.

Piyasadan hazır hâlde alınıp satılan mal alımlarında ilişiksiz belgesi aranmaz. Yüklenicinin idareye veya Sosyal Güvenlik Kurumu'na borcu ile ücretlerden yapılan kanuni vergi kesintileri süresinde ödenmezse teminat paraya çevrilerek borçlara mahsup edilir ve kalanı yükleniciye verilir.

Kanun'un 14. maddesi, iade koşulları oluştuğu hâlde yüklenicinin talepte bulunmadığı durumu düzenler. Yapım işlerinde kesin hesap ve kesin kabul tutanağının onaylanmasından, diğer işlerde kabul tarihinden veya garanti süresinin bitiminden itibaren iki yıl içinde idarenin yazılı uyarısına rağmen talep edilmeyen kesin teminat mektupları hükümsüz kalır ve bankasına iade edilir. Uygulamadaki gecikmelerin önemli bölümü ilişiksiz belgesinin geç alınmasından kaynaklanmaktadır. Kamu İhale Genel Tebliği'nin 18.4 numaralı bölümü idarelere bu süreçte mektubun geçerlilik süresinin dolmasına meydan vermeme yükümü getirir.

## 6. İade Edilmeyen Mektupta İzlenecek Yol

İlk adım muhataba yöneltilen yazılı ihtardır. İhtarda iade koşullarının hangi tarihte ve hangi belgeyle oluştuğu gösterilmeli, iade için belirli bir süre verilmelidir. Kabul tutanakları, onaylı kesin hesap, taraflar arasında düzenlenmiş ibraname veya mutabakat metni ile kamu işlerinde ilişiksiz belgesi dosyanın omurgasını oluşturur.

TBK m.117 uyarınca muaccel borcun borçlusu alacaklının ihtarıyla temerrüde düşer ve komisyon zararının muhataptan istenebilmesi bu tarihe bağlıdır. Bankaya yapılan bildirim ise tek başına kaydı kapatmaz, çünkü banka muhatabın iradesi veya bir mahkeme kararı olmadan riski sona ermiş sayamaz.

İhtar sonuç vermezse lehtar, muhataba karşı mektubun iadesini ve hükümsüzlüğünün tespitini talep eder. Kesinleşen karar bankaya ibraz edilerek kaydın kapatılması sağlanır. Bu dava türü yeni değildir. Yargıtay 11. Hukuk Dairesi'nin 05.07.1996 tarihli ve E.1996/1255, K.1996/5043 sayılı kararına konu olayda ihracat tamamlanmış ve bedeli tahsil edilmiş, yabancı alıcı ise mektubu iade etmemiştir. Mahkeme mektubun hükümsüzlüğünü tespit etmiş, Daire davanın Türkiye'de görülebileceğini kabul etmiştir.

Dava açma hakkı lehtarla sınırlı değildir. Yargıtay 19. Hukuk Dairesi, 02.12.2015 tarihli ve E.2015/6405, K.2015/16041 sayılı kararında mektuplara kefil olan ve taşınmazı üzerinde ipotek kuran kişinin de hükümsüzlüğün tespitinde hukuki yararı bulunduğunu belirtmiştir.

Görev bakımından 6102 sayılı Türk Ticaret Kanunu'nun (TTK) 4. ve 5. maddeleri belirleyicidir. Uyuşmazlık her iki tarafın ticari işletmesiyle ilgiliyse dava asliye ticaret mahkemesinde, aksi hâlde asliye hukuk mahkemesinde görülür. Kamu ihale sözleşmelerinin uygulanmasından doğan iade uyuşmazlıkları da adli yargının görev alanındadır. Harç konusunda ihtiyatlı davranılmalıdır. Yargıtay 15. Hukuk Dairesi, 29.09.2016 tarihli ve E.2016/3008, K.2016/4081 sayılı kararında, iade isteminin dinlenebilmesi için mektup bedeli üzerinden nispi harç yatırılması gerektiğini ve peşin alınacak tutarın karar ve ilam harcının dörtte biri olduğunu belirtmiştir.

İade davası açılması muhatabın mektubu paraya çevirme imkânını ortadan kaldırmaz. Somut olayda bu yönde bir tehlike varsa dava ile birlikte 6100 sayılı Hukuk Muhakemeleri Kanunu'nun 389. maddesi uyarınca ödemenin durdurulmasına yönelik ihtiyati tedbir de talep edilmelidir. Mahkemelerin bu talebi, garanti taahhüdünün bağımsızlığı nedeniyle dar yorumladığı ve teminat karşılığında kabul ettiği unutulmamalıdır.

## 7. Arabuluculuk Dava Şartı

TTK m.5/A, 7445 sayılı Kanun'la yapılan ve 01.09.2023 tarihinde yürürlüğe giren değişiklikten sonra, konusu bir miktar para olan alacak, tazminat, itirazın iptali, menfi tespit ve istirdat davalarında arabulucuya başvuruyu dava şartı saymaktadır. Yalnızca iade ve hükümsüzlük tespiti istenen davanın bu kapsama girip girmediği lafzen açık değildir. Bununla birlikte mektup belirli bir paranın ödenmesi taahhüdünü içerdiğinden talebin menfi tespit olarak nitelendirilmesi mümkündür. Komisyon tazmini de istendiğinde davanın kapsamda olduğu tartışmasızdır.

Yargıtay 6. Hukuk Dairesi, 01.07.2024 tarihli ve E.2022/5267, K.2024/2376 sayılı kararında hak ediş alacağı ile teminat mektubunun iadesinin birlikte istendiği davada arabuluculuk şartını aramış, dava açıldıktan sonra yapılan başvurunun eksikliği gidermediği sonucuna oy çokluğuyla varmıştır. Şartın sonradan tamamlanamaması karşısında, talep yalnızca iadeden ibaret olsa bile dava öncesinde arabulucuya başvurmak güvenli yoldur.

## 8. Komisyon Yükü ve Muhataptan Tazmini

Komisyon, lehtar ile banka arasındaki gayrinakdî kredi sözleşmesinden doğar ve mektup kayıtlarda kaldığı sürece tahakkuk eder. Muhatabın mektubu haksız yere alıkoyması lehtara bankaya karşı ödemeden kaçınma imkânı vermez, çünkü bankanın riski hukuken devam etmektedir. Zarardan, iade borcunda temerrüde düşen muhatap sorumludur. TBK m.118 uyarınca temerrüde düşen borçlu, kusursuzluğunu ispat etmedikçe geç ifadan doğan zararı gidermekle yükümlüdür.

Yargıtay 15. Hukuk Dairesi'nin 10.01.2019 tarihli ve E.2018/4591, K.2019/106 sayılı kararı bu talebin nasıl inceleneceğini gösterir. Yüklenici, teminat mektuplarının geç iade edilmesi nedeniyle ödediği komisyonları idareden talep etmiştir. Daire üç hususun araştırılmasını aramıştır: sözleşme hükümlerine göre mektubun iade edilmesi gereken tarih, bu tarihten sonra bankaya fiilen ödenen komisyon tutarları ve muhatabın usulüne uygun biçimde temerrüde düşürülüp düşürülmediği. Ödenen tutarların bankadan sorulması gerektiği de kararda belirtilmiştir.

Bu ölçütler ispat yükünün çerçevesini çizer. Lehtar iade koşullarının oluştuğu tarihi belgelemeli, ihtarın tebliğ tarihini ortaya koymalı ve bu tarihten sonraki komisyon ödemelerini banka kayıtlarıyla göstermelidir. Hükümsüzlüğün tespit edilmesi komisyon talebinin kabulünü kendiliğinden getirmez. 1996 tarihli kararda mektubun hükümsüzlüğü tespit edilmiş, davacının diğer istemleri ise reddedilmiştir. Komisyon talebi ayrıca ileri sürülmeli ve ayrıca temellendirilmelidir.

## 9. Sözleşme Aşamasında Alınabilecek Önlemler

İade uyuşmazlıklarının büyük bölümü mektup metni ve asıl sözleşme hazırlanırken önlenebilir. En etkili araç, mektubun vadeli düzenlenmesi ve TBK m.128/2'ye uygun hükümsüzlük kaydını taşımasıdır. Kamu ihalelerinde kullanılan standart kesin teminat mektubu metni bu kaydı zaten içerir. Özel sözleşmelerde ise muhataplar çoğu zaman süresiz mektup talep eder ve lehtarın pazarlık gücü belirleyici olur.

Süresiz mektuptan kaçınılamadığında asıl sözleşmeye üç hüküm konulması lehtarın konumunu güçlendirir. Birincisi, iadenin bağlandığı olayın ve bu olaydan sonra işleyecek sürenin açıkça yazılmasıdır. İkincisi, iş ilerledikçe veya avans mahsup edildikçe mektup tutarının kademeli olarak azaltılmasıdır. Üçüncüsü, iade süresinin aşılması hâlinde işleyen komisyon ve masrafların muhataba ait olacağının kararlaştırılmasıdır. Son hüküm, komisyon talebinde temerrüt ve zararın ispatını büyük ölçüde kolaylaştırır.

Tarafların ve bankanın altyapısı elverişliyse mektubun elektronik ortamda düzenlenmesi de tercih edilmelidir. İade bildirimi sistem üzerinden yapıldığından aslın teslimine ilişkin gecikmeler ve kayıp riski ortadan kalkar.

## 10. Sıkça Sorulan Sorular

### Süresiz teminat mektubu zamanla kendiliğinden hükümsüz olur mu?

Olmaz. Teminat mektubuna özgü bir zamanaşımı hükmü bulunmadığından TBK m.146'daki on yıllık genel süre uygulanır ve bu süre mektubun düzenlendiği tarihte değil, riskin gerçekleştiği tarihte işlemeye başlar. Risk gerçekleşmemişse süre işlemez; beklemek lehtar bakımından çözüm değildir.

### Vadesi dolan teminat mektubu hükümsüz kalır mı?

Mektubun metnine bağlıdır. Vadeye kadar yazılı tazmin talebi ulaşmadığı takdirde hükümsüz olacağı kaydını taşıyan mektupta bankanın sorumluluğu vadede sona erer (TBK m.128/2). Bu kaydı taşımayan vadeli mektupta, risk vade içinde gerçekleşmişse muhatap zamanaşımı süresi içinde tazmin talebinde bulunabilir.

### Bankaya yapılan bildirim mektup kaydını kapatır mı?

Kapatmaz. Banka, muhatabın iradesi veya bir mahkeme kararı olmadan riski sona ermiş sayamaz. Kayıt; mektup aslının iadesi, muhatabın yazılı ibrası, hükümsüzlük kaydı taşıyan mektupta vadenin talepsiz dolması, elektronik mektupta iadenin sistem üzerinden yapılması veya kesinleşmiş mahkeme kararıyla kapanır.

### Mektup iade edilmezse hangi dava açılır?

Muhataba karşı mektubun iadesi ve hükümsüzlüğünün tespiti istenir; kesinleşen karar bankaya ibraz edilerek kayıt kapatılır. Uyuşmazlık her iki tarafın ticari işletmesiyle ilgiliyse dava asliye ticaret mahkemesinde, aksi hâlde asliye hukuk mahkemesinde görülür. Paraya çevirme tehlikesi varsa dava ile birlikte ihtiyati tedbir de talep edilmelidir.

### Dava açmadan önce arabulucuya başvurmak gerekir mi?

Yalnızca iade ve hükümsüzlük tespiti istenen davanın TTK m.5/A kapsamına girip girmediği lafzen açık değildir; komisyon tazmini de isteniyorsa dava kapsamdadır. Dava şartı sonradan tamamlanamadığından, talep yalnızca iadeden ibaret olsa bile dava öncesinde arabulucuya başvurmak güvenli yoldur.

### İade edilmeyen mektup için ödenen komisyon muhataptan istenebilir mi?

İstenebilir. İade borcunda temerrüde düşen muhatap, kusursuzluğunu ispat etmedikçe geç iadeden doğan zararı gidermekle yükümlüdür (TBK m.118). Lehtarın mektubun iade edilmesi gereken tarihi, ihtarın tebliğ tarihini ve bu tarihten sonra bankaya ödediği komisyonları belgelemesi gerekir. Lehtar bu sürede bankaya komisyon ödemekten kaçınamaz.

## 11. Sonuç

Teminat mektubunda asıl borcun sona ermesi ile banka kaydının kapanması ayrı olaylardır ve aradaki sürenin maliyetini lehtar üstlenir. Süresiz mektup zamanla kendiliğinden hükümsüz kalmaz. Hükümsüzlük kaydı taşımayan vadeli mektup da aynı sonucu doğurur. Lehtarın elindeki araçlar sırasıyla belgeye dayalı ihtar, arabuluculuk ve iade ile hükümsüzlük tespiti davasıdır. Komisyon zararının geri alınabilmesi ise temerrüt tarihinin ve ödemelerin baştan itibaren belgelenmesine bağlıdır. Bu nedenle iade süreci işin kabulüyle birlikte başlatılmalı, mektup metni ve sözleşme hükümleri de başlangıçta bu ihtimale göre kurulmalıdır.

## Kaynakça

- 6098 sayılı Türk Borçlar Kanunu m.117, m.118, m.128, m.146; 4721 sayılı Türk Medeni Kanunu m.2.
- 6102 sayılı Türk Ticaret Kanunu m.4, m.5, m.5/A; 7445 sayılı Kanun m.31.
- 6100 sayılı Hukuk Muhakemeleri Kanunu m.389; 492 sayılı Harçlar Kanunu m.16, m.28, m.30, m.32.
- 4735 sayılı Kamu İhale Sözleşmeleri Kanunu m.13, m.14; Kamu İhale Genel Tebliği, bölüm 18.4.
- Muhasebat Genel Müdürlüğü Genel Tebliği (e-Teminat Mektubu İşlemleri), Resmî Gazete, 02.03.2024, sayı 32477.
- Ticaret Bakanlığı Gümrükler Genel Müdürlüğü, "Teminat Mektupları-Zaman Aşımı" konulu 05.11.2021 tarihli yazı.
- Yargıtay İçtihadı Birleştirme Kararı, 13.12.1967, E.1966/16, K.1967/7.
- Yargıtay İçtihadı Birleştirme Kararı, 11.06.1969, E.1969/4, K.1969/6.
- Yargıtay Hukuk Genel Kurulu, 26.01.1974, 1585/76.
- Yargıtay 11. Hukuk Dairesi, 05.07.1996, E.1996/1255, K.1996/5043.
- Yargıtay 11. Hukuk Dairesi, 24.01.2013, E.2012/798, K.2013/1542.
- Yargıtay 19. Hukuk Dairesi, 21.02.2013, E.2012/15577, K.2013/3347.
- Yargıtay 19. Hukuk Dairesi, 02.12.2015, E.2015/6405, K.2015/16041.
- Yargıtay 15. Hukuk Dairesi, 29.09.2016, E.2016/3008, K.2016/4081.
- Yargıtay 15. Hukuk Dairesi, 10.01.2019, E.2018/4591, K.2019/106.
- Yargıtay 11. Hukuk Dairesi, 04.04.2019, E.2017/2572, K.2019/2649.
- Yargıtay 6. Hukuk Dairesi, 01.07.2024, E.2022/5267, K.2024/2376.
- Koç, Himmet, "Hukuki Açıdan Banka Teminat Mektupları", Ankara Üniversitesi Hukuk Fakültesi Dergisi, C.69, S.2, 2020, s.567-602.`,
  },
  {
    slug: "hgs-ihlalli-gecis-borclari-ve-icra-takipleri-6001-m30",
    date: "2026-11-22",
    category: "icra",
    lang: "tr",
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Kasım 2026'da otoyol ve köprü geçiş ücretleri, tutarlarıyla orantısız büyüklükte bir tartışmanın konusu olmuştur. Basına yansıyan örneklerde 54,50 TL'lik bir geçiş için 2.157 TL, 210 TL'lik bir geçiş için 4.200 TL ödendiği ileri sürülmüş; birçok araç sahibi borçtan ilk kez icra dairesinden gelen ödeme emriyle haberdar olduğunu belirtmiştir. Şikayetvar verilerine dayanan haberlere göre Ekim 2026'da Karayolları Genel Müdürlüğüne (KGM) yönelik şikâyetler yüzde 311, Hızlı Geçiş Sistemine (HGS) ilişkin şikâyetler yüzde 24 artmıştır. Ulaştırma ve Altyapı Bakanı 20 Kasım 2026'da, özel otoyol şirketlerinin yürüttüğü avukatlık ve icra uygulamalarının durdurulacağını, mevzuat çalışması tamamlanana kadar da vatandaşlara yönelik icra takibi uygulanmayacağını açıklamıştır.

Kamuoyundaki tartışma dört kat cezanın ölçülü olup olmadığı sorusunda yoğunlaşmıştır. Bu yazıda sorun iki başka noktadan ele alınmaktadır. Birincisi, "HGS cezası" diye anılan şey hukuken tek bir kurum değildir: geçilen yolu KGM'nin mi yoksa bir işletici şirketin mi işlettiğine göre alacağın niteliği, tahsil usulü ve başvuru yolu baştan sona değişir. İkincisi, 20 Kasım açıklaması derdest icra dosyalarındaki kanuni süreleri kendiliğinden durdurmamaktadır; ödeme emri tebliğ edilmiş bir araç sahibi bakımından yedi günlük itiraz süresi işlemeye devam eder.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık niteliği taşımaz. Değerlendirme 22 Kasım 2026 itibarıyla yürürlükteki mevzuata ve basına yansıyan bilgilere dayanmaktadır. Basında yer alan borç tutarları ilgililerin beyanıdır ve dosya içerikleri kamuya açık değildir. Açıklanan kararların hukuki altyapısını oluşturacak bir metin bu tarih itibarıyla yayımlanmamıştır.

## 2. İki Ayrı Rejim: KGM Yolları ve İşletici Şirket Yolları

Dayanak hüküm, 6001 sayılı Karayolları Genel Müdürlüğünün Hizmetleri Hakkında Kanun'un 30. maddesidir. Madde, geçiş ücretini ödemeden geçen araç sahibini iki ayrı fıkrada düzenler.

KGM'nin kendi işlettiği otoyol ve köprülerde birinci fıkra uygulanır. Yaptırım, geçiş ücretinin dört katı tutarında bir idari para cezasıdır. Cezayı KGM verir, ödenmeyen tutar 6183 sayılı Kanun'a göre vergi dairesince tahsil edilir ve cezaya karşı tebliğden itibaren on beş gün içinde sulh ceza hâkimliğine başvurulur (5326 sayılı Kabahatler Kanunu m.27).

Yap-işlet-devret modeliyle yapılan veya işletme hakkı devredilen yollarda beşinci fıkra uygulanır. Osmangazi Köprüsü, Yavuz Sultan Selim Köprüsü, Kuzey Marmara Otoyolu ve Avrasya Tüneli bu grubun bilinen örnekleridir. Bu yollarda geçiş ücreti ile dört katı tutarındaki ceza, Kanun'un ifadesiyle genel hükümlere göre tahsil edilir. Bunun uygulamadaki karşılığı, işletici şirketin 2004 sayılı İcra ve İflas Kanunu (İİK) uyarınca başlattığı ilamsız icra takibi ve itiraz hâlinde hukuk mahkemesinde açtığı davadır. Kasım 2026'da tartışılan icra dosyaları bu ikinci gruba aittir; Bakanlık açıklamasının muhatabı da özel otoyol şirketleridir.

Süreler bakımından iki rejim 2022'den beri aynı kademeyi izler. Geçişi izleyen on beş gün içinde ücretini ödeyen araç sahibine ceza uygulanmaz (m.30/7). On altıncı gün ile kırk beşinci gün arasında ödeme yapılırsa ücretle birlikte yalnızca bir kat ceza alınır. Dört kat ceza kırk beşinci günden sonra gündeme gelir. Bu kademeyi getiren 7417 sayılı Kanun, işletici şirketler bakımından bir koşul daha eklemiştir: dört kat ceza istenmeden en az on beş gün önce araç sahibine kısa mesaj, e-posta, ihbarname veya e-Devlet bildirimi gibi yollardan biriyle bilgi verilmelidir. Bildirim, ücret toplama sisteminde kayıtlı iletişim bilgilerine göre yapılır; HGS hesabındaki telefon numarasının veya adresin güncel olmaması bu nedenle araç sahibinin aleyhine sonuç doğurabilir.

Yaptırımın oranı zaman içinde hafiflemiştir. 2018'e kadar ceza geçiş ücretinin on katıydı. O yıl 7144 sayılı Kanun'la dört kata indirilmiş, 2022'de yukarıdaki kademeli yapı kabul edilmiştir. Hazırlandığı açıklanan düzenleme, 2018'den bu yana aynı maddeye yapılacak üçüncü müdahale olacaktır.

## 3. Şirketin Alacağının Hukuki Niteliği

Kanun beşinci fıkrada da "ceza" sözcüğünü kullanır. Buna karşılık Anayasa Mahkemesi, on kat cezanın yürürlükte olduğu dönemde verdiği 18 Ocak 2018 tarihli kararında (E.2017/166, K.2018/8) işletici şirketin tahsil ettiği tutarı klasik anlamda bir idari para cezası saymamıştır. Mahkemeye göre tutar geçiş ücretine bağlıdır, işletme gelirini etkiler, süreci baştan sona şirket yürütür ve idare sürece karışmaz; ortada idari yaptırımdan çok özel hukuka yakın, kendine özgü bir yaptırım vardır. Karar oy çokluğuyla alınmıştır. Karşı oy kullanan iki üye tutarın idari para cezası olduğunu, ceza verme yetkisinin bir özel hukuk tüzel kişisine bırakılmasının Anayasa m.128 ile bağdaşmadığını savunmuştur.

Bu nitelendirmenin araç sahibi bakımından sonuçları ağırdır. Şirketin talebi bir idari işlem olmadığından Kabahatler Kanunu'ndaki başvuru yolu işlemez; uyuşmazlık icra dairesinde ve hukuk mahkemesinde çözülür. İdari para cezalarına özgü güvenceler, başta cezanın bir idari yaptırım kararıyla tebliğ edilmesi ve bu karara karşı sulh ceza hâkimliğine başvurulabilmesi olmak üzere, burada uygulanmaz. Yargıtay 3. Hukuk Dairesi de 2022 tarihli kararlarında tutarın kanundan doğduğunu vurgulamış; 2022 değişikliğinden önceki bir geçişte araç sahibine bildirim yapılmamış olmasını şirketin talebine engel saymamıştır (28.11.2022, E.2022/7451, K.2022/8964).

5 Temmuz 2022'den sonraki geçişlerde tablo farklıdır. On beş gün önceden bildirim artık kanun metninin parçasıdır ve bildirimin yapıldığını ispat yükü, bundan hak çıkaran şirkete düşer. Bildirim hiç yapılmamışsa veya ispat edilemiyorsa dört kat tutarın istenip istenemeyeceği konusunda, erişilebilen Yargıtay kararları arasında soruyu doğrudan çözen bir karara rastlanmamıştır. "Borcu ilk kez icradan öğrendim" şikâyetinin hukuki karşılığı bu sorudur.

## 4. Küçük Bir Borç Nasıl Büyür?

Tek bir geçiş üzerinden hesap yapıldığında kanuni tavan bellidir: 54,50 TL'lik bir geçişte ücret ile dört kat cezanın toplamı 272,50 TL eder. Basında anılan tutarlarla bu rakam arasındaki fark cezadan değil, takibin kendisinden doğar. İcra dosyasında asıl alacağa işlemiş faiz, başvurma harcı, peşin harç, tebligat gideri, tahsil harcı ve alacaklı vekili lehine vekâlet ücreti eklenir.

Bu kalemlerin bir bölümü alacağın büyüklüğünden bağımsızdır. Başvurma harcı ve tebligat gideri maktudur; birkaç yüz liralık bir alacak için de birkaç yüz bin liralık bir alacak için de aynı tutarda ödenir. Küçük alacaklarda toplamı büyüten asıl unsur budur. Geçişlerin ayrı ayrı takibe konulması hâlinde maktu giderler geçiş sayısı kadar çoğalır.

Vekâlet ücreti bakımından ise bir üst sınır vardır. 3 Kasım 2026 tarihli Resmî Gazete'de yayımlanan Avukatlık Asgari Ücret Tarifesi'ne göre takip miktarı 78.125 TL'yi geçmeyen icra takiplerinde maktu ücret uygulanır ve bu ücret takipte kesinleşen miktarı aşamaz (m.11/1). Önceki tarifede aynı sınır "asıl alacağı geçemez" biçiminde ifade edilmişti. Birkaç yüz liralık bir takipte vekâlet ücreti de kural olarak bu düzeyde kalmalıdır. Vekâlet ücretinin veya masrafların hatalı hesaplandığı düşünülüyorsa başvurulacak yol icra mahkemesine şikâyettir (İİK m.16).

## 5. 20 Kasım Açıklamasının Hukuki Değeri

Açıklamada beş karar sayılmıştır:

- Özel otoyol şirketlerinin süresi geçmiş tahsilatlar için yürüttüğü avukatlık ve icra uygulamalarının derhal durdurulması ve bu uygulamanın yeniden düzenlenmesi.
- HGS hesaplarının kredi kartına bağlanarak otomatik ödeme talimatı verilmesinin teşvik edilmesi.
- Hatalı geçişler konusunda mevcut kanallara ek iletişim yöntemleriyle bilgilendirme yapılması.
- Ödeme kanallarının, kişisel verilerin korunması kurallarına uygun biçimde çeşitlendirilmesi.
- Bu başlıklara ilişkin mevzuat çalışması tamamlanana kadar vatandaşlara yönelik icra takibi uygulanmaması.

Açıklamaya göre söz konusu icra takipleri toplam geçişlerin yüzde 0,43'üne karşılık gelmektedir. Metinde bir kanun veya madde numarası anılmamış, mevzuat çalışması için süre verilmemiştir.

İlamsız icra takibi alacaklının talebiyle başlar ve onun talepleriyle ilerler; takibin tarafı Bakanlık değil, işletici şirkettir. Şirketin talep hakkı doğrudan Kanun'un 30. maddesinden doğar ve bir kanun hükmünün uygulanması açıklama yoluyla askıya alınamaz. Açıklama bu nedenle, idarenin görevlendirdiği şirketlerin bundan böyle takip işlemi talep etmeyeceğine ilişkin bir irade beyanı olarak anlaşılmalıdır. Şirketlerin bu yönde davranması beklenir. Bununla birlikte 22 Kasım 2026 itibarıyla icra dairelerini bağlayan bir kanun, yönetmelik veya mahkeme kararı yoktur. Bundan üç sonuç çıkar.

Ödeme emri tebliğ edilmiş araç sahibi bakımından yedi günlük itiraz süresi işlemektedir (İİK m.62). Süre kanundan doğar ve kesindir. Açıklamaya güvenerek beklemek, itiraz edilmemiş takibin kesinleşmesi sonucunu doğurur.

Kesinleşmiş takiplerde haciz istenmemesi şirketin tutumuna bağlıdır. Alacaklı bir yıl içinde haciz talep etmezse dosya işlemden kaldırılır; ancak alacak sona ermez ve takip yenilenebilir (İİK m.78). Durdurma, hukuki sonucu bakımından bir af değil, bir ertelemedir.

Geçmişte ödenmiş tutarların akıbeti belirsizdir. 2022 değişikliğinde kanun koyucu yeni ve hafif hükümleri henüz ödenmemiş cezalara uygulamış, o tarihten önce tahsil edilmiş tutarların iade edilmeyeceğini ise açıkça hükme bağlamıştır (6001 sayılı Kanun geçici m.6). Hazırlanan düzenlemenin aynı yolu izleyip izlemeyeceği bilinmemektedir. İzlemesi hâlinde, borcunu ödemiş olanla ödememiş olan arasında ödememiş olan lehine bir fark doğacaktır.

## 6. Araç Sahibinin Başvuru Yolları

Başvuru yolu, talebin kimden geldiğine ve takibin hangi aşamada olduğuna göre belirlenir.

- KGM'nin verdiği idari para cezası. Tebliğden itibaren on beş gün içinde sulh ceza hâkimliğine başvurulur.
- İşletici şirketin gönderdiği ödeme emri. Tebliğden itibaren yedi gün içinde icra dairesine itiraz edilir. İtirazda sebep göstermek zorunlu değildir ve itirazla takip durur (İİK m.62, m.66). Geçiş ücreti kabul edilip yalnızca cezaya ve fer'ilerine itiraz edilecekse itiraz edilen tutar açıkça gösterilmelidir; aksi hâlde itiraz yapılmamış sayılır (m.62/4).
- İtirazdan sonrası. Şirket bir yıl içinde itirazın iptali davası açabilir. Davayı kaybeden borçlu, hükmedilen tutarın yüzde yirmisinden az olmamak üzere icra inkâr tazminatına mahkûm edilebilir (m.67). İtirazın somut bir savunmaya dayanması bu nedenle önemlidir.
- Süresi geçmiş itiraz. Ödeme emri usulsüz tebliğ edilmişse tebligatın öğrenildiği tarih esas alınır (7201 sayılı Tebligat Kanunu m.32). Kusursuz bir engel yüzünden süre kaçırılmışsa gecikmiş itiraz (İİK m.65), bunların dışında menfi tespit davası gündeme gelir. Takip sırasında ödemek zorunda kalan kişi, ödeme tarihinden itibaren bir yıl içinde istirdat davası açabilir (m.72).
- Tüketici hakem heyeti. Araç ticari veya mesleki amaçla kullanılmıyorsa uyuşmazlık uygulamada tüketici uyuşmazlığı olarak görülmektedir; Yargıtay'a ulaşan dosyalarda ilk derece mahkemesi çoğunlukla tüketici mahkemesidir. Ödenmiş bir tutarın iadesi istenecekse, 2026 yılı için 186.000 TL'nin altındaki taleplerde tüketici hakem heyetine başvuru zorunludur (6502 sayılı Kanun m.68).

Savunmanın içeriği olaya göre değişir: geçişin yapılmadığı veya plakanın yanlış okunduğu, aracın geçiş tarihinde başkasına ait olduğu, 2022 sonrasındaki bir geçişte bildirim yapılmadığı, geçiş anında hesapta yeterli bakiye bulunduğu ileri sürülebilir. HGS hesap hareketleri, yükleme dekontları, banka ve kart ekstreleri ile araç satış belgeleri bu savunmaların başlıca delilleridir. KGM'ye veya şirkete yapılan düzeltme başvurusu icra dosyasındaki süreleri durdurmaz.

## 7. Sistem Kaynaklı Sorunlar ve Otomatik Ödeme Talimatı

Şikâyetlerin bir bölümü, hesapta yeterli bakiye bulunduğu hâlde geçiş ücretinin tahsil edilmediği iddiasına dayanmaktadır. Bakan, eskiyen etiketlerin ve kirli veya deforme plakaların zaman zaman okuma sorununa yol açtığını, yanlışlık bildirildiğinde geriye dönük işlemlerin iptal edilebildiğini belirtmiştir. Kanun'un 30. maddesi ise ödememenin sebebine göre bir ayrım yapmaz. Erişilebilen ilk derece mahkemesi kararlarında HGS hesabını geçişe elverişli tutma yükümlülüğü araç sahibine yüklenmektedir. Ücretin tahsil edilememesi araç sahibine yüklenemeyen bir sistem hatasından ileri geliyorsa dört kat tutarın istenip istenemeyeceği, kanun metninin cevaplamadığı bir sorudur. Açıklamadaki "hatalı geçişler" başlığı bu boşluğun dolaylı bir kabulü sayılabilir.

İkinci sorun sorgulama ve ödeme kanallarıyla ilgilidir. 15 Ekim 2026'dan itibaren ihlalli geçiş sorgulama ve ödeme işlemlerinin bir bölümü e-Devlet üzerinden kimlik doğrulamasına bağlanmıştır; Bakanlık değişikliği kişisel verilerin korunması gerekçesiyle açıklamıştır. Basına yansıyan şikâyetlere göre başkası adına kayıtlı araçların borcu ödenememekte, toplu ödeme yapılamamakta, ödenen borç sistemden düşmemektedir. On beş günlük cezasız ödeme süresi geçiş tarihinden başlar ve sorgulamadaki güçlük bu süreyi durdurmaz. Ödeme kanalının daraltılması ile sürenin işlemeye devam etmesi bir araya geldiğinde, ödeme iradesi bulunan kullanıcı da cezalı duruma düşebilmektedir.

Açıklamanın otomatik ödemeye ilişkin başlığı sorunu bir bankacılık ilişkisine taşımaktadır. HGS hesabı ön ödemeli bir hesaptır ve çoğunlukla bir banka veya PTT aracılığıyla açılır. Hesap kredi kartına veya mevduat hesabına bağlanıp otomatik yükleme talimatı verildiğinde, bakiye yetersizliği riskinin önemli bir bölümü talimatı yerine getirecek kuruluşa geçer. Talimat geçerli, limit veya bakiye müsaitken yükleme yapılmamışsa araç sahibinin işletici şirkete olan borcu bundan etkilenmez. Uğradığı zararı talimatı yerine getirmeyen kuruluştan isteyip isteyemeyeceği ise ayrı bir sözleşmesel sorumluluk sorusudur. Otomatik ödeme yaygınlaştıkça bu tür uyuşmazlıkların bir bölümünün araç sahibi ile banka arasına taşınması beklenir.

## 8. Sonuç

HGS tartışması tek bir ceza rejimine ilişkin değildir. KGM'nin işlettiği yollarda bir idari para cezası ve ona özgü başvuru yolu vardır. İşletici şirket yollarında ise Anayasa Mahkemesinin kendine özgü saydığı, özel hukuk usulleriyle tahsil edilen bir alacak söz konusudur ve Kasım 2026'daki şikâyetlerin kaynağı bu ikinci rejimdir. Küçük tutarlı geçiş borçlarını büyüten unsur dört kat cezadan çok, alacağın büyüklüğünden bağımsız takip giderleridir.

20 Kasım açıklaması şirketlerin takip işlemlerini fiilen durdurabilir; ancak kanuni süreleri durdurmaz ve alacağı ortadan kaldırmaz. Ödeme emri almış araç sahibinin yedi günlük itiraz süresi, yeni bir düzenleme yürürlüğe girene kadar olağan biçimde işlemektedir. Hazırlanacak düzenlemenin dört soruya cevap vermesi beklenir: bildirimin nasıl ispat edileceği ve yapılmamasının sonucu, küçük alacaklarda takip giderlerinin sınırı, sistem hatasından doğan ödememelerde sorumluluğun kime ait olduğu ve bugüne kadar tahsil edilmiş tutarların akıbeti.

## Kaynakça

- 6001 sayılı Karayolları Genel Müdürlüğünün Hizmetleri Hakkında Kanun m.30, geçici m.6; 7144 sayılı Kanun m.18; 7417 sayılı Kanun m.53, m.54.
- Tahsilat Genel Tebliği (Seri: B, Sıra No: 13), 2022.
- 2004 sayılı İcra ve İflas Kanunu m.16, m.62, m.65, m.66, m.67, m.72, m.78.
- 5326 sayılı Kabahatler Kanunu m.27; 7201 sayılı Tebligat Kanunu m.32; 6502 sayılı Tüketicinin Korunması Hakkında Kanun m.68.
- Avukatlık Asgari Ücret Tarifesi m.11, Resmî Gazete, 03.11.2026, sayı 33419.
- Anayasa Mahkemesi, 18.01.2018, E.2017/166, K.2018/8, Resmî Gazete, 27.02.2018, sayı 30345.
- Yargıtay 3. Hukuk Dairesi, 28.11.2022, E.2022/7451, K.2022/8964 (kanun yararına bozma), Resmî Gazete, 29.12.2022.
- Ulaştırma ve Altyapı Bakanı Abdulkadir Uraloğlu'nun 20.11.2026 tarihli açıklaması (Sözcü ve Yeni Asır haberleri üzerinden).
- Cumhuriyet, "HGS şikâyetleri katlandı! Bakiye var, tahsilat yok: Borç icrada ortaya çıkıyor" (17.11.2026).
- Nefes, "HGS tuzağına isyan büyüyor. Borç ancak icrada ortaya çıkıyor" (19.11.2026).
- Sigorta Sözcü, "HGS Nedir, Cezaları Nereden Ödenir?" (18.11.2026).`,
  },
  {
    slug: "anthropic-halka-arzi-ve-turkiyede-yerlesik-yatirimci",
    date: "2026-11-19",
    category: "sermaye-piyasasi",
    lang: "tr",
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Claude adlı yapay zekâ modellerinin geliştiricisi Anthropic, PBC'nin payları 19 Kasım 2026 tarihinde Nasdaq'ta ANT koduyla işlem görmeye başlamıştır. Halka arz, 81,3 milyar ABD doları tutarındaki büyüklüğüyle bugüne kadar gerçekleştirilen en büyük halka arz olarak kayda geçmiştir. Türkiye'de yerleşik yatırımcı bakımından konu, bir yatırım kararından önce bir hukuki erişim sorunudur: Bu paylar hangi kanaldan ve hangi mevzuata dayanılarak edinilebilir, edinilen pay üzerinde yatırımcının hukuki konumu nedir ve elde edilen kazanç nasıl vergilendirilir?

Bu yazıda sırasıyla halka arzın ana hatları, Türkiye'de bir halka arz yapılmamış olmasının sonuçları, kambiyo ve sermaye piyasası mevzuatının ikincil piyasa işlemlerine tanıdığı çerçeve, yurt dışında doğrudan hesap açılması, saklama ve yatırımcı koruması, A grubu payların yönetişimdeki yeri ve vergilendirme ele alınmaktadır.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık, vergi danışmanlığı veya yatırım tavsiyesi niteliği taşımaz. Değerlendirme, 19 Kasım 2026 itibarıyla kamuya açık izahnameye, basına yansıyan bilgilere ve yürürlükteki mevzuata dayanmaktadır. Yazı, payın yatırım değeri hakkında herhangi bir değerlendirme içermemektedir.

## 2. Halka Arzın Ana Hatları

Halka arz fiyatı 18 Kasım 2026 tarihinde pay başına 83 ABD doları olarak belirlenmiştir. Bu fiyat, izahnamede öngörülen 70 ila 78 dolarlık aralığın üzerindedir. Nihai izahnameye göre 980.000.000 A grubu pay satılmıştır; bunların 956.351.354'ü şirket, 23.648.646'sı mevcut pay sahipleri tarafından satışa sunulmuştur. Halka arzın büyüklüğü 81,3 milyar dolardır; böylece Haziran 2026'daki SpaceX halka arzının 75 milyar dolarlık rekoru aşılmıştır. Aracı kuruluşlara ayrıca 147 milyon paya kadar ek satış hakkı tanınmıştır.

Paylar 19 Kasım 2026 tarihinde Nasdaq'ta işlem görmeye başlamış, ilk işlem 111,50 dolardan gerçekleşmiştir. Halka arzla eş zamanlı olarak, stratejik ortaklara oy hakkı bulunmayan N grubu paylar üzerinden 26 milyar dolar tutarında ayrı bir tahsisli satış yapılmıştır.

Bu yazının konusu bakımından belirleyici olan husus, halka arzın coğrafi kapsamıdır. İzahname uyarınca paylar, ABD'nin yanı sıra Avustralya, Kanada, bazı Avrupa Ekonomik Alanı üyesi devletler, Japonya, İsviçre ve Birleşik Krallık'ta da halka arz edilmiştir. Şirket, payların bu ülkelerdeki borsalarda kote edilmesini öngörmemiş; tek işlem yeri olarak Nasdaq'ı belirlemiştir. Türkiye, halka arz yapılan ülkeler arasında yer almamaktadır.

## 3. Birincil Piyasa: Türkiye'de Halka Arz Yapılmamış Olmasının Anlamı

6362 sayılı Sermaye Piyasası Kanunu (SPKn) m.4/1 uyarınca sermaye piyasası araçlarının halka arz edilebilmesi, Sermaye Piyasası Kurulunca (SPK) onaylanmış bir izahnamenin varlığına bağlıdır. Yabancı ihraççılar bakımından bu kural, VII-128.4 sayılı Yabancı Sermaye Piyasası Araçları ve Depo Sertifikaları ile Yabancı Yatırım Fonu Payları Tebliği ile somutlaştırılmıştır. Tebliğ, yabancı sermaye piyasası araçlarının Türkiye'de halka arzını Kurula başvuru (m.2/1), Türkiye'de bir temsilci atanması (m.6) ve izahname hazırlanması (m.7 ve m.8) şartlarına bağlamaktadır. Türk Parası Kıymetini Koruma Hakkında 32 sayılı Karar da dışarıda yerleşik kişilerin Türkiye'deki halka arz ve satışlarını sermaye piyasası mevzuatına tabi kılmaktadır (m.15).

Anthropic bu usulü işletmemiştir. Dolayısıyla Türkiye'de yerleşik yatırımcıya yönelik bir halka arz hukuken mevcut değildir ve bu yatırımcının halka arz fiyatından tahsisat talep edebileceği bir kanal açılmamıştır. İzahnamede bireysel yatırımcılara ayrılacağı belirtilen ve payların yüzde 20'sine kadar çıkabilen dilim, ABD'deki aracı kuruluşların ve halka arz yapılan diğer ülkelerdeki yetkili aracıların müşterilerine özgüdür.

Bu tespitin iki sonucu vardır. İlk olarak, Türkiye'de yerleşik yatırımcı payı ancak ikincil piyasada, yani 19 Kasım'dan itibaren Nasdaq'ta oluşan fiyattan edinebilir; 83 dolarlık halka arz fiyatı ile 111,50 dolarlık açılış fiyatı arasındaki fark, birincil piyasaya erişimin bulunmamasının ekonomik karşılığıdır. İkinci olarak, Türkiye'de onaylanmış bir izahname bulunmadığından SPKn m.10'da düzenlenen izahname sorumluluğu rejimi bu ihraç bakımından uygulama alanı bulmaz; yatırımcının dayanabileceği kamuyu aydınlatma belgesi, ABD hukukuna tabi izahnamedir.

Basında, yurt dışı pay işlemi sunan bazı aracı kurumların işlemler başlamadan önce ön emir topladığı bildirilmiştir. Bu uygulama hukuki niteliği itibarıyla halka arza katılım değil, pay işleme açıldığında piyasaya iletilecek bir ikincil piyasa emridir. Nitekim VII-128.4 sayılı Tebliğ m.2/4, yetkili kuruluşlar aracılığıyla yurt dışı piyasalarda işlem gören araçların alım satımını ancak halka arz niteliği taşımaması kaydıyla Tebliğ kapsamı dışında tutmaktadır.

## 4. İkincil Piyasa: Kambiyo ve Sermaye Piyasası Mevzuatı Bakımından Erişim

İkincil piyasadan edinimin hukuki dayanağı iki katmanlıdır. Kambiyo mevzuatı bakımından 32 sayılı Karar m.15, Türkiye'de yerleşik kişilerin yurt dışı mali piyasalarda işlem gören menkul kıymetleri satın almalarını, satmalarını ve alış bedellerini yurt dışına transfer ettirmelerini serbest bırakmaktadır. Serbesti iki şarta bağlanmıştır: İşlem, bankalar veya sermaye piyasası mevzuatına göre yetkili aracı kurumlar vasıtasıyla yapılmalı ve bedel transferi bankalar üzerinden gerçekleşmelidir.

Sermaye piyasası mevzuatı bakımından çerçeveyi III-37.1 sayılı Yatırım Hizmetleri ve Faaliyetleri ile Yan Hizmetlere İlişkin Esaslar Hakkında Tebliğ çizmektedir. Tebliğ, yurt dışı piyasalarda işlem aracılığının ya ilgili yurt dışı borsaya üyelik yoluyla ya da bulunduğu ülke otoritesinden izin almış bir yurt dışı kuruluş aracılığıyla yürütülmesini öngörmektedir (m.20). Aracı kurum bu faaliyete başlamadan önce Kurula bildirimde bulunmak, yurt dışı kuruluşla yazılı sözleşme yapmak ve işlemleri müşteri bazında izlemek zorundadır. Müşteriyle ayrıca çerçeve sözleşme akdedilmesi ve risk bildiriminde bulunulması gerekir.

2026 yılında bu çerçevede önemli bir daralma yaşanmıştır. SPK, 17 Haziran 2026 tarihli ve 37/1118 sayılı kararıyla kabul ettiği i-SPK.37.9 sayılı İlke Kararı ile Yatırım Hizmet ve Faaliyetleri ile Yatırım Kuruluşlarına İlişkin Rehber'in alım satım aracılığı faaliyetine ilişkin G bölümüne "Bankaların Yurt Dışı Emir İletimine Aracılık Faaliyetleri" başlıklı dördüncü bir hüküm eklemiştir. Buna göre mevduat ve katılım bankaları, yurt dışında paylar ile paya ve pay endekslerine dayalı türev araçlar için emir iletimine aracılık faaliyetinde bulunamaz. Bankaların rolü, müşterilerinin yurt dışında işlem aracılığı için Kurulca yetkilendirilmiş aracı kurumlarda hesap açmasına aracılık etmek ve emirleri sözleşme imzaladıkları bu kurumlara iletmekle sınırlanmıştır. Hüküm, Rehber'in 26 Ekim 2026 tarihli son güncellemesinden sonraki metninde de yer almaktadır.

Sonuç olarak Türkiye'de yerleşik bireysel yatırımcı bakımından ANT payına erişimin olağan kanalı, SPK tarafından yurt dışı piyasalarda işlem aracılığı için yetkilendirilmiş bir aracı kurum nezdinde açılan hesaptır. Payın hangi kurumda hangi tarihte işleme açılacağı kurumun yurt dışındaki muhabiriyle ilişkisine bağlı olduğundan kurumdan kuruma değişmektedir.

## 5. Yurt Dışında Yerleşik Kuruluş Nezdinde Doğrudan Hesap

Uygulamada sıkça sorulan soru, Türkiye'de yerleşik bir kişinin yerli aracı kurumu devre dışı bırakarak doğrudan yabancı bir aracı kuruluşta hesap açıp açamayacağıdır. III-37.1 sayılı Tebliğ m.9/1 bu konuda bir kapsam dışı bırakma hükmü içermektedir: Türkiye'de yerleşik kişilerin tamamen kendi inisiyatifleriyle yurt dışında yerleşik finansal kuruluşlardan aldıkları hizmetler, bu kuruluşlarda açtıkları hesaplar ve bu hesaplar üzerinden yaptıkları işlemler Tebliğ kapsamı dışındadır. Hükmün uygulanması, yabancı kuruluşun Türkiye'de yerleşik kişilere yönelik tanıtım, reklam ve pazarlama faaliyetinde bulunmaması şartına bağlıdır.

Bu şartın içeriği m.9/2'de belirlenmiştir. Yabancı kuruluşun Türkiye'de iş yeri açması, Türkçe internet sitesi oluşturması veya doğrudan yahut Türkiye'de yerleşik kişiler aracılığıyla tanıtım ve pazarlama yapması hâllerinden birinin varlığı, faaliyetin Türkiye'de yerleşik kişilere yönelik sayılması için yeterlidir. Bu durumda faaliyet izne tabi hâle gelir; izin alınmamışsa SPKn m.99 uyarınca erişimin engellenmesi ve m.109 uyarınca izinsiz sermaye piyasası faaliyeti suçu gündeme gelir.

Yatırımcı açısından üç sonuç öne çıkmaktadır:

- Yaptırımın muhatabı yabancı kuruluştur. Bununla birlikte Türkçe arayüzle hizmet veren bir yabancı platforma erişimin engellenmesi, yatırımcının kendi hesabına ulaşmasını fiilen güçleştirebilir.
- Doğrudan yabancı kuruluşla kurulan ilişki, o kuruluşun tabi olduğu hukuka ve yargı yetkisine bağlıdır. SPK'ya şikâyet ve Yatırımcı Tazmin Merkezi gibi Türk hukukuna özgü koruma mekanizmaları bu ilişkiye uzanmaz.
- Hesabın nerede açıldığı, bedel transferinin bankalar aracılığıyla yapılması gereğini ve aşağıda ele alınan vergisel yükümlülükleri değiştirmez.

## 6. Saklama, Hak Sahipliği ve Yatırımcı Koruması

Borsa İstanbul'da işlem gören paylar Merkezî Kayıt Kuruluşu nezdinde yatırımcı adına açılan hesaplarda kayden izlenir. Yurt dışı piyasalardan edinilen paylar bakımından durum farklıdır: Paylar, yerli aracı kurumun çalıştığı yabancı aracı kuruluş ve onun bağlı olduğu saklama sistemi içinde tutulur. Uygulamada bu hesaplar çoğunlukla aracı kurum adına açılan toplu hesaplardır. Bu yapıda yatırımcı, ihraççının kayıtlarında doğrudan pay sahibi olarak görünmez; haklarını aracı kurumla akdettiği sözleşme ve saklama zinciri üzerinden kullanır.

Bu yapının doğurduğu risk iki ayrı düzlemde değerlendirilmelidir. Yerli aracı kurum düzleminde SPKn m.46 uyarınca yatırımcıların yatırım kuruluşu nezdindeki nakit ve sermaye piyasası araçları kuruluşun malvarlığından ayrı izlenir; kuruluşun borçları nedeniyle haczedilemez ve iflas masasına dâhil edilemez. III-37.1 sayılı Tebliğ'in yurt dışı işlemlerde müşteri bazında izleme yükümlülüğü de aynı amaca hizmet eder. Yabancı saklayıcı düzleminde ise varlıkların akıbeti o ülkenin hukukuna tabidir ve oradaki koruma mekanizmalarının nihai yatırımcıya doğrudan uzanıp uzanmayacağı hesap yapısına bağlıdır.

Yatırımcı Tazmin Merkezi (YTM) bakımından SPKn m.82 ila m.86 uygulanır. Tazminin konusu, yatırım kuruluşunun yatırımcı adına sakladığı veya yönettiği varlıklara ilişkin nakit ödeme ve sermaye piyasası aracı teslim yükümlülüklerini yerine getirememesidir; piyasa fiyatındaki düşüşten doğan zarar kapsamda değildir. Yatırımcı başına azami tazmin tutarı 2026 yılı için 2.065.145 TL'dir. Sınır, hesap sayısına ve para birimine bakılmaksızın yatırımcının aynı kuruluştan olan taleplerinin tümünü kapsadığından, döviz cinsinden yabancı pay portföyleri bu tutarı kısa sürede aşabilir.

## 7. Pay Sahipliği Hakları: A Grubu Payların Yönetişimdeki Yeri

Nasdaq'ta işlem gören paylar A grubu paylardır ve her biri bir oy hakkı verir. Ancak izahnamede açıklanan sermaye yapısı, bu oy hakkının şirket yönetimi üzerindeki etkisini önemli ölçüde sınırlamaktadır:

- T grubu pay. Tek bir paydan ibarettir ve Long-Term Benefit Trust tarafından tutulur. Bu pay, yönetim kurulunun çoğunluğunu oluşturacak üyeleri seçme hakkı verir; ekonomik hak içermez.
- F grubu pay. Tek bir paydan ibarettir ve kurucuların oluşturduğu bir şirket (Founder LLC) tarafından tutulur. Genel olarak pay sahiplerinin oyuna sunulan konularda toplam oy gücünün yüzde 50,1'ini temsil eder; ekonomik hak içermez.
- N grubu paylar. Kanunun zorunlu kıldığı hâller dışında oy hakkı vermez; ağırlıklı olarak stratejik ortaklarca tutulur.

F grubu payın oy hakkı kullanıldığında A grubu pay sahiplerinin toplam oy gücü yüzde 49,9 ile sınırlı kalmaktadır. İzahname, bu yapının A grubu pay sahiplerinin kontrol değişikliği dâhil temel kararlar üzerindeki etkisini kısıtladığını açıkça belirtmekte; şirketin Nasdaq kuralları anlamında "kontrol edilen şirket" sayıldığını kaydetmektedir. Karşılaştırma bakımından, Türk hukukunda oyda imtiyaz kural olarak bir paya en çok on beş oy hakkı tanınmasıyla sınırlıdır (6102 sayılı Türk Ticaret Kanunu m.479/2). Tek bir payın sabit bir oy çoğunluğunu temsil ettiği yapı, Türk yatırımcının alışık olduğu ortaklık modelinden belirgin biçimde ayrılır.

İkinci ayırt edici unsur, şirketin Delaware hukukuna tabi bir kamu yararı şirketi (public benefit corporation) olmasıdır. Yönetim kurulu üyeleri, pay sahiplerinin mali çıkarlarını, şirket faaliyetlerinden esaslı biçimde etkilenenlerin çıkarlarını ve esas sözleşmede belirlenen kamu yararı amacını dengelemekle yükümlüdür. İzahnameye göre bu amaç, ileri yapay zekânın insanlığın uzun vadeli yararı için sorumlu biçimde geliştirilmesi ve sürdürülmesidir. Bunun pay sahibi bakımından anlamı, yönetimin mali getiriyle çatışabilecek mali olmayan menfaatleri hukuka uygun biçimde gözetebilmesidir.

Yatırım ufku bakımından iki hususa daha işaret edilmelidir. İçerideki pay sahiplerinin satış yasağı (lock-up) tek bir tarihte değil kademeli olarak sona ermektedir; izahnameye göre nihai izahname tarihinden sonraki 27, 48, 62 ve 76. günlerde yeni paylar satılabilir hâle gelecektir. Ayrıca basına yansıyan bilgilere göre şirket öngörülebilir gelecekte temettü dağıtmayı planlamamaktadır.

Son olarak, 6. bölümde açıklanan saklama yapısı nedeniyle Türkiye'de yerleşik yatırımcının genel kurulda oy kullanması, aracı kurumun bu hizmeti saklama zinciri üzerinden sunup sunmadığına bağlıdır. İzahnameden doğan sorumluluk talepleri ise ABD menkul kıymetler hukukuna tabidir ve bu taleplerin Türkiye'den takibi ayrı bir usul ve maliyet sorunudur.

## 8. Vergilendirme

Türkiye'de yerleşik gerçek kişiler tam mükellef sıfatıyla yurt dışında elde ettikleri kazançlar üzerinden de Türkiye'de vergilendirilir. Borsa İstanbul'daki pay işlemlerinden farklı olarak yurt dışı pay işlemlerinde vergi kaynakta kesilerek nihai hâle gelmez; işlem yerli aracı kurum üzerinden yapılmış olsa dahi kazanç yıllık gelir vergisi beyannamesi ile beyan edilir. Beyan yükümlülüğü yatırımcıya aittir. Dört başlık ayrıca ele alınmalıdır:

- Satış kazancı. Yabancı payların elden çıkarılmasından doğan kazanç, 193 sayılı Gelir Vergisi Kanunu (GVK) mük. m.80 uyarınca değer artışı kazancıdır. Bu kazanç bakımından istisna tutarı veya beyan haddi uygulanmaz; elde tutma süresine bağlı bir istisna da bulunmamaktadır. Alış ve satış bedelleri işlem tarihlerindeki kurlar üzerinden Türk lirasına çevrilir. Bunun sonucu olarak kur artışı matraha dâhil olur ve dolar bazında zarar edilmiş olsa dahi Türk lirası bazında vergiye tabi bir kazanç doğabilir. Alış ile satış arasında Yİ-ÜFE artışı yüzde 10 veya üzerindeyse maliyet bedeli bu oranda artırılabilir (GVK mük. m.81).
- Zarar mahsubu. Aynı yıl içinde yurt dışı menkul kıymet satışlarından doğan zararların kazançlardan mahsubu uygulamada kabul edilmektedir. Bununla birlikte bu imkân Kanun'daki açık bir hükme değil, idarenin açıklamasına dayanmaktadır.
- Temettü. Yabancı şirketlerden elde edilen kâr payları menkul sermaye iradıdır ve 2026 yılı için 22.000 TL'lik sınırın aşılması hâlinde tamamı beyan edilir. ABD kaynaklı temettülerde ABD'de genel olarak yüzde 30 oranında stopaj uygulanır; Türkiye ile ABD arasındaki çifte vergilendirmeyi önleme anlaşmasının 10. maddesi bu oranı portföy yatırımcıları için yüzde 20 ile sınırlamaktadır. ABD'de ödenen vergi, GVK m.123 çerçevesinde Türkiye'de bu gelire isabet eden vergiden mahsup edilebilir. Şirketin yakın dönemde temettü dağıtması beklenmediğinden bu başlığın ANT payı bakımından uygulamadaki önemi şimdilik sınırlıdır.
- ABD veraset vergisi. Gözden kaçan bir risk, ABD federal veraset vergisidir. ABD'de yerleşik olmayan ve ABD vatandaşı bulunmayan kişilerin terekesindeki ABD şirketi payları bu verginin konusuna girer. ABD'de bulunan malvarlığının rayiç değeri 60.000 doları aştığında terekenin beyanname vermesi gerekir. Türkiye ile ABD arasındaki vergi anlaşması gelir üzerinden alınan vergilere ilişkin olduğundan bu alanda koruma sağlamaz. Doğrudan pay tutmanın bu sonucu, özellikle büyük tutarlı portföylerde miras planlamasının bir parçası olarak değerlendirilmelidir.

## 9. Sonuç

Anthropic halka arzı, Türkiye'de yerleşik yatırımcı bakımından bir birincil piyasa işlemi olarak değil, yurt dışı piyasada işlem gören bir paya ikincil piyasadan erişim meselesi olarak ortaya çıkmaktadır. Türkiye'de onaylanmış bir izahname bulunmadığı için halka arz fiyatından edinim imkânı doğmamış; erişim, 32 sayılı Karar m.15'in tanıdığı serbesti ve III-37.1 sayılı Tebliğ'in yurt dışı işlem aracılığına ilişkin hükümleri çerçevesinde mümkün hâle gelmiştir. SPK'nın i-SPK.37.9 sayılı İlke Kararı ile bu kanal fiilen yetkili aracı kurumlarda toplanmıştır.

Hukuki açıdan asıl dikkat gerektiren hususlar, erişimin kendisinden çok erişilen payın niteliğinde ve edinimin sonuçlarında yoğunlaşmaktadır. Yatırımcı, ihraççının kayıtlarında doğrudan görünmediği bir saklama zinciri içinde, oy gücünün çoğunluğu kuruculara ve yönetim kurulunun çoğunluğunu belirleme yetkisi bağımsız bir trust yapısına bırakılmış bir kamu yararı şirketinin payını edinmektedir. Kazanç istisnasız biçimde ve kur farkını da içerecek şekilde yıllık beyana tabidir; doğrudan pay tutmanın ABD veraset vergisi bakımından da sonuçları vardır. Bu başlıkların her biri, aracı kurumla akdedilen çerçeve sözleşme ve yatırımcının kişisel vergi durumu ışığında ayrıca değerlendirilmelidir.

## Kaynakça

- 6362 sayılı Sermaye Piyasası Kanunu m.4, m.10, m.46, m.82 ila m.86, m.99, m.109.
- Türk Parası Kıymetini Koruma Hakkında 32 sayılı Karar m.15.
- Yatırım Hizmetleri ve Faaliyetleri ile Yan Hizmetlere İlişkin Esaslar Hakkında Tebliğ (III-37.1) m.9, m.15, m.20.
- Yabancı Sermaye Piyasası Araçları ve Depo Sertifikaları ile Yabancı Yatırım Fonu Payları Tebliği (VII-128.4) m.2, m.6, m.7, m.8.
- Sermaye Piyasası Kurulu, i-SPK.37.9 sayılı İlke Kararı (17.06.2026 tarihli ve 37/1118 sayılı karar); Yatırım Hizmet ve Faaliyetleri ile Yatırım Kuruluşlarına İlişkin Rehber, G.4 (son güncelleme: i-SPK.37.10, 26.10.2026).
- 193 sayılı Gelir Vergisi Kanunu m.123, mük. m.80, mük. m.81; 6102 sayılı Türk Ticaret Kanunu m.479.
- Türkiye Cumhuriyeti Hükümeti ile Amerika Birleşik Devletleri Hükümeti Arasında Gelir Üzerinden Alınan Vergilerde Çifte Vergilendirmeyi Önleme Anlaşması m.10.
- Anthropic, PBC, Form S-1/A ve 424(b)(4) nihai izahname, U.S. Securities and Exchange Commission (Kasım 2026).
- CNBC, Anthropic halka arzına ilişkin 26.10.2026, 18.11.2026 ve 19.11.2026 tarihli haberler; CNN, 18.11.2026; Quartz, 19.11.2026.
- Yatırımcı Tazmin Merkezi, 2026 yılı azami tazmin tutarı (Endeks24 haberi üzerinden).
- Yapı Kredi, "Yabancı Hisse Senedi Gelirlerinde 2026 Yılı Vergi Durumu".
- Internal Revenue Service, "Some nonresidents with U.S. assets must file estate tax returns".`,
  },
  {
    slug: "kayyim-atanan-tasarruf-finansman-sirketinde-musterinin-durumu",
    date: "2026-11-18",
    category: "bankacilik",
    lang: "tr",
    related: ["adil-katilim-bankasinin-tmsfye-devri-5411-m71", "golden-global-yatirim-bankasi-faaliyet-izninin-kaldirilmasi"],
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

İstanbul Cumhuriyet Başsavcılığı'nın 17 Kasım 2026 tarihli açıklamasına göre, sermaye piyasalarına ilişkin fon soruşturması kapsamında dört şirkete Tasarruf Mevduatı Sigorta Fonu (TMSF) kayyım olarak atanmıştır. Bu şirketlerden biri, "İyi Finans" markasıyla faaliyet gösteren Adil Tasarruf Finansman A.Ş.'dir. Aynı gruptaki Adil Katılım Bankası hakkında ayrıca Bankacılık Kanunu m.71 uyarınca [Fona devir kararı](blog:adil-katilim-bankasinin-tmsfye-devri-5411-m71) alınmış; tasarruf finansman şirketi bakımından ise kamuya açıklanmış bir Bankacılık Düzenleme ve Denetleme Kurulu (Kurul) kararı bulunmamaktadır.

Bu yazı, kayyım atanan bir tasarruf finansman şirketinde müşterinin hukuki durumunu incelemektedir. Yazının temel savı şudur: kayyım atanması şirketi kimin yönettiğini değiştirir, müşteriyle yapılmış sözleşmeleri değiştirmez. Müşterinin birikimi mevduat değildir ve sigorta kapsamında bulunmaz; koruması 6361 sayılı Kanun'un tasarruf fon havuzuna ilişkin ayrılık kuralına dayanır. Müşterinin önündeki seçenekler ve bunların maliyeti, sözleşmenin hangi aşamada olduğuna göre değişir.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık niteliği taşımaz. Değerlendirme 17 ve 18 Kasım 2026 tarihli haberlere ve yürürlükteki mevzuata dayanmaktadır. Soruşturmaya ilişkin hususlar iddia niteliğindedir; şirketin tasarruf fon havuzunun durumuna ilişkin kamuya açıklanmış bir tespit bulunmamaktadır.

## 2. Olgular

Adil Tasarruf Finansman A.Ş., Kurulun 17 Nisan 2025 tarihli ve 11201 sayılı kararıyla kuruluş izni, 7 Temmuz 2025 tarihli ve 11238 sayılı kararıyla faaliyet izni almıştır. Şirket "İyi Finans" markasını Şubat 2026'da kamuoyuna tanıtmıştır. Açıklanan çalışma modeline göre müşteri, birikim tutarının ve toplam vadenin yüzde kırkına ulaştığında finansmana hak kazanmaktadır; çekilişli planlarda teslimat daha erken gerçekleşebilmektedir. Faaliyet süresi dikkate alındığında sözleşmelerin büyük bölümünün hâlen tasarruf döneminde olduğu varsayılabilir. Müşteri ve sözleşme sayısı ile tasarruf fon havuzunun büyüklüğü erişilebilen kaynaklarda yer almamaktadır.

17 Kasım 2026 tarihli kayyım kararı 5271 sayılı Ceza Muhakemesi Kanunu m.133/1'e dayanmaktadır. Açıklamaya göre şirketlerin yönetim organlarının yetkileri ile ortaklık paylarını veya menkul kıymetleri idare yetkileri TMSF'ye verilmiştir. Soruşturmaya konu iddialar grup düzeyindedir: gerçek bir ticari faaliyete dayanmayan kredilerle ve menkul kıymet ihraçlarıyla sağlanan kaynakların grup içinde aktarıldığı ve suç gelirinin aklandığı ileri sürülmektedir. Açıklamada tasarruf finansman şirketinin müşteri birikimlerine ilişkin özel bir tespite yer verilmemiştir.

İki husus ayrıca kaydedilmelidir. Birincisi, kayyım kararı şirketin faaliyet iznini etkilememektedir; izin 6361 sayılı Kanun uyarınca ancak Kurul kararıyla kaldırılabilir. İkincisi, banka hakkında alınan m.71 kararı tasarruf finansman şirketini kapsamaz; iki şirket ayrı tüzel kişilerdir ve ayrı kanunlara tabidir.

## 3. Birikimin Hukuki Konumu

Tasarruf finansman sözleşmesi, belirli bir tasarruf tutarına ve dönemine bağlı olarak konut, çatılı iş yeri veya taşıt edinimi için müşteriye finansman kullanma hakkı veren, şirkete ise birikimi yönetme, geri ödeme ve finansman kullandırma yükümlülüğü yükleyen bir sözleşmedir (6361 sayılı Kanun m.39/A/1). Müşterinin birikimi bakımından üç tespit yapılabilir:

- Mevduat değildir. Müşterilerin sözleşmelerde taahhüt ettiği tasarruf tutarları mevduat sayılmaz (m.9). Bu nedenle birikim TMSF sigortası kapsamında değildir. TMSF'nin kayyım olarak atanması bu sonucu değiştirmez; kayyımlık bir yönetim görevidir, bir ödeme güvencesi değildir.
- Ayrılık kuralıyla korunur. Tasarruf fon havuzu hesapları şirketin diğer hesaplarından ayrı tutulur. Havuzdaki varlıklar amaçları dışında kullanılamaz, rehnedilemez, teminat gösterilemez, takasa konu edilemez, müşteri alacakları dışında haczedilemez ve iflas masasına dâhil edilemez (m.39/B/2). Kural, şirketin diğer alacaklılarının müşteri birikimlerine ulaşmasını engellemeyi amaçlar.
- Korumanın değeri havuzun fiilî durumuna bağlıdır. Ayrılık kuralı havuzda bulunan varlığı korur; havuzun eksiksiz ve mevzuata uygun araçlarda tutulduğunu kendiliğinden güvence altına almaz. Kurulun 30 Temmuz 2026 tarihli ve 11537 sayılı kararı uyarınca 1 Ekim 2026'dan itibaren havuz yalnızca katılım bankalarındaki Türk lirası hesaplarda, altına endeksli olmayan Türk lirası kira sertifikalarında ve düşük riskli katılım fonlarında değerlendirilebilmektedir.

Son nokta somut olayda özel bir soruyu gündeme getirmektedir. Havuzun hangi kurumlarda tutulduğu kamuya açık değildir. Bir bölümünün aynı gruptaki katılım bankasında tutulması hâlinde havuzun güvenliği o bankanın durumuna bağlı olur. Finansal kuruluşlara ait hesaplar katılım fonu sigortasının kapsamı dışında olduğundan, tasarruf finansman şirketinin banka nezdindeki hesabı sigortadan yararlanamaz. Bu ihtimalin gerçekleşip gerçekleşmediği kayyımın ve Kurumun tespitleriyle açıklığa kavuşacaktır.

## 4. Kayyım Atanmasının Sözleşmelere Etkisi

Kayyım, şirketin yönetim organının yerine geçer; şirketin tüzel kişiliği, faaliyet izni ve taraf olduğu sözleşmeler varlığını sürdürür. Bunun müşteri bakımından sonuçları şunlardır:

- Sözleşme aynı koşullarla devam eder. Tasarruf planı, tahsisat tarihi ve organizasyon ücreti değişmez. Kayyımın sözleşme koşullarını tek taraflı değiştirme yetkisi yoktur.
- Müşterinin ödeme borcu sürer. Kayyım atanması taksitlerin ödenmemesi için hukuki bir gerekçe oluşturmaz. Şirket sözleşmeyi ancak müşterinin yükümlülüklerini yerine getirmemesi hâlinde feshedebilir (m.39/A/4); ödemeyi kesen müşteri bu imkânı şirkete kendisi vermiş olur.
- Şirketin yükümlülükleri sürer. Tahsisat tarihi gelen müşteriye finansmanın sağlanması ve fesheden müşteriye birikimin iadesi şirketin borcu olmaya devam eder. Bu yükümlülüklerin fiilen yerine getirilip getirilemeyeceği şirketin likiditesine bağlıdır.
- Ödemenin yapılacağı hesap. Ödemeler yalnızca şirketin sözleşmede ve resmî kanallarında bildirilen hesaplarına yapılmalı, ödeme belgeleri saklanmalıdır. Hesap değişikliği bildirimleri kayyımdan yazılı olarak teyit edilmelidir.

Kayyımın yeni sözleşme kabulüne veya tahsisat ödemelerine ilişkin bir kararı kamuoyuna açıklanmamıştır.

## 5. Müşterinin Seçenekleri

Müşterinin hakları sözleşmenin bulunduğu aşamaya göre değişir:

- İlk on dört gün: cayma. Müşteri, sözleşmenin imzalanmasından itibaren on dört gün içinde gerekçe göstermeksizin ve cezai şart ödemeksizin cayabilir. Şirket, organizasyon ücreti dâhil aldığı tutarın tamamını on dört gün içinde iade eder (m.39/A/3).
- Tasarruf dönemi: fesih. Müşteri tasarruf döneminin sonuna kadar sözleşmeyi feshedebilir. Bu hâlde organizasyon ücreti dışında kalan birikim iade edilir (m.39/A/4). İade süresi Yönetmelik'in yürürlükteki hâlinde en geç altmış gündür (m.17/8); bu süre daha önce altı ay olarak düzenlenmişti. Fesih bildiriminin yazılı yapılması ve şirkete ulaştığı tarihin belgelenmesi gerekir; süre bu tarihten işler.
- Tahsisat aşaması: finansmanın talebi. Tasarruf koşullarını tamamlayan müşteri finansmanın sağlanmasını isteyebilir. Kurum, mali bünyesinde sorun tespit edilen şirket bakımından tahsisat tarihlerini erteleyebilir (m.15/4). Kurum kararına dayanan erteleme şirketin temerrüdü sayılmaz; ancak şirket böyle bir kararın varlığını göstermek zorundadır.
- Finansman kullanılmış sözleşmeler. Finansmanı almış olan müşterinin geri ödeme borcu ve verdiği teminatlar aynı koşullarla sürer.

Cayma ve fesih hâlinde iadenin engellenmesi Kanun'da ayrıca yaptırıma bağlanmıştır: m.39/A'nın üçüncü ve dördüncü fıkralarına aykırı davrananlar altı aydan iki yıla kadar hapis ve adli para cezasıyla cezalandırılır (m.49/A).

Tasarruf dönemindeki müşteri bakımından karar bir maliyet karşılaştırmasıdır. Fesih, organizasyon ücretinin kaybı karşılığında birikimin iadesini talep etme hakkı verir; iadenin süresinde yapılıp yapılamayacağı şirketin likiditesine bağlıdır. Sözleşmeye devam eden müşteri ise organizasyon ücretini korur, buna karşılık aşağıda ele alınan tasfiye ihtimalinde finansman kullanma hakkını yitirme riskini üstlenir. Her iki hâlde de sözleşmenin, ödeme planının ve dekontların eksiksiz saklanması gerekir.

## 6. Faaliyet İzninin Kaldırılması ve Tasfiye İhtimali

Kayyımlık ceza muhakemesine ilişkin bir tedbirdir. Şirketin düzenleyici statüsü bakımından belirleyici olan ise Kurulun 6361 sayılı Kanun'dan doğan yetkileridir. Kanun kademeli bir yapı öngörmektedir:

- Tedbir. Kurum, şirketin mali bünyesinde sorun tespit etmesi hâlinde belirli bir süre ve plan dâhilinde tedbir alınmasını isteyebilir ve tahsisat tarihlerini erteleyebilir (m.15/4).
- Faaliyet izninin kaldırılması. Likiditenin sürdürülememesi, likiditenin güvenilir biçimde hesaplanamaması veya istenen tedbirlerin sonuç vermemesi gibi hâllerde Kurul, en az beş üyesinin aynı yöndeki oyuyla faaliyet iznini kaldırmaya ve şirketin tasfiyesine karar verebilir (m.50/A/1). Karar Resmî Gazete'de yayımlanır.
- Tasfiye. Tasfiye, TMSF tarafından atanan en az üç kişilik bir tasfiye komisyonu eliyle yürütülür. 5411 sayılı Bankacılık Kanunu'nun takas yasağına ve sorumluluğa ilişkin bazı hükümleri kıyasen uygulanır. Varlıkların yükümlülükleri karşılamaması hâlinde komisyon, Fon Kurulu kararıyla şirketin iflasını isteyebilir (m.50/A/2 ila 4).

Müşteri bakımından en önemli sonuç şudur: tasfiyesine karar verilen şirkette müşterilerin sözleşmelerden doğan finansman kullanma hakları uygulanmaz (m.50/A/1). Müşteri artık konut veya taşıt finansmanını değil, birikiminin iadesini talep edebilir. İade tasarruf fon havuzundan karşılanır; havuzun yetersiz kalması hâlinde müşteri tasfiyedeki şirketin alacaklısı konumundadır. Kanun, tasfiye hâlinde tasarruf sahiplerine ödenmek üzere tahsil edilen organizasyon ücretlerinin binde beşinin ayrılmasını da öngörmektedir (m.15/5); ancak yeni kurulmuş bir şirkette bu kaynağın sınırlı kalacağı açıktır.

Bankalar bakımından öngörülen rejimle iki fark dikkat çekicidir. Tasarruf finansman şirketinde mevduat sigortasına karşılık gelen bir kamu güvencesi yoktur. Ayrıca Bankacılık Kanunu m.107'deki gibi süreli ve çok seçenekli bir çözümleme usulü düzenlenmemiştir. Bununla birlikte kontrol değişikliği doğuran pay devirleri ile birleşme ve sözleşme devri Kurul iznine tabi olarak mümkündür (m.11, m.12). Tasfiyeye gidilmeden sözleşmelerin başka bir tasarruf finansman şirketine devri, müşteriler bakımından finansman kullanma hakkını koruyan tek yoldur. Somut olayda Kurulun bu şirkete ilişkin bir kararı kamuya açıklanmamıştır. Şirketi hâlen kayyım sıfatıyla yöneten kurum ile olası bir tasfiyede komisyonu atayacak kurum aynıdır; bununla birlikte iki görevin hukuki dayanağı ve amacı farklıdır.

## 7. İzlenmesi Gereken Hususlar

- Kayyımın müşterilere yönelik duyuruları: tahsisat ödemeleri, iade talepleri ve yeni sözleşme kabulüne ilişkin kararlar.
- Kurulun şirkete ilişkin kararları: tedbir, tahsisat ertelemesi veya faaliyet izninin kaldırılması.
- Tasarruf fon havuzunun durumu: havuzun eksiksiz olup olmadığı ve hangi kurumlarda tutulduğu.
- Fesih taleplerinde iadenin altmış günlük süre içinde yapılıp yapılmadığı.
- Sözleşmelerin başka bir tasarruf finansman şirketine devrine ilişkin bir girişim bulunup bulunmadığı.
- Adil Katılım Bankası bakımından Fonun seçeceği çözümleme yöntemi; havuzun bir bölümü bu bankada tutuluyorsa bu yöntem müşterileri dolaylı olarak etkiler.

## 8. Sonuç

Adil Tasarruf Finansman A.Ş.'ye kayyım atanması müşteri sözleşmelerini sona erdirmemiş ve değiştirmemiştir. Şirketin faaliyet izni yürürlüktedir, müşterinin ödeme borcu ve şirketin tahsisat ve iade yükümlülükleri sürmektedir. Müşterinin birikimi mevduat değildir ve sigorta kapsamında bulunmaz; hukuki koruması tasarruf fon havuzunun şirket malvarlığından ayrılığına dayanır ve bu korumanın fiilî değeri havuzun durumuna bağlıdır.

Tasarruf dönemindeki müşteri sözleşmeyi feshederek organizasyon ücreti dışındaki birikiminin iadesini isteyebilir veya sözleşmeye devam edebilir. İki seçeneğin de maliyeti vardır ve tercih, Kurulun 6361 sayılı Kanun m.50/A uyarınca faaliyet iznini kaldırıp kaldırmayacağına ilişkin belirsizlik altında yapılmaktadır. Tasfiye hâlinde finansman kullanma hakkı uygulanmaz ve müşterinin talebi birikiminin iadesiyle sınırlı kalır. Bu nedenle izleyen dönemde kayyımın ve Kurulun açıklamaları kadar, sözleşmelerin devrine yönelik bir çözüm aranıp aranmadığı da belirleyici olacaktır.

## Kaynakça

- 6361 sayılı Finansal Kiralama, Faktoring, Finansman ve Tasarruf Finansman Şirketleri Kanunu m.9, m.11, m.12, m.15, m.39/A, m.39/B, m.49/A, m.50/A; 7292 ve 7333 sayılı Kanunlar.
- Tasarruf Finansman Şirketlerinin Kuruluş ve Faaliyet Esasları Hakkında Yönetmelik m.17.
- Bankacılık Düzenleme ve Denetleme Kurulu, 17.04.2025 tarihli ve 11201 sayılı Karar; 07.07.2025 tarihli ve 11238 sayılı Karar; 30.07.2026 tarihli ve 11537 sayılı Karar.
- 5271 sayılı Ceza Muhakemesi Kanunu m.133; İstanbul Cumhuriyet Başsavcılığı'nın 17.11.2026 tarihli açıklaması (Bursada Bugün haberi üzerinden).
- Fortune Türkiye, "Adil Tasarruf Finansman, İyi Finans'ı Tanıttı" (10.02.2026).
- Hukukçular Evi, tasarruf finansman müşterilerine ilişkin 2026 tarihli değerlendirmeler.
- KNZ Legal, "Adil Katılım Bankası'nın TMSF'ye Devri: 5411 Sayılı Kanun m.71 Çerçevesinde Bir Değerlendirme" (18.11.2026).`,
  },
  {
    slug: "residence-without-the-passport-turkiye-investor-permit",
    date: "2026-11-18",
    category: "yatirim",
    lang: "en",
    hideIn: ["tr"],
    versions: { tr: "yabanci-yatirimcilara-ikamet-izni-11994-sayili-karar" },
    author: "Kaan Zabtiyeoğulları",
    body: `For most of the past decade, the conversation about investing one's way into Türkiye has been a conversation about passports. A buyer of real estate worth USD 400,000, or a depositor of USD 500,000, could apply for citizenship, and the residence permit issued along the way was treated as paperwork. On 18 November 2026 the Official Gazette carried a measure that reverses the emphasis. Presidential Decision No. 11994 creates an investor residence permit that is cheaper, runs longer than the ordinary short-term permit, and is expressly not a step towards citizenship.

## What the Decision Says

The text is short: six articles and a schedule. A foreign national who does not work in Türkiye and who invests at least USD 150,000, or the equivalent in another foreign currency, may be granted a three-year residence permit. At USD 200,000 the term rises to five years. The permit extends to the investor's foreign spouse and to the minor or dependent children of either.

Four asset classes qualify, and each has its own gatekeeper:

- Deposits with a bank operating in Türkiye, verified by the Banking Regulation and Supervision Agency (BDDK).
- Government debt instruments, verified by the Ministry of Treasury and Finance.
- Units in real estate investment funds or venture capital investment funds, verified by the Capital Markets Board (SPK).
- Contributions to the private pension system, under plans designated by the Insurance and Private Pension Regulation and Supervision Agency (SEDDK).

The investment must be held for half the life of the permit: eighteen months for the three-year permit, thirty months for the five-year one. Directly owned real estate is absent from the list.

## The Statutory Hook

The Decision rests on Article 31 of Law No. 6458 on Foreigners and International Protection. Limb (j) of the first paragraph has long provided for a short-term residence permit for foreigners who do not work in Türkiye but make an investment whose scope and amount the President determines. Ordinary short-term permits are issued for up to two years at a time; permits under limb (j) may run for up to five. The Decision uses that headroom in full.

Refusal, cancellation and non-renewal are left to the general rule in Article 33: a permit falls away when the conditions on which it was granted cease to be met. An investor who liquidates before the holding period ends should expect exactly that.

## Residence, Not Citizenship

The more interesting provision is a negative one. Article 12 of the Turkish Citizenship Law No. 5901 allows holders of a limb (j) residence permit to be granted citizenship by exceptional procedure. That is the legal mechanism behind citizenship by investment, and the implementing regulation attaches thresholds to it: USD 500,000 held for three years in deposits, government debt, fund units or pension contributions, or USD 400,000 in real estate. Because the new permit is also issued under limb (j), an investor might have argued that USD 150,000 now opens the same door.

The Decision closes it in terms. Permits granted under it are not to be assessed within the scope of Article 12. The result is a two-tier structure under a single statutory limb: a high-threshold tier that can lead to a passport, and a low-threshold tier that leads to a residence card and nothing more. The citizenship thresholds themselves are untouched.

What the Decision does not address is the slower road. Whether time spent in Türkiye on this permit counts towards long-term residence under Article 42 of Law No. 6458, or towards ordinary naturalisation under Article 11 of Law No. 5901, is not stated. Those questions turn on the residence requirements in the respective rules and deserve a separate answer before anyone plans around them.

## Why Financial Assets

The omission of property is the Decision's clearest policy signal. A foreign owner of real estate can already obtain a short-term permit under limb (b) of the same article, subject to a value set by the Ministry and for no more than two years at a time. The new route offers a longer term for a different kind of asset: one that sits in the banking system, the Treasury's borrowing programme or the capital markets. Property enters only indirectly, through real estate investment fund units. Foreign savings are being steered away from apartments and towards balance sheets.

## What Is Still Unwritten

The Decision is a framework. It delegates the procedures and principles of implementation to the Ministry of Interior, and until that text appears several points that matter to an investor remain open:

- Currency. The thresholds are set in US dollars or equivalent foreign currency. Whether the funds may stay in foreign currency or must be converted into lira, and at which rate and on which date the threshold is tested, is not settled. If the conversion requirement used in the citizenship programme is carried over, the exchange-rate risk falls on the investor.
- Application. Where to apply, with which documents, and in what form each regulator will certify the investment.
- After the halfway point. Whether the permit survives a disposal made once the holding period has run, and whether renewal requires a fresh investment.

An investment made before the procedures are published may or may not be recognised. That uncertainty is a reason for patience, not haste.

## Before Committing Funds

Five further points belong on any investor's checklist:

- Bank risk. Deposit insurance in Türkiye is capped at TRY 1.2 million per depositor per bank for 2026. A qualifying deposit is several times that figure, so the choice of bank matters, as does the question of whether the sum may be split between banks.
- Fund risk. Real estate and venture capital fund units are sold to qualified investors and are not liquid. Exit rights depend on each fund's own rules, and the standing of the founder and the portfolio manager deserves scrutiny.
- Work. The permit carries no right to work. Employment requires a separate work permit under the International Labour Force Law No. 6735.
- Tax. A residence permit does not of itself create tax residence, but continuous presence of more than six months in a calendar year generally does (Income Tax Law No. 193, Article 4). Withholding on returns and the relevant double tax treaty should be checked.
- Source of funds. Banks and intermediaries will ask where the money comes from. Having the documents ready shortens the process.

## The Offer in One Sentence

Türkiye is offering up to five years of lawful residence to those who will lend to its banks, its Treasury or its funds for half that time, and it has taken care to say that the offer ends there. For an investor who wants a base rather than a passport, that may be exactly the right product. The fine print, however, has yet to be written, and it is the fine print that will decide.

> This article is for general information and is not legal or investment advice. It is based on reports of the Decision published on 18 November 2026. The text in the Official Gazette and the forthcoming Ministry of Interior procedures are the binding sources.`,
  },
  {
    slug: "yabanci-yatirimcilara-ikamet-izni-11994-sayili-karar",
    date: "2026-11-18",
    category: "yatirim",
    lang: "tr",
    hideIn: ["en", "fr", "ar", "ru"],
    versions: { en: "residence-without-the-passport-turkiye-investor-permit" },
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

17 Kasım 2026 tarihli ve 11994 sayılı Cumhurbaşkanı Kararı ile yürürlüğe konulan "Yabancı Yatırımcılara Düzenlenecek İkamet İzinlerine Dair Karar", 18 Kasım 2026 tarihli ve 33434 sayılı Resmî Gazete'de yayımlanarak aynı gün yürürlüğe girmiştir. Karar, Türkiye'de çalışmayan ancak belirli finansal varlıklara yatırım yapan yabancılara, yatırım tutarına göre üç veya beş yıl süreli ikamet izni verilmesini öngörmektedir. En az 150.000 ABD doları veya karşılığı döviz tutarındaki yatırım üç yıllık, en az 200.000 ABD doları veya karşılığı döviz tutarındaki yatırım beş yıllık izne esas alınmaktadır.

Bu yazı, Karar'ın hukuki dayanağını, içeriğini ve mevcut ikamet ve vatandaşlık rejimleri karşısındaki yerini incelemektedir. Yazının temel savı şudur: Karar, 6458 sayılı Kanun'un yatırımcı ikametine ilişkin hükmünü vatandaşlık rejiminden ayrı, finansal varlığa dayalı bir ikamet yolu olarak işletmektedir. Eşikler yatırım yoluyla vatandaşlık için aranan tutarların belirgin biçimde altındadır; buna karşılık Karar bu izinleri istisnai vatandaşlık yolunun dışında tutmaktadır. Uygulama bakımından belirleyici olacak ayrıntılar ise İçişleri Bakanlığı'nın belirleyeceği usul ve esaslara bırakılmıştır.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık veya yatırım tavsiyesi niteliği taşımaz. Değerlendirme, Karar'ı aktaran 18 Kasım 2026 tarihli kaynaklara dayanmaktadır; uygulamada bağlayıcı olan Resmî Gazete'de yayımlanan metin ile İçişleri Bakanlığı'nın belirleyeceği usul ve esaslardır.

## 2. Hukuki Dayanak

Karar'ın dayanağı 6458 sayılı Yabancılar ve Uluslararası Koruma Kanunu'nun 31 inci maddesidir. Madde kısa dönem ikamet izni verilebilecek yabancıları saymaktadır. Birinci fıkranın (j) bendi, Türkiye'de çalışmayan ancak Cumhurbaşkanınca belirlenecek kapsam ve tutarda yatırım yapacak yabancılar ile bunların yabancı eşini, kendisinin ve eşinin ergin olmayan veya bağımlı yabancı çocuğunu kapsar. Kapsamı ve tutarı belirleme yetkisi kanunla doğrudan Cumhurbaşkanına verilmiştir; Karar bu yetkinin kullanılmasıdır.

Süre bakımından (j) bendi diğer kısa dönem ikamet türlerinden ayrılır. Kısa dönem ikamet izinleri kural olarak her defasında en fazla ikişer yıllık sürelerle verilirken (m.31/2), (j) bendi kapsamındaki izinler en fazla beşer yıllık sürelerle düzenlenebilir (m.31/5). Karar'daki üç ve beş yıllık süreler bu üst sınırın içindedir.

İznin reddi, iptali ve uzatılmaması bakımından Karar'da özel bir hüküm bulunduğu erişilebilen kaynaklardan anlaşılmamaktadır. Bu hâlde genel kural uygulanır: iznin verilme şartlarının ortadan kalkması veya iznin veriliş amacı dışında kullanılması hâlinde izin iptal edilir, süresi bitmişse uzatılmaz (m.33).

## 3. Karar'ın İçeriği

Karar altı maddeden ve ekli bir listeden oluşmaktadır. İçeriği dört başlıkta özetlenebilir:

- Kapsam. Türkiye'de çalışmayan ve ekli listedeki tutarlarda yatırım yapan yabancılar ile bunların yabancı eşi, kendisinin ve eşinin ergin olmayan veya bağımlı yabancı çocukları.
- Tutar ve süre. En az 150.000 ABD doları veya karşılığı döviz tutarındaki yatırım için üç yıl, en az 200.000 ABD doları veya karşılığı döviz tutarındaki yatırım için beş yıl süreli ikamet izni. Tutar döviz cinsinden belirlenmiştir; Türk lirası cinsinden bir eşik öngörülmemiştir.
- Yatırım araçları. Türkiye'de faaliyet gösteren bankalarda mevduat; Devlet borçlanma araçları; gayrimenkul yatırım fonu veya girişim sermayesi yatırım fonu katılma payları; bireysel emeklilik sistemine katkı payı. Doğrudan taşınmaz edinimi listede yer almamaktadır.
- Elde tutma süresi. Yatırımın ikamet izni süresinin yarısı kadar tutulması gerekir: üç yıllık izinde bir buçuk yıl, beş yıllık izinde iki buçuk yıl.

Karar ayrıca iki hüküm içermektedir. İlki, uygulamaya ilişkin usul ve esasların İçişleri Bakanlığınca belirleneceğidir. İkincisi, bu Karar uyarınca verilen ikamet izinlerinin 5901 sayılı Türk Vatandaşlığı Kanunu'nun 12 nci maddesi kapsamında değerlendirilmeyeceğidir. Karar'ı İçişleri Bakanı yürütür.

## 4. Tespit Makamları ve Başvuru

Karar her yatırım aracı için şartların sağlandığını tespit edecek kurumu ayrı ayrı belirlemiştir:

- Banka mevduatı: Bankacılık Düzenleme ve Denetleme Kurumu.
- Devlet borçlanma araçları: Hazine ve Maliye Bakanlığı.
- Gayrimenkul yatırım fonu ve girişim sermayesi yatırım fonu katılma payları: Sermaye Piyasası Kurulu.
- Bireysel emeklilik sistemi: Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurumu. Yatırımcının bu Kurumun belirlediği emeklilik planlarına dâhil olması gerekir.

Bu yapı, yatırım yoluyla vatandaşlık uygulamasındaki uygunluk belgesi modelinin benzeridir: yatırımı ilgili düzenleyici kurum belgeler, ikamet iznini göç idaresi birimleri düzenler. Başvurunun nereye ve hangi belgelerle yapılacağı, tutarın hangi kur ve tarih esas alınarak hesaplanacağı ve elde tutma yükümlülüğünün nasıl izleneceği Karar'da düzenlenmemiştir. Bu hususlar İçişleri Bakanlığı'nın belirleyeceği usul ve esaslarla netleşecektir. Usul ve esaslar yayımlanıncaya kadar yapılacak yatırımların izne esas alınıp alınmayacağı belirsizdir; yatırım kararının bu belirsizlik gözetilerek verilmesi gerekir.

## 5. Vatandaşlık ve Taşınmaz Yoluyla İkamet Rejimleri Karşısındaki Yeri

Karar, mevcut ikamet ve vatandaşlık rejimleriyle birlikte değerlendirilmelidir:

- Yatırım yoluyla istisnai vatandaşlık. 5901 sayılı Kanun m.12/1-(b), 6458 sayılı Kanun m.31/1-(j) uyarınca ikamet izni alan yabancıların Cumhurbaşkanı kararıyla Türk vatandaşlığını kazanabilmesine imkân tanır. Türk Vatandaşlığı Kanununun Uygulanmasına İlişkin Yönetmelik m.20 bu yol için yatırım türlerini ve tutarlarını belirlemiştir: mevduat, Devlet borçlanma araçları, fon katılma payları ve bireysel emeklilik katkısı bakımından en az 500.000 ABD doları ve üç yıl elde tutma, taşınmaz bakımından en az 400.000 ABD doları ve üç yıl satmama şartı aranmaktadır. Yeni Karar aynı finansal araçları belirgin biçimde düşük eşiklerle ve daha kısa elde tutma süreleriyle ikamet iznine bağlamaktadır.
- Bağlantının kesilmesi. Yeni Karar da (j) bendine dayandığından, özel bir hüküm bulunmasaydı bu izinlerin m.12/1-(b) kapsamında vatandaşlığa esas alınıp alınamayacağı tartışılabilirdi. Karar bu tartışmayı açık bir hükümle kapatmıştır: bu izinler m.12 kapsamında değerlendirilmez. Böylece (j) bendi altında iki ayrı kategori oluşmuştur: vatandaşlığa esas olan yüksek eşikli yatırımlar ve yalnızca ikamet sağlayan düşük eşikli yatırımlar.
- Genel yolla vatandaşlık ve uzun dönem ikamet. Karar yalnızca m.12 ile bağlantıyı düzenlemektedir. Bu izinle geçirilen sürelerin genel yolla vatandaşlık (5901 sayılı Kanun m.11) veya uzun dönem ikamet izni (6458 sayılı Kanun m.42) bakımından nasıl değerlendirileceği Karar'da yer almamaktadır. Bu husus ilgili mevzuattaki ikamet koşulları çerçevesinde ayrıca incelenmelidir.
- Taşınmaz yoluyla ikamet. Türkiye'de taşınmazı bulunan yabancılar m.31/1-(b) uyarınca kısa dönem ikamet izni alabilir; taşınmazın niteliği ve değeri Bakanlıkça belirlenir ve izin en fazla ikişer yıllık sürelerle verilir. Yeni Karar taşınmazı kapsamamakta, buna karşılık finansal varlık sahibine daha uzun süreli izin tanımaktadır. Taşınmaz yatırımı ancak gayrimenkul yatırım fonu katılma payı aracılığıyla dolaylı olarak kapsama girmektedir.

Bu karşılaştırma düzenlemenin yönünü göstermektedir: yabancı tasarrufun doğrudan taşınmaz ediniminden bankacılık sistemine, kamu borçlanmasına ve sermaye piyasası araçlarına yönlendirilmesi amaçlanmaktadır.

## 6. Uygulamada Dikkat Edilecek Hususlar

- Kur ve para birimi. Eşik döviz cinsindendir. Yatırımın döviz olarak mı tutulacağı, Türk lirasına çevrilmesinin gerekip gerekmediği ve kur hareketleri nedeniyle değerin eşiğin altına düşmesinin sonuçları usul ve esaslarla belirlenecektir. Vatandaşlık rejiminde uygulanan, dövizin önce bozdurulmasına ilişkin kural burada da benimsenirse kur riski yatırımcının üzerinde kalır.
- Banka riski. Mevduat tercih edildiğinde tutar, 2026 yılı için 1.200.000 TL olan mevduat sigortası limitinin belirgin biçimde üzerindedir ve limit her banka için ayrı uygulanır. Banka seçimi ve tutarın birden fazla bankaya bölünüp bölünemeyeceği bu nedenle önem taşır.
- Fon riski. Gayrimenkul yatırım fonu ve girişim sermayesi yatırım fonu katılma payları nitelikli yatırımcıya satılan ve likiditesi sınırlı araçlardır. Fondan çıkış imkânı fonun içtüzüğüne ve ihraç belgesine bağlıdır. Kurucunun ve portföy yöneticisinin durumu ayrıca değerlendirilmelidir.
- Elde tutma ve iznin akıbeti. Yatırımın yarı süre dolmadan çözülmesi iznin verilme şartını ortadan kaldırır (6458 sayılı Kanun m.33). Yarı sürenin dolmasından sonra yatırımın çözülmesi hâlinde iznin kalan süresinin etkilenip etkilenmeyeceği ve uzatma için yeni yatırım aranıp aranmayacağı Karar'dan anlaşılmamaktadır.
- Çalışma. İzin çalışma hakkı vermez; Karar zaten Türkiye'de çalışmayan yabancıları kapsamaktadır. Çalışmak isteyen yabancının 6735 sayılı Uluslararası İşgücü Kanunu uyarınca çalışma izni alması gerekir.
- Vergi. İkamet izni tek başına vergi mukimliği doğurmaz. Ancak bir takvim yılında Türkiye'de devamlı olarak altı aydan fazla oturan kişi kural olarak tam mükellef sayılır (193 sayılı Gelir Vergisi Kanunu m.4). Yatırımın getirisi üzerindeki stopaj ve çifte vergilendirmeyi önleme anlaşmaları ayrıca dikkate alınmalıdır.
- Fonların kaynağı. Bankalar ve aracı kuruluşlar, müşterinin tanınması yükümlülüğü kapsamında yatırılan tutarın kaynağını sorgulayacaktır. Kaynağa ilişkin belgelerin önceden hazırlanması süreci kısaltır.

## 7. İzlenmesi Gereken Hususlar

- İçişleri Bakanlığı'nın belirleyeceği usul ve esaslar: başvuru mercii, istenecek belgeler, kur ve tarih ölçütü.
- Dört tespit makamının kendi alanlarında yayımlayacağı duyuru ve düzenlemeler; özellikle uygun emeklilik planları ve uygunluk belgesinin şekli.
- Yatırımın döviz olarak tutulup tutulamayacağı ve blokaj veya şerh uygulanması.
- Uzatma koşulları ve yarı sürenin dolmasından sonra yatırımın çözülmesinin izne etkisi.
- Bu izinle geçirilen sürelerin uzun dönem ikamet ve genel yolla vatandaşlık başvurularında nasıl değerlendirileceği.
- Taşınmaz yoluyla ikamet ve yatırım yoluyla vatandaşlık eşiklerinde bir değişiklik yapılıp yapılmayacağı.

## 8. Sonuç

11994 sayılı Karar, Türkiye'de çalışmayan yabancılara finansal varlık yatırımı karşılığında üç veya beş yıl süreli ikamet izni verilmesini öngörmektedir. Eşikler 150.000 ve 200.000 ABD dolarıdır; kabul edilen araçlar banka mevduatı, Devlet borçlanma araçları, gayrimenkul ve girişim sermayesi yatırım fonu katılma payları ile bireysel emeklilik katkısıdır. Yatırımın izin süresinin yarısı kadar tutulması gerekir. Doğrudan taşınmaz edinimi kapsam dışındadır.

Karar'ın hukuki bakımdan ayırt edici yönü, 6458 sayılı Kanun m.31/1-(j) altında vatandaşlığa esas olmayan bir yatırımcı ikameti kategorisi oluşturmasıdır. Bu izinler 5901 sayılı Kanun m.12 kapsamında değerlendirilmeyecektir; yatırım yoluyla vatandaşlık için aranan eşikler değişmemiştir. Başvuru usulü, kur ölçütü ve uzatma koşulları İçişleri Bakanlığı'nın belirleyeceği usul ve esaslara bağlıdır. Bu metin yayımlanıncaya kadar Karar bir çerçeve niteliğindedir ve yatırım kararlarının bu belirsizlik gözetilerek alınması yerinde olur.

## Kaynakça

- Yabancı Yatırımcılara Düzenlenecek İkamet İzinlerine Dair Karar, 17.11.2026 tarihli ve 11994 sayılı Cumhurbaşkanı Kararı, Resmî Gazete 18.11.2026, Sayı: 33434 (haber kaynakları üzerinden).
- 6458 sayılı Yabancılar ve Uluslararası Koruma Kanunu m.31, m.33, m.42.
- 5901 sayılı Türk Vatandaşlığı Kanunu m.11, m.12; Türk Vatandaşlığı Kanununun Uygulanmasına İlişkin Yönetmelik m.20.
- 6735 sayılı Uluslararası İşgücü Kanunu; 193 sayılı Gelir Vergisi Kanunu m.4.
- Hukukçular Evi, 18.11.2026 tarihli değerlendirme (Karar'ın maddelerine ilişkin özet).
- Habertürk, Memurlar.Net ve Yeni Bakış, 18.11.2026 tarihli haberler.
- KNZ Legal, "Adil Katılım Bankası'nın TMSF'ye Devri: 5411 Sayılı Kanun m.71 Çerçevesinde Bir Değerlendirme" (18.11.2026).`,
  },
  {
    slug: "golden-global-yatirim-bankasi-faaliyet-izninin-kaldirilmasi",
    date: "2026-11-18",
    category: "bankacilik",
    lang: "tr",
    related: ["banka-teminat-mektubunun-iadesi-ve-lehtarin-hukuki-imkanlari", "teminat-mektubunun-paraya-cevrilmesine-karsi-ihtiyati-tedbir", "adil-katilim-bankasinin-tmsfye-devri-5411-m71"],
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Bankacılık Düzenleme ve Denetleme Kurulu (Kurul), 4 Kasım 2026 tarihli ve 11593 sayılı kararıyla Golden Global Yatırım Bankası A.Ş.'nin faaliyet iznini kaldırmıştır. Karar, 6 Kasım 2026 tarihli ve 33422 sayılı Resmî Gazete'de yayımlanmıştır. Dayanak olarak 5411 sayılı Bankacılık Kanunu'nun 71 inci maddesinin birinci fıkrasının (c) bendi gösterilmiştir. Karar metni gerekçe içermemektedir.

Karar kamuoyunda ağırlıklı olarak bankanın Eylül 2026'da Amerika Birleşik Devletleri'nin yaptırım listesine alınmasıyla birlikte ele alınmıştır. Bu yazı yaptırım kararının isabetini değil, faaliyet izninin kaldırılmasının Türk hukukundaki sonuçlarını incelemektedir. Yazının temel savı şudur: bir yatırım bankasının faaliyet izninin kaldırılması, mevduat veya katılım bankasına ilişkin rejimden üç noktada ayrılır. Fona devir seçeneği bulunmaz, mevduat sigortası devreye girmez ve tasfiye genel hükümlere göre yürür. Bu nedenle bankanın karşı tarafları bakımından belirleyici olan, hukuki ilişkinin türüdür. En kırılgan konumda bulunanlar, bankanın teminat mektubuna güvenen muhatap ile bu mektubu yenilemek zorunda kalabilecek lehtardır.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık niteliği taşımaz. Değerlendirme, Resmî Gazete'de yayımlanan karar metnine ve Eylül ile Kasım 2026 tarihli haberlere dayanmaktadır. Yaptırım kararına konu hususlar iddia niteliğindedir; banka bu iddiaları reddetmiştir.

## 2. Olgular

Golden Global Yatırım Bankası A.Ş., 16 Mayıs 2019 tarihli ve 8369 sayılı Kurul kararıyla kuruluş izni, 30 Ocak 2020 tarihli ve 8839 sayılı kararla faaliyet izni almış ve 1 Haziran 2020'de faaliyete başlamıştır. Banka, faizsiz finans esaslarına göre çalışan tek şubeli bir yatırım bankasıdır. Basına yansıyan verilere göre 2025 yılı sonunda aktif büyüklüğü yaklaşık 25 milyar TL'dir. Faaliyet izninin kaldırılmasına giden süreç üç aşamada gerçekleşmiştir:

- 4 Eylül 2026. Amerika Birleşik Devletleri Hazine Bakanlığı'na bağlı Yabancı Varlıklar Kontrol Ofisi (OFAC), bankayı ve aynı gruptaki portföy yönetim ve varlık kiralama şirketlerini İran bağlantılı işlemler gerekçesiyle yaptırım listesine almıştır. Banka iddiaları reddetmiş, yaptırım listesindeki kişi ve kuruluşlarla müşteri ilişkisinin bulunmadığını bildirmiş ve karara karşı hukuki yollara başvuracağını açıklamıştır.
- 16 Eylül 2026. Kurul, 11569 sayılı kararıyla üç ortağa ait ve sermayenin yüzde 99,98'ini temsil eden payların temettü dışındaki ortaklık haklarının Tasarruf Mevduatı Sigorta Fonu (TMSF veya Fon) tarafından kullanılmasına karar vermiştir. Dayanak 5411 sayılı Kanun m.18/5'tir. Karar payların mülkiyetini devretmemiş, bankanın faaliyet iznine de dokunmamıştır. Basına yansıyan bilgiye göre Fon Kurulu ertesi gün bankanın yönetim kuruluna atama yapmıştır.
- 4 Kasım 2026. Kurul, 11593 sayılı kararıyla faaliyet iznini m.71/1(c) uyarınca kaldırmıştır. İki karar arasında 49 gün bulunmaktadır.

Resmî Gazete'de yayımlanan karar metninde yaptırım kararına atıf yoktur. Eldeki verilerle yaptırım ile (c) bendindeki tespit arasında nedensellik bağı kurulamaz. Bununla birlikte yaptırım listesine alınan bir bankanın muhabir banka ilişkilerini ve yabancı para ödeme kanallarını büyük ölçüde yitirdiği, bunun da yükümlülüklerin vadesinde yerine getirilmesini güçleştirdiği bilinen bir olgudur. Tasfiyenin nasıl yürütüleceğine ilişkin olarak Kurul veya Fon tarafından yapılmış ayrıntılı bir açıklamaya erişilebilen kaynaklarda rastlanmamıştır.

## 3. Hukuki Dayanak: m.18/5'ten m.71/1(c)'ye

İki karar farklı hükümlere dayanmakta ve farklı muhataplara yönelmektedir.

Eylül kararının dayanağı olan m.18/5 ortaklara ilişkindir. Hükme göre kurucularda aranan nitelikleri yitiren ortaklar temettü dışındaki ortaklık haklarından yararlanamaz; bu haklar Kurumun bildirimi üzerine Fon tarafından kullanılır. Hüküm bankanın mali durumuna ilişkin bir tespit içermez ve yönetimi doğrudan Fona devretmez. Ancak sermayenin tamamına yakınını temsil eden payların oy hakkını kullanan Fon, genel kurul aracılığıyla yönetim kurulunu belirleme imkânına kavuşur.

Basında Eylül kararı çoğunlukla bankanın TMSF'ye devri olarak nitelendirilmiştir. Bu nitelendirme hukuken isabetli değildir. m.18/5 kararı payların mülkiyetini Fona geçirmediği gibi, m.71 anlamında yönetim ve denetimin devri sonucunu da doğurmaz; yalnızca belirli ortakların temettü dışındaki haklarının kullanımını Fona bırakır. Fonun yönetim üzerindeki etkisi, bu hakların genel kurulda kullanılmasının dolaylı sonucudur.

Kasım kararının dayanağı olan m.71/1(c) ise bankanın kendisine ilişkindir: yükümlülüklerin vadesinde yerine getirilemediğinin tespiti. Madde beş hâl sayar ve Kurula iki yol tanır: faaliyet izninin kaldırılması veya temettü hariç ortaklık hakları ile yönetim ve denetimin Fona devri. İkinci yol kanun metninde kredi kuruluşları, yani mevduat ve katılım bankaları için öngörülmüştür. Kalkınma ve yatırım bankaları bakımından m.71 kapsamında Kurulun elindeki araç faaliyet izninin kaldırılmasıdır.

Bu ayrım, 17 Kasım 2026 tarihli ve 11601 sayılı Adil Katılım Bankası kararıyla karşılaştırıldığında belirginleşir. Katılım bankasında Kurul Fona devir yolunu seçmiş, banka faaliyetine devam etmiş ve m.107'deki çözümleme süreci başlamıştır. Yatırım bankasında ise ara aşama işlevini m.18/5 görmüş, m.71 doğrudan bankacılık faaliyetinin sona ermesi sonucunu doğurmuştur. Ortaklara ilişkin tedbirin banka hakkındaki karardan önce gelmesi Asya Katılım Bankası örneğinde de görülmüştür: Şubat 2015'te bir kısım ortağın temettü dışındaki haklarının Fon tarafından kullanılmasına karar verilmiş, Mayıs 2015'te m.71 kararı alınmıştır.

Kurul kararı Resmî Gazete'de yayımlanmakla ilgililere tebliğ edilmiş sayılır (m.71). Karara karşı idari yargıda iptal davası açılabilir (m.105). Altmış günlük genel dava açma süresi yayım tarihinden hesaplandığında 5 Ocak 2027'de dolar.

## 4. Faaliyet İzninin Kaldırılmasının Sonuçları

Faaliyet izni kaldırılan banka tüzel kişiliğini korur; ancak bankacılık işlemi yapamaz. Yeni kredi kullandıramaz, yeni teminat mektubu düzenleyemez; mevcut ilişkilerini ancak tasfiye amacıyla sürdürebilir. Yatırım bankası bakımından üç husus öne çıkar:

- Mevduat sigortası. Kalkınma ve yatırım bankaları mevduat ve katılım fonu kabul edemez (m.4, m.60, m.77). Bu bankaların müstakrizlerinden, ortaklarından veya para ve sermaye piyasalarından sağladığı fonlar Kanun uygulamasında mevduat sayılmaz (m.60/4). Dolayısıyla banka nezdindeki bakiyeler TMSF sigortası kapsamında değildir; hak sahipleri tasfiyede alacaklı sıfatıyla yer alır.
- Tasfiye rejimi. m.71 uyarınca faaliyet izni kaldırılan kredi kuruluşları 5411 sayılı Kanun hükümlerine, kalkınma ve yatırım bankaları ise genel hükümlere göre tasfiye edilir. Genel hükümlerden kasıt, 6102 sayılı Türk Ticaret Kanunu'nun anonim şirketin tasfiyesine ilişkin hükümleri (m.533 ve devamı) ile borca batıklık hâlinde 2004 sayılı İcra ve İflas Kanunu'nun iflas hükümleridir.
- m.106 ile ilişki. m.106, faaliyet izni kaldırılan banka bakımından yönetim ve denetimin Fona geçmesini, kararın Resmî Gazete'de yayımından itibaren icra ve iflas takiplerinin durmasını ve iflasın yalnızca Fon tarafından istenebilmesini öngörmektedir. Madde lafzen banka türleri arasında ayrım yapmaz. Buna karşın sigortalı mevduatın ödenmesi ve Fonun mevduat sahipleri yerine iflas istemesi gibi hükümleri mevduat toplayan bankaya göre kurulmuştur. m.71'deki genel hükümlere gönderme ile m.106 arasındaki ilişki bu nedenle yoruma açıktır. Alacaklının ihtiyatlı davranması, yani takip yasağının uygulanabileceğini hesaba katması yerinde olur.

Somut olayda bu belirsizliğin pratik etkisi sınırlı kalabilir. 11569 sayılı kararın yürürlükte olduğu varsayımıyla Fon, sermayenin yüzde 99,98'ine ilişkin oy haklarını kullanmaktadır. Genel hükümlere göre yürüyecek bir tasfiyede tasfiye memurlarını belirleyecek genel kurul çoğunluğu da fiilen Fonun elindedir.

Alacaklılar bakımından izlenecek yol tasfiyenin usulüne bağlıdır. Genel hükümlere göre tasfiyede alacaklar, tasfiye memurlarının ilanla yapacağı çağrı üzerine bildirilir (TTK m.541). İflas hâlinde alacak kaydı için süre iflasın ilanından itibaren bir aydır (İİK m.219); teminatsız alacaklar sıra cetvelinde adi alacak olarak yer alır (İİK m.206).

## 5. Teminat Mektupları

Teminat mektubu, bankanın lehtarın edimini muhataba karşı garanti ettiği bağımsız bir taahhüttür; hukuki niteliği garanti sözleşmesidir (TBK m.128). İlişkinin üç tarafı vardır ve faaliyet izninin kaldırılması her birini farklı etkiler. Bankanın gayrinakdi kredi hacmi erişilebilen kaynaklarda yer almadığından aşağıdaki değerlendirme genel niteliktedir.

- Mektubun geçerliliği. Faaliyet izninin kaldırılması, daha önce düzenlenmiş mektupları kendiliğinden hükümsüz kılmaz. Garanti borcu, tasfiye hâlindeki tüzel kişinin borcu olarak devam eder. Ancak banka yeni mektup düzenleyemez; süre uzatımı ve tutar artırımı gibi yeni taahhüt doğuran işlemleri de yapamaz.
- Muhatap. Riskin gerçekleşmesi hâlinde muhatap mektubun tazminini isteyebilir. Ne var ki talep artık faaliyetteki bir bankanın ilk talepte yapacağı ödemeye değil, tasfiye veya iflas içinde ileri sürülecek bir alacağa dönüşmüştür; mektubun teminat işlevi fiilen zayıflamıştır. Muhatabın izleyeceği yol, asıl sözleşmedeki teminat hükmüne dayanarak lehtardan başka bir bankanın mektubunu veya eşdeğer bir teminatı istemektir. Kamu ihale sözleşmelerinde bu talep, teminat olarak kabul edilecek değerlerin mevzuatta sınırlı biçimde sayılmış olmasının doğal sonucudur (4734 sayılı Kanun m.34).
- Lehtar. Asıl sözleşme çoğu durumda teminatın sözleşme süresince geçerli ve yeterli tutulmasını öngörür. Bu hâlde bankanın durumu lehtarın kusuruna dayanmasa da yenileme yükü lehtarın üzerindedir; süresinde yenilenmeyen teminat, sözleşmedeki hükme göre temerrüt veya fesih sebebi oluşturabilir. Lehtar yeni mektup için başka bir bankada limit ve karşı teminat bulmak zorundadır. Limitleri dolu olan yükleniciler bakımından asıl maliyet budur.
- Eski mektubun iadesi ve karşı teminatlar. Lehtar yeni teminatı verdiğinde eski mektubun muhataptan geri alınarak [bankaya iadesini](blog:banka-teminat-mektubunun-iadesi-ve-lehtarin-hukuki-imkanlari) sağlamalıdır. Risk, mektubun iadesi veya muhatabın yazılı ibrasıyla sona erer; komisyon yükümlülüğü ve lehtarın bankaya verdiği karşı teminatlar (nakit blokaj, rehin, ipotek, kefalet) o tarihe kadar devam eder. İade üzerine karşı teminatların çözülmesi, tasfiyeyi yürüten organdan yazılı olarak talep edilmelidir.
- Rücu. Mektup bedelinin ödenmesi hâlinde lehtara rücu edilir. Lehtarın genel kredi sözleşmesinden doğan bu borcu, bankanın faaliyet izninin kaldırılmış olmasından etkilenmez.
- Kontrgaranti. Mektup başka bir bankanın kontrgarantisine dayanılarak düzenlenmişse veya banka başka bir bankanın mektubu için kontrgaranti vermişse zincirdeki her ilişki ayrı değerlendirilir. İkinci durumda mektubu düzenleyen banka, kontrgarantinin değer yitirmesi nedeniyle lehtardan ek teminat isteyebilir.

Yaptırım boyutu bu tabloya ek bir kısıt getirmektedir. Yaptırım listesindeki bir bankayla işlem yapmak istemeyen muhataplar ve muhabir bankalar bakımından mektupların kabul edilebilirliği sorunu, faaliyet izninin kaldırılmasından önce, Eylül 2026'da başlamıştır.

## 6. Kredi Borçluları ve Diğer Karşı Taraflar

- Kredi borçları. Bankadan kullanılan finansman vade, getiri ve teminat koşullarıyla devam eder. Faaliyet izninin kaldırılması borçluya ödememe hakkı vermez; alacaklıya da sözleşmede öngörülmeyen bir muacceliyet imkânı tanımaz. Ödemenin yapılacağı hesabın tasfiyeyi yürüten organdan yazılı olarak teyit edilmesi ve ödeme belgelerinin saklanması gerekir.
- Kullanılmamış limitler. Tahsis edilmiş ancak kullandırılmamış limitlerden yeni kullandırım yapılamaz. Finansman planını bu limitlere dayandıran borçlunun başka kaynak bulması gerekir.
- Takas. Borçlunun bankadan olan kendi alacağını borcuyla takas etmesi genel hükümlere tabidir (TBK m.139 ve devamı; iflas hâlinde İİK m.200 ve 201). Buna karşılık m.109/4, faaliyet izninin kaldırıldığı tarihten sonra bankanın alacaklılarından temlik yoluyla alacak edinilerek borcun takas veya mahsup edilmesini yasaklamakta, bu sonucu doğuran işlemleri banka bakımından geçersiz saymaktadır.
- Yatırım hizmetleri. Bankanın yatırım hizmeti sunduğu müşteriler bakımından müşteri varlıklarının ayrılığına ilişkin sermaye piyasası mevzuatı ve Yatırımcı Tazmin Merkezi hükümleri (6362 sayılı Sermaye Piyasası Kanunu m.82 ila 84) ayrıca değerlendirilmelidir. Gruba bağlı portföy yönetim şirketinin fonları ise ayrı bir sürece tabidir: basına yansıyan bilgilere göre Sermaye Piyasası Kurulu Eylül 2026'da altı fonun kurucu talebiyle tasfiyesine izin vermiştir.
- Çalışanlar. Basına yansıyan verilere göre bankanın çalışan sayısı Eylül 2026 itibarıyla 94'tür. İflas hâlinde işçi alacaklarının kanunda belirtilen bölümü imtiyazlı alacak olarak ilk sırada yer alır (İİK m.206).

## 7. İzlenmesi Gereken Hususlar

- Tasfiyenin usulü: genel hükümlere göre tasfiye mi, iflas mı; tasfiyeyi yürütecek organ ve yapılacak ilanlar.
- Kurulun ve Fonun m.106'nın uygulanmasına ilişkin tutumu; takip yasağının fiilen uygulanıp uygulanmadığı.
- Alacak bildirimine ilişkin süreler ve ilan tarihleri.
- Bankanın düzenlediği teminat mektupları bakımından muhatap idarelerin ve diğer bankaların uygulaması.
- 11569 ve 11593 sayılı kararlara karşı idari yargıya başvurulup başvurulmadığı; yaptırım kararına karşı açıklanan hukuki girişimin akıbeti.

## 8. Sonuç

11593 sayılı karar, bir yatırım bankasının faaliyet izninin m.71/1(c) uyarınca, yani yükümlülüklerin vadesinde yerine getirilememesi tespitiyle kaldırılmasıdır. Karardan önce, m.18/5 uyarınca sermayenin tamamına yakınına ilişkin temettü dışındaki ortaklık hakları Fon tarafından kullanılmaya başlanmıştır. Kredi kuruluşlarından farklı olarak yatırım bankasında Fona devir yolu ve m.107'deki çözümleme süreci söz konusu değildir; mevduat sigortası bulunmaz ve tasfiye genel hükümlere göre yürür. m.106'nın bu tasfiyeye hangi ölçüde uygulanacağı açıklığa kavuşmamıştır.

Bankanın karşı tarafları bakımından sonuç ilişkinin türüne göre değişir. Kredi borçlusunun borcu aynı koşullarla devam eder. Alacaklı, alacağını tasfiye veya iflas usulü içinde takip etmek zorundadır. Teminat mektupları hukuken geçerliliğini korumakla birlikte teminat işlevini büyük ölçüde yitirmiştir: muhatap yeni teminat isteyecek, yenileme yükü ise asıl sözleşme uyarınca lehtarın üzerinde kalacaktır. Teminat mektubu ilişkisinde banka riskinin sözleşme aşamasında düzenlenmesi, yani kabul edilebilir banka ölçütlerinin ve yenileme sürelerinin açıkça belirlenmesi, bu kararla birlikte önemi daha görünür hâle gelen bir husustur.

## Kaynakça

- Bankacılık Düzenleme ve Denetleme Kurulu, 04.11.2026 tarihli ve 11593 sayılı Karar, Resmî Gazete 06.11.2026, Sayı: 33422.
- Bankacılık Düzenleme ve Denetleme Kurulu, 16.09.2026 tarihli ve 11569 sayılı Karar (haber kaynakları üzerinden).
- 5411 sayılı Bankacılık Kanunu m.3, m.4, m.18, m.60, m.71, m.77, m.105, m.106, m.109.
- 6102 sayılı Türk Ticaret Kanunu m.533 ve devamı; 2004 sayılı İcra ve İflas Kanunu m.200, m.201, m.206, m.219.
- 6098 sayılı Türk Borçlar Kanunu m.128, m.139; 4734 sayılı Kamu İhale Kanunu m.34; 6362 sayılı Sermaye Piyasası Kanunu m.82 ila 84.
- Banka Dünyası, 06.11.2026 tarihli haber (kronoloji, yaptırım kararı ve bankanın açıklaması, 2025 verileri).
- Banka Vitrini, 17.09.2026 tarihli haber (11569 sayılı karar ve yönetim kurulu atamaları).
- Endeks24, 06.11.2026 tarihli haber (kuruluş ve faaliyet izni kararları).
- Hukukçular Evi, 06.11.2026 tarihli değerlendirme.
- Asya Katılım Bankası A.Ş.'ye ilişkin 2015 tarihli Kurul kararları (Milliyet Uzmanpara, 18.07.2016 tarihli haber üzerinden).
- KNZ Legal, "Adil Katılım Bankası'nın TMSF'ye Devri: 5411 Sayılı Kanun m.71 Çerçevesinde Bir Değerlendirme" (18.11.2026).`,
  },
  {
    slug: "adil-katilim-bankasinin-tmsfye-devri-5411-m71",
    date: "2026-11-18",
    category: "bankacilik",
    lang: "tr",
    related: ["kayyim-atanan-tasarruf-finansman-sirketinde-musterinin-durumu", "golden-global-yatirim-bankasi-faaliyet-izninin-kaldirilmasi"],
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Bankacılık Düzenleme ve Denetleme Kurulu (Kurul), 17 Kasım 2026 tarihli ve 11601 sayılı kararıyla Adil Katılım Bankası A.Ş.'nin temettü hariç ortaklık hakları ile yönetim ve denetiminin Tasarruf Mevduatı Sigorta Fonu'na (TMSF veya Fon) devredilmesine karar vermiştir. Karar, 18 Kasım 2026 tarihli ve 33434 sayılı Resmî Gazete'de yayımlanmıştır. Dayanak olarak 5411 sayılı Bankacılık Kanunu'nun 71 inci maddesinin birinci fıkrasının (a), (c) ve (d) bentleri gösterilmiştir. Karar metni birkaç satırdan ibarettir ve gerekçe içermemektedir.

Banka genç bir kuruluştur. Basına yansıyan bilgilere göre kuruluş izni 23 Mayıs 2024 tarihli ve 10914 sayılı, faaliyet izni ise 11 Eylül 2025 tarihli ve 11267 sayılı Kurul kararıyla verilmiştir. Devir kararı, faaliyet izninden yaklaşık on dört ay sonra alınmıştır. Aynı gün İstanbul Cumhuriyet Başsavcılığı, sermaye piyasalarına ilişkin fon soruşturması kapsamında banka ile üç şirkete TMSF'nin kayyım olarak atandığını duyurmuştur.

Bu yazı, kararın hukuki dayanağını, kapsamını ve katılım fonu sahipleri ile bankanın diğer muhatapları bakımından sonuçlarını incelemektedir. Yazının temel savı şudur: karar kamuoyunda ceza soruşturmasının uzantısı olarak yorumlanmakla birlikte, hukuken ondan bağımsız ve bankanın mali durumuna ilişkin tespitlere dayanan bir idari işlemdir. Kurulun hangi bentleri seçtiği ve hangilerini seçmediği, izleyen sürecin hangi hükümlere göre yürüyeceğini belirlemektedir. Katılım fonu sahipleri bakımından belirleyici husus ise bankanın faaliyet izninin kaldırılmamış olmasıdır.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık veya yatırım tavsiyesi niteliği taşımaz. Değerlendirme, Resmî Gazete'de yayımlanan karar metnine ve 17 ile 18 Kasım 2026 tarihli haberlere dayanmaktadır. Soruşturmaya ilişkin hususlar iddia niteliğindedir; bu konuda kesinleşmiş bir yargı kararı bulunmamaktadır.

## 2. Hukuki Dayanak: m.71/1 ve Seçilen Bentler

5411 sayılı Kanun, mali durumu bozulan bankaya kademeli biçimde müdahale edilmesini öngörmektedir. Kurul önce düzeltici, iyileştirici ve kısıtlayıcı önlemlerin alınmasını ister (m.68 ila 70). Bu önlemlerin sonuç vermemesi veya durumun önlemle giderilemeyecek ölçüde ağırlaşması hâlinde m.71 uygulanır. Madde beş hâl saymaktadır:

- (a) bendi. m.70 kapsamındaki önlemlerin Kurulun verdiği sürede ve her hâlde en geç on iki ay içinde alınmaması yahut mali bünyenin güçlendirilememesi.
- (b) bendi. Faaliyetin sürmesinin mevduat ve katılım fonu sahiplerinin hakları ile mali sistemin güven ve istikrarı bakımından tehlike oluşturması.
- (c) bendi. Bankanın yükümlülüklerini vadesinde yerine getiremediğinin tespit edilmesi.
- (d) bendi. Yükümlülüklerin toplam değerinin varlıkların toplam değerini aşması.
- (e) bendi. Hâkim ortakların veya yöneticilerin banka kaynaklarını kendi lehlerine kullanarak bankayı zarara uğratması.

Bu hâllerden birinin veya birkaçının varlığında Kurul, en az beş üyesinin aynı yöndeki oyuyla iki yoldan birini seçer: bankanın faaliyet iznini kaldırmak veya temettü hariç ortaklık hakları ile yönetim ve denetimini Fona devretmek. Somut kararda (a), (c) ve (d) bentleri birlikte gösterilmiştir. Bu seçimden üç sonuç çıkarılabilir.

Birincisi, karar bankanın mali durumuna ilişkin tespitlere dayanmaktadır. (c) bendi ödeme güçlüğünü, (d) bendi ise borca batıklığa karşılık gelen bir bilanço açığını ifade eder. Kurul bu iki tespiti birlikte yapmıştır.

İkincisi, (a) bendi m.70 önlemleriyle bağlantılıdır. Bu bende dayanılması, Kurulun devirden önce bankadan önlem istediğine veya önlemlerin sonuç vermeyeceği kanaatine ulaştığına işaret eder. Böyle bir süreç kamuoyuna açıklanmamıştır. Önlem istenmişse bunun, bankanın faaliyete geçmesini izleyen on dört ay içinde gerçekleşmiş olması gerekir.

Üçüncüsü, (e) bendine dayanılmamıştır. Savcılık açıklamasında banka kaynaklarının grup şirketlerine kredi olarak kullandırıldığı iddiası yer almaktadır. Buna karşın Kurul, hâkim ortak veya yöneticilerin kaynak kullanımına ilişkin bendi kararına esas almamıştır. Bunun pratik önemi m.108'de görülür: anılan hüküm, kaynakların iadesine ve zararın tazminine ilişkin özel usulü (e) bendi uyarınca işlem yapılan bankalar için öngörmektedir. Kararın bu bende dayanmaması, ilgililerin sorumluluğunun doğmadığı anlamına gelmez. Yönetici ve denetçilerin şahsi sorumluluğuna ilişkin m.110 ile genel hükümler saklıdır; Kurulun ileride ek bir tespitte bulunması da mümkündür. Ancak bugünkü karar bir kaynak istismarı tespitine değil, mali durum tespitine dayanmaktadır.

Kararın iki örnekle karşılaştırılması açıklayıcıdır. Kurul, 4 Kasım 2026 tarihli ve 11593 sayılı kararıyla Golden Global Yatırım Bankası A.Ş.'nin [faaliyet iznini](blog:golden-global-yatirim-bankasi-faaliyet-izninin-kaldirilmasi) yalnızca (c) bendine dayanarak kaldırmıştır. Asya Katılım Bankası A.Ş. ise 29 Mayıs 2015 tarihli ve 6318 sayılı kararla (b) bendi uyarınca Fona devredilmiştir. Adil Katılım Bankası kararı, maddenin üç bendine birlikte dayanması ve faaliyet izninin kaldırılması yerine devir yolunu seçmesi bakımından ilkinden; tehlike bendine değil mali tespit bentlerine dayanması bakımından ikincisinden ayrılmaktadır.

## 3. Devrin Kapsamı

Karar üç unsuru Fona geçirmektedir: temettü hariç ortaklık hakları, yönetim ve denetim.

- Ortaklık hakları. Genel kurula katılma, oy kullanma, yönetim kurulu üyelerini seçme ve görevden alma ile bilgi alma gibi yönetime ilişkin pay sahipliği hakları Fon tarafından kullanılır.
- Temettü. Kâr payı hakkı devrin dışında bırakılmıştır. Ancak (d) bendi uyarınca yükümlülüklerinin varlıklarını aştığı tespit edilen bir bankada bu hakkın fiilî bir karşılığı bulunmamaktadır.
- Yönetim ve denetim. Yönetim ve denetim organlarının yetkileri Fona geçer; banka, Fonun belirleyeceği yöneticiler tarafından idare edilir.

Devir, payların mülkiyetini kendiliğinden Fona geçirmez. Bu aşamada pay sahipleri malik sıfatını korumakta, ancak paydan doğan yönetim haklarını kullanamamaktadır. Mülkiyet bakımından belirleyici olan, m.71'de yer alan "zararın mevcut ortakların sermayesinden indirilmesi" kaydıdır. Bankanın zararının sermayeyi hangi ölçüde tükettiği, ortakların elinde bir değer kalıp kalmayacağını belirler. m.107 uyarınca Fon, zarar sermayeden indirildikten sonra payları devralabilir; sermayeden bir bakiye kalması hâlinde ortaklara bu bakiye esas alınarak ödeme yapılması mümkündür.

Kurul kararları Resmî Gazete'de yayımlanır ve yayım ilgililere tebliğ hükmündedir (m.71). Karara karşı idari yargı yolu açıktır (m.105). Asya Katılım Bankası örneğinde devir işleminin iptali istemiyle açılan dava reddedilmiş, ret kararı Danıştay tarafından onanmıştır. Bir pay sahibinin bireysel başvurusunda Anayasa Mahkemesi de mülkiyet hakkının ihlal edilmediği sonucuna varmıştır.

## 4. Kayyımlık ile Fona Devir Arasındaki Fark

17 Kasım 2026 tarihinde banka hakkında iki ayrı işlem yapılmıştır. İstanbul Cumhuriyet Başsavcılığı'nın açıklamasına göre Adil Katılım Bankası A.Ş., Adil Varlık Yönetim A.Ş., Adil Tasarruf Finansman A.Ş. ve Dünya Varlık Yönetim A.Ş.'ye, 5271 sayılı Ceza Muhakemesi Kanunu m.133/1 uyarınca TMSF kayyım olarak atanmıştır. Aynı tarihte Kurul, yalnızca banka bakımından m.71 kararını almıştır. TMSF böylece bankada iki ayrı sıfatla yer almaktadır. İki rejim şu noktalarda ayrılır:

- Nitelik. Kayyımlık bir ceza muhakemesi tedbiridir ve yargı kararına dayanır. Fona devir, Kurulun bankacılık mevzuatı uyarınca tesis ettiği bir idari işlemdir.
- Koşul. Kayyımlık, suçun bir şirketin faaliyeti çerçevesinde işlenmekte olduğuna ilişkin kuvvetli şüpheye bağlıdır. Fona devir, m.71'de sayılan hâllerden birinin tespitine bağlıdır; suç şüphesi aranmaz.
- Amaç. Kayyımlık maddi gerçeğin ortaya çıkarılmasına hizmet eder. Fona devir, katılım fonu sahiplerinin haklarını ve mali sistemin istikrarını korumayı amaçlar.
- Süre ve sonuç. Kayyımlık geçicidir, soruşturma ve kovuşturmanın seyrine bağlıdır ve şirketin çözümlenmesine ilişkin bir takvim içermez. Fona devir ise m.107'deki süreli çözümleme sürecini başlatır.
- Denetim yolu. Kayyım kararına karşı ceza muhakemesindeki itiraz yolu, Kurul kararına karşı idari yargı yolu işler.

Bu ayrımın pratik sonucu şudur: soruşturmanın akıbeti ne olursa olsun m.71 kararı kendi koşullarına göre varlığını sürdürür. İddiaların doğrulanmaması bankayı kendiliğinden ortaklarına iade etmez; devrin ortadan kalkması idari yargı kararına veya çözümleme sürecinin sonucuna bağlıdır.

Diğer üç şirket m.71 rejiminin dışındadır. Bu şirketlerde TMSF yalnızca kayyım sıfatıyla bulunmakta, alacaklıların konumu genel hükümlere ve ilgili şirket türüne özgü mevzuata göre belirlenmektedir. Dünya Varlık Yönetim A.Ş.'nin 11 Kasım 2026 tarihli kupon temerrüdü bakımından daha önce işaret edilen muhatap sorunu ise kayyım atanmasıyla yanıtlanmıştır: borçlanma aracı sahiplerinin muhatabı artık kayyım sıfatıyla TMSF'dir.

## 5. Katılım Fonu Sahipleri ve Diğer Muhataplar Bakımından Sonuçlar

Karar bankanın faaliyet iznini kaldırmamıştır. Banka tüzel kişiliğini ve bankacılık yetkisini korumakta, yalnızca yönetimi el değiştirmektedir. Bu tespitin sonuçları şunlardır:

- Sigorta ödemesi. TMSF'nin sigorta kapsamındaki tutarı ödeme yükümlülüğü, faaliyet izninin kaldırılması hâlinde doğar. Devir kararı tek başına sigorta ödemesi başlatmaz; hesaplar banka nezdinde varlığını sürdürür.
- Sigorta limiti. 2026 yılı için limit, her bir kişi ve her bir kredi kuruluşu bakımından 1.200.000 TL'dir. Aynı bankadaki hesaplar toplanır; katılma hesapları birim hesap değeri, özel cari hesaplar bakiye üzerinden dikkate alınır.
- Kapsam dışı hesaplar. Resmî kuruluşlara, kredi kuruluşlarına ve finansal kuruluşlara ait hesaplar sigortalı değildir. Bankanın hâkim ortaklarına, nitelikli pay sahiplerine, yönetim kurulu üyelerine ve üst düzey yöneticilerine, ayrıca bunların yakınlarına ait hesaplar da kapsam dışındadır. Suç gelirinden kaynaklanan hesaplar için de aynı sonuç geçerlidir. Soruşturmadaki iddialar dikkate alındığında bu istisnalar somut olayda önem kazanabilir.
- Limiti aşan tutarlar. Limitin üzerindeki katılım fonu, bankanın faaliyeti sürdükçe olağan bir banka alacağıdır. Faaliyet izninin kaldırılması ve iflas hâlinde sigortasız kısım iflas masasında imtiyazlı alacak olarak yer alır (m.63).
- Kredi borçluları. Bankaya olan borçlar vade ve koşullarıyla devam eder. m.109/4 uyarınca, bankadan olan bir alacağı devir tarihinden sonra temlik alan borçlu bu alacağı bankaya olan borcuyla takas veya mahsup edemez.
- Teminat mektupları. Bankanın düzenlediği teminat mektupları hukuken geçerliliğini korur. Bununla birlikte muhataplar, Fona devredilmiş bir bankanın mektubunu yeterli görmeyerek değiştirilmesini isteyebilir. Lehtarın bu talep karşısındaki konumu asıl sözleşmedeki teminat hükümlerine bağlıdır.

Bankanın topladığı katılım fonunun, kullandırdığı kredilerin ve düzenlediği teminat mektuplarının büyüklüğü erişilebilen kaynaklarda yer almamaktadır. Kurul veya Fon tarafından hesaplara erişime ilişkin bir açıklama yapıldığı da tespit edilememiştir.

## 6. Devir Sonrası Süreç

m.107, Fona devredilen bankanın çözümlenmesini düzenlemektedir. Fon yetkilerini maliyet etkinliği ile mali sistemin güven ve istikrarının korunması ilkeleri çerçevesinde kullanır. Başlıca seçenekler şunlardır:

- Bankanın mali bünyesinin güçlendirilmesi ve mali destek sağlanması.
- Zararın sermayeden indirilmesinin ardından payların devralınması ve üçüncü kişilere satılması.
- Varlık ve yükümlülüklerin başka bir bankaya devredilmesi veya bankanın başka bir bankayla birleştirilmesi.
- Faaliyetlerin geçici olarak durdurulması.
- Sonuç alınamaması hâlinde Kuruldan faaliyet izninin kaldırılmasının istenmesi.

Bu işlemlerin en geç dokuz ay içinde tamamlanması gerekir; Fon Kurulu süreyi üç ayı geçmemek üzere uzatabilir. Devir tarihinden hesaplandığında dokuz aylık süre Ağustos 2027'de, uzatma hâlinde Kasım 2027'de dolar. Süre içinde çözümleme tamamlanamazsa Kurul, Fonun talebi üzerine faaliyet iznini kaldırır ve m.106'daki rejim uygulanır: sigortalı katılım fonları Fon tarafından ödenir, bankaya karşı icra ve iflas takipleri durur ve Fon bankanın iflasını ister.

Asya Katılım Bankası örneği bu takvimin nasıl işleyebileceğini göstermektedir. Banka 29 Mayıs 2015'te Fona devredilmiş, dokuz aylık süre üç ay uzatılmış, Mayıs 2016'da ilan edilen pay satış ihalesine 15 Temmuz 2016'da teklif gelmemiş, bunun üzerine bankanın faaliyetleri m.107/2 uyarınca geçici olarak durdurulmuş ve ardından faaliyet izni kaldırılmıştır.

İki banka arasında ölçek ve geçmiş bakımından belirgin fark vardır. Asya Katılım Bankası devir tarihinde yaklaşık yirmi yıllık bir bankaydı; Adil Katılım Bankası ise faaliyetinin ikinci yılındadır. Küçük ölçek, varlık ve yükümlülüklerin başka bir katılım bankasına devrini teknik olarak kolaylaştırır. Kuruluş sermayesinin kaynağına ilişkin iddialar ise alıcı bulunmasını güçleştirebilecek bir unsurdur.

## 7. İzlenmesi Gereken Hususlar

- Kurulun veya Fonun kararın gerekçesine ilişkin açıklama yapıp yapmayacağı; özellikle (a) bendine esas alınan önlem süreci.
- Fonun belirleyeceği yönetim ve bankanın faaliyetlerine ilişkin ilk duyurular; hesaplara erişimde kısıtlama getirilip getirilmediği.
- Zararın tespiti ve sermayeden indirilmesine ilişkin işlemler; payların Fona geçip geçmediği.
- Fon Kurulunun m.107 kapsamında seçeceği çözümleme yöntemi ve dokuz aylık sürenin işleyişi.
- Ortakların karara karşı idari yargıya başvurup başvurmadığı.
- Soruşturmanın seyri ve diğer üç şirketteki kayyımlık uygulaması; Dünya Varlık Yönetim A.Ş. borçlanma araçlarına ilişkin ödeme veya yapılandırma açıklamaları.

## 8. Sonuç

11601 sayılı karar bir bankanın kapatılması değil, yönetiminin ve temettü dışındaki ortaklık haklarının Fona geçmesidir. Banka faaliyet iznini korumaktadır. Bu nedenle katılım fonu sigortası bu aşamada devreye girmemiştir; hesaplar ve kredi ilişkileri hukuken aynı koşullarla sürmektedir. Kararın dayandığı (a), (c) ve (d) bentleri, Kurulun bankada ödeme güçlüğü ve bilanço açığı tespit ettiğini göstermektedir. Kaynak istismarına ilişkin (e) bendine dayanılmamış olması, idari işlemin ceza soruşturmasındaki iddialardan ayrı bir zeminde kurulduğunu ortaya koymaktadır.

Aynı gün duyurulan kayyım kararı ile Fona devir kararı farklı amaçlara hizmet eden iki ayrı rejimdir; banka bakımından belirleyici olan ikincisidir. İzleyen dönemin temel sorusu, Fonun m.107'deki süre içinde bankayı satış, devir veya birleşme yoluyla çözümleyip çözümleyemeyeceğidir. Bu mümkün olmazsa faaliyet izninin kaldırılması ve sigorta ödemesi gündeme gelecektir. Katılım fonu sahipleri bakımından bu süreçte esas alınması gereken veri, 1.200.000 TL'lik sigorta limiti ve limitin her banka için ayrı uygulanmasıdır.

## Kaynakça

- Bankacılık Düzenleme ve Denetleme Kurulu, 17.11.2026 tarihli ve 11601 sayılı Karar, Resmî Gazete 18.11.2026, Sayı: 33434.
- 5411 sayılı Bankacılık Kanunu m.63, m.68 ila 71, m.105 ila 110.
- 5271 sayılı Ceza Muhakemesi Kanunu m.133.
- İstanbul Cumhuriyet Başsavcılığı'nın 17.11.2026 tarihli açıklaması (Bursada Bugün ve Haberler.com haberleri üzerinden).
- Para Ajansı, 18.11.2026 tarihli haber (kuruluş ve faaliyet izni kararları).
- Bankacılık Düzenleme ve Denetleme Kurulu, 04.11.2026 tarihli ve 11593 sayılı Karar (Golden Global Yatırım Bankası A.Ş.), Resmî Gazete 06.11.2026, Sayı: 33422.
- Bankacılık Düzenleme ve Denetleme Kurulu, 29.05.2015 tarihli ve 6318 sayılı Karar (Asya Katılım Bankası A.Ş.); TMSF'nin 2016 tarihli açıklamaları (Milliyet Uzmanpara, 18.07.2016 tarihli haber üzerinden).
- Anayasa Mahkemesi'nin Asya Katılım Bankası pay sahibi başvurusuna ilişkin kararı (CNN Türk, 10.09.2019 tarihli haber üzerinden).
- TMSF, Mevduat Sigortacılığı Hakkında Sıkça Sorulan Sorular; 2026 yılı sigorta limitine ilişkin Fon Kurulu kararı (Bloomberg HT, 13.12.2025 tarihli haber üzerinden).
- KNZ Legal, "Dünya Varlık Yönetim Temerrüdü: Borçlanma Aracı Sahiplerinin Hukuki Durumu" (12.11.2026).
- KNZ Legal, "Fon Krizi ve 7596 Sayılı Kanun: Önce Fiyat Çöktü, Sonra Likidite" (11.11.2026).`,
  },
  {
    slug: "dunya-varlik-yonetim-temerrudu-tahvil-sahibi-kiminle-konusacak",
    date: "2026-11-12",
    category: "sermaye-piyasasi",
    lang: "tr",
    related: ["fon-krizi-ve-7596-sayili-kanun"],
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Dünya Varlık Yönetim A.Ş., 11 Kasım 2026 tarihinde vadesi gelen iki kupon ödemesini gerçekleştiremediğini Kamuyu Aydınlatma Platformu'na (KAP) bildirmiştir. Basına yansıyan verilere göre 100 milyon TL nominal değerli tahvilin (ISIN: TRSDVYS22815) 10.905.800 TL tutarındaki üçüncü kuponu ile 300 milyon TL nominal değerli finansman bonosunun 31.595.400 TL tutarındaki üçüncü kuponu ödenmemiştir; ödenmeyen toplam tutar 42.501.200 TL'dir. Şirket açıklamasında ödemenin "mevcut finansal koşullar nedeniyle" vadesinde yapılamadığı belirtilmiştir. Derecelendirme kuruluşu Turkrating aynı gün şirketin notunu temerrüt seviyesi olan TR D'ye indirmiştir.

Bu yazı, söz konusu temerrüdün borçlanma aracı sahipleri bakımından doğurduğu hukuki sonuçları incelemektedir. Yazının temel savı şudur: somut olayda alacaklı bakımından öncelikli sorun ödemenin zamanı değil, borçlu şirkette karar alabilecek organın belirsizliğidir. Zira derecelendirme notu, temerrütten bir gün önce, şirketin yeni yönetim kurulunun belirlenememesi gerekçesiyle askıya alınmıştır. Yazıda ayrıca kamuoyunda dile getirilen "SPK izninin iptal edildiği" yönündeki bilginin doğruluğu da değerlendirilmektedir.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık veya yatırım tavsiyesi niteliği taşımaz. Veriler 11 ve 12 Kasım 2026 tarihli KAP açıklamalarını aktaran haberlere dayanmaktadır; ihraç belgeleri incelenmemiştir.

## 2. Olgular

Temerrüde konu iki borçlanma aracının kupon geçmişi şöyledir:

- Tahvil. 100 milyon TL nominal değerlidir ve 11 Şubat 2026 tarihinde ihraç edilmiştir. Birinci kupon 13 Mayıs 2026'da 11.532.200 TL, ikinci kupon 12 Ağustos 2026'da 11.712.800 TL olarak ödenmiştir. 11 Kasım 2026 vadeli 10.905.800 TL tutarındaki üçüncü kupon ödenmemiştir.
- Finansman bonosu. 300 milyon TL nominal değerlidir. İlk iki kupon 33.474.900 TL ve 34.016.400 TL olarak ödenmiştir. 11 Kasım 2026 vadeli 31.595.400 TL tutarındaki üçüncü kupon ödenmemiştir.

Kuponların nominal değere oranı çeyreklik yüzde 10,5 ile 11,7 arasındadır. Bu oranlar, söz konusu araçların yüksek getirili özel sektör borçlanma araçları olduğunu ve getirinin ihraççının kredi riskini fiyatladığını göstermektedir. Ödenmeyen kalemler kupon niteliğindedir; anapara vadeleri erişilebilen kaynaklardan teyit edilememiştir.

## 3. Yönetim Boşluğu ve Muhatap Sorunu

Şirketin sermayesi 750 milyon TL olup KAP'ta yer alan bilgiye göre tamamı Online Finansal Danışmanlık A.Ş.'ye aittir. Rekabet Kurumu duyurusuna göre payların tamamı Şubat 2026'da bu şirket aracılığıyla Ali Emre Ballı tarafından devralınmıştır; tahvil ihracı da aynı ay gerçekleşmiştir. Aynı zamanda yönetim kurulu başkanlığı ve genel müdürlük görevlerini yürüten Ballı, Ekim 2026'da vefat etmiştir.

Turkrating 10 Kasım 2026'da şirketin notunu askıya almıştır. Gerekçe olarak, hâkim ortağın vefatının ardından yeni yönetim kurulunun henüz belirlenememiş olması ve bu durumun karar alma süreçlerini olumsuz etkileyebileceği gösterilmiştir. Kupon ödemeleri ertesi gün yapılamamıştır.

Eldeki verilerle bu iki olgu arasında nedensellik bağı kurulamaz; şirketin beyan ettiği gerekçe finansal koşullardır. Bununla birlikte alacaklı bakımından iki olgunun birlikte değerlendirilmesi gerekir. Pay sahipliği, yönetim kurulu başkanlığı ve genel müdürlük sıfatlarının tek kişide toplandığı bir yapıda bu kişinin vefatı üç ayrı boşluk doğurur: paylar külli halefiyet yoluyla mirasçılara geçer (TMK m.599), ana ortaklıkta genel kurulun toplanarak yönetimi belirlemesi gerekir ve bağlı şirkette yönetim kurulunun yeniden oluşturulması gerekir. Varlık yönetim şirketleri Bankacılık Düzenleme ve Denetleme Kurumu'nun (BDDK) iznine ve denetimine tabi finansal kuruluşlar olduğundan (5411 sayılı Bankacılık Kanunu m.143 ve ilgili Yönetmelik), ortaklık yapısındaki ve yönetimdeki değişiklikler ayrıca Kurum mevzuatındaki koşullara bağlıdır. Bu süreç tamamlanıncaya kadar ödeme planı önerecek ve alacaklılarla müzakere yürütecek organın kim olduğu belirsiz kalmaktadır.

## 4. Borçlanma Aracı Sahiplerinin Hukuki Durumu

Kupon ödeme tarihi ihraç belgesinde belirli olduğundan borçlu, ayrıca ihtara gerek kalmaksızın temerrüde düşer (TBK m.117/2). Temerrüdün sonuçları dört başlık altında incelenebilir:

- Temerrüt faizi ve muacceliyet. Ödenmeyen kupon tutarına temerrüt faizi işler. Anaparanın vadesinden önce talep edilip edilemeyeceği ise kanundan değil ihraç belgesinden doğar. Belgede kupon temerrüdünü muacceliyet sebebi sayan bir hüküm bulunmuyorsa tek bir kuponun ödenmemesi anaparayı kendiliğinden muaccel kılmaz. Aynı ihraççının diğer borçlanma araçlarına sirayet eden çapraz temerrüt sonucu da ancak belgede öngörülmüşse doğar.
- Teminat. Bu nitelikteki ihraçlar çoğunlukla teminatsızdır; bu hâlde yatırımcı adi alacaklı konumundadır. Varlık yönetim şirketlerinin malvarlığı ağırlıklı olarak bankalardan devralınan tahsili gecikmiş alacak portföylerinden oluşur. Bu portföylerin değeri tahsilat performansına bağlıdır ve portföyler şirkete finansman sağlayanlar lehine rehinli olabilir. Somut durum ihraç belgesinden ve finansal tablolardan anlaşılır.
- Borçlanma aracı sahipleri kurulu. Sermaye Piyasası Kanunu'na 2020 yılında eklenen m.31/A ile II-31/A.1 sayılı Tebliğ, aynı tertipteki yatırımcıların kurul hâlinde toplanarak vade, faiz ve anapara koşullarındaki değişiklikleri nitelikli çoğunlukla karara bağlamasına imkân tanımaktadır. Usulüne uygun alınan karar, toplantıya katılmayan veya olumsuz oy kullanan yatırımcıları da bağlar. Madde ayrıca temerrüt sonrası yapılandırma sürecinde takip ve tedbirlere ilişkin özel hükümler içermektedir. Dolayısıyla bireysel hareket eden yatırımcının takibi, çoğunluğun yapılandırma kararıyla karşılaşabilir. Kurulu toplantıya çağırmaya yetkili olanlar ve nisaplar Tebliğ'de ve ihraç belgesinde düzenlenmiştir.
- Takip ve iflas. Alacaklı genel haciz yoluyla takip başlatabilir; borçlunun sermaye şirketi olması nedeniyle iflas yolu da açıktır. Hangi yolun elverişli olduğu şirketin malvarlığına ve diğer alacaklıların, özellikle rehinli alacaklıların konumuna göre belirlenir.

Yatırımcı Tazmin Merkezi bu durumu kapsamamaktadır. Merkez, yatırım kuruluşlarının nakit ödeme ve sermaye piyasası aracı teslim yükümlülüklerini yerine getirememesi hâlinde devreye girer (SPKn m.82 ila 84). İhraççının kredi riski yatırımcının üzerindedir.

## 5. Yatırım Fonu Katılma Payı Sahipleri Bakımından Durum

Söz konusu borçlanma araçlarını doğrudan değil, yatırım fonları aracılığıyla taşıyan yatırımcılar da bulunmaktadır. Basına yansıyan bilgilere göre İş Portföy, Özel Sektör Borçlanma Araçları (TL) Fonu portföyündeki Dünya Varlık Yönetim ihraçları için yüzde 100 oranında karşılık ayırmıştır. Osmanlı Portföy de aynı yönde karar almış; söz konusu ihraçların ağırlığı Özel Sektör Borçlanma Araçları Fonu'nda toplam değerin yüzde 4,9'u, Üçüncü Serbest Fon'da yüzde 1,5'i olarak açıklanmıştır.

Karşılık ayrılması, ilgili varlığın fon fiyatına esas değerinin düşürülmesi anlamına gelir; kayıp o günkü pay fiyatına yansır. İleride tahsilat gerçekleşirse bu tutar tahsilat tarihindeki pay sahiplerine yansır. Bu nedenle karşılık kararından sonra fondan ayrılan yatırımcı olası tahsilattan yararlanamaz; sonradan fona giren yatırımcı ise yararlanır. Eylül 2026 fon tasfiyelerinde gözlenen değerleme sorununun aksine, burada fon fiyatı portföydeki varlığın değerine aynı gün uyarlanmıştır.

## 6. Halka Arz Onayına İlişkin Tartışma

Kamuoyunda şirketin "SPK izninin iptal edildiği" yönünde bir bilgi dolaşmaktadır. Bu bilgi doğru değildir; karıştırılan husus şirketin halka arz sürecidir. Dünya Varlık Yönetim, paylarının halka arzı için Aralık 2023'te Sermaye Piyasası Kurulu'na (SPK) başvurmuştur. Başvuru 16 Ocak 2025 tarihli bültende onaylanmış ve 22 ila 24 Ocak 2025 tarihleri için talep toplama planlanmıştır. Şirket, olumsuz piyasa koşullarını gerekçe göstererek halka arzı kendi kararıyla ertelemiştir. SPK'nın onayı geri aldığına ilişkin bir karar bulunmamaktadır. Bununla birlikte onaylı izahname süresiz değildir: Sermaye Piyasası Kanunu m.9 uyarınca izahname on iki ay süreyle geçerlidir; anılan izahnameye dayanılarak bugün halka arz yapılması mümkün değildir.

Temerrüt bakımından bu tespitin anlamı şudur: şirket halka açık değildir ve payları borsada işlem görmemektedir. KAP'ta bildirim yükümlülüğü, borçlanma aracı ihraç etmiş olmasından kaynaklanmaktadır. Faaliyet izni bakımından yetkili otorite de SPK değil BDDK'dır; erişilebilen kaynaklarda BDDK'nın şirkete ilişkin açıkladığı bir karara rastlanmamıştır.

## 7. İzlenmesi Gereken Hususlar

- Şirketin KAP'ta yapacağı yeni açıklamalar: yönetim kurulunun oluşturulup oluşturulmadığı, ödeme takvimi veya yapılandırma teklifi.
- İhraç belgeleri: temerrüt hâlleri, muacceliyet, çapraz temerrüt, varsa teminat ve borçlanma aracı sahipleri kuruluna ilişkin hükümler.
- Şirketin diğer yükümlülükleri: tedavülde başka ihraç bulunup bulunmadığı ve banka borçlarının durumu.
- BDDK'nın tutumu: yönetim boşluğunun sürmesi hâlinde Kurum'un mevzuattan doğan yetkilerini kullanıp kullanmayacağı.

## 8. Sonuç

Dünya Varlık Yönetim temerrüdü, kupon borcunun vadesinde ödenmemesiyle ihtarsız gerçekleşmiş bir borçlu temerrüdüdür. Anaparanın muaccel hâle gelip gelmediği ve çapraz temerrüdün doğup doğmadığı ihraç belgelerinin hükümlerine bağlıdır. Yatırımcılar bakımından bireysel takip yolu açık olmakla birlikte, Sermaye Piyasası Kanunu m.31/A'da düzenlenen borçlanma aracı sahipleri kurulu, toplu bir yapılandırma kararının tüm tertip yatırımcılarını bağlamasına imkân tanımaktadır. Yatırımcı Tazmin Merkezi ihraççı temerrüdünü kapsamamaktadır.

Somut olayın ayırt edici yönü, temerrüdün bir yönetim boşluğuyla aynı zamana denk gelmesidir. Borçlu şirkette yetkili organ oluşmadıkça ne yapılandırma müzakeresinin ne de tahsilat sürecinin sağlıklı yürümesi beklenebilir. Şirketin SPK izninin iptal edildiği yönündeki bilgi ise gerçeği yansıtmamaktadır: 2025 yılında onaylanan halka arz şirketin kendi kararıyla ertelenmiş ve izahnamenin geçerlilik süresi dolmuştur.

## Kaynakça

- Dünya Varlık Yönetim A.Ş., 11.11.2026 tarihli KAP açıklamaları (haber kaynakları üzerinden).
- Turkrating, 10.11.2026 ve 11.11.2026 tarihli derecelendirme açıklamaları (haber kaynakları üzerinden).
- Diken, CNBC-e, Bloomberg HT ve Ekovitrin, 11.11.2026 tarihli haberler.
- SPK Bülteni, 16.01.2025 (halka arz onayı); şirketin Ocak 2025 tarihli erteleme açıklaması.
- 6362 sayılı Sermaye Piyasası Kanunu m.9, m.31/A, m.82 ila 84.
- Borçlanma Araçları Tebliği (VII-128.8); Borçlanma Aracı Sahipleri Kurulu Tebliği (II-31/A.1).
- 5411 sayılı Bankacılık Kanunu m.143; Varlık Yönetim Şirketlerinin Kuruluş ve Faaliyet Esasları ile Devralma İşlemleri Hakkında Yönetmelik.
- 6098 sayılı Türk Borçlar Kanunu m.117; 4721 sayılı Türk Medeni Kanunu m.599.
- KNZ Legal, "Fon Krizi ve 7596 Sayılı Kanun: Önce Fiyat Çöktü, Sonra Likidite" (11.11.2026).`,
  },
  {
    slug: "msci-sabanci-ve-astor-standart-endeks-karari",
    date: "2026-11-12",
    category: "sermaye-piyasasi",
    lang: "tr",
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Küresel endeks sağlayıcısı MSCI, Kasım 2026 endeks gözden geçirmesinin sonuçlarını 11 Kasım 2026 gecesi açıklamıştır. Buna göre Sabancı Holding (SAHOL) ve Astor Enerji (ASTOR), MSCI Türkiye Standart Endeksi'nden çıkarılarak Küçük Ölçekli Şirketler Endeksi'ne alınmıştır. Standart endekse yeni pay eklenmemiş, küçük ölçekli endeksten 18 pay çıkarılmıştır. Değişiklikler 30 Kasım 2026 seans kapanışından itibaren geçerli olacaktır.

Karar kamuoyunda ağırlıklı olarak iki şirkete ilişkin bir gelişme olarak ele alınmıştır. Bu yazı ise kararın yönüne odaklanmaktadır. Yazının temel savı şudur: MSCI'ın 15 Ekim 2026'da ilan ettiği dondurma, Türkiye endekslerinde asimetrik bir rejim yaratmıştır. Çıkarma ve alt segmente geçiş işlemleri uygulanmakta, ekleme ve üst segmente geçiş işlemleri ise uygulanmamaktadır. Kasım sonuçları bu rejimin ilk uygulamasıdır. Rejim sürdüğü müddetçe Türkiye standart endeksi yalnızca daralabilir; rejimin sona ermesi de ihraççıların değil düzenleyici otoritelerin atacağı adımlara bağlıdır.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık veya yatırım tavsiyesi niteliği taşımaz ve herhangi bir pay için alım satım önerisi içermez.

## 2. Açıklanan Değişiklikler

- Standart endeks. SAHOL ve ASTOR endeksten çıkarılmıştır; endekse yeni pay eklenmemiştir.
- Küçük ölçekli şirketler endeksi. Anılan iki şirket endekse eklenmiş, 18 şirket çıkarılmıştır. Basında yer alan listeye göre çıkarılan şirketler şunlardır: Ahlatcı Doğal Gaz, Altınkılıç, Batıçim, Batısöke, Eczacıbaşı İlaç, Gen İlaç, Hektaş, Işıklar Enerji, LDR Turizm, Lydia Holding, Margün Enerji, Odine Solutions, Pasifik Eurasia, Peker GYO, Ral Yatırım Holding, Selçuk Ecza, Tera Yatırım Teknoloji Holding ve Türk Traktör.
- Yürürlük. Değişiklikler 30 Kasım 2026 seans kapanışından itibaren geçerlidir.

MSCI şirket bazında gerekçe açıklamamıştır. Bununla birlikte iki hususa işaret etmek gerekir. İlk olarak Astor, standart endekse Ağustos 2026 gözden geçirmesinde, 1 Eylül 2026'dan geçerli olmak üzere dâhil edilmiştir; dolayısıyla endeksten üç ay sonra çıkarılmaktadır. İkinci olarak, çıkarılan 18 şirketten Odine, Işıklar Enerji, Altınkılıç, Pasifik Eurasia ve Selçuk Ecza, SPK'nın Eylül 2026'dan itibaren Sermaye Piyasası Kanunu m.107/1 kapsamında suç duyurusunda bulunduğunu açıkladığı paylar arasındadır; Peker GYO ve Tera Yatırım Teknoloji Holding ise tasfiye sürecindeki fonların büyük pozisyonları arasında yer almıştır. Suç duyurusu mahkûmiyet anlamına gelmemektedir ve MSCI bu ilişkiyi gerekçe olarak göstermemiştir; burada yalnızca örtüşmeye dikkat çekilmektedir.

## 3. Standart Endeksten Çıkarılmanın Anlamı

MSCI'ın Türkiye evreni iki bileşenden oluşur: büyük ve orta ölçekli şirketleri kapsayan standart endeks ile küçük ölçekli şirketler endeksi. MSCI Gelişmekte Olan Piyasalar Endeksi ülkelerin standart endeks bileşenlerinden oluşturulur ve küresel pasif fonların önemli bölümü bu endeksi izler. Küçük ölçekli şirketler endeksini izleyen fon büyüklüğü belirgin biçimde daha düşüktür.

Bu nedenle alt segmente geçen şirket MSCI evreninde kalmakla birlikte en geniş yatırımcı kitlesinin zorunlu portföyünün dışına çıkar. Endeksi birebir izleyen fonlar bakımından bu bir tercih değildir; bu fonlar pozisyonlarını yürürlük tarihindeki kapanışa yakın biçimde azaltır. Fiyat etkisinin önceden belirlenmesi mümkün değildir; duyuru ile yürürlük arasındaki yaklaşık üç haftalık süre piyasaya bu etkiyi önceden fiyatlama imkânı vermektedir.

Boyut segmentleri arasındaki geçişler, MSCI yönteminde serbest dolaşıma göre düzeltilmiş piyasa değeri eşiklerine ve tampon bölgelere göre belirlenir. Dolayısıyla alt segmente geçiş şirkete ilişkin bir değer yargısı değil, bir ölçüm sonucudur. Ölçüme konu iki büyüklük piyasa değeri ve fiili dolaşımdır.

## 4. 15 Ekim 2026 Tarihli Dondurma Kararı ve Asimetrik İşleyişi

MSCI, 15 Ekim 2026'da Türk payları bakımından derhâl geçerli ve süresi belirsiz bir dondurma ilan etmiştir. Duyuruya göre dondurulan işlemler şunlardır:

- Yabancı dâhil etme faktörü (FIF) artışları.
- Pay sayısı (NOS) artışları.
- MSCI Türkiye Yatırım Yapılabilir Piyasa Endeksi'ne yeni eklemeler.
- Üst boyut segmentine geçişler.

Duyuruda çıkarmalar ve alt segmente geçişler dondurulan işlemler arasında sayılmamıştır; Kasım sonuçları da bu işlemlerin uygulanmaya devam ettiğini göstermiştir.

Kararın gerekçesi, 2026 yılı piyasa sınıflandırma değerlendirmesinde kurumsal yatırımcıların dile getirdiği kaygıdır: bazı küçük ölçekli şirketlerle yakın bağlantılı fonlar aracılığıyla eşgüdümlü işlem yapıldığı şüphesi ve bunun fiili dolaşım tahminlerinin güvenilirliğini zedelemesi. MSCI üç alanda ilerleme beklemektedir: gerçek faydalanıcının ayrıntılı ve zamanında kamuya açıklanması, eşgüdümlü işlemlere karşı etkin gözetim ve yaptırım, fiili dolaşımı yapısal olarak bozulmuş payların ele alınmasına ilişkin şeffaf ve kurala dayalı bir çerçeve. Haziran 2027'ye kadar yeterli ilerleme sağlanmaması hâlinde MSCI, Türkiye'nin gelişmekte olan piyasa statüsünden sınır piyasa veya tekil piyasa statüsüne alınması için istişare süreci başlatmayı değerlendireceğini açıklamıştır. S&P Dow Jones Indices de 5 Kasım 2026'da Türk paylarına ilişkin bazı endeks değişikliklerini dondurmuştur.

Bu yapının sonucu şudur: düzeltilmiş piyasa değeri eşiğin altına inen şirket standart endeksten çıkarılırken, eşiğin üzerine çıkan şirket dondurma kaldırılmadıkça endekse alınamamaktadır. Böylece bileşen sayısı azalmakta ve Türkiye'nin gelişmekte olan piyasalar endeksindeki ağırlığı düşmektedir.

## 5. Kararın Hukuki Niteliği

Endeks sağlayıcısı kamu otoritesi değildir. Kararı idari işlem niteliği taşımadığından iptal davası, idari itiraz veya savunma hakkı gibi kurumların burada uygulanma imkânı bulunmamaktadır. MSCI ile sözleşme ilişkisi içinde olanlar, endeksi lisans sözleşmesiyle kullanan fon yöneticileridir; ihraççı bu ilişkinin tarafı değildir.

Sağlayıcıyı bağlayan, kendi yayımladığı yöntem ile tabi olduğu gösterge düzenlemeleridir. Avrupa Birliği'nde 2016/1011 sayılı Gösterge Tüzüğü, uluslararası düzeyde ise IOSCO ilkeleri, sağlayıcının yönteme uygun, tutarlı ve önceden duyurulmuş biçimde hareket etmesini öngörmektedir. İhraççının başvurabileceği araç bu nedenle dava değil, veridir: ortaklık yapısının ve fiili dolaşımın bağımsız olarak doğrulanabilir hâle getirilmesi.

## 6. MSCI Taleplerinin Türk Sermaye Piyasası Hukukundaki Karşılığı

- Gerçek faydalanıcının açıklanması. Özel Durumlar Tebliği (II-15.1) m.12, bir kişinin veya birlikte hareket eden kişilerin payının yüzde 5, 10, 15, 20, 25, 33, 50, 67 ve 95 eşiklerine ulaşması, bunları aşması veya bunların altına düşmesi hâlinde bildirim yükümlülüğü öngörmektedir. Sorun eşiklerden değil, birlikte hareket olgusunun ve fonun ardındaki nihai yatırımcının tespitinden kaynaklanmaktadır. Bir fonun şirket sermayesinin yüzde 30'unu elinde tuttuğu ve fon yatırımcısının hâkim ortakla bağlantılı olduğu bir durumda, kayden halka açık görünen pay fiilen dolaşımda değildir.
- Eşgüdümlü işlemlerin önlenmesi. Bu talebin karşılığı Sermaye Piyasası Kanunu m.107 (piyasa dolandırıcılığı) ve m.104 (piyasa bozucu eylemler) hükümleridir. SPK'nın Eylül 2026'dan itibaren açıkladığı suç duyuruları bu kapsamdadır. MSCI'ın beklentisi münferit dosyalar değil, yaptırım uygulamasının inandırıcı ve sürekli olmasıdır.
- Fiili dolaşımın güvenilirliği. Bu talebin karşılığı Merkezi Kayıt Kuruluşu'nun hesapladığı fiili dolaşımdaki pay oranıdır. MSCI duyurusuna göre Türk otoriteleri, nihai sahibi hâlihazırda dolaşım dışı sayılan kişilerin fon aracılığıyla elinde tuttuğu payları fiili dolaşımdan çıkaran bir çerçeve getirmiştir. MSCI bu adımı başlangıç niteliğinde görmekte ve sonuçlarının değerlendirilmesi için ek süreye ihtiyaç bulunduğunu belirtmektedir.

Hazine ve Maliye Bakanı Mehmet Şimşek'in MSCI taleplerini "son derece makul" olarak nitelendirdiği basına yansımıştır. Hukuki açıdan bakıldığında talepler yeni bir yasal düzenleme gerektirmemekte; mevcut kuralların eksiksiz ve dışarıdan gözlemlenebilir biçimde uygulanmasını gerektirmektedir.

## 7. İhraççılar ve Sözleşme Uygulaması Bakımından Sonuçlar

- Halka açık ortaklıklar. Endeks üyeliği artan ölçüde bir veri kalitesi sorunudur. Ortaklık yapısının, ilişkili fon pozisyonlarının ve fiili dolaşım hesabının üçüncü kişilerce doğrulanabilecek biçimde açıklanabilmesi gerekmektedir.
- Sermaye artırımı veya ikincil halka arz planlayan ortaklıklar. Dondurma sürdüğü müddetçe pay sayısındaki artış MSCI endeks ağırlığına yansımamaktadır. Bu nedenle yeni paylar için endeks fonlarından kendiliğinden talep gelmesi beklenmemeli; ihraç takvimi ve fiyatlaması bu veriye göre değerlendirilmelidir.
- Sözleşmeler. Endeks üyeliğine atıf yapan hükümlerin gözden geçirilmesi yerinde olacaktır: fon içtüzük ve izahnamelerindeki yatırım evreni tanımları, yapılandırılmış ürünlerin dayanak varlık tanımları, kredi ve pay rehni sözleşmelerindeki kabul edilebilir teminat tanımları. Bir payın MSCI standart endeks bileşeni olması koşuluna bağlanmış bir yatırım sınırı veya teminat şartı, 30 Kasım 2026'da kendiliğinden ihlale dönüşebilir.

## 8. Sonuç

Kasım 2026 kararıyla Sabancı Holding ve Astor Enerji MSCI evreninden çıkmamış, standart endeksten küçük ölçekli şirketler endeksine geçmiştir. Kararın asıl önemi, 15 Ekim 2026 tarihli dondurmanın asimetrik işleyişini ortaya koymasındadır: endeksten çıkış mümkün, endekse giriş ise dondurma süresince kapalıdır.

Karar, özel hukuk kişisi olan bir endeks sağlayıcısının kendi yöntemini uygulamasından ibarettir; bu nedenle ihraççılar bakımından hukuki bir başvuru yolu bulunmamaktadır. Rejimin sona ermesi, gerçek faydalanıcı şeffaflığı, eşgüdümlü işlemlere karşı yaptırım ve fiili dolaşım hesabı alanlarında mevcut sermaye piyasası mevzuatının tutarlı biçimde uygulanmasına bağlıdır. Haziran 2027'ye kadar yeterli ilerleme sağlanmaması hâlinde Türkiye'nin piyasa sınıflandırmasının istişareye açılması gündeme gelebilecektir.

## Kaynakça

- MSCI, "MSCI Implements a Freeze on the MSCI Turkey Indexes", 15.10.2026 (ir.msci.com).
- MSCI Kasım 2026 Endeks Gözden Geçirmesi sonuçları, 11.11.2026 (Anadolu Ajansı, Investing.com, Diken ve Borsatek haberleri üzerinden).
- MSCI Ağustos 2026 Endeks Gözden Geçirmesi (Bloomberg HT ve Paratic haberleri üzerinden).
- Bloomberg ve Reuters, 15 ve 16.10.2026 tarihli haberler.
- S&P Dow Jones Indices'in 05.11.2026 tarihli kararına ilişkin haberler (Forbes Türkiye).
- MSCI Global Investable Market Indexes Methodology.
- SPK, Özel Durumlar Tebliği (II-15.1) m.12; 6362 sayılı Sermaye Piyasası Kanunu m.104 ve m.107.
- (AB) 2016/1011 sayılı Gösterge Tüzüğü; IOSCO, Principles for Financial Benchmarks (2013).
- KNZ Legal, "Fon Krizi ve 7596 Sayılı Kanun: Önce Fiyat Çöktü, Sonra Likidite" (11.11.2026).`,
  },
  {
    slug: "tcmb-kredi-buyume-sinirlari-2026-49",
    date: "2026-11-12",
    category: "bankacilik",
    lang: "tr",
    author: "Kaan Zabtiyeoğulları",
    body: `## 1. Giriş

Türkiye Cumhuriyet Merkez Bankası (TCMB), 11 Kasım 2026 tarihli ve 2026-49 sayılı "Makroihtiyati Çerçeveye İlişkin Basın Duyurusu" ile iki değişiklik açıklamıştır. İlk olarak, Türk lirası kredilerde bankalara uygulanan sekiz haftalık büyüme sınırları dört kredi türünde yarımşar puan yükseltilmiştir. İkinci olarak, bankaların ve finansman şirketlerinin bir yıldan uzun vadeli mevduat dışı yükümlülükleri için tesis ettikleri zorunlu karşılıklara Türk lirası cinsinden faiz veya telafi ödemesi yapılmasına karar verilmiştir.

Karar kamuoyunda ağırlıklı olarak krediye erişimin kolaylaştığı biçiminde yorumlanmıştır. Bu yazı, düzenlemenin hukuki niteliğini ve kredi ilişkisine etkisini incelemektedir. Yazının temel savı şudur: düzenleme kredi müşterisine herhangi bir talep hakkı tanımamakta ve kredi faizlerini doğrudan değiştirmemektedir. Değişen, banka bilançosu düzeyinde uygulanan bir büyüme sınırıdır. Düzenlemenin tekil kredi talebine etkisi, ilgili bankanın hesaplama döneminde sınıra ne ölçüde yaklaştığına bağlıdır. Uzun vadede daha önemli sonuç doğurması beklenen husus ise daha az tartışılan ikinci değişikliktir.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık niteliği taşımaz. Oranlar TCMB duyurusunu aktaran 11 ve 12 Kasım 2026 tarihli haberlere dayanmaktadır; uygulamada bağlayıcı olan Tebliğ ve Uygulama Talimatı metnidir.

## 2. Değişikliğin Kapsamı

- Tüketicilere kullandırılan ihtiyaç kredileri: yüzde 3'ten yüzde 3,5'e.
- Tüketicilere kullandırılan taşıt kredileri: yüzde 3'ten yüzde 3,5'e.
- KOBİ'lere kullandırılan Türk lirası krediler: yüzde 5'ten yüzde 5,5'e.
- KOBİ dışı işletmelere kullandırılan Türk lirası krediler: yüzde 2'den yüzde 2,5'e.

Oranların tamamı sekiz haftalık dönemler için geçerlidir. Duyuruda düzenlemenin amacı, makrofinansal istikrarın ve parasal aktarım mekanizmasının desteklenmesi olarak ifade edilmiştir.

## 3. Büyüme Sınırının İşleyişi

Büyüme sınırı hukuken bir yasak değil, bir maliyet unsurudur. Düzenlemenin dayanağı 1211 sayılı Türkiye Cumhuriyet Merkez Bankası Kanunu'nun zorunlu karşılıklara ilişkin m.40 hükmü ile Zorunlu Karşılıklar Hakkında Tebliğ'dir (Sayı: 2013/15). 2024 yılından itibaren duyurulan çerçevede, ilgili kredi türünde sınırı aşan banka, aşım tutarı kadar Türk lirasını TCMB nezdinde zorunlu karşılık olarak bloke tutmaktadır. Banka sınırı aşabilir; ancak aşan tutarın karşılığını getirisi bulunmayan bir hesapta tutmak zorunda kalır. Güncel oran, süre ve istisnalar Tebliğ'de ve Uygulama Talimatı'nda düzenlenmiştir. İkincil kaynaklarda ihracat, yatırım ve esnaf kredileri gibi bazı kullandırımların sınır dışında tutulduğu belirtilmektedir.

Bu yapının iki sonucu bulunmaktadır. Birincisi, sınır banka ve kredi türü bazında uygulanır; müşteri bazında uygulanmaz. İkincisi, sınırın fiilen bağlayıcı olduğu an dönem sonudur. Sekiz haftalık dönemin sonuna yaklaşırken sınıra ulaşmış olan banka yeni kullandırımı izleyen döneme erteleyebilir veya fiyatı yükseltebilir. Aynı kredi talebinin kısa aralıklarla farklı sonuçlanması çoğu durumda bu mekanizmayla açıklanabilir.

## 4. Sınırların Yıllık Karşılığı

Sekiz haftalık sınırın yıllık karşılığı, bir yılda altı buçuk dönem bulunduğu ve büyümenin bileşik işlediği varsayımıyla hesaplanabilir:

- İhtiyaç ve taşıt kredileri. Yüzde 3 oranı yıllık yaklaşık yüzde 21,2'ye, yüzde 3,5 oranı yaklaşık yüzde 25,1'e karşılık gelmektedir.
- KOBİ kredileri. Yüzde 5 oranı yıllık yaklaşık yüzde 37,3'e, yüzde 5,5 oranı yaklaşık yüzde 41,6'ya karşılık gelmektedir.
- KOBİ dışı ticari krediler. Yüzde 2 oranı yıllık yaklaşık yüzde 13,7'ye, yüzde 2,5 oranı yaklaşık yüzde 17,4'e karşılık gelmektedir.

Bu oranlar duyurudaki sınırlardan hareketle bu yazı için hesaplanmıştır ve bir üst sınırı göstermektedir: bankanın her dönemde sınırın tamamını kullanması hâlinde ulaşacağı nominal büyüme. Oranlar enflasyondan arındırılmamıştır. Yarım puanlık artış yıllık bazda yaklaşık dört puana karşılık gelmektedir. Bununla birlikte kredi türleri arasındaki sıralama değişmemiştir: en dar alan KOBİ dışı ticari kredilerde, en geniş alan KOBİ kredilerindedir.

## 5. Düzenlemenin Hukuki Niteliği

Basın duyurusu bir bilgilendirme aracıdır; norm niteliği taşımaz. Bankaları bağlayan metin Tebliğ değişikliği ve Uygulama Talimatı'dır. Yürürlük tarihi, hesaplama dönemi ve geçiş hükümleri bu metinlerden anlaşılır. Uygulamada bankalar duyuruyla birlikte pozisyon almakta ise de bir uyuşmazlıkta dayanılacak metin duyuru değildir.

Söz konusu sınırlar BDDK'nın bireysel kredilere ilişkin düzenlemelerinden de ayrıdır. Kredi vadeleri, kredi kartı limit ve taksit kuralları ile kredi değer oranları BDDK düzenlemelerinin konusudur ve bu kararla değişmemiştir.

## 6. Kredi İlişkisi Bakımından Sonuçlar

- Sınırın yükseltilmesi müşteriye kredi talep hakkı vermez. Bankanın sözleşme yapma zorunluluğu bulunmamaktadır; kredi kararı bankanın kendi risk değerlendirmesine bağlıdır.
- Genel kredi sözleşmesinin imzalanmış ve limit tahsis edilmiş olması da çoğu durumda kullandırım güvencesi anlamına gelmez. Standart sözleşmeler, limitin bankayı kullandırıma zorlamadığını ve bankanın limiti azaltabileceğini veya kullandırımı durdurabileceğini öngörmektedir. Büyüme sınırının bağlayıcı olduğu dönemlerde bu hükümler fiilen uygulanmaktadır. Yatırım veya ihale takvimini banka limitine bağlayan şirketlerin, sözleşmede bağlayıcı bir kullandırım taahhüdü bulunup bulunmadığını incelemesi gerekir; böyle bir taahhüt yoksa takvim riski şirketin üzerindedir.
- Sınırlar nakdi Türk lirası kredi bakiyesi üzerinden uygulanır. Teminat mektubu gibi gayrinakdi krediler bu hesabın doğrudan konusu değildir. Mektubun tazmin edilerek nakde dönüşmesi hâlinde risk bankanın nakdi kredi tarafına geçer; bunun büyüme hesabına ne şekilde dâhil edileceği Talimat'taki tanımlara bağlıdır.
- Reddedilen bir talepte uygulamada izlenebilecek yol, ret gerekçesinin bankadan öğrenilmesi ve engelin dönem sonu sınırından kaynaklanması hâlinde talebin yeni dönemde yinelenmesidir.

## 7. Uzun Vadeli Yükümlülüklere İlişkin Zorunlu Karşılık Düzenlemesi

Bankalar ve finansman şirketleri yalnızca mevduat için değil, mevduat dışı yükümlülükleri için de zorunlu karşılık tesis etmektedir. İhraç edilen tahvil ve bonolar ile yurt dışından sağlanan sendikasyon ve seküritizasyon kredileri bu kapsamdadır. Yeni düzenlemeyle, bu yükümlülüklerden vadesi bir yılı aşanlar için tesis edilen karşılıklara Türk lirası cinsinden faiz veya telafi ödenecektir; yükümlülüğün yabancı para cinsinden olması hâlinde de ödeme Türk lirası olarak yapılacaktır. Oran ve koşullar erişilebilen kaynaklarda yer almamaktadır.

Zorunlu karşılık, bankanın sağladığı kaynağın bir bölümünü düşük getirili veya getirisiz biçimde bağladığından o kaynağın fiilî maliyetini artırır. Uzun vadeli kaynağa ilişkin karşılığa getiri ödenmesi, bu kaynağın maliyetini kısa vadeli kaynağa kıyasla düşürmektedir. Düzenleme bu yönüyle bilançonun pasif tarafında vadenin uzatılmasını teşvik etmektedir.

Finansman hukuku bakımından beklenebilecek sonuç, bankaların ve finansman şirketlerinin bir yıldan uzun vadeli ihraçlara daha fazla yönelmesi ve sendikasyon yenilemelerinde vadenin bir yılın üzerine taşınmasına yönelik çabaların artmasıdır. Düzenleme, altyapı ve proje finansmanında uzun vadeli kaynak teminini güçleştiren unsurlardan birine yöneliktir; ancak sorunu tek başına çözecek nitelikte değildir.

## 8. Sonuç

2026-49 sayılı duyuruyla açıklanan değişiklik, kredi müşterisine doğrudan hak tanıyan veya kredi faizlerini belirleyen bir düzenleme değildir. Değişen, bankaların ihtiyaç, taşıt ve ticari Türk lirası kredilerinde sekiz haftalık dönemde ulaşabileceği büyüme sınırıdır. Sınırın aşılması krediyi geçersiz kılmamakta ve müşteriyi etkilememektedir; yaptırım, aşım tutarı kadar zorunlu karşılığın bloke edilmesi suretiyle bankanın maliyetine yansımaktadır. Konut kredileri ve kredi kartları duyuruda sayılan dört kredi türü arasında yer almamaktadır.

Düzenlemenin kredi sözleşmeleri bakımından hatırlattığı temel husus, tahsis edilmiş limitin kural olarak kullandırım taahhüdü niteliği taşımamasıdır. Bir yıldan uzun vadeli mevduat dışı yükümlülüklere ilişkin zorunlu karşılıklara getiri ödenmesi ise bankaların fonlama vadesini uzatmaya yönelik yapısal bir teşvik olarak değerlendirilebilir. Hesaplama dönemi ve yürürlük bakımından Tebliğ değişikliği ile Uygulama Talimatı esas alınmalıdır.

## Kaynakça

- TCMB, Makroihtiyati Çerçeveye İlişkin Basın Duyurusu, Sayı: 2026-49, 11.11.2026 (Anadolu Ajansı kaynaklı haberler üzerinden).
- 1211 sayılı Türkiye Cumhuriyet Merkez Bankası Kanunu m.40.
- Zorunlu Karşılıklar Hakkında Tebliğ (Sayı: 2013/15) ve Uygulama Talimatı.
- Borsa Gündem, Karar ve Türkiye gazetesi, 11 ve 12.11.2026 tarihli haberler.
- Prozon Sirküler No. 2031, 12.11.2026.`,
  },
  {
    slug: "fon-krizi-ve-7596-sayili-kanun",
    date: "2026-11-11",
    category: "yatirim",
    lang: "tr",
    related: ["dunya-varlik-yonetim-temerrudu-tahvil-sahibi-kiminle-konusacak", "bankacilik-ve-finans-hukuku-2026-yillik-bulten"],
    author: "Kaan Zabtiyeoğulları",
    body: `Eylül 2026'da yedi portföy yönetim şirketinin 131 fonu SPK kararlarıyla tasfiyeye alındı; 455.758 yatırımcı bu süreçten etkilendi. 27 Ekim 2026 tarihli Resmî Gazete'de yayımlanan 7596 sayılı Kanun bu fonlar için özel bir tasfiye rejimi getirdi ve 17 Eylül 2026'dan itibaren geçerli sayıldı. İletişim Başkanlığı'nın 3 Kasım 2026 tarihli, Fon Koordinasyon Kurulu'nun dokuzuncu toplantısına ilişkin açıklamasına göre 30 Ekim 2026 itibarıyla 100 fonda 247.839 yatırımcıya toplam 97,3 milyar TL ödeme yapıldı; bunun 29,3 milyar TL'si Atlas, Pusula ve Tera fonlarının olağanüstü tasfiyesinde, 68 milyar TL'si A1 Capital, Bulls, Pardus ve Hedef fonlarının olağan tasfiyesinde ödendi.

Kriz hakkındaki yazıların çoğu yatırımcının ne yapması gerektiğini anlatıyor. Bu yazı bir adım geriden başlıyor: fonlar neye dayanıyordu, SPK neyi inceliyor ve Kanun'un en çok tartışılan tercihleri neden bu şekilde yazıldı?

Bu yazının savı şudur: bu, likidite krizinden önce bir değerleme krizidir. Fon fiyatları, SPK'nın bugün piyasa dolandırıcılığı şüphesiyle incelediği paylara ve bu payları teminat alan ters repolara dayanıyordu. Net yatırım tutarı, ödeme sırası ve ödeme yasağı gibi Kanun tercihleri bu olgunun sonucu.

> Bu yazı genel bilgilendirme amaçlıdır; hukuki danışmanlık veya ödeme, öncelik ya da hız vaadi içermez. Rakamların yanında kaynak ve tarih belirtildi.

## Fiyat neye dayanıyordu: TP2 ve TLY

Bir fonun pay fiyatı, portföyündeki varlıkların toplam değerinden borçların düşülmesiyle bulunan net varlık değerinin pay sayısına bölünmesiyle çıkar. Portföydeki varlıkların değerlemesi tartışmalıysa fiyat da tartışmalıdır. Krizin hukuki sonuçlarını anlamak için iki fonun portföyüne bakmak yeterli.

TP2, Tera Portföy Para Piyasası (TL) Fonu. Para piyasası fonu, yatırımcının gözünde güvenli liman. 31 Ağustos 2026 tarihli KAP portföy raporunun ikincil dökümüne göre portföyün yaklaşık yüzde 62,6'sı ters repodaydı. Ters repo, fonun nakit verip karşı taraftan teminat aldığı işlem; güvenli sayılması teminatın kalitesine bağlı. Bu teminatın yaklaşık yüzde 34,6'lık kısmı devlet kâğıdı değil, pay ve fon katılma payıydı: yaklaşık yüzde 24,9 DSTKF payı ve yaklaşık yüzde 9,7 TPKGY kodlu bir kalem. Kamuoyuna yansıyan analizlere göre, Eylül başındaki KAP bildirimlerinde ters repo karşı tarafı Tera grubundan Tera Yatırım Menkul Değerler'di. Portföyde ayrıca Tera Yatırım Bankası ihraçları vardı (teminat ve doğrudan tutulanlar birlikte yaklaşık yüzde 10,9). TPKGY kalemi ikincil kaynaklarda Tera Portföy'ün kurucusu olduğu bir gayrimenkul yatırım fonunun payı olarak geçiyor. Bu bölüm KAP'taki birincil rapora değil, o raporu aktaran ikincil kaynaklara dayanıyor.

Yani fonun fiyatı, teminatının büyük ölçüde pay ve fon katılma payından oluştuğu ve karşı tarafının aynı grupta göründüğü ters repolara dayanıyordu.

TLY, Tera Portföy Birinci Serbest Fon. Serbest fon yoğunlaşabilir; sorun yoğunlaşmanın derecesi. Ağustos ayı portföy raporunu aktaran haberlere göre en büyük üç pozisyon DSTKF (yüzde 21,05), OZATD (yüzde 19,43) ve TEHOL'dü (yüzde 10,63). Veri siteleri biraz farklı rakamlar veriyor; bu yüzden ilk iki pozisyonun toplamını yaklaşık yüzde 40 ile 45 arası diye ifade etmek daha doğru. Kaynaklar arasındaki farklar nedeniyle tek rakam yerine aralık verilmiştir. Daha da dikkat çekeni, 23 Ağustos verilerine göre fonun bazı şirketlerin sermayesindeki payı: TEHOL'de yaklaşık yüzde 40, PEKGY'de yaklaşık yüzde 30. Bir fon, borsadaki bir şirketin sermayesinin üçte biri ile dörtte biri arasında bir paya sahipse, o payların piyasa fiyatı fonun net varlık değeriyle birlikte hareket eder ve çıkış başlandığında satış fiyatı düşer.

Bu iki fonun ortak noktası şu: fiyat, birçok yerde aynı grubun ve aynı birkaç payın değerine bağlıydı. Kanun'un tasfiye mantığını anlamak için bu fotoğrafın akılda kalması gerekiyor.

## SPK'nın izi: on altı pay

SPK, Eylül ve Kasım arasındaki bültenlerinde (2026/59, 65, 66, 69, 70, 73, 77 ve 79) toplam on altı payla ilgili olarak Sermaye Piyasası Kanunu m.107/1 (işlem bazlı piyasa dolandırıcılığı) kapsamında suç duyurusunda bulunduğunu açıkladı. Suç duyurusu, ceza davası açılması ya da mahkûmiyet demek değil; suçsuzluk karinesi geçerli. Yine de tablo, fon portföyleriyle çakışıyor. Aşağıda her pay için kod, ihraççı, bülten numarası ve payın Ağustos 2026 TLY portföyünde görünüp görünmediği yer alıyor.

- KTLEV, Katılımevim. Bülten 2026/59. TLY'de yok.
- GUNDG, Gündoğdu Gıda. Bülten 2026/59. TLY'de yok.
- DSTKF, Destek Finans Faktoring. Bülten 2026/59. TLY'de var.
- OZATD, Özata Denizcilik. Bülten 2026/65. TLY'de var.
- TRHOL, Tera Finansal Yatırımlar Holding. Bülten 2026/66. TLY'de var.
- ODINE, Odine Solutions Teknoloji. Bülten 2026/69. TLY'de yok.
- VSNMD, Vişne Madencilik. Bülten 2026/70. TLY'de yok.
- IEYHO, Işıklar Enerji. Bülten 2026/70. TLY'de yok.
- ALKLC, Altınkılıç. Bülten 2026/73. TLY'de var.
- ANELE, Anel Elektrik. Bülten 2026/73. TLY'de var.
- PASEU, Pasifik Eurasia Lojistik. Bülten 2026/77. TLY'de yok.
- SELEC, Selçuk Ecza Deposu. Bülten 2026/77. TLY'de var.
- MANAS, Manas Enerji. Bülten 2026/77. TLY'de var.
- TMPOL, Temapol Polimer. Bülten 2026/79. TLY'de var.
- ISVEA, İsvea Seramik ve Banyo Ürünleri. Bülten 2026/79. TLY'de yok.
- TERA, Tera Yatırım Menkul Değerler. Bülten 2026/79. TLY'de var.

TLY sütunu, 31 Ağustos 2026 portföy raporunu aktaran ikincil döküme (fon.org.tr) göre dolduruldu. TERA kodu, Tera grubunun aracı kurumu Tera Yatırım Menkul Değerler'in kendi borsa kodudur. TEHOL ve PEKGY bu listede yer almaz.

On altı payın dokuzu Ağustos sonunda TLY portföyünde görünüyor; bu dokuz payın toplam ağırlığı yaklaşık yüzde 59 (ikincil dökümlere göre; kaynaklar arasında küçük farklar var). Bültenlerde yedi payda Tera Portföy'ün kendi işlemleri de anılıyor. DSTKF ise hem TLY'nin en büyük pozisyonu hem TP2'nin ters repo teminatıydı.

Bu yazının sınırı: SPK'nın incelediği eylemin doğruluğuna dair bir hüküm verilmemektedir. Hukuki açıdan önemli olan, Kanun'un m.3/6'daki ödeme yasağı: SPKn m.104, 106 ve 107'deki fiilleri fonların kullanımıyla işleyen ve SPK'nın tespit edip MKK aracılığıyla tasfiye kuruluşlarına bildirdiği kişi ve kurumlara tasfiye ve geri kazanım hesabından ödeme yapılmıyor. Bu husus, Kanun'un tartışmalı maddeleri ele alınırken açılmaktadır.

## Tasfiye matematiği

Kamuoyunda "1 milyon TL'ye kadar ara ödeme" diye dolaşan ifade eksik. 27 Ekim tarihli SPK kararı (76/1903) m.6, bir yatırımcıya yapılacak ara ödemeyi üç büyüklüğün en düşüğü olarak belirliyor: yatırımcının net yatırım tutarı (ara ödemede MKK'nın endeksleme uygulamadan hesapladığı tutar), payın değeri ve 1 milyon TL tavanı. Yani 1 milyon TL bir hak değil, üst sınır.

Pay değerinin hangi tarihe göre hesaplanacağı fon türüne göre değişiyor. Para piyasası fonlarında 16 Eylül 2026 gün sonu değeri esas alınıyor. Diğer fonlarda ise ödeme hesabından önceki günün değeri. Para piyasası fonunda fiyat krizden önceki seviyede dondurulmuş gibi düşünülebilir; serbest ve değişken fonlarda portföy değeri ne kadar düşmüşse ödeme tavanı o kadar düşüyor.

Fonlar arasındaki sıra konusunda SPK'nın 27 Ekim basın duyurusuna göre ara ödemelere önce unvanında "para piyasası" ifadesi bulunan fonlardan başlanıyor. Fon içinde nakit yetmezse Kanun m.4/3 SPK'ya ödeme sırası belirleme yetkisi veriyor ve sıraya en küçük net yatırım tutarından başlanıyor; aynı fıkra, tüm pay sahipleri için asgari bir ara ödeme tutarı belirlenmesine de izin veriyor. Ara ödemelerde pay iadesi yapılmıyor; paylar yalnızca nihai ödemede iade ediliyor. Kanun m.4/4 ve SPK'nın 76/1903 sayılı kararı ayrıca genel hisse iade hesabını düzenliyor.

Sayısal örnek. Rakamlar varsayımsaldır; üçlü sınırı göstermek için. İki yatırımcının da net yatırım tutarı 800.000 TL olsun. Para piyasası fonundaki yatırımcının payları için esas alınan değer, 16 Eylül gün sonu itibarıyla 900.000 TL; tavan 1.000.000 TL. Üç büyüklüğün en düşüğü 800.000 TL olduğundan ara ödeme üst sınırı 800.000 TL. Serbest fondaki yatırımcının payları için esas alınan değer, ödeme hesabından önceki gün itibarıyla 300.000 TL; ara ödeme üst sınırı 300.000 TL.

Aynı parayı yatıran iki kişiden serbest fondaki, portföy bugün ne kadar ediyorsa onunla sınırlı kalıyor. Fon içi sıra ve nakit durumu bu tutarı daha da aşağı çekebilir. Önemli bir not: bunlar üst sınır; fiilen yapılan ödeme nakit ve sıra durumuna bağlı.

## Net yatırım tutarı neden seçildi

7596 sayılı Kanun m.4, yatırımcının hakkını hesaptaki görünen bakiyeyle değil, fona fiilen yatırdığı paradan çıkardığı para düşülerek bulunan net yatırım tutarıyla ölçüyor. Girişler TÜFE ve ÜFE ortalamasıyla endeksleniyor ve çıkışlar ilk giren ilk çıkar kuralıyla mahsup ediliyor. 1 milyon TL'lik ara ödeme de bu tutarla sınırlı kalıyor.

Yaklaşımın finansal mantığı şu: fon fiyatları şişmişse, pay sayısı üzerinden dağıtım yapmak erken girenin kağıt üzerindeki getirisini gerçek varlığa çevirir; geç girenin gerçek parası ise onun ödemesine gider. Net yatırım yaklaşımı bunu önler: herkes en fazla kendi yatırdığı paranın (endeksli) karşılığını alır, getiri ise ayrı bir hesaba tabi olur. m.4/4'teki gönüllü iade bu ayrımın ikinci ayağı.

Eleştiri iki yönlü. Bir taraf, erken girip kazanmış ya da çıkmaya çalışırken çıkamamış yatırımcının getirisinin fiilen silindiğini, bunun da mülkiyet hakkı açısından sorulması gerektiğini söylüyor. Öbür taraf, getiriye dayalı dağıtımın şişmiş fiyatları hukuken teşvik edeceğini ve geç girenin kaybını büyüteceğini savunuyor. Coşkun Genç, Kanun'un amacını savunuyor; ancak yatırımcı için itiraz yolunun öngörülmemesini eksiklik olarak görüyor. Maddelerin tartışmalı yönleri bir sonraki bölümde ele alınmaktadır.

Karşılaştırmalı not. Nakit giriş ve çıkışına dayalı dağıtım, Madoff tasfiyesinde kayyumun uyguladığı ve ABD İkinci Daire İstinaf Mahkemesi'nin 2011'de onadığı (In re Bernard L. Madoff Investment Securities LLC, 654 F.3d 229) net yatırım yöntemine benziyor. Bu aynı değil: oradaki dosya hayalî hesap ekstrelerine dayanıyordu, buradaki fonların gerçek varlıkları var ve Kanun girişleri enflasyona endeksliyor.

## Kanun'un tartışmalı maddeleri

Kanun'un dört tercihi hukuk çevrelerinde en çok tartışılan konular. Burada her biri için tartışmanın ekseni verilmektedir; ayrıntılı eleştiriler için kaynakçada Ersan Şen ve Coşkun Genç'in yazıları var. Aşağıdaki savunma ve eleştiri özetleri bu yazarlara değil, bu yazı için yapılan derlemeye aittir.

- m.3/5: satış emri verenler. 17 Eylül'e kadar verilen emirlerle TEFAS'ta bloke olan payların tasfiye kurallarına tabi sayılması, yani satış emrine öncelik tanınmaması. Savunanlar, takas kesinliğinin tamamlanmadığı bir işlemde herkesin aynı havuzda kalmasının eşitlik sağladığını söylüyor. Eleştirenler, emrini vermiş yatırımcının bu tercihle fiilen satışının geçersiz sayıldığını savunuyor.
- m.3/6: ödeme yasağı. SPKn m.104, 106 ve 107 kapsamındaki fiilleri fonlarla ya da fonların kullanımıyla işleyen ve SPK'nın tespit edip MKK aracılığıyla bildirdiği kişilere ödeme yapılmaması. Savunma: suç gelirinin yatırımcıya aktarılmasını önlemek. Eleştiri: suçsuzluk karinesi ve ölçülülük; suç şüphesi bildirilen işlemle ilgisi olmayan yatırımcının hakkını etkileme riski.
- m.4/4: gönüllü iade. Net yatırım tutarını aşan getirinin yatırımcı tarafından gönüllü olarak iadesi. Savunma: tasfiye maliyetini ve haksız kazanç ihtimalini azaltır. Eleştiri: "gönüllü" sözcüğü ile fiilen beklenen davranış arasındaki fark.
- m.4/3: ödeme sırası. Küçük tutarlı yatırımcılardan başlayan ödeme düzeni küçük yatırımcıyı önce nakde kavuşturuyor. Ancak büyük tutarlı yatırımcının beklemesi, kendi hesabına göre getiri kaybı doğurabilir.

## Sorumluluk haritası ve içtihat temizliği

Kanun'un sorumluluk düzeni. m.5, fondan hukuka aykırı biçimde çıkarılan varlıklar bakımından önce portföy yönetim şirketini, sonra SPK'nın belirleyeceği kişileri sorumlu tutuyor; alacak 6183 sayılı Kanun'a göre TMSF eliyle tahsil ediliyor ve görevden ayrılmak sorumluluğu sona erdirmiyor. m.6 ise CMK m.128 kapsamındaki el koymaları, TMSF'nin kayyum olarak yönetimini ve rehnedilemeyen, haczedilemeyen bir geri kazanım hesabını düzenliyor; geri kazanım hesabındaki tutarlar önce tasfiye kuruluşuna, tasfiye tamamlanmışsa Yatırımcı Tazmin Merkezi aracılığıyla pay sahiplerine ödenecek. m.5/4'e göre bu tahsil işlemlerinden doğan davalarda İstanbul idare mahkemeleri yetkili.

Hangi mahkeme? Yatırımcının portföy yönetim şirketine karşı açacağı tazminat davasında görevli mahkeme tartışmalı oldu. 2016 ve 2017 tarihli bazı daire kararları tüketici mahkemesi yönündeydi. Yargıtay Hukuk Genel Kurulu ise 16.05.2018 tarihli (E.2017/22, K.2018/1102) kararda oybirliğiyle, 07.02.2019 tarihli (E.2017/2348, K.2019/82) kararda oyçokluyla asliye ticaret mahkemesinin görevli olduğu sonucuna vardı. Bu çizgi bugün de belirleyici. Bazı yazarlar 2019/82 sayılı kararı tüketici lehine aktarıyor; resmî metinde sonuç tersine.

"Saklayıcı emsali" denen kararlar. Sosyal medyada ve bazı yazılarda, fon saklayıcısının sorumluluğu için emsal diye 11. Hukuk Dairesi'nin 2021/4503, 2022/2316 ve 2024/115 sayılı kararları ile İstanbul Bölge Adliye Mahkemesi 43. Hukuk Dairesi'nin 2026/469 sayılı kararı gösteriliyor. On altı karar resmî sistemlerden (Yargıtay, UYAP Emsal, Danıştay) tek tek incelenmiştir: bunların hiçbiri saklayıcıya ilişkin emsal değil. Örneğin 2021/4503 bireysel portföy yönetimine, 2026/469 ise tevdi mahalli tayinine ilişkin.

Bu yüzden sorumluluk tartışması şu üç ayrı soruya ayrılmalı: portföy yönetim şirketinin sorumluluğu (Kanun m.5 ve genel hukuk), saklayıcının sorumluluğu (emsal diye gösterilen kararlar bu konuyla ilgili değil) ve görevli mahkeme.

## Kanun'un dışında kalanlar

Kanun'un kapsamı m.1'de sınırlı tutuldu; her fon ve her yatırımcı bu rejime girmiyor. Dört grubu ayırmak gerekiyor:

- 26 Ekim kararları (SPK 2026/74 ve 2026/75). Bu tarihte tasfiyeye alınan kalan fonların (144 kalemlik liste) 7596 kapsamı dışında kaldığı yönündeki bilgi ikincil kaynaklara dayanıyor; yatırımcı kendi fonunu bülten ve tasfiye kuruluşunun duyurusundan teyit etmeli.
- GYF ve GSYF'ler. Gayrimenkul ve girişim sermayesi yatırım fonlarının hukuki rejimi ayrı; bunlar 26 Ekim kararlarında geçiyor ve 7596'nın kapsamına girip girmedikleri ayrıca teyit edilmelidir.
- Kanun öncesi tasfiyesi biten fonlar. Bu fonların yatırımcıları Kanun'un getirdiği özel ödeme düzenine tabi değil.
- Hedef Portföy ve Tera Yatırım. Hedef için 15 Ekim tarihli karar (70/1821) ayrı bir süreç başlattı; Tera Yatırım Menkul Değerler hakkında SPK'nın 2026/77 sayılı bülteninde yetki iptali kararı var. Araç kurum müşterilerinin tazmin rejimi (Yatırımcı Tazmin Merkezi) bu fon rejiminden ayrı.

Bir yatırımcının hangi grupta olduğunu bilmeden ne kadar ve ne zaman ödeme alacağına dair bir beklenti kurmak yanıltıcı olur.

## Süreler ve yol özeti

Bu yazının ana konusu yol haritası değil; yine de bütününü görmek için özet:

- Tasfiye kuruluşu üzerinden ödeme süreci. Tera fonlarında görevli kuruluş İş Bankası, diğer altı portföy yönetim şirketinin fonlarında Ziraat Bankası. Yatırımcı önce bu kuruluşun duyurularını ve SPK kararı (76/1903) hükümlerini izliyor.
- Kanun'daki ara ödeme ve geri kazanım hesabı. Net yatırım tutarı ve üçlü sınır (Tasfiye matematiği ve Net yatırım tutarı bölümleri). SPK, tasfiye süresini 20 Eylül tarihli 59/1710 sayılı kararla 3 aydan 6 aya çıkardı (usul ve esasların A/8. maddesindeki tasfiye süresi).
- Tazminat davası. Görevli mahkeme asliye ticaret hukuk mahkemesi (HGK çizgisi); kimin aleyhine açılacağı m.5 ve genel hukuk bağlamında dosyaya göre belirlenir.
- Cezai ve idari yollar. SPK'ya başvuru ve suç duyurusu yolu; suç duyurusu yapılan payların listesi "SPK'nın izi" bölümünde.

Bir dosyada hangi yöntemin uygun olduğu yatırımcının fonuna, işlem tarihlerine ve kaldığı yere göre değişir. Zamanaşımı ve hak düşürücü süreler her dosya için ayrıca incelenmelidir; bu yazıdan süre hesabı yapılmamalıdır.

## Sık sorulan sorular

7596 sayılı Kanun hangi fonları kapsıyor, hangilerini kapsamıyor? 17 Eylül SPK kararlarıyla tasfiyesine karar verilen ve Kanun yayımlandığında bitmemiş fonları (m.1); SPK'ya göre uygulamada Tera, Pusula ve Atlas fonları. Kapsam dışı gruplar "Kanun'un dışında kalanlar" bölümünde sıralanmıştır.

Ara ödeme tutarı nasıl hesaplanıyor, neden herkes aynı tutarı almaz? Net yatırım tutarı, pay değeri ve 1 milyon TL'nin en düşüğü esas alınıyor; ilk iki değer yatırımcıdan yatırımcıya ve fondan fona değişiyor.

Net yatırım tutarı nedir, hesaptaki bakiyeden neden farklı? Yatırılan paradan çıkarılan para düşülür, girişler TÜFE/ÜFE ortalamasıyla endekslenir, çıkışlar ilk giren ilk çıkar mantığıyla mahsup edilir. Getiri bu tutara dahil değildir.

Satış emri verip parasını alamayan yatırımcının durumu nedir? m.3/5'e göre bloke payları tasfiye kurallarına tabi sayılır; satış emrine öncelik tanınmaz.

Fon zararından kimler, hangi sırayla sorumlu? m.5, önce portföy yönetim şirketini sonra SPK'nın belirleyeceği kişileri sorumlu tutar. Saklayıcı sorumluluğu ayrı bir soru; emsal diye gösterilen kararlar bu konuyla ilgili değil.

Tazminat davasında hangi mahkeme görevli? Yargıtay Hukuk Genel Kurulu çizgisine göre asliye ticaret mahkemesi.

## Kaynakça

- Resmî Gazete, 27.10.2026, 7596 sayılı Kanun (Kabul tarihi 22.10.2026).
- SPK bültenleri, 2026 yılı: 2026/57, 59, 60, 61, 64, 65, 66, 69, 70, 73 ila 79 (spk.gov.tr/spk-bultenleri/2026-yili-spk-bultenleri).
- SPK kararı 76/1903 (27.10.2026), 2026/76 sayılı bülten.
- SPK basın duyurusu (27.10.2026), Kanun'un kapsamı ve ödeme sırası.
- İletişim Başkanlığı, 30.10.2026 itibarıyla ödeme verileri (100 fon, 247.839 yatırımcı, 97,3 milyar TL).
- Yargıtay HGK, E.2017/22 K.2018/1102 (16.05.2018) ve E.2017/2348 K.2019/82 (07.02.2019).
- fon.org.tr, TLY ve TP2 sayfaları: 31 Ağustos 2026 KAP portföy raporlarının ikincil dökümleri.
- Rota Borsa, Borsa Gündem ve Kulis Borsa: TLY Ağustos portföy dağılımı haberleri.
- YatirimX, TLY ve TMV sermaye payı analizi.
- Sarıoğlu Sefer, TP2 Fonu.
- Hoca ile Borsa, Tera Grubu'nun borsadaki şirketleri.
- Ersan Şen ve Coşkun Genç'in 7596 sayılı Kanun değerlendirmeleri.
- In re Bernard L. Madoff Investment Securities LLC, 654 F.3d 229 (2d Cir. 2011).`,
  },
  {
    slug: "the-new-zero-basic-income",
    date: "2026-10-20",
    category: "political-economy",
    lang: "en",
    author: "Kaan Zabtiyeoğulları",
    body: `There is a peculiar rhetorical structure common to the essays collected in Bir Temel Hak Olarak Vatandaşlık Gelirine Doğru. Each contribution — Erik Olin Wright's class-analytic case for basic income, Ahmet İnsel's defence of a citizenship income as a political right, and the comparative empirical work of Bea Cantillon, Ive Marx and Karel Van den Bosch — proceeds as though the central economic question raised by an unconditional cash transfer had already been settled. The authors debate the design of basic income (lump sum or monthly flow), its justification (class power, citizenship, poverty relief), and its correlates (employment, social spending, wage dispersion). What none of them examines is whether the instrument would survive contact with the very markets it is meant to operate in. It is, to borrow an image I kept returning to as I read, a discussion of the future pastimes of a patient whose illness has not yet been treated: elaborate, sincere, and premature.

This reflection develops that objection in four steps. First, I set out what I call the problem of the new zero: the tendency of a universal cash transfer to be absorbed by price adjustment, so that the nominal floor it establishes becomes, in real terms, merely a higher-denominated baseline of the same deprivation. Second, I argue that this problem is independent of how the transfer is financed, and therefore cannot be answered by the familiar assurance that no new money will be printed. Third, I contend that the institutional apparatus required to neutralise the problem — control over prices, rents and the supply of essentials — already amounts to an exit from the market economy, which renders the market-friendly presentation of basic income incoherent. Finally, I qualify the critique with a distinction between elastic and inelastic goods, and ask what an honest version of the proposal would look like once its planned-economy prerequisites are acknowledged rather than assumed away.

## The argument the book makes

Wright's essay rests on a diagnosis shared, as he notes, by Marxist and Weberian class analysis alike: workers severed from the means of production and subsistence must sell their labour to live, and are therefore compelled to accept terms they would refuse if genuine alternatives existed (Buğra & Keyder 2007, pp. 51–52). Basic income is offered as a corrective to precisely this compulsion. A guaranteed income floor restores what might be called optionality: the credible capacity to decline a bad job. On this foundation Wright compares two instruments — the stakeholder grant and the unconditional basic income — and argues that the latter does more to rebalance class power (pp. 54–55). His comparison includes a piece of financial arithmetic: an $80,000 grant invested at six per cent converges, over roughly two decades, on a monthly income of about $1,000, so that the two instruments differ chiefly in the sequencing of security rather than its quantity (p. 55). İnsel, for his part, reconstructs the work ethic from Weber through Gouldner in order to show that the objections to an unconditional income — parasitism, work disincentives, fiscal burden (p. 42) — are artefacts of a utilitarian ideology rather than conclusions of economic analysis, and he invokes, through Gorz, Marx's 1857 manuscripts to argue that distribution should track socially produced wealth rather than individually expended labour (p. 47).

These are serious arguments, and the empirical essay by Cantillon, Marx and Van den Bosch adds a welcome discipline to them, demonstrating with Luxembourg Income Study data that the relationships policymakers take for granted — between employment and poverty, or between low pay and destitution — are weak or absent across countries (pp. 67, 81). Yet all three essays share a silence, and it is the silence rather than any particular claim that this reflection addresses.

## The new zero

Suppose the policy succeeds on its own terms: every adult receives an unconditional monthly payment. Sellers of goods and, above all, of housing now face a population whose ability to pay has risen by a known, uniform, publicly announced amount. In a competitive market economy nothing prevents — and ordinary price theory predicts — an upward adjustment of prices and rents to absorb the new purchasing power. The transfer does not then abolish the worker's compulsion; it re-denominates it. The income floor becomes what I call the new zero: a baseline that is nominally higher but really unchanged, beneath which the old desperation resumes. The optionality on which Wright's entire case depends — the credible 'no' to the employer — is exactly what evaporates when the cost of subsistence rises to meet the subsidy.

Nowhere in the collection is this mechanism confronted. Wright's convergence arithmetic on p. 55 assumes a stable purchasing power of money across twenty years of compounding; it is nominal mathematics performed inside a model in which the policy already works. His discussion of reservation wages and unionisation (p. 59) comes closest to market mechanics, but it treats only the labour market — wages rising through improved bargaining — and never asks whether the goods market claws those gains back. Even the simulation exercise of Cantillon and her colleagues, which raises social transfers to 22 per cent of GDP and recomputes poverty rates (pp. 77–79), is a static accounting reallocation: prices are held fixed by assumption, which is to say the question is not answered but suspended. To debate the relative merits of a lump sum and a monthly flow before establishing that either retains its real value is, I submit, to discuss the furniture of a house that has not been shown to stand.

## Not a question of the printing press

A common reply concedes the danger of monetary expansion but insists that a properly financed basic income — funded by taxation, redistributing existing money rather than creating new money — escapes it. The reply mistakes the source of the pressure. Inflation of the kind at issue here is not a consequence of the printing press but of the concentration of demand. When purchasing power is transferred from savers at the top of the distribution to spenders at the bottom, aggregate demand for necessities — food, housing, transport, basic services — rises against a supply that adjusts slowly if at all. Sellers respond to ability to pay, not to the fiscal provenance of the money offered them. A deficit-neutral, fully taxed, perfectly redistributive basic income therefore faces the same price adjustment as a monetised one. The problem is structural to the instrument, not incidental to its financing — which is why it cannot be legislated away and must instead be designed against.

## Burning the house to kill the fly

What would designing against it require? At a minimum: rent regulation or a public housing stock large enough to discipline the private one; administered or subsidised prices for essential goods; and standing coordination of supply in the sectors where the transfer's demand shock lands. But notice what this list is. It is the institutional core of a planned or at least heavily administered economy. The moment these controls are in place, the original problem — the worker's coerced dependence on the labour market for subsistence — has already been solved by other means, and the cash transfer has become redundant scaffolding. One has burnt down the house to kill the fly: the fly is dead, but one no longer lives in the house whose problems one set out to solve. The basic income literature, as represented in this collection, wants the rhetorical comfort of the market — individual purchasing power, consumer sovereignty, no queues and no commissars — while its own success conditions quietly presuppose the market's supersession. Wright himself concedes that the Soviet experience discredited comprehensive planning and frames basic income as a socialist element injected into a market economy (p. 53); what he does not concede is that the injection only takes if the patient is already on the operating table of a controlled one.

A subsidiary incoherence appears in Wright's enthusiasm for grant-funded self-employment. He reports that a majority of American workers wish to run their own businesses and predicts that capital grants would raise the number who try (p. 56), before conceding that most such ventures fail within a year and that even the successful remain subordinated to capital through credit, franchising and supply contracts (p. 57). The concession is larger than he allows. An economy in which a substantial fraction of the population simultaneously becomes an independent proprietor is not a liberated economy but a saturated one — duplicated micro-ventures competing away one another's margins — and it is in any case not generalisable: coordinated large-scale production still requires employees. Mass entrepreneurship is a composition fallacy, and it sits alongside the inflation problem as a second structural question the essay never engages.

## A necessary qualification: elastic and inelastic goods

The critique should not be overstated, and precision here matters. A universal transfer will not melt the value of money uniformly, because goods differ in the elasticity of their supply. Rents may well double: housing is the paradigm of an inelastic good, its stock fixed in the short run and its location fixed forever. But a kilogram of meat will not cost a thousand dollars, because meat production, like much of manufacturing and many services, can expand to meet demand. For elastic goods, then, a basic income can genuinely extend real access: the person who could not previously afford adequate food or basic health care may now obtain them. The concession, however, cuts in an unexpected direction. Where the transfer works — where prices do not simply rise — its achievement is functionally identical to what a welfare state or a planned economy accomplishes by direct provision of those same goods and services. The celebrated market mechanism adds nothing distinctive; it is an indirect and leakier route to the outcome that public provision reaches directly, while remaining fully exposed to price capture in precisely the sectors — housing above all — where deprivation bites hardest.

What cash does preserve is choice: the recipient may allocate the margin to health care, to education, or indeed to gambling, as direct provision does not permit. The genuine question for the basic income literature — the one this collection never poses — is therefore a trade-off: whether the welfare gain from that flexibility outweighs the disruptive price dynamics the instrument unleashes, and whether a boundary can be drawn that confines cash to elastic goods while essentials are provided or regulated. Answering it would require exactly the general-equilibrium analysis the book declines to attempt.

## The honest endpoint

There is, finally, a way of stating the conclusion that is constructive rather than merely sceptical. The historical failure of comprehensive planning, which Wright rightly treats as decisive against the classical socialist programme (p. 53), was to a significant degree an informational failure: the coordination problem exceeded the computational capacity of any twentieth-century bureaucracy. That constraint is not eternal. Modern distributed computing, real-time logistics data and machine learning have transformed the feasibility frontier of economic coordination — a point associated with David Graeber's speculations on what the Soviet project might have been with contemporary information technology. If the success conditions of basic income already point beyond the market for essentials, then the intellectually honest programme is not a cash transfer dressed in market clothing but an openly hybrid architecture: computationally coordinated direct provision of inelastic essentials — housing, food security, health care — combined with a genuinely market sphere, and cash discretion, for elastic and discretionary goods. Whether such an architecture is desirable is a further question; but it is at least coherent, which the proposal defended in this collection, in its present form, is not.

A closing observation on evidence. The empirical backbone of the collection dates from the mid-1990s — OECD employment data of 1996–1998 and Luxembourg Income Study waves of the same vintage (pp. 67, 77–79) — and subsequent reprintings have carried this material forward unrevised. The intervening decades have supplied precisely the natural experiments the argument lacks: the 2008 crisis and its austerity aftermath, the Finnish basic income pilot, large unconditional transfer programmes in the Global South, and the pandemic-era stimulus payments whose price effects remain under active study. A literature that continues to reason from a pre-crisis snapshot, while the world runs the very experiments it declined to model, has forfeited some of its claim on our assent. The idea of an income owed to citizens as such remains, as İnsel insists, a political idea before it is an economic one (p. 49). But politics conducted in ignorance of prices is not emancipation; it is arithmetic deferred. Until the basic income literature meets the market it proposes to tame, its floor will remain what this reflection has called it: a new zero.

Reference: Buğra, A. and Keyder, Ç. (eds.) (2007) Bir Temel Hak Olarak Vatandaşlık Gelirine Doğru. İstanbul: İletişim Yayınları. Essays cited: İnsel, A., 'İktisat Aklına Sokulan Siyasal Çomak: Vatandaşlık Geliri', pp. 37–50; Wright, E. O., 'Temel Gelir, Paydaş Geliri Transferleri ve Sınıf Analizi', pp. 51–62; Cantillon, B., Marx, I. and Van den Bosch, K., 'Eşitlikçilik Bilmecesi', pp. 63–84.`,
  },
  {
    slug: "when-sukuk-beats-the-bond",
    date: "2026-10-05",
    category: "islamic-finance",
    lang: "en",
    author: "Kaan Zabtiyeoğulları",
    body: `## The Wrong Question

Consider a finance ministry in Ankara, Cairo or Tashkent that must fund a toll road. Two instruments sit on the table: a conventional eurobond and a sukuk. Most commentary treats the choice as one of investor optics, the same debt in different dress. The market’s own vocabulary encourages the error. Sukuk are routinely called ‘Islamic bonds’, priced against bond curves and placed by the same syndicate desks. Global issuance reached a record US$264.8 billion in 2025 and is expected to rise to between US$270 billion and US$280 billion in 2026. These are the figures of an instrument that conventional capital markets have thoroughly domesticated. The resemblance is misleading in precisely the cases that matter most.

A sukuk is not a promise to repay money. It is a certificate of undivided ownership in an asset, a usufruct or a venture. That difference is inert for a well-rated sovereign refinancing its general budget. It becomes decisive when the asset is a power plant that does not yet exist, an airport whose revenues will be shared with a concessionaire, or a borrower who may one day need to restructure. The question worth asking is therefore not whether sukuk are compliant, nor whether they are cheaper. It is for which projects the ownership structure is an advantage, and for which it is a liability.

That is a question of fit, not of doctrine. Nothing in what follows challenges the authority of the Accounting and Auditing Organization for Islamic Financial Institutions (AAOIFI), or the critique of the sukuk market advanced by Mufti Muhammad Taqi Usmani. Where this piece describes the market’s compromises, it describes them; it does not defend them. Its concern throughout is the fit between structure and project, not the doctrinal validity of the standards that govern the structure.

## What a Sukuk Legally Is

The doctrinal core is easily stated. Shari’ah does not permit a debt to be sold for anything other than its face value, so a tradable Islamic security cannot be a pure receivable; it must represent a share in something real. The issuer therefore transfers an asset, or the right to its use, to a special purpose vehicle (SPV). The SPV issues certificates to investors and passes the asset’s income on to them as periodic distributions. AAOIFI’s Shari’ah Standard No 17 recognises fourteen such structures. Two dominate infrastructure finance.

The first is ijara. The SPV acquires an existing asset from the sponsor and leases it back. The rental stream funds the periodic distributions, and a purchase undertaking at maturity returns the asset to the sponsor. The second is the istisna–ijara hybrid, in which the SPV commissions the asset’s construction under an istisna contract and, on completion, leases it under a forward ijara. A single certificate then spans both the construction and the operating phase. Two consequences follow, and the remainder of this piece turns on them. First, the SPV, the asset transfer and the lease are genuine contracts with genuine effects under their governing law, not a religious gloss on a bond. A lawyer reads them, and a court enforces them, as such. Second, because the certificate is tied to a specific asset, the instrument’s strengths and weaknesses are the strengths and weaknesses of that asset, to the extent that the investor’s claim on the asset is real. Section IV shows how often, in practice, it is not.

## Where Sukuk Wins

The ownership requirement, so often treated as a constraint, is in the infrastructure context a natural fit. A toll road, a hospital campus or a container terminal is exactly what Standard No 17 asks for: a tangible, revenue-generating asset with a long economic life, whose income can be passed on to certificate-holders as rent. The World Bank’s own reading is that the asset-backed, ring-fenced and project-specific character of Islamic structures, together with their emphasis on risk-sharing, makes them a natural match for infrastructure public–private partnerships (PPPs). Conventional project bonds strain to achieve through covenants what an ijara achieves by construction: an investor whose claim is tied to a specific asset and its cash flows. The second advantage is the investor base. Islamic banks, takaful operators and Shari’ah-compliant funds, many of them in the Gulf, cannot by mandate hold conventional paper. A sukuk therefore opens a pool of capital that a eurobond cannot reach. For a sovereign or sponsor whose conventional curve is thin, this is not a cosmetic benefit. Egypt, which debuted in the sukuk market only in 2023, issued US$2.5 billion of sukuk in 2025, and S&P expects further new issuers to follow in 2026 to diversify their investor bases. The same logic drives Gulf issuers themselves. Fitch attributes the sustained momentum of 2026 to funding-diversification strategies among GCC states and to refinancing needs.

The third advantage is institutional. The Islamic Development Bank (IsDB) Group provides a form of anchoring with no exact conventional counterpart. The IsDB co-finances; its insurer, the Islamic Corporation for the Insurance of Investment and Export Credit (ICIEC), covers political and credit risk; and both lend Shari’ah credibility that lowers the structuring burden on a first-time issuer. The published PPP case studies, from Doraleh in Djibouti to Queen Alia in Jordan and Konya in Türkiye, share this feature: a multilateral Islamic anchor around which private and conventional capital could be arranged.

A final advantage is less often stated. Because the structure must identify and transfer an asset, it disciplines the sponsor. A project vague enough to be funded on the general credit of the issuer will struggle to be funded by sukuk. That friction is a cost for the issuer. For the investor, and for the public, it is a feature: it pushes towards properly delineated projects with identifiable revenues.

## Where Sukuk Loses

The same feature that makes sukuk suitable for a hospital already built makes them awkward for one not yet begun. A greenfield project has no asset to lease, so the structure must reach for istisna: the certificate-holders commission the construction and take, in some measure, its risk. The forward ijara that follows depends on the asset arriving on time and to specification. Conventional project bonds carry construction risk too, but they do so through familiar covenants and completion guarantees. The istisna–ijara hybrid layers a second set of contractual and Shari’ah questions on top, and each layer adds a fee, a scholar’s opinion and a point of potential dispute. There is also the cost of carry: a sukuk raises its whole proceeds at closing and begins paying distributions on them at once, while a greenfield project draws funds down over years.

The deeper weakness is that much of the market rests on a compromise. Describing that compromise, as this section does, is not defending it.

In 2008, prompted by Usmani’s critique, the AAOIFI Shari’ah Board found that many sukuk in issue had drifted from the standard. Purchase undertakings at face value in musharakah and mudarabah structures guaranteed the return of principal, and thereby turned equity-like instruments into debt-like ones. The market’s response was not to abandon the compromise but to formalise it. Most sukuk today are asset-based rather than asset-backed: investors hold a beneficial interest in the asset, not legal title, and in insolvency their recourse is to the obligor rather than to the asset. That distinction is the analytical hinge of this piece, and it is the same distinction on which AAOIFI’s proposed revision of Shari’ah Standard No 62 turns. The argument here works with that standard, not around it.

Its consequence deserves to be stated plainly. The ‘ownership’ that distinguishes sukuk from bonds is, in the ordinary case, a matter of form. The holder of an asset-based sukuk receives a fixed periodic distribution, is repaid at par through the obligor’s purchase undertaking, and on default looks to the obligor’s credit rather than to the asset. The asset shapes the documentation; it does not shape the economics. Everything that follows, from the Dana Gas litigation to the Standard 62 debate and the Turkish practice examined in section V, is a test of how much weight that form can bear.

Dana Gas showed what happens when the form is tested. In 2017 the Sharjah-based issuer sought to avoid redemption of US$700 million of mudarabah sukuk by arguing before the English High Court that its own instrument was not Shari’ah-compliant and was therefore unenforceable under UAE law. Leggatt J, assuming for the purpose of the preliminary issue that the UAE-law documents were invalid, held that the English-law purchase undertaking was valid and enforceable regardless. The market exhaled. But the lesson was uncomfortable. The sukuk survived because it had been drafted as a bond, with an English-law backstop insulating investors from the Islamic contract at its centre.

That lesson is now being reopened. AAOIFI’s proposed revision of Standard 62 would require genuine legal transfer of the underlying asset, moving the market from asset-based to asset-backed structures. The objections to it concern plumbing, not principle. Many sovereign assets cannot lawfully be transferred; rating agencies rate obligor risk rather than asset risk; and a rule applied unevenly across jurisdictions could fragment liquidity. Whichever way the standard settles, the point for an infrastructure sponsor is the same. Restructuring a sukuk is harder, slower and more expensive than restructuring a bond, and the difficulty grows with the sincerity of the structure.

## Türkiye: The Case Study

Türkiye is instructive because it has both a mature legal framework and a persistent gap between that framework and infrastructure practice. The Capital Markets Law of 2012 and the Capital Markets Board’s Communiqué on Lease Certificates gave sukuk a domestic name, kira sertifikası, and a domestic issuance route. The Treasury issued its first lease certificate in 2012. Participation banks, as Islamic banks are known in Türkiye, issued TRY 588.9 billion of sukuk between 2013 and 2025 and now hold 8.4 per cent of banking-sector assets. That share falls short of the 15 per cent that the sector’s own strategy set as its 2025 target. Yet almost all of this is what the World Bank calls the indirect route: sovereign and bank sukuk backed by generic state or balance-sheet assets, with proceeds flowing to the general budget or to ordinary lending. Project-specific sukuk, in which the toll road or hospital itself is the underlying asset, remain rare. The reasons are those set out in section IV. Türkiye’s infrastructure pipeline is overwhelmingly greenfield, built on build–operate–transfer and availability-payment PPPs. A greenfield project carries the cost-of-carry problem that makes any capital-market instrument, sukuk or bond, less attractive than bank debt drawn down as construction proceeds.

The most prominent exception confirms the pattern.

The Konya Karatay Integrated Health Campus, an 838-bed city hospital developed by YDA Group under the Ministry of Health’s PPP programme, reached financial close in late 2015 on €265 million of 18-year debt against a total investment of €350 million. The IsDB provided €67.5 million alongside the European Bank for Reconstruction and Development (EBRD), the Black Sea Trade and Development Bank, UniCredit Bank Austria and Siemens Bank, with Ziraat Bank acting as account bank and security agent. It was the IsDB’s first direct participation in a Turkish project financing and its first health PPP anywhere, and the first Turkish PPP to combine Shari’ah-compliant and conventional tranches under common terms. What deserves attention is the form the Islamic money took. It was not a sukuk. It was a multilateral loan tranche, structured as an Islamic facility and documented to sit pari passu with the conventional lenders under a common terms agreement. Islamic finance entered Turkish infrastructure through a development bank, not through the capital market, because the IsDB could absorb structuring complexity and construction risk that a certificate-holder could not. That choice reflects structural fit with the project, not any shortcoming in the standard. It is also the pattern this piece has been describing. Where the asset is not yet built, sukuk yields to Islamic project finance, and Islamic project finance depends on an anchor investor that is there for reasons other than yield.

## A Rule for Practitioners

The comparison yields a simple rule, and it is not the one the market’s vocabulary suggests. Sukuk are not the Islamic version of a bond. They are a different allocation of risk that happens to be priced against bond curves, and that allocation suits some projects and not others. It suits brownfield or near-operational infrastructure: an airport terminal already earning fees, a hospital already receiving availability payments, a portfolio of toll roads with a revenue history. Here the asset exists, the lease is real, the Gulf and participation-bank investor base is within reach, and the ownership structure adds discipline rather than friction. A sovereign with such assets and a thin conventional curve should treat sukuk as a first instrument, not a diversification exercise.

It suits far less well the greenfield project financed from a standing start. The asset does not yet exist. The istisna layer imports construction risk into a certificate designed to hold a lease. The cost of carry penalises early drawdown. And if the project falters, the sukuk’s very sincerity, the degree to which the asset transfer is real, becomes the obstacle to restructuring it. For such projects the honest answer is bank-led Islamic project finance with a multilateral anchor, with Konya as the template, followed by a sukuk refinancing once the asset is built and earning. Between these lies the market’s actual centre of gravity: asset-based sovereign and bank sukuk that fund general budgets and balance sheets, and whose relationship to any specific piece of infrastructure is indirect. That is a legitimate use, but it should be named as such. Much writing on ‘sukuk for infrastructure’ describes this indirect route while implying the direct one. The Standard 62 debate will settle where the line sits between ownership in form and ownership in substance. Whatever AAOIFI decides, the practitioner’s question remains the same, and it is asked alongside the doctrinal one, not instead of it. What is the asset? Does it exist? Who bears the risk that it does not perform? What happens on the day the sponsor cannot pay? A sukuk answers those questions differently from a bond. Choosing between them means deciding which answers the project can live with.`,
  },
  {
    slug: "sixty-five-billion-barrels-venezuela-deal",
    date: "2026-08-30",
    category: "sovereign-debt",
    lang: "en",
    author: "Kaan Zabtiyeoğulları",
    body: `On 28 August, President Trump announced what he called "the largest oil deal in world history," majority US control, through a partnership with private sector operators, of more than 86 billion barrels of Venezuela's proven reserves. The market responded with something close to indifference. Brent drifted lower, Venezuela debt barely stirred beyond its existing rally. When an ostensibly historic transaction is met with a shrug, the interesting question is not what was signed, it is what the market already knows, and what it still doubts.

## The Deal

The terms, as announced, are these. A new private company, formed with an as yet unnamed operator, takes hold of 17 fields with a stated proven potential of 65 billion barrels. The United States secures more than half the value of the vehicle, split between equity and a guaranteed at-cost off-take right, with the crude earmarked for the Strategic Reserve. Secretary of State Marco Rubio and Defense Secretary Pete Hegseth negotiated alongside interim President Delcy Rodriguez, whose government has confirmed the agreement and projects roughly 100 billion dollars of inward investment. Trump claims the arrangement more than doubles America's petroleum reserves at no cost to taxpayers.

Three of those claims deserve a sentence each. "Doubling reserves" conflates an off-take right with ownership of geology. "No cost to taxpayers" is true only until the first investment. And control of barrels still stuck underground is a legal question, not a physical one, a point returned to below. For present purposes, what matters is how capital responded.

## On Markets: Tight Market Shrugs

The muted price response is more striking than it first appears, because this is not a market awash in supply. The war with Iran has disrupted a substantial share of seaborne crude for six months, commercial stockpiles have been drawn down hard, and US retail gasoline remains above 4 dollars a gallon. Brent entered the week near 89 dollars and WTI near 83 dollars, a war premium, not a glut, and yet both benchmarks were on track to lose between four and five and a half per cent over the week even as reports of an imminent agreement circulated.

That a headline of this size could not even interrupt a tight market's drift tells you what traders decided: Venezuelan barrels are a story about the medium term, and the medium term is already crowded. OPEC+ has been unwinding voluntary cuts approaching four million barrels per day; new production continues to flow from Guyana, Brazil, Argentina and the United States, and the International Energy Agency's pre-war balances had supply exceeding demand by something like two million barrels per day. When the situation in the Strait of Hormuz normalises, those barrels will return faster than the ones from Venezuela do.

Nor do reserves translate into flow. Venezuela currently produces approximately 1.2 million barrels per day, around a third of its historical peak, from infrastructure degraded by a decade of underinvestment and sanctions. Sixty-five billion barrels underground is a geological fact; converting it into exportable output is a matter of years and capital.

## The Actual Repricing Happened in the Debt Market

If the crude market shrugged, the debt market has been doing the serious work for months. Venezuela's benchmark notes, in default since 2017, more than doubled between August 2025 and January 2026, reaching roughly 43 cents on the dollar in the days after Maduro's removal. In May, the interim government launched a formal restructuring of 150 to 170 billion dollars of sovereign and PDVSA liabilities, appointed Centerview Partners as financial adviser, and pushed the bonds to their highest levels in over a decade. The deal strengthens the restructuring thesis in one specific way: oil revenue under a sanctioned-then-reopened framework gives the sovereign something it has lacked for a decade, the capacity to pay.

However, it doesn't necessarily mean there is an obligation to pay in this order. That is where the announcement is weak; a decade of treaties and litigation will draw the map.

## The Enforceability Question

Every distressed sovereign analysis ultimately turns on three questions: who is the obligor, what is the collateral, where does the claim rank. The deal answers none of them.

Who is the counterparty? The reserves belong to the Republic under the Venezuelan constitution; the operating rights have historically sat with PDVSA and its joint ventures (JVs). A new private vehicle taking "hold" of 17 fields must derive its title from somewhere. If the guarantor is the Republic, the vehicle is exposed to the sovereign's 150 billion dollars of defaulted and disputed claims. If it is PDVSA, it inherits a company whose own bonds are in default and whose most valuable foreign asset has just been sold from under it by a Delaware court. Either way, the vehicle is carved out of an estate that other creditors already claim, and it is carved out in the middle of a restructuring whose debt sustainability analysis has not yet been presented.

What does an at-cost off-take right actually secure? An off-take is a contractual entitlement to product, not a security interest in the field. Its value therefore depends entirely on the vehicle producing, and on no prior claimant attaching the crude, the proceeds, or the export infrastructure.

Where does it rank? Nothing announced suggests the off-take has been granted priority over existing bondholder or award creditors, and it is hard to see how it could be without their consent or a comprehensive restructuring. The deal creates a new, senior-looking claim that is, in law, pari passu at best with a decade of litigants, and subordinate to any of them who reach the assets first.

## The ICSID Perspective: Legacy Awards Against a New Vehicle

The creditors most likely to reach the assets first are not bondholders but the holders of investment treaty awards, and their position deserves precise statement. Venezuela denounced the ICSID Convention on 24 January 2012, with effect from 25 July 2012.

Denunciation, however, operates prospectively. Article 72 preserves rights and obligations arising from consent given before the notice was received, and the tribunals that have considered the point, divided though they are on claims filed in the six-month window, as the Favianca award shows, agree that proceedings already on foot were untouched. The consequence is that Venezuela remains bound by a portfolio of ICSID awards it can no longer avoid, and whose enforcement regime is uniquely favourable to creditors: under Article 65, each Contracting State must treat a pecuniary ICSID award as a final judgment of its own courts, without the public policy or non-arbitrability defences available under the New York Convention.

The largest of those awards is ConocoPhillips v Venezuela: approximately 8.7 billion dollars for the 2007 expropriation of the Hamaca, Petrozuata and Corocoro projects, rendered in March 2019, upheld against annulment in January 2025, and now exceeding 11 billion dollars with interest. It has already been recognised by the US District Court for the District of Columbia under Article 54. Behind it stand Crystallex, Gold Reserve, Rusoro, OI European and others.

What makes these awards dangerous to the new vehicle is not their size but the doctrine developed to collect them. In Crystallex, the District of Delaware held, and the Third Circuit affirmed in 2019, that PDVSA is the alter ego of the Republic, so that the Republic's debts could be satisfied from PDVSA's US assets. That holding produced the court-supervised auction of PDV Holding, Citgo's parent, culminating in November 2025 in the approval of Amber Energy's $5.9 billion bid, now on appeal. Some $20 billion of attached claims compete for roughly $8 billion of proceeds on a first-come, first-served priority, which means most of the queue will walk away unpaid and go looking for the next asset.

Three implications follow for the August deal.

First, the new company's corporate separateness is precisely the feature the alter-ego doctrine exists to disregard. A vehicle majority-owned by the US government and a private operator is not obviously PDVSA's alter ego, but its title to the fields, its off-take proceeds and any US-situs receivables will be tested against a body of Delaware and DC precedent that has spent eight years piercing Venezuelan state structures. The more the vehicle looks like a rebadged PDVSA joint venture, the more exposed it is.

Second, the asymmetry of protection runs the wrong way. The legacy claimants hold ICSID awards enforceable as domestic judgments. The new investors will hold no such thing: there is no US-Venezuela bilateral investment treaty, and Venezuela is no longer an ICSID Contracting State, so any future dispute goes to contractual arbitration under the Additional Facility, ICC or UNCITRAL rules, enforced under the New York Convention and subject to its defences and to sovereign immunity litigation of the kind that took ConocoPhillips three years in Washington. An arrangement that describes itself as "control" has, on the announced facts, weaker legal armour than the creditors already circling the estate.

Third, there is a specific and unaddressed overlap risk. ConocoPhillips' award concerns Orinoco Belt heavy-oil projects; the 17 fields in the new deal are, by every description, Orinoco Belt heavy-oil projects. If any of the 17 coincides with an asset whose expropriation has already been adjudicated, the award creditor's claim to that asset's economics ceases to be theoretical.

None of this makes the arrangement worthless. It makes it contingent. The bond market's repricing reflects a bet that the Centerview-led restructuring will eventually reconcile these claims, awards, bonds, oil-for-loan facilities, and that the United States, having put its own off-take at stake, now has an interest in seeing that happen. That is a rational bet. It is not yet an enforceable one.

## A Template, Not a Contagion

The contagion channel, for once, looks quiet. Analysts see limited read-across to the broader Latin American complex, with any halo effect confined to sovereigns aligned with Washington. The more consequential spillover is conceptual. Markets now possess a live template for how a defaulted, sanctioned state gets repriced, not through an IMF programme with conditionality and creditor committees, but through a transactional, resource-backed arrangement negotiated bilaterally. Every distressed-sovereign desk will file this precedent, and the next candidate country will be priced with it in mind.

## What the Quiet Tape Teaches

Markets do not pay for headlines; they pay for cash-flow visibility and legal enforceability. Sixty-five billion barrels moved no benchmark because reserves are not revenue, and an announcement is not an enforceable claim. For anyone pricing risk in post-transition or sanctions-adjacent markets, development financiers included, the implication is uncomfortable but clarifying: political access is necessary, never sufficient. The bond mathematics, and the creditor waterfall, still govern. Whether this year's repricing survives the first dispute over the deal's terms is the question the market has, quite sensibly, declined to answer in advance.`,
  },
  {
    slug: "regulasyon-mu-inovasyon-mu-tcmb-papara-ve-ininal-kararlari",
    date: "2025-11-09",
    category: "fintech",
    lang: "tr",
    body: `## Giriş
2025 yılı, Türkiye'de finansal teknolojiler (fintech) alanında faaliyet gösteren elektronik para kuruluşları açısından bir dönüm noktası olmuştur. Türkiye Cumhuriyet Merkez Bankası ("TCMB"), art arda aldığı iki kritik kararla, Papara Elektronik Para A.Ş. ve İninal Ödeme ve Elektronik Para Hizmetleri A.Ş.'nin faaliyet izinlerini iptal etmiştir (Resmî Gazete, 31.10.2025 ve 08.11.2025). Bu gelişme, 6493 sayılı Ödeme ve Menkul Kıymet Mutabakat Sistemleri, Ödeme Hizmetleri ve Elektronik Para Kuruluşları Hakkında Kanun ("6493 sayılı Kanun") çerçevesinde Türkiye'nin elektronik para piyasasında şimdiye kadar görülmemiş ölçüde bir regülasyon sıkılaşmasına işaret etmektedir (6493 s. K. m. 16, 18, 19).
Finansal inovasyonun en dinamik alanlarından biri olan elektronik para sektörü, 2013 yılında yürürlüğe giren 6493 sayılı Kanun ile hukuki bir statü kazanmış, 2020'de yapılan düzenlemelerle birlikte bu alandaki gözetim yetkisi BDDK'dan TCMB'ye devredilmiştir (Cumhurbaşkanlığı Kararnamesi, 2020/85). Ancak son dönemde yaşanan bu iki lisans iptali, Merkez Bankası'nın yalnızca para politikası değil, aynı zamanda finansal istikrar ve tüketici güvenliği hedefleri doğrultusunda daha aktif bir denetim organı haline geldiğini göstermektedir.
Bu kararlar, hem elektronik para kuruluşlarının hukuki yükümlülüklerinin sınırlarını yeniden gündeme taşımış hem de fintech sektöründe faaliyet gösteren girişimlerin regülasyon uyumuna (compliance) dair farkındalığını artırmıştır. Bu bağlamda temel soru şudur: TCMB, hangi hukuki gerekçelere dayanarak bu kuruluşların faaliyet izinlerini iptal etmiştir ve bu kararlar, Türkiye'nin fintech ekosisteminde nasıl bir dönüşüm yaratacaktır?
Aşağıdaki analiz, bu soruya yanıt arayarak İninal ve Papara vakaları üzerinden Türk elektronik para hukukunun mevcut durumunu ve geleceğini incelemektedir.
## II. Hukuki Dayanak ve Mevzuat Çerçevesi
Türkiye'de elektronik para ve ödeme hizmetleri alanındaki faaliyetler, 6493 sayılı Kanun ile düzenlenmiştir (RG, 27.06.2013, Sayı: 28690). Bu Kanun, bir kuruluşun ödeme hizmeti sunabilmesi veya elektronik para ihraç edebilmesi için öncelikle TCMB'den faaliyet izni almasını zorunlu kılar (6493 s. K. m. 15/1).
Kanun'un 16. maddesi, faaliyet izninin hangi durumlarda iptal edilebileceğini ayrıntılı biçimde belirlemiştir. Özellikle m. 16/1-(ç) bendine göre, elektronik para kuruluşunun "yükümlülüklerini süresinde yerine getirmemesi veya mali bünyesinin zayıflaması" durumunda Merkez Bankası, faaliyet iznini iptal etme yetkisine sahiptir. Aynı maddenin (e) bendi ise, "işletme sisteminin güvenilirliğini veya hizmet sürekliliğini zedeleyecek nitelikte ciddi ihlallerin" iptal sebebi olabileceğini öngörmektedir. Dolayısıyla, TCMB'nin hem İninal hem de Papara için aldığı iptal kararlarının, Kanun'un bu iki bendine dayandırılması hukuken dikkat çekicidir.
Buna ek olarak, Kanun'un 18. ve 19. maddeleri denetim ve yaptırım mekanizmalarını düzenler. Madde 18, TCMB'nin ödeme ve elektronik para kuruluşlarının "her türlü işlem ve hesaplarını denetleme yetkisini" içerir; madde 19 ise bu denetim sonucunda tespit edilen ihlallere karşı alınacak önlemleri (faaliyetin geçici durdurulması, uyarı, lisans iptali) belirler. Bu hükümler, Merkez Bankası'nın yalnızca izin veren değil, aynı zamanda aktif gözetim ve yaptırım uygulayan bir düzenleyici otorite olduğunu göstermektedir.
2020 yılında yayımlanan 85 sayılı Cumhurbaşkanlığı Kararnamesi ile ödeme ve elektronik para kuruluşlarına ilişkin gözetim yetkisi BDDK'dan alınarak TCMB'ye devredilmiştir. Bu değişiklik, Türkiye'nin fintech piyasasında "tek elden denetim" modeline geçişini sağlamış; dolayısıyla TCMB, hem lisans veren hem lisansı geri alabilen otorite konumuna gelmiştir.
Her iki karar da, Merkez Bankası'nın "risk tabanlı denetim" yaklaşımının somut bir tezahürüdür; yani yalnızca finansal performans değil, aynı zamanda uyum süreçleri, işlem güvenliği ve kara para aklama riskleri de göz önüne alınmıştır (6493 s. K. m. 23/1; MASAK Tebliği No. 19).
## III. Olayların Kronolojisi ve Kısa Vaka Analizi
## A. İninal Vakası
Türkiye'nin elektronik para piyasasında öncü kuruluşlarından biri olan İninal, 20 Haziran 2013 tarihinde TCMB'den aldığı lisansla faaliyet göstermeye başlamıştı. Şirket, özellikle ön ödemeli kart çözümleriyle geniş bir kullanıcı kitlesine ulaşmış, perakende ödeme ekosisteminde önemli bir pay edinmişti.
Ancak 8 Kasım 2025 tarihli Resmî Gazete'de yayımlanan TCMB kararıyla, İninal'in faaliyet izni iptal edilmiştir (Resmî Gazete, 08.11.2025, Sayı: 33071). Karar metninde, iptalin hukuki dayanağı olarak 6493 sayılı Kanun'un 16. maddesinin (ç) ve (e) bentleri ile 19. maddesi gösterilmiştir.
TCMB'nin iptal kararı sonrası, şirketin kullanıcı bakiyeleriyle ilgili olarak koruma hesaplarındaki fonların güvence altında olduğu açıklanmıştır (6493 s. K. m. 20/1). Bu hüküm, kullanıcıların elektronik para kuruluşuna devrettikleri tutarların, kuruluşun kendi malvarlığından ayrı olarak saklanmasını zorunlu kılarak, bu tür idari işlemlerde tüketici mağduriyetini önlemeyi amaçlamaktadır.
## B. Papara Vakası
Papara Elektronik Para A.Ş., 21 Nisan 2016 tarihinde aldığı TCMB lisansı ile faaliyet göstermeye başlamış ve kısa sürede Türkiye'nin en bilinen dijital cüzdan platformlarından biri haline gelmiştir. Ancak 2025 yılının ilk yarısından itibaren şirket hakkında kara para aklama ve yasa dışı bahis gelirlerinin finansmanı iddialarıyla çeşitli soruşturmalar yürütülmüş, bu süreçte TMSF kayyum olarak atanmıştır (Euronews Türkiye, 27.05.2025).
Bu süreci takiben, 31 Ekim 2025 tarihli Resmî Gazete'de yayımlanan TCMB kararı ile Papara'nın da faaliyet izni iptal edilmiştir (Resmî Gazete, 31.10.2025, Sayı: 33063). Papara yönetimi, kullanıcı fonlarının koruma hesaplarında mevzuata uygun biçimde tutulduğunu ve iade sürecinin başlatıldığını duyurmuştur.
Papara vakasının önemi, yalnızca idari bir lisans iptaliyle sınırlı değildir. Bu karar, fintech sektöründe kara para aklama (AML) ve yasa dışı bahis riskleri nedeniyle alınan ilk yüksek profilli iptal kararı olarak değerlendirilmiştir.
## C. Ortak Hukuki Değerlendirme
Her iki olay, 6493 sayılı Kanun'un 16. ve 19. maddelerine dayandırılmış olup, TCMB'nin fintech alanında risk esaslı denetim politikasını kararlılıkla uyguladığını göstermektedir. Papara vakasında finansal suçlara ilişkin risklerin öne çıkması, İninal vakasında ise sistem güvenliği ve yükümlülük ihlallerinin tespit edilmesi, TCMB'nin aynı yasal dayanakları farklı içeriklerle kullanabildiğini göstermektedir.
Sonuç olarak, İninal ve Papara vakaları, Türkiye'de elektronik para hukukunun artık yalnızca inovasyon odaklı değil, denetim ve uyum merkezli bir döneme girdiğini ortaya koymuştur.
## IV. Hukuki ve Ekonomik Etkilerin Analizi
## A. Kullanıcı Hakları ve Fon Güvenliği
Elektronik para kuruluşlarının faaliyet izinlerinin iptali, ilk etapta kullanıcı fonlarının güvenliği açısından endişe yaratmaktadır. Ancak 6493 sayılı Kanun'un 20. maddesi, elektronik para kuruluşlarının müşteri varlıklarını koruma hesaplarında, kendi malvarlıklarından ayrı tutmasını zorunlu kılar. Bu hesaplar, kuruluşun iflası veya faaliyet izninin iptali hâlinde dahi alacaklıların haczine veya tasfiyeye konu edilemez (6493 s. K. m. 20/3). Ayrıca 23. madde, faaliyetlerin durdurulması veya iptali hâlinde kullanıcı fonlarının "en kısa sürede iade edilmesini" zorunlu kılar.
Dolayısıyla, hukuken bu tür bir iptal, kullanıcı açısından malvarlığı kaybı riski değil, yalnızca erişim gecikmesi riski doğurur. Bu yönüyle Türk hukuk sistemi, Avrupa Birliği'nin Elektronik Para Direktifi (2009/110/EC) ile paralel bir koruma mekanizması benimsemiştir.
## B. Fintech Ekosistemine Etkiler
Papara ve İninal gibi iki büyük oyuncunun lisans iptali, Türkiye'nin elektronik para sektöründe regülasyon kaynaklı bir şok etkisi yaratmıştır. Bu iki kuruluş, 2024 sonu itibarıyla toplam pazarın yaklaşık %70'ine yakın bir kullanıcı tabanına sahipti (Deloitte Fintech Raporu, 2024). Bu nedenle, iptaller kısa vadede kullanıcı güveninde azalma ve dijital ödeme sistemlerinde geçici bir belirsizlik doğurmuştur.
Öte yandan, bu gelişmelerin yatırımcı güveni üzerinde kısa vadeli olumsuz etkiler doğurması kaçınılmazdır. Özellikle yabancı yatırımcılar açısından, fintech piyasasında öngörülebilirlik ("regulatory predictability") kavramı büyük önem taşımaktadır. Ancak uzun vadede, düzenleyici disiplinin artması, sektörün kurumsal güvenilirliğini ve uluslararası itibarını güçlendirecektir.
## C. Hukuki Yönetişim ve Regülasyon Yaklaşımı
TCMB'nin Papara ve İninal kararları, Türkiye'de fintech hukukunun artık "reaktif denetim"den "proaktif yönetişim" modeline geçtiğini göstermektedir. Bu tür kararlar, fintech şirketleri açısından "idari yaptırımın en ağır şekli" olarak kabul edilmektedir; zira faaliyet izni iptali, hem ticari faaliyeti durdurur hem de marka itibarını kalıcı biçimde zedeler (Danıştay 13. Daire E. 2019/2173, K. 2021/1456).
Hukuki açıdan, bu kararların yargısal denetime tabi olduğu da unutulmamalıdır. 2577 sayılı İdari Yargılama Usulü Kanunu'nun 27. maddesi, idari işlemlere karşı iptal davası açılabileceğini ve gerekli hâllerde yürütmenin durdurulması talep edilebileceğini düzenler.
## D. Ekonomik Dengeler ve Piyasa Etkileri
Ekonomik açıdan bakıldığında, bu kararların kısa vadede ödeme sistemleri piyasasında rekabet azalmasına yol açması beklenmektedir. Ancak uzun vadede, TCMB'nin uyguladığı sıkı denetim politikaları, piyasaya giriş bariyerlerini yükselterek daha sürdürülebilir bir finansal ekosistem oluşturacaktır. Böylelikle Türkiye'nin fintech piyasası orta vadede "yüksek giriş maliyetli ama düşük sistemik riskli" bir modele evrilecektir.
## V. Elektronik Para Kuruluşları İçin Hukuki Dersler
Papara ve İninal vakaları, 6493 sayılı Kanun'un yalnızca teorik bir çerçeve değil, fiilen uygulanan bir denetim ve yaptırım sistemi olduğunu ortaya koymuştur. Bu nedenle elektronik para kuruluşlarının, faaliyet izinlerini koruyabilmek için çok katmanlı bir uyum (compliance) sistemi benimsemeleri hukuken zorunludur.
- Uyum yönetimi: düzenli uyum raporları, AML/KYC prosedürleri ve risk değerlendirme belgeleri; 5549 sayılı Kanun kapsamındaki "müşterini tanı" yükümlülüğü ve MASAK Tebliği No. 19 uyarınca şüpheli işlem bildirimleri.
- İç kontrol ve denetim: yıllık iç denetim raporu, bağımsız dış denetim, denetim bulgularına ilişkin aksiyon planları ve kayıtların en az 10 yıl saklanması (6493 s. K. m. 23/3).
- Veri güvenliği: KVKK'ya uygun açık rıza metinleri, veri işleme envanteri, siber güvenlik olay yönetim planı ve veri ihlali bildirimi yükümlülükleri (KVKK m. 12/5).
- Avukatlar için: lisans koruma stratejisi, iç denetim planı, MASAK ve KVKK yükümlülüklerinin entegrasyonu ve idari dava yolları (İYUK m. 27–28) konusunda yönlendirme.
Sonuç olarak, Papara ve İninal kararları, elektronik para sektöründe faaliyet gösteren tüm şirketler için uyumun artık rekabet avantajı değil, varlık şartı hâline geldiğini ortaya koymuştur.
## VI. Değerlendirme ve Reform Önerileri
- Denetim sürecinde şeffaflık ve kademeli yaptırım ilkesi: 6493 sayılı Kanun'un 19. maddesine "kademeli yaptırım" mekanizmasının açıkça eklenmesi; önce uyarı, ardından geçici askıya alma veya faaliyet sınırlandırması. Benzer bir model PSD2 (EU) 2015/2366 kapsamında uygulanmaktadır.
- Regülasyon–inovasyon dengesi: Birleşik Krallık'taki FCA "regulatory sandbox" modeline benzer şekilde TCMB bünyesinde bir Fintech Rehberlik Ofisi ve ön görüşme (pre-approval consultation) mekanizması.
- Denetim kurumları arasında eşgüdüm: TCMB, MASAK ve KVKK arasında ortak bir protokol ile "Fintech Denetim Koordinasyon Kurulu" kurulması; mükerrer yaptırım yasağı (ne bis in idem) açısından hukuki belirlilik.
- Yatırımcı koruması: lisansı iptal edilen kuruluşun fon yönetimi ve iade süreci hakkında TCMB'nin kamuoyuna düzenli bilgilendirme yapması.
- Akademik ve mesleki eğitim: Türkiye Barolar Birliği ve TCMB işbirliğiyle "Fintech Hukuku Sertifika Programı" gibi mesleki eğitimler.
## VII. Sonuç
2025 yılında Papara ve İninal hakkında alınan faaliyet izni iptali kararları, Türk fintech hukukunun tarihinde önemli bir dönüm noktasını temsil etmektedir. Bu kararlar, 6493 sayılı Kanun'un 16. ve 19. maddelerinin uygulama gücünü ilk kez bu denli somut biçimde göstermiştir.
Türkiye, finansal teknolojiler alanında "hızlı büyüme – gevşek denetim" modelinden çıkmış; bunun yerine "inovasyon – güvenlik dengesi"ne dayalı, kurumsallaşmış bir düzenleyici rejime geçiş yapmıştır. Bununla birlikte, hukuki öngörülebilirlik ve ölçülülük ilkeleri bakımından sistemin bazı revizyonlara ihtiyaç duyduğu da açıktır.
Sonuç olarak, Papara ve İninal kararları bir "yasaklama" değil, bir "uyarı" niteliği taşımaktadır. Gelecekteki hedef, hukukla inovasyonu dengeleyen, rekabeti teşvik eden, ama kamu güvenliğini koruyan bir fintech ekosistemi kurmaktır; bu da ancak şeffaf, ölçülü ve öngörülebilir bir regülasyon kültürüyle mümkündür.
## Kaynakça
- 6493 sayılı Kanun, RG 27.06.2013, Sayı: 28690; Resmî Gazete 31.10.2025 (Sayı: 33063) ve 08.11.2025 (Sayı: 33071).
- Directive (EU) 2015/2366 (PSD2); Directive 2009/110/EC; Directive 2014/49/EU.
- Danıştay 13. Daire, E. 2018/2345, K. 2020/1212; E. 2019/2173, K. 2021/1456; E. 2020/1398, K. 2022/903.
- Deloitte Türkiye, Fintech Türkiye 2024 Raporu; Fintech İstanbul, Türkiye Fintech Ekosistemi 2025; IMF Fintech Note (2022); OECD Fintech Regulation and Supervision Framework (2023); World Bank Fintech Policy Paper (2023).
- FATF Recommendations (2021); FCA Regulatory Sandbox Report (2023); BaFin Akademie (2022).
- MASAK Genel Tebliği No. 19; 5549 sayılı Kanun; 6698 sayılı KVKK; 2577 sayılı İYUK.
- Aksoy, B. (2023), Bankacılık Hukuku Dergisi 37; Erdem, E. (2024), İstanbul Hukuk Mecmuası 79(2); Kızılot, Ş. (2020), Finansal Teknolojiler ve Hukuki Düzenleme; Yılmaz, S. (2023), Türkiye'de Elektronik Para Kuruluşlarının Hukuki Statüsü.`
  },
  {
    slug: "paparayi-idare-hukuku-yedi",
    date: "2025-11-02",
    category: "fintech",
    lang: "tr",
    source: "www.webrazzi.com",
    body: `## I. Giriş
31 Ekim 2025'te Resmî Gazete'de yayımlanan kararla Türkiye Cumhuriyet Merkez Bankası (TCMB), Papara Elektronik Para A.Ş.'nin faaliyet iznini iptal etti. Bu karar, sadece bir fintech şirketinin lisansının kaldırılması değil; idare hukukunun temel tartışmalarından birini yeniden alevlendirdi: İdare, bir kuruluşun faaliyet iznini iptal etmeden önce mutlaka denetim yapmak zorunda mı, yoksa bu yalnızca takdir yetkisinin bir parçası mı?
Bu soru Papara'yla sınırlı değil. Elektronik para ve ödeme hizmetleri sektörü, devletin gözetimiyle özel girişimin dinamizmi arasındaki hassas çizgide ilerliyor. Piyasayı korumak ve kara para akışını önlemek elbette kamusal bir görev; ancak denetim süreci işletilmeden verilen bir iptal kararı, piyasadaki öngörülebilirliği zedeleyebileceği gibi, idari yaptırımlarda orantılılık ilkesine de gölge düşürebilir.
Peki TCMB'nin yetkileri ne kadar geniş? 6493 sayılı Kanun ve Danıştay içtihatları bu konuda ne söylüyor? Avrupa Birliği'nde, benzer durumlarda düzenleyici kurumlar nasıl hareket ediyor? Bu soruların yanıtlarını birlikte arayalım ve Papara kararı üzerinden, "denetim mi, iptal mi önce gelir?" tartışmasına biraz yakından bakalım.
## II. Hukuki Çerçeve: 6493 Sayılı Kanun ve Denetim Zorunluluğu
Elektronik para ve ödeme hizmetleri alanındaki kuruluşlar, Türkiye'de 6493 sayılı Kanun ile düzenlenmiştir. Kanun, finansal sistemin güvenliğini sağlamak ve kullanıcıların haklarını korumak amacıyla TCMB'ye hem lisans verme hem de denetim ve yaptırım uygulama yetkisi tanır. Ancak bu yetki, sınırsız bir idari takdir olarak yorumlanamaz.
> "Merkez Bankası, bu Kanun kapsamındaki kuruluşların faaliyetlerini denetler. Denetim sonucunda faaliyetlerin Kanuna aykırı olduğunun tespiti hâlinde, bu aykırılığın giderilmesi için kuruluşlara uygun bir süre verilir. Aykırılığın bu süre içinde giderilmemesi hâlinde faaliyet izni iptal edilir." (6493 sayılı Kanun, m. 19/1)
Bu hüküm, idari sürecin kademeli işlemesini öngörür: denetim, süre verme ve sonrasında iptal. Dolayısıyla Merkez Bankası, doğrudan iptal kararı verdiğinde idari işlem "usulden sakat" hâle gelebilir. Nitekim, idare hukukunda usule uyulmaması, işlemin hukuka uygunluk karinesini ortadan kaldırır (Gözler, İdare Hukuku, 2020, s. 415).
Benzer biçimde, "Ödeme Hizmetleri ve Elektronik Para Kuruluşları Hakkında Yönetmelik" de aynı anlayışı sürdürür. Yönetmeliğin 51. maddesi, TCMB'nin kuruluşları yerinde veya uzaktan denetleyebileceğini, tespit edilen eksikliklerin giderilmesi için süre vereceğini, ancak bu sürede düzeltme yapılmazsa yaptırım uygulanabileceğini belirtir.
Bu yaklaşım, iptalin bir "ilk adım" değil, ultima ratio – yani "son çare" – olduğunu gösterir. Bir kuruluşun lisansının aniden kaldırılması, yüz binlerce kullanıcının fonlarını etkileyebilir ve piyasadaki güven duygusunu zedeleyebilir (Kaya, "Elektronik Para Kuruluşlarının Hukuki Niteliği", Banka ve Finans Hukuku Dergisi, 2022, s. 64).
Danıştay'ın yerleşik içtihadına göre, idare önce tespit, sonra yaptırım sıralamasını izlemeden işlem tesis ettiğinde, karar orantılılık ve ölçülülük ilkelerine aykırı sayılır (Danıştay 13. D., E. 2016/4387, K. 2018/1212). Kısacası, "önce denetim, sonra yaptırım" ilkesi yalnızca teknik bir prosedür değil; idarenin gücünü ölçülü ve öngörülebilir biçimde kullanmasını zorunlu kılan anayasal bir yükümlülük olarak karşımıza çıkar.
## III. İdare Hukuku İlkeleri Çerçevesinde Denetim Zorunluluğu
Faaliyet izninin iptali gibi ağır sonuçlar doğuran işlemler, yalnızca özel bir kanun maddesine değil, aynı zamanda idare hukukunun genel ilkelerine dayanır. Çünkü idarenin tüm işlemleri, Anayasa'nın "hukuk devleti" ilkesine bağlıdır (Anayasa m. 2). Bu ilke, idarenin kararlarını keyfî biçimde değil, ölçülü, kademeli ve öngörülebilir biçimde almasını gerektirir. Bir kamu otoritesi, elindeki en sert aracı kullanmadan önce, daha hafif müdahale yollarını denemek zorundadır. Bu anlayış, hukuk literatüründe orantılılık ilkesi olarak adlandırılır.
> "İdare, amacı kamu yararı olsa dahi, daha hafif önlemlerle aynı sonucu sağlayabilecekse ağır yaptırımlara başvuramaz." (Danıştay 13. D., E. 2016/4387, K. 2018/1212)
> "İdari işlemin tesisinden önce ilgilisine savunma hakkı tanınmaması, işlemin usul yönünden hukuka aykırılığı sonucunu doğurur." (Danıştay 10. D., E. 2019/2641, K. 2021/2175)
Bu iki karar birlikte okunduğunda ortaya çıkan sonuç nettir: İdare, denetim yapmadan iptal kararı verirse hem orantılılık hem de savunma hakkı ilkelerini ihlal eder. Kademelilik ilkesi de bu çerçevenin tamamlayıcı unsurudur: "İdari yaptırımların kademeli olması, hukuk devletinin öngörülebilirlik yönünün bir gereğidir." (Giritli/Bilgen/Akgüner, İdare Hukuku, 2021, s. 290)
Sonuçta, orantılılık, savunma hakkı ve kademelilik ilkeleri birlikte düşünüldüğünde, denetim yapılmadan verilen iptal kararları yalnızca bireysel işlem hatası değil; hukuk devleti anlayışına zarar veren sistematik bir risk oluşturur.
## IV. Mukayeseli Perspektif: AB Ödeme Hizmetleri Direktifi (PSD2)
Avrupa Birliği'nde elektronik para ve ödeme hizmetleri sektörü, Payment Services Directive 2 (PSD2) – 2015/2366/EU ile çerçevelenmiştir. PSD2, yalnızca rekabeti artırmayı değil, aynı zamanda düzenleyici denetimin orantılı ve öngörülebilir şekilde uygulanmasını hedefler. AB düzenleyicileri, "supervision before sanction" (yaptırımdan önce denetim) anlayışını açıkça benimser. PSD2'nin 23. maddesi, denetim sürecinde tespit edilen ihlallerin "öncelikle düzeltici tedbirlerle giderilmesi gerektiğini" belirtir.
Örneğin Almanya'da BaFin, bir elektronik para kuruluşunun AML süreçlerinde eksiklik bulduğunda doğrudan iptal etmez; önce "improvement order" (iyileştirme emri) verir, daha sonra uygunsuzluk devam ederse lisansı askıya alır (BaFin Annual Report, 2022, s. 91). Fransa'da da ACPR, doğrudan iptal yerine idari gözetim planı uygular.
Türk hukukundaki 6493 sayılı Kanun'un lafzı aslında bu yaklaşımla uyumludur; fakat uygulamada "denetim sürecinin aktif işletilmemesi", sistemin AB standardındaki koruyucu rolünü zayıflatmaktadır.
## V. Papara Kararına Uygulama ve Değerlendirme
Kamuoyuna yansıyan bilgiler ışığında TCMB'nin Papara hakkında önceden bir denetim süreci işletip işletmediği belirsizdir. Eğer gerçekten doğrudan iptal yoluna gidilmişse, bu durum 6493 sayılı Kanun'un 19. maddesiyle öngörülen "önce denetim, sonra iptal" sırasına açıkça aykırıdır.
Elbette Merkez Bankası'nın amacı, piyasayı korumak ve kara para akışını engellemektir; ancak bu hedef, usul güvencelerini ortadan kaldırmaz. Papara gibi yüz binlerce kullanıcıya hizmet veren bir kuruluşun lisansının ani iptali, piyasa öngörülebilirliğini zedeleyebileceği gibi, finansal ekosistemdeki güven zincirini de sarsar. AB örneklerinde olduğu gibi, önce düzeltici denetim, sonra yaptırım modeli uygulansaydı, hem kamu yararı hem hukuki öngörülebilirlik dengelenebilirdi.
## VI. Sonuç
Papara kararı, Türkiye'de finansal teknolojilerin hızla büyüdüğü bir dönemde, idarenin denetim ve yaptırım dengesini yeniden düşünmek için önemli bir uyarı niteliği taşıyor. 6493 sayılı Kanun'un açık lafzı, Danıştay içtihatlarının yönü ve Avrupa Birliği'nin PSD2 yaklaşımı birlikte değerlendirildiğinde, tablo net: Denetim yapılmadan verilen bir iptal kararı, hem kanuna hem hukuk devleti ilkesine aykırıdır.
İdarenin görevi yalnızca piyasayı korumak değil, aynı zamanda öngörülebilir ve ölçülü bir hukuk düzeni yaratmaktır. Bu nedenle, TCMB'nin ve benzeri otoritelerin gelecekte "önce denetim, sonra yaptırım" ilkesini kurumsal bir refleks hâline getirmesi, hem piyasa istikrarı hem de hukuk devleti açısından en doğru yol olacaktır.
## Kaynakça
- ACPR, Enforcement Policy Framework, Paris, 2021.
- Avrupa Komisyonu, Guidelines on the Security of Internet Payments under PSD2, Brussels, 2018; Directive (EU) 2015/2366 (PSD2).
- BaFin, Annual Report 2022, Bonn, 2023.
- Danıştay 10. Daire, E. 2019/2641, K. 2021/2175; Danıştay 13. Daire, E. 2016/4387, K. 2018/1212.
- Giritli, İ. / Bilgen, P. / Akgüner, T., İdare Hukuku, 11. Baskı, Der Yayınları, 2021.
- Gözler, K., İdare Hukuku, Cilt I, Ekin Yayınevi, 2020.
- Kaya, C., "Elektronik Para Kuruluşlarının Hukuki Niteliği", Banka ve Finans Hukuku Dergisi, 8(2), 2022, s. 61–75.
- Ödeme Hizmetleri ve Elektronik Para Kuruluşları Hakkında Yönetmelik, RG 1 Aralık 2021, Sayı: 31676.
- TCMB Kararı, RG 31 Ekim 2025, Sayı: 33063; 6493 sayılı Kanun, RG 27 Haziran 2013, Sayı: 28690.`
  },
  {
    slug: "papara-karari-fintech-regulasyonunun-yeni-esigi",
    date: "2025-11-01",
    category: "fintech",
    lang: "tr",
    source: "www.aa.com.tr",
    body: `## 1. Kararın Arka Planı
Türkiye Cumhuriyet Merkez Bankası (TCMB), 31 Ekim 2025 tarihli ve 33063 sayılı Resmî Gazete'de yayımlanan tebliğ ile Papara Elektronik Para A.Ş.'nin elektronik para ihraç etme ve ödeme hizmeti faaliyet izinlerini iptal etti.
Karar, 6493 sayılı Ödeme ve Menkul Kıymet Mutabakat Sistemleri, Ödeme Hizmetleri ve Elektronik Para Kuruluşları Hakkında Kanun'un 15, 16, 18 ve 19. maddeleri uyarınca alınmıştır. Bu maddeler, elektronik para kuruluşlarının:
- asgarî sermaye yeterliliğini,
- uyum programlarını,
- risk yönetimi ve iç denetim sistemlerini,
- ve faaliyet izinlerinin iptal şartlarını düzenlemektedir.
TCMB'nin gerekçesi henüz kamuya detaylı biçimde açıklanmamış olmakla birlikte, kararın kanun hükümlerine aykırılıklar ve sistematik uyumsuzluk tespitleri üzerine verildiği belirtilmiştir.
## 2. Elektronik Para Kuruluşlarının Hukukî Statüsü
Papara, 2016 yılında TCMB'den elektronik para kuruluşu lisansı almış ve 6493 sayılı Kanun çerçevesinde faaliyet göstermekteydi. Bu Kanun, ödeme ve elektronik para kuruluşlarının finansal sistemin bütünlüğünü koruması amacıyla oldukça katı düzenlemeler içerir:
> Madde 18 – (1) Kuruluşun Kanun veya ilgili düzenlemelerde öngörülen yükümlülüklere aykırı davrandığının tespit edilmesi hâlinde Merkez Bankası, faaliyet iznini iptal edebilir.
Bu hüküm, idarenin geniş takdir yetkisini tanır; dolayısıyla iptal kararı izin alma sürecinde olduğu kadar idari denetim sürecinde de güçlü bir yaptırım aracıdır.
## 3. Kararın Fintek Ekosistemi Üzerindeki Olası Etkileri
Papara, Türkiye'de 20 milyondan fazla kullanıcıya sahip bir elektronik para platformuydu. İznin iptali, fintech piyasasında lisanslı ödeme kuruluşları arasındaki rekabet dengesini ve kullanıcı güvenini doğrudan etkileyebilir.
Kısa vadede beklenen etkiler şunlar olabilir: kullanıcıların bakiyelerinin TCMB gözetiminde başka bir kuruluşa devri veya iadesi, ödeme hizmetleri altyapısında geçici yavaşlama, yurt dışı yatırımcıların regülasyon riskini yeniden değerlendirmesi, diğer fintech firmalarının uyum süreçlerini sıkılaştırması.
Uzun vadede ise bu karar, Türkiye'de elektronik para ve ödeme hizmetleri sektörünün denetim yoğunluğunu artıran bir emsal teşkil edecektir.
## 4. Hukukî Değerlendirme
## a) İdari Takdirin Sınırları
TCMB'nin yetkisi 6493 sayılı Kanun'un 18. maddesine dayanır. Ancak idarenin iptal yetkisi, orantılılık ilkesi ve ölçülülük denetimine tabidir. Eğer ihlaller giderilebilir nitelikte ise, doğrudan izin iptali yerine faaliyet geçici durdurması veya düzeltme süresi verilmesi beklenirdi. Dolayısıyla bu kararın idari yargı denetimine konu olması muhtemeldir.
## b) Finansal İstikrar ve Kamu Yararı Dengesi
TCMB, elektronik para kuruluşlarının kara para aklama, yasa dışı bahis ve müşteri varlıklarının kötüye kullanılması gibi risklere açık olduğunu defalarca vurgulamıştır. Bu bağlamda karar, finansal istikrar ve kamu güvenliği açısından gerekçelendirilebilir. Ancak yatırımcı güveninin korunması için gerekçenin şeffaf biçimde açıklanması büyük önem taşır.
## 5. Sektörel Reform Gerekliliği
Bu olay, 6493 sayılı Kanun'un güncellenmesi gereğini yeniden gündeme getirdi. Mevzuat hâlen Avrupa Birliği'nin PSD2 (Payment Services Directive 2) standardının gerisindedir. Yeni dönemde şu alanlarda reform ihtiyacı belirgindir: dijital kimlik ve açık bankacılık entegrasyonu, tüzel kişi müşteri koruması, yedekleme ve operasyonel risk yönetimi, sektörel lisanslama rejiminin saydamlaştırılması.
## 6. Sonuç: Fintech Güveni, Hukukla İnşa Edilir
Papara kararı, fintech sektörüne güçlü bir mesaj veriyor: Türkiye'de elektronik para ve ödeme hizmetleri alanı, artık "startup enerjisiyle değil, hukukî disiplinle" yönetilecek. Bu kararın ardında bir yaptırım değil, dijital finansın kurumsallaşma ihtiyacı vardır.
Yatırımcılar, kullanıcılar ve girişimler için bu süreç yalnızca bir kriz değil, daha güvenli ve sürdürülebilir bir fintech ekosistemi inşa etme fırsatıdır.
## Kaynakça
- 6493 Sayılı Kanun, RG 27.06.2013/28690.
- Türkiye Cumhuriyet Merkez Bankası, Resmî Gazete, 31.10.2025, Sayı: 33063; TCMB Basın Açıklamaları (2025).
- OECD (2024), Digital Finance and Regulation: Global Perspectives.
- Avrupa Komisyonu, PSD2 Directive (EU 2015/2366).`
  },
  {
    slug: "yatirim-anlasmalari-devlet-egemenligini-sinirliyor-mu",
    date: "2025-10-31",
    category: "yatirim",
    lang: "tr",
    body: `## 1. Giriş
Uluslararası yatırım hukuku (International Investment Law – IIL), küresel ekonomik düzenin görünürde en teknik ama en tartışmalı alanlarından biridir. Bu hukuk rejimi, yabancı yatırımcıların yatırımlarını korumayı amaçlayan ikili yatırım anlaşmaları (Bilateral Investment Treaties – BITs) ve tahkim mekanizmaları aracılığıyla devlet–yatırımcı ilişkisini düzenler.
Ancak son otuz yılda, bu koruma rejiminin devlet egemenliği üzerinde önemli sınırlamalar doğurduğu yönünde güçlü bir akademik ve politik tartışma ortaya çıkmıştır. Bu yazı, yatırım anlaşmalarının egemenlik üzerindeki etkisini normatif bir bakış açısıyla ele almakta; devletlerin kamu yararına düzenleme yapma yetkisi ile yatırımcı koruma standartları arasındaki dengeyi sorgulamaktadır.
## 2. Yatırım Hukukunun Egemenlik Karşısındaki Teorik Çerçevesi
Yatırım hukuku, klasik anlamda uluslararası kamu hukukunun bir uzantısı değil, yatırımcı haklarını bireysel düzeyde koruyan özel hukuk benzeri bir yapı olarak gelişmiştir (Sornarajah, The International Law on Foreign Investment, 2021, s. 27). Bu nedenle devletlerin "egemen düzenleme yetkisi" (regulatory sovereignty) ile yatırımcının "meşru beklentileri" (legitimate expectations) arasında sürekli bir gerilim mevcuttur.
Van Harten, bu durumu "yargısal egemenlik transferi" (judicial transfer of sovereignty) olarak nitelendirir; zira yatırım tahkiminde devletin düzenleyici eylemleri artık kendi yargı organları yerine uluslararası tahkim heyetlerince denetlenmektedir (Van Harten, Investment Treaty Arbitration and Public Law, 2007, s. 45–49).
## 3. Devletin Düzenleme Yetkisi ile Yatırımcı Koruması Arasındaki Çatışma
BIT'ler tipik olarak, yatırımcıya "adil ve hakkaniyete uygun muamele" (Fair and Equitable Treatment – FET), "dolaylı kamulaştırmaya karşı koruma" ve "ulusal muamele" güvenceleri sağlar. Bununla birlikte, bu standartların sınırları belirsizdir.
Örneğin, Tecmed v. Mexico (ICSID Case No. ARB(AF)/00/2, 2003) kararında FET, yatırımcının "meşru beklentilerinin" korunması olarak yorumlanmış; bu da devletin kamu politikasını değiştirme serbestisini fiilen sınırlamıştır. Benzer biçimde, CMS v. Argentina (2005) davasında, ekonomik kriz döneminde alınan önlemlerin BIT yükümlülüklerini ihlal ettiği sonucuna varılmış; Arjantin'in "zorunluluk hâli" (necessity defence) savunması reddedilmiştir.
Bu kararlar, devletlerin ekonomik, çevresel ve sosyal kriz anlarında dahi kamu yararına düzenleme yapma alanının tahkim tarafından daraltıldığını göstermektedir (Tienhaara, The Expropriation of Environmental Governance, 2009, s. 102–107).
## 4. Egemenliğin "Yargısal Uluslararasılaşması"
Yatırım tahkimi, uluslararası hukukun klasik devlet-merkezli yapısından sapmıştır. Bu sistem, yatırımcılara doğrudan dava açma yetkisi vererek (ICSID Convention, Art. 25), devlet–yatırımcı asimetrisi yaratmıştır. Schill, bu dönüşümü "anayasal karakterde küresel bir yatırım yönetimi" olarak tanımlar (Schill, The Multilateralization of International Investment Law, 2009, s. 49–53).
Ancak bu anayasal yapı, demokratik hesap verebilirliğin dışında işlediği için eleştirilmektedir. Zira devletin egemenliğinin asli unsurlarından biri olan yargılama yetkisi, uluslararası özel hakem heyetlerine devredilmiş durumdadır (Sornarajah, 2021, s. 312).
## 5. Kamusal Politika Alanlarının Sınırlanması: "Regulatory Chill" Etkisi
Tienhaara'nın geliştirdiği "regulatory chill" teorisi, devletlerin yatırımcılar tarafından dava edilme korkusuyla kamu politikası üretmekten kaçınabileceğini ileri sürer (Tienhaara, 2009, s. 112). Bu durum, özellikle çevre, sağlık ve enerji sektörlerinde belirgindir.
Örneğin Philip Morris v. Uruguay (ICSID Case No. ARB/10/7, 2016) davasında Uruguay, kamu sağlığı politikası kapsamında tütün ürünlerine yönelik katı etiketleme kuralları getirmiş, ancak yatırımcı bu önlemlerin BIT ihlali olduğunu iddia etmiştir. Her ne kadar Uruguay bu davayı kazanmış olsa da, süreç devlet için maliyetli olmuş ve diğer devletler açısından politik caydırıcılık (chilling effect) yaratmıştır.
## 6. Devlet Egemenliğini Yeniden Tanımlamak: Kamu Hukuku Perspektifi
Son yıllarda literatürde devlet egemenliğini yatırım koruması ile "kamu hukuku ilkeleri" arasında uzlaştırma yönünde bir eğilim vardır. Schill ve Djanic (2018), yatırım hukukunun artık "özel hukuk benzeri" olmaktan çıkarak küresel idare hukuku mantığıyla yeniden yapılandırılması gerektiğini savunur. Bu yaklaşıma göre egemenlik, mutlak bir kavram değil; yatırım rejimiyle "karşılıklı sınırlanmış" bir yetkidir. Yani devletin düzenleme hakkı, yatırımcının meşru beklentileriyle dengelenmelidir (Schill & Djanic, Journal of World Investment & Trade, 2018, s. 112–118).
## 7. Sonuç: Egemenlikten Paylaşıma
Yatırım anlaşmaları, klasik anlamda egemenliği tamamen ortadan kaldırmaz; ancak onu "uluslararası düzeyde paylaşılan bir yetki" hâline getirir. Devletin hukuk yaratma ve uygulama fonksiyonları, artık yalnızca ulusal parlamentoların değil, uluslararası tahkim heyetlerinin ve yatırımcıların etkileşiminde şekillenmektedir. Bu dönüşüm, Westphalia tipi egemenlik anlayışının ötesine geçerek, küresel ekonomik yönetişimin yeni bir boyutuna işaret eder.
Bu nedenle gelecekteki reform tartışmaları — özellikle UNCITRAL Working Group III çerçevesinde — devletin düzenleme hakkını açık biçimde tanımlayan hükümlerle (örn. "Right to Regulate" maddeleri) desteklenmedikçe, egemenliğin uluslararası yatırım hukukunda fiilen zayıflaması kaçınılmaz görünmektedir.
## Kaynakça
- Dolzer, R. & Schreuer, C. (2012). Principles of International Investment Law. Oxford University Press.
- Sornarajah, M. (2021). The International Law on Foreign Investment. 6th ed., Cambridge University Press.
- Schill, S. (2009). The Multilateralization of International Investment Law. Cambridge University Press.
- Schill, S. & Djanic, D. (2018). "International Investment Law and Public Law," Journal of World Investment & Trade, 19(1), 108–128.
- Tienhaara, K. (2009). The Expropriation of Environmental Governance. Cambridge University Press.
- Van Harten, G. (2007). Investment Treaty Arbitration and Public Law. Oxford University Press.
- Tecmed v. Mexico, ICSID Case No. ARB(AF)/00/2 (2003); CMS Gas Transmission Company v. Argentina, ICSID Case No. ARB/01/8 (2005); Philip Morris Brands Sàrl v. Uruguay, ICSID Case No. ARB/10/7 (2016).
- ICSID Convention, 1965 (Art. 25).`
  }
];

/* Aynı konunun iki dilde ayrı yazılmış sürümleri listelerde tekrar etmesin:
   hideIn içindeki site dillerinde yazı listelenmez, doğrudan bağlantısı çalışmaya devam eder.
   versions: { dil: slug } aynı konunun o dilde yazılmış sürümünü gösterir; arama motorlarına hreflang ile bildirilir (src/seo.js). */
export const postsFor = (lang) => posts.filter((p) => !(p.hideIn || []).includes(lang));

/** Kalıcı rehberler: guide: true işaretli yazılar. Rehberler sayfası (/tr/guides) bunları kategoriye göre gruplar. */
export const guidesFor = (lang) => postsFor(lang).filter((p) => p.guide);

/** Gövdedeki [metin](blog:slug) ve [metin](https://...) bağlantılarını düz metne indirir (SEO sayımı, SSS şeması). */
export const LINK_RE = /\[([^\]]+)\]\((blog:[a-z0-9-]+|https?:\/\/[^)\s]+)\)/g;
export const stripLinks = (s) => String(s).replace(LINK_RE, "$1");

/** İlgili yazılar: önce elle seçilenler (related), sonra aynı kategori ve aynı dil, en yeniden eskiye. */
export const relatedFor = (post, lang, n = 3) => {
  const versions = Object.values(post.versions || {});
  const pool = postsFor(lang).filter((p) => p.slug !== post.slug && !versions.includes(p.slug));
  const picked = (post.related || []).map((slug) => pool.find((p) => p.slug === slug)).filter(Boolean);
  const rest = pool
    .filter((p) => !picked.includes(p))
    .map((p, i) => ({ p, i, score: (p.category === post.category ? 2 : 0) + (p.lang === post.lang ? 1 : 0) }))
    .sort((a, b) => b.score - a.score || (a.p.date === b.p.date ? a.i - b.i : a.p.date < b.p.date ? 1 : -1))
    .map((x) => x.p);
  return [...picked, ...rest].slice(0, n);
};
