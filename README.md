
# 🚚 Delivery Tracking System – Jenkins + Docker + SonarQube (End-to-End)

This project demonstrates a **complete CI/CD pipeline** using:
- Jenkins (CI/CD)
- Docker & Docker Compose
- SonarQube (code quality)
- Node.js backend (REST API)
- Simple web UI with live location simulation (Google-Maps-like using Leaflet)

## Architecture
User → Web UI → Backend API → Jenkins CI → SonarQube → Docker Image → Container

## Services
- frontend  : Static HTML + JS (Leaflet map)
- backend   : Node.js Express API
- sonarqube : Code quality analysis
- jenkins   : CI/CD automation

---
## 1. Prerequisites
- Ubuntu / EC2
- Docker & Docker Compose
- Jenkins (Snap or Docker)

---
## 2. Project Structure
```
delivery-tracking-jenkins-demo/
├── backend/
├── frontend/
├── docker-compose.yml
├── Jenkinsfile
└── README.md
```

---
## 3. Run Locally (without Jenkins)
```bash
docker compose up --build
```

Open:
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000/api/track/TRACK123
- SonarQube: http://localhost:9000

---
## 4. Jenkins Setup
1. Create a **Pipeline job**
2. Connect GitHub repo
3. Add SonarQube token in Jenkins:
   - Manage Jenkins → Credentials → Secret Text
   - ID: `sonar-token`
4. Add SonarQube server:
   - Name: `sonarqube`
   - URL: `http://sonarqube:9000`

---
## 5. Pipeline Flow
- Checkout code
- SonarQube analysis
- Build Docker images
- Deploy application

---
## 6. API Endpoints
- GET /api/track/:trackingId

---
## 7. Tracking Simulation
Location auto-updates every 5 seconds on the map.

---
## 🎯 Learning Outcomes
- Real CI/CD pipeline
- Jenkinsfile usage
- SonarQube integration
- Dockerized full-stack app

---
Happy CI/CD 🚀
