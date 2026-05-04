# Local URL Shortener API

Project backend portfolio **tanpa cloud terlebih dahulu**. API ini berjalan di laptop kamu menggunakan Node.js, Express, Prisma, dan SQLite.

Project ini cocok untuk latihan backend karena kamu akan belajar:

- Membuat REST API
- Mendesain database sederhana
- Validasi request
- Error handling
- Rate limiting sederhana
- API key untuk endpoint sensitif
- Dokumentasi API dengan Swagger
- Analytics dasar untuk jumlah klik dan riwayat kunjungan

## Gambaran project

```txt
Browser / Postman
      |
      v
Express API di laptop
      |
      v
SQLite database lokal: prisma/dev.db
```

Contoh flow:

```txt
URL panjang: https://example.com/articles/backend-roadmap
Short URL : http://localhost:3000/backend101
```

Saat short URL dibuka, API akan redirect ke URL asli dan menambah jumlah klik.

## Tech stack

- Node.js
- Express.js
- SQLite
- Prisma ORM
- Swagger UI
- Zod validation
- In-memory rate limiting

## Fitur

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/health` | Cek server hidup |
| GET | `/docs` | Swagger API documentation |
| POST | `/api/links` | Membuat short URL |
| GET | `/:code` | Redirect ke URL asli |
| GET | `/api/links/:code` | Melihat analytics link |
| DELETE | `/api/links/:code` | Menghapus short URL |

Endpoint analytics dan delete memakai API key:

```txt
x-api-key: change-this-admin-key
```

Nilainya bisa kamu ubah di file `.env`.

## 1. Persiapan

Install dulu:

- Node.js versi 20 atau lebih baru
- Git, opsional tapi disarankan
- VS Code, Postman, atau Thunder Client

## 2. Jalankan project lokal

Masuk ke folder project:

```bash
cd local-url-shortener
```

Copy environment file:

```bash
cp .env.example .env
```

Install dependencies:

```bash
npm install
```

Jalankan migration database:

```bash
npx prisma migrate dev
```

Start server:

```bash
npm run dev
```

Buka di browser:

```txt
http://localhost:3000/health
http://localhost:3000/docs
```

Kalau berhasil, `/health` akan mengembalikan response seperti ini:

```json
{
  "status": "ok",
  "service": "local-url-shortener-api",
  "environment": "development"
}
```

## 3. Test API

### Buat short link

```bash
curl -X POST http://localhost:3000/api/links \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com/articles/backend-roadmap","customCode":"backend101"}'
```

Contoh response:

```json
{
  "id": "clx...",
  "code": "backend101",
  "url": "https://example.com/articles/backend-roadmap",
  "shortUrl": "http://localhost:3000/backend101",
  "clicks": 0,
  "createdAt": "2026-05-02T00:00:00.000Z"
}
```

### Coba redirect

```bash
curl -i http://localhost:3000/backend101
```

Atau buka langsung di browser:

```txt
http://localhost:3000/backend101
```

### Lihat analytics

```bash
curl http://localhost:3000/api/links/backend101 \
  -H "x-api-key: change-this-admin-key"
```

### Hapus short link

```bash
curl -X DELETE http://localhost:3000/api/links/backend101 \
  -H "x-api-key: change-this-admin-key"
```

## 4. Melihat database

Buka Prisma Studio:

```bash
npx prisma studio
```

Biasanya akan terbuka di:

```txt
http://localhost:5555
```

Di sana kamu bisa melihat tabel `Link` dan `Visit`.

## 5. Struktur folder

```txt
local-url-shortener/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── docs/
│   ├── lib/
│   ├── middleware/
│   ├── routes/
│   └── utils/
├── tests/
├── requests.http
├── .env.example
├── package.json
└── README.md
```

## 6. Cara menjelaskan project ini di portfolio

Kamu bisa tulis seperti ini:

> Local URL Shortener API adalah backend REST API untuk membuat short URL, melakukan redirect, dan menyimpan analytics klik. Project ini menggunakan Express.js, Prisma ORM, SQLite, validasi request, API key protection, rate limiting, dan Swagger documentation.

Highlight skill:

```txt
- Built REST API with Express.js
- Designed relational schema with Prisma ORM
- Implemented URL validation and custom short code handling
- Added redirect tracking and click analytics
- Protected analytics endpoint using API key
- Added Swagger API documentation
- Added local SQLite database for simple development setup
```

## 7. Upgrade berikutnya

Setelah versi lokal ini lancar, upgrade bertahapnya:

1. Ganti SQLite ke PostgreSQL
2. Tambahkan Docker Compose
3. Tambahkan authentication user
4. Deploy ke cloud
5. Tambahkan Redis cache dan rate limiting production
