# Ayarlar, dil, tema ve MCP tümleştirmeleri

## Ayarları açma

Ana ekranın sol alt köşesindeki ayarlar düğmesi ayar panelini açar: AI Modeli, Genel, Entegrasyonlar ve Hakkında.

![Ayarlar ▸ Genel: dil, tema ve otomatik kaydetme](img/settings-general.png)


## Dil

- Ayarlar **23 arayüz dili** sunar: İngilizce, Basitleştirilmiş Çince, Japonca, Korece, Fransızca, Almanca, İspanyolca, Tayca, Endonezce, Rusça, Arapça, Portekizce, İtalyanca, Lehçe, Çekçe, Felemenkçe, Malayca, İbranice, Hintçe, Geleneksel Çince, Vietnamca, Türkçe, Macarca.
- Geçiş hemen uygulanır ve kalıcıdır; yerel menü çubuğu dille birlikte yeniden oluşturulur.

## Tema

Açık / Koyu / Sistem. Sistem, işletim sisteminin görünümünü izler ve düzenleyiciler titreşmeden eşzamanlı olarak yeni görünüme geçer.

## Genel

- **AI kenar çubuğu konumu** (sol veya sağ), **AI paneli metin boyutu** ve **AI sohbetinde yazım denetimi**.
- **Yeni belgelerde AI panelini aç** — kapalıyken yeni bir belge, panel daraltılmış ve tek tık uzakta olarak başlar.
- **Tüm belgeleri otomatik kaydet** her düzenleyicide Otomatik Kaydet'i varsayılan olarak açar; tek bir pencere için yine de kapatabilirsiniz.
- **Hariç tutulan klasörler** — bu klasörlerdeki dosyalar son kullanılanlar, arama ve oturum geri yükleme dışında tutulur.
- **Değiştir** düğmesiyle **Kayıt Konumu** ve .docx / .xlsx / .pptx dosyalarını GenOffice'e atamak için **Office belgeleri için varsayılan uygulama**.

## Hakkında

- **Sürüm**, projenin GitHub bağlantısı ve bir **GitHub'da Yıldızla** düğmesi.
- **Güncelleme Kanalı**: Kararlı veya Beta. Değiştirmek hemen etkili olur ve güncelleme denetler; bir Beta kurulumunu Kararlı'ya geri düşürmez.

## Varsayılan uygulama bağlamaları

Ayarlar, GenOffice'i .docx / .xlsx / .pptx / .pdf ve benzerleri için işleyici olarak kaydedebilir (platform düzeyinde varsayılan uygulama kaydı; istendiğinde onaylayın).

## Üçüncü taraf bildirimleri ve güncellemeler

- Yardım ▸ Üçüncü taraf bildirimleri: uygulamayla gönderilen tam açık kaynak lisans envanteri.
- Yardım ▸ Güncellemeleri denetle: elle denetimi tetikler; daha yeni bir sürüm yükleme ister.

## MCP tümleştirmesi (ileri düzey kullanıcılar / AI istemcileri için)

**Tümleştirmeler**, GenOffice'i bir kodlama aracısına bağlayan bölmedir ve kendi makalesi vardır: Bir kodlama aracısını bağlama. Kısa sürüm — bir yol seçin (komut satırı veya MCP), o bölümü izleyin, sonra yeni bir sohbet başlatıp sorun.

![Ayarlar ▸ Tümleştirmeler: üç adım, ardından beceri satırları ve MCP seçenekleri](img/settings-integrations.png)

**Yerel HTTP sunucusu** altında uygulama sunucuyu kendisi çalıştırabilir — bir etkinleştirme anahtarı, bir bağlantı noktası — ve **Gelişmiş**, durum denetimi URL'si ile günlük dosyasını ekler. Yalnızca localhost üzerinde dinler.

## Komut satırı kopya kağıdı

| Komut              | Ne yapar                      |
| ------------------ | ----------------------------- |
| `genoffice <file>` | bir dosya açar                |
| `genoffice mcp`    | yerel MCP sunucusunu başlatır |
| `genoffice --help` | tüm komutlar ve bayraklar     |
