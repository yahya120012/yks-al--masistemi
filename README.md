# YKS360 – Akıllı Çalışma Platformu

Mock içeriklerle çalışan, ölçeklenebilir YKS hazırlık platformunun v1 planı.

## Vizyon

- AI destekli çalışma planları
- Ders/konu bazlı video ve mini test önerileri
- Deneme sınavı analizi ve grafikler
- Topluluk tabanlı soru paylaşımı
- Yönetim için detaylı admin paneli

## Teknoloji Yığını

- **Frontend:** Vanilla HTML + CSS + ES Modules (lite-server ile lokal geliştirme)
- **Backend:** Node.js 20 + Express + TypeScript + Prisma (Render)
- **Database:** PlanetScale (MySQL uyumlu)
- **Auth:** JWT (E-posta + şifre)

## Monorepo Yapısı

```
├── backend          # Express API + Prisma
├── frontend         # Statik HTML/CSS/JS arayüzü (lite-server)
├── docs             # Mimari ve ürün dokümantasyonu
└── README.md
```

## V1 Yol Haritası

1. Landing Page
2. Auth (kayıt + giriş)
3. Öğrenci dashboard
4. Ders/konu sayfaları + mini testler
5. Deneme takip sistemi
6. Admin paneli (metrikler + içerik CRUD)

Tüm içerikler mock verilerle başlar, API/gerçek veri entegrasyonu v2'ye bırakılır.

## Kurulum (dev ortamı)

1. `cd backend && npm install`
2. `cd backend && copy env.example .env` → `JWT_SECRET` değerini güncelle
3. `cd backend && npm run dev`
4. Yeni terminal: `cd frontend && npm install`
5. Gerekirse `frontend/config.js` içindeki `API_URL` değerini değiştir
6. `cd frontend && npm run dev`
7. Tarayıcıda `http://localhost:5173` adresini aç

## Lisans

Proprietary – YKS360 ekibi iç kullanımı.


