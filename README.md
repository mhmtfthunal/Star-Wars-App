# Star-Wars-App

Star Wars evreninden ilham alan, etkileyici bir UI/UX deneyimi sunan galaktik temalı React uygulaması.

![Star Wars](https://img.shields.io/badge/Star%20Wars-Themed-yellow?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3.1-61dafb?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.2-646cff?style=for-the-badge&logo=vite)

## Demo

Güç ile tanışın: Güzel animasyonlu, responsive bir web uygulaması deneyimi. Öne çıkanlar:
- **Animasyonlu Yıldız Alanı** - Parallax efektli 300+ twinkling yıldız
- **Glassmorphism Arayüz** - Modern bulanıklık ve transparanlık
- **3D Kart Animasyonları** - Lightsaber süpürme efektli etkileşimli hover
- **Dengeli Force Teması** - Jedi mavi, Sith kırmızı, Force mor renk paleti
- **Responsive Tasarım** - Masaüstü, tablet ve mobil için optimize

## API Bilgilendirmesi

**Not:** Orijinal görev `https://swapi.dev/` adresindeki Star Wars API kullanımını istiyordu, ancak bu API şu anda **erişilemiyor**.

Bu nedenle projede alternatif bir Star Wars API kullanılıyor:
- **Güncel API:** `https://swapi.info/api`
- **Orijinal (Erişilemez):** `https://swapi.dev/`

Her iki API de benzer Star Wars verileri sunduğu için proje gereksinimleri karşılanıyor.

## Özellikler

### UI/UX Tasarımı
- **Galaktik Karanlık Tema** - Nebula efektli derin uzay arka planları
- **Animasyonlu Yıldız Alanı** - Canvas tabanlı parçacık sistemi:
  - 300+ yıldız, 3 derinlik katmanı
  - Mouse takibiyle parallax etkisi
  - Twinkling animasyonlar
  - Ara sıra kayan yıldızlar
- **Glassmorphism** - Backdrop blur ile buzlu cam efekti
- **Dinamik Gradient Animasyonları** - Sürekli kayan renk geçişleri
- **Holografik Öğeler** - Fütüristik köşe vurguları ve sınırlar

### İşlevsellik
- **Starship Listesi** - Tüm Star Wars gemilerini gez
- **Arama ve Filtreleme** - Gemi adı veya modeline göre gerçek zamanlı arama
- **Sayfalama** - Daha fazla gemi yükle (sayfa başına 9)
- **Detay Görünümü** - Her gemi için tam teknik özellikler
- **Responsive Yerleşim** - Tüm ekran boyutlarına uyum:
  - Masaüstü: 3 sütunlu grid
  - Tablet: 2 sütunlu grid
  - Mobil: tek sütun

### Animasyonlar
- **Sayfa Yükleme** - Kademeli fade-in animasyonları
- **Kart Hover** - 3D perspektif dönüşümler ve ışık efektleri
- **Lightsaber Süpürme** - Kartlar üzerinde ışık süpürme animasyonu
- **Nabız Glows** - Jedi/Sith alternatif parlama efektleri
- **Yumuşak Geçişler** - Özenle seçilmiş easing fonksiyonları

### Erişilebilirlik
- **Azaltılmış Hareket Desteği** - `prefers-reduced-motion` ayarına saygı
- **Klavye Navigasyonu** - Tam klavye erişilebilirliği
- **Dokunma Optimizasyonu** - Dokunmatik cihazlar için optimize
- **Semantik HTML** - Doğru başlık yapısı ve ARIA etiketleri

## Teknoloji Yığını

- **React 18.3.1** - UI kütüphanesi
- **TypeScript 5.9** - Tip güvenliği
- **Vite 7.2** - Build aracı ve dev server
- **React Router 6.26** - Client-side routing
- **CSS3** - Custom properties, animasyonlar ve grid
- **Canvas API** - Yıldız alanı arka plan animasyonu

## Kurulum

```bash
# Depoyu klonlayın
git clone https://github.com/mhmtfthunal/Star-Wars-App.git

# Proje dizinine girin
cd Star-Wars-App

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

Uygulama `http://localhost:5173` adresinde (veya bir sonraki uygun portta) çalışır.

## Derleme

```bash
# Prod build oluştur
npm run build

# Prod build önizle
npm run preview
```

## Proje Yapısı

```
StarWarsApp/
  public/              # Statik dosyalar
  src/
    api/               # API entegrasyonu
      swapi.ts         # Star Wars API çağrıları
    pages/             # Sayfa bileşenleri
      StarshipListPage.tsx
      StarshipDetailPage.tsx
    utils/             # Yardımcı fonksiyonlar
      format.ts        # Veri formatlama yardımcıları
    App.tsx            # Ana uygulama bileşeni
    main.tsx           # Giriş noktası
    starfield.ts       # Canvas yıldız alanı animasyonu
    style.css          # Global stiller
  index.html
  package.json
  vite.config.ts
```

## Tasarım Sistemi

### Renk Paleti
- **Space Black:** `#0a0a0f` - Birincil arka plan
- **Jedi Blue:** `#00d4ff` - Birincil vurgu
- **Sith Red:** `#ff0055` - İkincil vurgu
- **Force Purple:** `#b84dff` - Üçüncül vurgu
- **Starlight:** `#e8eaf6` - Metin rengi

### Tipografi
- **Başlıklar:** Orbitron (futuristik, büyük harf)
- **Gövde:** Inter (okunabilir, modern)

### Animasyonlar
- **Hızlı:** 150ms - Mikro etkileşimler
- **Normal:** 300ms - Standart geçişler
- **Yavaş:** 600ms - Karmaşık animasyonlar

## Duyarlı Kırılımlar

- **Mobil:** < 768px (1 sütun)
- **Tablet:** 769px - 1024px (2 sütun)
- **Masaüstü:** > 1024px (3 sütun)

## Öne Çıkan Bileşenler

### Starfield Background
- Canvas tabanlı parçacık sistemi
- 60 FPS performans
- Sekme pasifken durur
- Cihaz kapasitesine göre parçacık sayısı

### Starship Cards
- Glassmorphic tasarım ve blur efektleri
- 3D hover dönüşümleri
- Renk kodlu glow (mavi/kırmızı/mor)
- Hover sırasında lightsaber süpürme animasyonu

### Arama İşlevi
- Gerçek zamanlı filtreleme
- Gemi adı ve modeline göre arama
- Performans için debounce
- Temizleme işlevi
