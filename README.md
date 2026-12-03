# Staj ve İş İlanı Panosu

Öğrencilerin ve yeni mezunların staj ve iş ilanlarını inceleyebileceği, alana veya anahtar kelimeye göre filtreleyebileceği, ilgilendiği ilanları tarayıcı belleğinde kaydedebileceği ve başvuru formu gönderebileceği tek sayfalık web uygulaması.

## Canlı Demo

Uygulamanın yayındaki sürümüne GitHub Pages üzerinden ulaşabilirsiniz:  
**https://yekurtulus1244.github.io/webtek-ilan-panosu/**

## Özellikler

- **Anlamsal HTML5 İskeleti:** `header`, `nav`, `main`, `section` ve `footer` etiketleriyle erişilebilir ve düzenli sayfa yapısı.
- **Duyarlı (Responsive) Tasarım:** CSS Grid ve özel CSS değişkenleri (`--ton`) ile hem mobil (375px) hem masaüstü (1200px+) ekranlara uyumlu kart yerleşimi.
- **Dinamik Veri Yükleme:** `fetch` API ve ES modül yapısı (`veri.js`) kullanılarak `ilanlar.json` kaynağından asenkron ilan çekme ve yükleniyor/hata/boş durum yönetimi.
- **Anlık Süzme ve Arama:** Seçilen uzmanlık alanına (`Ön yüz`, `Arka uç`, `Veri`, `Sistem`) ve pozisyon/firma adına göre eşzamanlı filtreleme.
- **Kalıcı "Başvuracaklarım" Listesi:** `localStorage` desteği sayesinde seçilen ilanların sayfa yenilense bile korunması ve canlı sayaç takibi.
- **Doğrulamalı Başvuru Formu:** HTML5 yerleşik doğrulama kuralları (`required`, `type="email"`, `type="url"`, `pattern`) ve sayfa yenilenmeden geri bildirim veren form kontrolü.

## Dosya Yapısı

- `index.html` — Sayfa iskeleti, süzgeç denetimleri ve başvuru formu
- `stil.css` — Tema değişkenleri, duyarlı ızgara düzeni ve bileşen stilleri
- `ilanlar.json` — Staj ve iş ilanlarını barındıran JSON veri kaynağı
- `veri.js` — JSON verisini ağdan çeken ES modülü
- `app.js` — Arayüz oluşturma, filtreleme ve `localStorage` yönetimi
- `form.js` — Başvuru formu gönderim ve geri bildirim işlemleri
- `README.md` — Proje açıklaması ve kullanım bilgileri

## Yerelde Çalıştırma

Proje `fetch` ve ES modülleri (`type="module"`) kullandığı için dosyayı doğrudan `file://` protokolüyle açmak yerine yerel bir geliştirme sunucusu üzerinden çalıştırmanız gerekir:

1. Depoyu bilgisayarınıza klonlayın ve klasörü **Visual Studio Code** ile açın.
2. VS Code üzerinde **Live Server** eklentisini kurun.
3. Sağ alt köşedeki **Go Live** düğmesine tıklayarak uygulamayı tarayıcıda görüntüleyin.