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
  {
    ad: 'Pınar Keskin',
    sube: 'Batıkent Şubesi',
    metin: `O kadar güzel bir salon ki gerçekten her şey çok ince düşünülmüş. Salon şefimiz Hüseyin abi ile nedimem Nurcan ablaya çok teşekkürler ilgileri alakaları çok güzeldi çok memnun kaldık. Servis hızlıydı yemekleri sıcaktı. Güler yüzleri ile bizi ve herkesi hoş karşıladılar. Misafirlerimiz de memnun kalmış daha da mutlu olduk. Teşekkür ederiz her şey için :)`,
  },
  {
    ad: 'Rabia Ulutürk',
    sube: 'Batıkent Şubesi',
    metin: `Düğünümüzde rose wedding hall ivedik tercih ettik. Nedimemden müziklere kadar her şey harikaydı. 🥰✨ Tüm süreç boyunca gösterdiğiniz ilgi, emek ve enerjiniz için çok teşekkür ederiz. Sayenizde düğünümüz tam hayal ettiğimiz gibi, hatta daha da güzel oldu. Her şey için emeğinize sağlık, iyi ki sizi tercih etmişiz. ❤️`,
  },
  {
    ad: 'Samet Bgc',
    sube: 'Batıkent Şubesi',
    metin: `Çok kısa zaman önce düğünümüzü gerçekleştirdik.
İlk görüşmeden düğünümüzün son anına kadar her konuda ilgi, alaka ve güler yüz gördük. Salonun şıklığı, temizliği, düzeni, müzikler, organizasyon ve çalışanların profesyonelliği gerçekten harikaydı. Her şey tam istediğimiz gibi, hatta beklentimizin de üzerinde gerçekleşti. Bu arada gelin hanımla ilgilenen düğünün başından sonuna kadar gelinin her anında yardımcı olan Nurcan hanıma ve Salon şefi Hüseyin abiye tüm organizasyona hakimliği her durumda yanımda olmasından dolayı çok teşekkürlerimi sunarım.`,
  },
  {
    ad: 'Savaş Ağarlı',
    sube: 'Batıkent Şubesi',
    metin: `09.09.2026 da gerçekleşen düğünümüzde bizleri o kadar çok rahatlattılar ki uzun zamandır böyle bir salon ilgisi görmedim. Her şey kusursuz şekilde ilerledi. Gelen misafirlerimizin hepsi son derece memnun kaldılar. Özellikle salonun güzelliği ve garsonların hizmeti süperdi. Ayrıca nedimenin gelinle ilgisi anlatamam yani o kadar harikaydı ki kendisine çok teşekkür ediyoruz. Kısa lafın kısası biz düğün sahibi ve gelen misafirlerimiz herkes memnun kaldık. Düğünü olacak bütün herkese kesinlikle tavsiye ederim.`,
  },
  {
    ad: 'Sebre Özdamar',
    sube: 'Batıkent Şubesi',
    metin: `Salon arayışımız sırasında karşıma çıktığı için şanslı hissettiğim yerdir burası. Salonun ferahlığı tavan yüksekliği kolonsuz oluşu aksesuar ışıklandırmalar gibi ince detaylar seçimdeki büyük etkenlerdendi bunların yanı sıra Yaren hanımın ilgisi aklıma o an gelmeyen şeylerin bile önceden düşünülmüş olup anlatması güvenilir bir ekiple birlikte bu yolculuğu tamamlayacağımı düşündürdü. Diğer salonlarda ücretli sunulan bazı hizmetlerin burda hizmete dahil edilmesi çok büyük artılardan. Kesinlikle öneririm 👍🏻
19.09.26 olan düğünümün sabahı Tayland yolunda
5 ay önce yazdığım yorumu sonunda güncelleyebiliyorum 😇 herşeyi ile içimize sinen bizim ve misafirlerimizin memnuniyet ile ayrıldığı bir gece geçirdik. öncelikle geçen bu süreçte her konuda yardımcı olan gelinlerine müzik listesi örnekleri bile hazırlayan Yaren hanıma, muhteşem eğlenceli bir dış çekim geçirdiğimiz harika fotoğraflar yakalayan ve düğünümüzde bizi yalnız bırakmayan Batuhan beye, o gün her imdadımıza yetişen sevgili nedimem Nurcan hanıma ve bizi şakinleştiren çılgın sağdıcımızı her türlü idare eden Hüseyin şefe ve tüm Rose Wedding İvedik ailesine çok ama çok teşekkür ediyorum.`,
  },
  {
    ad: 'Selenay Yiğit',
    sube: 'Batıkent Şubesi',
    metin: `23.08.26 düğün gerçekleştik gerçekten mükemmel ilgililerdi. Özellikle Nedimem Nurcan Hanıma çok ama çok minnettarım kendisi olabilecek bütün aksiliklerin önüne geçti o olmasaydı bir çok şeyde çok zorlanırdım Hüseyin bey ve diğer ekip arkadaşlarına da teşekkür ederim birlikte koordine ederek çok güzel bir organizasyon hazırladılar. Nurcan hanım harika bir nedimesiniz❤️❤️`,
  },
  {
    ad: 'Selin Yurttaş',
    sube: 'Batıkent Şubesi',
    metin: `12 eylülde angel salonda düğünümüz oldu. Her şey istediğimiz gibiydi. Başından beri her isteğimizi yerine getiren Yaren hanıma, düğün günü için Şeyma hanım, serdar bey ve ömür beye teşekkür ederiz. Misafirlerimiz memnun ayrıldı. Herkes eğlendi, yemekler gayet iyiydi. Emekleriniz için teşekkürler 😊`,
  },
  {
    ad: 'Mehmet Ali',
    sube: 'Batıkent Şubesi',
    metin: `İlgi alaka üst düzey tüm yakınlarıma önerdim, Düğün yapacak çiftlere tavsiyemdir. Düğünde gelinle damatla ne kadar ilgileniliyorsa, misafirlerle de aynı şekilde ilgileniliyor. Savaş bey ve ekibine teşekkürler.`,
  },
  {
    ad: 'Sema Nur Macit',
    sube: 'Batıkent Şubesi',
    metin: `Rose Wedding Hall'da düğünümüzü 9 Ağustos'ta gerçekleştirdik. Hayal etsem bu kadar güzel olacağını düşünemezdim.

Her şeyi tamamen akışına bıraktık ve iyi ki de bırakmışız. Başta Savaş Bey, Şeyma Hanım, Hüseyin Bey ve Ömür Bey olmak üzere emeği geçen herkese sonsuz teşekkür ederiz. Gerçekten müthiş bir düğün planladılar ve bizim için her şeyi en ince ayrıntısına kadar düşündüler.

İsimlerini yazamadığım, emeği geçen diğer herkesten de ayrıca özür dilerim; o günün heyecanıyla aklımda kalan isimleri yazabiliyorum. 🙏🏻

Düğünümüz yemekliydi. Düğün sonrasında hem bizim hem de misafirlerimizin en çok dile getirdiği şeylerden biri yemeklerin lezzetiydi. Gelen misafirlerimizden yemeklerin çok lezzetli olduğunu duymak bizi ayrıca mutlu etti. 🥰
🤍 Düğünümüzü bu kadar güzel ve unutulmaz hale getiren tüm ekibe çok teşekkür ederiz. Her şey tam anlamıyla hayalimizdekinin de ötesindeydi. ✨`,
  },
  {
    ad: 'Serap Öztürk',
    sube: 'Batıkent Şubesi',
    metin: `2.08.2026 tarihinde düğünümüzü burada oldu. Yemekler, servis, çalışanların ilgisi hepsinden çok memnun kaldık. Sürecin başından beri güler yüzleriyle bizi ağırlayan Savaş bey ve Yaren hanıma çok teşekkür ederiz. Özellikle nedimem Nurcan hanımın gelin arabasından inip gelin arabasına binene kadar her anımda yanımda olması beni çok ama çok rahatlattı. Emeği için çok teşekkür ederiz. Salonun atmosferi ferahlığı yüksek tavan olması ve havalandırması çok çok iyiydi. Emeklerinize sağlık.`,
  },
  {
    ad: 'Sultan Ardıç',
    sube: 'Batıkent Şubesi',
    metin: `Düğünümüz için bu salonu tercih ettiğimiz için gerçekten çok mutluyuz. Baştan sona her şeyle büyük bir özen ve ilgiyle ilgilendiler. Özellikle nedimemiz Şeyma Hanım'a, düğün sürecimizin en başından beri bizimle ilgilenen Yaren Hanım'a ve Şef Ömür Bey'e ayrıca teşekkür etmek istiyoruz. Her konuda çok ilgili, güler yüzlü ve çözüm odaklıydılar. Düğün günü hiçbir şeyi düşünmeden, tamamen anın tadını çıkarabilmemizde emekleri çok büyük. 🤍 Orkestraya da ayrıca değinmeden geçemeyeceğim; gerçekten çok güzel çaldılar, müzikler ve performansları sayesinde düğün boyunca çok eğlendik. 🎶💃

Tüm ekibe emekleri ve güzel ilgileri için çok teşekkür ederiz. İyi ki bu özel günümüzde sizleri tercih etmişiz. Herkese gönül rahatlığıyla tavsiye ederiz. 🥰`,
  },
  {
    ad: 'Süheyla Tırpancı',
    sube: 'Batıkent Şubesi',
    metin: `Rose Wedding Hall'da gerçekleştirdiğimiz düğünümüzden çok memnun kaldık. ❤️ Özellikle nedimemiz Şeyma Hanım'ın ilgisi, güler yüzü ve her detayla yakından ilgilenmesi bizim için çok kıymetliydi. Seçeceğimz şarkıları bile düğün salonumuz kendileri bizler için dosyalar ilettiler. Salon şefimize, Şeyma Hanım( mükemmel ilgi bir saniye bile yalnız bırakmadı) , Yaren Hanım ve tüm ekibe de emekleri için çok teşekkür ederiz. Sayelerinde en özel günümüzü gönül rahatlığıyla ve mutlulukla geçirdik. Her şey için teşekkürler, iyi ki Rose Wedding Hall'u tercih etmişiz.`,
  },
  {
    ad: 'Eray Kılıç',
    sube: 'Batıkent Şubesi',
    metin: `Düğünümüz için Rose Wedding Hall'u tercih ettiğimiz için çok mutluyuz. ❤️ Başından sonuna kadar her şeyle büyük bir özenle ilgilenen başta Yaren Hanım olmak üzere herkese çok teşekkür ederiz. Özellikle nedimemiz Şeyma Hanım'ın güler yüzü ve desteği bize kendimizi çok özel hissettirdi. Salon şefimize ve tüm ekibe de ayrıca teşekkür ederiz. En güzel günümüzü daha da güzelleştirdiler. Emeğinize sağlık, iyi ki varsınız.`,
  },
  {
    ad: 'Şule Gizlice',
    sube: 'Batıkent Şubesi',
    metin: `Hayatımızın en özel gününü rose wedding hall ivedik de gerçekleştirdiğimiz için çok şanslıyız. 13 Eylül de bu güzel günümüz sizlerin sayesinde mükemmelleşti. Salonun genişliği ve yüksekliği sayesinde gayet ferah bir ortam vardı. Tüm ekip gayet ilgililerdi. Ailelerimiz ve misafirlerimiz de memnun kaldılar. En önemlisi gelin ve damat olarak aylardır hazırlandığımız bu özel günümüz de biz mutlu ve memnun şekilde ayrıldık salonumuzdan. Öncelikle ilk günden bu güne detayları beraber planladığımız Yaren Hanım'a, düğün günümüzde bizimle ilgilenen Şef Hüseyin Bey'e, her an yanımda olup çıkan ufacık problemleri bile halleden Nedime Nurcan Hanım'a ve diğer geri kalan tüm ekibe özel teşekkürlerimi iletiyorum. Düğün süreci planlayan herkesin buraya bir şans vermesini isterimm🌸`,
  },
  {
    ad: 'Yağmur Önay',
    sube: 'Batıkent Şubesi',
    metin: `29.08.2026 tarihinde angela salonda düğünümüz gerçekleşti. Her şey o kadar muazzam oldu ki herhangi bir ufak aksaklık bile yaşanmadı. Resmen hayallerimin ötesinde bir düğün gerçekleştirildi. Benimde diğer gelinler gibi endişelerim vardı. Fakat daha salona girer girmez herkes o kadar samimi ve güler yüzlü yaklaştı ki tüm endişelerim sona erdi. Tüm Rose Wedding çalışanlarına sonsuz teşekkür ediyorum. Fotoğrafçı Osman Beye, Şefimize, DJye, Gelin koçuma ve Yaren hanıma düğün sürecinde bize gösterdikleri özen ve güler yüzlülükleri için ayrıca teşekkür ediyorum.`,
  },
  {
    ad: 'Zehra A',
    sube: 'Batıkent Şubesi',
    metin: `09.08.2026 tarihinde düğünümüz oldu ve her şey o kadar güzeldi ki tam istediğimiz gibi oldu her şey başta Savaş bey, Yaren hanım ve bütün çalışanlara çok teşekkür ederiz her zaman yanımızda oldular. Nedime Şeyma hanımda çok ilgili ve alakalıydı düğün süreci boyunca hep yanımdaydı ve çok güler yüzlüydü. Ekstradan kına ekibimine de çok teşekkür ederim. Tereddüt etmeden tercih edebileceğiniz mükemmel bir düğün salonu.`,
  },
  {
    ad: 'Zekiye Demirtepe',
    sube: 'Batıkent Şubesi',
    metin: `16 Ağustos'ta düğünümüzü burada gerçekleştirdik ve iyi ki tercih etmişiz. 🤍
Daha ilk görüşmemizden itibaren bizimle ilgilenen Yaren Hanım'a çok teşekkür ederiz. Bizi güler yüzle karşılayıp salonu gezdirdi, tüm sorularımızı sabırla cevapladı ve anlaşma sürecinden düğün günümüze kadar her zaman çok ilgiliydi. 🌸
Düğün günü ise Nurcan Hanım'ın ilgisi ve desteği sayesinde kendimizi çok güvende hissettik. Her detayla ilgilendi, bizi hiç yalnız bırakmadı ve en heyecanlı anlarımızda hep yanımızda oldu. 🤍
Salonun düzeni, çalışanların ilgisi ve organizasyonun kusursuz ilerlemesi de ayrıca çok güzeldi. En özel günümüzü güzelleştiren başta Yaren Hanım ve Nurcan Hanım olmak üzere tüm ekibe çok teşekkür ederiz. Gönül rahatlığıyla tavsiye ederiz. ✨`,
  },
  {
    ad: 'Zeynep Yıldırım',
    sube: 'Batıkent Şubesi',
    metin: `08.11.2026 günü, Hayatımızın en özel gününü kusursuz kılan düğün salonuna ve tüm ekibe sonsuz teşekkürler! Özellikle nedimemiz Nurcan Hanım; muhteşem enerjisi, güler yüzü, süreci en ince detayına kadar takibi ve kusursuz hizmetiyle bizi adeta bir prens/prenses gibi ağırladı. Yaren hanım sürekli takipteydi süreci. Fotoğrafçısından, Dj, şef, görevlilere kadar hepsi çok güler yüzlüydü. Yemekler çok lezzetliydi. Düğün salonu arayışındaysanız buraya gözünüz kapalı güvenebilirsiniz.`,
  },
  {
    ad: 'Zeynep Özdemir',
    sube: 'Batıkent Şubesi',
    metin: `Çalışanların gülen yüzü ve ilgileri için çok teşekkür ederim özellikle nedime hanım bir dakika olsun yanımdan ayrılmadı, ayrıca önceki planlamalarımızda ve bilgilendirmede kafamızda hiçbir soru işareti bırakmayan yönetime de çok teşekkürler biz salondan ve hizmetinden çok memnun kaldık.. ❤️`,
  },
  {
    ad: 'İrem Nur Koçak',
    sube: 'Batıkent Şubesi',
    metin: `Düğünümüzü 4. Kattaki Amore salonda gerçekleştirdik. Bu zamana kadar gördüğüm şık tasarımıyla iç ferahlatan en nezih salondu. Salonun zarifliği bir yana çalışanlar garsonlar o kadar ilgili ve alakalı ki tüm davetlilerimiz memnuniyetle ayrıldı. Benimle ilgilenen nedimem hiçbir saniye beni yanlız bırakmadı ve düğün bitene kadar benimle ilgilendi. Düğünüm hayallerimden bile daha güzel oldu. Teşekkürler Rose Wedding Hall`,
  },
  {
    ad: 'Beyza Turan',
    sube: 'Batıkent Şubesi',
    metin: `Her şey için çok teşekkür ederiz. Biz düğünümüzden çok memnunuz ve çok güzel ayrıldık. Yeni ama bir o kadar profesyonel bir ekip. Organizasyonlarına güvenebilirsiniz. Ayrıca güzel sözleriniz bizi çok mutlu etti 😊😊 teşekkür ederiz...`,
  },
  {
    ad: 'Aleyna Doğanay',
    sube: 'Batıkent Şubesi',
    metin: `Hayallerimdeki düğün…
Rose Wedding ailesi sayesinde hayallerimdeki düğünü 20.06.2026 tarihinde gerçekleştirdik. Yeni açılmış bir işletme olmasına rağmen organizasyon son derece profesyonel ve kusursuzdu. Sürecin başından sonuna kadar bizimle yakından ilgilenen Yaren Hanım ve Ömür Bey'e teşekkür ederiz. Özellikle nedimemiz Şeyma Hanım düğün günü her an yanımızdaydı; gelinliğimin kopan askısının dikilmesinden en ince detaylara kadar büyük bir özveriyle yardımcı oldu ve kendimizi çok rahat hissetmemizi sağladı.

Misafirlerimiz hem salonun atmosferinden hem de ikram edilen menüden oldukça memnun kaldılar. Ayrıca fotoğrafçımız Batuhan Bey de birbirinden güzel kareler yakalayarak en özel anlarımızı ölümsüzleştirdi.

Bu özel günümüzde emeği geçen tüm ekibe teşekkür ediyor, düğün salonu arayışında olan çiftlere gönül rahatlığıyla tavsiye ediyoruz.`,
  },
  {
    ad: 'Beyza Çiftci',
    sube: 'Batıkent Şubesi',
    metin: `Düğünümüzü burada gerçekleştirdik ve her şey tam istediğimiz gibi geçti. Organizasyonun başından sonuna kadar bizimle yakından ilgilenen Şeyma Hanım ve Ömür Bey'e özellikle teşekkür ederiz. Her konuda güler yüzlü, çözüm odaklı ve ilgili davrandılar. Salonun atmosferi, hizmet kalitesi ve ekibin profesyonelliği sayesinde hem biz hem de misafirlerimiz çok memnun kaldık. En özel günümüzü güzel anılarla yaşamamıza katkı sağlayan tüm ekibe teşekkür eder, gönül rahatlığıyla tavsiye ederiz.`,
  },
  {
    ad: 'Ahmet Can Güney',
    sube: 'Batıkent Şubesi',
    metin: `27 Hazirandaki düğün organizasyonumuz boyunca gösterilen ilgi ve özen için tüm ekibe teşekkür ederiz. Özellikle Şeyma Hanım ve Ömür Bey'in profesyonel yaklaşımı, çözüm odaklı tutumu ve ilgisi sayesinde her şey planlandığı gibi ilerledi. Salonun hizmet kalitesi ve organizasyon başarısı beklentilerimizi fazlasıyla karşıladı. Tereddüt etmeden tavsiye ederiz.`,
  },
  {
    ad: 'Berat Tuncay',
    sube: 'Batıkent Şubesi',
    metin: `28 Haziranda düğünümüz için tercih ettiğimiz ve asla pişman olmadığımız bir düğün oldu.
Düğünün en başından en sonuna kadar yanımızda olan ve her isteğimizi anında yerine getiren salon şefi Hüseyin Bey ve nedime Selda Hanım'a ayrıca teşekkürlerimi iletmek istiyorum. Gelen misafirlerimizin de yorumu düğünde hiçbir olumsuz durum görülmediği her şeyin çok güzel olduğu şeklindeydi. Yemekler sıcak gelmişti bunun için de mutfakta çalışan personellere ve yemek dağıtımı yapan personellere de ayrıca teşekkür ederiz. Henüz fotoğraflar elime ulaşmadı fakat kameradan baktığım kadarıyla fotoğraflar da çok güzel duruyor bunun için de Batuhan Bey'e teşekkür ederim.
Genel olarak teşekkür üzerine bir yorum oldu fakat her şey ayrı ayrı güzel olduğu ve memnun kaldığımız için aksi bir yorum olamazdı.`,
  },
  {
    ad: 'Duygu Çetinkaya',
    sube: 'Batıkent Şubesi',
    metin: `Hayatımızın en güzel gününü 26 temmuzdaki düğünümüz ile taçlandırdık başta yaren hanım savaş bey ve tabi ki ebru hanım olmak üzere herkes çok iyi ilgilendi özellikle düğünümde ebru hanım bir an olsun yanımdan ayrılmadı ve benim için unutulmaz bir gün oldu her şey için çok teşekkür ediyorum`,
  },
  {
    ad: 'Helin Erçin',
    sube: 'Batıkent Şubesi',
    metin: `30 mayıs çifti olarak. Düğün sürecimiz boyunca bize gösterdiğiniz ilgi, güler yüz ve samimiyet için çok teşekkür ederiz. İlk görüşmeden düğün günümüze kadar her konuda yanımızda oldunuz ve kendimizi çok rahat hissettik. Özellikle organizasyon sürecinde Yaren Hanımın ilgisi ve desteği, düğün gününde ise nedimemiz Şeyda Hanımın samimiyeti, güler yüzü ve her an yanımızda olması bizim için çok kıymetliydi. Yemekler taze ve çok lezzetliydi, ekip her ayrıntıyla özenle ilgilendi. Orkestraya da ayrıca bayıldık, sayenizde düğünümüz çok eğlenceli geçti ve misafirlerimiz mutlu ayrıldı. Bu özel günümüzde emeği geçen tüm ekibe gönülden teşekkür ediyor, evlenecek çiftlere gönül rahatlığıyla tavsiye ediyoruz. 🤍`,
  },
  {
    ad: 'Metehan Yüce',
    sube: 'Batıkent Şubesi',
    metin: `26 Haziranda düğünümüz oldu ve tahmin ettiğimizden çok çok çok daha iyi bir süreç geçirdik. Salonla ilk tanıştığımızdan düğün günümüze kadar yanımızda olan bir ekip vardı. O telaşın içinde eşimle her şey nasıl olacak nasıl yapacağız diye düşünürken her şey çoktan en ince ayrıntısına kadar düşünülmüştü. Yani kısacası tek kelimeyle mükemmel bir süreçti. En başından beri özellikle yanımızda olan Yaren hanıma sonrasında Savaş bey, Ömür bey, Serdar bey ve Şeyma hanım olmak üzere tüm ekibin eline sağlık her şey için teşekkür ederiz.`,
  },
  {
    ad: 'Şeymanur Çalışkan',
    sube: 'Batıkent Şubesi',
    metin: `13.06.2026 tarihinde Rose Wedding de düğünümüz gerçekleşti. Tarihimizi belirlediğimiz tarihten düğünümüze kadarki süreçte Yaren hanım ile iletişim halindeydik. Düğünümüze birkaç gün kala programımıza uygun bir günde salonumuzda provamızı gerçekleştirdik ve misafirlerimize ikram edeceğimiz yiyeceklerimizi tatmamıza olanak sağlanıp fikrimiz alındı. Düğün girişimizden dansımıza, konuklarımızı selamlamamıza, sahnedeki duruşumuza kadar her şeyin provasını tek tek almak bizi rahatlattı. Bu aşamalarda Yaren hanım bizimle özveri ile ilgilendi, kendisine ayrıca teşekkür ederiz. Ayrıca düğün günümüzde ihtiyacımız olan her anda yanımızda olan, heyecanımızı yatıştıran Şeyma hanıma da ilgi ve alakası sevecenliği samimiyeti için teşekkür etmek isteriz. Müzik koçu Serdar beye, salon şefine, orkestraya, fotoğrafçımıza, emeğiyle günümüzü güzelleştiren mutluluğumuzu paylaşan tüm salon çalışanlarına teşekkür ederiz. Düğün bitiminde salondan her şey içimize sinmiş ve mutlu ayrıldık. Özel bir günü için Rose Wedding'i değerlendirmeye alan herkese gönülden tavsiye ederiz.`,
  },
  {
    ad: 'Kürşat Tatlı',
    sube: 'Batıkent Şubesi',
    metin: `Düğünümüzü burada yaptık. Gerek Savaş Bey olsun gerek diğer arkadaşlar olsun inanılmaz yardımcı oldular. Kafamızda hiç bir soru işareti olmadan salona girdik. Özellikle nedime Şeyma Hanıma teşekkürlerimizi borç biliriz benimle ve eşimle kardeşi ile ilgilenir gibi ilgilendi.`,
  },
  {
    ad: 'Merve Nur Çiçek',
    sube: 'Batıkent Şubesi',
    metin: `Rose Wedding ailesi sayesinde düğünümüzü 04.10.2026 tarihinde gerçekleştirdik. Nedimem Nurcan hanım, salon şefi Hüseyin Bey ve Yaren hanıma teşekkür ederim. Nedimem bize her an yardımcı oldu ilgisinden dolayı teşekkür ederim... Tüm sürecimde yanımda oldu
Çok güzel ve ferah bir salon. Yeni açıldığı için biraz tedirginliklerim vardı ama herşey son derece kusursuz ve güzel ilerledi.
Fotoğrafçımız Batuhan Bey çekim sürecinde gayet ilgiliydi.
Düğüne gelen misafirlerimizin hepsi memnun ayrıldılar.
Düğün yapmayı düşünen herkese gönül rahatlığı ile tavsiye ederiz.
Emeği geçen herkese teşekkür ederiz ❣️`,
  },
  {
    ad: 'Mervehan Büşra Yiğit',
    sube: 'Batıkent Şubesi',
    metin: `09.08.2026 da düğünümüz gerçekleşti. Her anlamda ekipten çok memnun kaldık. Ekipteki baştan sona herkes işini çok iyi bir şekilde yerine getiriyor. Misafirlerimiz de salonun ihtişamını, ferahlığını, hizmetin kalitesi çok beğendiler. Gelin odasındaki o ince ayrıntılara kadar dikkat edilmesi takdire şayan. Nedimemiz Nurcan Hanım güler yüzlü ve güven veren bakışları ile her daim yanımızda hissettirdi. Gelin olarak her baktığımda bana bakıyor ve ihtiyaçlarımı hemen gideriyordu. Ona çok çok teşekkür ediyorum. Yaren hanımın sevecen ve nazik dili ile işini profesyonelce yapması ve bir sürü şey için çok teşekkür ediyorum. Yemeklerin lezzeti çok güzeldi. Henüz dış çekim yapmadık ama salon çekimlerinde bize destek sağlayan Batuhan beye de çok teşekkür ederiz. 🤍`,
  },
  {
    ad: 'Muhammed Yasir Doğan',
    sube: 'Batıkent Şubesi',
    metin: `14 Ağustosta düğünümüzü yaptık. Başta Yaren Hanım, Savaş Bey ve Caner Bey'e ilgi, alakası ve güler yüzlerini eksik etmedikleri için teşekkür ederiz. Organizasyon Şefi Hasan Bey, Gelin Nedimesi Nurcan hanıma düğün boyu bizi en güzel şekilde ağırlamalarından dolayı ayrıca teşekkür ederiz. Salon gerçekten çok güzel gelen tüm misafirlerimizden aynı yorumu aldık. Gönül rahatlığıyla tercih edebilirsiniz.`,
  },
  {
    ad: 'Narin',
    sube: 'Batıkent Şubesi',
    metin: `Her şey o kadar güzeldi ki masallardan çıkmış gibi hissettik. Caner beye, Yaren hanıma bize her an yardımcı olan nedime Nurcan hanıma fotoğraflarda daha çok gülümsememizi sağlayan Batuhan beye çok teşekkür ederiz ❤️`,
  },
  {
    ad: 'Nur',
    sube: 'Batıkent Şubesi',
    metin: `Harika bir salon herşey kusursuzdu tam hayalimdeki gibi bir düğün oldu. Düğün nedimem Nurcan hanım, Savaş bey, Yaren hanım, Hüseyin bey, DJ Serpil hanım ve diğer tüm ekip arkadaşlarınıza çok çok teşekkürler. yemeği tüm misafirlerimiz çok beğendi. sıkıntısız stressiz bir süreç isterseniz mutlaka tavsiyemdir. Salonun kolonsuz olması ve dekoru zaten muazzam. Fotoğrafçımız Batuhan beye de çok teşekkürler. Herkesin ellerine sağlık sayenizde günümüz harikaydı.`,
  },
  {
    ad: 'Oğuzhan Okur',
    sube: 'Batıkent Şubesi',
    metin: `Rose Wedding Hall İvedik Ailesine çok teşekkür ediyorum. Mutfağından müdürüne kadar, sorunsuz çok güzel bi düğün geçirdik. Savaş beyin ilk günden beri ağırlaması ve her konuda yardımcı olmasını es geçemem sonrasında yine nedime ablamız ve müşteri ilişkilerinde ki ablaya da teşekkür ediyorum. Son olarak günün yıldızı Hüseyin Şefime de Çok teşekkür ediyorum. Sazcı bey sizi de unutmadım 😜😜 🤍 Kısaca size heyecanınızı unutturup tamamen sizin gününüzün güzel bir tempoda gitmesi için elinden geleni yapıyorlar abla abi kardeş gibi ilgileniliyor ve salon muazzam...`,
  },
  {
    ad: 'Buket Anar',
    sube: 'Batıkent Şubesi',
    metin: `Rose Wedding Hall İvedik ailesine ❤️🌸

Hayatımızın en özel ve en anlamlı gününü Rose Wedding Hall İvedik'te gerçekleştirmiş olmanın mutluluğunu yaşıyoruz. Gecenin sonuna kadar gösterilen ilgi, alaka ve profesyonellik sayesinde hayallerimizin de ötesinde, unutulmaz bir düğün yaşadık.

Bu güzel gecenin kusursuz geçmesi için emeği geçen tüm ekibe gönülden teşekkür ederiz. Özellikle Şeyma Hanım ve Hüseyin Bey'e ayrı bir teşekkür borçluyuz. Gece boyunca bir an olsun yanımızdan ayrılmamaları, samimi ilgileri, güler yüzleri, enerjileri ve her ihtiyacımızda anında yanımızda olmaları bizi inanılmaz rahatlattı. En heyecanlı anlarımızda bile yanımızda olduklarını hissettirmeleri, her detayı özenle takip etmeleri ve içtenlikle destek olmaları bizim için çok kıymetliydi. İşlerini bu kadar severek ve özveriyle yapan insanlarla karşılaşmak gerçekten büyük bir şanstı.

Dış çekimimiz boyunca Batuhan Bey'in gösterdiği profesyonellik, samimiyet ve emek için de kendisine çok teşekkür ederiz. Çekim sırasında yarattığı rahat ve keyifli ortam sayesinde kendimizi çok iyi hissettik. Hem çekim sürecindeki yaklaşımı hem de ortaya çıkan fotoğraflar, bizim için harika birer hatıraya dönüştü. Sonuçlar hayal ettiğimizden de güzel, hatta beklentilerimizin üzerindeydi. Hayatımızın bu özel gününü böylesine güzel karelerle ölümsüzleştirdiği için kendisine ayrıca minnettarız.

Düğünümüzün her anında kendimizi özel hissetmemizi sağlayan, heyecanımızı paylaşan ve mutluluğumuza ortak olan başta salon yönetimi olmak üzere emeği geçen tüm ekibe sonsuz teşekkür ederiz. Sayenizde hayatımız boyunca unutamayacağımız, her hatırladığımızda yüzümüzde bir tebessüm oluşturacak harika anılar biriktirdik.

İyi ki yollarımız kesişmiş, iyi ki Rose Wedding Hall İvedik'i tercih etmişiz! Her şey için gönülden teşekkür ederiz. Şeyma Hanım, Hüseyin Bey ve Batuhan Bey; emekleriniz, ilginiz ve güzel enerjiniz için size ayrıca minnettarız. İyi ki varsınız! ❤️🌸
Buket ❤️ Sefa / 30.08.2026`,
  },
  {
    ad: 'Buse Yarkataş',
    sube: 'Batıkent Şubesi',
    metin: `⭐⭐⭐⭐⭐

Düğünümüzü 01.08.2026 tarihinde Rose Wedding'de yaptık Buse&Arif çifti her şey tam hayal ettiğimiz gibi geçti. Başta işletme sahipleri özellikle Yaren hanımcım ve tüm ekip olmak üzere herkes çok ilgili, güler yüzlü ve profesyoneldi. Nedimem Nurcan hanımm çok tatlı ve bi okadar ilgiliydi bize çok yardımcı oldu herşey kusursuzdu. Organizasyon boyunca hiçbir aksaklık yaşamadık. Salonun atmosferi, ikramlar ve hizmet kalitesi gerçekten çok güzeldi. Misafirlerimize ikram edilen Yemekler sıcacık ve çok lezzetliydi. Salonun fotoğrafcısı Osman bey dış çekimde bir okadar özenliydi harika kareler çıktı hem hızlı hem bukadar güzel fotoğraflar olması harikaydı çok teşekkür ediyorum kendisine buradan. Bu özel günümüzü unutulmaz kıldığınız için emeği geçen herkese gönülden teşekkür ederiz. Gönül rahatlığıyla tavsiye ederiz iyi ki yollarımız kesişti Rose wedding ailesi sevgilerr...`,
  },
  {
    ad: 'Ömer',
    sube: 'Batıkent Şubesi',
    metin: `Hayatımızın en özel gününü böylesine güzel ve unutulmaz hale getiren tüm ekibe gönülden teşekkür ederiz.

Düğünümüzün başından sonuna kadar her şey beklediğimizden çok daha güzel ve düzenli geçti. En ufak ayrıntıya kadar bizimle ilgilenmeleri sayesinde o günün heyecanını ve stresini neredeyse hiç yaşamadık.

Özellikle gelin nedimemiz Şeyma Hanım sahne şefi hüseyin beye Yaren hanıma ayrı bir teşekkür etmek istiyoruz. Güler yüzleri, ilgileri, profesyonellikleri ve bizi sürekli motive etmeleri sayesinde kendimizi çok rahat ve güvende hissettik. Her an yanımızda olup neye ihtiyacımız varsa düşünmeleri, bu özel günü bizim için kusursuz hale getirdi.

Emeği geçen tüm ekibe sonsuz teşekkür ederiz. Hayatının en özel gününü güvenilir, ilgili ve profesyonel bir ekiple geçirmek isteyen herkese gönül rahatlığıyla tavsiye ederiz. İyi ki sizi tercih etmişiz.
12 eylül
BÜŞRA&ÖMER`,
  },
  {
    ad: 'Elif Durmuş',
    sube: 'Batıkent Şubesi',
    metin: `26 Eylülde düğünümüzü gerçekleştirdik. Her şey çok güzeldi. İlgiden son derece memnunuz. Düğün salonunun önüne geldiğimiz andan çıkışta arabaya binene kadar yardımcı oldular. Salon zaten çok ferahtı gelen misafirlerimizde çok beğendi. Dj Serpil hanım da çok enerjikti enerjisi bizlere geçti istediğimiz şarkıları çaldı. Güzel bir düğün geçirmek isteyenlere gönül rahatlığıyla öneririz🤍`,
  },
  {
    ad: 'Erkut Acar',
    sube: 'Batıkent Şubesi',
    metin: `Şeyma Buse ve Erkut çifti olarak 4 Temmuz da düğünümüzü yaptık. İlk günden itibaren Yaren hanımın bize verdiği ilgi ve güven ile düğün stresini büyük ölçüde atlattık. Düğün günü ise Hüseyin Bey ve Selda hanım sayesinde her şey daha da kolaylaştı. Garsonundan temzilikçisine kadar bütün emekçilere teşekkürlerimizi sunarız.`,
  },
  {
    ad: 'Fatma Kamış',
    sube: 'Batıkent Şubesi',
    metin: `12.09.2026'da düğünümüzü Rose Wedding Hall İvedik'te gerçekleştirdiğimiz için çok mutluyuz.
Salon çok şık ve ferahtı. Ses ve ışık sistemi son derece başarılıydı. Süreçte emeği geçen ve düğünümüzü kusursuz kılan bütün ekibe gönülden teşekkür ederiz.
Müdür Yaren Hanım ve Caner bey sayesinde süreç bizim için son derece rahat ve huzurlu geçti.
Nedime Nurcan Hanım'a gece boyunca bir an bile yanımızdan ayrılmadan gösterdiği ilgi için minnettarız. Her ihtiyacımıza anında yetişerek içimizi çok rahatlattı.
Şef Hüseyin Bey ve ekibine; konuklarımıza sunulan lezzetli ikramlar, servis kalitesi ve gösterdikleri özen için teşekkür ederiz.
Fotoğrafçımız Batuhan ve Kaan Bey'e düğün sürecimiz boyunca gösterdiği özen için çok teşekkür ederiz. Batuhan Bey'e dış çekim sırasında gösterdiği samimiyet ve emeği için ayrıca teşekkür ederiz.
Başta Yaren Hanım, Nurcan Hanım, Batuhan Bey ve Hüseyin Şef olmak üzere bu güzel gecede emeği geçen tüm Rose Wedding Hall çalışanlarına canı gönülden teşekkür ederiz.
Düğün yapmayı düşünen herkese gönül rahatlığıyla tavsiye ediyoruz. 😊`,
  },
  {
    ad: 'Sezer İkiz',
    sube: 'Batıkent Şubesi',
    metin: `15 kasım tarihinde düğün organizasyonumuzu gerçekleştirdik gerçekten çok memnun kaldık organizasyon tertip düzen akış kusursuz oldu aklımızda olmalıydı dediğimiz hiçbirşey yoktu özellikle nurcan hanıma hüseyin beye ilgilerinden dolayı teşekkür ediyoruz`,
  },
  {
    ad: 'Fethiye Aydın',
    sube: 'Batıkent Şubesi',
    metin: `15.11.2026 tarihinde Fethiye&Sezer çifti olarak amore salonda düğünümüzü gerçekleştirdik. Hem düğün hem kına organizasyonumuz oldukça güzel geçti. Her şey beklediğimizden güzeldi ve çokça içimize sindi.
Salona görüşmeye geldiğimiz andan itibaren herkes çok güleryüzlü ve ilgiliydi. Düğün süreci boyunca bu ilgi üzerimizden hiç eksik olmadı. Sürecimiz çok kusursuz ve düzenli ilerledi. Aklımıza takılan içimize sinmeyen hiç bir şey olmadı.
Misafirlerimiz salonu çok beğendi. Atmosfer, akış, müzikler, yemekler ve garsonlar hepsi çok çok güzeldi.
Başta Nurcan hanım ve Hüseyin şef olmak üzere tüm ekibe çok teşekkür ederiz. Nurcan hanım gelin arabasından indiğim andan itibaren çok ilgiliydi. Her anımda yanımda oldu ve güleryüzünü hiç eksik etmedi. Kendisine ayriyeten teşekkür ederim❤️
Bu özel günümüzün bu kadar güzel geçmesinde emeği olan herkese teşekkür ederiz🙏🏻`,
  },
  {
    ad: 'G. K.',
    sube: 'Batıkent Şubesi',
    metin: `4 Eylül'de hayatımızın en özel ve en güzel günlerinden biri olan düğünümüzü Rose Wedding Hall İvedik Amore Salon'da gerçekleştirdik. Düğünümüzün ilk hazırlık aşamasından gecenin sonuna kadar kendimizi hiç yalnız hissetmedik. Her detayla büyük bir özenle ilgilenildi. Özellikle en başından beri bizimle ilgilenen Yaren Hanım'a ayrı bir teşekkür etmek istiyorum. Her sorumuzda yanımızda olması, ilgisi ve güler yüzü sayesinde düğün sürecimiz bizim için çok daha güzel ve huzurlu geçti. Düğün gecemizde nedimemiz Nurcan Hanım'ın ilgisi ve desteği de benim için çok kıymetliydi. Gelin olarak o yoğunlukta insanın yanında böyle ilgili ve güler yüzlü birinin olması gerçekten büyük rahatlık. Mutfak şefi Bülent Bey'e ve salon şefleri Ömür Bey ile Hüseyin Bey'e de emekleri ve özverileri için çok teşekkür ederiz. Yemekler de gerçekten çok lezzetliydi.. Fotoğrafçımız Batuhan Bey'e de ayrıca teşekkür etmek istiyorum. En özel anlarımızı yakalaması, ilgisi ve profesyonelliği sayesinde düğünümüzden geriye baktıkça bizi o geceye götürecek çok güzel anılarımız oldu. Rose Wedding Hall İvedik Amore Salon ekibine gönülden teşekkür ederiz. Bizim için sadece bir düğün salonu değil, hayatımızın en önemli günlerinden birine eşlik eden ve bu günü güzelleştiren bir ekip oldular. Başta Yaren Hanım olmak üzere; Nurcan Hanım'a, Bülent Bey'e, Ömür Bey'e, Hüseyin Bey'e, Batuhan Bey'e ve emeği geçen tüm ekibe sonsuz teşekkürler. 🌸

İyi ki sizi tercih etmişiz. İyi ki bu güzel günümüzü sizinle paylaşmışız. Hayatımızın en güzel gecelerinden birini bize yaşattığınız için çok teşekkür ederiz. 🤍✨`,
  },
  {
    ad: 'Beyza Demirturan',
    sube: 'Batıkent Şubesi',
    metin: `Öncelikle Yaren Hanım'a ve Savaş Bey'e teşekkür ediyoruz. Düğün öncesinde Hem fiyat konusunda hem de ikramlar konusunda çok yardımcı oldular. Düğünümüz kırmızı et menülüydü. İkramlar kusursuz ve yeterliydi. Düğün pastası klasik düğün pastalarına göre farklıydı ve lezzetliydi. Düğünümüzle alakalı istediğimiz bütün detayları Özenle Gerçekleştirdiler. Nedimemiz Şeyma Hanım'a DJimiz Murat Bey'e Ve şefe aynı zamanda Yaren Hanım'a teşekkür ediyoruz. Gönlünüz rahat bir şekilde Burayı tercih edebilirsiniz. Düğün öncesi ve düğün sırasında prova imkanı sundukları için de ayrıca minnettarız... kırmızı et menüsünü ilk biz organize ettiğimiz için diğer şubelerinde menü tanımı yapmamızı sağladılar. Aynı şekilde daha önce orada yapılmış bir düğüne Katılmamızı sağladılar. Yeni açılmış olmasına rağmen her şey çok profesyonelce. Gelin odası çok özenli...`,
  },
  {
    ad: 'İbrahim Toraman',
    sube: 'Batıkent Şubesi',
    metin: `5 Nisan tarihinde oldu düğünümüz. Orkestradan tutun nedime hanımefendiye kadar kusursuz bir hizmet aldık. Bu özel günümüzü çok daha özel ve anlamlı hale getiren Rose Wedding Hall İvedik ailesine içten teşekkürlerimi borç bilirim. Oktay Bey'e de desteklerinden dolayı teşekkür ederiz. Bir ömür saklayacağımız bu güzel anılara ev sahipliği yapan herkesi selamlıyorum. Selametle kalın.`,
  },
  {
    ad: 'Kübra Aksoy',
    sube: 'Batıkent Şubesi',
    metin: `Düğünüm bu sene olacak. Düğün salonuna gittimizde henüz inşaat halindeydi ve biz ekibe güvenerek hatta inşaat haline bile hayran kalarak anlaşma sağladık. Salon tamamlandığında tekrar ziyaret ettiğimizde bize taahhüt edilen her şeyin eksiksiz yerine getirildiğini ve beklediğimizden çok daha güzel olduğunu gördük. Bizim yerimize her şeyi düşünmüşlerdi: gelinlikçimiz, kuaförümüz, fotoğrafçımız ve hatta dans kursumuza kadar planlanmıştı. Düğün tarihimize kadar bize sundukları en önemli şey stressiz bir süreçti. Tüm ekibe bizlere verdikleri güven için teşekkür ederiz. ❤️`,
  },
  {
    ad: 'Leyla Güneş',
    sube: 'Batıkent Şubesi',
    metin: `Normalde bir düğünde en çok gelin her şeyi kendine dert eder ama bir gelin olarak o kadar mutlu ayrıldım ki salondan her şey dört dörtlüktü Yaren hanım başta olmak üzere nedimem Şeyma Hanım'a ve tüm ekibe sonsuz şükranlarımı sunarım. Gelen misafirlerimiz akrabalarımız dostlarımız herkes mutlu ayrıldı bundan sonraki her sorana önereceğim bir salon ve Unutmadan müzisyen ekibine de ayrıca teşekkür ederim elinize emeğinize sağlık çok güzel bir düğün oldu`,
  },
  {
    ad: 'Nazife Özcan',
    sube: 'Batıkent Şubesi',
    metin: `09.04.2026 günü kına gecesi için tercih ettim. Düğün salonumu tutmamış olsaydım düğünümü de kesinlikle burada yapmak isterdim. Nedimem şeyma hanım mükemmel derecede ilgili alakalı her konuda profesyonel. Daha salona girmeden şeyma hanım beni arayıp salona yaklaştığımda beni karşılayacağını söyledi bu davranış çok hoşuma gitti. Yaren hanım da her konuda yardımcı oldu. Herkes çok ilgili alakalı beklediğimin 4-5 kat üstünde bir kına gecesi geçirdim ve çok eğlendim. Teşekkürler.`,
  },
  {
    ad: 'Hayrunnisa Akyürek',
    sube: 'Batıkent Şubesi',
    metin: `2 mayıs cumartesi günü angel salonda düğünüm oldu. Başından beri herkes çok ilgiliydi. Yaren hanım nedime şeyma hanım caner bey ve arka tarafta emeği geçen herkese ayrı ayrı teşekkür ederiz. Bizim dışımızda aileler ve gelen misafirler bile çok memnun kalmışlar. Herkese gözümüz kapalı tavsiye edebiliriz.`,
  },
  {
    ad: 'Gülben Türker',
    sube: 'Batıkent Şubesi',
    metin: `29 ağustos tarihinde bu salonda düğünüm oldu. Bütün süreçlerim gerçekten çok güzel geçti. Hiçbir aksama olmadan her şey pürüzsüz bir şekilde oldu. Özellikle nedimem nurcan hanıma çok teşekkür ediyorum gerçekten her konuda kusursuz bir şekilde yardımcı oldu. Hüseyin bey'e Musa bey'e ve yaren hanıma da ilgilerinden dolayı çok teşekkür ederim çok güzel bir gündü ❤️`,
  },
  {
    ad: 'Gülseren & Ramazan',
    sube: 'Batıkent Şubesi',
    metin: `merhabalar Gülseren & Ramazan çifti olarak 04.09.2026 da amore salonda düğünümüz gerçekleşti başından sonuna kadar bize ev sahipliği yapan rose wedding hall ailesini çok teşekkür ederiz ilk görüşme anından düğünün bitimine ve sonrası da dahil olmak üzere profesyonelliliği güler yüzü ve samimiyeti için Yaren hanım ve ekibine çok teşekkür ederiz. Salonun ferahlığı, temizliği, ikramlıkların lezzeti, tazeliği çalışan arkadaşların güler yüzlülüğü müzik şefi ve salon şefinin organizasyon yönetimi planlama ve programlama becerileri nedimemin yakın ilgisi ve alakasından dolayı çok çok çok teşekkür ederim. Bu özel gecemizi en güzel şekilde geçirmemizi sağlayan bizi kral ve kraliçe gibi hissettirip emeği geçen tüm çalışanlara çok teşekkür ederiz iyi ki ROSE.`,
  },
  {
    ad: 'Hamdi Yusufhan',
    sube: 'Batıkent Şubesi',
    metin: `Geçen hafta düğün organizasyonumuzu Rose Wedding Hall İvedik'te gerçekleştirdik. Salonun ambiyansı ve kolonsuz oluşu bir çok misafirimizi de hayran bıraktı. Salon şefi Hüseyin Bey, nedime Şeyma Hanım, fotoğrafçı Batuhan Bey ve yönetici Yaren Hanım'ın ilgili yaklaşımları düğünün stresini aldığı gibi aynı zamanda bize eşsiz bir düğün fırsatı sundu. Emeği geçenlere tekrardan teşekkürler`,
  },
  {
    ad: 'Hasan Bilal',
    sube: 'Batıkent Şubesi',
    metin: `7 Ağustos tarihinde gerçekleşen düğünümüzde her şey sorunsuz ilerledi. Düğünün tüm detayları ile ilgilenen başta Yaren Hanım, Caner Bey ve Hüseyin Beye yardımlarından ötürü teşekkür ederiz. Nedimemiz Nurcan Hanım ve fotoğrafçımız Batuhan Beye samimiyetlerinden ve ilgilerinden ötürü ayrıca teşekkür ederiz.`,
  },
  {
    ad: 'İmge & Mustafa',
    sube: 'Batıkent Şubesi',
    metin: `Selamlar merhabalar dün 13.09.2026 imge&Mustafa tarihinde yaptığımız düğünümüzde tümmmm katkılarından dolayı Rose weeding Hall tüm çalışanlarına teşekkür ederiz en başından itibaren bizimle yakından ilginen ve ilgisini hiç eksik etmeyen şeyma hanıma sonsuz teşekkürlerimizi sunuyoruz salona geldiğimiz andan itibaren herşeyimize çok büyük destek oldular herşey düzenli sistemli ve düşündüğümüzden çok çok profesyonel ilerledi ayrıca dış çekimimiz yapan Batuhan bey ve ekibinede sonsuz teşekkür ederiz bizleri sürekli rahatlattı harika unutulmayacak anlar çekti merakla bekliyoruz 🙏salonun temizliği yemeklerimizin jelatinler içinde gelmesi misafirlere gösterilen özen bizleri ayrıca mest etti 😊🙏iyiki burada yapmışız düğünümüzü 🤩🤩🤩🤩❤️❤️❤️❤️`,
  },
  {
    ad: 'Burak Aydın',
    sube: 'Eryaman Şubesi',
    metin: `Aslında düğün yapmak isteyen biri değildim, ama bu yola çıktıktan sonra gördüm ki iyi ki yapmışız. Düğün bittiğinde üzerimden kocaman bir yük kalktı ve kendimi inanılmaz mutlu, huzurlu hissettim. O gün bizimle birlikte düşünen, her detayı tek tek planlayan, yanımızda olan harika bir ekip vardı.

Esra Hanım çoğu zaman sanki aklımızdan geçenleri okuyup o an neye ihtiyacımız varsa onu yaptı. Ömür Bey aynı şekilde, en ufak anı bile güzelleştiren desteğiyle hep yanımızdaydı. Orkestra ise bambaşkaydı; enerjisiyle, anlık akışlara uyumuyla düğünü unutulmaz bir hale getirdi.

Ve tabii ki en başından beri her aşamada yanımızda olan, bizi özel hissettiren Yunus Bey'e ayrı bir teşekkür borçluyuz.

Kısacası hiç düğün istemeyerek çıktığım bu yolda, düğün günü hayallerimizin bile ötesinde bir mutluluk yaşadık.`,
  },
  {
    ad: 'Mehmet Ali Usta',
    sube: 'Eryaman Şubesi',
    metin: `16.08.2025 tarihinde düğünümüzü gerçekleştirdik. Gelen tüm yorumları düğün olana dek okuduk. Tüm yorumların pozitif olması bizleri şaşırtmıştı. Düğün salonuna girmeden Esra Hanımın bizleri karşılayacağı için aramasıyla her şey güzel şekilde başladı. Tüm düğün boyunca yanımızdaydı ve bize düşünecek stres yapacak hiç bir şey bırakmadı sağolsun. Düğünün akışı, her an bizleri gözleriyle takip edip oynarken su dahi getirdi. Bütün çalışanlar çok çok nazik ve kibar insanlar. Kimseye bir şey anlatmak zorunda kalmıyorsunuz orkestra dahil herkes sizin gözünüzün içine bakarak tepkinize göre istediklerinizi yapıyor. Bütün misafirler ve anne babalarımız dahil herkes çok memnun olduğunu dile getirdi. Eminim akrabalarım arasından burada düğününü yapacak çok insan olacaktır. Kendilerine bizlere olan ilgileri ve bu güzel gün için çok teşekkür ediyorum tekrardan. Bu kadar güzel bir işletmenin ve nazik yetkin çalışanların kendileri gibi insanlarla karşılacağına eminim.`,
  },
  {
    ad: 'Ferhan Özkan',
    sube: 'Eryaman Şubesi',
    metin: `20 ağustosta hem kına hem düğün merasimimizi bu salonda gerçekleştirdik. Salon ilk görüşmeye gittiğimiz andan başlayıp düğün bitip çıktığımız an dahil ilgi alaka olarak olağan üstü idi. Ekip çalışmaları ve profesyonellikleri her hallerinden belliydi. Hem hiç bir isteğimizi kırmadılar hem de vakitleri büyük bir özenle ayarlayarak hem düğün hem kınamızın çok güzel geçmesini sağladılar. Profesyonelleği hep çözüm odaklı olması, ekibi çok düzgün bir şekilde yönetmesinden dolayı Ömür Bey'e, tüm süreç boyunca destek olan Sevda Hanıma çok teşekkür ederiz. Nedimem Esra Hanıma ayrıca teşekkürü bir borç bilirim. Süreç boyunca başımı her çevirdiğimde yanımda olması, sakinliği, süreç yönetimi harika idi. Orda tüm stresimi şuan ne olacak telaşımı aklımdan tamamen sildi. Düğünü kendi düğünü gibi benimsedi sanki çok önceden tanıdığım biri gibiydi. Gönül rahatlığı ile tercih edebilirsiniz. Tüm ekibe sevgiler`,
  },
  {
    ad: 'Mehmet',
    sube: 'Eryaman Şubesi',
    metin: `Geçtiğimiz ay düğünümüzü böylesine Efsane bir Salonda yapmış olmaktan mutluluk duyduğumuzu belirterek yorumuma başlamak isterim :)
En özel günümüzde bu kadar iyi bi tercih daha olamazdı. Esra hanım Ömür bey sizlere milyonlarca kez teşekkür ederim kendi adıma. Muazzam ilgilendiler, hiçbişeyimizi eksik etmediler ve ne zaman arkamıza baksak hep ordalardı, bizi hiç yalnız bırakmadılar. Gelin & damat olarak bizi bu kadar evimizde hissettirdikleri için çok teşekkür ederiz. İyi ki varlar. Acaba mı diyen bütün çiftlere şiddetle tavsiye ederiz, tarihinizi alın hazırlanıp gelin gerisini onlara bırakın rüya gibi bir gece yaşayacaklarını o kadar eminizki 🙏✨✨✨`,
  },
  {
    ad: 'Engin Karakuş',
    sube: 'Eryaman Şubesi',
    metin: `Düğünümüzü burada 20 Eylül de Angel salonda yaptık. Salon geniş ve ferahtı. İçeriye girince insanın içi açılıyor ve görünümü gayet şık. Pist ortada yer alıyor ve bu sayede tüm konuklar pisti rahatça görebiliyor. Kolonsuz olması da avantajdı. Bizimle ilk olarak Oktay Bey ilgilendi. Her detayı teker teker anlattı. Düğünden önce provalarda detayların üstünden tekrar geçtiler ve aklımızdaki tüm soru işaretlerini çözdüler. Bu zorlu ve karmaşık süreçte böyle bir ekiple çalışmak bizi rahatlattı. Düğün günü kapıda bizi karşıladığı andan salondan ayrılış anımıza kadar yanımızda bulunup bize her konuda yardımcı olan Yunus beye ve eşimin nedimesi Şeyma hanıma çok çok teşekkür ederiz. Heyecanımıza gerçekten ortak olup bizi sakinleştirdiler ve kontrolü her zaman ellerinde tuttular. İkramlık olarak ordövr tabağı tercih etmiştik. İkramlıklardan gelen misafirlerimizin memnun kaldığı dönütünü aldık. Pasta da taze ve lezzetliydi. Sınırsız içecek ikramı mevcuttu. Orkestra konusunda sorun yaşamadık. Orkestra şefi sürekli bizimle göz irtibatı kurdu ve kontrolü sağladı. Fotoğrafçımız her anı yakaladı. Tüm ekibe bu özel ve güzel günümüzde bize ellerinden geleni yaptıkları için çok teşekkür ederiz. Salonu ve ekibi herkese öneriyoruz :)`,
  },
  {
    ad: 'Murat Ergün',
    sube: 'Eryaman Şubesi',
    metin: `Düğünümüzü 25.10.2025 tarihinde yemekli olarak Amor salonda yaptık. Ve iyi ki burada yaptık... Herşey Beklentimizin üzerindeydi. Salon ambiansı, dekorları, masa düzeni ve konseptleri, servisler, yemek lezzetleri (aşçı ve mutfak özellikle mükemmeldi), temizlik ve hijyen olarak çok itinalı ve özenliydi bütün personeller.. Müzisyen arkadaşlarımızın repertuarı çok iyidi, hiçbir isteğimizi geri çevirmediler.. Karşılama ve servis personelleri çok tecrübeliler. İlgi, alaka ve gösterdikleri nezaket için sonsuz teşekkürler 🙏 Düğünün en başından, salondan çıkana kadar, (keşke bu olmasaydı ya da keşke şu da olsaydı dediğimiz bir tek birşey yaşamadık) Hem ailemiz, hem de misafirlerimiz olarak çok memnun kaldık ve çok güzel uğurlandık... Öncelikle böyle güzel, tecrübeli ve profesyonel bir ekip kurduğu için, ve bize gösterdiği samimi ilgi alakadan dolayı Oktay Bey ve Yunus Emre Bey'e, bizi ve misafirlerimizi çok samimi, nezaketle kabul edip ve uğurlayan organizatörümüz Sevda Hanım ve Buse Hanım'a, her saniye yanıbaşımızda bulunan, adeta gölgemiz olan ve elimizi birşeye değdirmeyen Ebru Hanım ve Orhan Bey'e, her halimizi, anımızı yakalamaya çalışan fotoğrafçımız Ceren Hanım'a, Hasan Bey'e, hiçbir isteğimizi geri çevirmeyen sahne sanatçılarımıza sonsuz teşekkürler.. 🙏🙏💐
Emeği geçen bütün çalışan arkadaşlarımıza sonsuz teşekkürler...🙏💐😊 Hayatınızın en mutlu gününü Rose Wedding Hall ve Ekibi ile taçlandırın... Asla pişman olmayacaksınız..`,
  },
  {
    ad: 'Zehra Kurt',
    sube: 'Eryaman Şubesi',
    metin: `08.08.2025 tarihinde hem düğünümüz hem kınamızı Rose Wedding Angel Salonunda gerçekleştirdik. Öncelikle tüm gün bizimle ilgilenen, her anımızı kolaylaştıran, günümüzün güzel geçmesini sağlayan güler yüzlü Esra hanıma çok teşekkür ederiz, her anımızda yanımızda olup mükemmel bir gün geçirmemizi sağladı. Orkestra şefi Murat bey, ömür bey ve tüm ekip o kadar ilgili ve o kadar güler yüz ile karşılayıp tüm isteklerimizi hayallerimizden de öteye taşıdılar. Atmosfer, mekan, orkestra, yemekler, organizasyon her şey mükemmeldi beklentimizden çok daha fazlasıydı. Kına organizasyonu sevda hanım ve nedimeler ise çok ilgili ve çok güler yüzlülerdi, heyecanımıza ortak olup tüm anlarımızı en keyifli şekilde geçirmemizi sağladılar. Her şey mükemmeldi. Yunus beye de taşıdığı vizyona, gösterdiği ilgi ve güler yüze ve harika ekibine çok teşekkür ederiz. Bize ve misafirlerimize verilen hizmet ve sınırsız eğlence sağlayan tüm ekibe teşekkür ederiz. Kesinlikle Rose Wedding Ailesi farkı.`,
  },
  {
    ad: 'Amine Dilan Çelik',
    sube: 'Eryaman Şubesi',
    metin: `5 Aralıkta düğünümüzü Rose Wedding Hall'da yaptık. Başlangıçtan sonuna kadar gerek verdikleri emekler, bize gösterilen özen, sahip oldukları enerji mükemmeldi. Düğün hakkında çok kesin bilgi ve fikirlerimiz olmamasına rağmen bize o kadar güzel rehberlik edildi ki tek bir şeyden bile endişe etmedik düğün öncesi ve sırasında. Hem düğün sürecinde hem de afterparty'de misafirlerimiz inanılmaz güzel ağırlandı. Herkes hizmetten, yemeklerden, düğünden çok memnun kaldıklarını söylediler. Fotoğrafçımıza heyecanı ve profesyonelliği için, nedimem Şeyma hanıma benim stresime, heyecanıma rağmen mükemmel bir şekilde yardımcı olduğu için çok teşekkür ederim. Bize çok yardımcı olan Djimize, düğün sürecimizi eksiksiz bir şekilde planlayan ve yöneten Buse Hanım ve Yunus Bey'e ve diğer emeği geçen bütün herkese de teşekkürler bize inanılmaz bir düğün yaşattıkları için. ❤️`,
  },
  {
    ad: 'Ayşe Demiral Köktürk',
    sube: 'Eryaman Şubesi',
    metin: `Düğünümüz için salon bakmaktan yorulduğumuz bir anda tevafuk eseri girip fiyat alalım demiştik. İlk girdiğimiz andan itibaren profesyonel yaklaşım ve salonun güzelliğine hayran kaldık ve düğünümüzü burada yaptık. Düğün günü her şey su gibi aktı. Düğünden haftalar öncesinde düğün provasına çağrıldık. Düğün gününe kadar bütün detaylar çok özenli bir şekilde planlandı. Düğün günü misafirleri karşılamak için erken giden ailelerimize kahvaltı yaptınız mı hemen getirelim diye teklif edilmesi de çok hoştu gerçekten. Gelin odasında bizimle çok güzel ilgilenildi. Özellikle nedimem Şeyma hanım o kadar kibar ve tatlı bir insan ki o gün ailemden biri gibi benimle ilgilendi. Fotoğrafçı arkadaşlar harika çekimler yaptı. Misafirlerimiz bile ilk defa bi düğün salonundaki fotoğrafların bu kadar kaliteli ve güzel olmasına şaşırdılar. Yemeklerimiz ve servis zaten çok güzeldi. Biz baştan sona çok memnun kaldık. Bu zorlu düğün sürecinde mekan arayan herkese tavsiye ederim. Emekleri için ve en güzel günümüzü güzel hatırlamamıza vesile oldukları için bütün Rose Wedding Hall ailesine teşekkür ederim.`,
  },
  {
    ad: 'Aysu',
    sube: 'Batıkent Şubesi',
    metin: `18 Temmuz'daki düğünümüz için bu mekanı tercih ettik ve iyi ki de tercih etmişiz! Öncelikle Savaş Bey'e ve Yaren Hanım'a tüm ilgi ve alakaları için çok teşekkür ederiz. Nedimemiz Şeyma Hanım ise gerçekten çok profesyonel, güler yüzlü ve her konuda ilgiliydi. Sayesinde düğün günü hiçbir şeyi düşünmek zorunda kalmadım; her şeyle özenle ilgilendi ve kendimi çok rahat hissettim.
Salonun yeni açılmış olması nedeniyle başlangıçta bazı tereddütlerimiz vardı ancak hem biz hem de tüm misafirlerimiz mekandan çok memnun ayrıldık. Her şey harikaydı, çok eğlendik ve hayal ettiğimizden de güzel bir gün geçirdik.
Salonun konsepti de gerçekten çok güzel. Özellikle kolon olmaması ve tavanın yüksekliği mekanı oldukça ferah gösteriyor ve çok büyük bir avantaj sağlıyor.
Düğünümüzü burada yaptığımız için çok mutluyuz. Emeği geçen herkese tekrar teşekkür ederiz. Gönül rahatlığıyla herkese tavsiye ediyoruz!`,
  },
  {
    ad: 'Can Değirmencioğlu',
    sube: 'Batıkent Şubesi',
    metin: `Bu özel günümüzü kusursuz kıldığınız için hepinize çok teşekkür ederiz. Özellikle nedime Nurcan Hanım'ın ilgi ve güler yüzü ile salon şefi Hüseyin Bey'in profesyonel ve titiz yönetimi bizi ve misafirlerimizi çok memnun etti. Her şey harikaydı, emeklerinize sağlık!`,
  },
  {
    ad: 'Cansu & Emre',
    sube: 'Batıkent Şubesi',
    metin: `Mekanın tavan yüksekliği ve ferahlığı içeri girer girmez etkiliyor insanı. Basık, karanlık düğün salonlarından değil. Yeni yapıldığı için dekorasyonu da çok modern, demode durmuyor. Fotoğraflarda çok güzel çıkacağına eminiz.`,
  },
  {
    ad: 'Berfin Karagözoğlu',
    sube: 'Batıkent Şubesi',
    metin: `4 Nisan cumartesi günü kardeşimin düğünüyle ilk açılışı yapan ama en ufak bir kusuru olmayan hizmeti, güler yüzü, tatlı dilleriyle tüm misafirlerimizin mutlu bir düğün geçirmesini sağlayan, mutfağından oyun alanına, gelin karşılamasından gelin uğurlamasına kadar her şeyde bizi yüzde yüz memnun eden Rose Wedding Hall İvedik ailesine sonsuz teşekkür ediyoruz. Oktay Bey'in her şeyin kusursuz olması için çabalamasına, kına organizasyonunun mükemmel kızlarına, kostümlerine ve gösterilerine, nedimemizin güler yüzüne, her şeyi bizim istediğimiz gibi yapmasına, garson arkadaşların hızına ve güler yüzüne hayran kaldık. İyi ki güvenmişiz, iyi ki burası olması için ısrar etmişiz, her şey dört dörtlüktü. Her şey için çok teşekkür ederiz; oyun ablası, orkestra ve daha sayamadığım herkese sonsuz teşekkür ederiz.`,
  },
  {
    ad: 'Ayşenur D.',
    sube: 'Batıkent Şubesi',
    metin: `Kahkaha dolu bir dış çekim ile başlayan günümüze sizin, ekibinizin ve güler yüzlü nedimeniz ile devam eden harika bir gündü. Kapıda karşılamanız, misafirlerimize olan ilginiz, servisinizin eksiksiz ve hızlı olması, düğün salonu sahiplerinin bile düğün esnasında bir eksiklik olmasın diye salonda bulunmaları, nedimenin her an yanımda olması, heyecanımı yatıştırması, orkestranın gözünün sürekli üzerimizde olması, bir göz hareketimizden bile ne demek istediğimizi anlaması, yemeklerin tatlarının güzelliği... Daha söylenecek o kadar çok şey var ki yazsam buraya sığması imkansız. Bu mutlu günümüzün musmutlu bir gün olmasını sağlayan Batuhan Ağca Photographer'a ve siz değerli Rose Wedding Hall ekibine teşekkür ederiz.`,
  },
];

export default yorumlar;
