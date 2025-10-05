#!/bin/bash

# Exo Flora Smart Pod - Local Production Deployment Script
echo "🚀 Deploying Exo Flora Smart Pod Mission Control System..."
echo "======================================================="

# Check if we're in the right directory
if [ ! -f "README.md" ]; then
    echo "❌ Error: Please run this script from the nasa_soft root directory"
    exit 1
fi

echo "📦 Installing backend dependencies..."
cd backend
python -m pip install -r requirements.txt

echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

echo "🏗️  Building frontend for production..."
npm run build

echo "🔧 Setting up production environment..."
cd ../backend

# Create production environment file
cat > .env.production << EOF
ENVIRONMENT=production
PORT=8000
HOST=0.0.0.0
FRONTEND_BUILD_PATH=../frontend/build
LOG_LEVEL=INFO
CORS_ORIGINS=["http://localhost:3000", "http://127.0.0.1:3000"]
EOF

echo "✅ Production build complete!"
echo ""
echo "To start the production server:"
echo "  cd backend"
echo "  python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"
echo ""
echo "The application will be available at: http://localhost:8000"
echo "Mission Control Dashboard: http://localhost:8000"
echo "API Documentation: http://localhost:8000/docs"