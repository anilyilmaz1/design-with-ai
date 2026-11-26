# Eleştiri Listesi

Her maddeyi **0, 1 veya 2** ile puanlayın: 0 = yok/kötü, 1 = kısmen, 2 = iyi. En yüksek puan 20'dir.

AI'ın kendi raporuna güvenmeyin; ekranlara **siz** bakın.

| # | Madde | Tur 1 | Tur 2 | Tur 3 |
| --- | --- | --- | --- | --- |
| 1 | **Hiyerarşi:** Her ekranda gözün ilk gittiği tek bir şey var. |1 |2 | 2|
| 2 | **Ana aksiyon:** Her ekranda ne yapmam gerektiği 2 saniyede belli. |1 |1 | 2|
| 3 | **Kontrast:** Metinler **iki temada da** rahat okunuyor (4.5:1, [kontrol et](https://webaim.org/resources/contrastchecker/)). |0| 1| 2|
| 4 | **Renk:** Gri tonlar taşıyor; vurgu rengi sadece seçili / güncel olanda. |0 |2 |2 |
| 5 | **Tipografi:** Tek aile, en fazla 5 boyut, rakamlar sütunda hizalı. | 1| 2| 2|
| 6 | **Boşluk:** Ait olan şeyler yakın, gruplar arası nefes alıyor. | 0|1 | 1|
| 7 | **Tıklama ve durumlar:** Butonlar rahat tıklanır (ana buton ≥ 44px); hover, odak ve boş/hata durumları var. |1 | 2|2 |
| 8 | **Form:** Alanların görünür etiketi var, hata durumu düşünülmüş. |1 |1 |2 |
| 9 | **Özgünlük:** "AI yaptı" belli değil (gradient, emoji ikon, her şey ortalı vb. yok). | 0| 2| 2|
| 10 | **Persona:** Bu tasarım DESIGN.md'deki kişiye gerçekten uygun. |1 | 2|2 |
| | **Toplam (20)** |6 | 16| 19|

## Tur 3: Hedefli geri bildirim

Tur 2'de en düşük puan alan 3 madde için AI'a **somut** geri bildirim verin.

| ❌ Belirsiz | ✅ Hedefli |
| --- | --- |
| "Daha güzel yap." | "Listede tarih kaybolmuş; tarihi ilk sütuna al, değeri 15px medium, gün adını soluk yaz." |
| "Daha modern olsun." | "Gölgeleri kaldır; derinliği panel → inset katmanı ve 1px çizgiyle ver." |
| "Buton kötü." | "Kayıt butonu açık temada vurgu renginde ve 3.1:1; --btn rengine al, 44px yap, formun sağ altına koy." |

Yazdığınız geri bildirimler:

1. **Ana aksiyon (Madde 2):** Sağ detay panelindeki "Bu Harcamayı Kapatıldı İşaretle" ikincil butonunu `--radius-pill` (999px) yerine `--radius-md` (12px) yap ki sağ üstteki tek birincil `+ Harcama Ekle` butonuyla yarışmasın; ayrıca "En Az İşlemle Kapatma" satırlarına doğrudan `Ödendi` hızlı aksiyon butonu ekle.
2. **Kontrast (Madde 3):** Açık ve koyu temada ikincil metinlerin (`--text-3`) okunabilirliğini 4.5:1 üzerine çıkar (`--text-3: #525a66` / koyu temada `#9da4b0`) ve bakiye listesindeki alacak/borç rakamlarını `--accent-text` / `--debt-text` ile renklendir.
3. **Boşluk ve katlama çizgisi (Madde 6):** Üstteki özet kartları ve orta panellerin dikey boşluklarını sıkılaştırarak "Harcama Kayıtları" tablosunun en az ilk 3 satırının sayfayı kaydırmadan doğrudan görünmesini sağla.

## Tur 3: Skill'e işleyin

Bu turda öğrendiğiniz en az **2 kuralı** `skills/ui-design/SKILL.md` dosyasının en altındaki **Team learnings** bölümüne yazın (Kural / Neden / Örnek). Sonra AI'a skill'i yeniden okutup `round-3/index.html`'i üretin.

Böylece bir dahaki sefere aynı hatayı düzeltmenize gerek kalmaz: skill artık sizin zevkinizi biliyor.
