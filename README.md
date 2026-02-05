# Reactive

Reactive, Vite + React ile gelistirilmis tek sayfalik (SPA) bir fitness/gym landing page projesidir. Sayfa, bolum bazli yapilandirma ile hero, istatistikler, dersler, BMI hesaplayici, egitmenler, urunler, yorumlar ve iletisim gibi alanlari icerir.

**One Cikanlar**
- Navbar: Kaydirma ile arkaplan degisen sabit menü.
- Hero: Baslik, kisa tanitim metni ve aksiyon butonlari.
- Stats: Ozet metrik kartlari (course, workout, working hour, happy client).
- Classes: Sekmeli ders listesi ve saat bilgileri.
- BMI Calculator: Boy/kilo girdileri ile BMI hesaplama ve durum gostergesi.
- Trainers: Egitmen kartlari.
- Shop: Urun kartlari.
- Reviews: Musteri yorumlari.
- Contact: Iletisim bilgileri ve harita alani.

**Teknolojiler**
- React 18
- Vite 5
- CSS (global `styles.css`)

**Komutlar**
- `npm install`: Bagimliliklari yukler.
- `npm run dev`: Gelistirme sunucusunu baslatir.
- `npm run build`: Uretim derlemesi alir.
- `npm run preview`: Uretim ciktilarini onizler.

**Klasor Yapisi (Ozet)**
- `src/App.jsx`: Tum bolumleri birlestiren ana bileşen.
- `src/sections/`: Sayfa bolumleri (Hero, Stats, Classes, BMI, Trainers, Shop, Reviews, Contact, Footer).
- `src/components/`: Ortak kullanilan UI bilesenleri.
- `src/styles.css`: Genel stiller.
