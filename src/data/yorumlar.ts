// Google'dan alınmış gerçek çift yorumları (elle seçildi).
// Yeni yorum eklemek için listeye yeni bir öğe eklemeniz yeterli.

export interface Yorum {
  ad: string;
  sube?: 'Eryaman Şubesi' | 'Batıkent Şubesi';
  metin: string;
}

const yorumlar: Yorum[] = [
  {
    ad: 'Tuba Alphan',
    sube: 'Batıkent Şubesi',
    metin: `Düğün sürecinin en başından sonuna kadar bizimle ilgilenen Müdür Yaren Hanım'a ne kadar teşekkür etsek az. Her konuda son derece ilgili, samimi ve çözüm odaklıydı. Aklımıza takılan en küçük detayı bile hızlıca çözüme kavuşturdu ve sayesinde tüm süreci hiçbir şeyi düşünmek zorunda kalmadan, stres yaşamadan geçirdik. Bu süreçte aile olduk.
Düğün günü ise Nedime Şeyma Hanım adeta ailemizden biri gibiydi. Hatta en yakınlarımızdan bile daha çok yanımızda olduğunu söyleyebilirim. Bir bakışımızdan neye ihtiyacımız olduğunu anlayıp anında çözüm üretti. Gelin ve damat olarak o gün hiçbir şeyle ilgilenmek zorunda kalmadık; çünkü Şeyma Hanım her şeyi kusursuz şekilde takip ediyordu. Kendisi sayesinde düğünümüzün tadını doyasıya çıkarabildik.
Ayrıca fotoğraf ekibine de ayrı bir teşekkür etmek isterim. Çektikleri kareler gerçekten birbirinden güzel oldu. O günün heyecanını, mutluluğunu ve duygusunu fotoğraflara harika şekilde yansıtmışlar. Her baktığımızda aynı duyguları yeniden yaşıyoruz.
Hayatımızın en özel günlerinden birini bu kadar güzel ve sorunsuz geçirmemizi sağlayan tüm ekibe gönülden teşekkür ederiz. İyi ki yollarımız kesişmiş. 🤍`,
  },
  {
    ad: 'Esra Xasan',
    sube: 'Eryaman Şubesi',
    metin: `Rose Wedding Hall ailesine sonsuz teşekkürlerimi ve sevgilerimi iletmek istiyorum.

Öncelikle, düğünüm boyunca her anımda yanımda olan, desteğini bir an olsun esirgemeyen nedimem Sena Hanım… Size ne kadar teşekkür etsem az. Tüm heyecanımı ve stresimi alarak beni o kadar güzel yönlendirdiniz ki kendimi hiçbir an yalnız hissetmedim. Bana gelin olduğumu, bu özel günün başrolünde olduğumu öyle güzel hissettirdiniz ki hiçbir şeyi düşünmek zorunda kalmadan sadece anın tadını çıkardım. Kendimi gerçekten çok özel hissettim. İyi ki yollarımız kesişmiş, iyi ki siz!

Ve gecemizin enerjisi, neşesi, güzeller güzeli DJ Serpil Hanımcığım… Size ne desem az! O muhteşem enerjinizle, samimiyetinizle ve bitmek bilmeyen neşenizle herkesi kendinize hayran bıraktınız. Benim için yerinizin çok ayrı olduğunu özellikle söylemek isterim. O kadar içten, tatlı ve sıcakkanlısınız ki insan kendini sizin yanınızda hiç yabancı hissetmiyor; sanki yıllardır tanışıyormuşuz gibi… Bu güzel gecede yalnızca harika bir DJ değil, aynı zamanda çok kıymetli bir abla kazandım. İyi ki varsınız!

Buse Hanımcığım, size de ayrıca teşekkür etmek istiyorum. Düğün öncesindeki dans provalarımızda bize verdiğiniz destek, dans konusunda bizi cesaretlendirmeniz ve kendimize güvenmemizi sağlamanız benim için çok kıymetliydi. Salona girişimizden dansımıza kadar her aşamada bizi güzelce yönlendirmeniz, heyecanımızı yenmemize yardımcı olmanız sayesinde kendimizi çok daha rahat hissettik. Bazen küçücük bir motivasyon bile insanın en özel anlarını bambaşka güzelleştirebiliyor. Güler yüzünüz, sabrınız ve güzel enerjiniz için size gönülden teşekkür ederim.

Fotoğraf ve video ekibinize de ayrıca kocaman bir teşekkür etmek istiyorum. Düğünümüzün en güzel anlarını, en içten gülümsemelerimizi, heyecanımızı ve mutluluğumuzu öyle güzel yakaladınız ki… O anların içinde yaşarken belki fark edemediğimiz nice güzel detayı ölümsüzleştirdiniz. Sadece fotoğraf çekmediniz, yıllar sonra bile aynı heyecanla hatırlayacağımız anılar biriktirmemize vesile oldunuz. Her anımızda yanımızda olup hiçbir güzel anı kaçırmadığınız için emeklerinize sağlık. Sayenizde bu özel günümüzün hatıraları hep bizimle kalacak.

Rose Wedding Hall'da her şey öylesine ince düşünülmüş ve kusursuz organize edilmişti ki düğünümüzün tüm süreci adeta su gibi akıp geçti. En ufak bir aksaklık yaşamadan, hiçbir detayı düşünmek zorunda kalmadan sadece mutluluğumuza odaklanabildik.

Özellikle yurtdışı ve şehir dışından gelen misafirlerimizin düğün sonrasında "İyi ki gelmişiz, ne kadar güzel bir düğün geçirdik." demeleri bizim için paha biçilemezdi. Yemeklerinize de ayrıca değinmeden geçemeyeceğim; her şey o kadar lezzetliydi ki düğün heyecanının içinde bile afiyetle yemek yiyebildim.

Kısacası, bu özel ve unutulmaz gecede isimlerini bilmediğim için sayamadığım emeği geçen, mutluluğumuza ortak olan herkese gönülden teşekkür ederim. Bir gelinin en özel gününü bu kadar güzel, huzurlu ve kusursuz kılmak gerçekten büyük bir emek ve özveri istiyor.

Rose Wedding Hall ailesi, siz sadece güzel bir düğün yaşatmadınız, bize ömür boyu gülümseyerek hatırlayacağımız harika anılar bıraktınız. İyi ki sizi tercih etmişiz, iyi ki sizinle bu güzel yolculuğu yaşamışız. İyi ki varsınız! 🤍🤍🤍`,
  },
  {
    ad: 'Züleyha Şimşek',
    sube: 'Batıkent Şubesi',
    metin: `Hayatımızın en özel gününü unutulmaz kılan başta yönetimden Savaş Bey'e, birbirinden güzel karelerle bu anıları ölümsüzleştiren fotoğrafçımız Batuhan Bey'e, her an bizimle ilgilenen ve doğum günümüzü unutmayıp kutlayan Yaren Hanım'a, kusursuz organizasyonu sağlayan Hüseyin Bey'e ve tüm gece boyunca yanımızdan ayrılmayıp her ihtiyacımızla içtenlikle ilgilenen nedimemiz Sena Hanım'a gönülden teşekkür ederiz.
İlginiz, güler yüzünüz, samimiyetiniz ve profesyonelliğiniz sayesinde hem biz hem de tüm misafirlerimiz kendimizi çok özel hissettik. Her detayın özenle düşünülmesi ve ekibinizin uyum içinde çalışması sayesinde hayal ettiğimizden çok daha güzel bir düğün yaşadık 🤍
Emeği geçen herkese sonsuz teşekkür ediyor, gönül rahatlığıyla herkese tavsiye ediyoruz. İyi ki yollarımız kesişmiş. 🤍✨`,
  },
  {
    ad: 'Merve Canyurt',
    sube: 'Eryaman Şubesi',
    metin: `Merhabalar, biz Merve & Burak YALÇINKAYA çiftiyiz. 19 Eylülde Angel Salonda düğünümüz gerçekleşti ve hem tüm düğün sürecinde hem de o ana gelene kadarki bütün süreçte her şey o kadar kolaylıkla ve güzellikle geçti ki iyi ki sizlerle tanışmışız dedik. İlk tanıştığımız andan düğün gününe kadar Yunus Emre bey ve Buse hanım her bir detayla özenle ilgilenip aklımıza takılan her bir konu ve soruda içtenlikle yardımcı olmaya çalıştılar. Düğün günü her şeyin yolunda gitmesi için öncesinde provalar ve toplantılar gerçekleştiriyor olmaları harika bir detay olmuş. Müzik şefi Murat bey, önemli aşamalardaki şarkıları seçmemiz konusunda bizlerden desteklerini eksik etmediler. Organizasyon şefi Ömür bey ve ekibinin özverili tavırları sayesinde düğün günü her şey kusursuz ilerledi. Ayrıca ikramlıkların lezzetleri de önce gelin ve damat olarak bizler sonra da herkes tarafından çok beğenildi. Fotoğrafçımız Gül hanımın samimiyeti ve güler yüzlü hallerini es geçmek istemeyiz. Ve düğün günümüz için en büyük teşekkürü nedimemiz Sena hanıma etmek istiyoruz. Arabamız daha kapının önüne gelmeden bizlerle iletişim kurdu, kapının önüne geldiği andan itibaren de düğün bitene kadar her an bizlerleydi ve süreci bizim için kolaylaştırmak adına elinden geleni yaptı. Son olarak da her anından çok keyif aldığımız kına organizasyonumuzun gerçekleşmesini sağlayan ve her aşamasında bizlerle olan İpek ve Gamze hanımlara çok teşekkür ederiz. İyi ki Rose Wedding Hall, iyi ki sizler :)`,
  },
  {
    ad: 'Berkay Eraslan',
    sube: 'Batıkent Şubesi',
    metin: `5.7.2026 tarihinde düğünümüz oldu.

İlk görüşme ve bilgilendirme sürecinde bize her türlü bilgi ve desteği veren Savaş Bey'e…

Prova, tadım testi, müzik seçimleri gibi pek çok konuda yardımcı olan güler yüzüyle Yaren Hanım'a…

Ve düğün sırasında bir an olsun bizi yalnız bırakmayan, karnımızın tokluğundan alnımızdaki teri silmeye kadar bizle birlikte tüm gün boyunca koşturan Şeyma Hanım'a…

Organizasyonu en iyi şekilde idare eden, aksaklık olmaması için elinden geleni yapıp tüm düğünü yöneten Hüseyin Bey'e…

Tüm içtenliklerimizle bir teşekkürü borç biliriz.

Salonun güzelliğine herkes mest olmuş ve düğünümüzden çok salon konuşulmuş neredeyse. Sanırım düğüne gelen akrabalarımız için tekrar bu salonda görüşeceğiz muhtemelen 🥰

Burada düğün yapmayı düşünen herkes gönül rahatlığıyla burayı tercih edebilir.

Hilal & Berkay`,
  },
  {
    ad: 'Burcu',
    sube: 'Eryaman Şubesi',
    metin: `Rose Wedding Düğün Salonu'nda hem öğlen düğünümüzü hem de kınamızı gerçekleştirdik. Organizasyonun başından sonuna kadar aldığımız hizmetten gerçekten çok memnun kaldık. Salonun düzeni ve temizliği, masa ve süslemeler, ikramlar, müzik ve programın akışı her şey çok özenliydi. Misafirlerimizle de yakından ilgilenilmesi ve hiçbir detayın aksatılmaması bizim için çok değerliydi.

Özellikle Buse Hanım ve Esra Hanım'a ayrı bir parantez açmak istiyoruz. İlgileri, güler yüzleri, çözüm odaklı yaklaşımları ve her konuda bize yardımcı olmaları sayesinde düğün ve kına sürecimizi hiç stres yaşamadan geçirdik. Ne istediysek büyük bir özenle ilgilendiler ve her şeyin kusursuz ilerlemesi için ellerinden geleni yaptılar. Eğlenmek dışında başka hiçbir yorgunluğumuz olmadı 🤭

Hem kendi adımıza hem de misafirlerimiz adına aldığımız hizmetten son derece memnun kaldık. En özel günlerimizi gönül rahatlığıyla emanet ettiğimiz Rose Wedding ailesine ve özellikle Buse Hanım ile Esra Hanım'a çok teşekkür ederiz. İyi ki sizleri tercih etmişiz. Kesinlikle tavsiye ediyoruz. ❤️✨`,
  },
  {
    ad: 'Özlem Yıldırım',
    sube: 'Batıkent Şubesi',
    metin: `Hayatımızın en özel gününü bu güzel salonda gerçekleştirdiğimiz için çok mutluyuz. İlk görüşmeden düğün günümüzün son anına kadar tüm ekip son derece ilgili, güler yüzlü ve profesyoneldi. Her sorumuzla sabırla ilgilendiler, isteklerimizi dikkate aldılar ve her konuda bize destek oldular.

Salonun temizliği, şık dekorasyonu, ferah ortamı, ses ve ışık sistemi gerçekten çok başarılıydı. İkramlar özenle hazırlanmıştı ve misafirlerimizden de bu konuda çok güzel geri dönüşler aldık. Organizasyon boyunca hiçbir aksaklık yaşamadık. Her şey tam zamanında ve planlandığı gibi ilerledi.

En önemlisi de bize kendimizi çok rahat ve özel hissettirdiler. O gece sadece düğünümüzün tadını çıkarmaya odaklandık çünkü her detayın emin ellerde olduğunu biliyorduk. Misafirlerimizin büyük bir kısmı salonun atmosferini, hizmet kalitesini ve çalışanların ilgisini özellikle övdü.

Bu unutulmaz günü bizim için kusursuz hale getiren başta salon yönetimi olmak üzere emeği geçen tüm ekibe gönülden teşekkür ediyoruz. Güvenilir, kaliteli ve profesyonel bir düğün salonu arayan herkese gönül rahatlığıyla tavsiye ederiz. Sayenizde ömür boyu unutamayacağımız harika anılar biriktirdik. İyi ki yollarımız kesişmiş. Her şey için sonsuz teşekkürler. Hüseyin Bey, Selda Hanım ayrı bir teşekkür ederiz 🥰🌸😍❤️🙏 İzzet ♾️ Özlem
06.06.2026`,
  },
  {
    ad: 'Ayşegül Topçu',
    sube: 'Eryaman Şubesi',
    metin: `30 Ağustos günü düğünümüz ve kınamızı Rose Wedding Hall'de yaptık.
Düğün gününe kadar aklımıza takılan her sorumuza itina ve sabırla cevap veren Yunus Bey'e, provalarımız ve şarkı seçimimizde bize yardımcı olan ve her sorunumuza mutlak çözüm bulan Buse hanım'a, Orkestra ve Salon Şeflerimize çok teşekkür ederiz.
Düğün günü otoparkta bizi karşılayıp düğün boyunca bizi hiç yalnız bırakmayan, her konuda bizi destekleyip yüreklendiren, biz yemek yemeyi unutsak da kendisi bizim için yemeklerimizi hazırlatan nedimem Esra hanıma da özellikle teşekkür ederim. Düğün anında gözümü her çevirdiğimde kendisini görüp bana yardıma koştu, çok çok teşekkür ederim.
Dış çekimimizde, salon çekimlerinde bize yardımcı olan ve her sorumuza itinayla cevap veren fotoğrafçımız Osman Bey'e de ayrıca teşekkür ederim.
Kına ekibime, düğün günü hizmet veren bütün personele can-ı gönülden teşekkür ederim.
Asla pişman olmayacağınız bir düğün yapmak isterseniz Rose Wedding Hall ailesini tereddütsüz tercih edebilirsiniz.
İyi ki Rose Wedding Hall.`,
  },
  {
    ad: 'Özlem Kelalioğlu',
    sube: 'Batıkent Şubesi',
    metin: `Rose Wedding Hall İvedik Ailesine,
Hayatımızın en özel ve anlamlı gününü Rose Wedding Hall İvedik'te gerçekleştirmiş olmanın mutluluğunu yaşıyoruz. İlk andan gecenin sonuna kadar gösterdiğiniz ilgi, alaka ve profesyonellik sayesinde hayallerimizin ötesinde bir düğün geçirdik.
Bu süreçte emeği geçen ve düğünümüzü kusursuz kılan değerli ekibinize ayrıca teşekkür etmek isteriz…
Müdür Yaren Hanım'a; organizasyonun başından sonuna kadar sergilediği profesyonel yaklaşım, kriz yönetimindeki başarısı ve güler yüzlü koordinasyonu için sonsuz teşekkürler. Sayesinde süreç bizim için son derece rahat ve huzurlu geçti.
Nedime Nurcan Hanım'a; gece boyunca bir an bile yanımızdan ayrılmadan gösterdiği samimi ilgi, dikkat ve enerjisi için minnettarız. Heyecanımızı paylaşıp her ihtiyacımıza anında yetişerek içimizi çok rahatlattı.
Şef Hüseyin Bey ve ekibine; konuklarımıza sunulan lezzetli ikramlar, servis kalitesi ve gösterdikleri özen için teşekkür ederiz. Tüm misafirlerimizden yemekler ve hizmet konusunda harika geri dönüşler aldık.
Başta Yaren Hanım, Nurcan Hanım ve Hüseyin Şef olmak üzere, bu unutulmaz gecede emeği geçen tüm Rose Wedding Hall çalışanlarına yürekten teşekkür ederiz. İyi ki yollarımız kesişmiş!`,
  },
  {
    ad: 'AA7',
    sube: 'Eryaman Şubesi',
    metin: `07.06.2026 düğünümüz hayatımızın en özel ve en anlamlı gününü bu salonda gerçekleştirdik. İlk görüşmeden düğün gecemizin sonuna kadar gösterdikleri ilgi, samimiyet ve profesyonellik sayesinde kendimizi her zaman çok güvende hissettik. Tüm süreç boyunca aklımıza takılan her konuda sabırla yardımcı oldular ve isteklerimizi en ince ayrıntısına kadar dikkate aldılar.

Özellikle (💐 Esra Nedimeye 💐) ayrı bir parantez açmak istiyorum. O gece sadece görevini yapan biri değil, adeta ailemizden biri gibiydi. En heyecanlı anlarımızda yanımızda oldu, her detayı düşündü, bizi sürekli rahatlattı ve hiçbir anımızı yalnız hissettirmedi. Güler yüzü, samimiyeti, enerjisi ve profesyonelliği sayesinde düğünümüz boyunca aklımız hiçbir şeye takılmadı. Gelin ve damat olarak sadece anın tadını çıkarmamızı sağladı. Böyle özel bir günde yanımızda Esra Hanım gibi işini severek yapan, ilgili ve çözüm odaklı birinin olması bizim için büyük bir şanstı. Buradan Esra nedimeye sevgilerimiiiii sunuyorum. 💕

Salonun genel hizmetinden, organizasyonundan ve tüm çalışanların ilgisinden de çok memnun kaldık. Misafirlerimiz de gece boyunca her şeyin ne kadar düzenli ve güzel ilerlediğini dile getirdi. Hayatımızın en özel gününü unutulmaz kılan başta (💐 Esra Nedime 💐) olmak üzere tüm ekibe sonsuz teşekkür ederim. 🤍✨

Düğün gecemizde her şey tam planlandığı gibi ilerledi. Salonun şıklığı ve ferahlığı, masa düzeni, dekorasyon, ışık ve ses sistemi gerçekten çok başarılıydı. Organizasyon ekibi her an işinin başındaydı ve hiçbir aksaklık yaşamadan unutulmaz bir gece geçirdik. Misafirlerimiz de hem salonun atmosferinden hem de sunulan hizmetten çok memnun kaldıklarını özellikle dile getirdiler.

Bizim için bu gece hayat boyu unutamayacağımız bir anı oldu ve bunda emeği geçen tüm ekibin payı çok büyük. Güler yüzleri, ilgileri, emekleri ve profesyonel yaklaşımları için her birine ayrı ayrı teşekkür ediyoruz. Düğün salonu arayışında olan herkese gönül rahatlığıyla tavsiye edebileceğimiz, beklentilerin çok üzerinde hizmet sunan bir işletme. İyi ki en özel günümüz için sizi tercih etmişiz. Her şey için sonsuz teşekkürler. 🤍🌸✨`,
  },
  {
    ad: 'Zeliha Tosun',
    sube: 'Batıkent Şubesi',
    metin: `22.08.2026 tarihinde düğünümüz gerçekleşti. İlk olarak Oktay Bey'e büyük ilgi ve alakaları için çok teşekkür ediyoruz. Her detayıyla fazlasıyla yakından ilgilendi. Yaren Hanım da ön provalar ve istekler üzerinde güler yüzlü ve ilgiliydi. Orkestra ekibimiz de çok başarılıydı. İstediğimiz parçaları eksiksiz bir şekilde çaldı ve çok eğlendirdi. Benimle ilgilenen nedimem Şeyma Hanım'ı özellikle belirtmek isterim ki hep benim yanımdaydı, bir dakika ayrılmadı, çok ilgiliydi, çok teşekkür ederim. Fotoğraf çekiminde Batuhan Bey ile beraber çalıştık. Dış çekimimiz çok muhteşem geçti. Çok yakından ilgili, sevecen bir beyefendiydi. Hiç kasılmadan eğlenceli bir çekim oldu. Çok başarılı kareler çıktı. Ve dış çekimle bitmeyip düğün salonunda bitimine kadar bizimle beraber çekime devam etti. Bu büyük ilgiden dolayı Batuhan Bey'e çok teşekkür ediyorum. Genel olarak tüm çalışanlar çok ilgiliydi. Bin kişiyi aşkın bir düğün organizasyonu olmasına rağmen bu kadar iyi bir koordinasyon ve ilgi ancak bu kadar başarılı olabilirdi. Bu nedenle Oktay Bey ve ekibine tekrardan teşekkür ederiz.`,
  },
  {
    ad: 'İrem Ar',
    sube: 'Eryaman Şubesi',
    metin: `10 Eylül kınası olan İrem ben :) Pimpirikli biri olarak o kadar çok daraldım ki hadi hadi diye her seferinde beni alttan alıp bütün soru işaretlerimi çözdüler. Başta Yunus Bey ve Buse Hanım hakkını ödeyemem. Buse Hanım benimle kına salonunu süslemek için masa altlarına bile girdi; ilgi alaka o kadar güzel ki asla olmaz deyip hayallerinizi suya düşürmüyorlar. Ve Amore kızları ve ekibi danslarımızla uyumumuzla harikaydı. Ne istediysem iki dk sonra hepsini yaptılar. Şarkılarımız o kadar akıcıydı ki asla oturmadım :)) Tam da hayal ettiğim gibiydi her şey. Hayallerimi yaşattığınız ve prenses gibi hissettirdiğiniz için teşekkür ederim ❤️`,
  },
  {
    ad: 'Gökçe Çavdar',
    sube: 'Batıkent Şubesi',
    metin: `Hayatımın en güzel ve en anlamlı günlerinden biri olan 11.09.2026'daki düğünümü Rose Wedding Hall İvedik Angel Salon'da gerçekleştirdik. Hem düğün hem de kına organizasyonumuz için kendilerini tercih ettiğimiz için gerçekten çok mutluyum 💖
Daha düğünümüz başlamadan gösterdikleri ilgi ve alaka o gün doğru yerde olduğumuzu hissettirdi. Caner Bey ve Yaren Hanım olmak üzere tüm ekip o kadar güler yüzlü, ilgili ve düşünceliydi ki… Gelin-damat odasına çıktığımızda özellikle gelip bizi ziyaret etmeleri bile ne kadar özenli olduklarını gösteriyordu 🌸 Ve gelelim benim için en büyük teşekkürü hak eden kişiye: Nedimem ŞEYMA HANIM 💖
Kafamı nereye çevirsem Şeyma Hanım oradaydı. Ben düğün salonuna adım attığım andan çıkana kadar hiçbir şeyi düşünmedim. Tüm süreci Şeyma Hanım ve salon şefimiz Ömür Bey sağ olsunlar büyük bir özenle ve profesyonellikle yönetti. O gün sadece gelin olmanın tadını çıkarabildiysem bunda emeklerinin payı çok büyük. İyi ki yollarımız kesişmiş 💖 Misafirlerimizden de salonun ferahlığı, yemeklerin lezzeti ve garsonların ilgisi konusunda çok güzel geri dönüşler aldık. Her şeyin bu kadar güzel ve sorunsuz ilerlemesi bizim için gerçekten çok kıymetliydi. Bu kadar özel bir günümde Rose Wedding'i tercih ettiğim için kendimi çok şanslı hissediyorum. Tekrar düğün yapacak olsam hiç düşünmeden yine Rose Wedding Hall İvedik'i tercih ederdim.
Caner Bey, Yaren Hanım, Şeyma Hanım ve Ömür Bey olmak üzere emeği geçen tüm ekibe sonsuz teşekkürler. İyi ki yollarımız kesişmiş 🌸 Düğün ve kına yapacak herkese gönül rahatlığıyla kesinlikle tavsiye ediyorum 💖🙏`,
  },
  {
    ad: 'Beyza Kanık',
    sube: 'Eryaman Şubesi',
    metin: `18 Temmuz'da kınamızı Rose Wedding Hall'de yaptık. Özellikle belirtmek isterim ki Esra Hanım'ın ilgi alakası, her an her konuda yanımızda olması bizim için harika bir gece olmasını sağladı. Bir kez daha olsa yine Rose Wedding Hall'i tercih ederdik. Bize bu güzel geceyi yaşatan tüm ekibe teşekkür ediyoruz. İkramlar, gelin odamız, mekanın muazzam atmosferi, dekorasyonu; her bir detayıyla misafirlerimizden harika geri dönüşler aldık, mutlaka tavsiye ediyorum.`,
  },
  {
    ad: 'Deniz Beytaş',
    sube: 'Batıkent Şubesi',
    metin: `Biz 14 Kasım cumartesi gecesi bu görkemli düğün salonunda dünya evine girdik sevdiklerimizin eşliğinde. Öncelikle isim vererek bir teşekkürlerimi ileteyim; düğün salonunu tuttuğumuz andan itibaren her anıma titizlikle, anlayışla yaklaşan, kolaylık sağlayan, sürekli iletişim halinde olan Yaren Hanım'a, düğün günü beni kapıda karşılayıp düğün gecesinin sonuna dek her arzuma yetişmeye çalışan ve stresimi canla başla savuran, yanımda sağ kolum gibi olan Nurcan Hanım'a, ve can şefim, bir insan bu kadar mı güler yüzlü olur, bu kadar mı iş bitirici, bu kadar mı "bu gece sizin geceniz, hallederiz" olur… Psikolog gibi şefim Hüseyin Bey'e, müziklerimizi bizimle istişare ederek tercihlerimizi göz önünde bulundurarak bize saygı duyan ve isteklerimizi harfiyen yerine getiren Barış Bey'e, aşağıda bize ve misafirlerimize ikramları servis eden, hiçbir isteğe hayır demeden güler yüzle hizmet eden başta Orhan Bey olmak üzere bütün garson arkadaşlara, ve tabii ki dış çekimimiz dahil düğündeki her anımızı donduran, bize bir sürü güzel hatıra veren, güler yüzlü, işinin erbabı olup bir o kadar mütevazı olan fotoğrafçımız Batuhan Bey'e ve ekibine çok ama çok teşekkür ederiz. Arkadaşlar, tesadüfen bulduğum bu düğün salonunda tek bir an bana "keşke" yaşatmadılar.
Misafirlerimin hepsi çok memnun ayrıldılar. Salonun görkemi, yürüyüş yeri, gelin damat odası, WC'ler hepsi tertemiz ve harikaydı. Orkestra hele, yemek yerken bile modern müzikler eşliğinde yendi. Biz 700 kişilik bir düğün organizasyonundan sizin sayenizde alnımızın akıyla çıktık, çok şükür. Bizim hakkımız varsa size sonuna kadar helal olsun. Rose Wedding ekibi o kadar iyisiniz ki insanın yeniden evlenesi geliyor. Çok sevdim sizi çok. Umarım benim gibi birçok gelin sayenizde bu mutluluğa erişir. Çok öpüyorum sizi ❤️ Her şeye, herkese on numara, on yıldız, bol bol alkış.`,
  },
  {
    ad: 'Furkan Baltat',
    sube: 'Eryaman Şubesi',
    metin: `18 Mayıs'ta düğünümüzü yaptık. Biz ve tüm misafirlerimiz salonun şıklığı ve zarafetini unutamadı. Kişi başı ordövr tabaklarından yaş pastaya kadar her şey çok lezzetliydi. Çalışanların güler yüzü ve ilgisi olmazsa olmazdı. Özellikle Yunus Bey'in sürecin en başından sonuna kadar ilgisi, samimiyeti, çift odaklı yaklaşımları harikaydı. Her şeyiniz harika olsun diyorsanız Yunus Bey ile tanışmalı; unutmayacağınız bir rüya yaşamak isterseniz Rose Wedding'te evlenmelisiniz :)`,
  },
  {
    ad: 'Doğukan Çaylak',
    sube: 'Batıkent Şubesi',
    metin: `11.09.2026 tarihinde düğünümüzü Amore Salonu'nda gerçekleştirdik ve başından sonuna kadar her şeyden çok memnun kaldık.

Salon oldukça temiz ve düzenliydi. Orkestra gerçekten başarılıydı, düğün boyunca müzik konusunda hiçbir sorun yaşamadık. Garsonların ilgi ve alakası da üst düzeydi; hem bizimle hem de misafirlerimizle yakından ilgilendiler. İkram tabağı ise hem çok güzel hazırlanmış hem de taze ve lezzetliydi.

Özellikle düğünümüzün başından sonuna kadar her an yanımızda olan Şefimiz Hüseyin Bey'e ayrıca teşekkür etmek istiyoruz. Tüm isteklerimizi ve taleplerimizi yakından takip etti, her konuda hızlıca yardımcı oldu. Güler yüzü ve ilgisi sayesinde düğün boyunca kendimizi gerçekten güvende hissettik.

Eşimin nedimesi Nurcan Hanım da düğün boyunca bir an olsun yanımızdan ayrılmadı. Güler yüzü, ilgisi ve desteğiyle en özel günümüzde bize çok yardımcı oldu. İyi ki yanımızdaydı.

Fotoğrafçımız Batuhan Bey'e de ayrıca teşekkür ederiz. Düğün öncesinden itibaren ilgisi ve enerjisiyle bizi çok rahatlattı. Özellikle damat olarak benim hazırlanmamda çok yardımcı oldu. Pozitif enerjisi ve güler yüzüyle düğün stresini üzerimizden alan, işini severek yaptığı belli olan biriydi. Kendisiyle çalışmak bizim için gerçekten çok keyifliydi.

Başta Hüseyin Bey, Nurcan Hanım ve Batuhan Bey olmak üzere Rose Wedding Hall İvedik'in tüm ekibine emekleri ve ilgileri için çok teşekkür ederiz. En özel günümüzü gönül rahatlığıyla emanet ettiğimiz ve iyi ki tercih etmişiz dediğimiz bir yer oldu. Her şey için tekrar teşekkürler. ❤️`,
  },
  {
    ad: 'Furkan Soyutürk',
    sube: 'Eryaman Şubesi',
    metin: `22 Kasım'da düğünümüzü yaptığımız yer. Öncelikle salon şık ve klas olmasının yanı sıra oldukça da genişti. Yanlış bilmiyorsam kapasite 650-700 kişilere kadar çıkıyor. Absürt ve yorucu dekorlardan kaçınılmış, sadelik çok güzel yansıtılmış. Klasik Helenistik motifler ve beyaz renk çok güzel işlenmiş. Çalışanların hepsi ilgili ve güler yüzlüydü, hepsi de işlerinde profesyonel gözüküyor. Nedimelerden saz ekibine, kameramandan garsona tüm çalışanlardan memnun kaldık; herkesin emeğine sağlık.`,
  },
  {
    ad: 'Talha Şenlik',
    sube: 'Batıkent Şubesi',
    metin: `6 Eylül'de hayatımızın en özel ve unutulmaz günlerinden birini Rose Wedding'de yaşadık. İyi ki bu özel günümüz için sizleri tercih etmişiz! ❤️

Düğün hazırlıklarının ne kadar heyecanlı ama bir o kadar da stresli bir süreç olduğunu herkes bilir. Her şeyin kusursuz olmasını istersiniz ama bir yandan da acaba bir aksilik yaşanır mı diye düşünmeden edemezsiniz. Rose Wedding ekibi sayesinde biz bu süreci olabilecek en güzel ve en huzurlu şekilde geçirdik. Düğün öncesinde, düğün sırasında ve hatta düğünümüz bittikten sonraki süreçte bile aynı ilgi, alaka ve samimiyetle yanımızda olmaları bizim için gerçekten çok kıymetliydi.

Öncelikle Ömür Şef'e ve nedimemiz Şeyma Hanım'a ayrıca ve kocaman bir teşekkür etmek istiyoruz. Düğün boyunca her detayla ilgilenmeleri, ihtiyaç duyduğumuz her an yanımızda olmaları, olası aksilikleri biz daha farkına bile varmadan çözmeleri ve en önemlisi o gün yaşadığımız heyecanı ve stresi minimuma indirmeleri sayesinde kendimizi gerçekten çok özel hissettik. Bizim tek yapmamız gereken şey o anın tadını çıkarmaktı, çünkü geri kalan her şeyin emin ellerde olduğunu biliyorduk. Güler yüzleri, sakinlikleri, profesyonellikleri ve içten yaklaşımları için kendilerine ne kadar teşekkür etsek az. ❤️

Yaren Hanım'a da bilgilendirme ve prova sürecindeki ilgisi, sabrı ve yardımları için ayrıca teşekkür ederiz. Aklımızdaki sorulara içtenlikle cevap vermesi, her detayı özenle anlatması ve sürecin başından itibaren bize güven vermesi sayesinde düğün günümüze çok daha rahat ve hazırlıklı girdik.

Elbette teşekkürümüz yalnızca bu isimlerle sınırlı değil. İsimlerini tek tek öğrenemediğimiz, belki düğün telaşında yüz yüze teşekkür etme fırsatı bile bulamadığımız, arka planda büyük bir emekle çalışan tüm Rose Wedding ailesine de gönülden teşekkür ediyoruz. Bir düğünün güzelliği yalnızca salonun şıklığıyla, süslemelerle ya da organizasyonla değil; o günün arkasındaki insanların emeğiyle, özverisiyle ve misafirlerine hissettirdikleri değerle tamamlanıyor. Sizler bunu bize fazlasıyla hissettirdiniz.

Başta Ömür Şef, Şeyma Hanım ve Yaren Hanım olmak üzere tüm ekibe sonsuz teşekkürler. Emeğinize, güler yüzünüze ve güzel kalbinize sağlık. Gönül rahatlığıyla herkese tavsiye edebileceğimiz, bizim için yeri her zaman ayrı kalacak bir ekip ve organizasyon. 🌹❤️

Pelin & Talha`,
  },
];

export default yorumlar;
