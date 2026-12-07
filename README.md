# NewsGuard AI — n8n, Google Gemini ve Telegram ile Haber Analiz Sistemi

**NewsGuard AI**, **n8n** iş akışı otomasyonu üzerinde paralel **RSS Read** düğümleriyle haber kaynaklarından veri toplayan, `Limit` ve `Merge` (`append`) ile kayıtları birleştiren, **Basic LLM Chain** ve **Google Gemini** (`Gemini 3.5 Flash`) aracılığıyla Türkçe başlık, kategori ve en fazla 2 cümlelik özet üreten, ardından **JavaScript** düğümüyle tek bülten haline getirip **Telegram Bot** (`Haber ozet raporu`) üzerinden ileten otomasyon çalışmasıdır[cite: 89, 92, 93, 94, 95, 96, 97, 98].

---

## Uçtan Uca İş Akışı

1. **Tetikleyici ve Paralel RSS Okuma:** `When clicking 'Execute workflow'` tetikleyicisiyle `RSS Read` ve `RSS Read1` düğümleri paralel çalışarak haber akışlarını çeker[cite: 92, 93].
2. **Sınırlandırma ve Birleştirme:** `Limit` ve `Limit1` ile her koldan seçilen kayıtlar `Merge` (`append`) düğümünde birleştirilir (örnek çalışmada 2 + 2 = 4 haber)[cite: 92, 93].
3. **Gemini ile Analiz ve Özetleme:** `Basic LLM Chain` + `Google Gemini Chat Model` (`Gemini 3.5 Flash`) her haber için *Başlık*, *Kategori* (ör. Güvenlik, Siyaset, Teknoloji, Ekonomi) ve *Özet* (en fazla 2 cümle) üretir[cite: 94, 95].
4. **JavaScript ile Bülten Biçimlendirme:** `Code in JavaScript` düğümü üretilen çıktıları numaralayarak (`Haber 1`, `Haber 2`...) tek bir `rapor` metninde toplar[cite: 96].
5. **Telegram Teslimatı:** `Send a text message` düğümü oluşturulan bülteni Telegram botu üzerinden kullanıcıya gönderir[cite: 97, 98].

---

## Kaynaklar ve Bağlantılar

- **Paylaşım Bağlantısı (LinkedIn):** https://www.linkedin.com/feed/update/urn:li:activity:7481423913315651585/
- **Teknoloji Yığını:** n8n, RSS Akışları (Reuters / haber kaynakları), Google Gemini (`Gemini 3.5 Flash`), JavaScript, Telegram Bot API[cite: 91, 95, 96, 97]

---

## Depo İçeriği

- `README.md` — Mimari özeti, akış adımları, kaynak bağlantısı ve depo haritası.
- `docs/is-akisi-ve-genisletme-notlari.md` — Düğüm detayları, prompt yapısı, canlı çıktı gözlemleri ve Reuters/ek haber kaynaklarıyla genişletme rehberi.
- `scripts/format-telegram-bulletin.js` — Özetlenen haber öğelerini numaralı tek bültene dönüştüren JavaScript düğüm kodu[cite: 96].
