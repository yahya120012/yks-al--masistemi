# YKS360 Mimari Taslak (V1)

## Genel Bakış

- **Frontend:** Vanilla HTML + CSS + ES Modules (lite-server ile lokal geliştirme, hash tabanlı router)
- **Backend:** Node + Express + TypeScript
- **DB/ORM:** PlanetScale (MySQL) + Prisma
- **Auth:** JWT (access + refresh)
- **Deployment:** Netlify / static host (FE) · Render (BE) / PlanetScale (DB)

## Modüller

### 1. Auth & Profil
- Kayıt, giriş, logout
- Öğrenci hedefleri (TYT/AYT, alan, günlük süre)
- Admin rolü (role-based guard)

### 2. Çalışma Planı
- Haftalık plan şablonu (mock AI)
- Kullanıcı geri bildirimine göre yeniden hesaplama
- Günlük görev listesi

### 3. Ders & Konu
- Ders -> konu -> içerik hiyerarşisi
- Mock videolar (YouTube linkleri)
- Mini testler (5 soru, zorluk etiketi)
- Test sonuç raporu + net grafiği

### 4. Deneme Takip
- Deneme kaydı (ders bazlı net, toplam süre)
- Trend grafikleri (ortalama, en iyi, en kötü)
- Zayıf ders önerileri

### 5. Topluluk
- Soru paylaşımı (başlık, açıklama, görsel URL)
- Yorum/yanıt sistemi (v2'de gerçek zamanlı)

### 6. Admin Paneli
- Dashboard metrikleri:
  - Toplam kullanıcı, aktif kullanıcı
  - Ders/konu istatistikleri
  - Test & deneme analitiği
  - Video performansı
  - Geri bildirim listesi
- İçerik CRUD (ders, konu, test, video)
- Kullanıcı yönetimi (role assign, ban)

## Backend Katmanları

```
src/
 ├─ app.ts (Express bootstrap)
 ├─ server.ts
 ├─ config/       # env, db
 ├─ modules/
 │   ├─ auth/
 │   ├─ users/
 │   ├─ study-plans/
 │   ├─ subjects/
 │   ├─ tests/
 │   ├─ mock/
 │   └─ admin/
 └─ utils/
```

Prisma şeması temel tablolar:

- `User`, `Profile`, `StudyGoal`
- `Subject`, `Topic`, `Video`, `MiniTest`, `MiniTestQuestion`
- `StudyPlan`, `StudyTask`
- `TrialExam`, `TrialExamResult`
- `ForumPost`, `ForumReply`
- `Feedback`

## Frontend View Akışı (hash routing)

- `#/home` – Landing
- `#/auth` – giriş/kayıt formları
- `#/dashboard` – öğrenci ana ekranı
- `#/subjects` – ders/konu listesi
- `#/trials` – deneme geçmişi + ekleme formu
- `#/admin` – rol kontrollü admin metrikleri

## Durum Yönetimi

- RTK Query (API çağrıları + cache)
- Zustand veya Context (lightweight UI state)
- React Query de alternatif olarak değerlendirilebilir

## Mock Stratejisi

- Backend'de `data/mock/` klasöründe JSON seed'leri
- Prisma ile PlanetScale şeması hazırlanır fakat dev modda SQLite kullanılabilir
- Prod release öncesi mock veriler, gerçek içerik API/DB migrasyonu ile değiştirilecek

## Geliştirme Sprintleri

1. Çekirdek scaffolding (repo, lint, prettier, CI)
2. Auth + kullanıcı profile flow
3. Ders/konu + mini test API + UI
4. Çalışma planı + dashboard
5. Deneme takibi + grafikler
6. Admin paneli + içerik yönetimi
7. Topluluk alanı
8. Hardening, test, deploy


