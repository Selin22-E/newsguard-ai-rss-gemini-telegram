# NewsGuard AI: İş Akışı Detayları ve Ek Kaynaklarla Genişletme

## 1. Düğüm Zinciri ve Yapılandırma
- **Paralel RSS Toplama:** `RSS Read` ve `RSS Read1` düğümleri ile haber akışları okunur[cite: 92, 93].
- **Filtreleme ve Birleştirme:** `Limit` / `Limit1` ve `Merge` (`append`) ile seçili haberler tek akışta birleştirilir[cite: 92, 93].
- **LLM Prompt ve Model:** `Basic LLM Chain` düğümünde her haber için *Başlık* (Türkçe çevirisi), *Kategori* ve *Özet* (en fazla 2 cümle) istenmiş; `Google Gemini Chat Model` (`Gemini 3.5 Flash`) ile çıktılar üretilmiştir[cite: 94, 95].
- **Biçimlendirme ve Bildirim:** `Code in JavaScript` ile tek metin (`rapor`) oluşturulmuş ve `Send a text message` ile Telegram üzerinden iletilmiştir[cite: 96, 97, 98].

## 2. Reuters ve Ek Haber Kaynaklarıyla Genişletme Önerisi
Mevcut iki RSS koluna ek olarak Reuters veya farklı haber/teknoloji/güvenlik kaynaklarını sisteme dahil etmek için:
1. Akışa yeni `RSS Read` düğümleri ekleyip ilgili kaynağın RSS besleme URL'sini tanımla.
2. Her ek kaynaktan kaç haber alınacağını `Limit` düğümüyle sınırla (örneğin kaynak başına 2 haber).
3. `Merge` düğümünün giriş sayısını (`Number of Inputs`) artırıp yeni dalları tek akışta birleştir.
4. `Code in JavaScript` içinde kaynak bilgisini (örneğin kaynak adı veya kategori) bülten metnine dahil ederek farklı haber akışlarını tek raporda ayrıştırabilirsin.
