// English lives in index.html. Turkish is applied on request and remembered locally.
const STORE = 'rz-lang';

const TR = {
  "brand": "Oyun araçları, backend servisleri ve LLM değerlendirmeleri geliştiriyorum.",
  "brand.status": "Ankara · Haziran 2027’de mezun · Avrupa ve Türkiye’de staj ve yeni mezun pozisyonlarına açığım",
  "q.projects": "Projeler",
  "q.cv": "CV",
  "a.cv": "CV’yi aç (PDF)",
  "cv.href": "assets/cv/Rizgar_Ozan_CV_TR.pdf",
  "a.quick": "Hızlı bağlantılar",
  "nav.forge": "Demirhane",
  "nav.about": "Hakkımda",
  "nav.search": "Ara",
  "nav.more": "Menü",
  "up": "↑ Tarlaya çık",
  "keys": "Projeler arasında ok tuşlarıyla geçebilirsin",
  "sources": "kaynaklar",
  "cue.m": "Aşağıda: Demirhane",
  "cue.d": "Aşağı kaydır",
  "bar.earlier": "Önceki",
  "pal.foot": "<span><kbd>↑</kbd><kbd>↓</kbd> seç</span><span><kbd>Enter</kbd> aç</span><span><kbd>Esc</kbd> kapat</span>",
  "cv": "CV’yi aç <small>PDF</small>",
  "loading.note": "Sahne yükleniyor",
  "loading.list": "beklemeden listeyi aç",
  "a.sections": "Projeler",
  "a.close": "Kapat",
  "a.prev": "Önceki proje",
  "a.next": "Sonraki proje",
  "a.contact": "İletişim",
  "a.email": "E-posta: rizgarozan7@gmail.com",
  "a.palette": "Hızlı menü",
  "a.query": "Proje, sayfa, bağlantı ara",
  "a.search": "Ara",
  "a.results": "Sonuçlar",
  "a.loading": "Yükleniyor",
  "rag.kicker": "<span>01</span> LLM değerlendirme",
  "rag.lead": "Türkçe sorularda bir arama hattının hangi parçasının gerçekten işe yaradığını ölçen bir benchmark.",
  "rag.actions": "<a class=\"btn primary\" href=\"https://github.com/RizgarOzan/turkish-rag-eval\">Kodu <span lang=\"en\">GitHub</span>’da gör</a>\n        <a class=\"btn\" href=\"yazilar/turkce-bm25.html\">Yazıyı oku</a>\n        <a class=\"btn\" href=\"https://huggingface.co/datasets/RizgarOzan/turkish-rag-eval\">Veri seti</a>\n        <a class=\"btn\" href=\"https://pypi.org/project/turkish-rag-eval/\">PyPI</a>\n        <a class=\"btn\" href=\"https://huggingface.co/spaces/RizgarOzan/turkish-rag-eval-leaderboard\">Sıralama tablosu</a>",
  "rag.p1": "RAG, bir dil modelinin önce belgelerden ilgili parçaları bulup sonra onlara dayanarak cevap vermesi demek. 3 metin bölme yöntemini, 4 arama yöntemini ve 6 embedding modelini elle etiketlediğim Türkçe bir altın set üzerinde karşılaştırdım; güven aralıklarını ve gecikmeyi de raporladım. Görev artık MTEB’de TurkishRAGEvalRetrieval adıyla yer alıyor. Elle etiketlediğim sette 58 soru var. 12 arama kurgusunu karşılaştırdım ve bütün sonuçlar tek komutla yeniden üretilebiliyor.",
  "rag.facts": "<div><dt>Ana sonuç</dt><dd>Her kelimeyi ilk 5 harfine kısaltıp kök gibi kullanmak, BM25’in nDCG@10 skorunu her bölme yönteminde %23–29 artırıyor.</dd></div>\n        <div><dt>En iyi model</dt><dd>Mursit-Large-TR-Retrieval 0.781 nDCG@10’a ulaşıyor; kök almalı BM25 0.494’te kalıyor.</dd></div>\n        <div><dt>Yayın</dt><dd>PyPI’da komut satırı aracı ve paket, Hugging Face’te veri seti ve sıralama tablosu, MTEB’de görev.</dd></div>\n        <div><dt>Kullandıklarım</dt><dd class=\"stack\">Python · BM25 · sentence-transformers · pytest · Hugging Face</dd></div>\n        <div><dt>Model yanıtları</dt><dd>Claude Haiku, Sonnet ve Opus dahil 8 modelin yanıtlarının getirilen parçalara dayanıp dayanmadığını kontrol ettim. Yanıt yokken modeller %76–80 oranında bunu söyledi ve 25 sorunun 0–3’ünde yanıt uydurdu. Hakemi değiştirmek sayıyı bir yanıt oynattı.</dd></div>\n        <div><dt>Denemeler</dt><dd>Anahtar kelime araması (BM25), yoğun embedding’ler ve hibrit RRF. nDCG@10, Recall@5, MRR ve P95 gecikmeyi ölçtüm.</dd></div>",
  "pc.kicker": "<span>02</span> Oyun araçları · yapay zekâ ajanları",
  "pc.lead": "Oyun geliştiren yapay zekâ ajanları için bir araç takımı. Editörün gerçekten durulmasını bekliyor ve ajan devam etmeden önce değişikliğin yerine oturduğunu doğruluyor.",
  "pc.actions": "<a class=\"btn primary\" href=\"https://github.com/RizgarOzan/playcal\">Kodu <span lang=\"en\">GitHub</span>’da gör</a>\n        <a class=\"btn\" href=\"https://pypi.org/project/playcal/\">PyPI</a>",
  "pc.p1": "Oyun editöründe çalışan ajanlar sessizce hata yapıyor: derleme ya da domain reload bitmeden araç çalıştırıyor, Play Mode’da ilk karede takılıyor, açılan bir pencerenin arkasında bekliyor, prefab hiç kaydedilmemişken işi bitti diyor ya da konsolu okumak için 10 binden fazla token harcıyor. playcal tek bir döngü işletiyor: düzenle, editörün durulmasını bekle, değişikliğin oturduğunu doğrula, yalnızca değişene bak, kontrol et. Bot oyun testlerini gerçek oyuncularla da karşılaştırıyor.",
  "pc.facts": "<div><dt>Ölçüm</dt><dd>Canlı Unity 6000.3 editörü, 3 tur, 22 Kasım 2026. Domain reload ortasında gönderilen bir yazma playcal olmadan 3 denemenin 0’ında, playcal ile 3’ünde de yerine oturdu; iki tarafta da yanlış başarı yok. Ortanca süre: playcal olmadan 1,2 sn, playcal ile 12,6 sn; aradaki fark reload’un kendisi.</dd></div>\n        <div><dt>Durum</dt><dd>Ön alfa, v0.1.0 · Apache-2.0 · PyPI’da</dd></div>\n        <div><dt>Kullandıklarım</dt><dd class=\"stack\">Python · MCP · Unity 6 · Godot</dd></div>",
  "ls.kicker": "<span>03</span> C++ · deterministik çok oyunculu",
  "ls.lead": "Simülasyonu MSVC, Apple clang ve WebAssembly’de bit bit aynı çalışan ve bunu CI’da kontrol eden bir taktik oyunu. Tarayıcıda yapay zekâya ya da bir arkadaşına karşı oynanıyor.",
  "ls.actions": "<a class=\"btn primary\" href=\"https://rizgarozan.github.io/lockstep-tactics/\">Tarayıcıda oyna</a>\n        <a class=\"btn\" href=\"https://github.com/RizgarOzan/lockstep-tactics\">Kodu <span lang=\"en\">GitHub</span>’da gör</a>",
  "ls.p1": "Lockstep çok oyunculu oyunlarda her makine aynı simülasyonu kendi başına koşturur; tek bir bit kayarsa oyun ikiye bölünür. CI, x64 MSVC, arm64 Apple clang ve WebAssembly üzerinde 600 tick’lik 1.000 tohumlu maç oynatıp son hash’leri karşılaştırıyor. Hash’ler tutmazsa bir bisector ilk farklı tick’i ve alanı gösteriyor. Çevrim içi maçlar WebRTC üzerinden. Simülasyon sabit noktalı sayılar, kendi rastgele sayı üreteci ve sıralaması tanımlı veri yapıları kullanıyor. Yapay zekânın emirleri diğer oyuncularınki gibi tekrar dosyasına giriyor. CI her push’ta çalışıyor.",
  "ls.facts": "<div><dt>Ölçüm</dt><dd>1.000 tohumlu maçın 1.000’i üç platformda da aynı hash’te bitiyor. Bisector, bilerek sokulan 100 ayrışmanın 100’ünde ilk farklı tick’i ve alanı buluyor.</dd></div>\n        <div><dt>Yapay zekâ ve hız</dt><dd>Yalnızca tamsayı kullanan yapay zekâ, rastgele oyuncuyu 1.000 maçta 998’e 2 yeniyor. Bir tick yol bulma olmadan 64–89 ns, A* ile yaklaşık 1,0 µs sürüyor.</dd></div>\n        <div><dt>Kullandıklarım</dt><dd class=\"stack\">C++20 · CMake · Emscripten · raylib · WebRTC · GitHub Actions</dd></div>\n        <div><dt>Ayrışma kontrolleri</dt><dd>Veri yapısı kuralı bilerek bozulduğunda gcc’de 995, tarayıcıda 996 maç ayrıştı. MSVC’de hiçbiri ayrışmadı. Hash’e size_t eklemek WebAssembly’de ilk tick’te ayrışma yaratıyor. Tarayıcıdaki görüntüleyici, her tick için hash içeren bir tekrar dosyası indirebiliyor.</dd></div>",
  "m3.kicker": "<span>04</span> Oyun araçları",
  "m3.lead": "Botların her seviyeyi binlerce kez oynadığı, böylece zorluğun ayarlanabilir bir sayıya dönüştüğü bir match-3 araç takımı.",
  "m3.actions": "<a class=\"btn primary\" href=\"https://rizgarozan.github.io/match3-lab/\">Tarayıcıda oyna</a>\n        <a class=\"btn\" href=\"https://github.com/RizgarOzan/match3-lab\">Kodu <span lang=\"en\">GitHub</span>’da gör</a>",
  "m3.p1": "Kurallar Unity’ye hiç dokunmayan sade C#; aynı kod oyunda, testlerde ve botlarda çalışıyor. Seviyeler düz metin dosyaları. Paralel simülatör tek iş parçacığıyla aynı sonucu veriyor; komut satırında validate, sim, curve ve tune var, Unity içinde de bir seviye editörü.",
  "m3.facts": "<div><dt>Ölçüm</dt><dd>Dizüstü bilgisayarda yaklaşık 4,3 saniyede 14.000 oyun. Seviye seviye açgözlü ve rastgele botun kazanma oranları (%): 100/70, 98/17, 91/27, 80/30, 60/9, 50/3, 74/4.</dd></div>\n        <div><dt>Hile yapan bot</dt><dd>İleriye bakarken rastgele sayı üretecini kopyalıyor ve gelecek dolumları görüyordu. Düzeltmeden sonra Hourglass %94’ten %60 civarına, Cold Storage %85’ten %50 civarına düştü.</dd></div>\n        <div><dt>Testler</dt><dd>60 çekirdek test ve 2 play-mode testi</dd></div>\n        <div><dt>Kullandıklarım</dt><dd class=\"stack\">C# · .NET · Unity 6 · xUnit · WebGL</dd></div>\n        <div><dt>Test seviyeleri</dt><dd>Simülatör yedi seviyenin her birinde bot başına 1.000 oyun oynatıyor. Unity’de simülatör penceresi de var.</dd></div>",
  "ns.h2": "Bildirim servisi",
  "ns.kicker": "<span>05</span> Backend · Go",
  "ns.lead": "Sağlayıcı çağrıların bir kısmında hata verirken de göndermeye devam eden, Postgres kuyruğu üzerine kurulu, Go ile yazılmış bir SMS, e-posta ve push servisi.",
  "ns.p1": "Insider One’ın Golang pozisyonu için yaptığım bir ev ödevi. Mesajlar HTTP ile geliyor ve bir Postgres kuyruğunda bekliyor; işçiler onları SELECT … FOR UPDATE SKIP LOCKED ile 30 saniyelik kiralarla alıyor, süresi dolan kiraları bir temizleyici geri açıyor. Idempotency anahtarları aynı mesajın iki kez gitmesini engelliyor; toplu istekler 1.000 mesaja kadar çıkıyor, her kanal saniyede 100 mesajla sınırlı ve öncelikler 60/30/10 bölünüyor, böylece düşük öncelikli mesajlar hiç aç kalmıyor.",
  "ns.facts": "<div><dt>Ölçüm</dt><dd>1.000 SMS 0,1–0,2 saniyede kabul ediliyor. Sağlayıcı sağlıklıyken 1.000’inin gönderimi 10,5 saniye sürüyor; bu, hız sınırının kendisi. Sağlayıcı çağrıların %20’sine 503 dönerken de 1.000’i yaklaşık 40 saniyede gidiyor; toplam 1.252 sağlayıcı çağrısıyla.</dd></div>\n        <div><dt>Kullandıklarım</dt><dd class=\"stack\">Go · PostgreSQL · Docker Compose · Prometheus · OpenAPI</dd></div>",
  "pt.kicker": "<span>06</span> Python · kendi bilgisayarında asistan",
  "pt.lead": "Kendi bilgisayarında çalışan ve dışarıya dönük her işten önce izin isteyen kişisel bir yapay zekâ asistanı.",
  "pt.p1": "Pentarch zaten kullandığın ajan CLI’ını (Claude Code, Gemini CLI, Codex, OpenCode) ya da yerel bir modeli çalıştırıyor ve seninle Telegram, e-posta, Discord, Slack veya Signal üzerinden konuşuyor. Hafıza tam metin aramalı düz markdown dosyalarında duruyor, sesli mesajlar senin bilgisayarında yazıya dökülüyor ve senin için rutinler çalıştırıyor.",
  "pt.facts": "<div><dt>Güvenlik</dt><dd>Dışarıya dönük her eylem (gönderme, paylaşma, push, silme) senin Evet’e basmanı bekliyor. Anahtarlar hiçbir zaman prompt’lara ya da loglara girmiyor.</dd></div>\n        <div><dt>Kullandıklarım</dt><dd class=\"stack\">Python · SQLite FTS5 · Telegram</dd></div>",
  "tmp.kicker": "<span>07</span> <span lang=\"en\">Unity</span> aracı",
  "tmp.lead": "TextMeshPro fontlarının çizemediği karakterleri, oyuncular onları boş kutucuk olarak görmeden bulan bir Unity paketi.",
  "tmp.actions": "<a class=\"btn primary\" href=\"https://github.com/RizgarOzan/tmp-glyph-audit\">Kodu <span lang=\"en\">GitHub</span>’da gör</a>\n        <a class=\"btn\" href=\"https://openupm.com/packages/com.rizgarozan.tmp-glyph-audit/\">OpenUPM</a>",
  "tmp.p1": "Fontta karşılığı olmayan bir Türkçe ğ ya da bir satır Japonca, oyunda boş kutucuklara dönüşür. Paket bütün sahneleri, prefab’ları, oyun sırasında yüklenen metin dosyalarını ve Localization tablolarını tarıyor, TextMeshPro’nun yedek font zincirini izliyor ve eksikleri listeliyor.",
  "tmp.facts": "<div><dt>Kullanımı</dt><dd>Bir editör penceresi ya da 0, 1 veya 2 koduyla çıkan bir CI adımı.</dd></div>\n        <div><dt>Yayın</dt><dd>OpenUPM’de · 3 sürüm · testli</dd></div>\n        <div><dt>Kullandıklarım</dt><dd class=\"stack\">C# · Unity 2023.2+ · TextMeshPro</dd></div>\n        <div><dt>Test ve kurulum</dt><dd>24 xUnit ve 5 EditMode testi. Paket UPM üzerinden Git adresiyle de kurulabiliyor.</dd></div>",
  "sd.kicker": "<span>08</span> Oyun · üç kişilik ekip",
  "sd.lead": "Restoran işletmeciliğini sıra tabanlı bir RPG’ye bağlayan, üç kişi geliştirdiğimiz bir Unity oyunu.",
  "sd.actions": "<a class=\"btn primary\" href=\"https://drive.google.com/drive/folders/1sIkthGHMpalGORdFpKf-c-Et6PoN4gqY\">Proje klasörü (<span lang=\"en\">Google Drive</span>)</a>",
  "sd.facts": "<div><dt>Benim payım</dt><dd>Restoran döngüsü, müşteri yapay zekâsı, QTE anları, dünya haritası ve ekibin kullandığı editör araçları.</dd></div>\n        <div><dt>Ölçek</dt><dd>273 script, 36 bin satır C#, 225 editör testi (Ekim 2026)</dd></div>\n        <div><dt>Durum</dt><dd>Prototip bir yayıncıya gitti. Kod kapalı.</dd></div>\n        <div><dt>Ekip ve demo</dt><dd>Dövüş ve oyuncu karakteri ekip arkadaşlarımın işi. Steam Next Fest için demo hazırlıyoruz. Unity 6, 2D URP ve 2.5D piksel sanat.</dd></div>",
  "bd.kicker": "<span>09</span> Oyun · ders projesi",
  "bd.lead": "Hacettepe’de ekipçe yaptığımız eğitsel bir dedektif oyunu.",
  "bd.actions": "<a class=\"btn primary\" href=\"https://rizgarozan.itch.io/bilim-dedektifi\"><span lang=\"en\">itch.io</span>’da ücretsiz</a>",
  "ce.kicker": "<span>10</span> Web · İlkhan Arda Akmaca ile",
  "ce.lead": "Her öğrenciye göre şekillenen, matematik odaklı bir çalışma platformu.",
  "ce.actions": "<a class=\"btn primary\" href=\"https://github.com/ilkhanarda/Code-Enigma\">Kodu <span lang=\"en\">GitHub</span>’da gör</a>",
  "ce.p1": "Arayüz tarafındayım: kişisel panel, öğrencinin kendini akranlarıyla karşılaştırdığı grafikler, filtreler ve ayar ekranları.",
  "ce.facts": "<div><dt>Kullandıklarım</dt><dd class=\"stack\">React 19 · Vite · Tailwind CSS 4 · GSAP</dd></div>\n        <div><dt>Bölümler</dt><dd>Kişisel panel, değerlendirme testleri ve video dersleri.</dd></div>",
  "anvil.kicker": "Demirhane · örste",
  "anvil.h2": "Örsteki iş",
  "anvil.lead": "Üzerinde çalıştığım kişisel bir proje.",
  "anvil.p1": "Çekiç Ankara saatime göre iniyor. Okuldaysam ya da uyuyorsam örsün üstünde bekliyor.",
  "oss.kicker": "Demirhane · açık kaynak",
  "oss.h2": "Açık kaynak katkıları",
  "oss.lead": "Kullandığım ama sahibi olmadığım projelere gönderdiğim, sahiplerinin birleştirdiği düzeltmeler.",
  "oss.actions": "<a class=\"btn primary\" href=\"https://github.com/RizgarOzan\"><span lang=\"en\">GitHub</span> profilinde gör</a>",
  "oss.p1": "En büyük paylar mteb (23) ve kornia’da (18). kornia’daki her PR, sayısal kodda yeniden ürettiğim bir hatayla başladı (float16’da NaN, dejenere polinom kökleri) ve bir regresyon testiyle gitti.",
  "oss.stats": "<span><b>167</b> birleşen PR</span><span><b>44</b> proje</span><span><b>10</b> açık PR</span>",
  "oss.more": "…ve 32 proje daha.",
  "about.kicker": "Hakkımda",
  "about.lead": "Parçaların buluştuğu yerleri seviyorum: bir oyun mekaniği, altındaki veri modeli, üstündeki arayüz.",
  "about.p1": "Ankara’da, Hacettepe Üniversitesi’nde son sınıftayım ve Haziran 2027’de mezun oluyorum. Avrupa’da ya da Türkiye’de oyun ve araç programlama, backend veya LLM değerlendirme alanlarında staj ve yeni mezun pozisyonları arıyorum. Bir şeyin çalıştığını söylemeden önce ölçmeyi alışkanlık edindim. Yurtta yaklaşık 25 KB/s’lik bir bağlantıyla yaşıyorum; bu site de bu yüzden böyle bir hatta açılacak şekilde yapıldı.",
  "about.facts": "<div><dt>Deneyim</dt><dd>Yazılım Mühendisliği Stajyeri, Barko Elektronik, Ankara, Temmuz ve Ağustos 2026. Bir stajyer arkadaşımla şirketin kendi donanımında tamamen yerel çalışan bir LLM altyapısı kurduk: her kullanım alanı için 7 açık ağırlıklı modeli karşılaştırdık ve şirket geneline bir asistan açtık (Open WebUI, LDAP ile giriş). Oracle verisini canlı Power BI panolarına taşıyan, Docker’da çalışan FastAPI servisleri yazdık; elle hazırlanan raporların yerini aldılar. Departmanların web uygulamalarını da Active Directory (LDAP) üzerinde, rol tabanlı erişimli tek bir iç portalda birleştirdik.</dd></div>\n        <div><dt>Derece</dt><dd>Apart Research Swarm Alignment hackathonu, Kasım 2026: “The Aggregate Gap: Supervising a Swarm That Spends Money, Measured in Cents” başlıklı çalışma ilk %25’e girdi.</dd></div>\n        <div><dt>Eğitim</dt><dd>Hacettepe Üniversitesi, Bilgisayar ve Öğretim Teknolojileri Eğitimi (lisans), Haziran 2027’de mezun.</dd></div>\n        <div><dt>Diğer</dt><dd>Albedo: Ay yüzeyine düşen güneş ışığından saati okuyan NASA Space Apps 2026 projesi (three.js, LOLA yükseklik verisi).</dd></div>\n        <div><dt>Diller</dt><dd>Türkçe (ana dil), İngilizce (B2)</dd></div>\n        <div><dt>Kullandıklarım</dt><dd class=\"stack\">C# · C++ · Python · Go · Unity · Godot · FastAPI · PostgreSQL · Docker</dd></div>\n        <div><dt>Yazılar</dt><dd><a href=\"#/yazilar\">Ölçüp yazdığım iki yazı</a></dd></div>\n        <div><dt>İletişim</dt><dd><a href=\"mailto:rizgarozan7@gmail.com\">rizgarozan7@gmail.com</a> · <a href=\"https://github.com/RizgarOzan\" lang=\"en\">GitHub</a> · <a href=\"https://www.linkedin.com/in/rizgarozan/\" lang=\"en\">LinkedIn</a></dd></div>\n        <div><dt>İlgi alanlarım</dt><dd>Türkçe arama ve RAG, oyun tasarımı ve arayüzler. React, JavaScript, Tailwind CSS ve Git de kullanıyorum.</dd></div>",
  "writing.kicker": "Yazılar",
  "writing.h2": "Ölçüp yazdıklarım",
  "writing.lead": "Projelerimde ölçtüğüm şeyler üzerine daha uzun notlar.",
  "credits.fine": "Silahlar, hayranların Sketchfab’de paylaştığı modeller; yazarlarının Creative Commons lisanslarıyla kullanıyorum. Tasarımlar ve isimler ilgili oyunlara ve yayıncılarına ait, site ticari değil. Dokular Poly Haven’dan (CC0). Ses kaynakları <a href=\"assets/audio/CREDITS.txt\">ayrıca listelendi</a>. Yazı tipleri Cormorant Garamond, EB Garamond ve IBM Plex Mono (SIL Open Font License). Sahne three.js ve GSAP ile çalışıyor.",
  "bd.facts": "<div><dt>Yayın</dt><dd>Gizemli bir ölümü araştıran dedektifin kısa macerası. Windows için indirilebilir.</dd></div>",
  "sd.p1": "Takıntılı, şiddete meyilli bir şef dost canlısı yaratıkları avlıyor; onları öldürmek ya da bağışlamak oyuncunun kararı. Toplanan malzemelerle yemek pişiriyor, müşteri ağırlıyor ve şüpheyi üstüne çekmemeye çalışıyor. Her gün av, mutfak ve servis arasında dönüyor.",
  "ns.actions": "<a class=\"btn primary\" href=\"https://github.com/RizgarOzan/insider-notification\">Kodu <span lang=\"en\">GitHub</span>’da gör</a>",
  "pt.actions": "<a class=\"btn primary\" href=\"https://github.com/RizgarOzan/pentarch\">Kodu <span lang=\"en\">GitHub</span>’da gör</a>",
  "about.email": "E-posta gönder",
  "oss.repos": "<li><b>mteb</b><span>23 PR</span><em lang=\"tr\">Embedding benchmark’ı; Türkçe arama görevim de içinde</em></li>\n        <li><b>kornia</b><span>18 PR</span><em lang=\"tr\">Bilgisayarlı görü; polinom çözücülerde ve geometride sayısal uç durumlar</em></li>\n        <li><b>snapclaim</b><span>13 PR</span></li>\n        <li><b>docling</b><span>9 PR</span><em lang=\"tr\">Belge dönüştürme; OCR modeli indirme, AFP ve EBCDIC biçimleri</em></li>\n        <li><b>unity-mcp</b><span>9 PR</span><em lang=\"tr\">Unity editörünü yapay zekâ ajanlarına bağlıyor</em></li>\n        <li><b>LightRAG</b><span>7 PR</span><em lang=\"tr\">RAG çatısı; metin ayrıştırma ve Markdown düzeltmeleri</em></li>\n        <li><b>mozilla/ai-dev</b><span>6 PR</span></li>\n        <li><b>module-replacements</b><span>6 PR</span></li>\n        <li><b>telegram-mcp</b><span>6 PR</span></li>\n        <li><b>browser-compat-data</b><span>5 PR</span></li>\n        <li><b>mteb/results</b><span>5 PR</span></li>\n        <li><b>sentence-transformers</b><span>4 PR</span></li>",
  "writing.writings": "<li><a href=\"yazilar/msvc-unordered-map.html\"><time datetime=\"2026-10-12\">12 Ekim 2026</time><b>MSVC’de çalışıyordu</b><span>C++ simülasyonumu hangi derleyicilerin fark edeceğini görmek için bilerek yanlış derledim. MSVC fark etmedi; gcc ve tarayıcı sürümü etti. Veri yapısı hatası gcc’de 881, tarayıcıda 860 maçı bozdu. Float üç derleyicide aynıydı; tek bir derleyici bayrağı 12 maçı kaydırdı.</span></a></li>\n        <li><a href=\"yazilar/turkce-bm25.html\"><time datetime=\"2026-09-19\">19 Eylül 2026</time><b>Türkçede BM25’i yenen model</b><span>Türkçe aramada klasik kelime eşleştirmeyi (BM25) bir yapay zekâ modelinin geçip geçemediğine 58 soruluk test setimle baktım. Küçük çok dilli model geçemedi, arama için eğitilmiş model geçti.</span></a></li>",
  "nav.list": "Liste",
  "nav.sound": "Ses açık",
};

// Strings built in JS, by their Turkish text.
const UI = {
  'Ses açık': 'Sound on', 'Ses kapalı': 'Sound off', Liste: 'List', Sahne: 'Scene',
  Demirhane: 'Forge', 'Demirhane’ye in': 'Go down to the forge', 'Rafta, yedek': 'Spare, on the rack',
  'Şu an örste': 'On the anvil now', 'Açık kaynak': 'Open source', 'Örsteki iş': 'On the anvil',
  Proje: 'Project', Hakkımda: 'About', Sayfa: 'Page', Yazılar: 'Writing', Yazı: 'Post',
  'Sahne görünümü': 'Scene view', 'Liste görünümü': 'List view', Görünüm: 'View',
  'Sesi kapat': 'Mute', 'Sesi aç': 'Turn sound on', Ses: 'Sound',
  'E-postayı kopyala': 'Copy email', Kopyalandı: 'Copied', Kaynaklar: 'Credits', Bulunamadı: 'Nothing found',
  'Projeler': 'Projects', 'Önceki': 'Earlier', 'Menü': 'More',
  'Proje, sayfa, bağlantı ara': 'Search projects, pages, links',
  'Hangi proje?': 'Which project?', 'Listenin tamamını aç': 'Open the full list',
  'Bildirim servisi': 'Notification service', 'CV’yi aç': 'Open CV', English: 'Türkçe', Dil: 'Language',
};

const META = {
  en: {
    "title": "Rızgar Ozan · game tools, backend, LLM evaluation",
    "description": "Rızgar Ozan builds game tools, backend services and LLM evaluations. 167 merged pull requests in 44 open-source repositories. Ankara, graduating June 2027.",
    "og": "A moonlit field of swords, each one a project: game tools, backend services, LLM evaluation.",
    "alt": "Swords stuck in the ground under the moon, with a ruined kingdom behind them",
    "locale": ["en_US", "tr_TR"],
    "toggle": "Türkçeye geç",
  },
  tr: {
    "title": "Rızgar Ozan · oyun araçları, backend, LLM değerlendirme",
    "description": "Rızgar Ozan oyun araçları, backend servisleri ve LLM değerlendirmeleri geliştiriyor. 44 açık kaynak projede 167 birleşen PR. Ankara, Haziran 2027’de mezun.",
    "og": "Ay ışığında bir kılıç tarlası; her kılıç bir proje: oyun araçları, backend servisleri, LLM değerlendirme.",
    "alt": "Ay ışığında toprağa saplanmış kılıçlar ve arkada yıkık bir krallık",
    "locale": ["tr_TR", "en_US"],
    "toggle": "Switch to English",
  },
};

export let lang = 'en';
export const t = (s) => lang === 'tr' ? s : UI[s] || s;

// The English originals, taken before anything else touches the page (ui.js adds small caps afterwards).
const html = new Map();
const attrs = new Map();
const nodes = [...document.querySelectorAll('[data-i18n]')];
nodes.forEach((el) => html.set(el, el.innerHTML));
const attrNodes = [...document.querySelectorAll('[data-i18n-attr]')].map((el) => {
  const pairs = el.dataset.i18nAttr.split(',').map((p) => p.split(':'));
  attrs.set(el, Object.fromEntries(pairs.map(([a]) => [a, el.getAttribute(a)])));
  return [el, pairs];
});

function apply(next) {
  const tr = next === 'tr';
  nodes.forEach((el) => {
    const v = tr ? TR[el.dataset.i18n] : html.get(el);
    if (v != null && el.innerHTML !== v) el.innerHTML = v;
  });
  attrNodes.forEach(([el, pairs]) => pairs.forEach(([a, k]) => {
    const v = tr ? TR[k] : attrs.get(el)[a];
    if (v != null) el.setAttribute(a, v);
  }));
  document.documentElement.lang = next;
  const m = META[next];
  const set = (sel, v) => document.querySelector(sel)?.setAttribute('content', v);
  document.title = m.title;
  set('meta[property="og:title"]', m.title);
  set('meta[property="og:url"]', `https://rizgarozan.github.io/${tr ? '?lang=tr' : ''}`);
  set('meta[name="description"]', m.description);
  set('meta[property="og:description"]', m.og);
  set('meta[property="og:image:alt"]', m.alt);
  set('meta[property="og:locale"]', m.locale[0]);
  set('meta[property="og:locale:alternate"]', m.locale[1]);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://rizgarozan.github.io/${tr ? '?lang=tr' : ''}`);
  const b = document.querySelector('[data-lang-toggle]');
  if (b) { b.setAttribute('aria-label', `EN|TR · ${m.toggle}`); b.lang = tr ? 'en' : 'tr'; }
}

export function setLang(next) {
  if (next !== 'tr') next = 'en';
  if (next === lang) return;
  lang = next;
  apply(next);
  try { localStorage.setItem(STORE, next); } catch { /* storage blocked: the link still carries it */ }
  // linkable: ?lang=tr (English is the plain address); the hash route stays as it is
  const u = new URL(location.href);
  if (next === 'tr') u.searchParams.set('lang', 'tr'); else u.searchParams.delete('lang');
  history.replaceState(history.state, '', u.pathname + u.search + u.hash);
  document.dispatchEvent(new CustomEvent('rz:lang', { detail: next }));
}

export const toggleLang = () => setLang(lang === 'en' ? 'tr' : 'en');

// First choice: the link, then what this visitor picked last time, then English.
const asked = new URLSearchParams(location.search).get('lang');
let start = asked === 'en' || asked === 'tr' ? asked : null;
if (!start) { try { start = localStorage.getItem(STORE) === 'tr' ? 'tr' : 'en'; } catch { start = 'en'; } }
lang = start;
apply(start);
if (asked === 'tr' || asked === 'en') { try { localStorage.setItem(STORE, start); } catch { /* not remembered */ } }
document.querySelector('[data-lang-toggle]')?.addEventListener('click', toggleLang);
