// ===== data.js: Müze metinleri, harita, kaynakça ve oyun soruları =====
// Kural: Her bilgi bir kaynak kodu (K1...) taşır. "Ekip yorumu" etiketli kısımlar kaynak değil analizdir.
// K8 ve K9 yapay zekâ destekli ansiklopedi maddeleridir (ikincil); künyeleri birincil kaynaklardan doğrulanmalıdır.
const KAYNAKCA={
K1:"Şişmanoğlu Şimşek, Şehnaz. “Türkçe ve Yunanca Kaynaklarda Karakoncolos / Kalikancaros İnancı.” Millî Folklor 120 (2018): 184–197.",
K2:"Yıldırım, Hacı Mehmet ve Emine Eskin. “Ortak Balkan Kültürü Bocuk Gecesinin Korku Folkloru ve Korku Turizmi Açısından Değerlendirilmesi.” Kültür Araştırmaları Dergisi 25 (2025): 195–225.",
K3:"Kanbir, Ayşe Eren. “New Year Celebrations as a Cultural Heritage in Trabzon: Kalandar Tradition.” International Journal of Economics, Politics, Humanities & Social Sciences 8 (2025): 264–276.",
K4:"Yılmaz, Gökçehan Aysel. “Klasik Türk Edebiyatında Koncolos İnanışı.” Korkut Ata Türkiyat Araştırmaları Dergisi 8 (2022): 538–547.",
K5:"Akelma, Şeyma. “Evliya Çelebi Seyahatnâmesi ve Saltuknâme’de Cadı Motifi Üzerine Karşılaştırmalı Bir İnceleme.” Hacettepe Üniv. Edebiyat Fak. Dergisi 42/2 (2025): 676–687.",
K6:"Duvarcı, Ayşe. “Türklerde Tabiat Üstü Varlıklar ve Bunlarla İlgili Kabuller, İnanmalar, Uygulamalar.” bilig 32 (2005): 125–139.",
K7:"T.C. Kültür ve Turizm Bakanlığı. “Karakoncolos.” Türkiye Kültür Portalı (kulturportali.gov.tr).",
K8:"“Karakoncolos.” KÜRE Ansiklopedi (kureansiklopedi.com). İkincil kaynak, yapay zekâ destekli madde.",
K9:"“Kalandar Gecesi.” KÜRE Ansiklopedi (kureansiklopedi.com). İkincil kaynak.",
K10:"“Trabzon’da coşkulu ‘Kalandar’ kutlaması.” DHA (dha.com.tr). Haber kaydı.",
K11:"“Sürmene’de kahkaha gecesi.” Halk TV (halktv.com.tr). Haber kaydı.",
K12:"“‘Karakoncolos’ efsanesi başladı!” İstiklal (istiklal.com.tr). Haber kaydı, düşük kanıt düzeyi.",
K13:"“Apolas’ın ‘Kalandar’ı.” bianet (bianet.org). Özhan Öztürk’ün Karadeniz Ansiklopedik Sözlük’teki açıklamasından aktarma. Derleme/haber kaydı.",
K14:"“Trabzon’da ‘Kalandar’ etkinliği renkli görüntülere sahne oldu.” Halk TV (halktv.com.tr). Haber kaydı.",
K15:"“Kalandar gecesinin unutulmuş lezzeti ‘Kalandar çorbası’ yeniden sofralarda.” Halk TV (halktv.com.tr). Haber kaydı."};
// Not: Erişim tarihi 13 Aralık 2026. Künyeler arama sonuçlarından derlenmiştir; sunumdan önce asıl metinlerden kontrol edin.

const BOL=[
{k:"koy",b:"Kış gecesi ve köy",r:"Literatür Notu",
m:"Karakoncolos, Türk, Balkan ve Kafkas halk kültürlerinde kışın en soğuk günlerinde yeryüzüne çıktığına inanılan doğaüstü bir varlıktır; kış cini, gulyabani, umacı ya da cadı biçiminde tasavvur edilir. Anlatıda Zemheri (karakış) dönemi ve 24 Aralık – 20 Ocak arasındaki “kirli günler” öne çıkar. Türkçe yazılı kaynaklardaki ilk kayıtlardan biri Evliya Çelebi’nin Seyahatname’sidir. Kalandar kutlamalarındaki Karakoncolos oyunu ise iyilik ile kötülüğün mücadelesinin temsili olarak yorumlanmıştır.",
s:"Kaynaklar: K1, K2, K3, K8"},
{k:"pus",b:"Trabzon ve Doğu Karadeniz",r:"Yöresel Varyantlar",
m:"Kalandar, Doğu Karadeniz’de, başta Trabzon, Rize ve Artvin olmak üzere yaşatılır; Trabzon ve Gümüşhane’de özel bir yeri olduğu belirtilir. Varlık yörede Karakoncolos, Koncolos, Yaban Adam ve Publik gibi adlarla anılır. Çaykara’dan araştırmacı İbrahim Tuncer’in aktardığına göre Karakoncolos cin, peri, ayı ya da maymuna benzetilir; vücudu kıllıdır, çeşitli hayvanların uzuvlarına sahip düşünülür. Karadeniz’de denizden esen şiddetli kış fırtınasına da “Karakoncolos fırtınası” denir. İlçe düzeyinde bu çalışmada yalnızca Çaykara (Uzungöl) ve Sürmene (Aksu, Muratlı) kayıtları belgelenmiştir.",
s:"Kaynaklar: K8, K9, K10, K11"},
{k:"fener",b:"Kalandar gecesi (13–14 Ocak)",r:"Gelenek",
m:"Kalandar, Rumi takvime göre yeni yılın ilk ayının adıdır; kutlama 13 Ocak gecesi ile 14 Ocak arasında gerçekleşir. 13 Ocak gecesi eve ilk giren kişinin bereket ve şans getireceğine inanılır. Çocuklar ve gençler ev ev dolaşır, maniler okur, horon oynar; toplanan yiyecekler eğlence sonunda birlikte yenmek üzere saklanır. Bir anlatıcı (DHA) çocukluğunda “poşet asıldığını” aktarır; bu uygulama “torba atmak” adıyla geçer. Kalandar’ın kökeni konusunda farklı görüşler vardır.",
s:"Kaynaklar: K3, K9, K10, K11"},
{k:"tarak",b:"Tarak ve korunma",r:"Literatür Notu",
m:"Anlatılarda Karakoncolos geceleri sokakta “Adın nedir? Nereden geliyorsun? Nereye gidiyorsun?” diye sorar; yanıtta “kara” sözcüğü geçmezse elindeki yün tarağıyla vurduğuna inanılır (Kültür Portalı). Yunan anlatılarında yakaladığı kız çocuklarının saçını yün tarağıyla acıtarak taradığı da aktarılır. Korunmak için kapı eşiğine pancar, kabak ya da kuymak bırakmak, pancar gömmek, ocak külü serpmek, gürültü yapmak ve ateş kullanmak gibi uygulamalar kaydedilmiştir; bunlar Trakya, Balkan ve Yunan örnekleridir, Doğu Karadeniz’e özgü oldukları kanıtlanmamıştır.",
s:"Kaynaklar: K1, K7, K8"}];

const VIT=[
{k:"tarak",b:"Tarak",e:"Yün tarağı ve “kara” motifi",
m:"Kaynaklarda tarak, Karakoncolos’un elindeki yün tarağıdır: doğru yanıt vermeyene vurduğuna, yakaladığı kız çocuklarının saçını acıtarak taradığına inanılır (K7, K1).",
d:["Ekip yorumu (kaynak değildir): Yün tarağı, yün işleme emeğiyle ilişkili gündelik bir nesnenin tekinsiz bir araca dönüşmesi olarak okunabilir.","Bu sitede tarağın evlerde saklanması gibi bir uygulama belgelenmediği için sunulmamıştır."],s:"K1, K7, K8"},
{k:"ates",b:"Ateş ve yiyecek",e:"Ocak, ateş ve bereket yiyecekleri",
m:"Kalandar’da ev ev dolaşılarak toplanan yiyecekler birlikte yenmek üzere saklanır ve bunun bereketi artırdığına inanılır (K9). Korunma uygulamalarında pancar, kabak, kuymak ve ocak külü anılır; Gökçeada ve Yunan adalarında ise Kalikancaros’un en çok ateşten korktuğu, meşaleyle yaklaşamadığı aktarılır (K8).",
d:["Kabak tatlısının dumanının cadıları kör ettiğine inanılan örnek Trakya’daki Bocuk Gecesi’ne aittir (K8, K2).","Bu uygulamalar Trabzon’a özgü gösterilmemiştir."],s:"K2, K8, K9"},
{k:"mani",b:"Kalandar manileri",e:"Ev ev dolaşırken okunan maniler",
m:"Kalandar’da gruplar kapı kapı dolaşıp maniler okur ve halkı etkinliğe bu maniyle davet eder (K10, K11). Mani metinleri halk edebiyatı verisidir.",
d:["Maniler çoğunlukla ev sahiplerinden armağan ve yiyecek istemek ve halkı şenliğe çağırmak için okunur (K9, K10, K11). Bir Trabzon manisinde Kalandar soğuğunun bekârlara zor geldiğinden söz edilir (K13).","Maniler yöreye ve anlatıcıya göre değişir. Metinler için Kanbir (2025) makalesine bakılabilir (K3).","Kart görseli, “Derler ki… 2. Bölüm” adlı bir anlatı videosunun çizimidir; kaynağı ve kullanım izni doğrulanmalıdır. <a href=\"#mani\" onclick=\"dg.close()\">Mani köşesine git</a>"],s:"K3, K10, K11"},
{k:"kilik",b:"Kılık değiştirme",e:"Karakoncolos / Momoyer oyunu",
m:"Kalandar gecesi çocuklar ve gençler hayvan postu giyer, bellerine inek çanı takar, yüzlerini is ya da karayla boyar ve saçlarını dağıtarak Karakoncolos kılığına girer. Bu seyirlik oyun “Karakoncolos” veya “Momoyer” adıyla anılır; ev ev dolaşılarak maniler, türküler söylenir (K9).",
d:["Kaynaklarda kılık değiştirmenin kötülükleri kovma işlevi taşıdığı ve katılımcılara yiyecek verildiği belirtilir (K8).","Kutlamanın kökenine ilişkin Antik Yunan ve Roma bağlantısı ise ikincil kaynakta tartışmalı bir iddia olarak geçer."],s:"K8, K9"}];

const PIN=[
{ad:"Samsun",x:70,y:93,r:"Kanıt düzeyi: düşük",m:"Karakoncolos adının Karadeniz illerinde (Samsun dahil) tanındığı bir haber kaydında belirtilir (K12). Bu çalışmada Samsun’a özgü bir Kalandar uygulaması belgelenmemiştir.",s:"K12"},
{ad:"Giresun",x:150,y:70,r:"Kanıt düzeyi: düşük",m:"Karakoncolos adının Giresun’da da bilindiği haber kaydında geçer (K12). Yöreye özgü Kalandar uygulaması belgelenmemiştir.",s:"K12"},
{ad:"Trabzon",x:220,y:48,r:"Ana Odak Bölgesi",m:"Kalandar’ın en yaygın belgelendiği yörelerdendir. Çaykara (Uzungöl) ve Sürmene (Aksu, Muratlı) kayıtları vardır; ev ev dolaşma, maniler, horon ve Karakoncolos kılığı aktarılır. Bölge, Karakoncolos’un yanında Koncolos, Yaban Adam ve Publik adlarıyla da anılır.",s:"K3, K9, K10, K11"},
{ad:"Rize",x:280,y:33,r:"Kalandar yörelerinden",m:"Kalandar’ın Trabzon ile birlikte Rize ve Artvin’de de yaşatıldığı belirtilir (K9). Rize’ye özgü ayrıntılı varyant bu çalışmada belgelenmemiştir.",s:"K9"},
{ad:"Artvin",x:340,y:38,r:"Kalandar yörelerinden",m:"Kalandar’ın Artvin’de de kutlandığı belirtilir (K9). Artvin’e özgü ayrıntılı varyant bu çalışmada belgelenmemiştir.",s:"K9"}];

// ===== OYUN SORULARI: proje için yazılmış KURGU diyaloglar; olgular kaynak kodlarına dayanır =====
// t: seçenek, c: yanıt, ip: ipucu, g: güven, kara: "kara" motifi, k: kaynak
const SORULAR=[
{s:"Adın nedir?",o:[{t:"Kara Mahmut.",kara:1,ip:1,c:"Anlatılarda yanıtta “kara” sözcüğü geçen kişi kurtulur.",k:"K7"},{t:"Adımı söylemem.",g:1,c:"Rehber: Sessiz kalmak da bir yol. Ama ipucu için “kara” motifine bak."},{t:"Adım Ayşe.",c:"Karakoncolos: Bu yanıtta “kara” yok, yine de seni bırakıyorum. Dene tekrar.",k:"K7"}]},
{s:"Nereden geliyorsun?",o:[{t:"Karaköy’den.",kara:1,ip:1,c:"Kültür Portalı’nda yanıtların “kara” içermesi gerektiği anlatılır; “Karaköy’den” örneği orada geçer.",k:"K7"},{t:"Meydandan.",g:1,c:"Rehber: Meydan güvenli bir başlangıç."},{t:"Yolumu arıyorum.",ip:1,c:"Yolunu arayan Kalandar evine baksın.",k:"Oyun kurgusu"}]},
{s:"Nereye gidiyorsun?",o:[{t:"Karadağ’a.",kara:1,ip:1,c:"“Karadağ’a” da kaynaktaki örnek yanıtlardandır.",k:"K7"},{t:"Kalandar evine.",g:1,ip:1,c:"Rehber: Doğru yöndesin.",k:"Oyun kurgusu"},{t:"Meydana.",g:1,c:"Rehber sana güveniyor."}]},
{s:"Kalandar hangi gece kutlanır?",o:[{t:"13 Ocak gecesi, 14 Ocak’a bağlanan gece.",ip:1,c:"Doğru: Rumi takvime göre yılbaşı kutlamasıdır.",k:"K9, K10"},{t:"Bilmiyorum.",g:1,c:"Sorun değil, müzedeki “Kalandar gecesi” bölümüne bakabilirsin."},{t:"Yaz ortasında.",c:"Karakoncolos: Hayır, kış gecesi. Rehber doğrusunu söyler: 13–14 Ocak.",k:"K9"}]},
{s:"Eve ilk kim girmeli?",o:[{t:"Bereket ve şans getireceğine inanılan biri.",ip:1,g:1,c:"13 Ocak gecesi eve ilk giren kişinin bereket ve şans getireceğine inanılır.",k:"K9"},{t:"Fark etmez.",c:"Rehber: Gelenekte fark eder; ilk giren kişi önemlidir.",k:"K9"},{t:"En küçük çocuk.",c:"Rehber: Bu ayrıntı kaynaklarda belgelenmedi; yöreden yöreye değişebilir."}]},
{s:"Neden yüzünü karaya boyadın?",o:[{t:"Karakoncolos kılığına girdim.",ip:1,c:"Gençler hayvan postu giyer, belde inek çanı taşır, yüzü isle boyar, saçı dağıtır.",k:"K9"},{t:"Soğuktan.",c:"Rehber gülümser: Kılık değiştirme Kalandar oyununun parçasıdır.",k:"K9"},{t:"Ev ev maniler okuyacağım.",g:1,ip:1,c:"Doğru, oyun ev ev dolaşıp maniler okumayı da içerir.",k:"K10, K11"}]},
{s:"Kapıya ne bırakırsın?",o:[{t:"Pancar ya da kabak.",ip:1,c:"Pancar, kabak, kuymak ve ocak külü korunma uygulamaları arasında anılır (Trabzon’a özgü olduğu kanıtlanmamıştır).",k:"K8"},{t:"Hiçbir şey.",c:"Rehber: Anlatılarda eşik ve ocak önemlidir.",k:"K8"},{t:"Bir meşale.",g:1,c:"Gökçeada ve Yunan adalarında Kalikancaros’un ateşten korktuğu anlatılır.",k:"K8"}]},
{s:"Elimdeki yün tarağını biliyor musun?",o:[{t:"Yanıt vermeyene vurduğunu duydum.",ip:1,kara:1,c:"Kültür Portalı’na göre yanıtında “kara” geçmeyene yün tarağıyla vurduğuna inanılır.",k:"K7"},{t:"Hayır.",g:1,c:"Rehber: Tarak kaynaklarda Karakoncolos’un tipik nesnesidir.",k:"K7"},{t:"Saçımı taramak için mi?",c:"Yunan anlatılarında kız çocuklarının saçı yün tarağıyla acıtılarak taranır.",k:"K1"}]}];

// ===== RİTÜEL AKIŞI: yalnızca kaynaklarda belgelenen adımlar =====
const RIT=[
{b:"Kılık değiştirme",m:"Çocuklar ve gençler hayvan postu giyer, bellerine inek çanı takar, yüzlerini is ya da karayla boyar, saçlarını dağıtarak Karakoncolos kılığına girer.",k:"K8, K9"},
{b:"Ev ev dolaşma",m:"Gruplar kapı kapı dolaşır, maniler okur ve halkı etkinliğe davet eder. Ev gezmesine özellikle köyün en yaşlısının olduğu evden başlanır ve kapılar sırayla çalınır.",k:"K9, K10, K11"},
{b:"Karakoncolos / Momoyer oyunu",m:"Seyirlik oyun, iyilik ile kötülüğün mücadelesinin temsili olarak yorumlanır; Kalandar ile özdeşleşmiştir.",k:"K3, K9"},
{b:"Eve ilk giren",m:"13 Ocak gecesi eve ilk giren kişinin yıla bereket ve şans getireceğine inanılır.",k:"K9"},
{b:"Torba ve yiyecek toplama",m:"Bir ipe bağlı torba aralanan kapıdan içeri atılır ya da çatıdan bacaya sarkıtılır; ev sahibinin içine yiyecek koyması beklenir. Eskiden mısır, fındık, meyve ve ceviz toplanırdı. Toplananlar eğlence sonunda birlikte yenir; bunun bereketi artırdığına inanılır.",k:"K9, K13, K14"},
{b:"Horon ve ateş",m:"Sürmene’de köylüler maniler okuyup evleri gezerek horon oynar (K11). Anlatımlarda köy meydanında ateş yakılması ve kemençe eşliğinde horon da geçer (K9).",k:"K9, K11"},
{b:"Kalandar çorbası",m:"Trabzon Olgunlaşma Enstitüsü, kaybolmaya yüz tutmuş yemekleri kayda geçiren “Yadigar Projesi” kapsamında Kalandar Çorbası’nın yapımını kayıt altına almıştır.",k:"K15"}];
const KORUMA=[
{b:"Eşiğe pancar, kabak, kuymak",m:"Kapı ve eşiklere bırakılır ya da pancar gömülür.",k:"K8"},
{b:"Ocak külü ve gürültü",m:"Evin çevresine ocak külü serpilir, gürültü yapılır.",k:"K8"},
{b:"Ateş ve meşale",m:"Gökçeada ve Yunan adalarında Kalikancaros’un en çok ateşten korktuğu, meşaleyle yaklaşamadığı anlatılır.",k:"K8"},
{b:"Sarımsak ve elek",m:"Bulgar ve Yunan kültüründe kapıya sarımsak ile elek asılır; delikleri saymaya başlayan Karakoncolos’un vakit kaybettiği anlatılır.",k:"K8"}];

// ===== BASİT ANLATIM: Her yaştan okuyucu için kısa ve sade metinler (olgular yukarıdaki kaynaklara dayanır) =====
const SB={
bol:{koy:"Karakoncolos, halk anlatılarında kışın en soğuk günlerinde ortaya çıktığına inanılan korkutucu bir kış yaratığıdır. Gerçek bir canlı değil, anlatılan bir efsanedir. Evliya Çelebi’nin Seyahatname kitabında da adı geçer.",
pus:"Kalandar en çok Doğu Karadeniz’de, özellikle Trabzon, Rize ve Artvin’de yaşatılır. Yaratığa yörede Karakoncolos, Koncolos, Yaban Adam ya da Publik denir. Anlatıcılar onu kıllı, ayıya ya da maymuna benzeyen biri olarak tarif eder.",
fener:"Kalandar, Rumi takvime göre yeni yıl kutlamasıdır. 13 Ocak gecesi başlar, 14 Ocak’ta sürer. O gece eve ilk girenin yıla bereket ve şans getireceğine inanılır. Çocuklar ve gençler evleri gezer, maniler okur, yiyecek toplar.",
tarak:"Anlatıya göre Karakoncolos geceleri insanlara nereden geldiklerini ve nereye gittiklerini sorar. Cevapta “kara” sözcüğü geçmezse yün tarağıyla vurduğuna inanılır. Korunmak için pancar, kabak ve ateş gibi şeylerden söz edilir; bunların bir kısmı başka bölgelerden örneklerdir."},
vit:{tarak:"Tarak, Karakoncolos’un elindeki yün tarağıdır. Yanlış cevap verene onunla vurduğuna inanılır.",
ates:"Kalandar’da toplanan yiyecekler sonunda birlikte yenir; bunun bolluk getireceğine inanılır. Bazı bölgelerde ateş, yaratığı uzak tutmak için anılır.",
mani:"Çocuklar ve gençler kapı kapı dolaşıp maniler okur. Maniler yöreye ve anlatıcıya göre değişir.",
kilik:"Gençler hayvan postu giyer, bellerine çan takar, yüzlerini isle karartıp saçlarını dağıtır ve Karakoncolos gibi giyinir."},
rit:["Çocuklar ve gençler post giyer, çan takar, yüzlerini karartır.","Gruplar kapı kapı gezer, maniler okur ve herkesi şenliğe çağırır.","Karakoncolos rolü yapılan bir halk oyunu oynanır. Oyun, iyilikle kötülüğün mücadelesini anlatır.","13 Ocak gecesi eve ilk giren kişinin uğur getireceğine inanılır.","Toplanan yiyecekler saklanır ve şenlik sonunda birlikte yenir.","Sürmene’de köylüler maniler okuyup horon oynar."],
kor:["Kapının önüne pancar, kabak ya da kuymak bırakılır.","Evin çevresine ocak külü serpilir, gürültü yapılır.","Bazı yerlerde yaratığın ateşten korktuğuna inanılır; meşale taşınır.","Bulgar ve Yunan kültüründe kapıya sarımsak ve elek asılır."]};
// ===== VİDEOLAR: dosyayı assets/videos klasörüne koyup buraya ekleyin =====
const VIDEO=[{b:"Kalandar gecesi kısaca (42 sn, altyazılı özet animasyon)",dosya:"assets/videos/kalandar.mp4",poster:"assets/images/kalandar.jpg",altyazi:"assets/videos/kalandar.vtt",kaynak:"Ekip yapımı özet; olgular K7, K8, K9. Sessizdir; sesli anlatım için “Dinle” düğmelerini kullanın."}];

// ===== GÖRSEL GALERİ: t='foto' gerçek fotoğraf, t='sanat' sanatsal/dijital tasvir. Dosyalar assets/images içindedir. =====
// Kaynak ve lisans bilgisi ekibin sağladığı görsellerde doğrulanmadı; yayından önce kontrol edin.
const GALERI=[
 {
  "d": "gal-karakoncolos-kapak.webp",
  "w": 670,
  "h": 1194,
  "k": [
   "karakoncolos"
  ],
  "t": "sanat",
  "b": "Trabzon’un Kış Efsanesi",
  "a": "Ahşap evlerin önünde kıllı bir yaratık: kapak tarzı bir çizim.",
  "n": "Sanatsal tasvir. Görselde bir yayıncı logosu ve başlık yazısı vardır; kaynağı ve kullanım izni doğrulanmalıdır. Karakoncolos’un kıllı betimlenmesi kaynaklarda geçer (K8); gözler ve duruş sanatçının yorumudur.",
  "alt": "Karlı bir Karadeniz köyünde kıllı, kara bir yaratık ve evin önünde yiyecek hazırlayan iki kişi"
 },
 {
  "d": "gal-karakoncolos-siluet.webp",
  "w": 798,
  "h": 600,
  "k": [
   "karakoncolos",
   "atmosfer"
  ],
  "t": "sanat",
  "b": "Dolunay altında Karakoncolos silueti",
  "a": "Boynuzlu, kıllı bir gölge karlı köye bakıyor.",
  "n": "Sanatsal tasvir; tarihî fotoğraf ya da kesin folklorik betimleme değildir. Boynuzlar sanatçının yorumudur, kaynaklarda kesin betimleme olarak geçmez.",
  "alt": "Dolunaylı kış gecesinde ahşap eve bakan boynuzlu kara siluet"
 },
 {
  "d": "gal-karakoncolos-fener.webp",
  "w": 670,
  "h": 788,
  "k": [
   "karakoncolos",
   "atmosfer"
  ],
  "t": "sanat",
  "b": "Fenerli Karakoncolos tasviri",
  "a": "Karlı ormanda, elinde fener tutan kıllı bir yaratık.",
  "n": "Sanatsal tasvir. Fener ve boynuzlar sanatçının eklediği ögelerdir; kaynaklarda kesin betimleme olarak geçmez.",
  "alt": "Karlı ormanda elinde fener taşıyan boynuzlu, kıllı yaratık çizimi"
 },
 {
  "d": "gal-tarak.webp",
  "w": 798,
  "h": 570,
  "k": [
   "tarak"
  ],
  "t": "sanat",
  "b": "Yün tarağı motifi",
  "a": "Karakoncolos’un elindeki tarak, sanatsal bir yorum.",
  "n": "Sanatsal tasvir. Anlatılarda tarak, Karakoncolos’un yün tarağıdır; “kara” sözcüğünü söylemeyene onunla vurduğuna inanılır (K7, K1). Görseldeki tarak biçimi sanatçının yorumudur. Müzedeki “Tarak ve korunma” bölümüne bakın.",
  "alt": "Karanlıkta, eldivenli bir elin tuttuğu süslü ahşap tarak"
 },
 {
  "d": "gal-kiyafet-post-can-fener.webp",
  "w": 894,
  "h": 894,
  "k": [
   "kiyafet"
  ],
  "t": "foto",
  "b": "Post, çan ve fenerle kış maskeleri",
  "a": "Hayvan postu, sıra sıra çanlar, maskeler ve bir fener.",
  "n": "Fotoğraf. Yeri, tarihi ve kaynağı doğrulanmadı; Karadeniz’e ait olduğu varsayılmamalıdır. Post ve çan, Kalandar’da anılan kılık ögelerine benzer (K9).",
  "alt": "Postlu, belinde çanlar taşıyan üç maskeli kişi; sağdaki elinde fener tutuyor"
 },
 {
  "d": "gal-kiyafet-maskeli-grup.webp",
  "w": 1476,
  "h": 828,
  "k": [
   "kiyafet"
  ],
  "t": "foto",
  "b": "Maskeli grup ve fener",
  "a": "Gece, maskeli bir grup; soldaki kişi fener taşıyor.",
  "n": "Fotoğraf. Yeri, tarihi ve kaynağı doğrulanmadı; çağdaş, hazır maskeler görülüyor. Kalandar kılığına örnek olarak değil, maskeli gece etkinliği örneği olarak sunulur.",
  "alt": "Geceleyin maskeli ve çeşitli kıyafetli sekiz kişi; biri fener, biri leğen tutuyor"
 },
 {
  "d": "gal-koy-ahsap-ev.webp",
  "w": 675,
  "h": 675,
  "k": [
   "koy"
  ],
  "t": "foto",
  "b": "Karla örtülü ahşap ev",
  "a": "Ahşap duvarlı, çatısı kalın karla kaplı bir ev.",
  "n": "Fotoğraf. Yeri doğrulanmadı; ahşap doku ve kar örneği olarak sunulur. Görsel düşük çözünürlüklüdür.",
  "alt": "Çatısı karla kaplı eski bir ahşap ev"
 },
 {
  "d": "gal-atmosfer-koy-isik.webp",
  "w": 1400,
  "h": 786,
  "k": [
   "koy",
   "atmosfer"
  ],
  "t": "sanat",
  "b": "Karlı köyde sıcak pencere ışıkları",
  "a": "Yıldızlı gökyüzü altında kar yağan bir köy sokağı.",
  "n": "Dijital sanat. Mimarisi Karadeniz’e özgü olmayabilir; atmosfer örneği olarak sunulur.",
  "alt": "Gece kar yağan köy sokağında sıcak ışıklı pencereli evler"
 },
 {
  "d": "gal-atmosfer-koy-orman.webp",
  "w": 1080,
  "h": 1076,
  "k": [
   "koy",
   "atmosfer"
  ],
  "t": "sanat",
  "b": "Karanlık ormanın önünde ahşap köy",
  "a": "Bulutlu gece göğü altında ışıkları yanan ahşap evler.",
  "n": "Dijital sanat. Karadeniz’e ait olduğu doğrulanmadı; atmosfer örneği olarak sunulur.",
  "alt": "Karlı yamaçta, karanlık çam ormanının önünde ışıklı ahşap evler"
 }
];

// ===== SCROLLYTELLING GÖRSELLERİ: efsane bölümünde kaydırdıkça sağ panelde değişen fotoğraflar =====
// t='foto' gerçek fotoğraf, t='sanat' sanatsal/dijital tasvir. Dosyalar assets/images içindedir.
const SAHNE_IMG={
koy:{d:"gal-atmosfer-koy-orman.webp",t:"sanat",alt:"Karanlık çam ormanının önünde ışıkları yanan karlı ahşap köy",n:"Dijital sanat · Karadeniz’e ait olduğu doğrulanmadı"},
pus:{d:"gal-karakoncolos-kapak.webp",t:"sanat",alt:"Karlı köyde ahşap evlerin önünde kıllı bir yaratık: Trabzon’un Kış Efsanesi çizimi",n:"Sanatsal tasvir · folklorik betimleme değildir"},
fener:{d:"gal-kiyafet-post-can-fener.webp",t:"foto",alt:"Postlu, belinde çanlar taşıyan ve fener tutan maskeli kişiler",n:"Fotoğraf · yeri ve kaynağı doğrulanmadı"},
tarak:{d:"gal-tarak.webp",t:"sanat",alt:"Karanlıkta eldivenli bir elin tuttuğu süslü ahşap tarak",n:"Sanatsal tasvir · tarak biçimi sanatçının yorumudur"}};
const VG={tarak:"gal-tarak.webp",kilik:"gal-kiyafet-post-can-fener.webp",mani:"gal-mani-hikaye-kapak.webp"};

// ===== SADE VE NEŞELİ ANLATIM GÜNCELLEMELERİ =====
SB.bol.koy="Karakoncolos, halk anlatılarında kışın en soğuk günlerinde ortaya çıktığına inanılan gizemli bir kış yaratığıdır. Gerçek bir canlı değil, anlatılan bir efsanedir ve Kalandar şenliklerinin renkli bir kahramanıdır. Evliya Çelebi’nin Seyahatname kitabında da adı geçer.";
SB.rit[1]="Gruplar kapı kapı gezer, maniler okur ve herkesi şenliğe çağırır. Ev gezmesine çoğu zaman köyün en yaşlısının evinden başlanır.";
SB.rit[4]="Bir ipe bağlı torba kapıdan atılır ya da bacadan sarkıtılır; ev sahibi içine yiyecek koyar. Eskiden mısır, fındık, meyve ve ceviz toplanırdı. Toplananlar şenlik sonunda birlikte yenir.";
SB.rit[5]="Köylüler maniler okuyup evleri gezerek horon oynar. Bazı anlatımlarda köy meydanında ateş yakılır ve kemençe çalınır.";
SB.rit.push("Trabzon’da Kalandar çorbasının yapılışı, kaybolmaya yüz tutmuş yemekleri kaydeden bir proje ile kayıt altına alınmıştır.");

// ===== MANİ KÖŞESİ =====
// Aşağıdaki iki mani, bu site için yazılmış ÖZGÜN örneklerdir (geleneksel mani değildir; yedi heceli, aaxa uyaklı).
// Saha derlemesi veya kaynaklı bir mani eklemek için aynı biçimde yeni bir nesne ekleyin:
// {b:"Trabzon, Çaykara - anlatıcı: ...",metin:"1. dize\n2. dize\n3. dize\n4. dize",not:"Anlatıcı, yöre, tarih, izin ve kaynak bilgisi"}
const MANI=[
{b:"Özgün örnek 1: Kalandar akşamı",metin:"Pencerede fener var,\nKapıda çocuklar var,\nEv ev horon oynarlar,\nKalandar’ın tadı var.",not:"Bu site için yazılmış özgün bir örnektir; geleneksel mani değildir."},
{b:"Özgün örnek 2: Yeni yıl dileği",metin:"Bu yıl bereket bulsun,\nSofralarımız dolsun,\nKapılar sıcak kalsın,\nGönüller bayram olsun.",not:"Bu site için yazılmış özgün bir örnektir; geleneksel mani değildir."}];
const MANI_KAYNAK=["K3","K9","K10","K11","K13"];
