# NewsGuard AI: İş Akışı Detayları ve Ek Kaynaklarla Genişletme

## 1. Düğüm Zinciri ve Veri Akışı
- **Tetikleyici ve Paralel RSS Okuma:** `When clicking 'Execute workflow'` tetikleyicisiyle `RSS Read` ve `RSS Read1` düğümleri paralel çalışarak haber akışlarını çeker.
- **Filtreleme ve Birleştirme:** `Limit` ve `Limit1` düğümleriyle her koldan seçilen öğeler `Merge` (`append`) düğümünde tek veri akışında birleştirilir (çalışmada 2 + 2 = 4 haber birleştirilmiştir).
- **LLM Analizi (`Gemini 3.5 Flash`):** `Basic LLM Chain` ve `Google Gemini Chat Model` (`Gemini 3.5 Flash`) düğümleri her haber için Türkçe çeviri başlık, kategori etiketi (*Güvenlik*, *Siyaset*, *Teknoloji*, *Ekonomi* vb.) ve en fazla 2 cümlelik özet üretir.
- **Biçimlendirme ve Telegram Teslimatı:** `Code in JavaScript` düğümü üretilen çıktıları numaralayarak (`Haber 1`, `Haber 2`...) tek bir `rapor` alanında toplar; `Send a text message` düğümü ise BotFather ile oluşturulan bot üzerinden bu raporu Telegram'a gönderir.

## 2. Reuters ve Ek Haber Kaynaklarıyla Genişletme
Mevcut akışa **Reuters** veya farklı haber/güvenlik/teknoloji RSS kaynaklarını eklemek için şu adımlar uygulanabilir:
1. Akışa yeni `RSS Read` düğümleri ekleyip ilgili kaynağın RSS URL'sini tanımlamak.
2. Her ek kaynaktan kaç kayıt işleneceğini `Limit` düğümüyle belirlemek (örneğin kaynak başına 2 öğe).
3. `Merge` düğümünün giriş sayısını (`Number of Inputs`) yeni dallara göre artırmak.
4. `Code in JavaScript` içinde kaynak bilgisini (örneğin kaynak adı veya kategori filtresi) bülten metnine ekleyerek farklı kaynaklardan gelen haberleri tek raporda net biçimde ayırt etmek.

## 3. Operasyonel Notlar ve İyileştirme Alanları
- Zamanlayıcı (`Schedule Trigger`) eklendiğinde günlük/saatlik otomatik bülten akışına dönüştürülebilir.
- Kritik güvenlik veya siyasi gelişmelerde model özetinin yalnızca kaynak metindeki ifadelerle sınırlı kalması ve mümkünse kaynak bağlantısının da bültene eklenmesi doğruluk takibini kolaylaştırır.
