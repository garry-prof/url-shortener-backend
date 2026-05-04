# 🔗 Local URL Shortener API

A backend REST API for generating short URLs, managing redirects, and tracking click analytics. Built with **Node.js, Express, Prisma, and SQLite** — perfect for learning backend development without cloud setup.

> Similar to bit.ly but running entirely on your local machine

## ✨ Features

- **Short URL Generation** - Create custom short codes for long URLs
- **Smart Redirects** - Automatic redirect to original URL with click tracking
- **Analytics Dashboard** - Track clicks, visits, and user data per link
- **API Key Protection** - Secure admin endpoints with authentication
- **Swagger Documentation** - Interactive API testing interface
- **Request Validation** - Zod-powered input validation
- **Rate Limiting** - Built-in protection against abuse
- **SQLite Database** - Zero-config local database setup

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Runtime** | Node.js 20+ |
| **Framework** | Express.js |
| **Database** | SQLite + Prisma ORM |
| **Validation** | Zod |
| **Documentation** | Swagger/OpenAPI |
| **Rate Limiting** | In-memory middleware |

## 📋 API Endpoints

```
GET    /health                    → Server status
GET    /docs                      → Swagger UI
POST   /api/links                 → Create short URL
GET    /:code                     → Redirect to original
GET    /api/links/:code           → View analytics (requires API key)
DELETE /api/links/:code           → Delete link (requires API key)
```

**Authentication:** Include `x-api-key: change-this-admin-key` header for protected endpoints

## 🚀 Quick Start

### Prerequisites
- Node.js 20 or higher
- Git (optional)
- Postman / Thunder Client (optional)

### Installation

```bash
# 1. Clone repository
git clone https://github.com/garry-prof/url-shortener-backend.git
cd local-url-shortener

# 2. Setup environment
cp .env.example .env

# 3. Install dependencies
npm install

# 4. Initialize database
npx prisma migrate dev

# 5. Start development server
npm run dev
```

Visit `http://localhost:3000` to verify the server is running.

## 📝 Usage Examples

### Create a Short Link

```bash
curl -X POST http://localhost:3000/api/links \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example.com/articles/backend-roadmap",
    "customCode": "backend101"
  }'
```

**Response:**
```json
{
  "id": "clx123...",
  "code": "backend101",
  "url": "https://example.com/articles/backend-roadmap",
  "shortUrl": "http://localhost:3000/backend101",
  "clicks": 0,
  "createdAt": "2026-05-02T00:00:00.000Z"
}
```

### Use the Short Link

```bash
# Opens in browser or via curl
curl -i http://localhost:3000/backend101

# Automatically redirects to original URL
# and increments click counter
```

### View Analytics

```bash
curl http://localhost:3000/api/links/backend101 \
  -H "x-api-key: change-this-admin-key"
```

### Delete a Link

```bash
curl -X DELETE http://localhost:3000/api/links/backend101 \
  -H "x-api-key: change-this-admin-key"
```

## 🗂 Project Structure

```
local-url-shortener/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── migrations/            # Migration history
├── src/
│   ├── app.js                 # Express configuration
│   ├── server.js              # Entry point
│   ├── docs/                  # Swagger documentation
│   ├── lib/                   # Helper functions
│   ├── middleware/            # Custom middleware (auth, rate-limit)
│   ├── routes/                # API route handlers
│   └── utils/                 # Utilities
├── tests/                     # Test suite
├── .env.example               # Environment template
├── package.json
└── README.md
```

## 🔍 Database Schema

The project uses two main tables:

**Link Table**
- `id` - Unique identifier
- `code` - Short URL code
- `url` - Original long URL
- `clicks` - Click counter
- `createdAt` - Creation timestamp

**Visit Table**
- `id` - Unique identifier
- `linkId` - Reference to Link
- `userAgent` - Visitor browser info
- `referer` - Referrer URL
- `visitedAt` - Visit timestamp

View the database with Prisma Studio:
```bash
npx prisma studio
```
Opens at `http://localhost:5555`

## 📊 Portfolio Highlight

### What You'll Demonstrate

✅ **REST API Development** - Full CRUD operations with Express  
✅ **Database Design** - Relational schema with Prisma ORM  
✅ **Request Validation** - Input validation with Zod  
✅ **Error Handling** - Comprehensive error management  
✅ **Authentication** - API key-based protection  
✅ **Analytics** - Click tracking and visit history  
✅ **API Documentation** - Interactive Swagger UI  
✅ **Code Organization** - Clean, maintainable structure  

### Portfolio Description

> Built a fully functional URL shortener REST API with Express.js and Prisma ORM. Implemented URL validation, custom short code generation, click analytics tracking, and API key authentication. Features include Swagger documentation, rate limiting, and SQLite persistence for local development.

## 🎓 Learning Outcomes

After completing this project, you'll understand:
- RESTful API design principles
- Express.js middleware and routing
- Prisma ORM for database operations
- Request validation and error handling
- Authentication mechanisms
- API documentation with Swagger
- Local development workflows

## 🚀 Future Enhancements

### Phase 2: Production Ready
```
1. PostgreSQL migration (replace SQLite)
2. Docker Compose setup
3. Unit & integration tests
4. CI/CD pipeline (GitHub Actions)
```

### Phase 3: Advanced Features
```
1. User authentication (JWT/OAuth)
2. Redis caching layer
3. Production rate limiting
4. Advanced analytics dashboard
5. QR code generation
```

### Phase 4: Cloud Deployment
```
1. Deploy to Railway / Render
2. Environment-specific configs
3. Error tracking (Sentry)
4. Database backups
5. Monitoring & logging
```

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Test with Postman/Thunder Client using `requests.http` file included in the project.

## 📚 Documentation

- **API Docs** - Visit `/docs` endpoint (Swagger UI)
- **Environment Setup** - Check `.env.example`
- **Database** - See `prisma/schema.prisma`

## 🤝 Contributing

This is a portfolio project. Feel free to fork and customize it!

## 📄 License

MIT License - feel free to use for learning and portfolio projects

## 📞 Support

- Check the `/docs` endpoint for API documentation
- Review `requests.http` for example requests
- Open an issue if you encounter problems

---

**Ready to level up?** After mastering this project, try deploying it to the cloud or adding authentication! 🚀
