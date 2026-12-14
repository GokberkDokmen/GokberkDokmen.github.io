# gokberkdokmen.github.io

Kişisel portfolyo sitem. Canlı: **https://gokberkdokmen.github.io**

Framework ve kütüphane yok: tek HTML, tek CSS, tek JS. Yazı tipi Schibsted Grotesk (Google Fonts). GitHub Pages'te doğrudan yayınlanır.

## Yapı

```
index.html              tüm içerik (TR + EN)
assets/css/style.css    tasarım — renkler/ölçüler en üstte :root içinde
assets/js/site.js       dil değiştirici, mobil menü, proje filtresi
images/avatar.jpg       profil fotoğrafı
images/og-profil.jpg    link paylaşıldığında çıkan önizleme görseli
images/work/            proje görselleri
.nojekyll               GitHub Pages'in Jekyll işlemesini atlaması için
```

## İki dillilik

Her metnin iki kopyası var; diğer dildeki CSS ile gizleniyor:

```html
<span lang="tr">Projeler</span><span lang="en">Work</span>
```

Sağ üstteki TR/EN düğmesi seçimi `localStorage`'a kaydeder. İlk ziyarette tarayıcı
diline bakılır. `?lang=en` ile doğrudan İngilizce link verilebilir
(ör. Freelancer.com profili için `https://gokberkdokmen.github.io/?lang=en`).

**Yeni metin eklerken iki dili de yaz.**

## Yeni proje ekleme

1. Görseli `images/work/` altına koy. Telefon ekran görüntüleri dikey (9:19.5 civarı) olmalı.
2. `index.html` içinde `id="work"` bölümündeki bir `<article class="project">` bloğunu kopyala.
3. `data-cat` ile filtre kategorisini ver: `mobile`, `game`, `hardware` (boşlukla birden fazla).

## Yerelde çalıştırma

```bash
python -m http.server 8000
# http://localhost:8000
```
