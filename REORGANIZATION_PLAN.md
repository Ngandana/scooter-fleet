# 🎯 PROJECT REORGANIZATION PLAN - Professional Structure

## Current Status ✅
- Backend folder exists ✅
- Frontend folder exists ✅
- Mechanic-bot folder exists ✅

## Issues to Fix

### 1. Python Missing dotenv ❌
**Problem:** `ModuleNotFoundError: No module named 'dotenv'`
**Solution:** Install python-dotenv
**Command:** `pip install python-dotenv`

### 2. Files Scattered ❌
**Problems:**
- Root folder has too many files
- Backend folder has duplicate/misplaced files
- Frontend needs proper structure
- Documentation needs organization

### 3. Backend Reorganization Needed

#### Files to Keep in Backend:
```
backend/
├── src/
│   ├── index.js ✅
│   ├── routes/
│   ├── models/
│   ├── config/
│   ├── middleware/
│   └── services/
├── .env ✅
├── .env.example ✅
├── package.json ✅
├── package-lock.json ✅
├── node_modules/ ✅
├── migrations-001-init.sql
├── migrations-run.js
├── Dockerfile
└── docker-compose.yml
```

#### Files Currently in Backend (Need Cleanup):
```
These are duplicates/misplaced in backend/:
- User.model.js (keep, should be in src/models/)
- Scooter.model.js (keep, should be in src/models/)
- Payment.model.js (keep, should be in src/models/)
- Service.model.js (keep, should be in src/models/)
- auth.routes.js (keep, should be in src/routes/)
- scooters.routes.js (keep, should be in src/routes/)
- services.routes.js (keep, should be in src/routes/)
- init.js (keep)
- backend-index.js (old, can remove or keep as reference)
- SETUP_FIXED.md (documentation, can move to root/docs/)
```

#### Files in ROOT (Should Move to Backend):
```
Root folder:
- migrations-001-init.sql → move to backend/
- migrations-run.js → move to backend/
- Dockerfile.backend → move to backend/Dockerfile
- docker-compose.yml → move to backend/ (or root, shared)
- backend-index.js → move to backend/docs/ or delete
- backend.package.json → delete (use backend/package.json instead)
- init.js → move to backend/src/
```

### 4. Frontend Structure
```
frontend/ (Next.js app - already initialized)
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── ...
├── components/
│   ├── OwnerDashboard.jsx → frontend/components/
│   ├── DriverApp.jsx → frontend/components/
│   └── ...
├── public/
├── node_modules/
├── package.json ✅
├── next.config.ts ✅
├── tsconfig.json ✅
└── .gitignore ✅
```

### 5. Mechanic-Bot Structure
```
mechanic-bot/
├── mechanic_bot.py
├── .env
├── requirements.txt ✅ (just created)
├── venv/ (virtual environment)
└── docs/
```

### 6. Root Folder - Documentation Organization
```
Root / Docs Should Be:
├── docs/
│   ├── ARCHITECTURE.md
│   ├── SECURITY.md
│   ├── SETUP_GUIDE.md
│   └── ...
├── README.md (main)
├── .gitignore
├── docker-compose.yml (shared orchestration)
└── (no other files cluttering it)
```

---

## Implementation Steps

### Phase 1: Fix Python Dependencies ✅
```bash
cd mechanic-bot
pip install python-dotenv
pip install -r requirements.txt
```

### Phase 2: Create Proper Directory Structure
```bash
# Backend models directory
mkdir -p backend/src/models
mkdir -p backend/src/routes
mkdir -p backend/src/config
mkdir -p backend/src/middleware
mkdir -p backend/src/services

# Frontend components directory
mkdir -p frontend/components
mkdir -p frontend/lib
mkdir -p frontend/utils

# Mechanic-bot structure
mkdir -p mechanic-bot/src
mkdir -p mechanic-bot/config
```

### Phase 3: Move Backend Files
Move to `backend/src/models/`:
- User.model.js → User.js
- Scooter.model.js → Scooter.js
- Payment.model.js → Payment.js
- Service.model.js → Service.js

Move to `backend/src/routes/`:
- auth.routes.js → auth.js
- scooters.routes.js → scooters.js
- services.routes.js → services.js

Move to `backend/`:
- migrations-001-init.sql → backend/
- migrations-run.js → backend/

### Phase 4: Move Frontend Components
Move to `frontend/components/`:
- DriverApp.jsx
- OwnerDashboard.jsx

### Phase 5: Organize Documentation
Move to `root/docs/`:
- ARCHITECTURE.md
- SECURITY.md
- Detailed setup guides

Keep in root:
- README.md
- .gitignore
- docker-compose.yml

### Phase 6: Clean Up Root
Delete or archive:
- Duplicate files
- Outdated documentation
- Temporary files

---

## Expected Final Structure

```
scooter-fleet/
│
├── backend/
│   ├── src/
│   │   ├── index.js (main server)
│   │   ├── models/ (User, Scooter, Service, Payment)
│   │   ├── routes/ (auth, scooters, services, payments)
│   │   ├── middleware/
│   │   ├── services/
│   │   └── config/
│   ├── .env (local, not committed)
│   ├── .env.example
│   ├── package.json
│   ├── node_modules/
│   ├── migrations-001-init.sql
│   ├── migrations-run.js
│   └── Dockerfile
│
├── frontend/
│   ├── app/ (Next.js pages)
│   ├── components/ (OwnerDashboard, DriverApp)
│   ├── public/
│   ├── lib/
│   ├── utils/
│   ├── package.json
│   ├── next.config.ts
│   ├── tsconfig.json
│   └── node_modules/
│
├── mechanic-bot/
│   ├── mechanic_bot.py
│   ├── .env
│   ├── requirements.txt ✅
│   ├── venv/ (virtual environment)
│   ├── src/
│   └── config/
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── SECURITY.md
│   ├── SETUP_GUIDES.md
│   ├── API_REFERENCE.md
│   └── ...
│
├── docker-compose.yml (shared orchestration)
├── README.md (main overview)
├── .gitignore
└── .git/ (version control)
```

---

## Benefits of This Structure

✅ **Professional** - Enterprise-standard layout
✅ **Maintainable** - Clear separation of concerns
✅ **Scalable** - Easy to add new features
✅ **Team-Friendly** - Everyone knows where to find things
✅ **Production-Ready** - Matches deployment expectations
✅ **DevOps-Ready** - Docker understands the structure
✅ **CI/CD-Ready** - Automated deployments work smoothly

---

## Files That Should Be in .gitignore

```
# Environment
.env
.env.local
.env.*.local

# Node
backend/node_modules/
frontend/node_modules/
package-lock.json
npm-debug.log*

# Python
mechanic-bot/venv/
mechanic-bot/__pycache__/
*.pyc
*.pyo
*.egg-info/

# Next.js
frontend/.next/
frontend/out/

# Build files
backend/dist/
frontend/.next/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
logs/
*.log
```

---

## Commands to Execute

### 1. Fix Python Dependencies
```bash
cd mechanic-bot
pip install python-dotenv
pip install -r requirements.txt
```

### 2. Reorganize Backend
```bash
# Move model files
mv backend/User.model.js backend/src/models/User.js
mv backend/Scooter.model.js backend/src/models/Scooter.js
mv backend/Payment.model.js backend/src/models/Payment.js
mv backend/Service.model.js backend/src/models/Service.js

# Move route files
mv backend/auth.routes.js backend/src/routes/auth.js
mv backend/scooters.routes.js backend/src/routes/scooters.js
mv backend/services.routes.js backend/src/routes/services.js

# Move migrations
mv backend/migrations-001-init.sql backend/
mv backend/migrations-run.js backend/
```

### 3. Move Frontend Components
```bash
mkdir -p frontend/components
mv DriverApp.jsx frontend/components/
mv OwnerDashboard.jsx frontend/components/
```

### 4. Create Docs Folder
```bash
mkdir -p docs
mv ARCHITECTURE.md docs/
mv SECURITY.md docs/
mv BACKEND_SETUP_COMPLETE.md docs/
# ... move other docs
```

---

## Status After Reorganization

✅ Backend properly organized
✅ Frontend structure ready
✅ Bot dependencies fixed
✅ Documentation organized
✅ Root folder clean
✅ Professional structure
✅ Production-ready
✅ Team-ready

---

**Next Steps:**
1. Run: `pip install python-dotenv` (immediate fix)
2. Follow Phase 2-6 above
3. Verify `npm run dev` still works in backend & frontend
4. Verify `python mechanic_bot.py` works in mechanic-bot
5. Commit reorganization to git
