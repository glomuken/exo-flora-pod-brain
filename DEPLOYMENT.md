# 🚀 Exo Flora Smart Pod - Deployment Guide

## Overview
This guide covers multiple deployment options for the Exo Flora Smart Pod Mars Mission Control System.

## Prerequisites
- Python 3.11+
- Node.js 18+
- npm or yarn
- Docker (for containerized deployment)
- Git

## Deployment Options

### 1. 🏠 Local Production Deployment

**Quick Start:**
```bash
./deploy-local.sh
```

**Manual Steps:**
```bash
# 1. Build frontend
cd frontend
npm install
npm run build

# 2. Install backend dependencies
cd ../backend
pip install -r requirements.txt

# 3. Start production server
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

**Access:**
- Application: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

### 2. 🐳 Docker Deployment

**Start with Docker Compose:**
```bash
docker-compose up -d --build
```

**Individual containers:**
```bash
# Build and run backend
docker build -t exo-flora-backend ./backend
docker run -p 8000:8000 exo-flora-backend

# Build and run frontend
docker build -t exo-flora-frontend ./frontend
docker run -p 80:80 exo-flora-frontend
```

**Access:**
- Application: http://localhost
- Backend API: http://localhost:8000

---

### 3. ☁️ Cloud Deployment (Heroku)

**Setup:**
```bash
# Install Heroku CLI and login
heroku login

# Create Heroku app
heroku create your-exo-flora-app

# Deploy
git add .
git commit -m "Deploy Exo Flora Smart Pod system"
git push heroku main
```

**Environment Variables:**
Set these in Heroku dashboard or CLI:
```bash
heroku config:set ENVIRONMENT=production
heroku config:set HOST=0.0.0.0
```

---

### 4. 📱 Netlify/Vercel Frontend + Railway Backend

**Frontend (Netlify):**
1. Connect GitHub repo to Netlify
2. Build command: `cd frontend && npm run build`
3. Publish directory: `frontend/build`

**Backend (Railway):**
1. Connect GitHub repo to Railway
2. Root directory: `backend`
3. Start command: `python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`

## 🔧 Configuration

### Environment Variables
Create `.env` files for different environments:

**.env.development:**
```env
ENVIRONMENT=development
HOST=localhost
PORT=8000
CORS_ORIGINS=["http://localhost:3000"]
```

**.env.production:**
```env
ENVIRONMENT=production
HOST=0.0.0.0
PORT=8000
CORS_ORIGINS=["https://your-domain.com"]
```

### Frontend Build Configuration
Update `frontend/package.json`:
```json
{
  "homepage": "https://your-domain.com",
  "proxy": "https://your-backend-url.com"
}
```

## 🚦 Health Checks

The application includes health check endpoints:

- **Backend Health**: `/health`
- **System Status**: `/system/status`
- **WebSocket Status**: Available via connection manager

## 📊 Monitoring

### Production Monitoring Setup:
1. **Logs**: Check application logs for errors
2. **Metrics**: Monitor CPU, memory, and response times
3. **Alerts**: Set up alerts for system failures
4. **Uptime**: Monitor endpoint availability

### Log Locations:
- **Local**: stdout/stderr
- **Docker**: `docker logs container_name`
- **Heroku**: `heroku logs --tail`

## 🔐 Security Considerations

### Production Security:
- [ ] Enable HTTPS/SSL certificates
- [ ] Configure proper CORS origins
- [ ] Set up firewall rules
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Regular security updates

### CORS Configuration:
Update allowed origins in `backend/app/main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-frontend-domain.com"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
```

## 🐛 Troubleshooting

### Common Issues:

1. **Frontend Build Fails:**
   ```bash
   cd frontend
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```

2. **Backend Import Errors:**
   ```bash
   cd backend
   pip install -r requirements.txt --upgrade
   ```

3. **Port Already in Use:**
   ```bash
   # Find and kill process
   lsof -ti:8000 | xargs kill -9
   ```

4. **Docker Issues:**
   ```bash
   docker-compose down
   docker system prune -a
   docker-compose up --build
   ```

## 🎯 Performance Optimization

### Frontend Optimization:
- Implemented code splitting
- Static asset caching
- Gzip compression (nginx)
- Image optimization

### Backend Optimization:
- Async/await patterns
- Connection pooling
- Response caching
- Database indexing (if added)

## 📈 Scaling

### Horizontal Scaling:
- Load balancer setup
- Multiple backend instances
- CDN for static assets
- Database clustering

### Vertical Scaling:
- Increase server resources
- Optimize code performance
- Cache frequently accessed data

## 🔄 CI/CD Pipeline

Example GitHub Actions workflow (`.github/workflows/deploy.yml`):
```yaml
name: Deploy Exo Flora Smart Pod
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to production
        run: ./deploy-local.sh
```

---

## 📞 Support

For deployment issues or questions:
1. Check logs for error messages
2. Review configuration files
3. Verify all dependencies are installed
4. Test locally before deploying to production

**System Requirements:**
- **Minimum**: 1GB RAM, 1 CPU core, 10GB storage
- **Recommended**: 2GB RAM, 2 CPU cores, 20GB storage

---

*Exo Flora Smart Pod - Mars Mission Control System v1.0*
*Deployed with 💚 for Mars exploration*